export const id = 138;
export const ids = [138, 267];
export const modules = {
  37323: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      EverythingMenu: () => LP
    });
    var Kx = Hx(76),
      rx = Hx(89),
      vx = Hx(1311),
      Bx = Hx.n(vx),
      ox = Hx(1700),
      fx = Hx(1391),
      cx = Hx(2633),
      Tx = Hx(1772),
      px = Hx(1319),
      hx = Hx(1482);

    function Px(xx) {
      return !!xx.iconElement || !!xx.faIcon
    }

    function Zx(xx) {
      let {
        items: Ex,
        link: Hx,
        onClick: Kx,
        selectedItemId: rx,
        className: vx,
        padStartsOnTab: Zx = !0
      } = xx;
      const {
        t: jx
      } = (0, fx.J)(), Yx = (0, px.k)(), Sx = [];
      for (const Bx of Ex) {
        var dx;
        const xx = Sx[Sx.length - 1];
        var Gx;
        if (xx && xx.title === (null !== (dx = Bx.section) && void 0 !== dx ? dx : null)) xx.items.push(Bx);
        else Sx.push({
          title: null !== (Gx = Bx.section) && void 0 !== Gx ? Gx : null,
          items: [Bx]
        })
      }
      const ux = Yx && Ex.every(Px);
      return (0, hx.jsxs)("div", {
        className: Bx()("MenuSideBarBody", vx),
        "data-pad-tabs": "2",
        children: [Sx.map(((xx, Ex) => {
          var Hx;
          return (0, hx.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [xx.title && (0, hx.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: jx(xx.title)
            }), xx.items.map((xx => {
              var Ex;
              const Hx = Px(xx);
              return (0, hx.jsxs)("div", {
                "data-pad-tab": !0,
                "data-menu-tab": xx.id,
                "data-pad-selected": rx === xx.id ? "true" : void 0,
                "data-pad-default-focus": Zx && rx === xx.id || void 0,
                className: Bx()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: rx === xx.id
                }),
                onClick: () => {
                  Kx(xx.id)
                },
                children: [Hx && (0, hx.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (Ex = xx.iconElement) && void 0 !== Ex ? Ex : (0, hx.jsx)(ox.c, {
                    name: xx.faIcon
                  })
                }), (!Yx || !Hx) && (0, hx.jsx)("div", {
                  children: jx(xx.title)
                }), xx.redDot && (0, hx.jsx)(cx.b, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, xx.id)
            }))]
          }, null !== (Hx = xx.title) && void 0 !== Hx ? Hx : Ex)
        })), Hx && (0, hx.jsxs)("div", {
          ...(0, Tx.hb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": ux ? jx(Hx.title) : void 0,
          title: ux ? jx(Hx.title) : void 0,
          onClick: Hx.onClick,
          children: [(0, hx.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, hx.jsx)(ox.c, {
              name: Hx.faIcon
            })
          }), !ux && (0, hx.jsx)("div", {
            children: jx(Hx.title)
          }), !ux && (0, hx.jsx)(ox.c, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var jx = Hx(6476);

    function Yx(xx) {
      let {
        columnRef: Ex,
        shown: Hx = !0,
        ...rx
      } = xx;
      const vx = (0, Kx.useRef)(null),
        {
          before: fx,
          after: cx
        } = (0, jx.h)(vx, "y");
      return (0, Kx.useLayoutEffect)((() => {
        const xx = vx.current,
          Ex = xx.querySelector(".ActiveMenuSideBarBodyTab");
        if (!Ex || 0 === xx.clientHeight) return;
        const Hx = parseFloat(getComputedStyle(xx).scrollPaddingTop) || 0,
          Kx = xx.getBoundingClientRect(),
          rx = Ex.getBoundingClientRect();
        rx.top < Kx.top + Hx ? xx.scrollTop -= Kx.top + Hx - rx.top : rx.bottom > Kx.bottom - Hx && (xx.scrollTop += rx.bottom - (Kx.bottom - Hx))
      }), [rx.selectedItemId, Hx]), (0, hx.jsxs)("div", {
        ref: Ex,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, hx.jsx)("div", {
          ref: vx,
          className: Bx()("MenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: fx,
            MenuSidebarScrollMoreBelow: cx
          }),
          children: (0, hx.jsx)(Zx, {
            ...rx
          })
        }), cx && (0, hx.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, hx.jsx)(ox.c, {
            name: "angle-down"
          })
        })]
      })
    }
    var Sx = Hx(3741),
      dx = Hx(1326),
      Gx = Hx(6630),
      ux = Hx(4028),
      ax = Hx(4629),
      Rx = Hx(113),
      tx = Hx(2437),
      Ax = Hx(3934),
      bx = Hx(3940),
      Qx = Hx(2105),
      nx = Hx(1781),
      wx = Hx(9104),
      Dx = Hx(25),
      Fx = Hx(37328);

    function Xx(xx) {
      let {
        setApplySettingsCallback: Ex
      } = xx;
      const {
        clientEscMenuOptions: Hx
      } = (0, Dx.j)(["clientEscMenuOptions"]), [rx, vx] = (0, Kx.useState)(!1), [Bx, ox] = (0, Kx.useState)(!1), [fx, cx] = (0, Kx.useState)(6400), [px, Px] = (0, Kx.useState)(3600), [Zx, jx] = (0, Kx.useState)(!1), [Yx, Sx] = (0, Kx.useState)(!1);

      function dx(xx) {
        const Ex = "screenshot" === xx ? ox : vx;
        Ex(!0);
        const Hx = Zx ? "normals" : Yx ? "depth" : null;
        Fx.devTools.downloadScene(xx, {
          width: fx,
          height: px,
          colouring: Hx
        }).catch((xx => {
          console.error("Couldn't download the scene", xx)
        })).finally((() => {
          Ex(!1)
        }))
      }
      return (0, hx.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, hx.jsx)(wx.d, {
          label: "Disable Ambient Occlusion",
          checked: Hx.disableAmbientOcclusion,
          onClick: xx => {
            Dx.d.setClientEscMenuOptions({
              disableAmbientOcclusion: xx
            }), Ex((() => wx.k))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), Fx.devTools.supports("ambientLight") && (0, hx.jsx)(wx.i, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: Hx.ambientLightIntensity,
          onChange: xx => {
            Fx.devTools.setAmbientLightIntensity(xx).then((() => {
              Dx.d.setClientEscMenuOptions({
                ambientLightIntensity: xx
              })
            })).catch((xx => {
              console.error("Couldn't set the ambient light", xx)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), Fx.devTools.supports("weaponRaycasts") && (0, hx.jsx)(wx.d, {
          label: "Show Weapon Raycasts",
          checked: Hx.showWeaponRaycasts,
          onClick: xx => {
            Dx.d.setClientEscMenuOptions({
              showWeaponRaycasts: xx
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, hx.jsx)(wx.d, {
          label: "Hide Nametags",
          checked: Hx.hideNametags,
          onClick: xx => {
            Dx.d.setClientEscMenuOptions({
              hideNametags: xx
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), Fx.devTools.supports("sceneDownload") && (0, hx.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, hx.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, hx.jsx)(wx.d, {
              label: "Apply normal-based coloring",
              checked: Zx,
              onClick: xx => {
                jx(xx), xx && Sx(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, hx.jsx)(wx.d, {
              label: "Apply depth-based coloring",
              checked: Yx,
              onClick: xx => {
                Sx(xx), xx && jx(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, hx.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, hx.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, hx.jsx)(Qx.b, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (xx, Ex) => {
                  const Hx = parseInt(xx) || 6400;
                  cx(Hx)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: fx.toString()
              }), (0, hx.jsx)("span", {
                children: "X"
              }), (0, hx.jsx)(Qx.b, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (xx, Ex) => {
                  const Hx = parseInt(xx) || 3600;
                  Px(Hx)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: px.toString()
              })]
            }), (0, hx.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, hx.jsxs)(Tx.f, {
                onClick: () => {
                  dx("screenshot")
                },
                disabled: Bx,
                children: [Bx && (0, hx.jsx)(nx.d, {}), "Download Screenshot"]
              }), (0, hx.jsxs)(Tx.f, {
                onClick: () => {
                  dx("glb")
                },
                disabled: rx,
                children: [rx && (0, hx.jsx)(nx.d, {}), "Download GLB"]
              })]
            })]
          }), (0, hx.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var qx = Hx(5239),
      gx = Hx(799),
      Vx = Hx(1331),
      Ix = Hx(6638),
      lx = Hx(37337),
      yx = Hx(4511),
      Ux = Hx(4535),
      kx = Hx(1845),
      Mx = Hx(1460),
      Jx = Hx(751),
      ex = Hx(2600),
      mx = Hx(2719),
      Lx = Hx(1834),
      Ox = Hx(468),
      Wx = Hx(707),
      ix = Hx(3948),
      zx = Hx(2539),
      Nx = Hx(6224),
      Cx = Hx(1424),
      sx = Hx(727),
      xE = Hx(4408),
      EE = Hx(1662),
      HE = Hx(4353),
      KE = Hx(4695);

    function rE(xx) {
      let {
        preview: Ex
      } = xx;
      const {
        t: Hx
      } = (0, fx.J)(), Kx = (0, KE.i)(Ex, "store:retiredRankRefundText"), rx = Ex.premiumCurrency.toLocaleString();
      return (0, hx.jsx)(hx.Fragment, {
        children: Hx("store:retiredRankRefundText", {
          time: Kx,
          amount: rx,
          superFriendLimit: (0, Cx.d)([Wx.r.rank]),
          friendLimit: (0, Cx.d)([])
        })
      })
    }

    function vE(xx, Ex) {
      EE.NotificationProvider.showAlertPopup({
        title: xx,
        textOpts: Ex,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function BE(xx, Ex, Hx) {
      const Kx = Ex instanceof sx.c ? Ex.errorMessageForUser : null;
      null === Kx && console.error(`Retired rank refund: ${xx} failed:`, Ex), vE(null !== Kx && void 0 !== Kx ? Kx : Hx)
    }

    function oE(xx) {
      let {
        className: Ex
      } = xx;
      const {
        t: Hx
      } = (0, fx.J)(), [rx, vx] = (0, Kx.useState)(!1);
      return (0, hx.jsx)(Tx.i, {
        className: Ex,
        loading: rx,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          vx(!0), async function() {
            let xx;
            try {
              xx = await (0, xE.j)()
            } catch (Ex) {
              return void BE("loading the preview", Ex, "store:rankCheckFailed")
            }
            if (!0 === await EE.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, hx.jsx)(rE, {
                  preview: xx
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const xx = await (0, xE.q)();
              (await Vx.userContextManager.getCurrentUserContext()).setRanks(xx.ranks), HE.premiumCurrencyWalletStore.refresh(), vE("store:retiredRankRefunded", {
                title: {
                  amount: xx.premiumCurrency.toLocaleString()
                }
              })
            } catch (Ex) {
              BE("refunding", Ex, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            vx(!1)
          }))
        },
        children: Hx("store:retiredRankRefund")
      })
    }
    var fE = Hx(960),
      cE = Hx(4787),
      TE = Hx(6214),
      pE = Hx(6220);
    var hE = Hx(6107),
      PE = Hx(4517),
      ZE = Hx(2513),
      jE = Hx(4444),
      YE = Hx(2519),
      SE = Hx(1107),
      dE = Hx(4428);
    const GE = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function uE(xx, Ex) {
      return null !== Ex && void 0 !== Ex ? Ex : jE.q[xx]
    }

    function aE(xx, Ex) {
      let {
        store: Hx,
        managementUrl: Kx
      } = xx;
      if (!(0, jE.j)(Hx)) return null;
      return {
        store: Hx,
        url: Hx === Ex || !(0, YE.d)(Ex) ? uE(Hx, Kx) : null
      }
    }
    async function RE() {
      try {
        return function(xx) {
          const Ex = new Map;
          for (const {
              store: Hx,
              status: Kx,
              autoRenewStatus: rx,
              managementUrl: vx
            }
            of Object.values(xx.subscriptions)) !(0, jE.j)(Hx) || (0, jE.n)(Kx) || "willNotRenew" === rx || Ex.has(Hx) || Ex.set(Hx, uE(Hx, vx));
          return Array.from(Ex, (xx => {
            let [Ex, Hx] = xx;
            return {
              store: Ex,
              managementUrl: Hx
            }
          }))
        }(await (0, SE.i)((0, dE.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (xx) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", xx), null
      }
    }
    var tE = Hx(4451),
      AE = Hx(142),
      bE = Hx(2706),
      QE = Hx(2003),
      nE = Hx(1435),
      wE = Hx(4219),
      DE = Hx(4473);

    function FE(xx, Ex, Hx) {
      const Kx = Wx.p[(0, Wx.l)(Wx.p, Ex)],
        rx = void 0 === Kx ? void 0 : (0, AE.b)(xx.entitlements, Kx.entitlementId);
      return void 0 === rx || null === rx.expiresAt || (0, jE.f)(rx) <= Hx ? null : rx.willRenew && null === rx.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(rx.expiresAt, Hx)
      } : {
        renews: !1,
        at: (0, jE.f)(rx)
      }
    }
    var XE = Hx(4419);
    const qE = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function gE() {
      (0, bE.g)({
        titleKey: "payments:logInToManageSubscription"
      })
    }
    async function VE() {
      try {
        var xx;
        const {
          offering: Ex
        } = await (0, dE.getBillingClient)().getOfferings((0, ix.l)(Wx.g.id).placementId);
        return null !== (xx = null === Ex || void 0 === Ex ? void 0 : Ex.packages.find(XE.isPricedPackage)) && void 0 !== xx ? xx : null
      } catch (Ex) {
        return console.warn("Billing: loading the rank plan's price failed:", Ex), null
      }
    }

    function IE(xx) {
      const {
        userContext: Ex
      } = (0, dx.c)(), {
        superRankInfo: Hx
      } = Ex, rx = (0, ZE.usePurchasesAllowed)(), vx = (0, Ox.Lc)(Hx), Bx = xx && rx && (vx || Ex.ranksMayChange), [ox, fx] = (0, Kx.useState)(null), [cx, Tx] = (0, Kx.useState)(!1), [px, hx] = (0, Kx.useState)(!1), [Px, Zx] = (0, Kx.useState)(null);
      (0, Kx.useEffect)((() => {
        if (!Bx) return;
        let xx = !1;
        const Hx = () => {
          Promise.all([(0, dE.getBillingClient)().getSubscriptions(), VE()]).then((Hx => {
            let [Kx, rx] = Hx;
            xx || (fx({
              for: Ex,
              answer: Kx,
              pkg: rx
            }), Tx(!1))
          }), (Ex => {
            console.error("Billing: loading the player's subscriptions failed:", Ex), xx || Tx(!0)
          }))
        };
        Hx();
        const Kx = QE.c.addRefetchListener("billing", Hx);
        return () => {
          xx = !0, Kx()
        }
      }), [Bx, Ex]);
      const jx = Bx && vx && null !== ox && ox.for === Ex ? function(xx, Ex, Hx, Kx) {
        var rx;
        const {
          customerInfo: vx,
          actions: Bx
        } = xx, ox = Wx.p[(0, Wx.l)(Wx.p, Ex)], fx = void 0 === ox ? void 0 : (0, AE.b)(vx.entitlements, ox.entitlementId), cx = FE(vx, Ex, Kx);
        if (void 0 === fx || null === cx) return null;
        const Tx = Object.entries(vx.subscriptions).find((xx => {
          let [, Ex] = xx;
          return Ex.productId === fx.productId && Ex.store === fx.store && !(0, jE.n)(Ex.status)
        }));
        if (void 0 === Tx) return null;
        const [px, hx] = Tx, Px = (0, ZE.getBillingStore)(), Zx = (null === Hx || void 0 === Hx ? void 0 : Hx.productId) === hx.productId && hx.store === Px;
        return {
          key: px,
          tierId: Ex,
          info: hx,
          actions: null !== (rx = (0, AE.b)(Bx, px)) && void 0 !== rx ? rx : qE,
          date: cx,
          pkg: Zx ? Hx : null,
          storePage: aE(hx, Px)
        }
      }(ox.answer, Hx.tier, ox.pkg, Date.now()) : null;

      function Yx() {
        return !(0, ZE.sessionActsForAccount)(Ex) && (gE(), !0)
      }

      function Sx(xx) {
        xx instanceof tE.c && "loginRequired" === xx.code ? gE() : Zx(function(xx) {
          return xx instanceof tE.c && "storeUnavailable" === xx.code ? (console.warn("Billing: the store didn't take a subscription change:", xx), "store:subscriptionStoreUnavailable") : xx instanceof tE.c && "subscriptionActionUnavailable" === xx.code ? (console.warn("Billing: a subscription action billing no longer offers:", xx), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", xx), "store:subscriptionChangeFailed")
        }(xx))
      }
      return {
        subscription: jx,
        loadFailed: Bx && vx && cx,
        busy: px,
        errorKey: Px,
        change: async function(xx, Hx) {
          if (null === jx || px || Yx()) return;
          if (void 0 !== Hx && !await Hx()) return;
          hx(!0), Zx(null);
          const Kx = (0, dE.getBillingClient)();
          try {
            const Hx = await ("cancel" === xx ? Kx.cancelSubscription(jx.key) : Kx.resumeSubscription(jx.key));
            fx({
              for: Ex,
              answer: Hx,
              pkg: jx.pkg
            }), (0, DE.g)()
          } catch (rx) {
            Sx(rx)
          } finally {
            hx(!1)
          }
        },
        openManagePage: async function() {
          if (null === jx || px || Yx()) return;
          const xx = (0, gx.isDiscordClient)() ? null : window.open("", "_blank");
          hx(!0), Zx(null);
          try {
            const Ex = await (0, dE.getBillingClient)().subscriptionManagementUrl(jx.key, nE.c.get().getCurrentLanguageCode());
            null === xx ? await (0, wE.k)(Ex) : (xx.opener = null, xx.location.href = Ex)
          } catch (Ex) {
            null === xx || void 0 === xx || xx.close(), Sx(Ex)
          } finally {
            hx(!1)
          }
        }
      }
    }
    var lE = Hx(4634);

    function yE(xx, Ex) {
      return new Date(xx).toLocaleDateString(Ex, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function UE(xx) {
      var Ex;
      let {
        showing: Hx,
        className: Kx
      } = xx;
      const {
        t: rx,
        selectedLanguage: vx
      } = (0, fx.J)(), {
        subscription: cx,
        loadFailed: px,
        busy: Px,
        errorKey: Zx,
        change: jx,
        openManagePage: Yx
      } = IE(Hx);
      if (px) return (0, hx.jsx)("div", {
        className: Bx()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", Kx),
        children: rx("store:subscriptionLoadFailed")
      });
      if (null === cx) return null;
      const {
        date: Sx,
        info: dx,
        actions: Gx,
        pkg: ux,
        storePage: ax
      } = cx, Rx = Sx.renews ? "store:renewsOn" : "store:endsOn", tx = yE(Sx.at, (0, fx.r)(vx.code, Rx)), Ax = rx((0, ix.l)(cx.tierId).nameKey), bx = null !== dx.billingIssueDetectedAt, Qx = null === ax ? null : rx("store:manageInStore", {
        store: GE[ax.store]
      }), nx = null !== (Ex = null === ax || void 0 === ax ? void 0 : ax.url) && void 0 !== Ex ? Ex : null;
      return (0, hx.jsxs)("div", {
        className: Bx()("RankSubscriptionManage", Kx),
        children: [(0, hx.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [rx(Rx, {
            date: tx
          }), Sx.renews && null !== ux && (0, ZE.subscriptionsSold)() && (0, hx.jsxs)(hx.Fragment, {
            children: [" \xb7 ", rx("store:pricePerMonth", {
              price: (0, lE.f)(ux)
            })]
          })]
        }), bx && (0, hx.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, hx.jsx)(ox.c, {
            name: "triangle-exclamation"
          }), " ", rx("store:paymentFailing", {
            rank: Ax
          })]
        }), null !== Qx && null === nx && (0, hx.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: Qx
        }), (0, hx.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== nx && (0, hx.jsx)(Tx.i, {
            onClick: () => {
              (0, wE.k)(nx).catch((() => {}))
            },
            children: Qx
          }), Gx.manage && (0, hx.jsx)(Tx.i, {
            disabled: Px,
            onClick: () => {
              Yx()
            },
            children: rx(bx ? "store:updatePayment" : "payments:manageSubscription")
          }), Gx.resume && (0, hx.jsx)(Tx.f, {
            loading: Px,
            onClick: () => {
              jx("resume")
            },
            children: rx("store:resumeSubscription")
          }), Gx.cancel && (0, hx.jsx)(Tx.W, {
            loading: Px,
            onClick: () => {
              jx("cancel", (() => async function(xx, Ex, Hx) {
                const Kx = Date.now() >= xx.info.currentPeriodEnd;
                return !0 === await EE.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: Kx ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: Ex
                    },
                    subtitle: {
                      rank: Ex,
                      date: Hx
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              }(cx, Ax, yE(dx.currentPeriodEnd, (0, fx.r)(vx.code, "store:cancelKeepsUntil")))))
            },
            children: rx("store:cancelSubscription")
          })]
        }), null !== Zx && (0, hx.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: rx(Zx)
        })]
      })
    }
    var kE = Hx(2975),
      ME = Hx(4380),
      JE = Hx(4355);

    function eE(xx) {
      const {
        t: Ex,
        selectedLanguage: Hx
      } = (0, fx.J)(), {
        userContext: rx
      } = (0, dx.c)(), {
        superRankInfo: vx
      } = rx, Bx = (0, ZE.usePurchasesAllowed)(), ox = xx && ((0, Ox.Lc)(vx) || rx.ranksMayChange) && Bx, {
        accountId: cx,
        data: Tx
      } = (0, JE.j)(DE.d, ox);
      if ((0, Kx.useEffect)((() => {
          if (ox) return DE.d.watchAccount(), QE.c.addRefetchListener("billing", ((xx, Ex) => {
            "reconnected" === xx ? DE.d.refreshAfterReconnect(Ex) : DE.d.refresh()
          }))
        }), [ox]), !ox || !(0, Ox.Lc)(vx) || null === Tx || cx !== rx.whamm) return null;
      const px = FE(Tx, vx.tier, Date.now());
      if (null === px) return null;
      const hx = px.renews ? "store:renewsOn" : "store:endsOn",
        Px = (0, fx.g)(Hx.code, hx, px.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        Zx = (0, ZE.getBillingStore)(),
        jx = null !== Zx && (0, jE.j)(Zx) ? function(xx, Ex) {
          const Hx = Object.values(xx.subscriptions).find((xx => xx.store === Ex && !(0, jE.n)(xx.status)));
          return void 0 === Hx ? null : uE(Ex, Hx.managementUrl)
        }(Tx, Zx) : null;
      return {
        text: Ex(hx, {
          date: Px
        }),
        manageUrl: jx
      }
    }
    var mE = Hx(4782),
      LE = Hx(4848);

    function OE(xx) {
      let {
        subscribable: Ex,
        days: Hx,
        price: rx,
        buying: vx,
        onBuyDays: Bx
      } = xx;
      const {
        t: ox
      } = (0, fx.J)(), [cx, px] = (0, Kx.useState)(ZE.subscriptionsSold), Px = (0, mE.g)(Ex && cx);
      return (0, hx.jsxs)(hx.Fragment, {
        children: [Ex && (0, hx.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, hx.jsx)(LE.d, {
            onOfferedChange: px,
            source: "accountSettings"
          })
        }), Px && (0, hx.jsx)(mE.d, {
          days: Hx,
          price: rx,
          disabled: vx,
          onClick: Bx
        }), !Px && (0, hx.jsxs)(Tx.m, {
          className: "AccountSettingsHyperRankProlong",
          loading: vx,
          onClick: Bx,
          children: [(0, hx.jsx)(ix.h, {}), ox("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: Hx,
            price: rx
          })]
        })]
      })
    }
    var WE = Hx(1475),
      iE = Hx(37341),
      zE = Hx(1811),
      NE = Hx(5180),
      CE = Hx(3986);

    function sE(xx) {
      let {
        showing: Ex
      } = xx;
      const {
        t: Hx
      } = (0, fx.J)(), {
        data: Kx,
        failed: rx
      } = (0, JE.j)(NE.c, Ex);
      return 0 === (null === Kx || void 0 === Kx ? void 0 : Kx.length) || null === Kx && !rx ? null : (0, hx.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, hx.jsx)("div", {
          className: "AccountSettingsLabel",
          children: Hx("paymentHistory:title")
        }), null === Kx && rx && (0, hx.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: Hx("paymentHistory:loadFailed")
        }), null !== Kx && (0, hx.jsx)("ul", {
          className: "PaymentHistoryList",
          children: Kx.map((xx => (0, hx.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, hx.jsx)(CE.c, {
              entry: xx
            }), (0, hx.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, hx.jsx)("div", {
                children: (0, CE.f)(Hx, xx)
              }), (0, hx.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(xx.at).toLocaleDateString(), "number" === typeof xx.orderId && ` \xb7 ${Hx("paymentHistory:order",{orderId:xx.orderId})}`]
              })]
            })]
          }, (0, NE.b)(xx))))
        })]
      })
    }
    var xH = Hx(4853),
      EH = Hx(1432),
      HH = Hx(1404),
      KH = Hx(1632),
      rH = Hx(452),
      vH = Hx(4174);
    const BH = {
      appStore: {
        name: GE.appStore,
        ...rH.Zb.appStore
      },
      googlePlay: {
        name: GE.googlePlay,
        ...rH.Zb.googlePlay
      },
      discord: {
        name: GE.discord,
        ...rH.Zb.discord
      }
    };

    function oH(xx) {
      let {
        warning: Ex,
        subscriptions: Hx
      } = xx;
      const {
        t: Kx
      } = (0, fx.J)();
      return null !== Hx && 0 === Hx.length ? (0, hx.jsx)(hx.Fragment, {
        children: Kx(Ex)
      }) : (0, hx.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [Kx(Ex), null === Hx && (0, hx.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: Kx("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== Hx && (0, hx.jsxs)(hx.Fragment, {
          children: [(0, hx.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: Kx("auth:deleteAccountStoreSubscriptions")
          }), (0, hx.jsx)(vH.e, {
            className: "DeleteAccountSubtitleLinks",
            links: Hx.map((xx => {
              let {
                store: Ex,
                managementUrl: Hx
              } = xx;
              return {
                ...BH[Ex],
                url: Hx
              }
            }))
          })]
        })]
      })
    }

    function fH(xx) {
      let {
        deletion: Ex
      } = xx;
      const {
        t: Hx,
        selectedLanguage: Kx
      } = (0, fx.J)(), rx = xx => null === xx ? "" : (0, fx.g)(Kx.code, Ex.message, xx, {
        dateStyle: "medium"
      });
      return (0, hx.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [Hx(Ex.message, {
          date: rx(Ex.erasesAt),
          until: rx(Ex.keptUntil),
          reviewDate: rx(Ex.reviewAt)
        }), (0, hx.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: Hx("auth:accountDeletionFooter")
        })]
      })
    }
    var cH = Hx(6662);

    function TH(xx) {
      let {
        showing: Ex
      } = xx;
      const {
        userContext: Hx,
        isUserContextUpdating: rx
      } = (0, dx.c)(), {
        t: vx
      } = (0, fx.J)(), [Bx, ox] = (0, Kx.useState)(!1), [cx, px] = (0, Kx.useState)(null), [Px, Zx] = (0, Kx.useState)(null), jx = (0, Kx.useRef)(Ex);
      (0, Kx.useEffect)((() => (jx.current = Ex, () => {
        jx.current = !1
      })), [Ex]);
      const Yx = rx || Bx,
        Sx = Bx || rx && (null === Px || void 0 === Px ? void 0 : Px.account) === Hx.whamm;
      return (0, hx.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, hx.jsxs)(Tx.W, {
          onClick: async function() {
            if (!Bx) {
              ox(!0);
              try {
                const xx = await async function() {
                  const [xx, Ex] = await Promise.all([RE(), hH(Hx)]);
                  if (!jx.current) return EH.b.ok();
                  const Kx = (0, Mx.d)(Hx.getPlayerName(), !Rx.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await EE.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: Kx
                        }
                      },
                      subtitle: (0, hx.jsx)(oH, {
                        warning: pH(Hx.hasLogin(), Ex),
                        subscriptions: xx
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: Ex ? vx("auth:deleteAccountTypedConfirm", {
                        playerName: Kx
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return EH.b.ok();
                  const rx = await (0, Vx.postJsonWithMetricsCookiesAndJsonResponse)(`${HH.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: Dx.d.get("gameState")
                  }, {
                    retries: 3
                  }, Hx.getMetricsCookies());
                  if (rx.error) return EH.b.error(rx.error);
                  const {
                    deletion: Bx
                  } = rx;
                  await EE.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, hx.jsx)(fH, {
                      deletion: Bx
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, gx.isDiscordClient)() && (await KH.bloxdSdkManager.discordActivity()).exit("User deleted their account");
                  return cH.c.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), Zx({
                    account: Hx.whamm
                  }), (0, Ix.g)(Hx.whamm, {
                    keepStoredGuest: !0
                  }), EH.b.ok()
                }(), Ex = xx.isError() ? xx.asError().message : null;
                px(Ex)
              } catch (xx) {
                console.error("Failed to delete account:", xx), px(vx("auth:genericDeleteAccountError"))
              }
              ox(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: Yx,
          children: [Sx && (0, hx.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, hx.jsx)(nx.d, {})
          }), vx("auth:deleteAccount")]
        }), cx && (0, hx.jsx)("div", {
          className: "DeleteAccountError",
          children: cx
        })]
      })
    }

    function pH(xx, Ex) {
      return (0, gx.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : xx ? "auth:deleteAccountLossWarning" : Ex ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function hH(xx) {
      try {
        const {
          accountCreatedAt: Ex
        } = await (0, SE.i)(Lx.d.getPlayerProfile(xx, {
          lowerCaseName: xx.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== Ex && Date.now() - Ex >= 7 * Ox.j
      } catch (Ex) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", Ex), !0
      }
    }
    var PH = Hx(4958),
      ZH = Hx(6075),
      jH = Hx(6069);

    function YH(xx) {
      let {
        showing: Ex
      } = xx;
      const {
        t: Hx
      } = (0, fx.J)(), {
        data: Kx,
        failed: rx
      } = (0, JE.j)(PH.e, Ex), vx = null === Kx ? null : (0, PH.g)(Kx);
      return (0, hx.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, hx.jsx)("div", {
          className: "AccountSettingsLabel",
          children: Hx("settingsMenu:blockedAndIgnoredPlayers")
        }), null === vx && !rx && (0, hx.jsx)(nx.d, {}), null === vx && rx && (0, hx.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [Hx("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, hx.jsx)(Tx.f, {
            className: "SmallTextLight",
            onClick: () => {
              PH.e.refresh()
            },
            children: Hx("general:tryAgain")
          })]
        }), 0 === (null === vx || void 0 === vx ? void 0 : vx.length) && (0, hx.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: Hx("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== vx && vx.length > 0 && (0, hx.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: vx.map((xx => {
            let {
              name: Ex,
              exclusion: Kx
            } = xx;
            const rx = jH.d[Kx];
            return (0, hx.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, hx.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: Ex
              }), (0, hx.jsx)(Tx.i, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, ZH.d)(rx, Ex, {
                    chatMessage: null
                  })
                },
                children: Hx(jH.h[rx].text)
              })]
            }, Ex)
          }))
        })]
      })
    }
    const SH = (0, Kx.memo)((function(xx) {
      var Ex, Hx;
      let {
        showing: rx,
        inGame: vx
      } = xx;
      const {
        t: cx,
        selectedLanguage: px
      } = (0, fx.J)(), {
        hideSocialLocationFrom: Px
      } = (0, Dx.j)(["hideSocialLocationFrom"]), Zx = (0, ZE.usePurchasesAllowed)(), jx = (0, xH.g)();
      (0, PE.h)();
      const Yx = (0, Sx.e)(),
        {
          userContext: Gx,
          isUserContextUpdating: ux
        } = (0, dx.c)(),
        [ax, tx] = (0, Kx.useState)(null !== (Ex = Gx.getPlayerName()) && void 0 !== Ex ? Ex : ""),
        [Ax, bx] = (0, Kx.useState)(null),
        Fx = (0, Ox.sc)((0, fx.r)(px.code, "general:timeLeft"), Gx.superRankInfo),
        Xx = null === (Hx = eE(rx)) || void 0 === Hx ? void 0 : Hx.text,
        sx = Date.now(),
        xE = (0, zx.k)(sx),
        EE = (0, ix.s)(sx),
        HE = (0, zx.g)(sx),
        KE = (0, ix.l)(xE.id),
        {
          purchasing: rE,
          error: vE,
          purchase: BE
        } = (0, yx.b)(Ux.b),
        jE = HE && (0, hx.jsxs)(Tx.m, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, ME.b)({
              productId: EE.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, hx.jsx)(ix.h, {}), cx(KE.giftKey)]
        }),
        YE = (0, ix.j)(Gx.getPlayerRanks(), sx),
        SE = (0, ix.p)(Gx.superRankInfo, sx),
        dE = function() {
          var xx;
          return (0, cE.e)(fE.N, (null !== (xx = (0, pE.h)()) && void 0 !== xx ? xx : TE.l).settingsLine)
        }(),
        GE = (0, hE.e)(null !== SE && void 0 !== SE ? SE : sx, "superRankEnds:settingsLine"),
        uE = xE.id !== Wx.r.id || (0, Ox.Lc)(Gx.superRankInfo),
        aE = uE && !YE && (0, Ox.Lc)(Gx.superRankInfo) ? Gx.superRankInfo : null,
        RE = Fx ? cx("general:timeLeft", {
          time: Fx
        }) : !(uE && Zx) && Xx,
        [tE, AE] = (0, Kx.useState)(!1),
        [bE, QE] = (0, Kx.useState)(!1),
        nE = (0, Kx.useRef)(null),
        wE = (0, Kx.useRef)(null);
      (0, qx.e)(wE, vx);
      const DE = (0, Kx.useRef)(null),
        FE = (0, ex.g)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        XE = Gx !== Vx.NULL_USER_CONTEXT && !Gx.isLoggedIn(),
        qE = XE && 0 !== (null === FE || void 0 === FE ? void 0 : FE.length),
        gE = XE && !Gx.hasLogin(),
        [VE, IE] = (0, Kx.useState)([]),
        [lE, yE] = (0, Kx.useState)(!1),
        JE = Gx.playerHasRank("youtuber"),
        mE = (0, Kx.useCallback)((() => Lx.d.getPlayerProfile(Gx, {
          lowerCaseName: Gx.getPlayerName().toLowerCase()
        }).then((xx => {
          IE(xx.socialLinks)
        })).catch((xx => {
          console.error("Failed to refresh social links", xx)
        }))), [Gx]);

      function LE(xx) {
        xx !== ax && ((0, Mx.k)(xx) ? (xx = (0, Mx.l)(xx), bx(cx("homePage:nameCharacters"))) : bx(null), nE.current && (nE.current.value = xx), tx(xx))
      }
      return (0, Kx.useEffect)((() => (!0 === rx ? (clearInterval(DE.current), DE.current = setInterval(Yx, 1e3)) : clearInterval(DE.current), () => {
        clearInterval(DE.current)
      })), [rx, Yx]), (0, Kx.useEffect)((() => {
        var xx;
        tx(null !== (xx = Gx.getPlayerName()) && void 0 !== xx ? xx : "")
      }), [Gx]), (0, Kx.useEffect)((() => {
        if (!rx || !JE || ux) return;
        let xx = !1;
        return yE(!0), IE([]), Lx.d.getPlayerProfile(Gx, {
          lowerCaseName: Gx.getPlayerName().toLowerCase()
        }).then((Ex => {
          xx || IE(Ex.socialLinks)
        })).catch((xx => {
          console.error("Failed to load social links", xx)
        })).finally((() => {
          xx || yE(!1)
        })), () => {
          xx = !0
        }
      }), [rx, JE, ux, Gx]), (0, hx.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [vx && (0, hx.jsx)(WE.b, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: cx("settingsMenu:accountSettingsInGameWarning")
        }), (0, hx.jsxs)("div", {
          ref: wE,
          className: Bx()("AccountSettingsLockable", {
            AccountSettingsLocked: vx
          }),
          "data-pad-ignore": vx || void 0,
          children: [(0, hx.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [(0, hx.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsNameLabel",
              children: [cx("homePage:discordNamePopupTitle"), (0, hx.jsxs)(kx.LinkPreserveSearch, {
                className: "AccountSettingsViewProfile",
                to: (0, Jx.h)({
                  name: Gx.getPlayerName()
                }),
                onClick: () => {
                  Dx.d.set({
                    openEverythingMenuName: null
                  })
                },
                children: [(0, hx.jsx)(ox.c, {
                  name: "arrow-up-right-from-square"
                }), " ", cx("profileCard:viewProfile")]
              })]
            }), (0, hx.jsxs)("div", {
              className: "EnterAccNameDivWrapper",
              "data-pad-initial-area": !0,
              children: [(0, hx.jsxs)("div", {
                className: "EnterAccNameInputRow",
                children: [Rx.featureFlags.canChangeName && (0, hx.jsx)(Qx.b, {
                  className: "EnterName",
                  placeholderText: cx("homePage:enterName"),
                  maxLength: Mx.g,
                  defaultValue: ax,
                  onValueChange: xx => {
                    LE(xx)
                  },
                  forcedText: tE || !Rx.featureFlags.canChangeName ? ax : null,
                  blurOnEnter: !0,
                  domRef: nE
                }), (0, hx.jsx)(Tx.f, {
                  className: "ChooseRandomNameButton",
                  onClick: () => {
                    LE((0, Mx.f)())
                  },
                  children: (0, hx.jsx)(ox.c, {
                    name: "dice",
                    className: "ChooseRandomNameIcon"
                  })
                }), !Rx.featureFlags.canChangeName && (0, hx.jsx)("div", {
                  className: "EnterName NoInput",
                  children: (0, Mx.d)(ax, !Rx.featureFlags.canSeeRealPlayerNames)
                })]
              }), (0, hx.jsx)(Tx.f, {
                className: "ChooseNameButton",
                disabled: tE || ax === Gx.getPlayerName(),
                onClick: () => {
                  ax.length < Mx.j ? bx(cx("homePage:changeNameMinLengthError", {
                    length: Mx.j
                  })) : ax.length > Mx.g ? bx(cx("homePage:changeNameMaxLengthError", {
                    length: Mx.g
                  })) : (AE(!0), bx(null), (0, lx.l)(Gx, ax).then((xx => {
                    AE(!1), "taken" === xx.outcome ? bx(cx("homePage:nameTaken")) : "refused" === xx.outcome ? bx(xx.message) : "failed" === xx.outcome && bx(cx((0, lx.i)(xx.failure)))
                  })))
                },
                children: cx("general:choose")
              })]
            }), Ax && (0, hx.jsx)("div", {
              className: "ChooseAccNameError",
              children: Ax
            })]
          }), (0, hx.jsx)(wx.d, {
            label: (() => {
              if ((0, Cx.l)(Px)) {
                const xx = (0, fx.r)(px.code, "general:timeLeft"),
                  Ex = (0, Ox.cb)(xx, Date.now(), Px + Cx.k);
                return `${cx("settingsMenu:hideSocialLocation")} (${cx("general:timeLeft",{time:Ex})})`
              }
              return cx("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const xx = !(0, Cx.l)(Px);
              (0, zE.reportAnalyticsClick)({
                id: "social.hide_location",
                value: xx ? "on" : "off"
              }), QE(!0), Lx.d.setHideSocialLocation(Gx, xx).then((() => {
                Dx.d.set({
                  hideSocialLocationFrom: xx ? Date.now() : null
                })
              })).finally((() => {
                QE(!1)
              }))
            },
            checked: (0, Cx.l)(Px),
            disabled: bE
          }), JE && (0, hx.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, hx.jsx)("div", {
              className: "AccountSettingsLabel",
              children: cx("settingsMenu:socialLinks")
            }), lE && (0, hx.jsx)(nx.d, {}), !lE && (0, hx.jsx)(iE.c, {
              socialLinks: VE,
              editable: !0,
              userContext: Gx,
              onLinksUpdated: mE
            })]
          }), (0, hx.jsxs)("div", {
            className: "SettingBox",
            children: [(0, hx.jsx)("div", {
              className: "AccountSettingsLabel",
              children: cx(qE ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, hx.jsx)(mx.c, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), Rx.featureFlags.useLogin && (null !== Gx.loggedInInfo || Gx.isLoggedIn()) && (0, hx.jsxs)(hx.Fragment, {
              children: [(0, hx.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, hx.jsxs)(Tx.W, {
                onClick: () => {
                  (0, Ix.g)(Gx.whamm)
                },
                analyticsClick: {
                  id: "auth.sign_out",
                  value: Gx.type
                },
                className: "AccountSettingsSignedInButton",
                children: [(0, hx.jsx)(ox.c, {
                  name: "right-from-bracket"
                }), cx("auth:signOut")]
              })]
            })]
          }), null !== aE && (0, hx.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, hx.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, hx.jsx)(ix.e, {
                tierId: aE.tier
              })
            }), (0, hx.jsx)(UE, {
              showing: rx
            })]
          }), !YE && Zx && (0, hx.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, hx.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, hx.jsx)(ix.e, {
                tierId: xE.id
              })
            }), null !== SE && (0, hx.jsx)(Nx.e, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: SE,
              timeLeft: dE ? GE : void 0
            }), (0, hx.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, hx.jsxs)(Tx.m, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, kE.t)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, hx.jsx)(ix.h, {}), cx(null !== SE ? "store:upgradeToHyperRank" : KE.getKey)]
              }), null !== SE && (0, hx.jsx)(oE, {
                className: "AccountSettingsHyperRankProlong"
              }), jE]
            }), (0, hx.jsx)(xH.c, {
              ...jx
            })]
          }), YE && (0, hx.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, hx.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, hx.jsx)(ix.e, {
                tierId: xE.id
              }), RE && (0, hx.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", RE, ")"]
              })]
            }), uE && (0, hx.jsx)(UE, {
              showing: rx
            }), Zx && HE && (0, hx.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, Ox.Lc)(Gx.superRankInfo) && (0, hx.jsx)(OE, {
                subscribable: xE.id === Wx.g.id,
                days: EE.product.days,
                price: EE.price,
                buying: rE,
                onBuyDays: () => {
                  BE(EE.id, "accountSettings")
                }
              }), jE]
            }), vE && (0, hx.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: cx(vE)
            }), (0, hx.jsx)(xH.c, {
              ...jx
            })]
          }), (0, hx.jsx)(sE, {
            showing: rx
          }), Rx.featureFlags.useSocialFeatures && (0, hx.jsx)(YH, {
            showing: rx
          }), (0, hx.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, hx.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, hx.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: cx(dH(gE, qE))
              }), (0, gx.isDiscordClient)() && (0, hx.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: cx("auth:discordActivityKickWarning")
              }), (0, hx.jsx)(TH, {
                showing: rx
              })]
            }), (0, hx.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: cx(gE ? "auth:deleteGuestAccountSettingsWarning" : "auth:deleteAccountSettingsWarning")
            })]
          })]
        })]
      })
    }));

    function dH(xx, Ex) {
      return xx ? Ex ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountNoLoginButtonTitle" : "auth:deleteAccountButtonTitle"
    }
    var GH = Hx(37344),
      uH = Hx(5038),
      aH = Hx(1755),
      RH = Hx(2487),
      tH = Hx(11612),
      AH = Hx(37350);

    function bH() {
      const {
        t: xx
      } = (0, fx.J)();
      return (0, RH.m)("localPlayerAlive") ? (0, hx.jsx)(tH.e, {
        icon: "camera-alt",
        title: xx("screenshotMode:title"),
        sub: xx("screenshotMode:entrySub"),
        onClick: AH.g
      }) : null
    }
    var QH = Hx(37367);
    const nH = [.8, .9, 1, 1.1, 1.25],
      wH = (0, Kx.memo)((function(xx) {
        let {
          inGame: Ex
        } = xx;
        const {
          t: Hx,
          selectedLanguage: Kx
        } = (0, fx.J)(), {
          clientEscMenuOptions: rx,
          showDebugOverlay: vx,
          isTouchScreen: Bx
        } = (0, Dx.j)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), ox = (0, ux.l)("hideCoordinates");
        let cx = "settingsMenu:showCoordinates",
          Tx = "settingsMenu:showChunkCoordinates";

        function px(xx) {
          const Ex = new Intl.DisplayNames([xx], {
            type: "language"
          }).of(xx);
          return Ex.charAt(0).toUpperCase() + Ex.slice(1)
        }
        return ox && (cx = "settingsMenu:showCoordinatesHidden", Tx = "settingsMenu:showChunkCoordinatesHidden"), (0, hx.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [Ex && Rx.featureFlags.canUseInviteLinks && (0, hx.jsxs)("div", {
            className: "SettingBox",
            children: [(0, hx.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: Hx("settingsMenu:inviteLink")
            }), (0, hx.jsx)(GH.f, {})]
          }), (0, hx.jsxs)("div", {
            className: "SettingBox",
            children: [(0, hx.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: Hx("settingsMenu:language")
            }), (0, hx.jsx)(uH.d, {
              options: Object.entries(fx.m).map((xx => {
                let [Ex, Hx] = xx;
                return {
                  label: (0, hx.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, hx.jsx)("img", {
                      src: Hx.flagImg,
                      alt: "flag"
                    }), (0, hx.jsxs)("span", {
                      children: [px(Ex), " ", (0, hx.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", Ex, ")"]
                      })]
                    })]
                  }),
                  value: Ex
                }
              })),
              value: Kx.code,
              onChange: xx => {
                nE.c.get().setCurrentLanguage(xx.value)
              }
            })]
          }), (0, hx.jsx)(wx.h, {
            label: Hx("settingsMenu:uiSize"),
            options: nH.map((xx => ({
              value: String(xx),
              label: `${Math.round(100*xx)}%`
            }))),
            value: String(rx.uiSize),
            onChange: xx => {
              Dx.d.setClientEscMenuOptions({
                uiSize: Number(xx)
              })
            },
            circleInfoText: Hx("settingsMenu:uiSizeInfo")
          }), Ex && Bx && (0, QH.e)() && (0, hx.jsx)(bH, {}), !(0, Rx.isMobileApp)() && (0, aH.k)() && Rx.featureFlags.useForceRotateForceFullscreenOverlay && (0, hx.jsx)(wx.d, {
            label: Hx("settingsMenu:disableFullscreenMode"),
            checked: rx.disableFullscreen,
            onClick: xx => {
              Dx.d.setClientEscMenuOptions({
                disableFullscreen: xx
              })
            }
          }), (0, hx.jsx)(wx.d, {
            label: Hx(cx),
            checked: rx.showCoordinates,
            onClick: xx => {
              Dx.d.setClientEscMenuOptions({
                showCoordinates: xx
              })
            },
            disabled: ox
          }), (0, hx.jsx)(wx.d, {
            label: Hx(Tx),
            checked: rx.showChunkCoordinates,
            onClick: xx => {
              Dx.d.setClientEscMenuOptions({
                showChunkCoordinates: xx
              })
            },
            disabled: ox
          }), (0, hx.jsx)(wx.d, {
            label: Hx("settingsMenu:showFps"),
            checked: rx.showFPS,
            onClick: xx => {
              Dx.d.setClientEscMenuOptions({
                showFPS: xx
              })
            }
          }), (0, hx.jsx)(wx.d, {
            label: Hx("settingsMenu:disableBunnyHopping"),
            checked: rx.disableBunnyHopping,
            onClick: xx => {
              Dx.d.setClientEscMenuOptions({
                disableBunnyHopping: xx
              })
            }
          }), (0, KH.y)() && (0, hx.jsx)(wx.d, {
            label: Hx("settingsMenu:showChat"),
            checked: rx.showChat,
            onClick: xx => {
              Dx.d.setClientEscMenuOptions({
                showChat: xx
              })
            }
          }), (0, hx.jsx)(wx.d, {
            label: Hx("settingsMenu:showDebugOverlay"),
            checked: vx,
            onClick: xx => {
              Dx.d.set({
                showDebugOverlay: xx
              })
            }
          }), Rx.featureFlags.useSocialFeatures && (0, hx.jsx)(wx.d, {
            label: Hx("settingsMenu:showFriendOnlineToasts"),
            checked: rx.showFriendOnlineToasts,
            onClick: xx => {
              Dx.d.setClientEscMenuOptions({
                showFriendOnlineToasts: xx
              })
            }
          }), (0, hx.jsx)(wx.d, {
            label: Hx("settingsMenu:showNewItemIndicator"),
            checked: rx.showNewItemIndicator,
            onClick: xx => {
              Dx.d.setClientEscMenuOptions({
                showNewItemIndicator: xx
              })
            }
          }), (0, hx.jsx)(wx.d, {
            label: Hx("settingsMenu:showTeamSymbols"),
            checked: rx.showTeamSymbols,
            onClick: xx => {
              Dx.d.setClientEscMenuOptions({
                showTeamSymbols: xx
              })
            },
            circleInfoText: Hx("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      DH = (0, Kx.memo)((function() {
        const {
          t: xx
        } = (0, fx.J)(), {
          soundVolume: Ex,
          musicVolume: Hx,
          clientEscMenuOptions: Kx
        } = (0, Dx.j)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, hx.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, hx.jsx)(wx.i, {
            name: xx("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Hx,
            onChange: xx => {
              Dx.d.set({
                musicVolume: Math.round(100 * xx) / 100
              })
            },
            format: xx => xx.toFixed(2)
          }), (0, hx.jsx)(wx.i, {
            name: xx("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Ex,
            onChange: xx => {
              Dx.d.set({
                soundVolume: Math.round(100 * xx) / 100
              })
            },
            format: xx => xx.toFixed(2)
          }), (0, hx.jsx)(wx.d, {
            label: xx("settingsMenu:showSoundDirections"),
            checked: Kx.showSoundDirections,
            onClick: xx => {
              Dx.d.setClientEscMenuOptions({
                showSoundDirections: xx
              })
            },
            circleInfoText: xx("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var FH = Hx(1068),
      XH = Hx(1766),
      qH = Hx(2946),
      gH = Hx(2930),
      VH = Hx(2764);
    const IH = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function lH() {
      const {
        t: xx
      } = (0, fx.J)(), Ex = (0, VH.b)(), {
        mobilePushNotificationsCanAsk: Hx
      } = (0, Dx.j)(["mobilePushNotificationsCanAsk"]), [rx, vx] = (0, Kx.useState)(null), [Bx, ox] = (0, Kx.useState)(!1), [cx, px] = (0, Kx.useState)(null), [Px, Zx] = (0, Kx.useState)(!1), jx = (0, Kx.useCallback)((() => {
        (0, qH.e)().then((xx => {
          Ex.current && (vx(xx), ox(!1))
        })).catch((xx => {
          console.error("Failed to load push notification targets:", xx), Ex.current && ox(!0)
        }))
      }), [Ex]), Yx = (0, Kx.useCallback)((() => {
        (0, gH.d)().then((xx => {
          Ex.current && px((() => xx))
        }))
      }), [Ex]);
      (0, Kx.useEffect)((() => {
        jx()
      }), [jx]), (0, Kx.useEffect)((() => {
        Yx()
      }), [Yx, Hx]), (0, XH.g)(qH.k, jx);
      const Sx = null === rx ? [] : Object.keys(IH).filter((xx => rx[xx] > 0));
      return (0, hx.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, hx.jsx)("div", {
          className: "SliderText",
          children: xx("notificationSettings:pushNotifications")
        }), null === rx && Bx && (0, hx.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: xx("notificationSettings:pushTargetsLoadFailed")
        }), null !== rx && 0 === Sx.length && (0, hx.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: xx("notificationSettings:pushTargetsNone")
        }), Sx.length > 0 && (0, hx.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: Sx.map((Ex => {
            var Hx;
            return (0, hx.jsx)("li", {
              children: xx(IH[Ex], {
                count: null !== (Hx = null === rx || void 0 === rx ? void 0 : rx[Ex]) && void 0 !== Hx ? Hx : 0
              })
            }, Ex)
          }))
        }), null !== cx && (0, hx.jsx)(Tx.f, {
          className: "PushNotificationSettingsButton",
          loading: Px,
          onClick: () => {
            Zx(!0), cx().catch((xx => {
              console.error("Failed to turn on push notifications:", xx)
            })).finally((() => {
              Ex.current && (Zx(!1), Yx())
            }))
          },
          children: xx("notificationSettings:pushTurnOn")
        })]
      })
    }
    var yH = Hx(4269),
      UH = Hx(2915),
      kH = Hx(2011),
      MH = Hx(42);
    async function JH() {
      return "dailyDropReminderAsked_" + (await Vx.userContextManager.getCurrentUserContext()).whamm
    }

    function eH(xx) {
      return async function(xx) {
        if (xx.remindersOn || (0, Dx.g)(Dx.d.get("gameState"))) return null;
        const Ex = await JH();
        if (null !== MH.j.getItem(Ex)) return null;
        const [Hx, Kx] = await Promise.all([(0, gH.d)().catch((xx => (console.error("Couldn't tell whether this device can take push notifications:", xx), null))), mH()]);
        if (null === Hx && !Kx) return null;
        if (null !== Hx && ((0, UH.b)() || (0, gH.e)())) return null;
        return {
          askedKey: Ex,
          requester: Hx
        }
      }(xx).catch((xx => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", xx), null)))
    }

    function mH() {
      return (0, qH.e)().then((xx => xx.app + xx.browser + xx.msnPlay > 0), (xx => (console.error("Couldn't tell where push notifications reach this account:", xx), !0)))
    }
    async function LH(xx) {
      const Ex = (0, yH.A)({
          remindersOn: !0
        }),
        Hx = null === xx ? Promise.resolve() : xx(),
        [Kx, rx] = await Promise.allSettled([Ex, Hx]);
      "rejected" === Kx.status && console.error("Failed to turn on Lucky Skin Block reminders:", Kx.reason), "rejected" === rx.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", rx.reason), "rejected" !== Kx.status && "rejected" !== rx.status || kH.l.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const OH = {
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
      WH = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function iH(xx) {
      let {
        setting: Ex,
        value: Hx
      } = xx;
      const {
        t: rx
      } = (0, fx.J)(), vx = (0, VH.b)(), [ox, cx] = (0, Kx.useState)(null), [Tx, px] = (0, Kx.useState)(!1), [Px, Zx] = (0, Kx.useState)(null);
      return (0, Kx.useEffect)((() => {
        "remindersOn" === Ex && (0, gH.d)().then((xx => {
          vx.current && Zx((() => xx))
        }), (xx => {
          console.error("Couldn't tell whether this device can take push notifications:", xx)
        }))
      }), [Ex, vx]), (0, hx.jsx)(wx.d, {
        className: Bx()({
          DailyDropSettingFailed: Tx
        }),
        label: rx(WH[Ex].label),
        checked: null !== ox && void 0 !== ox ? ox : Hx,
        note: Tx ? rx("dailyDrop:settingFailed") : void 0,
        onClick: xx => {
          null === ox && (cx(xx), px(!1), xx && null !== Px && Px().catch((xx => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", xx)
          })), (0, yH.x)("daily_drop.setting", `${WH[Ex].reportAs}_${xx?"on":"off"}`), "remindersOn" === Ex && JH().then((xx => {
            MH.j.setItem(xx, !0)
          }), (xx => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", xx)
          })), (0, yH.A)("hidden" === Ex ? {
            hidden: xx
          } : {
            remindersOn: xx
          }).catch((xx => {
            console.error(`Failed to save the Lucky Skin Block's ${Ex} setting:`, xx), vx.current && px(!0)
          })).finally((() => {
            vx.current && cx(null)
          })))
        }
      })
    }
    const zH = (0, Kx.memo)((function() {
      const {
        t: xx
      } = (0, fx.J)(), {
        clientEscMenuOptions: Ex
      } = (0, Dx.j)(["clientEscMenuOptions"]), {
        userContext: Hx
      } = (0, dx.c)(), Kx = Hx.dailyDrop;
      return (0, hx.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Rx.featureFlags.useSocialFeatures && (0, hx.jsx)(wx.h, {
          label: xx("notificationSettings:friendRequests"),
          options: FH.b.map((Ex => ({
            value: Ex,
            label: xx(OH[Ex].label)
          }))),
          value: Ex.friendRequestNotifications,
          onChange: xx => {
            Dx.d.setClientEscMenuOptions({
              friendRequestNotifications: xx
            })
          },
          circleInfoText: (0, hx.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: FH.b.map((Ex => (0, hx.jsxs)("div", {
              children: [(0, hx.jsx)("b", {
                children: xx(OH[Ex].label)
              }), ": ", xx(OH[Ex].info)]
            }, Ex)))
          })
        }), null !== Kx && (0, hx.jsxs)(hx.Fragment, {
          children: [(0, hx.jsx)(iH, {
            setting: "remindersOn",
            value: Kx.remindersOn
          }), (0, hx.jsx)(iH, {
            setting: "hidden",
            value: Kx.hidden
          })]
        }), (0, hx.jsx)(lH, {})]
      })
    }));
    var NH = Hx(37376),
      CH = Hx(873),
      sH = Hx(982),
      xK = Hx(1035),
      EK = Hx(5330),
      HK = Hx(5322),
      KK = Hx(735),
      rK = Hx(30),
      vK = Hx(1118),
      BK = Hx(1134),
      oK = Hx(1124);

    function fK() {
      const {
        t: xx
      } = (0, fx.J)(), {
        clientEscMenuOptions: Ex
      } = (0, Dx.j)(["clientEscMenuOptions"]), Hx = (0, oK.o)(vK.p), rx = (0, Kx.useRef)({
        landscape: !1,
        portrait: !1
      });
      rx.current.landscape ||= (0, BK.d)(), rx.current.portrait ||= (0, BK.h)();
      const vx = function(xx, Ex, Hx) {
        return xx ? Ex ? ["portrait", "landscape"] : ["portrait"] : Hx ? ["landscape", "portrait"] : ["landscape"]
      }(Hx, rx.current.landscape, rx.current.portrait);
      return (0, hx.jsx)(hx.Fragment, {
        children: vx.map((Hx => {
          const Kx = function(xx) {
              return "portrait" === xx ? "cameraFOVPortrait" : "cameraFOV"
            }(Hx),
            rx = "portrait" === Hx || vx.length > 1,
            Bx = xx("portrait" === Hx ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, hx.jsx)(wx.i, {
            name: rx ? `${xx("settingsMenu:fieldOfView")} (${Bx})` : xx("settingsMenu:fieldOfView"),
            min: vK.k,
            max: vK.g,
            step: 1,
            initValue: Ex[Kx],
            onChange: xx => {
              Dx.d.setClientEscMenuOptions("cameraFOVPortrait" === Kx ? {
                cameraFOVPortrait: xx
              } : {
                cameraFOV: xx
              })
            }
          }, Hx)
        }))
      })
    }
    var cK = Hx(37370);
    var TK = Hx(2391),
      pK = Hx(6359),
      hK = Hx(6261);
    const PK = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function ZK(xx) {
      return PK.has(xx) ? tx.gameBridge.lookup("oR", null) : null
    }

    function jK(xx) {
      if (!(0, KK.F)(Dx.d.get("clientEscMenuOptions")[xx])) return Dx.d.get("clientEscMenuOptions")[xx];
      const Ex = ZK(xx);
      return null !== Ex ? Ex[PK.get(xx)] : MH.j.getItem(xx)
    }

    function YK(xx, Ex, Hx) {
      return null !== Hx && xx >= Ex && Hx > xx
    }

    function SK(xx) {
      let Ex, Hx = null;
      const Kx = {
        own(Kx) {
          const rx = function(xx, Ex) {
            if ((0, KK.F)(MH.j.getItem(xx))) return null;
            const Hx = "vertical" === PK.get(xx) ? 1 : 0;
            return (0, TK.g)((0, pK.g)()[Hx], Ex[Hx], (0, NH.d)(Ex)[Hx])
          }(xx, Kx);
          return void 0 !== Ex && rx === Ex || (Hx = rx), Hx
        },
        toSave(xx, Hx, rx) {
          const vx = Kx.own(rx);
          return Ex = YK(xx, Hx, vx) ? vx : xx, Ex
        }
      };
      return Kx
    }

    function dK(xx, Ex, Hx) {
      return Kx => {
        const rx = Ex.own(Hx);
        return YK(Kx, xx, rx) ? `\u2066${`${rx}\xa0\u2192\xa0${Kx}`}\u2069` : String(Kx)
      }
    }

    function GK(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ex;
      if ("useTouchControls" === xx) return void(0, hK.b)(Ex);
      xx in Dx.d.get("clientEscMenuOptions") && Dx.d.setClientEscMenuOptions({
        [xx]: Ex
      });
      const Kx = ZK(xx);
      null !== Kx && tx.gameBridge.send("setChunkAddDistance", {
        ...Kx,
        [PK.get(xx)]: Ex
      }), MH.j.setItem(xx, Hx)
    }
    var uK = Hx(6368),
      aK = Hx(37380);

    function RK() {
      var xx;
      const {
        t: Ex
      } = (0, fx.J)(), {
        clientEscMenuOptions: Hx
      } = (0, Dx.j)(["clientEscMenuOptions"]), [rx, vx] = (0, Kx.useState)(!1), [Bx, ox] = (0, Kx.useState)(!1), cx = () => {
        vx((0, aK.q)()), ox((0, uK.e)("pixelScale"))
      };
      (0, Kx.useEffect)((() => (cx(), (0, aK.w)(cx))), []), (0, XH.g)("appManagerUpdated|clientEscMenuOptions", cx);
      const Tx = Hx.pixelSmoothing && (Bx || rx) ? (0, hx.jsx)(tK, {
        on: !Bx
      }) : null;
      return (0, hx.jsx)(wx.i, {
        name: Ex("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (xx = Hx.pixelScale) && void 0 !== xx ? xx : 1,
        onChange: xx => {
          const Ex = xx !== Dx.d.get("clientEscMenuOptions").pixelScale || (0, aK.o)();
          Ex && (0, uK.i)("pixelScale"), Dx.d.setClientEscMenuOptions({
            pixelScale: xx
          }), Ex && (0, aK.d)()
        },
        circleInfoText: Ex("settingsMenu:pixelScaleInfo"),
        note: rx ? Ex("settingsMenu:pixelScaleLowered") : void 0,
        format: xx => `${xx}x`,
        labelAction: Tx
      })
    }

    function tK(xx) {
      let {
        on: Ex
      } = xx;
      const {
        t: Hx
      } = (0, fx.J)();
      return (0, hx.jsx)(Tx.ab, {
        ariaLabel: Hx("settingsMenu:pixelScaleAutoLabel"),
        active: Ex,
        pressed: Ex,
        onClick: () => {
          Ex ? (0, uK.i)("pixelScale") : ((0, uK.b)("pixelScale"), Dx.d.setClientEscMenuOptions({
            pixelScale: (0, Rx.getDeviceDefaultPixelScale)()
          })), (0, aK.d)()
        },
        children: Hx("settingsMenu:pixelScaleAuto")
      })
    }
    var AK = Hx(37395),
      bK = Hx(37397),
      QK = Hx(37402);

    function nK(xx) {
      var Ex, rx, vx;
      let {
        minChunkAddDist: ox,
        getValue: cx,
        onChange: Tx,
        setApplySettingsCallback: px
      } = xx;
      const {
        t: Px
      } = (0, fx.J)(), {
        clientEscMenuOptions: Zx
      } = (0, Dx.j)(["clientEscMenuOptions", "showDistantNametags"]), jx = (0, Kx.useRef)(Zx.antiAliasing), Yx = (0, Kx.useRef)(Zx.useWebGpu), [Sx, dx] = (0, Kx.useState)(null), [Gx, ax] = (0, Kx.useState)(!1), [tx, Ax] = (0, Kx.useState)((() => (0, HK.f)(Rx.featureFlags.settings.canUseShaderPacks))), [bx] = (0, Kx.useState)((() => Dx.d.isWebGpuDefaultOff())), [Qx] = (0, Kx.useState)(sH.l), [nx] = (0, Kx.useState)(xK.g), [Xx] = (0, Kx.useState)((() => !0 === MH.j.getItem(rH.nc)));
      (0, Kx.useEffect)((() => {
        let xx = !1;
        return (0, Rx.hasUsableWebGpuAdapter)().then((async Ex => {
          const Hx = !Ex && await (0, QK.f)();
          xx || (dx(Ex || Hx), ax(Hx))
        })), (0, HK.j)(Rx.featureFlags.settings.canUseShaderPacks) && (0, EK.g)().then((async Ex => {
          const Kx = null !== Ex && await async function(xx) {
            const [{
              isShaderPackActive: Ex
            }, {
              loadPageShaderPackCompiler: Kx
            }] = await Promise.all([Hx.e(182).then((() => Hx(9076))), Promise.all([Hx.e(104), Hx.e(175)]).then((() => Hx(9037)))]);
            return Ex(xx, await Kx())
          }(Ex);
          xx || Ax(Kx)
        })), () => {
          xx = !0
        }
      }), []);
      const qx = (!(tx && !Xx) || !Gx) && Sx,
        gx = function(xx, Ex, Hx, Kx, rx, vx) {
          return vx ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : (0, cK.e)(Hx, Kx) && !0 === Ex ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== Ex ? "settingsMenu:newWebGpu" : rx ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: xx && !1 !== Ex,
            disabled: !0 !== Ex
          }
        }(Zx.useWebGpu, qx, tx, bx, Qx, nx),
        Vx = (0, ux.l)("lightingOverride"),
        Ix = !(0, KK.F)(Vx);
      let lx = "settingsMenu:enableLighting";
      Ix && (lx = Vx ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const yx = xx => {
          var Ex, Hx;
          const Kx = null !== (Ex = xx.antiAliasing) && void 0 !== Ex ? Ex : Zx.antiAliasing,
            rx = null !== (Hx = xx.useWebGpu) && void 0 !== Hx ? Hx : Zx.useWebGpu,
            vx = Kx !== jx.current || rx !== Yx.current;
          px(vx ? () => wx.k : null)
        },
        Ux = (0, ux.l)("fogChunkDistanceOverride"),
        kx = (0, ux.l)("fogBlockDistanceOverride"),
        Mx = !(0, KK.F)(Ux) || !(0, KK.F)(kx),
        Jx = Mx ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [ex, mx] = (0, NH.d)(ox),
        [Lx, Ox] = (0, bK.e)(ox),
        Wx = Px("settingsMenu:chunkLoadDistanceDeviceLimit"),
        ix = Math.min(null !== (Ex = cx("chunkHorizAddDist")) && void 0 !== Ex ? Ex : ox[0], Lx),
        [zx] = (0, Kx.useState)((() => SK("chunkHorizAddDist"))),
        [Nx] = (0, Kx.useState)((() => SK("chunkVertAddDist"))),
        Cx = !Mx && function(xx, Ex) {
          return !0 === xx.showFog && xx.fogChunkDistance > Ex
        }(Zx, ix);
      return (0, hx.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, hx.jsx)(wx.i, {
          name: Px("settingsMenu:horizontalChunkLoadDistance"),
          min: ox[0],
          max: ex,
          selectableMax: Lx,
          cappedNote: Wx,
          cappedNoteOnPush: !0,
          formatLabel: dK(Lx, zx, ox),
          step: 1,
          initValue: ix,
          onChange: xx => {
            !0 === cx("showFog") && xx < cx("fogChunkDistance") && Tx("fogChunkDistance", xx), Tx("chunkHorizAddDist", xx, zx.toSave(xx, Lx, ox)), rK.l.ap("updatedChunkLoadDist")
          },
          circleInfoText: Px("settingsMenu:chunkLoadDistanceInfo")
        }), (0, hx.jsx)(wx.i, {
          name: Px("settingsMenu:verticalChunkLoadDistance"),
          min: ox[1],
          max: mx,
          selectableMax: Ox,
          cappedNote: Wx,
          cappedNoteOnPush: !0,
          formatLabel: dK(Ox, Nx, ox),
          step: 1,
          initValue: Math.min(null !== (rx = cx("chunkVertAddDist")) && void 0 !== rx ? rx : ox[1], Ox),
          onChange: xx => {
            Tx("chunkVertAddDist", xx, Nx.toSave(xx, Ox, ox)), rK.l.ap("updatedChunkLoadDist")
          },
          circleInfoText: Px("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, hx.jsx)(wx.d, {
          label: Px("settingsMenu:chunkFadeIn"),
          checked: Zx.chunkFadeIn,
          onClick: xx => {
            Dx.d.setClientEscMenuOptions({
              chunkFadeIn: xx
            })
          },
          circleInfoText: Px("settingsMenu:chunkFadeInInfo")
        }), Fx.devTools.supports("chunkBorders") && (0, hx.jsx)(wx.d, {
          label: Px("settingsMenu:showChunkBorders"),
          checked: Zx.showChunkBorders,
          onClick: xx => {
            Dx.d.setClientEscMenuOptions({
              showChunkBorders: xx
            })
          },
          circleInfoText: Px("settingsMenu:showChunkBordersInfo")
        }), (0, hx.jsx)(wx.d, {
          label: Px(lx),
          checked: Zx.enableLighting,
          onClick: xx => {
            Dx.d.setClientEscMenuOptions({
              enableLighting: xx
            })
          },
          disabled: Ix
        }), (0, hx.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, hx.jsx)(wx.d, {
            label: Px(Jx),
            checked: Zx.showFog,
            onClick: xx => {
              Dx.d.setClientEscMenuOptions({
                showFog: xx
              })
            },
            disabled: Mx,
            className: Bx()({
              SettingBoxWarning: Cx
            })
          }), (0, hx.jsx)(wx.i, {
            name: Px("settingsMenu:fogChunkDistance"),
            min: ox[0],
            max: CH.f.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (vx = Zx.fogChunkDistance) && void 0 !== vx ? vx : ox[0],
            onChange: xx => {
              Dx.d.setClientEscMenuOptions({
                fogChunkDistance: xx
              }), rK.l.ap("fogChunkDistanceChanged", xx)
            },
            circleInfoText: Px("settingsMenu:fogChunkDistanceInfo"),
            disabled: Mx || !1 === cx("showFog"),
            className: Bx()({
              SettingBoxWarning: Cx
            })
          }), Cx && (0, hx.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: Px("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, hx.jsx)(fK, {}), (0, hx.jsx)(wx.d, {
          label: Px("settingsMenu:disableViewBobbing"),
          checked: Zx.disableBobbing,
          onClick: xx => {
            Dx.d.setClientEscMenuOptions({
              disableBobbing: xx
            })
          },
          circleInfoText: Px("settingsMenu:disableViewBobbingInfo")
        }), (0, hx.jsx)(wx.d, {
          label: Px("settingsMenu:antiAliasing"),
          checked: Zx.antiAliasing,
          onClick: xx => {
            yx({
              antiAliasing: xx
            }), (0, uK.i)("antiAliasing"), Dx.d.setClientEscMenuOptions({
              antiAliasing: xx
            })
          },
          circleInfoText: Px("settingsMenu:antiAliasingInfo")
        }), (0, hx.jsx)(RK, {}), (0, hx.jsx)(wx.d, {
          label: Px("settingsMenu:pixelSmoothing"),
          checked: Zx.pixelSmoothing,
          onClick: xx => {
            Dx.d.setClientEscMenuOptions({
              pixelSmoothing: xx
            })
          },
          circleInfoText: Px("settingsMenu:pixelSmoothingInfo")
        }), (0, hx.jsx)(wx.d, {
          label: Px("settingsMenu:distantNametags"),
          checked: (0, AK.d)(),
          onClick: xx => {
            Dx.d.set({
              showDistantNametags: xx
            })
          },
          circleInfoText: Px("settingsMenu:distantNametagsInfo")
        }), (0, hx.jsx)(wx.d, {
          label: Px(gx.translationKey),
          checked: gx.checked,
          onClick: xx => {
            yx({
              useWebGpu: xx
            }), Dx.d.setClientEscMenuOptions({
              useWebGpu: xx
            })
          },
          circleInfoText: Px("settingsMenu:newWebGpuInfo"),
          disabled: gx.disabled
        })]
      })
    }
    var wK = Hx(11583),
      DK = Hx(37408),
      FK = Hx(11596),
      XK = Hx(11670),
      qK = Hx(37414);
    const gK = {
        color: 16777215,
        name: "white"
      },
      VK = {
        color: 0,
        name: "black"
      },
      IK = [gK, {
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
      }, VK],
      lK = [VK, gK];

    function yK(xx) {
      return `${xx} px`
    }

    function UK(xx) {
      return `${xx}%`
    }

    function kK(xx) {
      let {
        settings: Ex,
        onChange: Hx
      } = xx;
      const {
        t: Kx
      } = (0, fx.J)(), rx = (xx, Kx) => {
        Hx((0, qK.s)(Ex, xx, Kx))
      }, vx = function(xx, Hx) {
        let Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yK;
        const {
          min: vx,
          max: Bx,
          step: ox
        } = qK.c[xx];
        return (0, hx.jsx)(wx.i, {
          name: Hx,
          min: vx,
          max: Bx,
          step: ox,
          initValue: Ex[xx],
          format: Kx,
          onChange: Ex => {
            rx(xx, Ex)
          }
        }, xx)
      }, Bx = (xx, Hx, vx) => (0, hx.jsx)(XK.b, {
        label: xx,
        value: (0, qK.k)(Ex[Hx]),
        swatches: vx.map((xx => {
          let {
            color: Ex,
            name: Hx
          } = xx;
          return {
            colour: (0, qK.k)(Ex),
            label: Kx(`crosshairSettings:color_${Hx}`)
          }
        })),
        customLabel: Kx("crosshairSettings:customColor"),
        onChange: xx => {
          const Ex = (0, qK.n)(xx);
          null !== Ex && rx(Hx, Ex)
        }
      }), ox = ["lines", "dot", "circle"].filter((xx => Ex[xx])), cx = (xx, Hx, Kx) => (0, hx.jsx)(wx.d, {
        label: Hx,
        checked: Ex[xx],
        disabled: 1 === ox.length && ox[0] === xx,
        circleInfoText: Kx,
        onClick: Ex => {
          rx(xx, Ex)
        }
      }, xx), Tx = "shapes" === Ex.style;
      return (0, hx.jsxs)(hx.Fragment, {
        children: [(0, hx.jsx)(wx.h, {
          label: Kx("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: Kx("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: Kx("crosshairSettings:styleShapes")
          }],
          value: Ex.style,
          onChange: xx => {
            rx("style", xx)
          }
        }), Bx(Kx("crosshairSettings:color"), "color", IK), vx("opacity", Kx("crosshairSettings:opacity"), UK), !Tx && vx("size", Kx("crosshairSettings:size"), UK), Tx && (0, hx.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [cx("lines", Kx("crosshairSettings:lines")), Ex.lines && vx("lineLength", Kx("crosshairSettings:lineLength")), Ex.lines && vx("lineThickness", Kx("crosshairSettings:lineThickness")), Ex.lines && vx("gap", Kx("crosshairSettings:gap")), Ex.lines && cx("tStyle", Kx("crosshairSettings:tStyle"))]
        }), Tx && (0, hx.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [cx("dot", Kx("crosshairSettings:dot")), Ex.dot && vx("dotSize", Kx("crosshairSettings:dotSize"))]
        }), Tx && (0, hx.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [cx("circle", Kx("crosshairSettings:circle")), Ex.circle && vx("circleRadius", Kx("crosshairSettings:circleRadius")), Ex.circle && vx("circleThickness", Kx("crosshairSettings:circleThickness"))]
        }), (0, hx.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [vx("outline", Kx("crosshairSettings:outline"), (xx => xx > 0 ? yK(xx) : Kx("crosshairSettings:off"))), Ex.outline > 0 && Bx(Kx("crosshairSettings:outlineColor"), "outlineColor", lK)]
        }), cx("growOnClick", Kx("crosshairSettings:growOnClick")), Tx && cx("forGuns", Kx("crosshairSettings:forGuns"), Kx("crosshairSettings:forGunsInfo"))]
      })
    }
    var MK = Hx(1497),
      JK = Hx(6762),
      eK = Hx(6880),
      mK = Hx(6921),
      LK = Hx(6938);
    const OK = ["sky", "grass", "stone", "sand", "snow", "night"],
      WK = "4rem";

    function iK(xx) {
      return {
        backgroundImage: `url(${xx})`,
        backgroundSize: `${WK} ${WK}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function zK(xx) {
      return {
        ...(() => {
          switch (xx) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return iK(JK);
            case "stone":
              return iK(eK);
            case "sand":
              return iK(mK);
            case "snow":
              return iK(LK);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function NK(xx) {
      return Object.freeze({
        ...qK.f,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...xx
      })
    }
    const CK = [{
        id: "default",
        settings: qK.f
      }, {
        id: "cross",
        settings: NK({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: NK({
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
        settings: NK({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: NK({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: NK({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: NK({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: NK({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      sK = ["growOnClick", "forGuns"];
    var xr = Hx(37417);

    function Er(xx) {
      let {
        label: Ex,
        selected: Hx,
        onClick: Kx,
        className: rx,
        style: vx,
        children: ox
      } = xx;
      return (0, hx.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": Hx,
        title: Ex,
        "aria-label": Ex,
        "data-pad-focusable": !0,
        className: Bx()("CrosshairBackdropSwatch", rx, {
          Selected: Hx
        }),
        style: vx,
        onClick: Kx,
        children: ox
      })
    }

    function Hr(xx) {
      let {
        backdrop: Ex,
        onChange: Hx,
        game: Kx
      } = xx;
      const {
        t: rx
      } = (0, fx.J)();
      return (0, hx.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": rx("crosshairSettings:background"),
        children: [Kx && (0, hx.jsx)(Er, {
          label: rx("crosshairSettings:bg_game"),
          selected: Kx.selected,
          onClick: Kx.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, hx.jsx)(ox.c, {
            name: "cube"
          })
        }), OK.map((xx => (0, hx.jsx)(Er, {
          label: rx(`crosshairSettings:bg_${xx}`),
          selected: !(null !== Kx && void 0 !== Kx && Kx.selected) && xx === Ex,
          style: zK(xx),
          onClick: () => {
            Hx(xx)
          }
        }, xx)))]
      })
    }

    function Kr(xx) {
      let {
        settings: Ex,
        touch: Hx,
        backdrop: Kx,
        onChange: rx
      } = xx;
      const {
        t: vx
      } = (0, fx.J)(), ox = function(xx) {
        var Ex;
        return null !== (Ex = CK.find((Ex => (0, qK.o)(Ex.settings, xx, sK)))) && void 0 !== Ex ? Ex : null
      }(Ex);
      return (0, hx.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": vx("crosshairSettings:presets"),
        children: CK.map((xx => {
          const fx = (null === ox || void 0 === ox ? void 0 : ox.id) === xx.id;
          return (0, hx.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": fx,
            "data-pad-focusable": !0,
            className: Bx()("CrosshairPreset", {
              Selected: fx
            }),
            onClick: () => {
              rx(function(xx, Ex) {
                return {
                  ...Ex.settings,
                  growOnClick: xx.growOnClick,
                  forGuns: xx.forGuns
                }
              }(Ex, xx))
            },
            children: [(0, hx.jsx)("div", {
              className: "CrosshairPresetStage",
              style: zK(Kx),
              children: (0, hx.jsx)(xr.d, {
                settings: xx.settings,
                touch: Hx,
                inPreview: !0
              })
            }), (0, hx.jsx)("div", {
              className: "CrosshairPresetName",
              children: vx(`crosshairSettings:preset_${xx.id}`)
            })]
          }, xx.id)
        }))
      })
    }
    var rr = Hx(2097);

    function vr(xx, Ex) {
      const [Hx, rx] = (0, Kx.useState)(!1), vx = () => {
        rx(!1)
      }, [Bx, ox] = (0, Kx.useState)(!1), fx = (0, Kx.useRef)({
        growOnClick: xx.growOnClick,
        forGuns: xx.forGuns
      });
      (0, Kx.useEffect)((() => {
        const Ex = fx.current;
        fx.current = {
          growOnClick: xx.growOnClick,
          forGuns: xx.forGuns
        }, (xx.growOnClick && !Ex.growOnClick || xx.forGuns && !Ex.forGuns) && ox(!0)
      }), [xx.growOnClick, xx.forGuns]), (0, Kx.useEffect)((() => {
        if (!Bx) return;
        const xx = setTimeout((() => {
          ox(!1)
        }), 600);
        return () => {
          clearTimeout(xx)
        }
      }), [Bx]);
      const cx = Hx || Bx;
      return {
        view: {
          pressed: cx,
          spread: cx && xx.forGuns && !xx.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: xx => {
            !xx.target.closest(Ex) && (0, rr.c)(xx.currentTarget, xx.pointerId) && rx(!0)
          },
          onPointerUp: vx,
          onPointerCancel: vx,
          onLostPointerCapture: vx
        }
      }
    }

    function Br(xx) {
      let {
        settings: Ex,
        touch: Hx,
        backdrop: Kx,
        className: rx,
        children: vx,
        label: ox
      } = xx;
      const fx = vr(Ex, ".CrosshairStageControls");
      return (0, hx.jsxs)(WE.b, {
        level: 2,
        className: Bx()("CrosshairStage", rx),
        style: zK(Kx),
        ...fx.handlers,
        children: [(0, hx.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": ox,
          children: (0, hx.jsx)(xr.d, {
            settings: Ex,
            touch: Hx,
            inPreview: !0,
            ...fx.view
          })
        }), vx]
      })
    }
    const or = "crosshairFullScreen";

    function fr(xx) {
      let {
        settings: Ex,
        touch: Hx,
        backdrop: vx,
        onBackdrop: cx,
        inGame: px,
        onChange: Px,
        onClose: Zx
      } = xx;
      const {
        t: jx
      } = (0, fx.J)(), Yx = (0, Kx.useRef)(null);
      (0, MK.t)("popup", Yx, Zx),
      function(xx) {
        const Ex = (0, Kx.useRef)(xx);
        Ex.current = xx, (0, Kx.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [or]: !0
          }, "");
          let xx = !1;
          const Hx = () => {
            xx = !0, Ex.current()
          };
          return window.addEventListener("popstate", Hx), () => {
            var Ex;
            window.removeEventListener("popstate", Hx), !xx && null !== (Ex = window.history.state) && void 0 !== Ex && Ex[or] && window.history.back()
          }
        }), [])
      }(Zx);
      const Sx = (0, Kx.useRef)(Zx);
      Sx.current = Zx, (0, Kx.useEffect)((() => {
        function xx(xx) {
          "Escape" === xx.key && (xx.stopPropagation(), Sx.current())
        }
        return window.addEventListener("keydown", xx, !0), () => {
          window.removeEventListener("keydown", xx, !0)
        }
      }), []);
      const dx = vr(Ex, ".CrosshairFullScreenPanel"),
        [Gx, ux] = (0, Kx.useState)(!0),
        ax = Gx && px;
      (0, Kx.useEffect)((() => {
        if (ax) return Dx.d.set({
          crosshairGameView: !0
        }), () => {
          Dx.d.set({
            crosshairGameView: !1
          })
        }
      }), [ax]);
      const [Rx, tx] = (0, Kx.useState)(!0);
      return (0, rx.createPortal)((0, hx.jsxs)("div", {
        ref: Yx,
        className: "CrosshairFullScreen",
        style: ax ? void 0 : zK(vx),
        ...dx.handlers,
        children: [(0, hx.jsx)(xr.d, {
          settings: Ex,
          touch: Hx,
          inEditor: !0,
          ...dx.view
        }), (0, hx.jsxs)(WE.b, {
          level: 2,
          className: Bx()("CrosshairFullScreenPanel", {
            Collapsed: !Rx
          }),
          children: [(0, hx.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, hx.jsx)(Hr, {
              backdrop: vx,
              onChange: xx => {
                ux(!1), cx(xx)
              },
              game: px ? {
                selected: ax,
                onSelect: () => {
                  ux(!0)
                }
              } : void 0
            }), (0, hx.jsx)(Tx.ab, {
              className: "CrosshairPanelToggle",
              ariaLabel: jx(Rx ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                tx(!Rx)
              },
              children: (0, hx.jsx)(ox.c, {
                name: Rx ? "caret-up" : "pen"
              })
            }), (0, hx.jsx)(Tx.f, {
              className: "CrosshairFullScreenDone",
              onClick: Zx,
              padDefaultFocus: !0,
              children: jx("crosshairSettings:done")
            })]
          }), Rx && (0, hx.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, hx.jsx)(Kr, {
              settings: Ex,
              touch: Hx,
              backdrop: vx,
              onChange: Px
            }), (0, hx.jsx)(kK, {
              settings: Ex,
              onChange: Px
            })]
          })]
        })]
      }), document.body)
    }
    var cr = Hx(4991),
      Tr = Hx(37430);

    function pr(xx) {
      let {
        settings: Ex,
        onChange: Hx
      } = xx;
      const {
        t: rx
      } = (0, fx.J)(), vx = (0, Tr.f)(Ex), [cx, px] = (0, cr.h)(), [Px, Zx] = (0, Kx.useState)(!1), jx = (0, Kx.useRef)(null), [Yx, Sx] = (0, cr.h)(), [dx, Gx] = (0, Kx.useState)(!1);
      return (0, hx.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, hx.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, hx.jsxs)(Tx.ab, {
            className: Bx()("CrosshairCopy", {
              ActiveSecondaryButton: cx
            }),
            onClick: () => {
              (0, cr.f)(vx, {
                useShareSheet: !1,
                onOutcome: xx => {
                  Zx("failed" === xx), "copied" === xx && px()
                }
              })
            },
            children: [(0, hx.jsx)(ox.c, {
              name: cx ? "check" : "copy"
            }), " ", rx(cx ? "general:copied" : "crosshairSettings:copy")]
          }), (0, hx.jsx)(Qx.b, {
            className: "CrosshairPaste",
            domRef: jx,
            ariaLabel: rx("crosshairSettings:paste"),
            placeholderText: rx("crosshairSettings:paste"),
            onValueChange: xx => {
              const Ex = (0, Tr.c)(xx);
              Gx(!Ex && xx.trim().length >= Tr.b), Ex && (Hx(Ex), jx.current.value = "", Sx())
            }
          })]
        }), Px && (0, hx.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: vx,
          "aria-label": rx("crosshairSettings:copy"),
          onFocus: xx => {
            xx.currentTarget.select()
          }
        }), (0, hx.jsxs)("div", {
          "aria-live": "polite",
          children: [dx && (0, hx.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: rx("crosshairSettings:pasteInvalid")
          }), Yx && !dx && (0, hx.jsx)("div", {
            className: "CrosshairShareNote",
            children: rx("crosshairSettings:applied")
          })]
        })]
      })
    }
    var hr = Hx(37437);
    let Pr = "sky";

    function Zr(xx) {
      let {
        showing: Ex
      } = xx;
      const {
        t: Hx
      } = (0, fx.J)(), {
        isTouchScreen: rx,
        gameState: vx,
        clientEscMenuOptions: Bx
      } = (0, Dx.j)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), cx = (0, hr.k)(), [px, Px] = (0, Kx.useState)(Pr), Zx = xx => {
        Pr = xx, Px(xx)
      }, [jx, Yx] = (0, Kx.useState)(!1);
      return (0, Kx.useEffect)((() => {
        Ex || Yx(!1)
      }), [Ex]), (0, hx.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, hx.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, hx.jsx)(Br, {
            className: "CrosshairPreviewStage",
            settings: cx,
            touch: rx,
            backdrop: px,
            label: Hx("crosshairSettings:preview"),
            children: (0, hx.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, hx.jsx)(Hr, {
                backdrop: px,
                onChange: Zx
              }), (0, hx.jsxs)(Tx.ab, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  Yx(!0)
                },
                children: [(0, hx.jsx)(ox.c, {
                  name: "expand"
                }), " ", Hx("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, hx.jsx)("div", {
          className: "SettingBox",
          children: (0, hx.jsx)(Kr, {
            settings: cx,
            touch: rx,
            backdrop: px,
            onChange: hr.f
          })
        }), (0, hx.jsx)(pr, {
          settings: cx,
          onChange: hr.f
        }), rx && (0, hx.jsx)(FK.c, {
          note: (0, DK.c)(rx, Bx.touchActionButtons) ? Hx("crosshairSettings:touchNote") : void 0
        }), (0, hx.jsx)(kK, {
          settings: cx,
          onChange: hr.f
        }), jx && (0, hx.jsx)(fr, {
          settings: cx,
          touch: rx,
          backdrop: px,
          onBackdrop: Zx,
          inGame: "inGame" === vx,
          onChange: hr.f,
          onClose: () => {
            Yx(!1)
          }
        })]
      })
    }
    var jr = Hx(11589),
      Yr = Hx(1726),
      Sr = Hx(7387),
      dr = Hx(37446),
      Gr = Hx(6100),
      ur = Hx(2398),
      ar = Hx(37451),
      Rr = Hx(11706),
      tr = Hx(1077);
    const Ar = (0, Kx.memo)((function() {
      const {
        clientEscMenuOptions: xx
      } = (0, Dx.j)(["clientEscMenuOptions"]), {
        recording: Ex,
        clipping: Hx,
        hasClipBuffer: rx
      } = (0, RH.m)("replayRecorder"), vx = (0, RH.l)("connectedGame", (xx => xx.replay)), ox = (0, Gr.j)(), fx = !1 === (0, ux.l)("canRecordReplays"), cx = !(0, ar.i)();
      (0, Kx.useEffect)((() => {
        tx.gameBridge.send("setRecorderPrefs", {
          clipping: xx.enableClipping,
          clipSeconds: xx.clipDurationSeconds
        })
      }), [xx.enableClipping, xx.clipDurationSeconds]);
      const px = ox || vx,
        Px = !px && !fx && !cx,
        Zx = Ex || Px,
        jx = Px,
        Yx = jx && Hx && !Ex;

      function Sx() {
        Zx && tx.gameBridge.send("toggleRecording", null)
      }
      return (0, hx.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, hx.jsxs)("div", {
          className: "SettingBox",
          children: [(0, hx.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: Ex ? (0, hx.jsxs)(hx.Fragment, {
              children: [(0, hx.jsxs)(Tx.W, {
                className: "ReplayViewerCategoryButton",
                onClick: Sx,
                disabled: !Zx,
                children: [(0, hx.jsx)("span", {
                  children: "Stop Recording"
                }), (0, hx.jsx)(ur.c, {
                  noaAction: "recordGame"
                })]
              }), (0, hx.jsx)(dr.e, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, hx.jsxs)(Tx.f, {
              className: "ReplayViewerCategoryButton",
              onClick: Sx,
              disabled: !Zx,
              children: [(0, hx.jsx)("span", {
                children: "Start Recording"
              }), (0, hx.jsx)(ur.c, {
                noaAction: "recordGame"
              })]
            })
          }), cx && (0, hx.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: Rr.e.appCantSave.text
          }), fx && !cx && (0, hx.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), px && !Ex && !cx && (0, hx.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, hx.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, hx.jsx)(wx.d, {
            label: "Enable clipping",
            checked: xx.enableClipping,
            disabled: !jx,
            onClick: function(xx) {
              jx && Dx.d.setClientEscMenuOptions({
                enableClipping: xx
              })
            },
            className: Bx()({
              SettingBoxDisabled: !jx
            })
          }), (0, hx.jsx)(wx.i, {
            name: "Clip duration (seconds)",
            min: tr.j,
            max: tr.i,
            step: tr.c,
            initValue: xx.clipDurationSeconds,
            onChange: function(xx) {
              Dx.d.setClientEscMenuOptions({
                clipDurationSeconds: xx
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !jx || !xx.enableClipping
          })]
        }), (0, hx.jsxs)("div", {
          className: "SettingBox",
          children: [(0, hx.jsxs)(Tx.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              Yx && tx.gameBridge.send("saveClip", null)
            },
            disabled: !Yx,
            children: [(0, hx.jsx)("span", {
              children: "Record clip"
            }), (0, hx.jsx)(ur.c, {
              noaAction: "recordClip"
            })]
          }), xx.enableClipping && !rx && jx && !Ex && (0, hx.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), Ex && (0, hx.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, hx.jsxs)("div", {
          className: "SettingBox",
          children: [(0, hx.jsxs)(Tx.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, Gr.g)(!0), Dx.d.set({
                openEverythingMenuName: null
              })
            },
            disabled: ox,
            children: [(0, hx.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, hx.jsx)(ur.c, {
              noaAction: "replayViewerOpen"
            })]
          }), ox && (0, hx.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, hx.jsxs)("div", {
          className: "SettingBox",
          children: [(0, hx.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, hx.jsx)("iframe", {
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
    var br = Hx(4706);

    function Qr() {
      return Promise.all([Hx.e(104), Hx.e(174), Hx.e(175), Hx.e(170)]).then((() => Hx(42621))).then((xx => ({
        default: xx.ShaderPackCategory
      })), (xx => (console.error("Failed to load the shader pack settings", xx), {
        default: nr
      })))
    }

    function nr() {
      const {
        t: xx
      } = (0, fx.J)();
      return (0, hx.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: xx("shaderPack:tabLoadFailed")
      })
    }
    var wr = Hx(1722),
      Dr = Hx(864);
    const Fr = /party\s*voice/i;
    let Xr = !1;

    function qr(xx) {
      return Object.keys(xx).some((xx => xx.startsWith("__reactFiber$")))
    }
    const gr = ".MenuSideBarBody, .MenuSideBarSection";

    function Vr(xx) {
      var Ex;
      return (null !== (Ex = xx.textContent) && void 0 !== Ex ? Ex : "").replace(/\s+/g, " ").trim()
    }

    function Ir(xx) {
      for (const Ex of function(xx) {
          const Ex = new Set;
          for (const Hx of xx.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) Ex.add(Hx);
          for (const Hx of [xx, ...xx.querySelectorAll(gr)])
            for (const xx of Hx.children) Ex.add(xx);
          return [...Ex]
        }(xx))
        if (!qr(Ex) || !Ex.matches(gr) && Fr.test(Vr(Ex))) return Ex;
      return null
    }

    function lr(xx) {
      return xx.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const yr = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function Ur(xx) {
      const Ex = document.createTreeWalker(xx, NodeFilter.SHOW_TEXT, {
        acceptNode: xx => {
          var Ex, Hx;
          return yr.has(null !== (Ex = null === (Hx = xx.parentElement) || void 0 === Hx ? void 0 : Hx.tagName.toUpperCase()) && void 0 !== Ex ? Ex : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let vx = Ex.nextNode(); null !== vx; vx = Ex.nextNode()) {
        var Hx;
        const xx = (null !== (Hx = vx.textContent) && void 0 !== Hx ? Hx : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== xx) {
          var Kx, rx;
          return (null !== (Kx = null === (rx = xx.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === rx ? void 0 : rx[0]) && void 0 !== Kx ? Kx : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function kr(xx, Ex) {
      const Hx = lr(Ex).slice(0, 40) || "blank";
      return `${(lr(xx.toLowerCase())||"none").slice(0,Math.max(23,Dr.W-1-Hx.length))}:${Hx}`.slice(0, Dr.W)
    }

    function Mr(xx, Ex) {
      const Hx = 10 ** Ex;
      return Math.round(xx * Hx) / Hx
    }

    function Jr(xx, Ex) {
      return `${Mr(xx,1)}x${Mr(Ex,1)}`
    }

    function er(xx, Ex, Hx, Kx) {
      return `${Jr(xx,Ex)}+${Mr(Hx,1)}+${Mr(Kx,1)}`
    }

    function mr() {
      var xx, Ex;
      const Hx = [`inner ${Jr(window.innerWidth,window.innerHeight)}`, `screen ${Jr(window.screen.width,window.screen.height)}`],
        Kx = window.visualViewport;
      Kx && Hx.push(`visual ${er(Kx.width,Kx.height,Kx.offsetLeft,Kx.offsetTop)}@${Mr(Kx.scale,2)}`), Hx.push(`dpr ${Mr(window.devicePixelRatio,2)}`, "fullscreen " + ((0, aH.u)() ? "yes" : "no"));
      const rx = null === (xx = window.screen.orientation) || void 0 === xx ? void 0 : xx.type;
      rx && Hx.push(`orientation ${rx}`);
      const vx = null !== (Ex = document.getElementById("wasm-game-canvas")) && void 0 !== Ex ? Ex : document.getElementById("noa-canvas");
      if (vx) {
        const xx = vx.getBoundingClientRect(),
          Ex = "hidden" === getComputedStyle(vx).visibility ? " hidden" : "";
        Hx.push(`canvas ${er(xx.width,xx.height,xx.left,xx.top)}${Ex}`)
      } else Hx.push("canvas none");
      return Hx.join(" ")
    }
    let Lr = null;
    const Or = ["bug", "feedback"],
      Wr = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      ir = ["idea", "balance", "like", "dislike", "other"],
      zr = {
        bug: Wr,
        feedback: ir
      },
      Nr = ["minor", "moderate", "urgent"];
    const Cr = ["image/png", "image/jpeg", "image/webp"],
      sr = [...Cr, "video/mp4", "video/webm"];
    const xv = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      Ev = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var Hv = Hx(37458),
      Kv = Hx(1415);
    const rv = 1024 * Number.parseInt("32KB", 10),
      vv = ["recentErrors", "deviceLines"];

    function Bv(xx) {
      var Ex;
      return (new TextEncoder).encode(null !== (Ex = JSON.stringify(xx)) && void 0 !== Ex ? Ex : "").length
    }

    function ov(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var xx, Ex;
          const Hx = null !== (xx = null === (Ex = Vx.userContextManager.peekCurrentUserContext()) || void 0 === Ex ? void 0 : Ex.getMetricsCookies()) && void 0 !== xx ? xx : null;
          return rv - (null === Hx ? 4096 : Bv(Hx) + 512)
        }(),
        Hx = xx;
      for (const Kx of vv) {
        if (Bv(Hx) <= Ex) break;
        const xx = {
          ...Hx.context
        };
        delete xx[Kx], Hx = {
          ...Hx,
          context: xx
        }
      }
      return Hx
    }
    var fv = Hx(738),
      cv = Hx(444),
      Tv = Hx(1820),
      pv = Hx(2125),
      hv = Hx(5531),
      Pv = Hx(2275),
      Zv = Hx(1646),
      jv = Hx(1185);
    async function Yv(xx, Ex) {
      let Hx;
      const Kx = new Promise((xx => {
        Hx = setTimeout((() => {
          xx(!1)
        }), Ex)
      }));
      try {
        return await Promise.race([xx.then((() => !0)), Kx])
      } finally {
        clearTimeout(Hx)
      }
    }
    var Sv = Hx(1171),
      dv = Hx(1651),
      Gv = Hx(2246);
    async function uv(xx) {
      const Ex = xv,
        Kx = (0, jv.e)(),
        rx = {
          build: "" === Kx ? String(fv.d) : `${fv.d}+${Kx}`,
          client: Pv.v.client,
          site: gx.siteUsed,
          userAgent: navigator.userAgent.slice(0, Ex.userAgentLength),
          language: nE.c.get().getCurrentLanguageCode()
        },
        vx = (0, Sv.peekVisitSessionId)();
      null !== vx && (rx.visitSessionId = vx);
      const Bx = (0, Tv.b)().route.slice(0, Ex.routeLength);
      "" !== Bx && (rx.route = Bx), rx.viewport = function() {
        var xx;
        return null !== (xx = Lr) && void 0 !== xx ? xx : mr()
      }().slice(0, Ex.stringLength);
      const ox = (0, hv.k)();
      null !== ox && (rx.replayRecordingId = ox);
      const fx = pv.appBridge.appHello;
      if (fx) {
        rx.app = {
          platform: fx.platform
        };
        const xx = [fx.appVersion, "" === fx.build ? "" : `(${fx.build})`].filter(Boolean).join(" ");
        "" !== xx && (rx.app.version = xx.slice(0, Ex.stringLength))
      }
      const cx = (0, dv.k)();
      null !== cx.renderBackend && (rx.renderBackend = cx.renderBackend.slice(0, Ex.stringLength));
      const Tx = (0, Zv.c)();
      if (null !== Tx.gameNameWithVariation) {
        rx.game = Tx.gameNameWithVariation, null !== Tx.lobbyName && (rx.lobby = (0, cv.D)(Tx.lobbyName) ? String(Tx.lobbyName) : "private");
        const xx = function(xx) {
          if (null !== xx) try {
            return new URL(xx).host || void 0
          } catch {
            return
          }
        }(Tx.websocketUrl);
        void 0 !== xx && (rx.serverId = xx.slice(0, Ex.stringLength)), null !== cx.fps && (rx.fps = Math.round(10 * cx.fps) / 10), null !== cx.pingMs && (rx.pingMs = Math.round(cx.pingMs))
      } else void 0 !== xx && "" !== xx && (rx.game = xx.slice(0, Ex.stringLength));
      const px = function() {
        const xx = xv.recentErrorFieldLength;
        return (0, Gv.n)().slice(-xv.recentErrors).map((Ex => {
          let {
            atMs: Hx,
            kind: Kx,
            code: rx,
            message: vx,
            fingerprint: Bx
          } = Ex;
          const ox = {
            atMs: Math.round(Hx),
            kind: Kx.slice(0, xx),
            code: rx.slice(0, xx),
            message: vx
          };
          return null !== Bx && (ox.fingerprint = Bx), ox
        }))
      }();
      px.length > 0 && (rx.recentErrors = px);
      const hx = await async function() {
        let xx;
        return await Yv((async () => {
          const Ex = await Hx.e(39).then((() => Hx(37191)));
          await Yv(Ex.clientHintsRead, 300), xx = Ex.debugDeviceLines().slice(0, xv.deviceLines).map((xx => xx.slice(0, xv.deviceLineLength)))
        })().catch((xx => {
          console.warn("The player report's device lines didn't load", xx)
        })), 1500), xx
      }();
      return void 0 !== hx && (rx.deviceLines = hx), rx
    }
    var av = Hx(1595);
    let Rv = null,
      tv = !1,
      Av = null,
      bv = 0;
    const Qv = new Set;

    function nv() {
      return !0 === Rv && !tv
    }

    function wv() {
      for (const Ex of [...Qv]) try {
        Ex()
      } catch (xx) {
        console.warn("A player report listener threw", xx)
      }
    }

    function Dv() {
      return null !== Av || null !== Rv || performance.now() < bv || (Av = (0, av.j)(fE.B).catch((xx => (console.warn("The player reports flag couldn't be read", xx), null))).then((xx => {
        if (Av = null, null === xx) return void(bv = performance.now() + 6e4);
        const Ex = nv();
        Rv = xx, nv() !== Ex && wv()
      }))), nv()
    }

    function Fv(xx) {
      const {
        maxAttachments: Ex,
        contentTypes: Hx
      } = function(xx) {
        return xx ? {
          maxAttachments: 2,
          contentTypes: Cr
        } : {
          maxAttachments: 5,
          contentTypes: sr
        }
      }(xx);
      return {
        maxFiles: Ex,
        contentTypes: Hx,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function Xv() {
      return Fv(function() {
        var xx;
        const Ex = null === (xx = Vx.userContextManager.peekCurrentUserContext()) || void 0 === xx ? void 0 : xx.signedInAccountId();
        return void 0 === Ex || null === Ex
      }())
    }

    function qv(xx, Ex) {
      let {
        kind: Hx,
        category: Kx,
        severity: rx,
        text: vx,
        files: Bx
      } = xx;
      if (!(Hx in zr)) return "invalid";
      if (!zr[Hx].includes(Kx)) return "badCategory";
      if (! function(xx, Ex) {
          return void 0 === Ex || null === Ex ? "bug" !== xx : Nr.includes(Ex)
        }(Hx, rx)) return "badSeverity";
      if (vx.length < Ex.minTextLength) return "textTooShort";
      if (vx.length > Ex.maxTextLength) return "textTooLong";
      if (Bx.length > Ex.maxFiles) return "tooManyAttachments";
      for (const ox of Bx) {
        if (!Ex.contentTypes.includes(ox.type)) return "attachmentTypeNotAllowed";
        if (ox.size < 1) return "invalid";
        if (ox.size > Ex.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function gv(xx, Ex) {
      const Hx = new Set,
        Kx = new Set;
      return await Promise.all(xx.map((async xx => {
        const rx = Ex[xx.index];
        void 0 === rx || Kx.has(xx.index) || (Kx.add(xx.index), await async function(xx, Ex) {
          try {
            const Hx = await fetch(xx.uploadUrl, {
                method: "PUT",
                headers: xx.headers,
                body: Ex,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, Kv.z)(Hv.u + (0, Hv.y)(Ex.size))
              }),
              Kx = Hx.ok || 412 === Hx.status;
            return Kx || console.warn(`A player report attachment's upload was answered ${Hx.status}`), Kx
          } catch (Hx) {
            return console.warn("A player report attachment didn't upload", Hx instanceof Error ? Hx.name : ""), !1
          }
        }(xx, rx) && Hx.add(xx.index))
      }))), Ex.flatMap(((xx, Ex) => Hx.has(Ex) ? [] : [Ex]))
    }

    function Vv(xx) {
      if (!(xx instanceof sx.c)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === xx.httpCode) {
        const Ex = xx.responseBody,
          Hx = function(xx) {
            return "string" === typeof xx && Ev.includes(xx)
          }(null === Ex || void 0 === Ex ? void 0 : Ex.reason) ? Ex.reason : "invalid";
        return "disabled" === Hx ? (function() {
          const xx = nv();
          tv = !0, xx && wv()
        }(), {
          ok: !1,
          reason: Hx
        }) : "rateLimited" === Hx ? {
          ok: !1,
          reason: Hx
        } : {
          ok: !1,
          reason: "refused",
          refusal: Hx
        }
      }
      return 429 === xx.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === xx.httpCode || 400 === xx.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function Iv(xx) {
      return (0, Vx.postJsonWithMetricsCookiesAndJsonResponse)(`${HH.clientSideServerUrls.indexUrl}/index/player-report/submit`, xx, {
        retries: 0
      })
    }
    async function lv(xx) {
      try {
        if (!1 === Rv || tv) return {
          ok: !1,
          reason: "disabled"
        };
        const Hx = {
            ...xx,
            text: xx.text.trim(),
            files: [...xx.files]
          },
          Kx = qv(Hx, Xv());
        if (null !== Kx) return {
          ok: !1,
          reason: "refused",
          refusal: Kx
        };
        const rx = Hx.files.map((xx => ({
            contentType: xx.type,
            byteLength: xx.size
          }))),
          vx = await uv(Hx.game).catch((xx => (console.warn("A player report's context couldn't be read", xx), {}))),
          Bx = {
            kind: Hx.kind,
            category: Hx.category,
            text: Hx.text,
            attachments: rx,
            context: vx
          };
        let ox;
        void 0 !== Hx.severity && (Bx.severity = Hx.severity);
        try {
          ox = await async function(xx) {
            const Ex = ov(xx);
            try {
              return await Iv(Ex)
            } catch (Hx) {
              const Kx = ov(xx, 0);
              if (!(Hx instanceof sx.c) || 413 !== Hx.httpCode || JSON.stringify(Kx) === JSON.stringify(Ex)) throw Hx;
              return await Iv(Kx)
            }
          }(Bx)
        } catch (Ex) {
          return Vv(Ex)
        }
        const fx = !0 === ox.attachmentsRefused,
          cx = fx ? [] : await gv(Array.isArray(ox.uploads) ? ox.uploads : [], Hx.files);
        return {
          ok: !0,
          reportId: String(ox.reportId),
          attachmentsFailed: cx.length,
          attachmentsRefused: fx
        }
      } catch (Hx) {
        return console.warn("A player report couldn't be sent", Hx instanceof Error ? Hx.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var yv = Hx(4667);
    const Uv = {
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
    let kv = Uv,
      Mv = null,
      Jv = 0;

    function ev() {
      var xx;
      const Ex = Vx.userContextManager.peekCurrentUserContextOwner();
      return null === Ex ? null : null !== (xx = Ex.signedInAccountId()) && void 0 !== xx ? xx : "guest"
    }

    function mv(xx, Ex) {
      return xx.kind === Ex.kind && xx.categories.bug === Ex.categories.bug && xx.categories.feedback === Ex.categories.feedback && xx.severities.bug === Ex.severities.bug && xx.severities.feedback === Ex.severities.feedback && xx.text === Ex.text && xx.game === Ex.game
    }

    function Lv() {
      const xx = ev();
      return null !== xx && null !== Mv && xx !== Mv && Wv(), {
        opened: kv,
        owner: null !== xx && void 0 !== xx ? xx : Mv,
        confirmedSends: Jv
      }
    }

    function Ov(xx, Ex) {
      kv = function(xx) {
        let {
          categories: Ex,
          text: Hx,
          game: Kx
        } = xx;
        return null === Ex.bug && null === Ex.feedback && "" === Hx && "" === Kx
      }(xx) ? Uv : xx, Mv = null !== Ex && void 0 !== Ex ? Ex : ev()
    }

    function Wv() {
      kv = Uv, Mv = null
    }
    const iv = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      zv = {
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
      Nv = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      Cv = {
        minor: "feedback:severityMinor",
        moderate: "feedback:severityModerate",
        urgent: "feedback:severityUrgent"
      },
      sv = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      xB = 1048576;

    function EB(xx) {
      return xx.contentTypes.some((xx => xx.startsWith("video/")))
    }

    function HB(xx) {
      return {
        min: String(xx.minTextLength),
        max: String(xx.maxFiles),
        size: String(Math.floor(xx.maxFileBytes / xB))
      }
    }
    const KB = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function rB(xx, Ex) {
      return "attachmentTypeNotAllowed" !== xx || EB(Ex) ? KB[xx] : "feedback:fileTypeImages"
    }
    var vB = Hx(5569);
    const BB = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function oB(xx) {
      var Ex;
      const Hx = null === (Ex = /\.([a-z0-9]+)$/i.exec(xx.name)) || void 0 === Ex ? void 0 : Ex[1].toLowerCase(),
        Kx = "" === xx.type && void 0 !== Hx ? BB[Hx] : void 0;
      return void 0 === Kx ? xx : new File([xx], xx.name, {
        type: Kx,
        lastModified: xx.lastModified
      })
    }

    function fB(xx, Ex) {
      return xx.contentTypes.some((xx => xx === Ex))
    }

    function cB(xx) {
      let {
        files: Ex,
        onChange: Hx,
        limits: rx,
        disabled: vx
      } = xx;
      const {
        t: Bx
      } = (0, fx.J)(), cx = (0, Kx.useRef)(null), [px, Px] = (0, Kx.useState)(null), Zx = HB(rx);
      return (0, hx.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, hx.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, hx.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [EB(rx) && Bx("feedback:attachHintClips", Zx), !EB(rx) && Bx("feedback:attachHintImages", Zx)]
          }), (0, hx.jsx)("input", {
            ref: cx,
            type: "file",
            accept: rx.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: xx => {
              var Kx;
              const vx = Array.from(null !== (Kx = xx.target.files) && void 0 !== Kx ? Kx : []);
              xx.target.value = "";
              const Bx = function(xx, Ex, Hx) {
                const Kx = [...xx];
                let rx = null;
                for (const vx of Ex.map(oB)) {
                  let xx = null;
                  fB(Hx, vx.type) ? 0 === vx.size ? xx = "invalid" : vx.size > Hx.maxFileBytes ? xx = "attachmentTooLarge" : Kx.length >= Hx.maxFiles && (xx = "tooManyAttachments") : xx = "attachmentTypeNotAllowed", null === xx ? Kx.push(vx) : rx ??= xx
                }
                return {
                  files: Kx,
                  refusal: rx
                }
              }(Ex, vx, rx);
              Px(Bx.refusal), Hx(Bx.files)
            }
          }), (0, hx.jsx)(Tx.f, {
            className: "PlayerFeedbackAttachButton",
            disabled: vx || Ex.length >= rx.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, vB.e)(cx.current)
            },
            children: Bx("feedback:attach")
          })]
        }), Ex.length > 0 && (0, hx.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: Ex.map(((xx, Kx) => {
            return (0, hx.jsxs)(WE.b, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, hx.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: xx.name
              }), (0, hx.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (rx = xx.size, rx >= xB ? `${(rx/xB).toFixed(1)} MB` : `${Math.max(1,Math.round(rx/1024))} KB`)
              }), (0, hx.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": Bx("feedback:removeFile", {
                  name: xx.name
                }),
                onClick: () => {
                  Px(null), Hx(Ex.filter(((xx, Ex) => Ex !== Kx)))
                },
                children: (0, hx.jsx)(ox.c, {
                  name: "xmark"
                })
              })]
            }, `${Kx}:${xx.name}`);
            var rx
          }))
        }), null !== px && (0, hx.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: Bx(rB(px, rx), Zx)
        })]
      })
    }

    function TB(xx, Ex) {
      return xx.attachmentsRefused && Ex > 0 ? "feedback:sentWithoutAttachments" : xx.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : "feedback:sent"
    }

    function pB(xx) {
      let {
        shown: Ex,
        onSent: Hx
      } = xx;
      const {
        t: rx
      } = (0, fx.J)(), {
        gameState: vx
      } = (0, Dx.j)(["gameState"]), Bx = Xv(), [ox] = (0, Kx.useState)(Lv), {
        opened: cx
      } = ox, [px, Px] = (0, Kx.useState)(cx.kind), [Zx, jx] = (0, Kx.useState)(cx.categories), [Yx, Sx] = (0, Kx.useState)(cx.severities), [dx, Gx] = (0, Kx.useState)(cx.text), [ux, ax] = (0, Kx.useState)(cx.game), [tx, Ax] = (0, Kx.useState)([]), [bx, nx] = (0, Kx.useState)(!1), [wx, Fx] = (0, Kx.useState)(null), [Xx, qx] = (0, Kx.useState)(0), gx = (0, Kx.useRef)(!0), Vx = (0, Kx.useRef)(Ex);
      Vx.current = Ex;
      const Ix = (0, Kx.useRef)(!1),
        lx = (0, Kx.useRef)(cx);
      lx.current = {
        kind: px,
        categories: Zx,
        severities: Yx,
        text: dx,
        game: ux
      }, (0, Kx.useEffect)((() => () => {
        gx.current = !1, Ix.current || function(xx, Ex) {
          Ex.confirmedSends !== Jv && mv(xx, Ex.opened) || Ov(xx, Ex.owner)
        }(lx.current, ox)
      }), [ox]);
      const yx = "bug" === px,
        Ux = Zx[px],
        kx = Yx[px],
        Mx = dx.trim(),
        Jx = Mx.length >= Bx.minTextLength,
        ex = null !== Ux && Jx && !bx,
        mx = "inGame" !== vx,
        Lx = !(0, Rx.isMobileApp)(),
        Ox = HB(Bx),
        Wx = async () => {
          if (null === Ux || !ex) return;
          nx(!0), Fx(null);
          const xx = ux.trim(),
            Ex = {
              kind: px,
              category: Ux,
              ...null === kx ? {} : {
                severity: kx
              },
              text: Mx,
              files: tx,
              ...mx && "" !== xx ? {
                game: xx
              } : {}
            },
            Kx = lx.current;
          let rx;
          Ix.current = !0, Ov(Kx, ox.owner);
          try {
            rx = await lv(Ex)
          } catch (fx) {
            console.warn("The feedback form's report threw", fx), rx = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === rx.ok) return Jv++, mv(kv, Kx) && Wv(), kH.l.showMessage({
            translationKey: TB(rx, tx.length)
          }), void Hx();
          if (!gx.current || !Vx.current) {
            const xx = "disabled" === rx.reason ? "feedback:disabled" : function(xx) {
              const Ex = ev();
              return mv(kv, xx) && (null === Ex || null === Mv || Ex === Mv)
            }(Kx) ? "feedback:failedKept" : "feedback:failed";
            kH.l.showMessage({
              translationKey: xx
            })
          }
          if (!gx.current) return;
          const vx = function(xx, Ex) {
            switch (xx.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return rB(xx.refusal, Ex);
              default:
                return "feedback:failed"
            }
          }(rx, Bx);
          Ix.current = !1, nx(!1), Fx(vx)
        }, ix = yx ? Wr.map((xx => ({
          value: xx,
          label: rx(zv[xx])
        }))) : ir.map((xx => ({
          value: xx,
          label: rx(Nv[xx])
        })));
      return (0, hx.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, hx.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: bx,
          children: (0, hx.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, hx.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, hx.jsx)(yv.d, {
                className: "PlayerFeedbackKind",
                ariaLabel: rx("feedback:title"),
                options: Or.map((xx => ({
                  value: xx,
                  label: rx(iv[xx])
                }))),
                value: px,
                onChange: Px
              })
            }), (0, hx.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, hx.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: rx("feedback:type")
              }), (0, hx.jsx)(uH.d, {
                options: ix,
                value: null !== Ux && void 0 !== Ux ? Ux : "",
                placeholder: rx("feedback:chooseType"),
                disabled: bx,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: xx => {
                  if (yx && "social" === xx.value) return qx(Xx + 1), void
                  function(xx) {
                    "inGame" === xx ? (Dx.d.set({
                      openEverythingMenuName: rH.l.LOBBY_LEADERBOARD
                    }), kH.l.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : Rx.featureFlags.useSocialFeatures ? (Dx.d.set({
                      openEverythingMenuName: rH.l.SOCIAL
                    }), kH.l.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : kH.l.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(vx);
                  jx(yx ? {
                    ...Zx,
                    bug: xx.value
                  } : {
                    ...Zx,
                    feedback: xx.value
                  })
                }
              }, `${px}-${Xx}`)]
            }), (0, hx.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, hx.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: rx("feedback:howBad")
              }), (0, hx.jsx)(yv.d, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: rx("feedback:howBad"),
                options: Nr.map((xx => ({
                  value: xx,
                  label: rx(Cv[xx])
                }))),
                value: kx,
                onChange: xx => {
                  Sx({
                    ...Yx,
                    [px]: xx
                  })
                }
              })]
            }), mx && (0, hx.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, hx.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: rx("general:game")
              }), (0, hx.jsx)(Qx.b, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: cx.game,
                placeholderText: rx("feedback:gamePlaceholder"),
                ariaLabel: rx("feedback:gamePlaceholder"),
                onValueChange: ax
              })]
            }), (0, hx.jsx)(Qx.b, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: Bx.maxTextLength,
              defaultValue: cx.text,
              placeholderText: rx(sv[px]),
              ariaLabel: rx(sv[px]),
              onValueChange: Gx
            }), (0, hx.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, hx.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!Jx && rx("feedback:tooShort", Ox), Jx && null === Ux && rx("feedback:chooseTypeToSend")]
              }), (0, hx.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${dx.length} / ${Bx.maxTextLength}`
              })]
            }), Lx && (0, hx.jsx)(cB, {
              files: tx,
              onChange: Ax,
              limits: Bx,
              disabled: bx
            }), yx && (0, hx.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: rx("feedback:playerReportNote")
            })]
          })
        }), null !== wx && (0, hx.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: rx(wx, Ox)
        }), (0, hx.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, hx.jsx)(Tx.f, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              Wx()
            },
            disabled: !ex,
            loading: bx,
            children: rx("feedback:send")
          })
        })]
      })
    }

    function hB(xx) {
      let {
        showing: Ex
      } = xx;
      const [Hx, rx] = (0, Kx.useState)(0);
      return (0, Kx.useEffect)((() => {
        Ex && function() {
          try {
            Lr = mr()
          } catch (xx) {
            Lr = null, console.warn("The player report's viewport wasn't read", xx)
          }
        }()
      }), [Ex]), (0, hx.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, hx.jsx)(pB, {
          shown: Ex,
          onSent: () => {
            rx((xx => xx + 1))
          }
        }, Hx)
      })
    }

    function PB() {
      const [xx, Ex] = (0, Kx.useState)(Dv);
      return (0, Kx.useEffect)((() => {
        const xx = () => {
          Ex(Dv())
        };
        return xx(), Hx = xx, Qv.add(Hx), () => {
          Qv.delete(Hx)
        };
        var Hx
      }), []), xx
    }
    const ZB = (0, Kx.lazy)((() => Hx.e(320).then((() => Hx(42609))).then((xx => ({
        default: xx.BloxdInformation
      }))))),
      jB = (0, Kx.lazy)(Qr);

    function YB(xx) {
      return xx ? "general" : "account"
    }
    const SB = new Map,
      dB = (0, Kx.memo)((function(xx) {
        let {
          show: Ex,
          setBeforeResumeCallback: Hx
        } = xx;
        (0, ax.d)();
        const {
          gameState: rx,
          openSettingsCategory: vx
        } = (0, Dx.j)(["gameState", "openSettingsCategory"]), {
          userContext: Bx
        } = (0, dx.c)(), {
          t: cx
        } = (0, fx.J)(), px = (0, Sx.e)(), Px = PB(), Zx = (0, ux.l)("minChunkAddDist"), jx = "inGame" === rx, [Qx, nx] = (0, Kx.useState)(YB(jx)), [wx, Fx] = (0, Kx.useState)(null), [qx, Vx] = (0, Kx.useState)([]), Ix = (0, Kx.useRef)(function() {
          const xx = new Date,
            Ex = 6 * (xx.getMonth() + xx.getDate()) % rH.v.length;
          return [...rH.v, ...rH.v].slice(Ex, Ex + 6)
        }()), lx = (0, Kx.useRef)(null), yx = (0, Kx.useRef)(null), Ux = (0, XH.j)(Yr.g, (0, Yr.c)()), kx = Object.keys(br.e).filter((xx => {
          switch (xx) {
            case "replayViewer":
              return jx;
            case "developerTools":
              return (0, Gx.d)(Bx);
            case "texturePack":
              return Rx.featureFlags.settings.canChangeTexturePack;
            case "qh":
              return Rx.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return Rx.featureFlags.useSocialFeatures || null !== Bx.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== gx.siteUsed;
            case "controller":
              return Rx.featureFlags.useControllerSupport && (Ux || "controller" === Qx);
            case "feedback":
              return Px;
            default:
              return !0
          }
        }));
        (0, XH.g)("toggleFullCoordinateOverlay", (() => {
          const xx = jK("showCoordinates") && jK("showChunkCoordinates") && jK("showFPS");
          GK("showCoordinates", !xx), GK("showChunkCoordinates", !xx), GK("showFPS", !xx), px()
        })), (0, XH.g)("updatedChunkLoadDist", (() => {
          px()
        })), (0, Kx.useEffect)((() => {
          if (Fx(null), null === Dx.d.get("openSettingsCategory")) {
            const xx = (0, wr.k)() ? SB.get(jx) : void 0;
            nx(xx && kx.includes(xx) ? xx : YB(jx))
          }
        }), [Ex]), (0, Kx.useEffect)((() => {
          if (Ex && yx.current) return function(xx) {
            if (Xr) return () => {};
            let Ex = null,
              Hx = null;
            const Kx = () => {
                var xx;
                null !== Hx && (clearTimeout(Hx), Hx = null), null === (xx = Ex) || void 0 === xx || xx.disconnect(), Ex = null
              },
              rx = () => {
                const Ex = Ir(xx);
                null !== Ex && (Xr = !0, Kx(), (0, zE.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: kr(window.location.hostname, Ur(Ex))
                }))
              };
            return Hx = setTimeout((() => {
              Hx = null, rx(), Xr || (Ex = new MutationObserver(rx), Ex.observe(xx, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), Kx
          }(yx.current)
        }), [Ex]), (0, Kx.useEffect)((() => {
          null !== vx && (nx(vx), SB.set(jx, vx), Dx.d.set({
            openSettingsCategory: null
          }))
        }), [vx, jx]), (0, Kx.useLayoutEffect)((() => {
          lx.current && (lx.current.scrollTop = 0)
        }), [Qx, Ex]), (0, Kx.useEffect)((() => {
          "updateLog" === Qx && (0, bx.e)().then(Vx)
        }), [Qx]), (0, Kx.useEffect)((() => {
          if ((0, KK.F)(Zx)) return;
          const [xx, Ex] = (0, pK.g)(), [Hx, Kx] = (0, NH.d)(Zx), rx = (0, TK.g)(Zx[0], xx, Hx), vx = (0, TK.g)(Zx[1], Ex, Kx);
          tx.gameBridge.send("setChunkAddDistance", {
            horizontal: rx,
            vertical: vx
          })
        }), [Zx]);
        const Mx = (0, Kx.useCallback)((async () => {
          wx && (await wx(), Fx(null))
        }), [wx]);

        function Jx() {
          Dx.d.set({
            openEverythingMenuName: null
          })
        }
        return (0, Kx.useEffect)((() => {
          Hx((() => Mx))
        }), [Mx, Hx]), (0, hx.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: Ex ? {} : {
            display: "none"
          },
          children: [(0, hx.jsx)(Yx, {
            columnRef: yx,
            shown: Ex,
            items: kx.map((xx => {
              const Ex = br.e[xx].icon;
              return {
                id: xx,
                faIcon: "string" === typeof Ex ? Ex : void 0,
                iconElement: "string" === typeof Ex ? void 0 : (0, hx.jsx)(Ex, {}),
                title: cx(br.e[xx].displayName),
                redDot: !1
              }
            })),
            selectedItemId: Qx,
            onClick: xx => {
              !async function(xx) {
                await Mx(), nx(xx), SB.set(jx, xx)
              }(xx)
            }
          }), (0, hx.jsxs)("div", {
            ref: lx,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === Qx && (0, hx.jsx)(SH, {
              showing: Ex,
              inGame: jx
            }), "general" === Qx && (0, hx.jsx)(wH, {
              inGame: jx
            }), "audio" === Qx && (0, hx.jsx)(DH, {}), "notifications" === Qx && (0, hx.jsx)(zH, {}), "graphics" === Qx && (0, hx.jsx)(nK, {
              minChunkAddDist: null !== Zx && void 0 !== Zx ? Zx : [2, 2],
              getValue: jK,
              onChange: GK,
              setApplySettingsCallback: Fx
            }), "controls" === Qx && (0, hx.jsx)(wK.d, {}), "crosshair" === Qx && (0, hx.jsx)(Zr, {
              showing: Ex
            }), "controller" === Qx && Rx.featureFlags.useControllerSupport && (0, hx.jsx)(jr.e, {}), Rx.featureFlags.settings.canChangeTexturePack && "texturePack" === Qx && (0, hx.jsx)(Sr.c, {}), Rx.featureFlags.settings.canUseShaderPacks && "qh" === Qx && (0, hx.jsx)(Kx.Suspense, {
              fallback: null,
              children: (0, hx.jsx)(jB, {
                setApplySettingsCallback: Fx
              })
            }), "updateLog" === Qx && (0, hx.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, hx.jsx)("div", {
                className: "UpdateLogsContainer",
                children: qx.map(((xx, Ex) => (0, hx.jsx)(Ax.b, {
                  updateLog: xx,
                  index: Ex,
                  close: Jx
                }, Ex)))
              })
            }), "information" === Qx && (0, hx.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, hx.jsx)(Kx.Suspense, {
                fallback: null,
                children: (0, hx.jsx)(ZB, {})
              })
            }), "alternativeDomains" === Qx && (0, hx.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, hx.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: cx("settingsMenu:unblockedDomainsDescription")
              }), (0, hx.jsx)("div", {
                className: "AlternativeDomainsList",
                children: Ix.current.map((xx => (0, hx.jsxs)(Tx.f, {
                  onClick: () => {
                    window.open(`https://${xx}`)
                  },
                  children: [(0, hx.jsx)(ox.c, {
                    name: "arrow-up-right-from-square"
                  }), " ", xx]
                }, xx)))
              })]
            }), "replayViewer" === Qx && (0, hx.jsx)(Ar, {}), "developerTools" === Qx && (0, hx.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, hx.jsx)(Xx, {
                setApplySettingsCallback: Fx
              })
            }), "feedback" === Qx && (0, hx.jsx)(hB, {
              showing: Ex
            }), null !== wx && (0, hx.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, hx.jsx)(Tx.f, {
                className: "SettingsMenuRightFooterButton",
                onClick: Mx,
                children: cx("general:apply")
              })
            })]
          })]
        })
      }));
    var GB = Hx(4543),
      uB = Hx(3052),
      aB = Hx(4906);
    const RB = (0, Kx.lazy)((() => (0, GB.e)((xx => xx.loadCharacterCustomisationUI()), (xx => xx.CharacterCustomisationUI)))),
      tB = "openCustomisationTab";

    function AB(xx) {
      var Ex, Hx, rx;
      let {
        show: vx
      } = xx;
      const {
        userContext: Bx
      } = (0, dx.c)(), ox = (0, ZE.usePurchasesAllowed)(), fx = (0, Kx.useRef)(null);
      var cx, Tx;
      Bx !== Vx.NULL_USER_CONTEXT && (null === (Ex = fx.current) || void 0 === Ex ? void 0 : Ex.whamm) !== Bx.whamm && (fx.current = {
        whamm: Bx.whamm,
        mountKey: (null !== (cx = null === (Tx = fx.current) || void 0 === Tx ? void 0 : Tx.mountKey) && void 0 !== cx ? cx : -1) + 1
      });
      const [px, Px] = (0, Kx.useState)("characters"), [Zx, jx] = (0, Kx.useState)({
        tab: "characters",
        seq: 0
      }), Sx = xx => {
        jx((Ex => ({
          tab: xx,
          seq: Ex.seq + 1
        })))
      };
      (0, XH.g)(tB, Sx);
      const Gx = null !== (0, aB.h)(),
        ux = Bx.getOwnedCosmeticPacks(),
        ax = rH.Qb.filter((xx => "pet" === xx || "aura" === xx || "hands" === xx || "walk" === xx ? Gx || (0, uB.p)(xx).some((Ex => Ex !== `${xx}_none` && (0, uB.A)(xx, Ex, ux))) : "cape" !== xx && "nameColour" !== xx || ((0, Wx.c)(Bx.getPlayerRanks()) || ox || "cape" === xx && (0, uB.p)(xx).some((Ex => !(0, uB.t)(xx, Ex) && (0, uB.A)(xx, Ex, ux)))))).join(),
        Rx = (0, Kx.useMemo)((() => ax.split(",")), [ax]);
      if (!vx) return null;
      const tx = Rx.map((xx => ({
        id: xx,
        faIcon: rH.G[xx],
        title: rH.K[xx],
        redDot: !1
      })));
      return (0, hx.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, hx.jsx)(Yx, {
          items: tx,
          selectedItemId: px,
          onClick: xx => {
            Sx(xx)
          }
        }), (0, hx.jsx)("div", {
          className: "MenuBody",
          children: (0, hx.jsx)(Kx.Suspense, {
            fallback: (0, hx.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, hx.jsx)(nx.d, {})
            }),
            children: (0, hx.jsx)(RB, {
              sections: Rx,
              jump: Zx,
              onSectionShown: Px
            }, null !== (Hx = null === (rx = fx.current) || void 0 === rx ? void 0 : rx.mountKey) && void 0 !== Hx ? Hx : 0)
          })
        })]
      })
    }
    var bB = Hx(1480),
      QB = Hx(1803),
      nB = Hx(37471),
      wB = Hx(6412),
      DB = Hx(5877),
      FB = Hx(5969),
      XB = Hx(11457),
      qB = Hx(37476),
      gB = Hx(37487),
      VB = Hx(2557),
      IB = Hx(7273);

    function lB(xx) {
      let {
        item: Ex,
        size: Hx
      } = xx;
      const {
        image: Kx,
        schematicId: rx,
        imageColour: vx
      } = Ex;
      if (rx) return (0, hx.jsx)("div", {
        className: "ShopSchematic",
        style: Hx && {
          width: `${Hx.width}rem`,
          height: `${Hx.height}rem`
        },
        children: (0, hx.jsx)(IB.c, {
          game: {
            schematicId: rx
          }
        })
      });
      var Bx, fx, cx;
      if ((0, VB.i)(Kx)) return Hx ? (0, hx.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${Hx.width}rem`,
          height: "0",
          minHeight: `${Hx.height}rem`
        },
        children: (0, hx.jsx)(VB.e, {
          itemName: Kx,
          amount: null !== (Bx = Ex.amount) && void 0 !== Bx ? Bx : 0,
          amountFontSize: Hx.height / 4 + "rem",
          enchantmentTier: null === (fx = Ex.enchant) || void 0 === fx ? void 0 : fx.tier
        })
      }) : (0, hx.jsx)(VB.e, {
        itemName: Kx,
        amount: 0,
        enchantmentTier: null === (cx = Ex.enchant) || void 0 === cx ? void 0 : cx.tier
      });
      const Tx = Kx.slice(-4);
      return ".jpg" === Tx || ".png" === Tx ? (0, hx.jsx)(yB, {
        image: Kx,
        width: null === Hx || void 0 === Hx ? void 0 : Hx.width
      }) : (0, hx.jsx)(ox.c, {
        name: Kx,
        className: "SelectedItemImage",
        style: {
          color: vx
        }
      })
    }

    function yB(xx) {
      let {
        image: Ex,
        width: Hx
      } = xx;
      const {
        gameNameWithVariation: Kx
      } = (0, RH.m)("connectedGame"), rx = Ex.endsWith(".jpg");
      return (0, hx.jsx)("img", {
        className: Bx()({
          ShopPixelImage: !rx
        }),
        style: void 0 === Hx ? void 0 : {
          width: `${rx?1.6*Hx:Hx}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,Ox.Vb)(Kx)}/${Ex}`,
        alt: Ex,
        draggable: !1
      })
    }
    var UB = Hx(2395),
      kB = Hx(37489),
      MB = Hx(1452),
      JB = Hx(2090),
      eB = Hx(11573),
      mB = Hx(4045),
      LB = Hx(4049),
      OB = Hx(37491);
    const WB = [{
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

    function iB(xx) {
      for (const {
          threshold: Ex,
          suffix: Hx
        }
        of WB)
        if (xx >= Ex) {
          const Kx = xx / Ex;
          return Kx >= 100 ? `${Math.floor(Kx)}${Hx}` : Kx >= 10 ? `${Kx.toFixed(1).replace(/\.0$/,"")}${Hx}` : `${Kx.toFixed(2).replace(/\.?0+$/,"")}${Hx}`
        } return String(xx)
    }
    const zB = {
        normal: "0.8em",
        big: "1em"
      },
      NB = (0, Kx.memo)((function(xx) {
        let {
          item: Ex,
          amount: Hx = 0,
          size: Kx = "normal",
          tier: rx = null
        } = xx;
        return (0, hx.jsx)("div", {
          className: Bx()("SmpSlot", `SmpSlot-${Kx}`),
          children: Ex && (0, hx.jsx)(VB.e, {
            itemName: Ex,
            amount: Hx > 1 ? Hx : 0,
            amountFontSize: zB[Kx],
            enchantmentTier: rx
          })
        })
      }));

    function CB(xx) {
      let {
        amount: Ex,
        exact: Hx = !1,
        className: Kx
      } = xx;
      return (0, hx.jsxs)("span", {
        className: Bx()("SmpGold", Kx),
        children: [(0, hx.jsx)("span", {
          className: "SmpCoin",
          children: (0, hx.jsx)(VB.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), Hx ? Ex.toLocaleString("en-US") : iB(Ex)]
      })
    }

    function sB(xx) {
      let {
        count: Ex = 5,
        grid: Hx = !1
      } = xx;
      return (0, hx.jsx)("div", {
        className: Hx ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: Ex
        }, ((xx, Ex) => (0, hx.jsxs)("div", {
          className: Bx()(Hx ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, hx.jsx)("div", {
            className: Bx()("SmpSlot", Hx ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, hx.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, hx.jsx)("b", {}), (0, hx.jsx)("small", {})]
          }), (0, hx.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, Ex)))
      })
    }

    function xo(xx) {
      let {
        title: Ex,
        children: Hx
      } = xx;
      return (0, hx.jsxs)(WE.b, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, hx.jsx)("b", {
          children: Ex
        }), Hx && (0, hx.jsx)("small", {
          children: Hx
        })]
      })
    }

    function Eo(xx) {
      let {
        entry: Ex
      } = xx;
      return (0, hx.jsx)(xo, {
        title: (0, hx.jsx)(UB.c, {
          text: Ex.item.customTitle
        }),
        children: (0, hx.jsx)(UB.c, {
          text: Ex.item.description
        })
      })
    }

    function Ho(xx) {
      return (0, hx.jsx)(yv.d, {
        ...xx,
        className: Bx()("SmpChoice", xx.className),
        reselectable: !0
      })
    }

    function Ko() {
      return (0, hx.jsx)("span", {
        className: "SmpLoader",
        children: (0, hx.jsx)(nx.d, {})
      })
    }

    function ro(xx) {
      let {
        value: Ex,
        onChange: Hx,
        min: rx = 1,
        max: vx,
        step: Bx = 1,
        label: ox
      } = xx;
      const fx = (0, Kx.useRef)(null),
        cx = (0, Kx.useRef)(Ex);
      cx.current = Ex;
      const [Tx, px] = (0, Kx.useState)(null), Px = xx => Math.max(rx, Math.min(vx, Math.floor(xx))), Zx = xx => {
        const Ex = cx.current,
          Kx = "function" === typeof Bx ? Bx(Ex, xx) : Bx,
          rx = Px(Ex + Kx * xx);
        cx.current = rx, Hx(rx)
      };
      (0, Kx.useEffect)((() => {
        if (null === Tx) return;
        let xx;
        const Ex = () => {
            px(null)
          },
          Hx = setTimeout((() => {
            xx = setInterval((() => {
              Zx(Tx);
              const xx = cx.current;
              (Tx > 0 ? xx >= vx : xx <= rx) && Ex()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", Ex), window.addEventListener("pointercancel", Ex), window.addEventListener("blur", Ex), () => {
          clearTimeout(Hx), clearInterval(xx), window.removeEventListener("pointerup", Ex), window.removeEventListener("pointercancel", Ex), window.removeEventListener("blur", Ex)
        }
      }), [Tx]), (0, Kx.useEffect)((() => {
        const xx = fx.current;
        xx && document.activeElement !== xx && xx.value !== String(Ex) && (xx.value = String(Ex))
      }), [Ex]), (0, Kx.useEffect)((() => {
        const xx = fx.current;
        if (!xx) return;
        const Ex = () => {
          xx.value = String(cx.current)
        };
        return xx.addEventListener("blur", Ex), () => {
          xx.removeEventListener("blur", Ex)
        }
      }), []);
      const jx = xx => (0, hx.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${xx>0?"More":"Less"} ${ox}`,
        disabled: xx > 0 ? Ex >= vx : Ex <= rx,
        onPointerDown: Ex => {
          0 === Ex.button && (Zx(xx), px(xx))
        },
        onKeyDown: Ex => {
          "Enter" !== Ex.key && " " !== Ex.key || Zx(xx)
        },
        onContextMenu: xx => {
          xx.preventDefault()
        },
        children: xx > 0 ? "+" : "\u2212"
      });
      return (0, hx.jsxs)("div", {
        className: "SmpStepper",
        children: [jx(-1), (0, hx.jsx)(Qx.b, {
          className: "SmpStepperInput",
          domRef: fx,
          defaultValue: String(Ex),
          ariaLabel: ox,
          type: "text",
          blurOnEnter: !0,
          onValueChange: xx => {
            const Ex = xx.replace(/[^\d]/g, "");
            fx.current && Ex !== xx && (fx.current.value = Ex), "" !== Ex && Hx(Px(Number(Ex)))
          }
        }), jx(1)]
      })
    }

    function vo(xx) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, xx))) - 1))
    }
    var Bo = Hx(37493),
      oo = Hx(759);
    const fo = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    oo.q, Ox.Uc.length;
    new Map;
    var co = Hx(5728);

    function To(xx, Ex) {
      var Hx;
      return Ex && (null === (Hx = xx[Ex]) || void 0 === Hx ? void 0 : Hx.smp) || null
    }

    function po(xx, Ex) {
      const Hx = [];
      for (const rx of (0, OB.n)(xx)) {
        var Kx;
        const vx = xx[rx];
        (null === (Kx = vx.smp) || void 0 === Kx ? void 0 : Kx.kind) === Ex && Hx.push({
          key: rx,
          item: vx,
          meta: vx.smp
        })
      }
      return Hx
    }

    function ho(xx, Ex) {
      var Hx;
      return null !== (Hx = po(xx, Ex)[0]) && void 0 !== Hx ? Hx : null
    }
    const Po = "50% 0% 50% 0%",
      Zo = [{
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

    function jo(xx) {
      const Ex = xx - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: Hx,
          suffix: Kx
        }
        of Zo)
        if (Ex >= Hx) return `${Math.floor(Ex/Hx)}${Kx}`;
      return "<1s"
    }

    function Yo(xx) {
      const Ex = xx.map(XB.f),
        Hx = [];
      return Ex.forEach(((xx, Kx) => {
        const rx = function(xx) {
            const Ex = xx.match(/\d+/);
            return Ex ? Number(Ex[0]) : 0
          }(xx),
          vx = Kx === Ex.length - 1;
        (vx || 1 === rx || 10 === rx || 100 === rx) && Hx.push({
          label: xx,
          quantity: rx,
          isAll: vx
        })
      })), Hx
    }
    let So = null;

    function Go(xx, Ex) {
      const Hx = Ex.trim().toLowerCase();
      if (!Hx) return [];
      const Kx = xx => {
          if (xx === Hx) return 0;
          if (xx.startsWith(Hx)) return 1;
          const Ex = xx.indexOf(Hx);
          return -1 === Ex ? -1 : 2 + Ex
        },
        rx = [];
      for (const ox of xx) {
        const xx = [Kx(ox.lowerLabel), Kx(ox.lowerName)].filter((xx => -1 !== xx));
        xx.length && rx.push({
          item: ox,
          rank: Math.min(...xx)
        })
      }
      if (rx.length > 0) return rx.sort(((xx, Ex) => xx.rank - Ex.rank)).map((xx => xx.item));
      const vx = [...Hx],
        Bx = xx => {
          let Ex = 0;
          for (const Hx of vx) {
            if (Ex = xx.indexOf(Hx, Ex), -1 === Ex) return !1;
            Ex++
          }
          return !0
        };
      return xx.filter((xx => Bx(xx.lowerLabel) || Bx(xx.lowerName)))
    }

    function uo(xx, Ex) {
      var Hx;
      return null !== (Hx = null === xx || void 0 === xx ? void 0 : xx[Ex]) && void 0 !== Hx ? Hx : Ex
    }

    function ao(xx, Ex) {
      const Hx = xx.userInput;
      return void 0 !== Ex && "dropdown" === (null === Hx || void 0 === Hx ? void 0 : Hx.type) && Hx.dropdownOptions.map(XB.f).includes(Ex) ? Ex : function(xx) {
        const Ex = xx.userInput;
        if ("dropdown" !== (null === Ex || void 0 === Ex ? void 0 : Ex.type) || 0 === Ex.dropdownOptions.length) return null;
        const Hx = Ex.dropdownOptions.map(XB.f);
        return Ex.initialValue && Hx.includes(Ex.initialValue) ? Ex.initialValue : Hx[Hx.length - 1]
      }(xx)
    }

    function Ro(xx) {
      return void 0 === xx ? "" : JSON.stringify(xx)
    }
    const to = (0, Kx.createContext)(null);

    function Ao() {
      return (0, Kx.useContext)(to)
    }
    var bo = Hx(5074);
    const Qo = (0, Kx.memo)((function(xx) {
        let {
          name: Ex,
          label: Hx,
          onPick: Kx
        } = xx;
        return (0, hx.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: Hx,
          onClick: () => {
            Kx(Ex)
          },
          children: [(0, hx.jsx)(NB, {
            item: Ex,
            size: "big"
          }), (0, hx.jsx)("span", {
            children: Hx
          })]
        })
      })),
      no = (0, Kx.memo)((function(xx) {
        let {
          items: Ex,
          query: Hx,
          onPick: rx
        } = xx;
        const {
          t: vx
        } = (0, fx.J)(), [Bx, ox] = (0, Kx.useState)(new Set), cx = (0, Kx.useMemo)((() => function(xx) {
          const Ex = new Map;
          for (const Hx of xx) {
            let xx = Ex.get(Hx.category);
            xx || (xx = [], Ex.set(Hx.category, xx)), xx.push(Hx)
          }
          return [...fo, "other"].filter((xx => Ex.has(xx))).map((xx => ({
            category: xx,
            items: Ex.get(xx)
          })))
        }(Ex)), [Ex]), Tx = (0, Kx.useMemo)((() => Go(Ex, Hx).slice(0, 60)), [Ex, Hx]);
        return Hx.trim() ? 0 === Tx.length ? (0, hx.jsx)(xo, {
          title: vx("smpShop:noItemsFound", {
            query: Hx.trim()
          }),
          children: vx("smpShop:tryShorterName")
        }) : (0, hx.jsx)(bo.d, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: Po,
          observerUpdateDeps: [Hx],
          children: Tx.map((xx => (0, hx.jsx)(Qo, {
            name: xx.name,
            label: xx.label,
            onPick: rx
          }, xx.name)))
        }) : (0, hx.jsx)(hx.Fragment, {
          children: cx.map((xx => {
            let {
              category: Ex,
              items: Hx
            } = xx;
            const Kx = Bx.has(Ex) || Hx.length <= 48,
              fx = Kx ? Hx : Hx.slice(0, 48);
            return (0, hx.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, hx.jsxs)("h4", {
                children: [vx("other" === Ex ? "smpShop:otherItems" : `creativeInventory:${Ex}`), !Kx && (0, hx.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    ox(new Set([...Bx, Ex]))
                  },
                  children: vx("smpShop:showAll", {
                    count: Hx.length
                  })
                })]
              }), (0, hx.jsx)(bo.d, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: Po,
                observerUpdateDeps: [Kx],
                children: fx.map((xx => (0, hx.jsx)(Qo, {
                  name: xx.name,
                  label: xx.label,
                  onPick: rx
                }, xx.name)))
              })]
            }, Ex)
          }))
        })
      }));

    function wo(xx, Ex) {
      const {
        searched: Hx,
        shown: rx,
        searchFor: vx,
        loading: Bx
      } = function(xx, Ex) {
        var Hx;
        const rx = Ao(),
          [vx, Bx] = (0, Kx.useState)(void 0),
          ox = (0, Kx.useRef)(void 0),
          fx = (0, Kx.useRef)(0),
          cx = (0, Kx.useRef)(void 0),
          Tx = null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.meta.item) && void 0 !== Hx ? Hx : null,
          px = !!xx && rx.isPending(xx.key);
        (0, Kx.useEffect)((() => {
          if (!xx || px || !Ex || void 0 === vx || vx === Tx) return;
          const Hx = vx === ox.current && rx.gaveUpAt(xx.key) > fx.current && cx.current !== vx;
          (vx !== ox.current || Hx) && rx.act(xx.key, null !== vx && void 0 !== vx ? vx : "*", Hx) && (Hx && (cx.current = vx), ox.current = vx, fx.current = Date.now())
        }), [xx, px, Ex, vx, Tx, rx]);
        const hx = (0, Kx.useCallback)((xx => {
            ox.current = void 0, cx.current = void 0, Bx(xx)
          }), []),
          Px = void 0 !== vx && vx !== Tx && (px || ox.current !== vx);
        return {
          searched: Tx,
          shown: Px ? vx : Tx,
          searchFor: hx,
          loading: Px || px || null !== Tx && !Ex
        }
      }(xx, Ex), ox = (0, Kx.useMemo)((() => function() {
        var xx;
        let Ex = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const rx = `${(0,co.g)()}\x1f${Ex.join("\x1e")}\x1f${Hx.join("\x1e")}\x1f${JSON.stringify(Kx)}`;
        if ((null === (xx = So) || void 0 === xx ? void 0 : xx.key) === rx) return So.items;
        const vx = new Set(Hx),
          Bx = new Set,
          ox = [],
          fx = (xx, Ex) => {
            var Hx;
            if (!xx || Bx.has(xx) || vx.has(xx)) return;
            Bx.add(xx);
            const rx = null !== (Hx = Kx[xx]) && void 0 !== Hx ? Hx : xx;
            ox.push({
              name: xx,
              label: rx,
              lowerLabel: rx.toLowerCase(),
              lowerName: xx.toLowerCase(),
              category: Ex
            })
          };
        for (const Tx of (0, Bo.creativeItemIds)()) {
          var cx;
          (0, Bo.itemIsDisabled)(Tx, !0, !0, !1) || (0, Bo.showOnlyInCreativeSearch)(Tx) || fx((0, co.c)(Tx), null !== (cx = (0, Bo.creativeCategoryOf)(Tx)) && void 0 !== cx ? cx : "other")
        }
        for (const Tx of Ex) fx(Tx, "other");
        return So = {
          key: rx,
          items: ox
        }, ox
      }(null === xx || void 0 === xx ? void 0 : xx.meta.extra, null === xx || void 0 === xx ? void 0 : xx.meta.excluded, null === xx || void 0 === xx ? void 0 : xx.meta.names)), [null === xx || void 0 === xx ? void 0 : xx.meta.extra, null === xx || void 0 === xx ? void 0 : xx.meta.excluded, null === xx || void 0 === xx ? void 0 : xx.meta.names]), [fx, cx] = (0, Kx.useState)(""), [Tx, px] = (0, Kx.useState)(0), [hx, Px] = (0, Kx.useState)("recent"), Zx = (0, Kx.useCallback)((xx => {
        cx(""), px((xx => xx + 1)), vx(xx)
      }), [vx]), jx = "browse" === hx || "" !== fx.trim();
      return {
        searched: Hx,
        shown: rx,
        searchFor: vx,
        loading: Bx,
        catalogue: ox,
        names: null === xx || void 0 === xx ? void 0 : xx.meta.names,
        query: fx,
        setQuery: cx,
        searchBoxKey: Tx,
        pickItem: Zx,
        setView: Px,
        browsing: jx
      }
    }

    function Do(xx) {
      let {
        browser: Ex,
        children: Hx
      } = xx;
      const {
        t: Kx
      } = (0, fx.J)(), rx = Ao();
      return (0, hx.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, hx.jsx)("div", {
          className: "SmpSearch",
          children: (0, hx.jsx)(Qx.b, {
            className: "SmpSearchInput",
            placeholderText: Kx("smpShop:searchPlaceholder"),
            defaultValue: Ex.query,
            onValueChange: xx => {
              Ex.setQuery(xx), Ex.searched && xx.trim() && Ex.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const xx = Go(Ex.catalogue, Ex.query)[0];
              xx ? Ex.pickItem(xx.name) : Ex.query.trim() && rx.notify(Kx("smpShop:noItemsFound", {
                query: Ex.query.trim()
              }))
            }
          }, Ex.searchBoxKey)
        }), Hx]
      })
    }

    function Fo(xx) {
      let {
        browser: Ex,
        recentLabel: Hx,
        children: Kx
      } = xx;
      const {
        t: rx
      } = (0, fx.J)();
      return (0, hx.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, hx.jsx)(Ho, {
          options: [{
            value: "recent",
            label: Hx
          }, {
            value: "browse",
            label: rx("smpShop:browseItems")
          }],
          value: Ex.browsing ? "browse" : "recent",
          onChange: Ex.setView,
          ariaLabel: rx("smpShop:show")
        }), !Ex.browsing && Kx]
      })
    }

    function Xo(xx) {
      let {
        item: Ex,
        names: Hx,
        summary: Kx,
        onBack: rx,
        children: vx
      } = xx;
      const {
        t: Bx
      } = (0, fx.J)();
      return (0, hx.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, hx.jsx)(Tx.c, {
          className: "SmpBackButton",
          onClick: rx,
          children: Bx("general:back")
        }), (0, hx.jsx)(NB, {
          item: Ex,
          size: "big"
        }), (0, hx.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, hx.jsx)("b", {
            children: uo(Hx, Ex)
          }), Kx && (0, hx.jsx)("small", {
            children: Kx
          })]
        }), vx]
      })
    }

    function qo(xx) {
      let {
        browser: Ex,
        className: Hx,
        action: Kx,
        above: rx,
        list: vx,
        summary: ox,
        recentLabel: fx,
        listControls: cx,
        onBack: Tx
      } = xx;
      return (0, hx.jsxs)("div", {
        className: Bx()("SmpScreen", Hx),
        children: [(0, hx.jsx)(Do, {
          browser: Ex,
          children: Kx
        }), Ex.shown && (0, hx.jsx)(Xo, {
          item: Ex.shown,
          names: Ex.names,
          summary: !Ex.loading && ox,
          onBack: () => {
            null === Tx || void 0 === Tx || Tx(), Ex.searchFor(null)
          },
          children: cx
        }), rx, Ex.shown ? vx : (0, hx.jsxs)(hx.Fragment, {
          children: [(0, hx.jsx)(Fo, {
            browser: Ex,
            recentLabel: fx,
            children: cx
          }), Ex.browsing ? (0, hx.jsx)(no, {
            items: Ex.catalogue,
            query: Ex.query,
            onPick: Ex.pickItem
          }) : vx]
        })]
      })
    }

    function go(xx, Ex) {
      const Hx = xx.map((xx => {
        let {
          meta: Ex
        } = xx;
        return Ex.pricePerItem
      }));
      return "min" === Ex ? Math.min(...Hx) : Math.max(...Hx)
    }
    var Vo = Hx(8996);
    const Io = (0, Kx.memo)((function(xx) {
      var Ex;
      const {
        t: Hx
      } = (0, fx.J)(), Kx = null === xx.seller, rx = xx.quantity * xx.pricePerItem;
      return (0, hx.jsxs)("div", {
        className: xx.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, hx.jsx)(NB, {
          item: xx.item,
          amount: xx.quantity,
          size: xx.grid ? "big" : "normal",
          tier: xx.tier
        }), (0, hx.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, hx.jsx)("b", {
            children: (0, hx.jsx)(UB.c, {
              text: null !== (Ex = xx.title) && void 0 !== Ex ? Ex : `${xx.quantity}x ${xx.item}`
            })
          }), (0, hx.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, hx.jsx)("span", {
              children: Kx ? Hx("smpShop:you") : (0, hx.jsx)(UB.c, {
                text: [{
                  entityName: xx.seller
                }]
              })
            }), (0, hx.jsx)("span", {
              children: Hx("smpShop:timeLeft", {
                time: jo(xx.expiresAt)
              })
            })]
          })]
        }), (0, hx.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, hx.jsx)(CB, {
            amount: xx.pricePerItem
          }), (0, hx.jsx)("small", {
            children: Hx("smpShop:each")
          })]
        }), (0, hx.jsx)(Tx.f, {
          className: "SmpBuyButton",
          disabled: Kx || !xx.canAfford && !xx.busy,
          loading: xx.busy,
          onClick: () => {
            xx.onBuy(xx.itemKey)
          },
          children: Kx ? Hx("smpShop:yours") : (0, hx.jsx)(CB, {
            amount: rx
          })
        })]
      })
    }));

    function yo(xx) {
      let {
        view: Ex,
        onChange: Hx
      } = xx;
      const {
        t: Kx
      } = (0, fx.J)();
      return (0, hx.jsx)(yv.d, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: Kx("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, hx.jsx)(ox.c, {
            name: "list"
          }),
          ariaLabel: Kx("smpShop:listView")
        }, {
          value: "grid",
          label: (0, hx.jsx)(ox.c, {
            name: "grid-2"
          }),
          ariaLabel: Kx("smpShop:gridView")
        }],
        value: Ex,
        onChange: Hx
      })
    }

    function Uo(xx) {
      let {
        entries: Ex,
        view: Hx
      } = xx;
      const {
        t: Kx
      } = (0, fx.J)(), rx = Ao(), vx = "grid" === Hx;
      return (0, hx.jsxs)(hx.Fragment, {
        children: [!vx && (0, hx.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, hx.jsx)("span", {}), (0, hx.jsx)("span", {
            children: Kx("smpShop:columnItem")
          }), (0, hx.jsx)("span", {
            children: Kx("smpShop:columnPriceEach")
          }), (0, hx.jsx)("span", {
            children: Kx("smpShop:columnTotal")
          })]
        }), (0, hx.jsx)(bo.d, {
          lazyLoadedClassName: vx ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: Po,
          observerUpdateDeps: [Ex.length],
          children: Ex.map((xx => {
            var Ex, Hx;
            let {
              key: Kx,
              item: Bx,
              meta: ox
            } = xx;
            const fx = ox.quantity * ox.pricePerItem;
            return (0, hx.jsx)(Io, {
              itemKey: Kx,
              item: ox.item,
              title: Bx.customTitle,
              quantity: ox.quantity,
              pricePerItem: ox.pricePerItem,
              seller: ox.seller,
              expiresAt: ox.expiresAt,
              tier: null !== (Ex = null === (Hx = Bx.enchant) || void 0 === Hx ? void 0 : Hx.tier) && void 0 !== Ex ? Ex : null,
              busy: rx.isPending(Kx) || null !== ox.seller && !1 === Bx.canBuy,
              canAfford: rx.canAfford(Bx, fx),
              grid: vx,
              onBuy: rx.act
            }, Kx)
          }))
        }, Hx)]
      })
    }
    const ko = [1, 10, 100],
      Mo = [1, 10, 100, 999];

    function Jo(xx) {
      var Ex, Hx, rx, vx, cx, px, Px, Zx, jx, Yx;
      const {
        t: Sx
      } = (0, fx.J)(), dx = Ao(), {
        creator: Gx,
        mode: ux
      } = xx, [ax, Rx] = (0, Kx.useState)(null !== (Ex = null === Gx || void 0 === Gx ? void 0 : Gx.meta.item) && void 0 !== Ex ? Ex : null), [tx, Ax] = (0, Kx.useState)(1), [bx, nx] = (0, Kx.useState)(0), [wx, Dx] = (0, Kx.useState)(""), [Fx, Xx] = (0, Kx.useState)(0), qx = (0, Kx.useRef)(ax), gx = (0, Kx.useRef)(!1), [Vx, Ix] = (0, Kx.useState)(!1), lx = null !== (Hx = null === Gx || void 0 === Gx ? void 0 : Gx.meta.item) && void 0 !== Hx ? Hx : null, yx = null !== (rx = null === Gx || void 0 === Gx ? void 0 : Gx.meta.owned) && void 0 !== rx ? rx : 0;
      (0, Kx.useEffect)((() => {
        xx.searching || null === lx || lx === qx.current || (qx.current = lx, gx.current = !1, Rx(lx), nx(0), Ax("list" === ux ? Math.max(1, yx) : 1))
      }), [lx, xx.searching]);
      const Ux = !!Gx && !!ax && Gx.meta.item === ax,
        kx = Ux ? Gx.meta.owned : null !== (vx = null === (cx = xx.inventory) || void 0 === cx || null === (px = cx.find((xx => xx.item === ax))) || void 0 === px ? void 0 : px.quantity) && void 0 !== vx ? vx : 0,
        Mx = "list" === ux ? Math.max(1, kx) : 45954,
        Jx = null !== (Px = xx.prices[0]) && void 0 !== Px ? Px : null,
        ex = xx.prices.length ? Math.round(xx.prices.reduce(((xx, Ex) => xx + Ex), 0) / xx.prices.length) : null,
        mx = null === (Zx = xx.inventory) || void 0 === Zx || null === (jx = Zx.find((xx => xx.item === ax))) || void 0 === jx ? void 0 : jx.sellPrice;
      (0, Kx.useEffect)((() => {
        var xx;
        Ux && (Ax((xx => "list" === ux ? Math.min(Math.max(1, xx), Math.max(1, kx)) : xx)), gx.current || nx(null !== (xx = null !== Jx && void 0 !== Jx ? Jx : ex) && void 0 !== xx ? xx : Math.max(1, null !== mx && void 0 !== mx ? mx : 1)))
      }), [Ux, kx, ax, Jx, ex]);
      const Lx = xx => {
          gx.current = !0, nx(xx)
        },
        Ox = Ex => {
          var Hx, Kx, rx;
          qx.current = Ex, gx.current = !1, Ix(!1), Dx(""), Xx((xx => xx + 1)), Rx(Ex), nx(0), Ax("list" === ux && null !== (Hx = null === (Kx = xx.inventory) || void 0 === Kx || null === (rx = Kx.find((xx => xx.item === Ex))) || void 0 === rx ? void 0 : rx.quantity) && void 0 !== Hx ? Hx : 1), (null === Gx || void 0 === Gx ? void 0 : Gx.meta.item) !== Ex && xx.onPickItem(Ex)
        },
        Wx = tx * bx,
        ix = "list" === ux && null !== Gx && void 0 !== Gx && Gx.meta.fee ? function(xx, Ex) {
          const Hx = Math.max(0, Ex - xx.taxFreeAllowance);
          return Math.ceil(Math.round(Hx * xx.rate * 1e6) / 1e6)
        }(Gx.meta.fee, Wx) : 0,
        zx = !!Gx && dx.isPending(Gx.key),
        Nx = Ux && !xx.searching && tx >= 1 && bx >= 1 && ("order" === ux || kx >= tx) && !zx,
        Cx = !!ax && !Ux && !xx.searching && tx >= 1 && bx >= 1,
        sx = () => {
          Nx ? dx.act(Gx.key, `${tx}|${bx}`) : Cx && (xx.onPickItem(ax), Ix(!0))
        };
      (0, Kx.useEffect)((() => {
        Vx && Ux && !xx.searching && (Ix(!1), sx())
      }), [Vx, Ux, xx.searching]);
      const xE = !!ax && !Ux && (xx.searching || Vx),
        EE = ax ? uo(xx.names, ax) : "",
        HE = (0, Kx.useMemo)((() => Go(xx.catalogue, wx).slice(0, 8)), [xx.catalogue, wx]),
        KE = ("list" === ux ? ko.filter((xx => xx < kx)) : Mo).map((xx => ({
          value: xx,
          label: String(xx)
        })));
      "list" === ux && kx > 0 && KE.push({
        value: kx,
        label: Sx("smpShop:all", {
          count: kx
        })
      });
      const rE = [];
      return null !== Jx && (Jx > 1 && rE.push({
        value: Jx - 1,
        label: Sx("smpShop:undercut", {
          price: iB(Jx - 1)
        })
      }), rE.push({
        value: Jx,
        label: Sx("smpShop:lowest", {
          price: iB(Jx)
        })
      })), null !== ex && ex !== Jx && rE.push({
        value: ex,
        label: Sx("smpShop:average", {
          price: iB(ex)
        })
      }), (0, hx.jsxs)(WE.b, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, hx.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, hx.jsx)("b", {
            children: Sx("list" === ux ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, hx.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": Sx("smpShop:close"),
            onClick: xx.onClose,
            children: (0, hx.jsx)(ox.c, {
              name: "xmark"
            })
          })]
        }), "list" === ux && (0, hx.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (Yx = xx.inventory) && void 0 !== Yx && Yx.length ? xx.inventory.map((xx => {
            let {
              item: Ex,
              quantity: Hx
            } = xx;
            return (0, hx.jsx)("button", {
              type: "button",
              title: Ex,
              className: Bx()("SmpPickerSlot", {
                SmpPickerSlotOn: Ex === ax
              }),
              onClick: () => {
                Ox(Ex)
              },
              children: (0, hx.jsx)(NB, {
                item: Ex,
                amount: Hx
              })
            }, Ex)
          })) : (0, hx.jsx)("span", {
            className: "SmpMuted",
            children: Sx("smpShop:nothingToList")
          })
        }), ("list" === ux || !ax) && (0, hx.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, hx.jsx)(Qx.b, {
            className: "SmpSearchInput",
            placeholderText: Sx("list" === ux ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: wx,
            onValueChange: Dx,
            blurOnEnter: !0,
            onEnter: () => {
              HE[0] && Ox(HE[0].name)
            }
          }, Fx), HE.length > 0 && (0, hx.jsx)("div", {
            className: "SmpPicker",
            children: HE.map((xx => {
              let {
                name: Ex
              } = xx;
              return (0, hx.jsx)("button", {
                type: "button",
                title: Ex,
                className: Bx()("SmpPickerSlot", {
                  SmpPickerSlotOn: Ex === ax
                }),
                onClick: () => {
                  Ox(Ex)
                },
                children: (0, hx.jsx)(NB, {
                  item: Ex
                })
              }, Ex)
            }))
          })]
        }), ax && (0, hx.jsxs)(hx.Fragment, {
          children: [(0, hx.jsxs)("div", {
            className: "SmpPickedName",
            children: [EE, xE && (0, hx.jsx)(Ko, {})]
          }), (0, hx.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, hx.jsxs)("div", {
              className: "SmpField",
              children: [(0, hx.jsxs)("span", {
                children: [Sx("smpShop:quantity"), "list" === ux && Ux && (0, hx.jsx)("small", {
                  children: Sx("smpShop:youHave", {
                    count: kx
                  })
                })]
              }), (0, hx.jsx)(ro, {
                value: tx,
                onChange: Ax,
                max: Mx,
                label: Sx("smpShop:quantity")
              }), (0, hx.jsx)(Ho, {
                options: KE,
                value: tx,
                onChange: Ax,
                ariaLabel: Sx("smpShop:quantity")
              })]
            }), (0, hx.jsxs)("div", {
              className: "SmpField",
              children: [(0, hx.jsx)("span", {
                children: Sx("smpShop:pricePerItem")
              }), (0, hx.jsx)(ro, {
                value: Math.max(1, bx),
                onChange: Lx,
                max: 9999999,
                step: vo,
                label: Sx("smpShop:pricePerItem")
              }), (0, hx.jsx)(Ho, {
                options: rE,
                value: bx,
                onChange: Lx,
                ariaLabel: Sx("smpShop:pricePerItem")
              })]
            })]
          }), "list" === ux && (0, hx.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, hx.jsxs)("span", {
              children: [Sx("smpShop:youGet"), " ", (0, hx.jsx)(CB, {
                amount: Math.max(0, Wx - ix),
                exact: !0
              })]
            }), (0, hx.jsx)("small", {
              children: ix > 0 ? Sx("smpShop:listingFee", {
                fee: ix.toLocaleString("en-US")
              }) : Sx("smpShop:listingRules")
            })]
          }), (0, hx.jsx)(Tx.u, {
            className: "SmpSubmit",
            disabled: !Nx && !Cx && !zx,
            loading: zx || xE || Ux && xx.searching,
            onClick: sx,
            children: "list" === ux ? Sx("smpShop:listButton", {
              count: tx,
              item: EE
            }) : (0, hx.jsxs)(hx.Fragment, {
              children: [Sx("smpShop:orderButton", {
                count: tx,
                item: EE
              }), " ", bx >= 1 && (0, hx.jsx)(CB, {
                amount: Wx
              })]
            })
          })]
        })]
      })
    }

    function eo() {
      var xx;
      const {
        t: Ex
      } = (0, fx.J)(), Hx = Ao(), rx = null === (xx = Hx.shopInfo[Hx.categoryKey]) || void 0 === xx ? void 0 : xx.items, vx = ho(rx, "search"), Bx = ho(rx, "creator"), ox = po(rx, "enchantedCreator"), cx = po(rx, "listing"), px = ho(rx, "empty"), Px = wo(vx, cx.length > 0 || null !== px), {
        searched: Zx,
        shown: jx,
        loading: Yx
      } = Px, [Sx, dx] = (0, Kx.useState)(!1), [Gx, ux] = function() {
        const [xx, Ex] = (0, Vo.c)("smpMarketView", "list");
        return ["grid" === xx ? "grid" : "list", Ex]
      }(), ax = "grid" === Gx, Rx = (0, Kx.useMemo)((() => cx.filter((xx => {
        let {
          meta: Ex
        } = xx;
        return null !== Ex.seller && Ex.item === Zx
      })).map((xx => {
        let {
          meta: Ex
        } = xx;
        return Ex.pricePerItem
      })).sort(((xx, Ex) => xx - Ex))), [cx, Zx]), tx = (0, Kx.useMemo)((() => {
        const xx = new Set(Px.catalogue.map((xx => {
          let {
            name: Ex
          } = xx;
          return Ex
        })));
        return function(xx) {
          for (const Ex in xx)
            if ("sell" === xx[Ex].smp) return po(xx[Ex].items, "sell").filter((xx => {
              let {
                item: Ex
              } = xx;
              return !Ex.enchant
            })).map((xx => {
              let {
                meta: Ex
              } = xx;
              return {
                item: Ex.item,
                quantity: Ex.quantity,
                sellPrice: Ex.pricePerItem
              }
            }));
          return []
        }(Hx.shopInfo).filter((Ex => {
          let {
            item: Hx
          } = Ex;
          return xx.has(Hx)
        }))
      }), [Hx.shopInfo, Px.catalogue]);
      return (0, hx.jsx)(qo, {
        browser: Px,
        className: "SmpMarketTab",
        recentLabel: Ex("smpShop:recentlyListed"),
        action: (0, hx.jsx)(Tx.u, {
          className: "SmpSellButton",
          onClick: () => {
            dx((xx => !xx))
          },
          children: Ex("smpShop:sell")
        }),
        above: Sx && (0, hx.jsxs)(hx.Fragment, {
          children: [(0, hx.jsx)(Jo, {
            mode: "list",
            creator: Bx,
            inventory: tx,
            catalogue: Px.catalogue,
            names: Px.names,
            searching: Yx,
            prices: Rx,
            onPickItem: Px.searchFor,
            onClose: () => {
              dx(!1)
            }
          }), ox.length > 0 && (0, hx.jsx)(mo, {
            entries: ox
          })]
        }),
        listControls: (0, hx.jsx)(yo, {
          view: Gx,
          onChange: ux
        }),
        summary: jx && (cx.length > 0 ? Ex(1 === cx.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: cx.length,
          price: iB(go(cx, "min"))
        }) : Ex("smpShop:noOneSelling", {
          item: uo(Px.names, jx)
        })),
        list: Yx ? (0, hx.jsx)(sB, {
          grid: ax
        }) : cx.length > 0 ? (0, hx.jsx)(Uo, {
          entries: cx,
          view: Gx
        }) : px ? (0, hx.jsx)(Eo, {
          entry: px
        }) : (0, hx.jsx)(sB, {
          count: 3,
          grid: ax
        })
      })
    }

    function mo(xx) {
      let {
        entries: Ex
      } = xx;
      const {
        t: Hx
      } = (0, fx.J)(), rx = Ao(), [vx, Bx] = (0, Kx.useState)({});
      return (0, hx.jsx)("div", {
        className: "SmpList",
        children: Ex.map((xx => {
          var Ex, Kx, ox;
          let {
            key: fx,
            item: cx,
            meta: px
          } = xx;
          const Px = null !== (Ex = vx[fx]) && void 0 !== Ex ? Ex : 1;
          return (0, hx.jsxs)("div", {
            className: "SmpRow",
            children: [(0, hx.jsx)(NB, {
              item: px.item,
              amount: px.quantity,
              tier: null !== (Kx = null === (ox = cx.enchant) || void 0 === ox ? void 0 : ox.tier) && void 0 !== Kx ? Kx : null
            }), (0, hx.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, hx.jsx)("b", {
                children: (0, hx.jsx)(UB.c, {
                  text: cx.customTitle
                })
              }), (0, hx.jsx)("small", {
                children: Hx("smpShop:enchantedListing")
              })]
            }), (0, hx.jsx)(ro, {
              value: Px,
              onChange: xx => {
                Bx({
                  ...vx,
                  [fx]: xx
                })
              },
              max: 9999999,
              step: vo,
              label: Hx("smpShop:pricePerItem")
            }), (0, hx.jsxs)(Tx.u, {
              loading: rx.isPending(fx),
              onClick: () => {
                rx.act(fx, String(Px))
              },
              children: [Hx("smpShop:list"), " ", (0, hx.jsx)(CB, {
                amount: Px
              })]
            })]
          }, fx)
        }))
      })
    }
    const Lo = (0, Kx.memo)((function(xx) {
      let {
        itemKey: Ex,
        item: Hx,
        quantity: Kx,
        pricePerItem: rx,
        tier: vx,
        selected: ox,
        onSelect: fx
      } = xx;
      return (0, hx.jsxs)("button", {
        type: "button",
        className: Bx()("SmpInventorySlot", {
          SmpInventorySlotOn: ox
        }),
        title: Hx,
        onClick: () => {
          fx(Ex)
        },
        children: [(0, hx.jsx)(NB, {
          item: Hx,
          amount: Kx,
          tier: vx
        }), (0, hx.jsx)(CB, {
          amount: rx
        })]
      })
    }));

    function Oo() {
      var xx;
      const {
        t: Ex
      } = (0, fx.J)(), Hx = Ao(), rx = null === (xx = Hx.shopInfo[Hx.categoryKey]) || void 0 === xx ? void 0 : xx.items, vx = po(rx, "sell"), ox = ho(rx, "empty"), [cx, Tx] = (0, Kx.useState)(null), [px, Px] = (0, Kx.useState)({}), Zx = vx.find((xx => {
        let {
          key: Ex
        } = xx;
        return Ex === cx
      }));
      return 0 === vx.length ? (0, hx.jsx)("div", {
        className: "SmpScreen",
        children: (0, hx.jsx)(xo, {
          title: ox ? (0, hx.jsx)(UB.c, {
            text: ox.item.customTitle
          }) : Ex("smpShop:nothingToSell"),
          children: ox && (0, hx.jsx)(UB.c, {
            text: ox.item.description
          })
        })
      }) : (0, hx.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, hx.jsx)("div", {
          className: "SmpInventoryGrid",
          children: vx.map((xx => {
            var Ex, Hx;
            let {
              key: Kx,
              item: rx,
              meta: vx
            } = xx;
            return (0, hx.jsx)(Lo, {
              itemKey: Kx,
              item: vx.item,
              quantity: vx.quantity,
              pricePerItem: vx.pricePerItem,
              tier: null !== (Ex = null === (Hx = rx.enchant) || void 0 === Hx ? void 0 : Hx.tier) && void 0 !== Ex ? Ex : null,
              selected: Kx === cx,
              onSelect: Tx
            }, Kx)
          }))
        }), (0, hx.jsx)(WE.b, {
          level: 3,
          surface: "panel",
          className: Bx()("SmpSellBar", {
            SmpSellBarIdle: !Zx
          }),
          children: Zx ? (0, hx.jsx)(Wo, {
            entry: Zx,
            choice: ao(Zx.item, px[Zx.key]),
            onChoose: xx => {
              Px({
                ...px,
                [Zx.key]: xx
              })
            }
          }) : (0, hx.jsx)("span", {
            className: "SmpMuted",
            children: Ex("smpShop:tapToSell")
          })
        })]
      })
    }

    function Wo(xx) {
      var Ex, Hx, Kx, rx;
      let {
        entry: vx,
        choice: Bx,
        onChoose: ox
      } = xx;
      const {
        t: cx
      } = (0, fx.J)(), px = Ao(), {
        key: Px,
        item: Zx,
        meta: jx
      } = vx, Yx = Yo("dropdown" === (null === (Ex = Zx.userInput) || void 0 === Ex ? void 0 : Ex.type) ? Zx.userInput.dropdownOptions : []), Sx = null === Bx ? 0 : -(0, XB.c)(Zx, Bx);
      return (0, hx.jsxs)(hx.Fragment, {
        children: [(0, hx.jsx)(NB, {
          item: jx.item,
          amount: jx.quantity,
          tier: null !== (Hx = null === (Kx = Zx.enchant) || void 0 === Kx ? void 0 : Kx.tier) && void 0 !== Hx ? Hx : null
        }), (0, hx.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, hx.jsx)("b", {
            children: (0, hx.jsx)(UB.c, {
              text: null !== (rx = Zx.customTitle) && void 0 !== rx ? rx : jx.item
            })
          }), (0, hx.jsx)("small", {
            children: cx("smpShop:sellEach", {
              count: jx.quantity
            })
          })]
        }), (0, hx.jsx)(Ho, {
          options: Yx.map((xx => {
            let {
              label: Ex,
              quantity: Hx,
              isAll: Kx
            } = xx;
            return {
              value: Ex,
              label: Kx ? cx("smpShop:all", {
                count: Hx
              }) : String(Hx)
            }
          })),
          value: Bx,
          onChange: ox,
          ariaLabel: cx("smpShop:quantity")
        }), (0, hx.jsxs)(Tx.u, {
          loading: px.isPending(Px),
          disabled: null === Bx,
          onClick: () => {
            px.act(Px, Bx)
          },
          children: [cx("smpShop:sellButton"), " ", (0, hx.jsx)(CB, {
            amount: Sx
          })]
        })]
      })
    }
    var io = Hx(3752),
      zo = Hx(2589),
      No = Hx(2511),
      Co = Hx(3747);

    function so(xx) {
      let {
        count: Ex
      } = xx;
      const {
        t: Hx
      } = (0, fx.J)(), Kx = (0, dx.c)().userContext.getPlayerRanks().includes(Wx.g.rank), rx = (0, No.f)(), vx = Kx ? io.l : io.f;
      return (0, hx.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [Hx(Ex > vx ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: Ex,
          limit: vx
        }), !Kx && rx && (0, hx.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, Co.u)("smpListings", "hyperLimit")
          },
          children: [(0, hx.jsx)(zo.e, {}), " ", Hx("smpShop:hyperRankUpTo", {
            count: io.l
          })]
        })]
      })
    }

    function xf() {
      var xx;
      const {
        t: Ex
      } = (0, fx.J)(), Hx = Ao(), Kx = null === (xx = Hx.shopInfo[Hx.categoryKey]) || void 0 === xx ? void 0 : xx.items, rx = po(Kx, "collect"), vx = po(Kx, "myListing"), Bx = (xx, Ex) => Hx.isPending(xx) || !1 === Ex.canBuy;
      return (0, hx.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, hx.jsx)("h3", {
          className: "SmpSectionTitle",
          children: Ex("smpShop:readyToCollect")
        }), rx.length > 0 ? (0, hx.jsx)("div", {
          className: "SmpList",
          children: rx.map((xx => {
            var Kx, rx;
            let {
              key: vx,
              item: ox,
              meta: fx
            } = xx;
            return (0, hx.jsxs)("div", {
              className: "SmpRow",
              children: [(0, hx.jsx)(NB, {
                item: "sold" === fx.type ? "Gold Coin" : fx.item,
                amount: "sold" === fx.type ? 0 : fx.quantity,
                tier: null !== (Kx = null === (rx = ox.enchant) || void 0 === rx ? void 0 : rx.tier) && void 0 !== Kx ? Kx : null
              }), (0, hx.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, hx.jsx)("b", {
                  children: (0, hx.jsx)(UB.c, {
                    text: ox.customTitle
                  })
                }), (0, hx.jsx)("small", {
                  children: (0, hx.jsx)(UB.c, {
                    text: ox.description
                  })
                })]
              }), (0, hx.jsx)(Tx.m, {
                loading: Bx(vx, ox),
                onClick: () => {
                  Hx.act(vx)
                },
                children: Ex("smpShop:collect")
              })]
            }, vx)
          }))
        }) : (0, hx.jsx)(xo, {
          title: Ex("smpShop:nothingToCollect"),
          children: Ex("smpShop:nothingToCollectHint")
        }), (0, hx.jsx)(so, {
          count: vx.length
        }), vx.length > 0 ? (0, hx.jsx)("div", {
          className: "SmpList",
          children: vx.map((xx => {
            var Kx, rx;
            let {
              key: vx,
              item: ox,
              meta: fx
            } = xx;
            return (0, hx.jsxs)("div", {
              className: "SmpRow",
              children: [(0, hx.jsx)(NB, {
                item: fx.item,
                amount: fx.quantity,
                tier: null !== (Kx = null === (rx = ox.enchant) || void 0 === rx ? void 0 : rx.tier) && void 0 !== Kx ? Kx : null
              }), (0, hx.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, hx.jsx)("b", {
                  children: (0, hx.jsx)(UB.c, {
                    text: ox.customTitle
                  })
                }), (0, hx.jsx)("small", {
                  children: Ex("smpShop:timeLeft", {
                    time: jo(fx.expiresAt)
                  })
                })]
              }), (0, hx.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, hx.jsx)(CB, {
                  amount: fx.pricePerItem
                }), (0, hx.jsx)("small", {
                  children: Ex("smpShop:each")
                })]
              }), (0, hx.jsx)(Tx.W, {
                loading: Bx(vx, ox),
                onClick: () => {
                  Hx.act(vx)
                },
                children: Ex("smpShop:cancel")
              })]
            }, vx)
          }))
        }) : (0, hx.jsx)(xo, {
          title: Ex("smpShop:noActiveListings"),
          children: Ex("smpShop:noActiveListingsHint")
        })]
      })
    }

    function Ef(xx) {
      let {
        done: Ex,
        of: Hx
      } = xx;
      return (0, hx.jsx)("span", {
        className: "SmpProgress",
        children: (0, hx.jsx)("i", {
          style: {
            width: `${Math.min(100,Ex/Math.max(1,Hx)*100)}%`
          }
        })
      })
    }

    function Hf(xx) {
      var Ex, Hx, Kx;
      let {
        entry: rx,
        choice: vx,
        onChoose: Bx
      } = xx;
      const {
        t: ox
      } = (0, fx.J)(), cx = Ao(), {
        key: px,
        item: Px,
        meta: Zx
      } = rx, jx = "dropdown" === (null === (Ex = Px.userInput) || void 0 === Ex ? void 0 : Ex.type) ? Px.userInput.dropdownOptions : [], Yx = !0 === Zx.processing, Sx = null !== Zx.creator && (Zx.owned > 0 || Yx), dx = Sx && Zx.owned > 0 ? Yo(jx) : [], Gx = null === vx ? 0 : null !== (Hx = null === (Kx = dx.find((xx => xx.label === vx))) || void 0 === Kx ? void 0 : Kx.quantity) && void 0 !== Hx ? Hx : 0;
      return (0, hx.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, hx.jsx)(NB, {
          item: Zx.item
        }), (0, hx.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, hx.jsx)("b", {
            children: (0, hx.jsx)(UB.c, {
              text: Px.customTitle
            })
          }), (0, hx.jsxs)("small", {
            children: [(0, hx.jsx)(CB, {
              amount: Zx.pricePerItem
            }), " ", ox("smpShop:each"), " \xb7", " ", null === Zx.creator ? ox("smpShop:you") : (0, hx.jsx)(UB.c, {
              text: [{
                entityName: Zx.creator
              }]
            })]
          }), (0, hx.jsx)(Ef, {
            done: Zx.delivered,
            of: Zx.wanted
          })]
        }), Sx ? (0, hx.jsxs)(hx.Fragment, {
          children: [(0, hx.jsx)(Ho, {
            options: dx.map((xx => {
              let {
                label: Ex,
                quantity: Hx,
                isAll: Kx
              } = xx;
              return {
                value: Ex,
                label: Kx ? ox("smpShop:max", {
                  count: Hx
                }) : String(Hx)
              }
            })),
            value: vx,
            onChange: Bx,
            ariaLabel: ox("smpShop:quantity")
          }), (0, hx.jsxs)(Tx.u, {
            loading: cx.isPending(px) || Yx,
            disabled: null === vx,
            onClick: () => {
              cx.act(px, vx)
            },
            children: [ox("smpShop:deliver"), " ", (0, hx.jsx)(CB, {
              amount: Gx * Zx.pricePerItem
            })]
          })]
        }) : (0, hx.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === Zx.creator ? ox("smpShop:yourOrder") : ox("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function Kf() {
      var xx;
      const {
        t: Ex
      } = (0, fx.J)(), Hx = Ao(), rx = null === (xx = Hx.shopInfo[Hx.categoryKey]) || void 0 === xx ? void 0 : xx.items, vx = ho(rx, "search"), Bx = ho(rx, "creator"), ox = po(rx, "order"), cx = ho(rx, "empty"), px = wo(vx, ox.length > 0 || null !== cx), [Px, Zx] = (0, Kx.useState)(!1), [jx, Yx] = (0, Kx.useState)({});
      return (0, hx.jsx)(qo, {
        browser: px,
        recentLabel: Ex("smpShop:recentOrders"),
        action: (0, hx.jsx)(Tx.u, {
          onClick: () => {
            Zx((xx => !xx))
          },
          children: Ex("smpShop:createOrder")
        }),
        above: Px && (0, hx.jsx)(Jo, {
          mode: "order",
          creator: Bx,
          catalogue: px.catalogue,
          names: px.names,
          searching: px.loading,
          prices: [],
          onPickItem: px.searchFor,
          onClose: () => {
            Zx(!1)
          }
        }),
        onBack: () => {
          Zx(!1)
        },
        summary: ox.length > 0 && Ex(1 === ox.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: ox.length,
          price: iB(go(ox, "max"))
        }),
        list: px.loading ? (0, hx.jsx)(sB, {}) : ox.length > 0 ? (0, hx.jsx)(bo.d, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: Po,
          observerUpdateDeps: [ox.length],
          children: ox.map((xx => (0, hx.jsx)(Hf, {
            entry: xx,
            choice: ao(xx.item, jx[xx.key]),
            onChoose: Ex => {
              Yx({
                ...jx,
                [xx.key]: Ex
              })
            }
          }, xx.key)))
        }) : cx ? (0, hx.jsx)(Eo, {
          entry: cx
        }) : (0, hx.jsx)(sB, {
          count: 3
        })
      })
    }

    function rf() {
      var xx;
      const {
        t: Ex
      } = (0, fx.J)(), Hx = Ao(), Kx = po(null === (xx = Hx.shopInfo[Hx.categoryKey]) || void 0 === xx ? void 0 : xx.items, "myOrder");
      return 0 === Kx.length ? (0, hx.jsx)("div", {
        className: "SmpScreen",
        children: (0, hx.jsx)(xo, {
          title: Ex("smpShop:noOrders"),
          children: Ex("smpShop:noOrdersHint")
        })
      }) : (0, hx.jsx)("div", {
        className: "SmpScreen",
        children: (0, hx.jsx)("div", {
          className: "SmpList",
          children: Kx.map((xx => {
            let {
              key: Kx,
              item: rx,
              meta: vx
            } = xx;
            const Bx = Hx.isPending(Kx) || !1 === rx.canBuy;
            return (0, hx.jsxs)("div", {
              className: "SmpRow",
              children: [(0, hx.jsx)(NB, {
                item: vx.item,
                amount: vx.collectable
              }), (0, hx.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, hx.jsx)("b", {
                  children: (0, hx.jsx)(UB.c, {
                    text: rx.customTitle
                  })
                }), (0, hx.jsxs)("small", {
                  children: [(0, hx.jsx)(CB, {
                    amount: vx.pricePerItem
                  }), " ", Ex("smpShop:each"), vx.collectable > 0 && ` \xb7 ${Ex("smpShop:readyCount",{count:vx.collectable})}`]
                }), (0, hx.jsx)(Ef, {
                  done: vx.delivered,
                  of: vx.wanted
                })]
              }), vx.collectable > 0 ? (0, hx.jsx)(Tx.m, {
                loading: Bx,
                onClick: () => {
                  Hx.act(Kx)
                },
                children: Ex("smpShop:collectCount", {
                  count: vx.collectable
                })
              }) : (0, hx.jsx)(Tx.W, {
                loading: Bx,
                onClick: () => {
                  Hx.act(Kx)
                },
                children: Ex("smpShop:cancel")
              })]
            }, Kx)
          }))
        })
      })
    }
    const vf = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      Bf = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function of(xx, Ex) {
      let Hx = !1;
      const Kx = {};
      for (const rx in xx) Ex(rx, xx[rx]) ? Kx[rx] = xx[rx] : Hx = !0;
      return Hx ? Kx : xx
    }

    function ff(xx) {
      var Ex, Hx, rx, vx;
      const {
        show: cx,
        shopInfo: Tx,
        selectedCategoryKey: px
      } = xx, {
        t: Px
      } = (0, fx.J)(), Zx = null !== px && void 0 !== px ? px : "", jx = To(Tx, Zx), Yx = null === (Ex = Tx[Zx]) || void 0 === Ex ? void 0 : Ex.items, Sx = null !== jx, [dx, Gx] = (0, Kx.useState)({}), [ux, ax] = (0, Kx.useState)([]), [Rx, tx] = (0, Kx.useState)(!1), [Ax, bx] = (0, Kx.useState)(null), [, Qx] = (0, Kx.useState)(0), nx = (0, Kx.useRef)(0), wx = (0, Kx.useRef)({}), Dx = (0, Kx.useRef)({
        items: Yx,
        pending: dx,
        shopInfo: Tx,
        active: Sx,
        show: cx,
        canAfford: xx.canAfford,
        buy: xx.buy
      });
      Dx.current = {
        items: Yx,
        pending: dx,
        shopInfo: Tx,
        active: Sx,
        show: cx,
        canAfford: xx.canAfford,
        buy: xx.buy
      };
      const Fx = (0, Kx.useCallback)((xx => {
        nx.current++;
        const Ex = nx.current;
        ax((Hx => [{
          id: Ex,
          text: xx
        }, ...Hx].slice(0, 8))), bx(Ex)
      }), []);
      (0, Kx.useEffect)((() => {
        if (null === Ax) return;
        const xx = setTimeout((() => {
          bx(null)
        }), OB.c);
        return () => {
          clearTimeout(xx)
        }
      }), [Ax]), (0, Kx.useEffect)((() => {
        const Ex = xx.message;
        if (!Ex) return;
        const {
          shopInfo: Hx,
          active: Kx,
          items: rx
        } = Dx.current, vx = null !== Ex.categoryKey ? null !== To(Hx, Ex.categoryKey) : Kx;
        (vx || Kx) && Fx(Ex.text), vx && Gx((xx => of(xx, (xx => {
          var Ex, Hx;
          return !vf.has(null === rx || void 0 === rx || null === (Ex = rx[xx]) || void 0 === Ex || null === (Hx = Ex.smp) || void 0 === Hx ? void 0 : Hx.kind)
        }))))
      }), [xx.message, Fx]), (0, Kx.useEffect)((() => {
        Gx((xx => of(xx, ((xx, Ex) => Ro(null === Yx || void 0 === Yx ? void 0 : Yx[xx]) === Ex.snapshot))))
      }), [Tx, Yx]);
      const Xx = Object.keys(dx).length > 0;
      (0, Kx.useEffect)((() => {
        if (!Xx) return;
        const xx = setInterval((() => {
          const {
            pending: xx,
            items: Ex,
            show: Hx
          } = Dx.current;
          if (!Hx) return;
          Qx((xx => xx + 1));
          const Kx = Date.now(),
            rx = Object.keys(xx).filter((Hx => Kx - xx[Hx].at >= 12e3 && Ro(null === Ex || void 0 === Ex ? void 0 : Ex[Hx]) === xx[Hx].snapshot));
          if (0 === rx.length) return;
          const vx = rx.some((Hx => {
            var Kx, rx;
            return "search" !== (null === Ex || void 0 === Ex || null === (Kx = Ex[Hx]) || void 0 === Kx || null === (rx = Kx.smp) || void 0 === rx ? void 0 : rx.kind) || xx[Hx].resend
          }));
          for (const Bx of rx) wx.current[Bx] = Kx;
          Gx((xx => of(xx, (xx => !rx.includes(xx))))), vx && Fx(Px("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(xx)
        }
      }), [Xx]), (0, Kx.useEffect)((() => {
        Gx({})
      }), [Zx]), (0, Kx.useEffect)((() => {
        cx || tx(!1)
      }), [cx]);
      const qx = (0, Kx.useCallback)((function(xx, Ex) {
          let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: Kx,
            pending: rx,
            canAfford: vx,
            buy: Bx
          } = Dx.current, ox = null === Kx || void 0 === Kx ? void 0 : Kx[xx];
          if (!ox || xx in rx || !1 === ox.canBuy) return !1;
          if (!vx(ox, (0, XB.c)(ox, Ex))) return !1;
          Bx(xx, ox, Ex);
          const fx = {
            snapshot: Ro(ox),
            at: Date.now(),
            resend: Hx
          };
          return Dx.current.pending = {
            ...Dx.current.pending,
            [xx]: fx
          }, Gx((Ex => ({
            ...Ex,
            [xx]: fx
          }))), !0
        }), []),
        gx = (0, Kx.useMemo)((() => ({
          shopInfo: Tx,
          categoryKey: Zx,
          canAfford: xx.canAfford,
          isPending: xx => xx in dx,
          gaveUpAt: xx => {
            var Ex;
            return null !== (Ex = wx.current[xx]) && void 0 !== Ex ? Ex : 0
          },
          act: qx,
          notify: Fx
        })), [Tx, Zx, xx.canAfford, dx, qx, Fx]),
        Vx = Math.min(...Object.values(dx).map((xx => xx.at))),
        Ix = Xx && Date.now() - Vx > 1500,
        lx = ux.length > 1,
        yx = null !== (Hx = null === (rx = Tx[Zx]) || void 0 === rx ? void 0 : rx.customTitle) && void 0 !== Hx ? Hx : Zx,
        Ux = null === (vx = Tx[Zx]) || void 0 === vx ? void 0 : vx.description;
      let kx = null;
      return "market" === jx ? kx = (0, hx.jsx)(eo, {}) : "sell" === jx ? kx = (0, hx.jsx)(Oo, {}) : "collect" === jx ? kx = (0, hx.jsx)(xf, {}) : "orders" === jx ? kx = (0, hx.jsx)(Kf, {}) : "myOrders" === jx && (kx = (0, hx.jsx)(rf, {})), (0, hx.jsx)(to.Provider, {
        value: gx,
        children: (0, hx.jsx)("div", {
          className: "SmpShopHost",
          hidden: !Sx,
          children: (0, hx.jsxs)("div", {
            className: "SmpShop",
            children: [(0, hx.jsx)("header", {
              className: "SmpHeader",
              children: (0, hx.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, hx.jsxs)("h2", {
                  children: [jx && (0, hx.jsx)(ox.c, {
                    name: Bf[jx]
                  }), Px(yx)]
                }), Ux && (0, hx.jsx)("p", {
                  children: (0, hx.jsx)(UB.c, {
                    text: Ux
                  })
                })]
              })
            }), (0, hx.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: cx && kx
            }), (0, hx.jsxs)("button", {
              type: "button",
              className: Bx()("SmpStatus", {
                SmpStatusWaiting: Xx,
                SmpStatusFresh: !Xx && null !== Ax,
                SmpStatusHasHistory: lx
              }),
              "aria-live": "polite",
              "aria-expanded": lx ? Rx : void 0,
              onClick: () => {
                lx && tx((xx => !xx))
              },
              children: [Xx ? (0, hx.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, hx.jsx)(Ko, {}), Px(Ix ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : ux[0] ? (0, hx.jsx)("span", {
                className: "SmpStatusText",
                children: (0, hx.jsx)(UB.c, {
                  text: ux[0].text
                })
              }, ux[0].id) : (0, hx.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: Px("smpShop:ready")
              }), lx && (0, hx.jsx)("small", {
                children: Px("smpShop:recentMessages", {
                  count: ux.length
                })
              })]
            }), Rx && lx && (0, hx.jsx)(WE.b, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: ux.map((xx => (0, hx.jsx)("div", {
                children: (0, hx.jsx)(UB.c, {
                  text: xx.text
                })
              }, xx.id)))
            })]
          })
        })
      })
    }
    var Tf = Hx(2460),
      pf = Hx(37496);
    const hf = "\x1floadout";

    function Pf(xx) {
      const Ex = [];
      for (const Hx in xx) {
        const Kx = xx[Hx].loadout;
        Kx && Ex.push({
          categoryKey: Hx,
          config: Kx
        })
      }
      return Ex.sort(((xx, Ex) => Zf(xx.config) - Zf(Ex.config)))
    }

    function Zf(xx) {
      return "gun" === xx.slot ? 0 : xx.tier
    }

    function jf(xx) {
      const Ex = [];
      for (const Hx of (0, OB.n)(xx)) xx[Hx].loadout ? Ex.includes(hf) || Ex.push(hf) : Ex.push(Hx);
      return Ex
    }

    function Yf(xx, Ex) {
      const Hx = [];
      for (const Kx in xx) {
        const rx = xx[Kx].loadout;
        (null === rx || void 0 === rx ? void 0 : rx.kind) === Ex && Hx.push({
          key: Kx,
          item: xx[Kx],
          meta: rx
        })
      }
      return Hx.sort(((xx, Ex) => {
        const Hx = df(xx.meta) - df(Ex.meta);
        return 0 !== Hx ? Hx : xx.meta.free !== Ex.meta.free ? xx.meta.free ? -1 : 1 : xx.key.localeCompare(Ex.key)
      }))
    }
    const Sf = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function df(xx) {
      return "gun" === xx.kind ? Sf.indexOf(xx.gunClass) : 0
    }
    const Gf = ["damage", "fireRate", "accuracy"];

    function uf(xx, Ex) {
      var Hx, Kx, rx;
      const vx = pf.d[xx];
      if (!vx) return null;
      const Bx = {
        ...vx,
        ...Ex
      };
      return {
        damage: Bx.damage * (null !== (Hx = Bx.shotPelletCount) && void 0 !== Hx ? Hx : 1),
        fireRate: af(Bx.fireRate, null !== (Kx = Bx.burstCount) && void 0 !== Kx ? Kx : 1, null !== (rx = Bx.burstDelay) && void 0 !== rx ? rx : 0),
        accuracy: -(Bx.altInaccuracyStanding + Bx.altInaccuracyFromShot),
        clipSize: Bx.clipSize
      }
    }

    function af(xx, Ex, Hx) {
      return 6e4 * Ex / (6e4 / xx + (Ex - 1) * Hx)
    }

    function Rf(xx, Ex, Hx, Kx) {
      if ("accuracy" !== xx) return Hx <= 0 ? 1 : Ex / Hx;
      const rx = Math.sqrt(-Kx) - Math.sqrt(-Hx);
      return rx <= 0 ? 1 : 1 - (Math.sqrt(-Ex) - Math.sqrt(-Hx)) / rx * .94
    }

    function tf(xx) {
      let {
        iconName: Ex
      } = xx;
      return tx.gameBridge.lookup("isItemName", Ex) ? (0, hx.jsx)(VB.e, {
        itemName: Ex,
        amount: 1
      }) : (0, hx.jsx)(ox.c, {
        name: Ex,
        className: "2x"
      })
    }

    function Af(xx) {
      let {
        currency: Ex,
        className: Hx,
        iconRef: Kx
      } = xx;
      return (0, hx.jsx)("span", {
        ref: Kx,
        className: Hx,
        style: {
          color: Ex.iconColour
        },
        children: (0, hx.jsx)(tf, {
          iconName: Ex.icon
        })
      })
    }
    const bf = {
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

    function Qf(xx) {
      let {
        entry: Ex,
        stats: Hx,
        bars: Kx,
        compared: rx,
        buy: vx,
        canAfford: cx,
        currency: Tx
      } = xx;
      const {
        t: px
      } = (0, fx.J)(), {
        meta: Px
      } = Ex;
      return (0, hx.jsxs)("div", {
        className: Bx()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: Px.equipped,
          LoadoutCardLocked: !Px.unlocked
        }),
        children: [!Px.unlocked && (0, hx.jsx)(ox.c, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, hx.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, hx.jsx)(VB.e, {
            itemName: Px.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, hx.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, hx.jsx)("b", {
            children: Ex.key
          }), (0, hx.jsxs)("small", {
            children: [px(bf[Px.gunClass]), Hx && (0, hx.jsxs)(hx.Fragment, {
              children: [" \xb7 ", px("loadoutShop:rounds", {
                count: Hx.clipSize
              })]
            })]
          })]
        }), Hx && Kx && (0, hx.jsx)("div", {
          className: "LoadoutStats",
          children: Gf.map((xx => {
            const Ex = rx ? function(xx, Ex) {
              const Hx = Math.max(Math.abs(xx), Math.abs(Ex), 1);
              return Math.abs(xx - Ex) / Hx < .05 ? null : xx > Ex ? "better" : "worse"
            }(Hx[xx], rx[xx]) : null;
            return (0, hx.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, hx.jsx)("span", {
                children: px(`loadoutShop:${xx}`)
              }), (0, hx.jsx)("div", {
                className: "LoadoutBar",
                children: (0, hx.jsx)("i", {
                  className: Bx()({
                    LoadoutBarBetter: "better" === Ex,
                    LoadoutBarWorse: "worse" === Ex
                  }),
                  style: {
                    width: 100 * Kx[xx] + "%"
                  }
                })
              })]
            }, xx)
          }))
        }), (0, hx.jsx)(wf, {
          entry: Ex,
          buy: vx,
          canAfford: cx,
          currency: Tx
        })]
      })
    }

    function nf(xx) {
      let {
        entry: Ex,
        buy: Hx,
        canAfford: Kx,
        currency: rx
      } = xx;
      const {
        meta: vx
      } = Ex;
      return (0, hx.jsxs)("div", {
        className: Bx()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: vx.equipped,
          LoadoutCardLocked: !vx.unlocked
        }),
        children: [!vx.unlocked && (0, hx.jsx)(ox.c, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, hx.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, hx.jsx)(ox.c, {
            name: vx.icon
          })
        }), (0, hx.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, hx.jsx)("b", {
            children: Ex.key
          }), (0, hx.jsx)("small", {
            children: vx.description
          })]
        }), (0, hx.jsx)(wf, {
          entry: Ex,
          buy: Hx,
          canAfford: Kx,
          currency: rx
        })]
      })
    }

    function wf(xx) {
      let {
        entry: Ex,
        buy: Hx,
        canAfford: Kx,
        currency: rx
      } = xx;
      const {
        t: vx
      } = (0, fx.J)(), {
        meta: cx,
        item: px
      } = Ex, Px = () => {
        Hx(Ex.key, px)
      };
      return (0, hx.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [cx.equipped && (0, hx.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, hx.jsx)(ox.c, {
            name: "check"
          }), vx("loadoutShop:equipped")]
        }), cx.unlocked && !cx.equipped && (0, hx.jsxs)(hx.Fragment, {
          children: [(0, hx.jsx)("span", {
            className: "LoadoutCardState",
            children: cx.free ? vx("loadoutShop:free") : vx("loadoutShop:owned")
          }), (0, hx.jsx)(Tx.f, {
            className: "LoadoutCardButton",
            disabled: !Kx,
            onClick: Px,
            children: vx("loadoutShop:equip")
          })]
        }), !cx.unlocked && (0, hx.jsxs)(hx.Fragment, {
          children: [(0, hx.jsxs)("span", {
            className: Bx()("LoadoutPrice", {
              LoadoutPriceShort: !Kx
            }),
            children: [rx && (0, hx.jsx)(Af, {
              currency: rx,
              className: "LoadoutPriceIcon"
            }), px.cost]
          }), (0, hx.jsx)(Tx.m, {
            className: "LoadoutCardButton",
            disabled: !Kx,
            onClick: Px,
            children: vx("loadoutShop:unlock")
          })]
        })]
      })
    }

    function Df(xx) {
      let {
        shopInfo: Ex,
        selectedCategoryKey: Hx,
        selectCategory: rx,
        buy: vx,
        canAfford: Bx,
        currencyAmounts: ox
      } = xx;
      const {
        t: cx
      } = (0, fx.J)(), Tx = Pf(Ex), {
        loadout: px,
        items: Px
      } = Ex[Hx], Zx = xx => Bx(xx, (0, XB.c)(xx, null)), jx = {
        buy: (xx, Ex) => {
          Zx(Ex) && vx(xx, Ex)
        },
        affordable: Zx,
        currencyAmounts: ox
      };
      return (0, hx.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, hx.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, hx.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, hx.jsx)("h2", {
              children: cx("loadoutShop:title")
            }), (0, hx.jsx)("p", {
              children: cx("loadoutShop:subtitle")
            })]
          }), (0, hx.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: Tx.map((xx => {
              var vx, Bx;
              const {
                config: fx
              } = xx;
              return (0, hx.jsxs)(Kx.Fragment, {
                children: ["perk" === fx.slot && (0, hx.jsx)(Xf, {
                  points: fx.points,
                  reached: (null !== (vx = null === ox || void 0 === ox || null === (Bx = ox[fx.pointsCurrency]) || void 0 === Bx ? void 0 : Bx.amount) && void 0 !== vx ? vx : 0) >= fx.points
                }), (0, hx.jsx)(qf, {
                  slot: xx,
                  items: Ex[xx.categoryKey].items,
                  selected: xx.categoryKey === Hx,
                  onClick: () => {
                    rx(xx.categoryKey)
                  }
                })]
              }, xx.categoryKey)
            }))
          }), (0, hx.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === px || void 0 === px ? void 0 : px.slot) && (0, hx.jsx)(Vf, {
              items: Px,
              ...jx
            }), "perk" === (null === px || void 0 === px ? void 0 : px.slot) && (0, hx.jsxs)(hx.Fragment, {
              children: [(0, hx.jsx)("p", {
                className: "LoadoutPickerNote",
                children: cx("loadoutShop:tierPicker", {
                  tier: px.tier,
                  points: px.points
                })
              }), (0, hx.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: Yf(Px, "perk").map((xx => (0, hx.jsx)(nf, {
                  entry: xx,
                  buy: jx.buy,
                  canAfford: Zx(xx.item),
                  currency: Ff(ox, xx.item)
                }, xx.key)))
              })]
            })]
          })]
        })
      })
    }

    function Ff(xx, Ex) {
      return Ex.currency ? null === xx || void 0 === xx ? void 0 : xx[Ex.currency] : void 0
    }

    function Xf(xx) {
      let {
        points: Ex,
        reached: Hx
      } = xx;
      const {
        t: Kx
      } = (0, fx.J)();
      return (0, hx.jsxs)("div", {
        className: Bx()("LoadoutStep", {
          LoadoutStepReached: Hx
        }),
        title: Kx("loadoutShop:pointsTooltip", {
          points: Ex
        }),
        children: [(0, hx.jsx)(ox.c, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, hx.jsxs)("span", {
          children: [Hx && (0, hx.jsx)(ox.c, {
            name: "check"
          }), Kx("loadoutShop:points", {
            points: Ex
          })]
        })]
      })
    }

    function qf(xx) {
      let {
        slot: Ex,
        items: Hx,
        selected: Kx,
        onClick: rx
      } = xx;
      const {
        t: vx
      } = (0, fx.J)(), {
        config: cx
      } = Ex, Tx = "gun" === cx.slot ? gf(Yf(Hx, "gun")) : gf(Yf(Hx, "perk")), px = "gun" === cx.slot ? vx("loadoutShop:gun") : vx("loadoutShop:tier", {
        tier: cx.tier
      });
      return (0, hx.jsxs)("button", {
        type: "button",
        className: Bx()("LoadoutSlot", {
          LoadoutSlotSelected: Kx,
          LoadoutSlotEmpty: !Tx
        }),
        "data-pad-tab": !0,
        "data-pad-selected": Kx ? "true" : void 0,
        "aria-pressed": Kx,
        onClick: rx,
        children: [(0, hx.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === Tx || void 0 === Tx ? void 0 : Tx.meta.kind) && (0, hx.jsx)(VB.e, {
            itemName: Tx.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === Tx || void 0 === Tx ? void 0 : Tx.meta.kind) && (0, hx.jsx)(ox.c, {
            name: Tx.meta.icon
          }), !Tx && (0, hx.jsx)(ox.c, {
            name: "plus"
          })]
        }), (0, hx.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, hx.jsx)("small", {
            children: px
          }), (0, hx.jsx)("b", {
            children: Tx ? Tx.key : vx("gun" === cx.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function gf(xx) {
      var Ex;
      return null !== (Ex = xx.find((xx => xx.meta.equipped))) && void 0 !== Ex ? Ex : null
    }

    function Vf(xx) {
      let {
        items: Ex,
        buy: Hx,
        affordable: Kx,
        currencyAmounts: rx
      } = xx;
      const {
        t: vx
      } = (0, fx.J)(), Bx = Yf(Ex, "gun"), ox = gf(Bx), cx = {};
      for (const {
          meta: fx
        }
        of Bx) {
        const xx = Tf.d.get(`${fx.gun}GunStats`),
          Ex = uf(fx.gun, xx);
        Ex && (cx[fx.gun] = Ex)
      }
      const Tx = function(xx) {
          const Ex = {},
            Hx = {};
          for (const rx of Gf) {
            Ex[rx] = -1 / 0, Hx[rx] = 1 / 0;
            for (const Kx in xx) Ex[rx] = Math.max(Ex[rx], xx[Kx][rx]), Hx[rx] = Math.min(Hx[rx], xx[Kx][rx])
          }
          const Kx = {};
          for (const rx in xx) {
            Kx[rx] = {};
            for (const vx of Gf) Kx[rx][vx] = Math.max(.06, Rf(vx, xx[rx][vx], Ex[vx], Hx[vx]))
          }
          return Kx
        }(cx),
        px = ox ? cx[ox.meta.gun] : void 0,
        [Px, Zx] = vx("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, hx.jsxs)(hx.Fragment, {
        children: [ox && (0, hx.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [Px, (0, hx.jsx)("b", {
            className: "LoadoutGold",
            children: ox.key
          }), Zx]
        }), (0, hx.jsx)("div", {
          className: "LoadoutGunGrid",
          children: Bx.map((xx => (0, hx.jsx)(Qf, {
            entry: xx,
            stats: cx[xx.meta.gun],
            bars: Tx[xx.meta.gun],
            compared: xx.meta.equipped ? void 0 : px,
            buy: Hx,
            canAfford: Kx(xx.item),
            currency: Ff(rx, xx.item)
          }, xx.key)))
        })]
      })
    }
    var If = Hx(2185);
    const lf = (0, Kx.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var yf = Hx(5873),
      Uf = Hx(37505);

    function kf(xx, Ex, Hx) {
      const Kx = xx.filter((xx => xx !== Ex));
      return Kx.splice(Hx, 0, Ex), Kx
    }

    function Mf(xx, Ex) {
      return xx.length === Ex.length && xx.every(((xx, Hx) => xx === Ex[Hx]))
    }
    var Jf = Hx(37520);

    function ef(xx) {
      let {
        count: Ex,
        max: Hx,
        canReset: rx,
        onReset: vx,
        onDone: cx
      } = xx;
      const {
        t: Tx
      } = (0, fx.J)(), [px, Px] = (0, Kx.useState)(!1);
      return (0, Kx.useEffect)((() => {
        if (!px) return;
        const xx = window.setTimeout((() => {
          Px(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(xx)
        }
      }), [px]), (0, hx.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, hx.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: Tx("bedwarsShop:editing")
        }), (0, hx.jsxs)(WE.b, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: Bx()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: Ex >= Hx
          }),
          title: Tx("bedwarsShop:pinnedCount", {
            pinned: Ex,
            max: Hx
          }),
          children: [(0, hx.jsx)(ox.c, {
            name: "thumbs-up"
          }), Ex, "/", Hx]
        }), (0, hx.jsxs)(WE.b, {
          level: 2,
          surface: "raised",
          as: "button",
          type: "button",
          className: Bx()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: px
          }),
          disabled: !rx,
          "aria-label": Tx("bedwarsShop:resetQuickBuy"),
          title: Tx("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            px ? (Px(!1), vx()) : Px(!0)
          },
          children: [(0, hx.jsx)(ox.c, {
            name: "rotate-left"
          }), px && Tx("bedwarsShop:resetConfirm")]
        }), (0, hx.jsxs)(WE.b, {
          level: 2,
          surface: "raised",
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: cx,
          children: [(0, hx.jsx)(ox.c, {
            name: "check"
          }), Tx("bedwarsShop:done")]
        })]
      })
    }
    var mf = Hx(37526);

    function Lf(xx) {
      let {
        item: Ex,
        state: Hx,
        currency: Kx
      } = xx;
      const {
        t: rx
      } = (0, fx.J)();
      if ("done" === Hx || "lost" === Hx) {
        var vx;
        const xx = null === (vx = Ex.bedwars) || void 0 === vx ? void 0 : vx.tiers,
          Kx = void 0 !== xx && xx.owned >= xx.total;
        return (0, hx.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, hx.jsx)(ox.c, {
            name: "done" === Hx ? "check" : "xmark"
          }), Kx && rx("bedwarsShop:max"), !Kx && Ex.buyButtonText && (0, hx.jsx)(UB.c, {
            text: Ex.buyButtonText
          })]
        })
      }
      return (0, hx.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [Kx && (0, hx.jsx)(Af, {
          currency: Kx,
          className: "BedwarsTilePriceIcon"
        }), (0, hx.jsx)("b", {
          children: (0, XB.c)(Ex, null)
        }), "short" === Hx && (0, hx.jsx)(ox.c, {
          name: "lock"
        })]
      })
    }

    function Of(xx) {
      var Ex;
      let {
        item: Hx
      } = xx;
      return (0, hx.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, hx.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [Hx.image && (0, hx.jsx)(lB, {
            item: Hx
          }), (null !== (Ex = Hx.amount) && void 0 !== Ex ? Ex : 0) > 1 && (0, hx.jsx)("b", {
            className: "BedwarsTileAmount",
            children: Hx.amount
          })]
        })
      })
    }

    function Wf(xx) {
      var Ex, Hx, rx, vx, cx;
      let {
        itemKey: Tx,
        keyCode: px,
        touch: Px,
        item: Zx,
        state: jx,
        currency: Yx,
        waiting: Sx,
        actions: dx
      } = xx;
      const {
        t: Gx
      } = (0, fx.J)(), ux = (0, Kx.useRef)(null), ax = (0, Kx.useRef)({
        itemKey: Tx,
        state: jx,
        actions: dx
      });
      ax.current = {
        itemKey: Tx,
        state: jx,
        actions: dx
      };
      const Rx = (0, Kx.useRef)(null),
        tx = (0, Kx.useRef)(0),
        Ax = (0, Kx.useRef)(0),
        bx = (0, Kx.useRef)(null),
        Qx = (0, Kx.useRef)(!1),
        nx = !0 === (null === (Ex = Zx.bedwars) || void 0 === Ex ? void 0 : Ex.stackable),
        wx = null === (Hx = Zx.bedwars) || void 0 === Hx ? void 0 : Hx.board,
        Dx = () => {
          var xx, Ex;
          window.clearTimeout(tx.current), window.clearInterval(Ax.current), null === (xx = bx.current) || void 0 === xx || xx.abort(), bx.current = null, Rx.current = null, null === (Ex = ux.current) || void 0 === Ex || Ex.classList.remove("BedwarsTileHolding")
        };
      (0, Kx.useEffect)((() => Dx), []);
      return (0, hx.jsxs)("button", {
        ref: ux,
        type: "button",
        className: Bx()("BedwarsTile", `BedwarsTile-${jx}`),
        "data-key-code": null !== px && void 0 !== px ? px : void 0,
        "aria-disabled": "done" === jx || "lost" === jx || void 0,
        "data-pad-repeat": null !== (rx = (0, eB.b)(Zx)) && void 0 !== rx ? rx : void 0,
        "data-pad-repeat-wait": Sx || void 0,
        onPointerDown: xx => {
          if (xx.button > 0 || (0, JB.q)(xx.nativeEvent)) return;
          Dx(), Qx.current = !1, Rx.current = {
            x: xx.clientX,
            y: xx.clientY
          };
          const Ex = "mouse" !== xx.pointerType;
          tx.current = window.setTimeout((() => {
            (xx => {
              const Ex = ux.current;
              if (!Rx.current || !Ex) return;
              const Hx = nx && "buy" === ax.current.state;
              if ((Hx || xx) && (Qx.current = !0, xx && ax.current.actions.showTip(ax.current.itemKey, Ex), Hx && ax.current.actions.attempt(ax.current.itemKey, Ex, !1))) {
                Ex.classList.add("BedwarsTileHolding");
                const xx = new AbortController;
                window.addEventListener("pointerdown", Dx, {
                  capture: !0,
                  signal: xx.signal
                }), window.addEventListener("blur", Dx, {
                  signal: xx.signal
                }), document.addEventListener("visibilitychange", Dx, {
                  signal: xx.signal
                }), bx.current = xx;
                let Hx = 0;
                Ax.current = window.setInterval((() => {
                  (++Hx > 16 || !ax.current.actions.attempt(ax.current.itemKey, Ex, !0)) && Dx()
                }), 250)
              }
            })(Ex)
          }), 380)
        },
        onPointerMove: xx => {
          const Ex = Rx.current;
          !Ex || Qx.current || (0, QB.b)(Ex, xx) || window.clearTimeout(tx.current)
        },
        onPointerUp: Dx,
        onPointerCancel: Dx,
        onPointerLeave: xx => {
          Dx(), "mouse" === xx.pointerType && dx.showTip(null, null)
        },
        onPointerEnter: xx => {
          "mouse" === xx.pointerType && ux.current && dx.showTip(Tx, ux.current)
        },
        onContextMenu: xx => {
          xx.preventDefault()
        },
        onClick: xx => {
          const Ex = Qx.current && xx.detail > 0;
          xx.detail > 0 && (Qx.current = !1), Ex || ux.current && dx.attempt(Tx, ux.current, !1)
        },
        children: [(px || Px || Zx.badge) && (0, hx.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [px && (0, hx.jsx)(ur.c, {
            keyCode: px,
            padHidesKey: !0
          }), Px && (0, hx.jsx)(WE.b, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: xx => {
              xx.stopPropagation()
            },
            onClick: xx => {
              xx.stopPropagation(), dx.showTip(Tx, ux.current)
            },
            children: (0, hx.jsx)(ox.c, {
              name: "circle-info"
            })
          }), Zx.badge && (0, hx.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, hx.jsx)(UB.c, {
              text: Zx.badge.text
            })
          })]
        }), (null === (vx = Zx.bedwars) || void 0 === vx ? void 0 : vx.tiers) && (0, hx.jsx)(mf.c, {
          owned: Zx.bedwars.tiers.owned,
          total: Zx.bedwars.tiers.total
        }), (0, hx.jsx)(Of, {
          item: Zx
        }), (0, hx.jsxs)("span", {
          className: "BedwarsTileName",
          children: [wx && Gx(`bedwarsShop:${wx}`), !wx && (0, hx.jsx)(UB.c, {
            text: null !== (cx = Zx.customTitle) && void 0 !== cx ? cx : Tx
          })]
        }), wx && (0, hx.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, hx.jsx)(UB.c, {
            text: Zx.description
          })
        }), (0, hx.jsx)(Lf, {
          item: Zx,
          state: jx,
          currency: Yx
        })]
      })
    }

    function zf(xx) {
      xx.animate([{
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

    function Nf(xx) {
      var Ex, Hx;
      let {
        itemKey: Kx,
        item: rx,
        className: vx,
        corner: ox,
        extra: fx,
        bar: cx,
        ...Tx
      } = xx;
      return (0, hx.jsxs)("button", {
        type: "button",
        className: Bx()("BedwarsTile", "BedwarsEditTile", vx),
        onContextMenu: xx => {
          xx.preventDefault()
        },
        ...Tx,
        children: [(0, hx.jsx)("span", {
          className: "BedwarsTileCorner",
          children: ox
        }), fx, (null === (Ex = rx.bedwars) || void 0 === Ex ? void 0 : Ex.tiers) && (0, hx.jsx)(mf.c, {
          owned: rx.bedwars.tiers.owned,
          total: rx.bedwars.tiers.total
        }), (0, hx.jsx)(Of, {
          item: rx
        }), (0, hx.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, hx.jsx)(UB.c, {
            text: null !== (Hx = rx.customTitle) && void 0 !== Hx ? Hx : Kx
          })
        }), cx]
      })
    }

    function Cf(xx) {
      let {
        shopInfo: Ex,
        categoryKey: Hx,
        editable: rx,
        draft: vx,
        setDraft: cx,
        touch: Tx,
        tileStateOf: px,
        currencyOf: Px,
        keyCodes: Zx
      } = xx;
      const {
        t: jx
      } = (0, fx.J)(), Yx = rx.maxPins, [Sx, dx] = (0, Kx.useState)(null), Gx = null !== Sx && vx.includes(Sx) ? Sx : null, ux = function(xx) {
        const [Ex, Hx] = (0, Kx.useState)(null), rx = (0, Kx.useRef)(null), vx = (0, Kx.useRef)(null), Bx = (0, Kx.useRef)(!1), ox = (0, Kx.useRef)(xx);
        return ox.current = xx, (0, Kx.useEffect)((() => () => {
          var xx;
          null === (xx = vx.current) || void 0 === xx || xx.abort()
        }), []), {
          dragging: Ex,
          ghostRef: rx,
          onPointerDown: (xx, Ex) => {
            var Kx;
            if (Bx.current = !1, Ex.button > 0 || (0, JB.q)(Ex.nativeEvent)) return;
            null === (Kx = vx.current) || void 0 === Kx || Kx.abort();
            const fx = new AbortController;
            vx.current = fx;
            const cx = {
                x: Ex.clientX,
                y: Ex.clientY
              },
              Tx = Ex.pointerId;
            let px = !1;
            window.addEventListener("pointermove", (Ex => {
              if (Ex.pointerId !== Tx || !px && (0, QB.b)(cx, Ex)) return;
              px || (px = !0, Hx({
                pin: xx,
                x: Ex.clientX,
                y: Ex.clientY
              }));
              const Kx = rx.current;
              Kx && (Kx.style.left = `${Ex.clientX}px`, Kx.style.top = `${Ex.clientY}px`), ox.current(xx, Ex.clientX, Ex.clientY)
            }), {
              signal: fx.signal
            });
            const hx = xx => {
              xx.pointerId === Tx && (fx.abort(), px && (Bx.current = !0, Hx(null)))
            };
            window.addEventListener("pointerup", hx, {
              signal: fx.signal
            }), window.addEventListener("pointercancel", hx, {
              signal: fx.signal
            })
          },
          endsDrag: () => {
            const xx = Bx.current;
            return Bx.current = !1, xx
          }
        }
      }(((xx, Ex, Hx) => {
        var Kx;
        const rx = null === (Kx = document.elementFromPoint(Ex, Hx)) || void 0 === Kx ? void 0 : Kx.closest("[data-qb-slot]"),
          Bx = rx ? Math.min(Number(rx.dataset.qbSlot), vx.length - 1) : -1; - 1 !== Bx && vx[Bx] !== xx && cx(kf(vx, xx, Bx))
      })), ax = Ex[Hx].items;
      if (Hx !== rx.categoryKey) return (0, hx.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, Uf.w)(ax).map((xx => {
          var Ex;
          const Hx = ax[xx],
            Kx = null === (Ex = Hx.bedwars) || void 0 === Ex ? void 0 : Ex.pin,
            rx = void 0 !== Kx && vx.includes(Kx);
          return (0, hx.jsx)(Nf, {
            itemKey: xx,
            item: Hx,
            className: Bx()({
              BedwarsEditTilePinned: rx,
              BedwarsEditTileOff: void 0 === Kx || !rx && vx.length >= Yx
            }),
            "aria-disabled": void 0 === Kx || void 0,
            "aria-pressed": rx,
            corner: null,
            bar: (0, hx.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, hx.jsx)(ox.c, {
                name: rx ? "check" : "plus"
              }), jx(rx ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: xx => {
              const Ex = void 0 === Kx ? null : function(xx, Ex, Hx) {
                return xx.includes(Ex) ? xx.filter((xx => xx !== Ex)) : xx.length < Hx ? [...xx, Ex] : null
              }(vx, Kx, Yx);
              Ex ? cx(Ex) : zf(xx.currentTarget)
            }
          }, xx)
        }))
      });
      const Rx = function(xx) {
          const Ex = new Map;
          for (const {
              categoryKey: Kx,
              tab: rx
            }
            of(0, Uf.k)(xx)) {
            if (null === rx || "quickBuy" === rx) continue;
            const vx = xx[Kx].items;
            for (const xx in vx) {
              var Hx;
              const rx = null === (Hx = vx[xx].bedwars) || void 0 === Hx ? void 0 : Hx.pin;
              void 0 === rx || Ex.has(rx) || Ex.set(rx, {
                categoryKey: Kx,
                itemKey: xx
              })
            }
          }
          return Ex
        }(Ex),
        tx = vx.flatMap((xx => {
          const Hx = Rx.get(xx);
          return Hx ? [{
            pin: xx,
            ...Hx,
            item: Ex[Hx.categoryKey].items[Hx.itemKey]
          }] : []
        })),
        Ax = function(xx) {
          return (0, Uf.w)(xx).filter((Ex => {
            var Hx;
            return void 0 === (null === (Hx = xx[Ex].bedwars) || void 0 === Hx ? void 0 : Hx.pin)
          }))
        }(ax),
        bx = Math.max(0, Yx - tx.length),
        Qx = ux.dragging && Rx.get(ux.dragging.pin),
        nx = xx => {
          null !== Gx && cx(kf(vx, Gx, Math.min(xx, vx.length - 1))), dx(null)
        };
      return (0, hx.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [tx.map(((xx, Ex) => {
          var Hx, Kx;
          let {
            pin: rx,
            itemKey: fx,
            item: Yx
          } = xx;
          const Sx = Tx ? null : null !== (Hx = Zx[Ex]) && void 0 !== Hx ? Hx : null;
          return (0, hx.jsx)(Nf, {
            itemKey: fx,
            item: Yx,
            className: Bx()("BedwarsEditTileMovable", `BedwarsTile-${px(Yx)}`, {
              BedwarsEditTileSelected: Gx === rx,
              BedwarsEditTileDragging: (null === (Kx = ux.dragging) || void 0 === Kx ? void 0 : Kx.pin) === rx
            }),
            "data-qb-slot": Ex,
            "data-pad-key": `quickBuy-${rx}`,
            "aria-pressed": Gx === rx,
            corner: (0, hx.jsxs)(hx.Fragment, {
              children: [Sx && (0, hx.jsx)(ur.c, {
                keyCode: Sx,
                padHidesKey: !0
              }), Tx && (0, hx.jsx)(ox.c, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, hx.jsx)(WE.b, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "aria-label": jx("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: xx => {
                xx.stopPropagation()
              },
              onClick: xx => {
                xx.stopPropagation(), dx(null), cx(vx.filter((xx => xx !== rx)))
              },
              children: (0, hx.jsx)(ox.c, {
                name: "xmark"
              })
            }),
            bar: (0, hx.jsx)(Lf, {
              item: Yx,
              state: px(Yx),
              currency: Px(Yx)
            }),
            onPointerDown: xx => {
              ux.onPointerDown(rx, xx)
            },
            onClick: () => {
              ux.endsDrag() || (null === Gx || Gx === rx ? dx(Gx === rx ? null : rx) : nx(Ex))
            }
          }, rx)
        })), Ax.map(((xx, Ex) => {
          var Hx;
          const Kx = ax[xx],
            rx = Tx ? null : null !== (Hx = Zx[tx.length + Ex]) && void 0 !== Hx ? Hx : null;
          return (0, hx.jsx)(Nf, {
            itemKey: xx,
            item: Kx,
            className: Bx()("BedwarsEditTileLocked", `BedwarsTile-${px(Kx)}`),
            "data-qb-slot": tx.length + Ex,
            title: jx("bedwarsShop:luckyLocked"),
            corner: (0, hx.jsxs)(hx.Fragment, {
              children: [rx && (0, hx.jsx)(ur.c, {
                keyCode: rx,
                padHidesKey: !0
              }), Kx.badge && (0, hx.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, hx.jsx)(UB.c, {
                  text: Kx.badge.text
                })
              })]
            }),
            extra: (0, hx.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, hx.jsx)(ox.c, {
                name: "lock"
              })
            }),
            bar: (0, hx.jsx)(Lf, {
              item: Kx,
              state: px(Kx),
              currency: Px(Kx)
            }),
            onClick: xx => {
              null === Gx ? zf(xx.currentTarget) : nx(vx.length - 1)
            }
          }, xx)
        })), Array.from({
          length: bx
        }, ((xx, Ex) => (0, hx.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": tx.length + Ax.length + Ex,
          children: (0, hx.jsx)(ox.c, {
            name: "plus"
          })
        }, Ex))), ux.dragging && Qx && (0, hx.jsx)("span", {
          ref: ux.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: ux.dragging.x,
            top: ux.dragging.y
          },
          children: (0, hx.jsx)(lB, {
            item: Ex[Qx.categoryKey].items[Qx.itemKey]
          })
        })]
      })
    }
    var sf = Hx(2467);
    const xc = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up"
      },
      Ec = new Map([
        [sf.h, "shield-halved"],
        [sf.k, "gavel"],
        [sf.l, "hammer"]
      ]);

    function Hc(xx) {
      let {
        tabs: Ex,
        labels: Hx,
        named: Kx,
        selectedCategoryKey: rx,
        selectCategory: vx,
        quickBuyDot: Tx,
        disabled: px,
        editKey: Px,
        manageLobby: Zx
      } = xx;
      const {
        t: jx
      } = (0, fx.J)();
      return (0, hx.jsxs)("nav", {
        className: Bx()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: Kx
        }),
        "data-pad-tabs": "2",
        children: [Ex.map(((xx, Ex) => {
          var fx;
          const {
            categoryKey: Px,
            tab: Zx
          } = xx, jx = Px === rx, Yx = Hx[Ex];
          return (0, hx.jsxs)(WE.b, {
            level: 2,
            surface: "raised",
            as: "button",
            type: "button",
            className: Bx()("BedwarsShopTab", {
              BedwarsShopTabSelected: jx
            }),
            "aria-label": Kx ? void 0 : Yx,
            title: Kx ? void 0 : Yx,
            "aria-pressed": jx,
            disabled: px(xx),
            "data-pad-tab": !0,
            "data-pad-selected": jx ? "true" : void 0,
            "data-pad-default-focus": jx && (0, eB.f)(Px) || void 0,
            onClick: () => {
              vx(Px)
            },
            children: [(0, hx.jsx)(ox.c, {
              name: null === Zx ? null !== (fx = Ec.get(Px)) && void 0 !== fx ? fx : "list" : xc[Zx]
            }), Kx && (0, hx.jsx)("span", {
              className: "BedwarsShopTabName",
              children: Yx
            }), "quickBuy" === Zx && !jx && Tx && (0, hx.jsx)(cx.b, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, Px)
        })), Px && (0, hx.jsx)(WE.b, {
          level: 2,
          surface: "raised",
          as: "button",
          type: "button",
          className: Bx()("BedwarsShopTab", {
            BedwarsShopTabSelected: Px.editing
          }),
          "aria-label": jx(Px.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: jx(Px.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": Px.editing,
          disabled: Px.disabled,
          onClick: Px.toggle,
          children: (0, hx.jsx)(ox.c, {
            name: Px.editing ? "check" : "pen"
          })
        }), Zx && (0, hx.jsx)(WE.b, {
          level: 2,
          surface: "raised",
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": jx("lobbyManageEntry:manageLobby"),
          title: jx("lobbyManageEntry:manageLobby"),
          onClick: Zx,
          "data-pad-destructive": !0,
          children: (0, hx.jsx)(ox.c, {
            name: "users-gear"
          })
        })]
      })
    }

    function Kc(xx) {
      var Ex;
      const Hx = function(xx) {
          var Ex;
          const Hx = (0, Uf.k)(xx).find((xx => {
              let {
                tab: Ex
              } = xx;
              return "quickBuy" === Ex
            })),
            Kx = Hx && (null === (Ex = xx[Hx.categoryKey].bedwars) || void 0 === Ex ? void 0 : Ex.quickBuy);
          return Hx && Kx ? {
            categoryKey: Hx.categoryKey,
            ...Kx
          } : null
        }(xx),
        [rx, vx] = (0, Kx.useState)(null),
        Bx = (0, Kx.useRef)(rx);
      Bx.current = rx;
      const ox = null === Hx || void 0 === Hx ? void 0 : Hx.pins,
        fx = (0, Kx.useRef)(ox);
      fx.current = ox;
      const [cx, Tx] = (0, Kx.useState)(null), px = () => {
        var xx;
        const Ex = Bx.current;
        if (!Ex) return null;
        const Hx = null !== (xx = fx.current) && void 0 !== xx ? xx : Ex.from;
        return Mf(Ex.pins, Ex.from) || Mf(Ex.pins, Hx) ? null : (tx.gameBridge.send("saveBedwarsQuickBuy", {
          pins: Ex.pins
        }), Hx)
      }, hx = () => {
        const xx = px();
        xx && Tx(xx), vx(null)
      }, Px = null !== Hx;
      (0, Kx.useEffect)((() => {
        !Px && Bx.current && hx()
      }), [Px]), (0, Kx.useEffect)((() => () => {
        px()
      }), []);
      const Zx = null !== cx && void 0 !== ox && Mf(ox, cx);
      return cx && !Zx && Tx(null), {
        editable: Hx,
        saving: Zx,
        draft: null !== (Ex = null === rx || void 0 === rx ? void 0 : rx.pins) && void 0 !== Ex ? Ex : null,
        setDraft: xx => {
          vx((Ex => Ex && {
            from: Ex.from,
            pins: xx
          }))
        },
        start: () => {
          Hx && vx({
            from: Hx.pins,
            pins: [...Hx.pins]
          })
        },
        finish: hx
      }
    }

    function rc(xx) {
      let {
        scrollerRef: Ex
      } = xx;
      const Hx = (0, Kx.useRef)(null),
        rx = (0, Kx.useRef)(null);
      (0, Kx.useEffect)((() => {
        const xx = Ex.current,
          Kx = Hx.current,
          vx = rx.current;
        if (!xx || !Kx || !vx) return;
        const Bx = () => {
          const Ex = xx.clientHeight / Math.max(1, xx.scrollHeight);
          Kx.classList.toggle("BedwarsShopScrollbarIdle", xx.scrollHeight - xx.clientHeight <= 1);
          const Hx = Math.max(28, Math.round(Kx.clientHeight * Math.min(1, Ex))),
            rx = Math.max(1, xx.scrollHeight - xx.clientHeight);
          vx.style.height = `${Hx}px`, vx.style.transform = `translateY(${Math.round((Kx.clientHeight-Hx)*xx.scrollTop/rx)}px)`
        };
        Bx(), xx.addEventListener("scroll", Bx, {
          passive: !0
        });
        const ox = new ResizeObserver(Bx);
        return ox.observe(xx), xx.firstElementChild && ox.observe(xx.firstElementChild), () => {
          xx.removeEventListener("scroll", Bx), ox.disconnect()
        }
      }), [Ex]);
      return (0, hx.jsx)("div", {
        ref: Hx,
        className: "BedwarsShopScrollbar",
        onPointerDown: xx => {
          const Hx = Ex.current,
            Kx = rx.current;
          if (!Hx || !Kx || xx.target !== xx.currentTarget) return;
          const vx = xx.clientY < Kx.getBoundingClientRect().top;
          Hx.scrollBy({
            top: (vx ? -1 : 1) * Hx.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, hx.jsx)(WE.b, {
          level: 2,
          surface: "control",
          ref: rx,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: xx => {
            const Kx = Ex.current,
              vx = Hx.current,
              Bx = rx.current;
            if (!Kx || !vx || !Bx) return;
            xx.preventDefault(), xx.stopPropagation(), Bx.setPointerCapture(xx.pointerId);
            const ox = xx.clientY,
              fx = Kx.scrollTop,
              cx = (Kx.scrollHeight - Kx.clientHeight) / Math.max(1, vx.clientHeight - Bx.offsetHeight),
              Tx = xx => {
                Kx.scrollTop = fx + (xx.clientY - ox) * cx
              },
              px = () => {
                Bx.removeEventListener("pointermove", Tx), Bx.removeEventListener("pointerup", px), Bx.removeEventListener("pointercancel", px)
              };
            Bx.addEventListener("pointermove", Tx), Bx.addEventListener("pointerup", px), Bx.addEventListener("pointercancel", px)
          }
        })
      })
    }
    var vc = Hx(37539),
      Bc = Hx(37529),
      oc = Hx(37534);

    function fc(xx) {
      let {
        currencyAmounts: Ex,
        fx: Hx,
        onFxEnd: Kx
      } = xx;
      return (0, hx.jsx)("div", {
        className: "BedwarsShopWallet",
        children: Ex && cc(Object.keys(Ex)).map((xx => {
          const rx = Ex[xx];
          return rx.hidden ? null : (0, hx.jsx)(Tc, {
            currency: xx,
            info: rx,
            fx: Hx.filter((Ex => Ex.currency === xx)),
            onFxEnd: Kx
          }, xx)
        }))
      })
    }

    function cc(xx) {
      const Ex = xx => {
        const Ex = oc.c.indexOf(xx);
        return -1 === Ex ? oc.c.length : Ex
      };
      return [...xx].sort(((xx, Hx) => Ex(xx) - Ex(Hx)))
    }

    function Tc(xx) {
      var Ex;
      let {
        currency: Hx,
        info: rx,
        fx: vx,
        onFxEnd: ox
      } = xx;
      const fx = (0, Kx.useRef)(null),
        cx = (0, Kx.useRef)(null);
      (0, Bc.f)(Hx, cx);
      const Tx = (0, Bc.i)(Hx, rx.amount),
        px = null === (Ex = vx.findLast((xx => null === xx.amount))) || void 0 === Ex ? void 0 : Ex.id;
      return (0, Kx.useEffect)((() => {
        var xx;
        void 0 !== px && (null === (xx = fx.current) || void 0 === xx || xx.animate([{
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
      }), [px]), (0, hx.jsxs)(WE.b, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: fx,
        className: Bx()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === Tx
        }),
        title: Hx,
        children: [(0, hx.jsx)(Af, {
          currency: rx,
          className: "BedwarsShopChipIcon",
          iconRef: cx
        }), (0, hx.jsx)("b", {
          children: (0, vc.c)(Tx, 4)
        }), vx.map((xx => (0, hx.jsx)("i", {
          className: null === xx.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            ox(xx.id)
          },
          children: null !== xx.amount && `-${xx.amount}`
        }, xx.id)))]
      })
    }
    const pc = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDivShop", "EverythingMenuBody"];
    let hc = !1;

    function Pc() {
      return !hc
    }
    const Zc = ["upgrades", "luckyUpgrades"],
      jc = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function Yc(xx) {
      var Ex, Hx, rx;
      const {
        shopInfo: vx,
        selectedCategoryKey: ox,
        selectCategory: cx,
        canAfford: Tx,
        currencyAmounts: Px,
        awaitingPurchase: Zx,
        message: jx,
        renderCategoryRows: Yx,
        manageLobby: Sx
      } = xx, {
        t: dx
      } = (0, fx.J)(), {
        isTouchScreen: Gx
      } = (0, Dx.j)(["isTouchScreen"]), ux = !0 === (null === (Ex = (0, Jf.g)()) || void 0 === Ex ? void 0 : Ex.goldDot), ax = (0, Kx.useContext)(lf), Rx = (0, oK.o)(px.j) ? Uf.d : Uf.h, tx = (0, Uf.t)(vx, Rx), Ax = tx > Rx.maxRows, bx = (0, Kx.useRef)(null), Qx = (0, Kx.useRef)(0), [nx, wx] = (0, Kx.useState)(null), [Fx, Xx] = (0, Kx.useState)([]), [qx, gx] = (0, Kx.useState)([]), Vx = Kc(vx), Ix = Vx.draft, lx = (0, Uf.k)(vx), yx = (0, Kx.useRef)(null), Ux = lx.map((xx => {
        var Ex;
        let {
          categoryKey: Hx,
          tab: Kx
        } = xx;
        return dx(null === Kx ? null !== (Ex = vx[Hx].customTitle) && void 0 !== Ex ? Ex : Hx : `bedwarsShop:${Kx}`)
      })), kx = function(xx, Ex) {
        const [Hx, rx] = (0, Kx.useState)(""), [vx, Bx] = (0, Kx.useState)("measureIcons"), ox = (0, Kx.useRef)(0);
        return (0, Kx.useLayoutEffect)((() => {
          const Ex = xx.current,
            Hx = null === Ex || void 0 === Ex ? void 0 : Ex.querySelector(".BedwarsShopWallet");
          if (!Ex || !Hx) return;
          const Kx = new ResizeObserver((() => {
            rx(`${Ex.offsetWidth}:${Hx.offsetWidth}`)
          }));
          return Kx.observe(Ex), Kx.observe(Hx), () => {
            Kx.disconnect()
          }
        }), [xx]), (0, Kx.useLayoutEffect)((() => {
          Bx("measureIcons")
        }), [Hx, Ex]), (0, Kx.useLayoutEffect)((() => {
          const Ex = xx.current;
          Ex && 0 !== Ex.offsetWidth && ("measureIcons" === vx ? (ox.current = Ex.offsetHeight, Bx("measureNames")) : "measureNames" === vx && Bx(Ex.offsetHeight > ox.current || Ex.scrollWidth > Ex.clientWidth + 1 ? "icons" : "names"))
        }), [vx, Hx, xx]), "names" === vx || "measureNames" === vx
      }(yx, [...Ux, Sx && "manageLobby", Vx.editable && "editQuickBuy", Ix && "editing"].join()), Mx = null === (Hx = lx.find((xx => xx.categoryKey === ox))) || void 0 === Hx ? void 0 : Hx.tab, Jx = null === Mx, ex = vx[ox].items, mx = (0, Uf.l)(ex), Lx = xx => Tx(xx, (0, XB.c)(xx, null)), Ox = xx => xx.currency ? null === Px || void 0 === Px ? void 0 : Px[xx.currency] : void 0, Wx = (0, Kx.useRef)({
        props: xx,
        items: ex,
        selectedTab: Mx
      });
      Wx.current = {
        props: xx,
        items: ex,
        selectedTab: Mx
      }, (0, Kx.useEffect)((() => {
        var xx;
        null === (xx = bx.current) || void 0 === xx || xx.scrollTo({
          top: 0
        }), wx(null)
      }), [ox]), (0, yf.c)((xx => !Gx && jc.includes(xx.code) && !xx.ctrlKey && !xx.altKey && !xx.metaKey && !(0, If.isTypingInInput)()), (xx => {
        var Ex, Hx;
        (xx.stopPropagation(), xx.repeat) || (null === (Ex = bx.current) || void 0 === Ex || null === (Hx = Ex.querySelector(`.BedwarsTile[data-key-code="${xx.code}"]`)) || void 0 === Hx || Hx.click())
      }));
      const ix = xx => {
          Xx((Ex => [...Ex, xx]))
        },
        zx = {
          attempt: (xx, Ex, Hx) => {
            const {
              props: Kx,
              items: rx,
              selectedTab: vx
            } = Wx.current, Bx = rx[xx];
            if (!Bx) return !1;
            if (Hx && Kx.awaitingPurchase) return !0;
            const ox = (0, XB.c)(Bx, null),
              fx = (0, Uf.A)(Bx, Kx.canAfford(Bx, ox));
            if ("buy" !== fx) return Ex.animate([{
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
            }), "short" === fx && Bx.currency && ix({
              id: Qx.current++,
              currency: Bx.currency,
              amount: null
            }), !1;
            Kx.buy(xx, Bx), Ex.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), Bx.currency && ox > 0 && ix({
              id: Qx.current++,
              currency: Bx.currency,
              amount: ox
            });
            const cx = Ex.querySelector(".BedwarsTileArtBox");
            if (cx && vx && !Zc.includes(vx)) {
              const xx = cx.getBoundingClientRect(),
                Ex = {
                  id: Qx.current++,
                  item: Bx,
                  left: xx.left,
                  top: xx.top,
                  size: xx.width,
                  drop: window.innerHeight - xx.top
                };
              gx((xx => [...xx, Ex]))
            }
            return !0
          },
          showTip: (xx, Ex) => {
            if (null === xx || null === Ex) return void wx(null);
            const Hx = Ex.getBoundingClientRect();
            wx({
              itemKey: xx,
              left: Hx.left + Hx.width / 2,
              top: Hx.top,
              bottom: Hx.bottom
            })
          }
        },
        Nx = (xx, Ex, Hx) => {
          var Kx;
          const rx = ex[Ex];
          return (0, hx.jsx)(Wf, {
            itemKey: Ex,
            keyCode: null !== (Kx = jc[Hx]) && void 0 !== Kx ? Kx : null,
            touch: Gx,
            item: rx,
            state: (0, Uf.A)(rx, Lx(rx)),
            currency: Ox(rx),
            waiting: Zx,
            actions: zx
          }, xx)
        },
        Cx = Vx.editable,
        sx = Cx && {
          editing: null !== Ix,
          disabled: Vx.saving,
          toggle: () => {
            null === Ix ? Vx.start() : Vx.finish(), cx(Cx.categoryKey)
          }
        },
        xE = nx ? ex[nx.itemKey] : void 0;
      ! function(xx, Ex) {
        const Hx = (0, Kx.useRef)(xx);
        Hx.current = xx, (0, Kx.useEffect)((() => {
          const xx = () => {
            hc = Hx.current, Ex(null)
          };
          return window.addEventListener("pointerdown", xx, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", xx, {
              capture: !0
            }), hc = !1
          }
        }), [Ex])
      }(void 0 !== xE, wx);
      const EE = {
        "--bwRows": Math.min(Rx.maxRows, tx),
        "--bwCols": Rx.columns,
        "--bwRepeat": "250ms"
      };
      return (0, hx.jsxs)("div", {
        className: Bx()("BedwarsShopHost", {
          BedwarsShopTouch: Gx,
          BedwarsShopScrolls: Ax
        }),
        style: EE,
        children: [(0, hx.jsxs)(WE.b, {
          level: 3,
          surface: "panel",
          className: Bx()("BedwarsShop", {
            BedwarsShopEditing: Ix
          }),
          children: [(0, hx.jsx)("div", {
            ref: ax,
            className: "BedwarsShopClose"
          }), (0, hx.jsxs)("header", {
            ref: yx,
            className: "BedwarsShopHead",
            children: [(0, hx.jsx)(Hc, {
              tabs: lx,
              labels: Ux,
              named: kx,
              selectedCategoryKey: ox,
              selectCategory: cx,
              quickBuyDot: ux,
              disabled: xx => {
                let {
                  categoryKey: Ex,
                  tab: Hx
                } = xx;
                return null !== Ix && ! function(xx, Ex) {
                  return "quickBuy" === xx || Object.values(Ex).some((xx => {
                    var Ex;
                    return void 0 !== (null === (Ex = xx.bedwars) || void 0 === Ex ? void 0 : Ex.pin)
                  }))
                }(Hx, vx[Ex].items)
              },
              editKey: sx,
              manageLobby: Sx
            }), Ix && Cx && sx && (0, hx.jsx)(ef, {
              count: Ix.length,
              max: Cx.maxPins,
              canReset: !Mf(Ix, Cx.defaults),
              onReset: () => {
                Vx.setDraft([...Cx.defaults])
              },
              onDone: sx.toggle
            }), !Ix && (0, hx.jsx)(fc, {
              currencyAmounts: Px,
              fx: Fx,
              onFxEnd: xx => {
                Xx((Ex => Ex.filter((Ex => Ex.id !== xx))))
              }
            })]
          }), (0, hx.jsxs)(WE.b, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            children: [(0, hx.jsx)("div", {
              ref: bx,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                wx(null)
              },
              children: (0, hx.jsxs)("div", {
                className: "BedwarsShopWellInner",
                children: [Jx && (0, hx.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: Yx()
                }), mx.length > 0 && (0, hx.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": mx.length
                  },
                  children: mx.map(((xx, Ex) => {
                    let {
                      stat: Hx,
                      itemKey: Kx
                    } = xx;
                    return Nx(Hx, Kx, Ex)
                  }))
                }), Ix && Cx && !Jx && (0, hx.jsx)(Cf, {
                  shopInfo: vx,
                  categoryKey: ox,
                  editable: Cx,
                  draft: Ix,
                  setDraft: Vx.setDraft,
                  touch: Gx,
                  tileStateOf: xx => (0, Uf.A)(xx, Lx(xx)),
                  currencyOf: Ox,
                  keyCodes: jc
                }, ox), !Ix && !Jx && (0, hx.jsx)("div", {
                  className: "BedwarsShopGrid",
                  children: (0, Uf.w)(ex).map(((xx, Ex) => Nx(xx, xx, mx.length + Ex)))
                })]
              })
            }), (0, hx.jsx)(rc, {
              scrollerRef: bx
            })]
          }), jx]
        }), nx && xE && (0, hx.jsxs)(WE.b, {
          level: 3,
          surface: "page",
          className: Bx()("BedwarsShopTip", {
            BedwarsShopTipBelow: nx.top < 120
          }),
          style: {
            "--bwTipX": `${nx.left}px`,
            top: nx.top < 120 ? nx.bottom : nx.top
          },
          children: [(0, hx.jsx)("b", {
            children: (0, hx.jsx)(UB.c, {
              text: null !== (rx = xE.customTitle) && void 0 !== rx ? rx : nx.itemKey
            })
          }), (0, hx.jsx)(UB.c, {
            text: xE.description
          })]
        }), qx.map((xx => (0, hx.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: xx.left,
            top: xx.top,
            width: xx.size,
            height: xx.size,
            "--bwDrop": `${xx.drop}px`
          },
          onAnimationEnd: () => {
            gx((Ex => Ex.filter((Ex => Ex.id !== xx.id))))
          },
          children: xx.item.image && (0, hx.jsx)(lB, {
            item: xx.item
          })
        }, xx.id)))]
      })
    }

    function Sc(xx) {
      let {
        currency: Ex,
        info: Hx,
        smaller: rx,
        show: vx
      } = xx;
      const ox = (0, Kx.useRef)(null);
      (0, Bc.f)(Ex, ox, vx);
      const fx = (0, Bc.i)(Ex, Hx.amount);
      return (0, hx.jsxs)("div", {
        className: Bx()("ShopCurrencyDiv", {
          SmallText: rx
        }),
        children: [(0, hx.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, hx.jsx)("div", {
            ref: ox,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: Hx.iconColour
            },
            children: (0, hx.jsx)(tf, {
              iconName: Hx.icon
            })
          }), "\xa0", (0, vc.c)(fx, 6)]
        }), void 0 !== Hx.subtext && Hx.subtext.length > 0 && (0, hx.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, hx.jsx)(UB.c, {
            text: Hx.subtext
          })
        })]
      })
    }
    class dc {
      constructor(xx) {
        this.info = xx
      }
      static fromShopInfo(xx) {
        const Ex = {};
        for (const Hx in xx) {
          const Kx = !0 === xx[Hx].redDot && !0 !== xx[Hx].forceRemoveRedDot;
          Ex[Hx] = {
            redDot: Kx,
            items: {}
          };
          for (const rx in xx[Hx].items) {
            const Kx = xx[Hx].items[rx],
              vx = !0 === Kx.redDot && !0 !== Kx.forceRemoveRedDot;
            Ex[Hx].items[rx] = {
              redDot: vx
            }
          }
        }
        return new dc(Ex)
      }
      anyCategoryHasRedDots() {
        for (const xx in this.info)
          if (this.categoryHasRedDot(xx)) return !0;
        return !1
      }
      doesCategoryExist(xx) {
        return !(0, KK.F)(this.info[xx])
      }
      categoryHasRedDot(xx) {
        return !0 === this.info[xx].redDot
      }
      updateCategoryRedDot(xx, Ex) {
        this.info[xx].redDot = Ex
      }
      doesItemExist(xx, Ex) {
        return this.doesCategoryExist(xx) && !(0, KK.F)(this.info[xx].items[Ex])
      }
      itemHasRedDot(xx, Ex) {
        return !0 === this.info[xx].items[Ex].redDot
      }
      updateItemRedDot(xx, Ex, Hx) {
        this.info[xx].items[Ex].redDot = Hx
      }
      shallowCopy() {
        return new dc(this.info)
      }
    }

    function Gc(xx, Ex) {
      return `${xx}\x1f${Ex}`
    }

    function uc(xx, Ex, Hx) {
      const Kx = dc.fromShopInfo(xx);
      for (const ox in xx) {
        var rx;
        if (Hx.doesCategoryExist(ox)) {
          (null === (rx = Ex[ox]) || void 0 === rx ? void 0 : rx.redDot) === xx[ox].redDot && Kx.updateCategoryRedDot(ox, Hx.categoryHasRedDot(ox));
          for (const rx in xx[ox].items) {
            var vx, Bx;
            Hx.doesItemExist(ox, rx) && ((null === (vx = Ex[ox]) || void 0 === vx || null === (Bx = vx.items[rx]) || void 0 === Bx ? void 0 : Bx.redDot) === xx[ox].items[rx].redDot && Kx.updateItemRedDot(ox, rx, Hx.itemHasRedDot(ox, rx)))
          }
        }
      }
      return Kx
    }

    function ac(xx, Ex, Hx, Kx, rx) {
      if (null !== Ex && !Kx) return Ex;
      if (null === Hx || !xx[Hx] || rx && !Kx) {
        const Ex = (0, Uf.o)(xx);
        return Ex.length > 0 ? Ex[0] : null
      }
      return Hx
    }

    function Rc(xx, Ex, Hx) {
      if ((0, KK.F)(xx) || 0 === Object.keys(xx).length) return {
        shopInfo: {},
        redDotInfo: dc.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: Kx,
        autoSelectCategory: rx
      } = function(xx) {
        const Ex = gx.siteUsedData[gx.siteUsed].adConfig.showRewardedAds,
          Hx = {};
        let Kx = null;
        for (const rx in xx) {
          const vx = xx[rx],
            Bx = {};
          let ox = !1;
          for (const xx in vx.items) {
            const Hx = vx.items[xx];
            (0, XB.m)(Hx, Ex) && (Bx[xx] = Hx, ox = !0)
          }
          ox && (Hx[rx] = {
            ...vx,
            items: Bx
          }, !0 === vx.autoSelectCategory && (Kx = rx))
        }
        return {
          shopInfo: Hx,
          autoSelectCategory: Kx
        }
      }(xx);
      return {
        shopInfo: Kx,
        redDotInfo: uc(Kx, Ex.shopInfo, Ex.redDotInfo),
        selectedCategoryKey: ac(Kx, rx, Ex.selectedCategoryKey, Hx, (0, Uf.q)(Kx) && !(0, Uf.q)(Ex.shopInfo))
      }
    }

    function tc(xx, Ex, Hx, Kx, rx) {
      const vx = {},
        Bx = (xx, Ex, Bx, ox) => {
          var fx, cx;
          const Tx = Gc(xx, Ex),
            px = null !== (fx = Hx[Tx]) && void 0 !== fx ? fx : Hx[Ex];
          if (null !== (cx = ox.userInput) && void 0 !== cx && cx.type) switch (ox.userInput.type) {
            case "dropdown": {
              var hx;
              const xx = !px || !ox.userInput.dropdownOptions.some((xx => (0, XB.f)(xx) === px)),
                Ex = ox.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === Bx || void 0 === Bx || null === (hx = Bx.userInput) || void 0 === hx ? void 0 : hx.type) || JSON.stringify(Bx.userInput.dropdownOptions) !== JSON.stringify(ox.userInput.dropdownOptions)),
                Hx = ox.userInput,
                Kx = !(0, KK.F)(Hx.initialValue) && Hx.dropdownOptions.some((xx => (0, XB.f)(xx) === Hx.initialValue));
              var Px;
              if (xx || Ex)
                if (Kx) vx[Tx] = null !== (Px = ox.userInput.initialValue) && void 0 !== Px ? Px : null;
                else ox.userInput.dropdownOptions.length > 0 ? vx[Tx] = (0, XB.f)(ox.userInput.dropdownOptions[0]) : vx[Tx] = null;
              else vx[Tx] = px;
              return
            }
            case "text":
            case "number":
              var Zx, jx, Yx;
              if ((null === Bx || void 0 === Bx ? void 0 : Bx.userInput) !== ox.userInput) vx[Tx] = null !== (Zx = null !== (jx = ox.userInput.initialValue) && void 0 !== jx ? jx : px) && void 0 !== Zx ? Zx : "";
              else vx[Tx] = null !== (Yx = null !== px && void 0 !== px ? px : ox.userInput.initialValue) && void 0 !== Yx ? Yx : "";
              return;
            case "color":
              var Sx, dx, Gx;
              if ((null === Bx || void 0 === Bx ? void 0 : Bx.userInput) !== ox.userInput) vx[Tx] = null !== (Sx = null !== (dx = ox.userInput.initialValue) && void 0 !== dx ? dx : px) && void 0 !== Sx ? Sx : "#000000";
              else vx[Tx] = null !== (Gx = null !== px && void 0 !== px ? px : ox.userInput.initialValue) && void 0 !== Gx ? Gx : "#000000";
              return;
            case "player": {
              const xx = (0, XB.j)(Kx, rx, ox.userInput);
              return void(px && xx.includes(px) ? vx[Tx] = px : vx[Tx] = xx.length > 0 ? xx[0] : null)
            }
          }
        };
      for (const fx in xx)
        for (const Hx in xx[fx].items) {
          var ox;
          const Kx = xx[fx].items[Hx];
          Bx(fx, Hx, null === (ox = Ex[fx]) || void 0 === ox ? void 0 : ox.items[Hx], Kx)
        }
      return vx
    }
    const Ac = (0, Kx.memo)((function(xx) {
      let {
        show: Ex
      } = xx;
      const Hx = (0, RH.l)("players", wc),
        rx = (0, RH.l)("players", Dc),
        vx = (0, mB.d)(),
        [ox, fx] = (0, Kx.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: dc.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        px = (0, Kx.useRef)(""),
        Px = (0, Kx.useRef)(null),
        jx = (0, Kx.useRef)(0),
        Yx = (0, Kx.useRef)(void 0),
        Sx = (0, Kx.useRef)(null),
        dx = (0, Kx.useRef)(ox),
        Gx = (0, Kx.useRef)(null),
        ax = (0, Kx.useRef)(!1),
        Rx = ox.redDotInfo.anyCategoryHasRedDots(),
        [Ax, bx] = (0, Kx.useState)(null),
        Qx = (0, Kx.useRef)(!1);
      let nx = !1,
        wx = 0,
        Fx = 0;
      if (ox.currencyAmounts) {
        for (const xx in ox.currencyAmounts) {
          var Xx;
          const Ex = ox.currencyAmounts[xx];
          Ex.hidden || (wx++, (null === (Xx = Ex.subtext) || void 0 === Xx ? void 0 : Xx.length) > 0 && Fx++)
        }
        nx = wx + Fx > 4
      }(0, Kx.useEffect)((() => {
        rK.l.ap("showShopIconRedDot", Rx, !0)
      }), [Rx]), (0, Kx.useEffect)((() => {
        tx.gameBridge.send("setShopOpen", Ex), Ex || (clearTimeout(Yx.current), fx((xx => xx.awaitingPurchase ? {
          ...xx,
          awaitingPurchase: !1
        } : xx)))
      }), [Ex]), (0, Kx.useEffect)((() => () => {
        tx.gameBridge.send("setShopOpen", !1), clearTimeout(Yx.current)
      }), []), (0, Kx.useEffect)((() => {
        var xx;
        dx.current = ox, (0, Jf.c)((null !== (xx = Gx.current) && void 0 !== xx ? xx : ox).shopInfo, ox.currencyAmounts)
      }), [ox]), (0, Kx.useEffect)((() => {
        if (null === Ax) return;
        return (0, JB.b)("pointerdown", (xx => {
          const Ex = xx.target;
          null !== Ex && void 0 !== Ex && Ex.closest(".ShopItem") || bx(null)
        }))
      }), [Ax]);
      const qx = xx => {
          fx((Ex => ({
            ...Ex,
            ...xx
          })))
        },
        gx = xx => {
          var Ex;
          clearTimeout(null === (Ex = ox.onBoughtInfo) || void 0 === Ex ? void 0 : Ex.timeout);
          const Hx = setTimeout((() => {
            qx({
              onBoughtInfo: null
            })
          }), OB.c);
          px.current = xx, qx({
            onBoughtInfo: {
              text: xx,
              timeout: Hx,
              categoryKey: Px.current
            }
          })
        },
        Vx = xx => {
          const Ex = Rc(xx, ox, !0);
          return (0 === Object.keys(Ex.shopInfo).length || ax.current && !(0, Uf.q)(Ex.shopInfo)) && Dx.d.set({
            openEverythingMenuName: null
          }), {
            ...Ex,
            userInputsPerItem: tc(Ex.shopInfo, ox.shopInfo, ox.userInputsPerItem, Hx, rx)
          }
        },
        Ix = () => {
          var xx;
          return null !== (xx = Gx.current) && void 0 !== xx ? xx : ox
        },
        lx = xx => {
          const Ex = Ix(),
            Hx = Rc(xx, Ex, !1);
          Gx.current = Hx, (0, Jf.c)(Hx.shopInfo, dx.current.currencyAmounts);
          const Kx = Hx.redDotInfo.anyCategoryHasRedDots();
          Kx !== Ex.redDotInfo.anyCategoryHasRedDots() && rK.l.ap("showShopIconRedDot", Kx, !0)
        },
        yx = () => {
          const xx = Gx.current;
          null !== xx && (Gx.current = null, fx((Ex => {
            const Kx = tc(xx.shopInfo, Ex.shopInfo, Ex.userInputsPerItem, Hx, rx);
            return {
              ...Ex,
              ...xx,
              userInputsPerItem: Kx
            }
          })))
        },
        Ux = (xx, Ex, Hx) => {
          const Kx = ox.selectedCategoryKey,
            rx = Gc(Kx, xx),
            vx = null !== Hx && void 0 !== Hx ? Hx : ox.userInputsPerItem[rx],
            Bx = {
              categoryKey: Kx,
              itemKey: xx,
              userInput: vx
            };
          if (Px.current = Kx, Ex.isRewardedAd) {
            if (Date.now() - jx.current < 5e3) return;
            (0, KH.eb)((() => {
              var Hx, Kx, vx;
              console.log("bought rewarded ad");
              const ox = Gx.current,
                fx = (null !== ox && void 0 !== ox ? ox : dx.current).shopInfo,
                cx = Bx.categoryKey ? null === (Hx = fx[Bx.categoryKey]) || void 0 === Hx ? void 0 : Hx.items[xx] : null;
              if (!cx || !cx.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (Kx = Ex.userInput) || void 0 === Kx ? void 0 : Kx.type) === (null === cx || void 0 === cx || null === (vx = cx.userInput) || void 0 === vx ? void 0 : vx.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: Tx,
                userInputsPerItem: px
              } = dx.current, hx = Jx.current;
              Bx.userInput = (null === ox ? px : tc(ox.shopInfo, Tx, px, hx.playerIds, hx.localPlayerId))[rx], tx.gameBridge.send("buyShopItem", Bx), Ex.onBoughtMessage && gx(Ex.onBoughtMessage)
            })), jx.current = Date.now()
          } else {
            tx.gameBridge.send("buyShopItem", Bx), qx({
              awaitingPurchase: !0
            }), clearTimeout(Yx.current), Yx.current = setTimeout((() => {
              Sx.current = null, qx({
                awaitingPurchase: !1
              })
            }), 1e3);
            const xx = (0, XB.c)(Ex, vx);
            if (Sx.current = null, !isNaN(xx) && (0, OB.i)(ox.currencyAmounts, Ex.currency)) {
              0 !== xx && (Sx.current = {
                currency: Ex.currency,
                amountBefore: ox.currencyAmounts[Ex.currency].amount
              });
              const Hx = {
                ...ox.currencyAmounts
              };
              Hx[Ex.currency].amount -= xx, qx({
                currencyAmounts: Hx
              })
            }
            Ex.onBoughtMessage && gx(Ex.onBoughtMessage)
          }
        },
        kx = (xx, Ex) => {
          if (null === Ex || !xx.shopInfo[Ex]) return xx;
          let Hx = xx.redDotInfo;
          return Hx.categoryHasRedDot(Ex) && (Hx.updateCategoryRedDot(Ex, !1), Hx = Hx.shallowCopy()), {
            ...xx,
            selectedCategoryKey: Ex,
            redDotInfo: Hx
          }
        },
        Mx = xx => {
          yx(), fx((Ex => kx(Ex, xx)))
        };
      (0, XH.g)(eB.m, (() => {
        yx(), fx((xx => {
          const Ex = (0, eB.q)((0, Uf.o)(xx.shopInfo), xx.selectedCategoryKey, (Ex => (0, eB.i)(xx.shopInfo[Ex].items)));
          return Ex === xx.selectedCategoryKey ? xx : kx(xx, Ex)
        }))
      })), (0, XH.g)("showShopFromServer", (xx => {
        let {
          toggle: Hx,
          Ix: Kx
        } = xx;
        const rx = 0 !== Object.keys(Ix().shopInfo).length;
        Kx && Mx(Kx), !rx || Hx && Ex ? Dx.d.set({
          openEverythingMenuName: null
        }) : Dx.d.set({
          openEverythingMenuName: rH.l.SHOP
        })
      })), (0, XH.g)(OB.j, (xx => {
        Mx(xx), Dx.d.set({
          openEverythingMenuName: rH.l.SHOP
        })
      })), (0, XH.g)("closeShopOnDamaged", (() => {
        Ex && Dx.d.set({
          openEverythingMenuName: null
        })
      })), (0, XH.g)("overShopInfo", (xx => {
        gx(xx)
      })), (0, ux.i)("currencyAmounts", (xx => {
        var Ex;
        const Hx = Sx.current;
        Hx && (null === xx || void 0 === xx || null === (Ex = xx[Hx.currency]) || void 0 === Ex ? void 0 : Ex.amount) === Hx.amountBefore ? qx({
          currencyAmounts: xx
        }) : (Sx.current = null, qx({
          currencyAmounts: xx,
          awaitingPurchase: !1
        }))
      })), (0, ux.i)("shopInfo", (xx => {
        Ex ? qx({
          ...Vx(xx),
          awaitingPurchase: !1
        }) : lx(xx)
      })), (0, Kx.useLayoutEffect)((() => {
        Ex && (ax.current = (0, Uf.q)(Ix().shopInfo), yx())
      }), [Ex]);
      const Jx = (0, Kx.useRef)({
        playerIds: Hx,
        localPlayerId: rx
      });
      (0, Kx.useEffect)((() => {
        Jx.current.playerIds === Hx && Jx.current.localPlayerId === rx || (Jx.current = {
          playerIds: Hx,
          localPlayerId: rx
        }, Ex ? fx((xx => {
          const Ex = Vx(xx.shopInfo);
          return {
            ...xx,
            ...Ex
          }
        })) : lx(Ix().shopInfo))
      }), [Hx, rx]);
      const ex = ox.selectedCategoryKey,
        mx = (0, No.f)(),
        Lx = (xx, Ex) => (0, OB.f)(ox.currencyAmounts, xx, Ex),
        Wx = (xx, Ex) => {
          var Hx, Kx, rx;
          const vx = Gc(ex, xx),
            fx = ox.shopInfo[ex].items[xx],
            px = mx ? fx : function(xx) {
              var Ex, Hx, Kx, rx, vx;
              const Bx = xx.ifHyperRankUnsold;
              if (!Bx) return xx;
              return {
                ...xx,
                canBuy: null !== (Ex = Bx.canBuy) && void 0 !== Ex ? Ex : xx.canBuy,
                buyButtonText: null !== (Hx = Bx.buyButtonText) && void 0 !== Hx ? Hx : xx.buyButtonText,
                customTitle: null !== (Kx = Bx.customTitle) && void 0 !== Kx ? Kx : xx.customTitle,
                description: null !== (rx = Bx.description) && void 0 !== rx ? rx : xx.description,
                hidden: null !== (vx = Bx.hidden) && void 0 !== vx ? vx : xx.hidden
              }
            }(fx);
          if (px.hidden) return null;
          const Px = ox.userInputsPerItem[vx],
            Zx = (0, XB.c)(px, Px),
            jx = Lx(px, Zx),
            Yx = px.enchant,
            Sx = Yx ? (0, Ox.sb)(null !== (Hx = px.customTitle) && void 0 !== Hx ? Hx : xx, {
              colour: Ox.mb[Yx.tier]
            }) : null !== (Kx = px.customTitle) && void 0 !== Kx ? Kx : xx,
            dx = Ex => {
              const Hx = null !== Ex && void 0 !== Ex ? Ex : Px,
                Kx = void 0 !== Ex ? (0, XB.c)(px, Ex) : Zx;
              Lx(px, Kx) && null !== Hx && Ux(xx, px, Ex);
              let rx = ox.redDotInfo;
              rx.itemHasRedDot(ex, xx) && (rx.updateItemRedDot(ex, xx, !1), rx = rx.shallowCopy()), qx({
                redDotInfo: rx
              })
            };
          return px.hyperRankOffer && !px.userInput ? (0, hx.jsx)(kB.c, {
            title: Sx,
            buttonText: px.buyButtonText,
            onClick: () => {
              dx()
            }
          }, vx) : (0, hx.jsxs)(WE.b, {
            level: 3,
            size: "medium",
            interactive: !px.userInput && jx,
            className: Bx()("ShopItem", {
              ShopItemNoInput: !px.userInput,
              ShopItemNoInputCanBuy: !px.userInput && jx,
              ShopItemNoInputSelected: px.isSelected,
              ShopItemEnchant: !!Yx
            }),
            "data-pad-focusable": !px.userInput || void 0,
            "data-pad-unavailable": !px.userInput && !jx || void 0,
            "data-pad-repeat": null !== (rx = (0, eB.b)(px)) && void 0 !== rx ? rx : void 0,
            "data-pad-repeat-wait": ox.awaitingPurchase || void 0,
            onClick: () => {
              if (Yx && Qx.current) {
                if (Ax !== vx) return void bx(vx);
                bx(null)
              }
              px.userInput || dx()
            },
            onPointerDown: xx => {
              Yx && (Qx.current = (0, gB.w)(xx))
            },
            onPointerEnter: xx => {
              Yx && !(0, gB.w)(xx) && bx(vx)
            },
            onPointerLeave: xx => {
              Yx && !(0, gB.w)(xx) && bx((xx => xx === vx ? null : xx))
            },
            style: {
              zIndex: Object.keys(ox.shopInfo[ex].items).length - Ex
            },
            children: [ox.redDotInfo.itemHasRedDot(ex, xx) && (0, hx.jsx)(cx.b, {
              top: "-6px",
              right: "-6px"
            }), px.badge && (0, hx.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, hx.jsx)("div", {
                className: Bx()("ShopBadgeMain", px.badge.type),
                children: (0, hx.jsx)(UB.c, {
                  text: px.badge.text
                })
              })
            }), (0, hx.jsx)("div", {
              className: "ShopItemLeft",
              children: px.image && (0, hx.jsx)(lB, {
                item: px,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, hx.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, hx.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, hx.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, hx.jsx)(UB.c, {
                    text: Sx
                  })
                }), (0, hx.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, hx.jsx)(UB.c, {
                    text: px.description
                  })
                })]
              }), px.userInput && (0, hx.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: xx => {
                  xx.stopPropagation()
                },
                children: [(0, hx.jsx)(Qc, {
                  item: px,
                  currInput: Px,
                  updateInput: Ex => {
                    ((xx, Ex, Hx) => {
                      const Kx = Gc(xx, Ex),
                        rx = {
                          ...ox.userInputsPerItem
                        };
                      rx[Kx] = Hx, qx({
                        userInputsPerItem: rx
                      })
                    })(ex, xx, Ex)
                  },
                  onSubmit: xx => {
                    dx(xx)
                  }
                }), ("dropdown" !== px.userInput.type || !px.userInput.autoSubmit) && (0, hx.jsx)(Tx.f, {
                  className: "ItemCostButton",
                  disabled: !jx && null !== Px,
                  onClick: () => {
                    dx()
                  },
                  children: (0, hx.jsx)(bc, {
                    item: px,
                    cost: Zx,
                    currencyAmounts: ox.currencyAmounts
                  })
                })]
              })]
            }), !px.userInput && (0, hx.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, hx.jsx)(bc, {
                item: px,
                cost: Zx,
                currencyAmounts: ox.currencyAmounts
              })
            }), Yx && Ax === vx && (0, hx.jsxs)(WE.b, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, hx.jsx)(UB.c, {
                text: Sx
              }), (0, hx.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, hx.jsx)(UB.c, {
                  text: (0, qB.d)("", Yx.enchantments, Yx.enchantmentData)
                })
              })]
            })]
          }, vx)
        },
        ix = function(xx) {
          for (const Ex in xx)
            if (xx[Ex].smp) return !0;
          return !1
        }(ox.shopInfo),
        zx = To(ox.shopInfo, ex),
        Nx = function(xx, Ex) {
          var Hx;
          return !!Ex && !(null === (Hx = xx[Ex]) || void 0 === Hx || !Hx.loadout)
        }(ox.shopInfo, ex),
        Cx = () => {
          (0, LB.f)({
            page: (0, LB.d)(),
            source: "shop"
          })
        },
        sx = (0, Uf.q)(ox.shopInfo),
        xE = sx && Ex,
        EE = () => {
          var xx, Hx;
          return (0, hx.jsxs)(hx.Fragment, {
            children: [(null === (xx = ox.shopInfo[ex]) || void 0 === xx ? void 0 : xx.description) && (0, hx.jsx)(WE.b, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, hx.jsx)(UB.c, {
                text: ox.shopInfo[ex].description
              })
            }), Ex && (0, hx.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, OB.n)(null === (Hx = ox.shopInfo[ex]) || void 0 === Hx ? void 0 : Hx.items).map(((xx, Ex) => Wx(xx, Ex)))
            })]
          })
        },
        HE = (0, hx.jsx)("div", {
          className: Bx()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== ox.onBoughtInfo
          }),
          children: (0, hx.jsx)(UB.c, {
            text: px.current
          })
        });
      return (0, hx.jsxs)(DB.e, {
        className: Bx()("Menu ShopBody", {
          ShopBodyBedwars: xE
        }),
        show: Ex,
        children: [xE && ox.shopInfo[ex] && (0, hx.jsx)(Yc, {
          shopInfo: ox.shopInfo,
          selectedCategoryKey: ex,
          selectCategory: Mx,
          buy: Ux,
          canAfford: Lx,
          currencyAmounts: ox.currencyAmounts,
          awaitingPurchase: ox.awaitingPurchase,
          message: HE,
          renderCategoryRows: EE,
          manageLobby: vx ? Cx : null
        }), 0 !== Object.keys(ox.shopInfo).length && !sx && (0, hx.jsxs)(hx.Fragment, {
          children: [(0, hx.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, hx.jsx)(Zx, {
              items: jf(ox.shopInfo).map((xx => {
                var Ex;
                return xx === hf ? {
                  id: xx,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: xx,
                  title: null !== (Ex = ox.shopInfo[xx].customTitle) && void 0 !== Ex ? Ex : xx,
                  redDot: ox.redDotInfo.categoryHasRedDot(xx)
                }
              })),
              link: vx ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: Cx
              } : void 0,
              selectedItemId: Nx ? hf : ex,
              onClick: xx => {
                xx !== hf ? Mx(xx) : Nx || Mx(Pf(ox.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, eB.f)(ex)
            }), (0, hx.jsx)("div", {
              className: "MenuSideBarFooter",
              children: ox.currencyAmounts && Object.keys(ox.currencyAmounts).map((xx => {
                const Hx = ox.currencyAmounts[xx];
                return Hx.hidden ? null : (0, hx.jsx)(Sc, {
                  currency: xx,
                  info: Hx,
                  smaller: nx,
                  show: Ex
                }, xx)
              }))
            })]
          }), (0, hx.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [ix && (0, hx.jsx)(ff, {
              show: Ex,
              shopInfo: ox.shopInfo,
              selectedCategoryKey: ex,
              buy: (xx, Ex, Hx) => {
                Ux(xx, Ex, Hx)
              },
              canAfford: Lx,
              message: ox.onBoughtInfo
            }), Nx && Ex && (0, hx.jsxs)(hx.Fragment, {
              children: [HE, (0, hx.jsx)(Df, {
                shopInfo: ox.shopInfo,
                selectedCategoryKey: ex,
                selectCategory: Mx,
                buy: Ux,
                canAfford: Lx,
                currencyAmounts: ox.currencyAmounts
              })]
            }), null === zx && !Nx && (0, hx.jsxs)(hx.Fragment, {
              children: [HE, (0, hx.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, hx.jsx)("div", {
                  className: "ShopItemsInner",
                  children: EE()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function bc(xx) {
      let {
        item: Ex,
        cost: Hx,
        currencyAmounts: Kx
      } = xx;
      const rx = !isNaN(Hx) && 0 !== Hx && (0, OB.i)(Kx, Ex.currency);
      let vx = null;
      return Ex.buyButtonText ? vx = Ex.buyButtonText : rx ? (vx = Hx, Ex.sell && (vx = -1 * Hx), vx = vx.toString()) : 0 === Hx ? vx = "Free" : Ex.isRewardedAd && (vx = "Watch ad"), (0, KK.F)(vx) || " " === vx ? null : (0, hx.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [rx && (0, hx.jsx)("div", {
          style: {
            color: Kx[Ex.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, hx.jsx)(tf, {
            iconName: Kx[Ex.currency].icon
          })
        }), (0, hx.jsx)("div", {
          className: "BuyItemCost",
          children: (0, hx.jsx)(UB.c, {
            text: vx
          })
        })]
      })
    }

    function Qc(xx) {
      let {
        item: Ex,
        currInput: Hx,
        updateInput: rx,
        onSubmit: vx
      } = xx;
      const {
        t: Bx
      } = (0, fx.J)(), ox = (0, Kx.useRef)(null);
      if ((0, Kx.useEffect)((() => {
          const xx = ox.current;
          xx && xx.value !== Hx && document.activeElement !== xx && (xx.value = null !== Hx && void 0 !== Hx ? Hx : "")
        }), [Hx]), !Ex.userInput) return null;
      let cx = Ex.userInput;
      if (Rx.featureFlags.sanitizeShopInput && "text" === Ex.userInput.type && (cx = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === cx.type || "number" === cx.type) {
        var Tx, px;
        console.assert(void 0 !== Hx, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Ex)}`);
        const xx = "text" === cx.type && cx.wordCharsOnly;
        return (0, hx.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, hx.jsx)(Qx.b, {
            className: "ShopItemUserInputText",
            placeholderText: Bx(cx.placeholderText),
            defaultValue: Hx,
            domRef: ox,
            onValueChange: (Ex, Hx) => {
              !0 === xx && (Ex = (0, cv.ab)(Ex)), ox.current.value = Ex, rx(Ex)
            },
            onEnter: vx,
            type: cx.type
          }, (null !== (Tx = cx.initialValue) && void 0 !== Tx ? Tx : "") + (null !== (px = cx.placeholderText) && void 0 !== px ? px : ""))
        })
      }
      if ("dropdown" === cx.type) {
        console.assert(void 0 !== Hx, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Ex)}`);
        const xx = cx.autoSubmit;
        return (0, hx.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, hx.jsx)(uH.d, {
            revealOnOpen: !0,
            options: cx.dropdownOptions.map((xx => (0, XB.f)(xx))),
            value: Hx,
            onChange: Ex => {
              let {
                value: Hx
              } = Ex;
              rx(Hx), xx && vx(Hx)
            }
          })
        })
      }
      return "player" === cx.type ? (0, hx.jsx)(nc, {
        userInput: cx,
        currInput: Hx,
        updateInput: rx
      }) : "color" === cx.type ? (0, hx.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, hx.jsx)("input", {
          type: "color",
          value: Hx,
          onChange: xx => {
            rx(xx.target.value)
          }
        })
      }) : null
    }

    function nc(xx) {
      let {
        userInput: Ex,
        currInput: Hx,
        updateInput: Kx
      } = xx;
      const rx = (0, RH.m)("players"),
        vx = (0, RH.m)("hiddenPlayerNames"),
        Bx = (0, XB.j)(rx.ids, rx.localId, Ex);
      return (0, hx.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, hx.jsx)(uH.d, {
          revealOnOpen: !0,
          options: Bx.map((xx => {
            const {
              name: Ex
            } = rx.byId[xx];
            return {
              value: xx,
              label: null === Ex ? "" : (0, MB.f)(Ex, vx)
            }
          })),
          value: Hx,
          onChange: xx => {
            let {
              value: Ex
            } = xx;
            Kx(Ex)
          }
        })
      })
    }

    function wc(xx) {
      let {
        ids: Ex
      } = xx;
      return Ex
    }

    function Dc(xx) {
      let {
        localId: Ex
      } = xx;
      return Ex
    }
    var Fc = Hx(1987);
    const Xc = (0, Hx(1729).h)((xx => xx.PadLobbyShortcuts)),
      qc = (0, Kx.lazy)((() => Promise.resolve().then((() => Hx(6641))).then((xx => xx.inGameUiLoaded().then((() => ({
        default: xx.Lobbyleaderboard
      }))))))),
      gc = (0, Kx.lazy)((() => Promise.all([Hx.e(297), Hx.e(322)]).then((() => Hx(42628))).then((xx => ({
        default: xx.LobbyManageView
      })))));

    function Vc(xx) {
      let {
        show: Ex
      } = xx;
      return Ex ? (0, hx.jsx)(Ic, {}) : null
    }

    function Ic() {
      const xx = (0, mB.d)();
      return (0, hx.jsxs)(hx.Fragment, {
        children: [(0, hx.jsx)(Xc, {}), (0, hx.jsxs)(Kx.Suspense, {
          fallback: (0, hx.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, hx.jsx)(nx.d, {})
          }),
          children: [xx && (0, hx.jsx)(gc, {
            leaderboard: (0, hx.jsx)(qc, {})
          }), !xx && (0, hx.jsx)(qc, {})]
        })]
      })
    }
    Hx(4386);
    var lc = Hx(1884),
      yc = Hx(3953),
      Uc = Hx(4414),
      kc = Hx(1774),
      Mc = Hx(4508),
      Jc = Hx(4416),
      ec = Hx(4670),
      mc = Hx(3079),
      Lc = Hx(4813),
      Oc = Hx(3075),
      Wc = Hx(6649),
      ic = Hx(891),
      zc = Hx(2879);
    const Nc = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var Cc = Hx(2982),
      sc = Hx(4801),
      xT = Hx(4825),
      ET = Hx(4772),
      HT = Hx(1897),
      KT = Hx(6055),
      rT = Hx(5550),
      vT = Hx(5185);

    function BT(xx) {
      let {
        wearer: Ex
      } = xx;
      return (0, hx.jsx)(vT.d, {
        className: "HyperRankShowcase",
        wearer: Ex,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var oT = Hx(4745),
      fT = Hx(3005);
    const cT = Hx.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function TT() {
      (0, fT.k)(cT, {
        lowPriority: !1
      })
    }

    function pT() {
      const {
        t: xx
      } = (0, fx.J)(), [Ex, Hx] = (0, Kx.useState)("starting"), rx = (0, Kx.useRef)(null), vx = (0, VH.b)(), Bx = (0, Kx.useRef)(null), cx = (0, Kx.useCallback)((() => {
        const xx = rx.current;
        null !== xx.error && xx.load();
        const Ex = xx.play();
        Bx.current = Ex, Ex.catch((xx => {
          (0, KT.c)("Failed to play Super Rank video", xx), vx.current && Bx.current === Ex && Hx("failed")
        }))
      }), [vx]);
      return (0, Kx.useEffect)((() => {
        const xx = rx.current;
        let Ex;

        function Hx() {
          clearTimeout(Ex), Ex = setTimeout(cx, 3e3)
        }
        return cx(), xx.addEventListener("ended", Hx), () => {
          clearTimeout(Ex), xx.removeEventListener("ended", Hx)
        }
      }), [cx]), (0, hx.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, hx.jsx)("video", {
          ref: rx,
          src: `${HH.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: cT,
          muted: !0,
          playsInline: !0,
          controls: "playing" === Ex,
          onPlaying: () => {
            Hx("playing")
          },
          onError: () => {
            Hx("failed")
          }
        }), ("failed" === Ex || "loading" === Ex) && (0, hx.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, hx.jsx)(Tx.f, {
            ariaLabel: xx("general:play"),
            loading: "loading" === Ex,
            onClick: () => {
              Hx("loading"), cx()
            },
            touchPressOn: "pointerup",
            children: (0, hx.jsx)(ox.c, {
              name: "play"
            })
          })
        })]
      })
    }

    function hT(xx) {
      let {
        tierId: Ex,
        wearer: Hx,
        onBack: Kx,
        cta: rx,
        recipient: vx,
        afterCta: ox
      } = xx;
      const {
        t: cx
      } = (0, fx.J)(), px = "hyper" === (0, ix.l)(Ex).look;
      return (0, hx.jsxs)("div", {
        className: Bx()("StoreSuperRankDetail", {
          StoreHyperRankDetail: px
        }),
        children: [(0, hx.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, hx.jsx)(Tx.c, {
            className: "StoreDetailBackButton",
            onClick: Kx,
            padBack: !0,
            showPress: !0,
            children: cx("general:back")
          }), (0, hx.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, hx.jsx)(ix.e, {
              tierId: Ex
            })
          }), vx]
        }), (0, hx.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [px && (0, hx.jsx)(BT, {
            wearer: Hx
          }), !px && (0, hx.jsx)(pT, {}), (0, hx.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [px && (0, hx.jsx)(oT.c, {}), !px && (0, hx.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, hx.jsx)(rT.d, {
                tierId: Ex
              })
            }), (0, hx.jsxs)("div", {
              className: "StoreTileActions",
              children: [rx, ox]
            })]
          })]
        })]
      })
    }
    const PT = (0, Kx.createContext)(!1);

    function ZT() {
      const {
        t: xx
      } = (0, fx.J)();
      return (0, hx.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, hx.jsxs)("li", {
          children: [(0, hx.jsx)(ox.c, {
            name: "check"
          }), (0, hx.jsx)(ET.g, {
            text: xx("store:colourfulNames")
          })]
        }), (0, hx.jsxs)("li", {
          children: [(0, hx.jsx)(ox.c, {
            name: "check"
          }), xx("store:perkCapes")]
        }), (0, hx.jsxs)("li", {
          children: [(0, hx.jsx)(ox.c, {
            name: "check"
          }), xx("store:perkNoAdverts")]
        }), (0, hx.jsxs)("li", {
          children: [(0, hx.jsx)(ox.c, {
            name: "check"
          }), xx("store:perkFriends", {
            count: (0, Cx.d)(["super"])
          })]
        })]
      })
    }

    function jT(xx, Ex) {
      return 1 === Ex ? xx("store:oneDayLeft") : xx("store:daysLeft", {
        days: Ex
      })
    }

    function YT(xx) {
      let {
        daysLeft: Ex,
        totalDays: Hx,
        urgent: Kx
      } = xx;
      const {
        t: rx
      } = (0, fx.J)(), vx = Hx > 0 ? Math.min(1, Math.max(.03, Ex / Hx)) : 1;
      return (0, hx.jsxs)("div", {
        className: Bx()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: Kx
        }),
        children: [(0, hx.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: jT(rx, Ex)
        }), (0, hx.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, hx.jsx)("i", {
            style: {
              width: 100 * vx + "%"
            }
          })
        })]
      })
    }

    function ST(xx) {
      var Ex;
      let {
        state: Hx,
        urgent: rx,
        daysLeft: vx,
        totalDays: ox,
        recipientHasSuperRank: cx,
        busy: Tx,
        highlight: px,
        onOpen: Px,
        onAct: Zx,
        onNeedRecipient: jx,
        wearer: Yx,
        live: Sx,
        portrait: dx,
        half: Gx = !1
      } = xx;
      const {
        t: ux
      } = (0, fx.J)(), ax = Date.now(), Rx = (0, ix.r)(ax), tx = "hyper" === Rx.look, Ax = tx ? void 0 : TT, bx = (0, ET.o)(Hx), Qx = (0, ix.s)(ax), {
        days: nx
      } = Qx.product, wx = ux("store:recipientHasSuperRank", {
        giftDays: nx
      }), Dx = null === (Ex = eE("subscribed" === Hx)) || void 0 === Ex ? void 0 : Ex.text, Fx = tx && !bx && "subscribed" !== Hx && "pending" !== Hx && (0, ZE.subscriptionsSold)(), [Xx, qx] = (0, Kx.useState)(!0), gx = (0, Kx.useContext)(PT);
      return (0, hx.jsxs)(WE.b, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: Bx()("StoreTile StoreSuperRankTile", {
          StoreTileGift: bx,
          StoreSuperRankTileUrgent: "recharge" === Hx && rx,
          StoreSuperRankTileWithChip: cx,
          StoreSuperRankTileGiftReady: "gift" === Hx,
          StoreHyperRankTile: tx,
          StoreHyperRankTileHalf: Gx
        }),
        ...(0, ET.k)(ux(Rx.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: Ax,
        onFocus: Ax,
        onClick: Px,
        children: [tx && (0, hx.jsx)(vT.d, {
          className: "StoreHyperRankTileStage",
          wearer: Yx,
          active: Sx && !gx,
          turnable: !0
        }), !tx && (0, hx.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${Rx.artUrl})`
          }
        }), bx && (0, hx.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, hx.jsxs)("div", {
          className: "StoreTileContent",
          children: [cx && (0, hx.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: wx,
            children: wx
          }), (0, hx.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, hx.jsx)(ix.e, {
              tierId: (0, zx.k)(ax).id
            })
          }), bx && (0, hx.jsx)("div", {
            className: "StoreTilePitch",
            children: ux("store:giftPitch", {
              days: nx
            })
          }), "recharge" === Hx && (0, hx.jsx)(YT, {
            daysLeft: vx,
            totalDays: ox,
            urgent: rx
          }), Dx && (0, hx.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, hx.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: Dx
            })
          }), tx && (0, hx.jsx)(oT.f, {
            portrait: dx,
            summary: Gx
          }), !tx && (0, hx.jsx)(ZT, {}), (0, hx.jsxs)("div", {
            className: "StoreTileActions",
            children: [Fx && (0, hx.jsx)(LE.d, {
              onOfferedChange: qx
            }), (0, HT.f)(Qx.product.tierId, ax) && (0, hx.jsx)(ET.h, {
              state: Hx,
              item: "superRank",
              price: Qx.price,
              busy: Tx,
              highlight: px,
              quiet: Fx && Xx,
              onAct: Zx,
              onNeedRecipient: jx
            }), "needsRecipient" === Hx && (0, hx.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: ux("store:pickRecipientFirst")
            }), "recharge" === Hx && rx && (0, hx.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === vx ? ux("store:endsInOneDay") : ux("store:endsInDays", {
                days: vx
              })
            })]
          })]
        })]
      })
    }
    var dT = Hx(1880),
      GT = Hx(1798),
      uT = Hx(4709);

    function aT() {
      return (0, hx.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var RT = Hx(1790),
      tT = Hx(1891),
      AT = Hx(37555),
      bT = Hx(4537);

    function QT(xx) {
      let {
        character: Ex,
        drawn: Hx,
        onDrawn: rx
      } = xx;
      const vx = (0, Kx.useRef)(null);
      if ((0, Kx.useContext)(PT)) return null;
      const ox = (0, AT.c)(Ex);
      return (0, hx.jsx)("div", {
        className: Bx()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: Hx
        }),
        children: (0, hx.jsx)(Kx.Suspense, {
          fallback: null,
          children: (0, hx.jsx)(bT.d, {
            ref: vx,
            framing: "store",
            turntableFromYaw: Hx ? ox.yaw : null,
            onReady: () => {
              var xx, Hx;
              null === (xx = vx.current) || void 0 === xx || xx.setOrbit(ox), null === (Hx = vx.current) || void 0 === Hx || Hx.setAllCosmetics(tT.b[Ex].cosmetics)
            },
            onDrawn: rx
          })
        })
      })
    }
    var nT = Hx(4607),
      wT = Hx(4609),
      DT = Hx(4611),
      FT = Hx(4727);
    const XT = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      qT = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function gT(xx) {
      var Ex;
      let {
        tile: Hx,
        seasonPass: rx,
        canGoLive: vx,
        live: cx,
        busy: Tx,
        highlight: px,
        onLiveStart: Px,
        onLiveEnd: Zx,
        onOpen: jx,
        onAct: Yx,
        onNeedRecipient: Sx
      } = xx;
      const {
        t: dx
      } = (0, fx.J)(), {
        pack: Gx,
        state: ux
      } = Hx, ax = lc.c[Gx], Rx = (0, lc.d)(Gx), tx = (0, Cc.l)(Gx), Ax = Mc.h[tx], bx = qT.has(tx), {
        tier: Qx
      } = ax, nx = (0, DT.i)(Gx), wx = "legendary" === Qx || "mythic" === Qx || "ultra" === Qx, Dx = (0, Kx.useRef)(null);
      (0, RT.b)(Dx, "epic" === Qx || wx || bx);
      const [Fx, Xx] = (0, Kx.useState)(!1);
      return !cx && Fx && Xx(!1), (0, hx.jsxs)(WE.b, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: Dx,
        className: Bx()("StoreCharacterCard", XT[Qx], {
          StoreCharacterCardOwned: "owned" === ux || "recipientOwns" === ux,
          StoreCharacterCardGift: (0, ET.o)(ux),
          StoreCharacterCardItem: void 0 === Rx
        }),
        onPointerMove: xx => {
          "mouse" !== xx.pointerType || 0 === xx.movementX && 0 === xx.movementY || !vx || cx || void 0 === Rx || Px()
        },
        onPointerLeave: Zx,
        children: [(0, hx.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: Ax && (0, hx.jsx)(Ax, {
            simple: !0
          })
        }), wx && (0, hx.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, hx.jsxs)(kx.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, dT.g)({
            kind: "pack",
            pack: Gx
          }, Date.now()),
          "data-store-item": Gx,
          onClick: xx => {
            (0, GT.b)(xx) && (xx.preventDefault(), jx())
          },
          children: [(0, hx.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, hx.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, hx.jsx)("div", {
              className: Bx()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: Fx
              }),
              style: {
                backgroundImage: `url(${(0,Cc.s)(Gx)})`
              }
            }), cx && void 0 !== Rx && (0, hx.jsx)(QT, {
              character: Rx,
              drawn: Fx,
              onDrawn: () => {
                Xx(!0)
              }
            })]
          }), (0, hx.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (Ex = ax.displayName) && void 0 !== Ex ? Ex : Gx
          }), (0, hx.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, hx.jsx)(nT.b, {
              tier: Qx
            }), nx && (0, hx.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, hx.jsx)(ox.c, {
                name: "film"
              }), dx("packPerks:badgeAnimated")]
            }), null !== rx && (0, uT.F)(rx, Gx) && (0, hx.jsx)("span", {
              className: "StoreTierLabel StoreCharacterInSeasonPass",
              children: dx("store:inBlockPass", {
                emoji: rx.emoji
              })
            })]
          })]
        }), (0, hx.jsx)("div", {
          className: "StoreCharacterScrim"
        }), bx && (0, hx.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, hx.jsx)(aT, {})
        }), (0, hx.jsx)(wT.b, {
          pack: Gx,
          iconOnly: !0,
          className: Bx()({
            PackAnimatedBadgeBelowOwned: "owned" === ux
          })
        }), "owned" === ux && (0, hx.jsx)("span", {
          className: "StoreCharacterOwned",
          title: dx("general:owned"),
          "aria-label": dx("general:owned"),
          children: (0, hx.jsx)(ox.c, {
            name: "check"
          })
        }), (0, hx.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, hx.jsx)(ET.h, {
            state: ux,
            item: Gx,
            price: (0, yc.g)(Gx),
            busy: Tx,
            highlight: px,
            onAct: Yx,
            onNeedRecipient: Sx
          })
        })]
      })
    }

    function VT(xx) {
      let {
        tiles: Ex,
        busy: Hx,
        highlightItem: rx,
        onOpen: vx,
        onAct: Bx,
        onNeedRecipient: ox,
        livePack: fx,
        setLivePack: cx
      } = xx;
      const [Tx] = (0, Kx.useState)(zc.h), px = (0, FT.c)();
      return (0, hx.jsx)("div", {
        className: "StoreCharacterGrid",
        children: Ex.map((xx => (0, hx.jsx)(gT, {
          tile: xx,
          seasonPass: px,
          canGoLive: !Tx,
          live: fx === xx.pack,
          busy: Hx,
          highlight: rx === xx.pack,
          onLiveStart: () => {
            cx(xx.pack)
          },
          onLiveEnd: () => {
            cx((Ex => Ex === xx.pack ? null : Ex))
          },
          onOpen: () => {
            vx(xx.pack)
          },
          onAct: () => {
            Bx(xx.pack)
          },
          onNeedRecipient: ox
        }, xx.pack)))
      })
    }
    const IT = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      lT = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var yT = Hx(917);
    const UT = new URLSearchParams(window.location.search).has("storeFeatured"),
      kT = UT || "featured" === yT.d.store_featured_v1;
    var MT = Hx(37576);

    function JT(xx) {
      let {
        title: Ex
      } = xx;
      return (0, hx.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, hx.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: Ex
        })
      })
    }

    function eT(xx) {
      let {
        mountAtOnce: Ex,
        children: Hx
      } = xx;
      const rx = (0, Kx.useRef)(null),
        [vx, Bx] = (0, Kx.useState)(Ex),
        ox = (0, MT.c)();
      return (0, Kx.useLayoutEffect)((() => {
        const xx = rx.current;
        xx && xx.getBoundingClientRect().top < xx.parentElement.getBoundingClientRect().bottom && Bx(!0)
      }), []), vx || ox ? (0, hx.jsx)(hx.Fragment, {
        children: Hx
      }) : (0, hx.jsx)("div", {
        ref: rx
      })
    }

    function mT(xx) {
      const [Ex, Hx] = (0, Kx.useState)(null), [rx, vx] = (0, Kx.useState)(xx.hidden);
      return rx !== xx.hidden && (vx(xx.hidden), xx.hidden || Hx(null)), (0, hx.jsx)(PT.Provider, {
        value: xx.hidden,
        children: (0, hx.jsx)(LT, {
          ...xx,
          livePack: Ex,
          setLivePack: Hx
        })
      })
    }
    const LT = (0, Kx.memo)(OT, ((xx, Ex) => Ex.hidden));

    function OT(xx) {
      let {
        layout: Ex,
        livePack: Hx,
        setLivePack: rx,
        mountAtOnce: vx,
        bundleGift: ox,
        superRankTotalDays: cx,
        busy: Tx,
        highlightItem: px,
        onOpen: Px,
        onAct: Zx,
        onNeedRecipient: jx,
        dailyDropTile: Yx,
        dealBanner: Sx,
        rankWearer: dx,
        portrait: Gx
      } = xx;
      const {
        t: ux
      } = (0, fx.J)(), ax = Ex.packs.filter((xx => void 0 === (0, lc.d)(xx.pack) && !(0, lc.j)(xx.pack))), Rx = Ex.packs.filter((xx => void 0 !== (0, lc.d)(xx.pack))), tx = Ex.packs.filter((xx => (0, lc.j)(xx.pack))), {
        featured: Ax,
        rest: bx
      } = kT ? function(xx, Ex) {
        const Hx = new Map(xx.map((xx => [xx.pack, xx]))),
          Kx = xx => xx.flatMap((xx => {
            const Ex = Hx.get(xx);
            return Ex ? [Ex] : []
          })),
          rx = Kx(IT),
          vx = Ex ? rx.slice(0, rx.length - rx.length % 2) : rx,
          Bx = new Set([...IT, ...lT]),
          ox = xx.filter((xx => !Bx.has(xx.pack)));
        return {
          featured: vx,
          rest: [...rx.slice(vx.length), ...Kx(lT), ...ox]
        }
      }(Rx, Gx) : {
        featured: [],
        rest: Rx
      }, Qx = Ax.length > 0, nx = Qx && null !== Ex.superRank && "hyper" === (0, ix.r)(Date.now()).look;
      (0, Kx.useEffect)((() => {
        !UT && (0, yT.l)("store_featured_v1") && (0, yT.p)("store_featured_v1")
      }), []);
      const wx = null === Hx,
        Dx = null !== Ex.superRank && (0, hx.jsx)(ST, {
          state: Ex.superRank.state,
          urgent: Ex.superRank.urgent,
          daysLeft: Ex.superRankDaysLeft,
          totalDays: cx,
          recipientHasSuperRank: Ex.recipientHasSuperRank,
          wearer: dx,
          live: wx,
          portrait: Gx,
          half: nx,
          busy: Tx,
          highlight: "superRank" === px,
          onOpen: () => {
            Px("superRank")
          },
          onAct: () => {
            Zx("superRank")
          },
          onNeedRecipient: jx
        });
      return (0, hx.jsxs)(hx.Fragment, {
        children: [(0, hx.jsx)(lE.e, {
          className: "StoreSuperGems",
          gift: ox,
          highlightSku: px,
          leadingTile: Yx,
          afterLeadingTile: Sx
        }), Dx && !nx && (0, hx.jsxs)(hx.Fragment, {
          children: [(0, hx.jsx)(JT, {
            title: ux("store:rank")
          }), Dx]
        }), Qx && (0, hx.jsxs)(hx.Fragment, {
          children: [(0, hx.jsx)(JT, {
            title: ux("store:featured")
          }), (0, hx.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, hx.jsxs)("div", {
              className: Bx()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: nx
              }),
              style: {
                "--featuredCount": Ax.length
              },
              children: [nx && Dx, (0, hx.jsx)(VT, {
                tiles: Ax,
                busy: Tx,
                highlightItem: px,
                onOpen: Px,
                onAct: Zx,
                onNeedRecipient: jx,
                livePack: Hx,
                setLivePack: rx
              })]
            })
          })]
        }), (0, hx.jsxs)(eT, {
          mountAtOnce: vx,
          children: [ax.length > 0 && (0, hx.jsxs)(hx.Fragment, {
            children: [(0, hx.jsx)(JT, {
              title: ux("store:bundles")
            }), (0, hx.jsx)("div", {
              className: "StorePackGrid",
              children: ax.map((xx => (0, hx.jsx)(ET.e, {
                pack: xx.pack,
                state: xx.state,
                busy: Tx,
                onOpen: () => {
                  Px(xx.pack)
                },
                onAct: () => {
                  Zx(xx.pack)
                },
                onNeedRecipient: jx
              }, xx.pack)))
            })]
          }), (0, hx.jsxs)(eT, {
            mountAtOnce: vx,
            children: [(0, hx.jsx)(JT, {
              title: ux("store:characters")
            }), (0, hx.jsx)(VT, {
              tiles: bx,
              busy: Tx,
              highlightItem: px,
              onOpen: Px,
              onAct: Zx,
              onNeedRecipient: jx,
              livePack: Hx,
              setLivePack: rx
            }), tx.length > 0 && (0, hx.jsxs)(hx.Fragment, {
              children: [(0, hx.jsx)(JT, {
                title: ux("store:premiumItems")
              }), (0, hx.jsx)(VT, {
                tiles: tx,
                busy: Tx,
                highlightItem: px,
                onOpen: Px,
                onAct: Zx,
                onNeedRecipient: jx,
                livePack: Hx,
                setLivePack: rx
              })]
            })]
          })]
        })]
      })
    }

    function WT(xx) {
      let {
        giftName: Ex,
        onChooseRecipient: Hx
      } = xx;
      const {
        t: Kx
      } = (0, fx.J)();
      return Ex ? (0, hx.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: Kx("store:giftFor", {
          name: Ex
        }),
        children: [mc.e, " ", Kx("store:giftFor", {
          name: Ex
        })]
      }) : (0, hx.jsxs)("div", {
        ...(0, Tx.hb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: Hx,
        children: [mc.e, " ", Kx("store:chooseRecipient")]
      })
    }

    function iT(xx) {
      return (0, zx.e)(Date.now()) ? (0, hx.jsx)(NT, {
        ...xx
      }) : (0, hx.jsx)(zT, {
        ...xx
      })
    }

    function zT(xx) {
      let {
        state: Ex,
        wearer: Hx,
        mode: Kx,
        giftName: rx,
        busy: vx,
        highlight: Bx,
        purchaseError: ox,
        onBack: cx,
        onChooseRecipient: Tx,
        onAct: px
      } = xx;
      const {
        t: Px
      } = (0, fx.J)(), Zx = eE("gift" !== Kx);
      return (0, hx.jsx)(hT, {
        tierId: Wx.r.id,
        wearer: Hx,
        onBack: cx,
        recipient: "gift" === Kx && (0, hx.jsx)(WT, {
          giftName: rx,
          onChooseRecipient: Tx
        }),
        cta: (0, hx.jsx)(ET.h, {
          state: Ex,
          item: "superRank",
          price: (0, ix.s)(Date.now()).price,
          busy: vx,
          highlight: Bx,
          onAct: px,
          onNeedRecipient: Tx
        }),
        afterCta: (0, hx.jsxs)(hx.Fragment, {
          children: [Zx && (0, hx.jsx)("span", {
            className: "StoreTileNote",
            children: Zx.text
          }), (null === Zx || void 0 === Zx ? void 0 : Zx.manageUrl) && (0, hx.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: Zx.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: xx => {
              (0, wE.i)(xx, Zx.manageUrl)
            },
            children: Px("payments:manageSubscription")
          }), ox && (0, hx.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: Px(ox)
          })]
        })
      })
    }

    function NT(xx) {
      let {
        state: Ex,
        daysLeft: Hx,
        wearer: rx,
        mode: vx,
        giftName: Bx,
        busy: ox,
        highlight: cx,
        purchaseError: Tx,
        onBack: px,
        onChooseRecipient: Px,
        onAct: Zx
      } = xx;
      const {
        t: jx
      } = (0, fx.J)(), Yx = Date.now(), Sx = "gift" !== vx, dx = Sx && "subscribed" === Ex, Gx = Sx && !dx && "pending" !== Ex && (0, ZE.subscriptionsSold)(), [ux, ax] = (0, Kx.useState)(!0);
      return (0, hx.jsx)(hT, {
        tierId: Wx.g.id,
        wearer: rx,
        onBack: px,
        recipient: !Sx && (0, hx.jsx)(WT, {
          giftName: Bx,
          onChooseRecipient: Px
        }),
        cta: (0, hx.jsxs)(hx.Fragment, {
          children: ["recharge" === Ex && Hx > 0 && (0, hx.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: jT(jx, Hx)
          }), Gx && (0, hx.jsx)(LE.d, {
            onOfferedChange: ax
          }), Sx && (0, hx.jsx)(UE, {
            showing: !0
          }), !dx && (0, HT.f)(Wx.g.id, Yx) && (0, hx.jsx)(ET.h, {
            state: Ex,
            item: "superRank",
            price: (0, ix.s)(Yx).price,
            busy: ox,
            highlight: cx,
            quiet: Gx && ux,
            onAct: Zx,
            onNeedRecipient: Px
          })]
        }),
        afterCta: Tx && (0, hx.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: jx(Tx)
        })
      })
    }
    var CT = Hx(4526);
    var sT = Hx(4300);

    function xp(xx) {
      let {
        state: Ex,
        view: Hx,
        claiming: rx,
        onOpen: vx
      } = xx;
      const {
        t: ox
      } = (0, fx.J)(), px = (0, Kx.useRef)(null), Px = "ready" === Hx.kind;
      return (0, RT.b)(px, Px), (0, hx.jsxs)(WE.b, {
        level: 3,
        ref: px,
        className: Bx()("DailyDropTile", {
          DailyDropTileReady: Px
        }),
        children: [Px && (0, hx.jsx)(cx.b, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, hx.jsx)("div", {
          className: "DailyDropTileTitle",
          children: ox("dailyDrop:name")
        }), (0, hx.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, hx.jsx)(sT.b, {
            className: "DailyDropTileBlock"
          }), (0, hx.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, hx.jsx)("span", {
              children: ox("dailyDrop:basicItems")
            }), " ", (0, hx.jsx)("span", {
              children: ox("dailyDrop:collected", {
                count: Ex.collected.length,
                total: Ex.total
              })
            })]
          })]
        }), "ready" === Hx.kind && (0, hx.jsx)(Tx.m, {
          className: "DailyDropTileOpen",
          onClick: vx,
          loading: rx,
          children: ox("dailyDrop:open")
        }), "waiting" === Hx.kind && (0, hx.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: ox("dailyDrop:nextIn", {
            count: Hx.hours
          })
        })]
      })
    }
    var Ep = Hx(3058),
      Hp = Hx(2722);
    const Kp = Math.PI / 180;

    function rp(xx) {
      return xx / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function vp(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const Kx = (xx / (2 * Math.PI / Hx) % Hx + Hx) % Hx;
      let rx = null,
        vx = 1 / 0;
      for (let Bx = 0; Bx < Hx; Bx++) {
        if (!Ex[Bx]) continue;
        const xx = Math.abs(Bx - Kx),
          ox = Math.min(xx, Hx - xx);
        ox < vx && (rx = Bx, vx = ox)
      }
      return rx
    }

    function Bp(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const Kx = vp(xx, Ex, Hx);
      if (null === Kx) return xx;
      const rx = rp(Kx, Hx) - xx;
      return xx + rx - 2 * Math.PI * Math.round(rx / (2 * Math.PI))
    }
    const op = 32;

    function fp(xx) {
      if (0 === xx.width || 0 === xx.height) return !0;
      const Ex = document.createElement("canvas");
      Ex.width = op, Ex.height = op;
      const Hx = Ex.getContext("2d", {
        willReadFrequently: !0
      });
      if (!Hx) return !0;
      Hx.drawImage(xx, 0, 0, op, op);
      const {
        data: Kx
      } = Hx.getImageData(0, 0, op, op);
      for (let rx = 3; rx < Kx.length; rx += 4)
        if (Kx[rx] > 0) return !1;
      return !0
    }

    function cp(xx) {
      xx.width = 0, xx.height = 0
    }

    function Tp() {
      return "hidden" === document.visibilityState
    }
    async function pp(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (Tp() ? new Promise((xx => {
          const Ex = () => {
            Tp() || (document.removeEventListener("visibilitychange", Ex), xx())
          };
          document.addEventListener("visibilitychange", Ex)
        })) : Promise.resolve());
        const Hx = Math.min(Ex(), 1e3);
        if (Hx <= 0) return null;
        const Kx = await xx.captureFrame(Hx);
        if (null !== Kx || !Tp()) return null !== Kx && fp(Kx) ? (cp(Kx), null) : Kx
      }
    }
    async function hp(xx, Ex) {
      const Hx = performance.now();
      let Kx = 0,
        rx = Tp() ? Hx : null;
      const vx = () => {
          Tp() ? rx ??= performance.now() : null !== rx && (Kx += performance.now() - rx, rx = null)
        },
        Bx = () => {
          const xx = performance.now();
          return 3e3 - (xx - Hx - Kx - (null === rx ? 0 : xx - rx))
        };
      document.addEventListener("visibilitychange", vx);
      try {
        let Hx = await pp(xx);
        for (; null === Hx && Ex() && Bx() > 0;) Hx = await pp(xx, Bx);
        return Hx
      } finally {
        document.removeEventListener("visibilitychange", vx)
      }
    }
    var Pp = Hx(3978);

    function Zp(xx) {
      let {
        cosmetics: Ex
      } = xx;
      return (0, hx.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, hx.jsx)(Pp.b, {
          cosmetics: Ex
        })
      })
    }

    function jp(xx) {
      let {
        worn: Ex,
        nH: Hx,
        wH: rx,
        prompting: vx,
        className: cx
      } = xx;
      const {
        t: Tx
      } = (0, fx.J)(), px = (0, Kx.useRef)(null), [Px, Zx] = (0, Kx.useState)(null), [jx, Yx] = (0, Kx.useState)(!1), Sx = (0, Kx.useRef)([]), dx = (0, Kx.useRef)(null), Gx = (0, Kx.useRef)(0), ux = (0, Kx.useRef)(null), ax = (0, Kx.useRef)(!0), Rx = (0, Kx.useCallback)((() => {
        const xx = dx.current,
          Ex = Sx.current,
          Hx = vp(Gx.current, Ex),
          Kx = null === Hx ? null : Ex[Hx],
          rx = null === xx || void 0 === xx ? void 0 : xx.getContext("2d");
        xx && Kx && rx && (xx.width === Kx.width && xx.height === Kx.height || (xx.width = Kx.width, xx.height = Kx.height), rx.clearRect(0, 0, xx.width, xx.height), rx.drawImage(Kx, 0, 0))
      }), []);
      async function tx(xx, Ex) {
        const Hx = performance.now(),
          Kx = () => px.current === xx;
        let rx = 0;
        for (const vx of function() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const Ex = [],
              Hx = new Set;
            for (let Kx = xx / 2; Kx >= 1 && Number.isInteger(Kx); Kx /= 2)
              for (let rx = 0; rx < xx; rx += Kx) Hx.has(rx) || (Hx.add(rx), Ex.push(rx));
            for (let Kx = 0; Kx < xx; Kx++) Hx.has(Kx) || Ex.push(Kx);
            return Ex
          }()) {
          if (!Kx()) break;
          xx.turnCamera(rp(vx));
          const Hx = 0 === vx ? await hp(Ex, Kx) : await pp(Ex);
          if (!Kx()) {
            null !== Hx && cp(Hx);
            break
          }
          if (null !== Hx) Sx.current[vx] = Hx, rx++, 0 === vx && Zx("stills");
          else if (0 === vx) break
        }
        rx > 0 && console.info(`Lucky Skin Block's Before: ${rx} stills in ${Math.round(performance.now()-Hx)} ms`)
      }

      function Ax(xx) {
        var Ex, Hx;
        (null === (Ex = ux.current) || void 0 === Ex ? void 0 : Ex.pointerId) === xx.pointerId && (ux.current = null, ax.current || (Gx.current = Bp(Gx.current, Sx.current), Rx(), null === (Hx = px.current) || void 0 === Hx || Hx.turnCamera(Gx.current)))
      }(0, Kx.useEffect)((() => {
        "stills" === Px && Rx()
      }), [Px, Rx]), (0, Kx.useEffect)((() => () => {
        for (const xx of Sx.current) xx && cp(xx);
        Sx.current = []
      }), []);
      const bx = vx,
        Qx = bx ? {
          onPointerDown: xx => {
            null === ux.current && (xx.currentTarget.setPointerCapture(xx.pointerId), ux.current = {
              pointerId: xx.pointerId,
              startX: xx.clientX,
              startTurn: Gx.current
            })
          },
          onPointerMove: xx => {
            const Ex = ux.current;
            var Hx;
            null !== Ex && Ex.pointerId === xx.pointerId && (Gx.current = Ex.startTurn - (xx.clientX - Ex.startX) * Kp, Rx(), ax.current || null === (Hx = px.current) || void 0 === Hx || Hx.turnCamera(Gx.current))
          },
          onPointerUp: Ax,
          onPointerCancel: Ax
        } : {};
      return (0, hx.jsxs)("div", {
        className: Bx()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: bx
        }, cx),
        children: [(0, hx.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, hx.jsxs)(WE.b, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...Qx,
            children: ["stills" === Px && (0, hx.jsx)("canvas", {
              ref: dx,
              className: "DailyDropRevealBeforeStill"
            }), "head" === Px && (0, hx.jsx)(Zp, {
              cosmetics: Ex
            }), null === Px && (0, hx.jsx)(nx.d, {})]
          }), (0, hx.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Tx("dailyDrop:before")
          })]
        }), (0, hx.jsx)(ox.c, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, hx.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, hx.jsxs)(WE.b, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, hx.jsx)("div", {
              className: Bx()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: jx
              }),
              children: (0, hx.jsx)(Kx.Suspense, {
                fallback: null,
                children: (0, hx.jsx)(bT.d, {
                  ref: px,
                  onReady: () => {
                    var xx, Hx;
                    null === (xx = px.current) || void 0 === xx || xx.resetCamera(), null === (Hx = px.current) || void 0 === Hx || Hx.setAllCosmetics(Ex)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const xx = px.current;
                        if (!xx) return;
                        const Ex = xx.getDevTools();
                        try {
                          Ex && await tx(xx, Ex)
                        } catch (vx) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", vx)
                        } finally {
                          ax.current = !1
                        }
                        if (px.current !== xx) return;
                        Sx.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, yH.x)("daily_drop.before_head", "no_front_still"), Zx("head")), null === ux.current && (Gx.current = Bp(Gx.current, Sx.current)), xx.turnCamera(Gx.current), Rx(), xx.updateCosmetic(Hx, rx);
                        const Kx = new Promise((xx => {
                          setTimeout(xx, 1e4)
                        }));
                        await Promise.race([xx.ensureReadyForCapture(Hx), Kx]).catch((xx => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", xx)
                        })), px.current === xx && Yx(!0)
                      }()
                    }))
                  }
                })
              })
            }), !jx && (0, hx.jsx)(nx.d, {}), (0, hx.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...Qx
            })]
          }), (0, hx.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Tx("dailyDrop:after")
          })]
        })]
      })
    }
    const Yp = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      Sp = {
        opening: 900,
        shrinking: 700
      };

    function dp(xx) {
      let {
        drop: Ex,
        onClose: Hx
      } = xx;
      const {
        t: rx
      } = (0, fx.J)(), {
        userContext: vx
      } = (0, dx.c)(), {
        state: cx,
        view: px
      } = (0, yH.E)(), [Px, Zx] = (0, Kx.useState)("closed"), [jx] = (0, Kx.useState)((() => ({
        ...vx.getPlayerCosmetics()
      }))), [Yx] = (0, Kx.useState)((() => (0, yH.l)(Ex, jx))), [Sx, Gx] = (0, Kx.useState)(!1), [ux, ax] = (0, Kx.useState)(!1), [Rx] = (0, Kx.useState)((() => null === cx ? Promise.resolve(null) : eH(cx))), [tx, Ax] = (0, Kx.useState)(null), bx = (0, VH.b)(), {
        gameState: Qx
      } = (0, Dx.j)(["gameState"]);
      async function nx() {
        const xx = await Rx;
        bx.current && (null === xx ? (Hx(), async function(xx) {
          let Ex = null;
          try {
            const Hx = await JH();
            null === xx || xx.remindersOn || null !== MH.j.getItem(Hx) || (Ex = Hx)
          } catch (Kx) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", Kx)
          }
          if (null === Ex) return void await (0, UH.h)("dailyDrop");
          const Hx = Ex;
          await (0, UH.h)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              MH.j.setItem(Hx, !0), LH(null)
            }
          })
        }(cx)) : ((0, UH.d)(), Ax(xx), Zx("remind")))
      }

      function wx(xx) {
        null !== tx && function(xx, Ex) {
          MH.j.setItem(xx.askedKey, !0), (0, gH.g)(), (0, yH.x)("daily_drop.remind", Ex ? "yes" : "no"), Ex && LH(xx.requester)
        }(tx, xx), Hx()
      }(0, Kx.useEffect)((() => {
        (0, yH.x)("daily_drop.reveal_step", Px)
      }), [Px]), (0, Kx.useEffect)((() => {
        const xx = Sp[Px];
        if (void 0 === xx) return;
        const Ex = setTimeout((() => {
          Zx(Yp[Px])
        }), xx);
        return () => {
          clearTimeout(Ex)
        }
      }), [Px]);
      const Fx = rx(`dailyDrop:kind_${Yx.nH}`),
        Xx = cx && rx("dailyDrop:collected", {
          count: cx.collected.length,
          total: cx.total
        }),
        qx = "revealed" === Px || "shrinking" === Px,
        gx = "equip" !== Px && "remind" !== Px;
      return (0, hx.jsx)(wB.b, {
        className: "DailyDropRevealScreen",
        close: "remind" === Px ? () => {
          wx(!1)
        } : Hx,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, hx.jsxs)(WE.b, {
          level: 3,
          size: "large",
          surface: "panel",
          className: Bx()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === Px,
            DailyDropRevealShrinking: "shrinking" === Px,
            DailyDropRevealFiguresShown: "shrinking" === Px || "equip" === Px || "remind" === Px
          }),
          children: [(0, hx.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, hx.jsx)(jp, {
              className: "DailyDropRevealStageFigures",
              worn: jx,
              nH: Yx.nH,
              wH: Yx.wH,
              prompting: !gx
            }), ("closed" === Px || "opening" === Px) && (0, hx.jsx)(sT.b, {
              className: "DailyDropRevealBlock",
              open: "opening" === Px
            }), qx && (0, hx.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, hx.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,Ep.m)(Yx.nH,Yx.wH).previewTex}.png`,
                alt: Fx,
                draggable: !1
              })
            })]
          }), gx && (0, hx.jsxs)(hx.Fragment, {
            children: [(0, hx.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, hx.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: qx ? Fx : rx("dailyDrop:name")
              }), "closed" === Px && (0, hx.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: rx("dailyDrop:tapToOpen")
              }), "revealed" === Px && (0, hx.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: rx("dailyDrop:tapToContinue")
              })]
            }), (0, hx.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": rx("closed" === Px ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                Zx(Yp[Px])
              }
            })]
          }), "equip" === Px && (0, hx.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, hx.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Fx
            }), (0, hx.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: rx("dailyDrop:equipQuestion")
            }), (0, hx.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, hx.jsx)(Tx.f, {
                className: "DailyDropRevealButton",
                disabled: Sx,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, yH.x)("daily_drop.not_now", Ex), nx()
                },
                children: rx("dailyDrop:notNow")
              }), (0, hx.jsx)(Tx.f, {
                className: "DailyDropRevealButton",
                loading: Sx,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, yH.x)("daily_drop.equip", Ex), Gx(!0), ax(!1);
                    try {
                      await (0, yH.i)(vx, Yx.nH, Yx.wH)
                    } catch (xx) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", xx), Gx(!1), void ax(!0)
                    }
                    await nx()
                  }()
                },
                children: rx("dailyDrop:equip")
              })]
            }), ux && (0, hx.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: rx("dailyDrop:equipFailed")
            }), !(0, Dx.g)(Qx) && (0, hx.jsxs)(Hp.b, {
              disabled: Sx,
              onClick: () => {
                var xx;
                (0, yH.x)("daily_drop.customise", Ex), xx = Yx.nH, rK.l.ap(tB, xx), Dx.d.set({
                  openEverythingMenuName: rH.l.CUSTOMISATION
                }), Hx()
              },
              children: [rx("dailyDrop:customise"), " ", (0, hx.jsx)(ox.c, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), Xx && (0, hx.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [Xx, "waiting" === (null === px || void 0 === px ? void 0 : px.kind) && ` \xb7 ${rx("dailyDrop:nextInInline",{count:px.hours})}`]
            })]
          }), "remind" === Px && (0, hx.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, hx.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: rx("dailyDrop:remindTitle")
            }), (0, hx.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: rx("dailyDrop:remindSubtitle")
            }), (0, hx.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, hx.jsx)(Tx.f, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  wx(!1)
                },
                children: rx("dailyDrop:remindNo")
              }), (0, hx.jsx)(Tx.m, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  wx(!0)
                },
                children: rx("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function Gp() {
      return (0, cE.e)(fE.F, null !== pv.appBridge.appHello && null === (0, ZE.appHelloStore)())
    }

    function ap() {
      const {
        t: xx
      } = (0, fx.J)();
      return Gp() ? (0, hx.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: xx("dailyDrop:updateAppToBuy")
      }) : null
    }

    function Rp(xx, Ex) {
      const {
        t: Hx
      } = (0, fx.J)(), rx = function(xx, Ex) {
        const {
          state: Hx,
          view: rx
        } = (0, yH.E)(), [vx, Bx] = (0, Kx.useState)(!1), [ox, fx] = (0, Kx.useState)(!1), [cx, Tx] = (0, Kx.useState)(null), px = (0, Kx.useRef)(null), hx = (0, Kx.useRef)(!1), Px = Ex && "ready" === (null === rx || void 0 === rx ? void 0 : rx.kind);
        (0, Kx.useEffect)((() => {
          xx ? Px && !hx.current && (hx.current = !0, (0, yH.x)("daily_drop.shown", "tile")) : hx.current = !1
        }), [xx, Px]), (0, Kx.useEffect)((() => {
          xx || (Sx(), fx(!1))
        }), [xx]);
        const Zx = xx && null === cx && !(0, yH.v)(rx);
        (0, Kx.useEffect)((() => {
          Zx && Dx.d.set({
            openEverythingMenuName: rH.l.CUSTOMISATION
          })
        }), [Zx]);
        const jx = (0, Kx.useRef)(!1),
          Yx = (0, Kx.useRef)(xx);

        function Sx() {
          null !== px.current && (px.current = null, Tx(null))
        }
        return Yx.current = xx, {
          state: Hx,
          view: rx,
          claiming: vx,
          claimFailed: ox,
          reveal: cx,
          open: async function() {
            if (!jx.current) {
              jx.current = !0, Bx(!0), fx(!1);
              try {
                const {
                  state: xx,
                  drop: Ex
                } = await (0, yH.e)();
                if (null === xx || null === Ex) return;
                if (!Yx.current) return;
                (0, yH.x)("daily_drop.open", Ex), px.current = {
                  state: xx,
                  drop: Ex
                }, Tx(px.current)
              } catch (xx) {
                console.error("Failed to claim the Lucky Skin Block", xx), Yx.current && fx(!0)
              } finally {
                jx.current = !1, Bx(!1)
              }
            }
          },
          closeReveal: Sx
        }
      }(xx, Ex);
      return {
        shown: (0, yH.v)(rx.view) || null !== rx.reveal,
        tile: rx.state && rx.view && (0, hx.jsx)(xp, {
          state: rx.state,
          view: rx.view,
          claiming: rx.claiming,
          onOpen: rx.open
        }),
        claimFailed: rx.claimFailed && (0, hx.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: Hx("dailyDrop:claimFailed")
        }),
        reveal: rx.reveal && (0, hx.jsx)(dp, {
          drop: rx.reveal.drop,
          onClose: rx.closeReveal
        })
      }
    }

    function tp(xx) {
      let {
        show: Ex
      } = xx;
      const Hx = Rp(Ex, Ex);
      return (0, kE.L)(Ex && Hx.shown, (0, kE.P)(), (xx => {
        (0, yH.x)("daily_drop.store_only_open", xx)
      })), Ex && Hx.shown ? (0, hx.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [Hx.claimFailed, Hx.tile && (0, hx.jsxs)("div", {
          className: "StoreDailyDropOnlyTile",
          children: [Hx.tile, (0, hx.jsx)(ap, {})]
        }), Hx.reveal]
      }) : null
    }
    var Ap = Hx(4311),
      bp = Hx(4646),
      Qp = Hx(37581),
      np = Hx(37590);

    function wp(xx) {
      let {
        view: Ex,
        highlight: Hx,
        scrollSignal: rx,
        onScrolledIntoView: vx
      } = xx;
      const {
        t: Bx
      } = (0, fx.J)(), {
        purchaseUnderWay: ox,
        notice: cx,
        needsLogin: Tx,
        buyPack: px
      } = (0, np.g)("banner");
      (0, Ap.X)(Ex.arm, "banner");
      const Px = (0, Kx.useRef)(null);
      return (0, Kx.useEffect)((() => {
        var xx;
        rx > 0 && (null === (xx = Px.current) || void 0 === xx || xx.scrollIntoView({
          block: "nearest"
        }), vx())
      }), [rx]), (0, hx.jsxs)(WE.b, {
        level: 3,
        size: "medium",
        ref: Px,
        className: "NewPlayerDealBanner",
        children: [(0, hx.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, hx.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: Bx("newPlayerDeal:title")
          }), (0, hx.jsx)(Qp.d, {
            endsAt: Ex.endsAt
          })]
        }), (0, hx.jsx)(Qp.g, {
          view: Ex,
          needsLogin: Tx,
          busy: ox,
          highlight: Hx,
          onBuy: xx => {
            px(Ex, xx)
          }
        }), (0, hx.jsx)(bp.e, {
          notice: cx,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
    Hx(37583);
    var Dp = Hx(3992),
      Fp = Hx(4316);

    function Xp(xx) {
      let {
        wallet: Ex,
        close: Hx
      } = xx;
      const {
        t: Kx
      } = (0, fx.J)();
      return (0, hx.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, hx.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, hx.jsx)("span", {
            children: Kx("newPlayerDeal:giftable")
          }), (0, hx.jsx)(Dp.c, {
            amount: (0, HE.getGiftableBalance)(Ex)
          }), (0, hx.jsx)("span", {
            children: Kx("newPlayerDeal:ungiftable")
          }), (0, hx.jsx)(Dp.c, {
            amount: Ex.ungiftable
          })]
        }), (0, hx.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: Kx("newPlayerDeal:ungiftableWhy")
        }), (0, hx.jsx)(Tx.m, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: Hx,
          children: Kx("general:ok")
        })]
      })
    }

    function qp(xx) {
      EE.NotificationProvider.showCustomPopup({
        body: Ex => (0, hx.jsx)(Xp, {
          wallet: xx,
          close: Ex
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const gp = {
        kind: "board"
      },
      Vp = {
        display: "none"
      };
    let Ip = !1;
    (0, kE.D)(XE.prefetchBillingOfferings);
    const lp = (0, Kx.memo)((function(xx) {
      var Ex;
      let {
        show: rx
      } = xx;
      const {
        t: vx
      } = (0, fx.J)(), {
        userContext: ox
      } = (0, dx.c)(), cx = (0, ZE.usePurchasesAllowed)(), Tx = ox !== Vx.NULL_USER_CONTEXT, px = (0, Lc.h)(ox, rx), [Px, Zx] = (0, ax.d)(), {
        page: jx,
        urlMode: Yx,
        goTo: Sx
      } = (0, Oc.f)(), Gx = function(xx) {
        return "superRank" === xx.kind ? "superRank" : "pack" === xx.kind ? xx.pack : null
      }(jx), {
        openEverythingMenuName: ux,
        gameState: Rx
      } = (0, Dx.j)(["openEverythingMenuName", "gameState"]), tx = null !== ux, Ax = "landingPage" === Rx;
      ! function(xx, Ex) {
        const [rx] = (0, Kx.useState)(zc.h), [vx, Bx] = (0, Kx.useState)(!1);
        rx && Ex && !vx && Bx(!0);
        const ox = (0, wr.z)(),
          fx = rx && vx && xx && !ox;
        (0, Kx.useEffect)((() => {
          if (!fx) return;
          let xx = null,
            Ex = null,
            Kx = null;
          const rx = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, dE.getBillingClient)().purchaseUnderWay,
            vx = () => {
              var Hx;
              null === (Hx = Kx) || void 0 === Hx || Hx(), Kx = null, null !== xx && (clearTimeout(xx), xx = null), null !== Ex && (clearTimeout(Ex), Ex = null)
            },
            Bx = () => {
              (0, Wc.l)(!1), (0, Wc.h)(!1), vx(), xx = setTimeout((() => {
                xx = null, Kx = (0, ic.e)((() => {
                  Kx = null, rx() ? Bx() : ((0, Wc.l)(!0), Ex = setTimeout((() => {
                    Ex = null, Kx = (0, ic.e)((() => {
                      Kx = null, rx() ? Bx() : (0, Wc.h)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => Hx(6641))).then((xx => {
                    xx.startBackgroundGameSetup()
                  }), (xx => {
                    console.warn("Background game setup: its chunk failed to load", xx)
                  })))
                }))
              }), 2e3)
            };
          for (const Hx of Nc) window.addEventListener(Hx, Bx, {
            capture: !0,
            passive: !0
          });
          return Bx(), () => {
            for (const xx of Nc) window.removeEventListener(xx, Bx, {
              capture: !0
            });
            vx(), (0, Wc.l)(!1), (0, Wc.h)(!1)
          }
        }), [fx])
      }(rx && tx && Ax, "pack" === jx.kind), (0, PE.h)(rx), (0, Kx.useEffect)((() => {
        tx && (0, XE.prefetchBillingOfferings)()
      }), [tx]), (0, Kx.useEffect)((() => {
        tx && !rx && Ax && (0, Cc.w)()
      }), [tx, rx, Ax]);
      const [bx, Qx] = (0, Kx.useState)(0), [nx, wx] = (0, Kx.useState)(null), [Fx, Xx] = (0, Kx.useState)(null), [qx, gx] = (0, Kx.useState)(null), [Ix, lx] = (0, Kx.useState)(null), [yx, kx] = (0, Kx.useState)(0), Mx = (0, Kx.useRef)(null), Jx = (0, Kx.useRef)(null), [ex, mx] = (0, Kx.useState)(!1), Lx = (0, Kx.useRef)(null), Ox = (0, Kx.useRef)(null), Wx = (0, Kx.useRef)(null), zx = (0, Kx.useRef)(!1), Nx = (0, kE.P)(), Cx = (0, Kx.useRef)(0);

      function sx() {
        Qx((xx => xx + 1))
      }(0, Kx.useEffect)((() => {
        if (rx) {
          if (Ip = !0, (0, kE.q)(), Nx && Nx.seq !== Cx.current) {
            var xx;
            Cx.current = Nx.seq, "loginResume" !== Nx.source && (0, kE.J)();
            const Ex = (0, kE.e)(Nx);
            Yx || Sx(Ex), lx(null !== (xx = Nx.highlight) && void 0 !== xx ? xx : null);
            const Hx = "newPlayerDeal" === Nx.source || "loginResume" === Nx.source && void 0 !== Nx.highlight && (0, Ap.d)(ox).includes(Nx.highlight);
            kx((xx => Hx ? xx + 1 : 0)), Xx(null), "gift" === Nx.mode && Nx.giftRecipientName ? px.choose(Nx.giftRecipientName, "prefilled") : px.clear(), "gift" !== Nx.mode || Nx.giftRecipientName || sx()
          }
        } else kx(0)
      }), [rx, Nx]), (0, kE.L)(rx, Nx, (xx => {
        (0, zE.reportAnalyticsClick)({
          id: "store.open",
          value: xx
        })
      }));
      const xE = (0, Ap.T)(),
        EE = null !== Ix && null === xE && null === (0, Ap.g)((0, Ap.c)(ox)) && (0, Ap.d)(ox).includes(Ix);
      (0, Kx.useEffect)((() => {
        if (!Ix) return;
        const xx = setTimeout((() => {
          lx(null)
        }), EE ? 15e3 : 4e3);
        return () => {
          clearTimeout(xx)
        }
      }), [Ix, EE]), (0, Kx.useLayoutEffect)((() => {
        if (!rx) return Ox.current = null, void(Wx.current = null);
        var xx, Ex;
        if (Gx) return Ox.current = Gx, void(null === (xx = Jx.current) || void 0 === xx || null === (Ex = xx.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === Ex || Ex.focus());
        const Hx = Mx.current;
        if (Hx && Ox.current) {
          const xx = Wx.current;
          null !== xx && (Hx.scrollTop = xx);
          const Ex = Hx.querySelector(`[data-store-item="${Ox.current}"]`);
          if (Ex) {
            const Kx = Ex.getBoundingClientRect(),
              rx = Hx.getBoundingClientRect();
            Ex.focus({
              preventScroll: null !== xx && Kx.bottom > rx.top && Kx.top < rx.bottom
            })
          }
          Ox.current = null
        }
      }), [Gx, rx]), (0, Kx.useEffect)((() => {
        Xx(null)
      }), [px.query, Gx]), (0, Kx.useEffect)((() => {
        if (!qx) return;
        const xx = setTimeout((() => {
          gx(null)
        }), 8e3);
        return () => {
          clearTimeout(xx)
        }
      }), [qx]);
      const KE = ox.superRankInfo,
        rE = ox.getOwnedCosmeticPacks(),
        vE = (0, mc.o)(px.query),
        BE = (0, mc.g)({
          mode: vE,
          playerKnown: Tx,
          superRankInfo: KE,
          soldTierId: (0, ix.s)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: rE,
          packs: lc.s,
          recipient: px.recipient
        }),
        oE = ox.isLoggedIn();
      (0, Kx.useEffect)((() => {
        if (!oE || !rx) return;
        const xx = (0, Ap.d)(ox),
          Ex = (0, kE.J)((Ex => !0 !== Ex.newPlayerDeal && !xx.includes(Ex.item))),
          Hx = Ex && (0, mc.l)(Ex, lc.s);
        Ex && Hx && ((0, zE.reportAnalyticsClick)({
          id: "store.login_resume",
          value: Ex.item
        }), (0, kE.t)(Hx))
      }), [oE, rx]);
      const fE = rx && "gift" === vE,
        cE = (0, Kx.useRef)(fE);
      cE.current = fE;
      const TE = "none" !== px.recipient.status,
        pE = (0, Kx.useRef)(!1);
      (0, Kx.useEffect)((() => {
        fE ? TE && !pE.current && (pE.current = !0, async function(xx) {
          var Ex;
          if ("gift" === (null === (Ex = (0, Fp.n)()) || void 0 === Ex ? void 0 : Ex.show)) return void qp(Fp.c);
          const Hx = await (0, HE.getPremiumCurrencyWallet)();
          null !== Hx && Hx.ungiftable > 0 && xx() && qp(Hx)
        }((() => cE.current))) : pE.current = !1
      }), [fE, TE]);
      const hE = (0, mc.s)({
        superRankDaysLeft: BE.superRankDaysLeft,
        openedThisSession: Ip || rx,
        seenNewItems: (0, kE.m)()
      });
      (0, Kx.useEffect)((() => {
        (0, kE.F)(hE)
      }), [hE]);
      const jE = "self" === vE,
        YE = Rp(rx, rx && jE && "board" === jx.kind);
      if (!rx || !cx) return ex && mx(!1), null;
      const SE = Zx > Px && Px <= 700,
        GE = !SE && Zx <= 420,
        uE = "gift" === vE ? (0, mc.j)(px.recipient) : null,
        aE = null !== nx,
        RE = "gift" === vE ? {
          name: uE,
          cosmetics: px.recipientCosmetics,
          gift: !0
        } : {
          name: Tx && ox.getPlayerName() || null,
          cosmetics: ox.getPlayerCosmetics(),
          gift: !1
        };

      function tE(xx, Ex) {
        (0, zE.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${Ex?"gift":"self"}:${xx}`
        }), Ex && (px.recordGift(Ex.name, xx), AE(Ex))
      }

      function AE(xx) {
        (0, Lc.f)({
          name: xx.name,
          cosmetics: xx.cosmetics
        }), Sx(gp), gx((Ex => {
          var Hx;
          return {
            name: xx.name,
            seq: (null !== (Hx = null === Ex || void 0 === Ex ? void 0 : Ex.seq) && void 0 !== Hx ? Hx : 0) + 1
          }
        }))
      }
      async function bE(xx) {
        var Ex, Hx;
        if (zx.current) return;
        Xx(null), lx(null);
        const Kx = "gift" === vE ? {
          name: (0, mc.j)(px.recipient),
          cosmetics: px.recipientCosmetics
        } : null;
        if (Kx && !Kx.name) return void sx();
        const rx = "superRank" === xx ? (0, ix.s)(Date.now()).id : (0, yc.d)(xx),
          vx = (0, kE.j)();
        zx.current = !0;
        const Bx = await (0, Jc.h)(rx, null !== (Ex = null === Kx || void 0 === Kx ? void 0 : Kx.name) && void 0 !== Ex ? Ex : null, Ux.f, vx);
        if (zx.current = !1, !Bx) return;
        wx(xx);
        const ox = await HE.premiumCurrencyWalletStore.purchase(rx, null !== (Hx = null === Kx || void 0 === Kx ? void 0 : Kx.name) && void 0 !== Hx ? Hx : null, Bx, vx);
        if (wx(null), ox) return ox === Uc.d.rankTierNotSold && (0, PE.c)(rx), void Xx(ox);
        tE(xx, Kx), Kx ? (0, ec.j)(Bx) : (0, CT.d)(rx)
      }
      const QE = Bx()("Store", {
        StoreGift: "gift" === vE,
        StorePortrait: SE,
        StoreCompact: GE
      });
      let nE = null;
      if ("pack" === jx.kind) {
        const xx = jx.pack,
          Ex = BE.packs.find((Ex => Ex.pack === xx)),
          Hx = "error" === px.recipient.status ? px.recipient.error : null,
          Kx = null !== Fx && void 0 !== Fx ? Fx : Hx;
        nE = (0, hx.jsx)("div", {
          ref: Jx,
          className: "CosmeticShopContainer",
          children: (0, hx.jsx)(Mc.b, {
            pack: xx,
            onBack: () => {
              Sx(gp)
            },
            onPurchased: () => {
              tE(xx, null)
            },
            giftCta: Ex && (0, hx.jsx)(ET.h, {
              state: "gift" === vE ? Ex.state : "needsRecipient",
              item: xx,
              price: (wE = xx, "superRank" === wE ? (0, ix.s)(Date.now()).price : (0, yc.g)(wE)),
              busy: aE,
              onAct: () => {
                bE(xx)
              },
              onNeedRecipient: () => {
                Lx.current ? Lx.current.focus() : (Sx(gp), sx())
              },
              highlight: Ix === xx
            }),
            giftNote: Kx && vx(Kx),
            recipientInput: (0, hx.jsx)(xT.e, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: vx("socialBar:enterPlayerName"),
              giftRecipient: px,
              inputRef: Lx,
              text: px.query
            }),
            onBuyForYourself: px.clear,
            ownedPacks: rE,
            startAsGift: "gift" === vE,
            highlightCta: Ix === xx
          }, xx)
        })
      }
      var wE;
      "superRank" === jx.kind && null !== BE.superRank && (nE = (0, hx.jsx)("div", {
        ref: Jx,
        className: Bx()(QE, "StoreDetailView"),
        children: (0, hx.jsx)(iT, {
          state: BE.superRank.state,
          daysLeft: BE.superRankDaysLeft,
          wearer: RE,
          mode: vE,
          giftName: uE,
          busy: aE,
          highlight: "superRank" === Ix,
          purchaseError: Fx,
          onBack: () => {
            Sx(gp)
          },
          onChooseRecipient: () => {
            Sx(gp), sx()
          },
          onAct: () => {
            bE("superRank")
          }
        })
      }));
      const DE = null === nE;
      return DE && !ex && mx(!0), DE || ex ? (0, hx.jsxs)(hx.Fragment, {
        children: [nE, (0, hx.jsxs)("div", {
          ref: Mx,
          className: QE,
          style: DE ? void 0 : Vp,
          onScroll: xx => {
            DE && (Wx.current = xx.currentTarget.scrollTop)
          },
          children: [(0, hx.jsx)("div", {
            className: "StoreTopRow",
            children: (0, hx.jsx)(sc.d, {
              selfName: Tx ? ox.getPlayerName() : "",
              giftRecipient: px,
              suggestionsVersion: null !== (Ex = null === qx || void 0 === qx ? void 0 : qx.seq) && void 0 !== Ex ? Ex : 0,
              pulseSignal: DE ? bx : 0,
              disabled: aE || !Tx
            })
          }), qx && (0, hx.jsxs)(WE.b, {
            level: 3,
            className: "StoreNotice StoreNoticeGiftSent",
            onClick: () => {
              gx(null)
            },
            children: [(0, hx.jsx)(kc.e, {
              showSignal: qx.seq
            }), mc.e, " ", vx("store:giftSent", {
              name: qx.name
            })]
          }, qx.seq), !qx && Fx && (0, hx.jsx)("div", {
            className: "StoreNotice StoreNoticeError",
            children: vx(Fx)
          }), jE && YE.claimFailed, (0, hx.jsx)(mT, {
            layout: BE,
            hidden: !DE,
            mountAtOnce: null !== Ox.current,
            bundleGift: "gift" === vE ? {
              recipientName: uE,
              lookingUp: "pending" === px.recipient.status,
              busy: aE,
              onNeedRecipient: sx,
              onSent: xx => {
                (0, zE.reportAnalyticsClick)({
                  id: "store.purchase_done",
                  value: "gift:superGems"
                }), AE({
                  name: xx,
                  cosmetics: px.recipientCosmetics
                })
              }
            } : null,
            superRankTotalDays: (0, mc.u)(KE),
            busy: aE,
            highlightItem: Ix,
            onOpen: function(xx) {
              (0, zE.reportAnalyticsClick)({
                id: "store.item_open",
                value: xx
              }), Sx((0, kE.g)(xx))
            },
            onAct: bE,
            onNeedRecipient: sx,
            dailyDropTile: jE && YE.tile,
            rankWearer: RE,
            portrait: SE,
            dealBanner: "self" === vE && null !== xE && (0, hx.jsx)(wp, {
              view: xE,
              highlight: Ix,
              scrollSignal: yx,
              onScrolledIntoView: () => {
                kx(0)
              }
            })
          }), YE.reveal]
        })]
      }) : nE
    }));
    var yp = Hx(4346),
      Up = Hx(11570),
      kp = Hx(11321),
      Mp = Hx(5227),
      Jp = Hx(2858),
      ep = Hx(1670),
      mp = Hx(4940),
      Lp = Hx(5070),
      Op = Hx(4944),
      Wp = Hx(5098),
      ip = Hx(5083),
      zp = Hx(5129),
      Np = Hx(4963),
      Cp = Hx(3966),
      sp = Hx(2817),
      xh = Hx(2908),
      Eh = Hx(2496),
      Hh = Hx(5054),
      Kh = Hx(5050),
      rh = Hx(2957),
      vh = Hx(1220),
      Bh = Hx(5175),
      oh = Hx(1131);

    function fh(xx) {
      let {
        friends: Ex,
        loading: Hx,
        followsLeader: Kx,
        showHiddenLocationWarning: rx
      } = xx;
      const {
        t: vx
      } = (0, fx.J)(), {
        userContext: Bx
      } = (0, dx.c)();
      return (0, hx.jsxs)(Bh.e, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [rx && (0, hx.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, hx.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, hx.jsx)(ox.c, {
              name: "info-circle"
            })
          }), (0, hx.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: vx("socialBar:locationIsHidden")
          })]
        }), (0, hx.jsx)(ip.e, {
          label: (0, hx.jsxs)(hx.Fragment, {
            children: [(0, hx.jsx)(ox.c, {
              name: Eh.e
            }), " ", vx("socialBar:friends")]
          }),
          meta: (0, hx.jsxs)(hx.Fragment, {
            children: [Ex.length, Ex.length >= (0, Cx.d)(Bx.getPlayerRanks()) && (0, hx.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: vx("socialBar:limitReached")
            })]
          })
        }), Hx && (0, hx.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, hx.jsx)(nx.d, {})
        }), !Hx && 0 === Ex.length && (0, hx.jsx)("div", {
          className: "SocialMenuEmpty",
          children: vx("socialBar:noFriends")
        }), !Hx && Ex.length > 0 && (0, hx.jsx)("div", {
          className: "PlayerRows",
          children: (0, hx.jsx)(bo.d, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [Ex],
            children: Ex.map(((xx, Hx) => (0, hx.jsx)(Op.e, {
              playerSocialPreview: xx,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: xx => {
                QE.c.removeFriendFromState(xx)
              },
              zIndex: Ex.length - Hx,
              children: (0, hx.jsx)(Op.b, {
                friend: xx,
                followsLeader: Kx,
                analyticsSurface: "social_menu"
              })
            }, `${xx.name}_${xx.isError}`)))
          })
        })]
      })
    }

    function ch(xx) {
      let {
        show: Ex
      } = xx;
      return Ex ? (0, hx.jsx)(Th, {}) : null
    }

    function Th() {
      const {
        t: xx
      } = (0, fx.J)(), {
        followsLeader: Ex,
        partyInformation: Hx
      } = (0, Jp.n)(), {
        loading: rx,
        friends: vx,
        requests: cx,
        invites: Px,
        sameNetwork: Zx
      } = (0, QE.j)(), {
        hideSocialLocationFrom: jx
      } = (0, Dx.j)(["hideSocialLocationFrom"]), Yx = vh.l && (0, Cx.l)(jx), [Sx, dx] = (0, Kx.useState)(rh.k);
      (0, Kx.useEffect)((() => {
        (0, rh.e)()
      }), []);
      const Gx = cx.map((xx => xx.name)),
        {
          state: ux,
          recentRequesters: ax
        } = (0, Np.o)(),
        Rx = new Map([...("loaded" === ux.status ? ux.recentPlayers : []).map((xx => [xx.preview.name, xx])), ...ax.map((xx => [xx.name, xx]))]),
        tx = (0, oh.h)("(min-width: 600px) and (orientation: landscape)") && (0, px.i)(),
        Ax = (0, hx.jsxs)(hx.Fragment, {
          children: [(0, hx.jsxs)(Bh.e, {
            className: "SocialMenuBox SocialMenuParty",
            children: [(0, hx.jsx)(ip.e, {
              label: xx("socialBar:party")
            }), (0, hx.jsx)(mp.e, {}), (0, hx.jsx)(Lp.c, {
              title: xx("socialBar:inviteFriendsToParty"),
              players: (0, Lp.j)(vx, Hx),
              areFriends: !0,
              surface: "party_box",
              shownBeforeMore: 3
            })]
          }), vh.l && !rx && Zx.length > 0 && (0, hx.jsxs)(Bh.e, {
            className: "SocialMenuBox SocialMenuSameNetwork",
            children: [(0, hx.jsx)(ip.e, {
              label: (0, hx.jsxs)(hx.Fragment, {
                children: [(0, hx.jsx)(ox.c, {
                  name: "wifi"
                }), " ", xx("socialBar:sameNetwork")]
              }),
              meta: Zx.length
            }), (0, hx.jsx)(Wp.e, {
              players: Zx,
              friends: vx,
              followsLeader: Ex
            })]
          })]
        }),
        bx = (0, hx.jsx)(fh, {
          friends: vx,
          loading: rx,
          followsLeader: Ex,
          showHiddenLocationWarning: Yx
        });
      return (0, hx.jsx)("div", {
        className: "SocialMenu",
        children: (0, hx.jsxs)("div", {
          className: Bx()("SocialMenuInner", {
            SocialMenuFriendsOwnColumn: tx
          }),
          children: [tx && (0, hx.jsx)("div", {
            className: "SocialMenuColumn",
            children: bx
          }), (0, hx.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [tx && Ax, (0, hx.jsxs)(Bh.e, {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, hx.jsx)(ip.e, {
                label: xx("socialBar:addFriend")
              }), (0, hx.jsx)(Kh.c, {
                analyticsValue: "social_menu"
              }), (0, hx.jsx)(Hh.d, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), Px.length > 0 && (0, hx.jsxs)(Bh.e, {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, hx.jsx)(ip.e, {
                label: xx("socialBar:invites"),
                meta: Px.length
              }), Px.map((Ex => (0, hx.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, hx.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, hx.jsx)(Cp.d, {
                    invite: Ex
                  })
                }), (0, hx.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, hx.jsx)(Cp.g, {
                    invite: Ex
                  })
                }), (0, hx.jsx)(Tx.m, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, sp.f)(Ex)
                  },
                  analyticsClick: (0, sp.g)(Ex, !0, "social_menu"),
                  children: "playRequest" === Ex.destination.kind ? xx("general:accept") : xx("general:join")
                }), (0, hx.jsx)(ep.g, {
                  tooltipInner: (0, hx.jsx)(hx.Fragment, {
                    children: xx("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, hx.jsx)(Tx.i, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === Sx || void 0 === Sx ? void 0 : Sx.kind) && Sx.inviteId === Ex.id,
                    onClick: () => {
                      QE.c.declineInvite(Ex.id)
                    },
                    analyticsClick: (0, sp.g)(Ex, !1, "social_menu"),
                    children: (0, hx.jsx)(ox.c, {
                      name: "xmark"
                    })
                  })
                })]
              }, Ex.id)))]
            }), (0, hx.jsxs)(Bh.e, {
              className: Bx()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !rx && 0 === cx.length
              }),
              children: [(0, hx.jsx)(ip.e, {
                label: (0, hx.jsxs)(hx.Fragment, {
                  children: [(0, hx.jsx)(ox.c, {
                    name: Eh.i
                  }), " ", xx("socialBar:requests")]
                }),
                meta: (0, hx.jsxs)(hx.Fragment, {
                  children: [cx.length, cx.length === Cx.t && (0, hx.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: xx("socialBar:limitReached")
                  })]
                })
              }), rx && (0, hx.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, hx.jsx)(nx.d, {})
              }), !rx && 0 === cx.length && (0, hx.jsx)("div", {
                className: "SocialMenuEmpty",
                children: xx("socialBar:noFriendRequests")
              }), !rx && cx.length > 0 && (0, hx.jsx)("div", {
                className: "PlayerRows",
                children: (0, hx.jsx)(bo.d, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [cx],
                  children: cx.map(((Ex, Hx) => {
                    const Kx = Rx.get(Ex.name);
                    return (0, hx.jsxs)(Op.e, {
                      playerSocialPreview: Ex,
                      zIndex: cx.length - Hx,
                      padDefaultFocus: (0, rh.i)(Sx, Ex.name, Hx),
                      status: Kx && (0, hx.jsx)(zp.e, {
                        gameNameWithVariation: Kx.gameNameWithVariation,
                        isPrivateLobby: Kx.isPrivateLobby
                      }),
                      children: [(0, hx.jsx)(ep.g, {
                        tooltipInner: (0, hx.jsx)(hx.Fragment, {
                          children: xx("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, hx.jsx)(Tx.f, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            dx((0, rh.f)(Gx, Hx)), (0, xh.h)(Ex.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, hx.jsx)(ox.c, {
                            name: "check"
                          })
                        })
                      }), (0, hx.jsx)(ep.g, {
                        tooltipInner: (0, hx.jsx)(hx.Fragment, {
                          children: xx("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, hx.jsx)(Tx.i, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            dx((0, rh.f)(Gx, Hx)), (0, xh.h)(Ex.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, hx.jsx)(ox.c, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${Ex.name}_${Ex.isError}`)
                  }))
                })
              })]
            }), (0, hx.jsx)(zp.l, {})]
          }), !tx && (0, hx.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [Ax, bx]
          })]
        })
      })
    }
    var ph = Hx(4926),
      hh = Hx(4253),
      Ph = Hx(4731),
      Zh = Hx(2959),
      jh = Hx(4888),
      Yh = Hx(1900);
    let Sh = null,
      dh = 0;
    var Gh = Hx(37593),
      uh = Hx(1382),
      ah = Hx(4714);

    function Rh(xx) {
      let {
        count: Ex,
        claiming: Hx
      } = xx;
      const {
        t: Kx
      } = (0, fx.J)();
      return 0 === Ex ? null : (0, hx.jsx)(Tx.m, {
        className: "SeasonPassClaimAllButton",
        loading: Hx,
        onClick: () => {
          aB.c.claimAll().catch((xx => {
            console.error("Failed to claim all season pass rewards", xx)
          }))
        },
        children: Kx("seasonPass:claimAll", {
          count: Ex
        })
      })
    }

    function th(xx) {
      let {
        view: Ex,
        claiming: Hx,
        tabs: Kx
      } = xx;
      const {
        t: rx
      } = (0, fx.J)(), {
        userContext: vx
      } = (0, dx.c)(), {
        config: cx,
        state: Tx,
        tier: px,
        xpIntoTier: Px,
        xpForNextTier: Zx,
        placeholder: jx
      } = Ex, Yx = Date.now(), Sx = (0, jh.u)(Ex, Yx), Gx = px >= cx.tierCount, ux = !jx && Sx && !Gx && Zx > 0, ax = Zx > 0 && !Gx ? Math.min(100, Px / Zx * 100) : 100, Rx = (0, jh.j)(Ex, Yx);
      return (0, hx.jsxs)("header", {
        className: Bx()("SeasonPassHeader", {
          SeasonPassHeaderWithTabs: null !== Kx
        }),
        children: [(0, hx.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, hx.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, hx.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: rx("seasonPass:titleSeason", {
                season: (0, uT.D)(rx, Tx.seasonId)
              })
            }), (0, hx.jsx)(ep.d, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, hx.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, hx.jsx)("li", {
                  children: rx("seasonPass:infoEarnXp", {
                    xp: Gh.c
                  })
                }), (0, hx.jsx)("li", {
                  children: rx("seasonPass:infoTiers", {
                    xp: cx.xpPerTier,
                    tiers: cx.tierCount
                  })
                }), (0, hx.jsx)("li", {
                  children: rx("seasonPass:infoTracks")
                }), (0, hx.jsx)("li", {
                  children: rx("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, hx.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, hx.jsx)(ox.c, {
              name: "hourglass"
            }), " ", Sx ? rx("seasonPass:endsIn", {
              time: (0, ah.c)((Ex.endsAtMs - Yx) / 6e4)
            }) : (0, uT.b)(Ex.claimEndsAtMs, rx, Yx)]
          })]
        }), (0, hx.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, hx.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, hx.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: rx("seasonPass:tier"),
              "aria-label": jx ? void 0 : `${rx("seasonPass:tier")} ${px}`,
              children: !jx && px
            }), (0, hx.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": jx ? void 0 : Math.round(ax),
              "aria-busy": jx,
              children: [(0, hx.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${ax}%`
                }
              }), (0, hx.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!jx && Gx && rx("seasonPass:passComplete"), ux && rx("seasonPass:xpProgress", {
                  xp: Px,
                  xpForNextTier: Zx
                })]
              })]
            }), ux && (0, hx.jsxs)(hx.Fragment, {
              children: [(0, hx.jsx)(ox.c, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, hx.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: px + 1
              })]
            })]
          }), (0, hx.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [Sx && !Gx && Rx && (0, hx.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, hx.jsx)(ox.c, {
                name: "angles-up"
              }), " ", rx("seasonPass:xpBoostActive", {
                multiplier: Rx.multiplier,
                time: (0, ah.c)(Math.ceil((Rx.endsAtMs - Yx) / 6e4))
              })]
            }), Sx && !Gx && !Rx && (0, hx.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: rx("seasonPass:playToEarn")
            }), vx.type === uh.d.ANONYMOUS && (0, hx.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: rx("seasonPass:logInToKeep")
            })]
          })]
        }), (0, hx.jsx)(Rh, {
          count: Ex.claimable.length,
          claiming: Hx
        }), null !== Kx && (0, hx.jsx)(yv.d, {
          className: "SeasonPassHeaderTabs",
          ariaLabel: rx("seasonPass:title"),
          options: [{
            value: "pass",
            label: rx("seasonPass:passTab")
          }, {
            value: "gifting",
            label: `\ud83c\udf81 ${rx("seasonPass:giftingTab")}`
          }],
          value: Kx.value,
          onChange: Kx.onChange,
          padTabs: "2"
        })]
      })
    }
    var Ah = Hx(4752),
      bh = Hx(4640),
      Qh = Hx(37567),
      nh = Hx(720);
    var wh = Hx(4761),
      Dh = Hx(1505),
      Fh = Hx(4550),
      Xh = Hx(4596),
      qh = Hx(6127),
      gh = Hx(37602),
      Vh = Hx(4278),
      Ih = Hx(4280);

    function lh(xx) {
      let {
        reward: Ex
      } = xx;
      const {
        t: Hx
      } = (0, fx.J)(), {
        userContext: Kx
      } = (0, dx.c)(), rx = (0, Sx.e)(), vx = Kx.getOwnedCosmeticPacks(), Bx = (0, uT.r)(Ex);
      if ("cosmetic" !== Ex.kind || null === Ex.pack || !vx.includes(Ex.pack) || null === Bx) return null;
      const cx = function(xx, Ex, Hx) {
        if (0 === Object.keys(Hx.cosmetics).length) return null === Hx.emote ? null : (0, Vh.s)(xx).includes(Hx.emote) ? [] : [
          ["emote", (0, Vh.j)(xx, Hx.emote)]
        ];
        const Kx = (0, Ih.d)(xx.dailyDrop, Ex);
        return (0, Vh.n)(Hx.cosmetics, xx.getPlayerCosmetics(), Ex, ((xx, Ex) => (0, Ih.h)(Kx, xx, Ex)))
      }(Kx, vx, Bx);
      if (null === cx) return null;
      const px = 0 === cx.length;
      return (0, hx.jsxs)(Tx.f, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: px,
        onClick: () => {
          (0, gh.d)(Kx, cx), rx()
        },
        children: [px && (0, hx.jsx)(ox.c, {
          name: "check"
        }), Hx(px ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    Hx(4876);

    function yh(xx, Ex, Hx, Kx, rx) {
      const vx = (0, hx.jsxs)(hx.Fragment, {
        children: [(0, hx.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, hx.jsx)(Ah.d, {
            reward: Hx
          })
        }), (0, hx.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, hx.jsx)("b", {
            children: xx("seasonPass:skipCardTitle", {
              tier: Kx
            })
          }), (0, hx.jsx)("span", {
            children: xx("seasonPass:skipCardDetail", {
              reward: (0, uT.k)(Hx, xx, Ex)
            })
          })]
        })]
      });
      return (0, Jc.j)(xx("seasonPass:skipTitle"), vx, rx, "seasonPassSkip")
    }
    async function Uh(xx, Ex) {
      const Hx = await aB.c.skipToTier(xx, Ex);
      return HE.premiumCurrencyWalletStore.refresh(), null === Hx && (0, zE.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${xx}:${Ex}`
      }), Hx
    }
    var kh = Hx(4873);

    function Mh(xx, Ex) {
      (0, ZE.usePurchasesAllowed)(), (0, PE.h)();
      const Hx = Ex && (0, HT.f)(Wx.g.id, Date.now());
      return (0, Co.l)() && (!xx || Hx)
    }

    function Jh(xx) {
      let {
        waitingCount: Ex,
        hasHyperRank: Hx,
        accruing: Kx
      } = xx;
      const {
        t: rx
      } = (0, fx.J)(), vx = Mh(Hx, Kx), ox = Kx && (0, HT.f)(Wx.g.id, Date.now()), cx = (0, kh.e)(vx && ox);
      if (!vx) return null;
      const px = () => {
          (0, ME.b)({
            productId: yc.l.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        Px = Bx()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: cx
        });
      return Hx ? (0, hx.jsxs)("div", {
        className: Px,
        children: [(0, hx.jsxs)(Tx.y, {
          className: "SeasonPassHyperUpsellButton",
          onClick: px,
          children: [mc.e, " ", rx("homePage:giftHyperRank")]
        }), cx && (0, hx.jsx)(kh.d, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, hx.jsxs)("div", {
        className: Px,
        children: [Ex > 0 && (0, hx.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === Ex ? rx("seasonPass:hyperRewardWaiting") : rx("seasonPass:hyperRewardsWaiting", {
            count: Ex
          })
        }), (0, hx.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, hx.jsxs)(Tx.y, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              eh("seasonPass")
            },
            children: [(0, hx.jsx)(zo.e, {}), " ", rx("homePage:getHyperRank")]
          }), Ex > 0 && (0, hx.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: Ex
          })]
        }), ox && (0, hx.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, hx.jsxs)(Tx.ab, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: rx("homePage:giftHyperRank"),
            onClick: px,
            children: [mc.e, cx ? (0, hx.jsxs)(hx.Fragment, {
              children: [(0, hx.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", rx("homePage:giftHyperRank")]
              }), (0, hx.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", rx("general:gift")]
              })]
            }) : (0, hx.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", rx("general:gift")]
            })]
          }), cx && (0, hx.jsx)(kh.d, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function eh(xx) {
      (0, HT.f)(Wx.g.id, Date.now()) ? (0, ME.b)({
        productId: yc.l.id,
        start: "me",
        source: xx
      }) : (0, kE.t)({
        mode: "self",
        source: xx,
        openItem: "superRank"
      })
    }

    function mh(xx) {
      let {
        reward: Ex,
        rewardKey: Hx,
        tileState: rx,
        claiming: vx,
        hasHyperRank: Bx,
        skipPrice: cx,
        confirmedSkipPrice: px,
        boostChoice: Px,
        onClaim: Zx,
        closePreview: jx,
        reopenPreview: Yx
      } = xx;
      const {
        t: Sx,
        selectedLanguage: dx
      } = (0, fx.J)(), Gx = (0, ZE.usePurchasesAllowed)(), [ux, ax] = (0, Kx.useState)(!1), [Rx, tx] = (0, Kx.useState)(null), Ax = (0, Kx.useRef)(!1), bx = (0, Kx.useRef)(!0), Qx = (0, Kx.useRef)(Hx);
      Qx.current = Hx;
      const {
        tier: nx
      } = Hx;
      (0, Kx.useEffect)((() => (bx.current = !0, () => {
        bx.current = !1
      })), []), (0, Kx.useEffect)((() => {
        null === px || Ax.current || (Ax.current = !0, ax(!0), Uh(nx, px).then((xx => {
          bx.current ? (ax(!1), tx(xx)) : null !== xx && kH.l.showMessage({
            translationKey: xx
          })
        })))
      }), [px, nx]);
      return (0, hx.jsxs)(hx.Fragment, {
        children: [(0, hx.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === rx && (0, hx.jsx)(lh, {
            reward: Ex
          }), "claimable" === rx && (0, hx.jsx)(Tx.m, {
            loading: vx,
            padDefaultFocus: !0,
            onClick: () => {
              Zx(Px ? "use" : void 0)
            },
            children: Sx(Px ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== cx || ux) && (0, hx.jsx)(Tx.m, {
            className: "SeasonPassRewardPreviewSkip",
            loading: ux,
            padDefaultFocus: !0,
            onClick: () => {
              null !== cx && (async xx => {
                jx();
                const Hx = await yh(Sx, dx.code, Ex, nx, xx);
                Yx(Hx ? xx : null)
              })(cx)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${nx}:${cx}`
            },
            children: (0, hx.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [Sx("seasonPass:skipToTier", {
                tier: nx
              }), (0, hx.jsx)("span", {
                children: "\xb7"
              }), (0, hx.jsx)(Dp.c, {
                amount: null !== cx && void 0 !== cx ? cx : px
              })]
            })
          }), !Bx && Gx && (0, hx.jsxs)(Tx.y, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              jx(), eh("seasonPassLocked")
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: "cosmetic" === Ex.kind ? Ex.id : Ex.kind
            },
            children: [(0, hx.jsx)(zo.e, {}), " ", Sx("homePage:getHyperRank")]
          })]
        }), "claimable" === rx && Px && (0, hx.jsxs)(Hp.b, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: vx,
          onClick: () => {
            const xx = Hx;
            Zx("save").then((Ex => {
              const Hx = Qx.current;
              Ex && bx.current && Hx.tier === xx.tier && Hx.track === xx.track && jx()
            }))
          },
          children: [(0, hx.jsx)(qh.e, {}), Sx("seasonPass:saveForLater")]
        }), null !== Rx && (0, hx.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, hx.jsx)(ox.c, {
            name: "triangle-exclamation"
          }), " ", Sx(Rx)]
        })]
      })
    }
    var Lh = Hx(4902);
    let Oh = null;

    function Wh(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      ih((0, hx.jsx)(Ch, {
        reward: xx,
        rewardKey: Ex,
        confirmedSkipPrice: Hx
      }))
    }

    function ih(xx) {
      const Ex = EE.NotificationProvider.showCustomPopup({
        body: xx
      });
      Oh = Ex, Ex.getResult().finally((() => {
        Oh === Ex && (Oh = null)
      }))
    }

    function zh() {
      var xx;
      null === (xx = Oh) || void 0 === xx || xx.tearDownNotification()
    }
    const Nh = {
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function Ch(xx) {
      var Ex;
      let {
        reward: Hx,
        rewardKey: rx,
        confirmedSkipPrice: vx
      } = xx;
      const {
        t: cx,
        selectedLanguage: Tx
      } = (0, fx.J)(), {
        userContext: px
      } = (0, dx.c)(), Px = (0, aB.e)("listen"), Zx = "loaded" === Px.status ? Px.view : null, jx = (0, uT.x)(Hx), Yx = (0, Kx.useMemo)((() => null === jx ? (0, uT.r)(Hx) : null), [Hx, jx]), {
        tier: Sx,
        track: Gx
      } = rx, ux = null !== Zx && Sx === Zx.config.tierCount, ax = null !== (Ex = null === Zx || void 0 === Zx ? void 0 : Zx.tileState(rx)) && void 0 !== Ex ? Ex : null, Rx = (0, wh.g)((0, uT.o)(Hx)), tx = (0, Lh.w)();
      return (0, hx.jsxs)("div", {
        className: Bx()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${Gx}`, {
          SeasonPassRewardPreviewFinal: ux
        }),
        children: [(0, hx.jsx)(Dh.e, {
          children: (0, uT.k)(Hx, cx, Tx.code)
        }), (0, hx.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, hx.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: cx("seasonPass:previewTier", {
              tier: Sx
            })
          }), (0, hx.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === Gx ? (0, hx.jsx)(zo.e, {}) : (0, hx.jsx)(ox.c, {
              name: "star"
            }), cx("hyper" === Gx ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), ux && (0, hx.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: cx("seasonPass:finalReward")
          })]
        }), (0, hx.jsxs)("div", {
          className: Bx()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== Rx.src
          }),
          style: null !== Rx.src ? {
            "--previewGameArt": `url("${Rx.src}")`
          } : void 0,
          children: [null !== jx && (0, hx.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, hx.jsx)(Fh.e, {
              profileEffect: jx,
              name: px.getPlayerName(),
              cosmetics: px.getPlayerCosmetics()
            })
          }), null !== Yx && (0, hx.jsx)(EP, {
            outfit: Yx
          }), null === jx && null === Yx && (0, hx.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, hx.jsx)(Ah.d, {
              reward: Hx
            })
          })]
        }), null !== Zx && null !== ax && "empty" !== ax && (0, hx.jsxs)(hx.Fragment, {
          children: [(0, hx.jsxs)("div", {
            className: Bx()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${ax}`),
            children: [(0, hx.jsx)(ox.c, {
              name: Nh[ax]
            }), sh(cx, Zx, rx, ax, "superGemBonus" === Hx.kind)]
          }), (0, hx.jsx)(mh, {
            reward: Hx,
            rewardKey: rx,
            tileState: ax,
            claiming: "loaded" === Px.status && Px.claimingKeys.has((0, jh.w)(rx)),
            hasHyperRank: Zx.state.hasHyperRank,
            skipPrice: (0, jh.u)(Zx) && ("free" === Gx || Zx.state.hasHyperRank) ? (0, Ph.i)(Zx.config, Zx.state.xp, Sx) : null,
            confirmedSkipPrice: vx,
            boostChoice: (0, jh.v)(Hx, Zx, tx),
            onClaim: xx => aB.c.claim(rx, xx),
            closePreview: zh,
            reopenPreview: xx => {
              Wh(Hx, rx, xx)
            }
          })]
        })]
      })
    }

    function sh(xx, Ex, Hx, Kx, rx) {
      let {
        tier: vx,
        track: Bx
      } = Hx;
      const ox = "hyper" === Bx && !Ex.state.hasHyperRank;
      switch (Kx) {
        case "claimed":
          return xx("seasonPass:claimed");
        case "claimable":
          return xx(rx ? "superGemBonuses:previewClaimable" : "seasonPass:previewClaimable");
        case "needsHyper":
          return xx("seasonPass:previewNeedsHyper");
        default:
          return (0, jh.u)(Ex) ? xx(ox ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: vx
          }) : xx("seasonPass:seasonOver")
      }
    }

    function xP(xx) {
      return void 0 !== xx && !((Ex = xx).endsWith("_none") || Ex === nh.f);
      var Ex
    }

    function EP(xx) {
      let {
        outfit: Ex
      } = xx;
      const {
        userContext: Hx
      } = (0, dx.c)(), rx = (0, Kx.useRef)(null), {
        previewEmote: vx,
        playEmote: Bx
      } = (0, Xh.e)(), ox = Ex.emote;
      return (0, hx.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, hx.jsx)(Kx.Suspense, {
          fallback: (0, hx.jsx)(nx.d, {}),
          children: (0, hx.jsx)(bT.d, {
            ref: rx,
            framing: "showcase",
            forcedCosmetics: Ex.cosmetics,
            turntableFromYaw: xP(Ex.cosmetics.cape) || xP(Ex.cosmetics.back) ? Qh.c.showcase.yaw : null,
            JB: vx.id,
            emotePlaySeq: vx.seq,
            onReady: () => {
              var xx, Ex;
              null === (xx = rx.current) || void 0 === xx || xx.resetCamera(), null === (Ex = rx.current) || void 0 === Ex || Ex.setAllCosmetics(Hx.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== ox && Bx(ox)
            }
          })
        })
      })
    }

    function HP(xx) {
      let {
        view: Ex
      } = xx;
      const {
        t: Hx,
        selectedLanguage: rx
      } = (0, fx.J)(), {
        config: vx,
        state: Bx
      } = Ex, ox = vx.tierCount, cx = (0, jh.u)(Ex) ? (0, Ph.i)(vx, Bx.xp, ox) : null, [px, Px] = (0, Kx.useState)(null), Zx = (0, Kx.useRef)(!0);
      if ((0, Kx.useEffect)((() => (Zx.current = !0, () => {
          Zx.current = !1
        })), []), null === cx && null === px) return null;
      return (0, hx.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, hx.jsx)(ep.g, {
          tooltipInner: (0, hx.jsx)("div", {
            className: "CircleInfoTooltip",
            children: Hx(Bx.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, hx.jsx)(Tx.m, {
            loading: null !== px,
            onClick: () => {
              null !== cx && null === px && (async xx => {
                const Ex = (0, Ph.h)(vx, {
                  tier: ox,
                  track: Bx.hasHyperRank ? "hyper" : "free"
                });
                if (!await yh(Hx, rx.code, Ex, ox, xx)) return;
                Px(xx);
                const Kx = await Uh(ox, xx);
                Zx.current && Px(null), null !== Kx && kH.l.showMessage({
                  translationKey: Kx
                })
              })(cx)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${ox}:${cx}`
            },
            children: (0, hx.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [Hx("seasonPass:unlockAll"), (0, hx.jsx)("span", {
                children: "\xb7"
              }), (0, hx.jsx)(Dp.c, {
                amount: null !== cx && void 0 !== cx ? cx : px
              })]
            })
          })
        })
      })
    }
    var KP = Hx(37610),
      rP = Hx(6577);
    const vP = {
      display: "none"
    };

    function BP(xx) {
      const [Ex, Hx] = (0, Kx.useState)({
        show: xx,
        key: 0,
        hiddenKeys: []
      });
      Ex.show !== xx && Hx(xx ? {
        ...Ex,
        show: xx
      } : {
        show: xx,
        key: Ex.key + 1,
        hiddenKeys: [...Ex.hiddenKeys, Ex.key]
      });
      const rx = Ex.hiddenKeys.length > 0;
      return (0, Kx.useEffect)((() => {
        if (rx) return (0, ic.e)((() => {
          Hx((xx => ({
            ...xx,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: 2e3
        })
      }), [rx]), xx ? {
        keys: [...Ex.hiddenKeys, Ex.key],
        shownKey: Ex.key
      } : {
        keys: Ex.hiddenKeys,
        shownKey: null
      }
    }

    function oP(xx) {
      var Ex, Hx;
      let {
        view: rx,
        claimingKeys: vx,
        hyperWaitingCount: ox,
        onClaim: cx,
        hidden: Tx = !1
      } = xx;
      const {
        t: px
      } = (0, fx.J)(), Px = (0, Kx.useRef)(null), Zx = (0, Kx.useRef)(null);
      (0, RT.b)(Zx);
      const {
        config: jx,
        tier: Yx,
        xpIntoTier: Sx,
        xpForNextTier: Gx,
        state: ux
      } = rx, ax = (0, dx.c)().userContext.getOwnedCosmeticPacks(), Rx = (0, jh.u)(rx), tx = Mh(ux.hasHyperRank, Rx), Ax = (0, Kx.useRef)(!1);
      (0, Kx.useLayoutEffect)((() => {
        rx.placeholder || (Ax.current = !1)
      }), [rx.placeholder]);
      const bx = null !== (Ex = null === (Hx = rx.claimable[0]) || void 0 === Hx ? void 0 : Hx.tier) && void 0 !== Ex ? Ex : Math.min(Yx + 1, jx.tierCount),
        {
          drawn: Qx,
          allDrawn: nx,
          show: wx,
          showAll: Dx
        } = (0, rP.i)(jx.tierCount, fP, Tx),
        Fx = (0, Kx.useRef)(null);
      (0, Kx.useLayoutEffect)((() => {
        const xx = Px.current;
        if (!Ax.current) {
          const Ex = xx.querySelector(`[data-tier="${bx}"]`).getBoundingClientRect(),
            Hx = xx.getBoundingClientRect();
          xx.scrollLeft += Ex.left - Hx.left - .3 * xx.clientWidth, xx.scrollTop += Ex.top - Hx.top - .3 * xx.clientHeight, Fx.current = {
            left: xx.scrollLeft,
            top: xx.scrollTop
          }
        }
        nx || wx((0, rP.b)(xx, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [bx, rx.placeholder]), (0, Kx.useLayoutEffect)((() => {
        if (nx) return;
        const xx = Px.current;
        return (0, rP.e)(xx, (() => {
          wx((0, rP.b)(xx, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [nx, wx]), (0, Kx.useEffect)((() => {
        const xx = Px.current;

        function Ex(Ex) {
          Ax.current = !0, Math.abs(Ex.deltaY) <= Math.abs(Ex.deltaX) || xx.scrollWidth <= xx.clientWidth || (Ex.preventDefault(), xx.scrollLeft += Ex.deltaY)
        }
        return xx.addEventListener("wheel", Ex, {
          passive: !1
        }), () => {
          xx.removeEventListener("wheel", Ex)
        }
      }), []);
      const Xx = Gx > 0 ? Sx / Gx : 1;
      return (0, hx.jsxs)("div", {
        className: Bx()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !ux.hasHyperRank
        }),
        style: Tx ? vP : void 0,
        children: [(0, hx.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, hx.jsxs)("div", {
            className: Bx()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !ux.hasHyperRank || tx
            }),
            ref: Zx,
            children: [(0, hx.jsx)(bh.e, {
              track: "hyper",
              name: px("seasonPass:hyperTrack"),
              locked: !ux.hasHyperRank
            }), (0, hx.jsx)(Jh, {
              waitingCount: ox,
              hasHyperRank: ux.hasHyperRank,
              accruing: Rx
            })]
          }), (0, hx.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, hx.jsx)(bh.e, {
              track: "free",
              name: px("seasonPass:freeTrack")
            })
          })]
        }), (0, hx.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: Px,
          onPointerDown: () => {
            Ax.current = !0
          },
          onScroll: xx => {
            const Ex = Fx.current,
              {
                scrollLeft: Hx,
                scrollTop: Kx
              } = xx.currentTarget;
            nx || (null === Ex || void 0 === Ex ? void 0 : Ex.left) === Hx && Ex.top === Kx || Dx()
          },
          children: (0, hx.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [jx.tiers.map((xx => {
              const Ex = xx.tier,
                Hx = function(xx, Ex, Hx) {
                  if (xx <= Ex) return "reached";
                  return Hx && xx === Ex + 1 ? "earning" : "locked"
                }(Ex, Yx, Rx),
                Kx = "earning" === Hx,
                Bx = Ex === jx.tierCount;
              return (0, hx.jsx)(cP, {
                tierRewards: xx,
                final: Bx,
                drawTiles: Bx || Ex >= Qx.from && Ex <= Qx.to,
                nodeState: Hx,
                progress: Kx ? Xx : 0,
                freeState: rx.tileState({
                  tier: Ex,
                  track: "free"
                }),
                hyperState: rx.tileState({
                  tier: Ex,
                  track: "hyper"
                }),
                freeClaiming: vx.has((0, jh.w)({
                  tier: Ex,
                  track: "free"
                })),
                hyperClaiming: vx.has((0, jh.w)({
                  tier: Ex,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, uT.f)(jx, {
                  tier: Ex,
                  track: "free"
                }, ax),
                hyperOwnedSuperGems: (0, uT.f)(jx, {
                  tier: Ex,
                  track: "hyper"
                }, ax),
                hasHyperRank: ux.hasHyperRank,
                onClaim: cx
              }, Ex)
            })), !rx.placeholder && (0, hx.jsx)(HP, {
              view: rx
            })]
          })
        })]
      })
    }
    const fP = 2;
    const cP = (0, Kx.memo)((function(xx) {
      let {
        tierRewards: Ex,
        final: Hx,
        drawTiles: Kx,
        nodeState: rx,
        progress: vx,
        freeState: ox,
        hyperState: fx,
        freeClaiming: cx,
        hyperClaiming: Tx,
        freeOwnedSuperGems: px,
        hyperOwnedSuperGems: Px,
        hasHyperRank: Zx,
        onClaim: jx
      } = xx;
      const {
        tier: Yx
      } = Ex;
      return (0, hx.jsxs)("div", {
        className: Bx()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: Hx
        }),
        "data-tier": Yx,
        children: [(0, hx.jsx)(pP, {
          tier: Yx,
          track: "hyper",
          reward: Kx ? Ex.hyper : null,
          tileState: fx,
          claiming: Tx,
          ownedSuperGems: Px,
          hyperMark: TP(Zx, fx),
          final: Hx,
          onClaim: jx
        }), (0, hx.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, hx.jsx)("span", {
            className: Bx()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
              SeasonPassTrackRoadFilled: "reached" === rx
            }),
            children: "earning" === rx && (0, hx.jsx)("span", {
              className: "SeasonPassTrackRoadProgress",
              style: {
                "--seasonPassRoadProgress": 100 * vx + "%"
              }
            })
          }), (0, hx.jsx)("span", {
            className: Bx()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
              SeasonPassTrackRoadFilled: "reached" === rx
            })
          }), (0, hx.jsx)(KP.d, {
            tier: Yx,
            state: rx,
            progress: vx
          })]
        }), (0, hx.jsx)(pP, {
          tier: Yx,
          track: "free",
          reward: Kx ? Ex.free : null,
          tileState: ox,
          claiming: cx,
          ownedSuperGems: px,
          hyperMark: null,
          final: Hx,
          onClaim: jx
        })]
      })
    }));

    function TP(xx, Ex) {
      return xx ? null : "claimed" === Ex ? "bolt" : "padlock"
    }

    function pP(xx) {
      let {
        tier: Ex,
        track: Hx,
        reward: Kx,
        tileState: rx,
        claiming: vx,
        ownedSuperGems: Bx,
        hyperMark: ox,
        final: cx,
        onClaim: Tx
      } = xx;
      const {
        t: px
      } = (0, fx.J)();
      return Kx ? (0, hx.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Hx}`,
        children: (0, hx.jsx)(Ah.g, {
          reward: Kx,
          tileState: rx,
          track: Hx,
          size: "large",
          onClaim: () => {
            Tx({
              tier: Ex,
              track: Hx
            })
          },
          claiming: vx,
          hyperMark: ox,
          ownedSuperGems: Bx,
          onPreview: () => {
            Wh(Kx, {
              tier: Ex,
              track: Hx
            })
          },
          children: cx && (0, hx.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: px("seasonPass:finalReward")
          })
        })
      }) : (0, hx.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Hx}`
      })
    }
    var hP = Hx(6558),
      PP = Hx(4617);

    function ZP(xx, Ex) {
      return null === xx ? {
        name: Ex("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : jP(xx)
    }

    function jP(xx) {
      var Ex;
      return {
        name: null !== (Ex = lc.c[xx].displayName) && void 0 !== Ex ? Ex : xx,
        previewUrl: (0, PP.e)(xx)
      }
    }

    function YP(xx) {
      let {
        className: Ex,
        onBeforeOpen: Hx
      } = xx;
      const {
        t: Kx
      } = (0, fx.J)();
      return (0, ZE.usePurchasesAllowed)() ? (0, hx.jsxs)(Tx.m, {
        className: Ex,
        onClick: () => {
          null === Hx || void 0 === Hx || Hx(), (0, kE.t)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, hx.jsx)(ox.c, {
          name: "gift"
        }), " ", Kx("store:sendGift")]
      }) : null
    }

    function SP(xx, Ex, Hx) {
      let Kx = null;
      return null !== Hx && (Kx = Hx.unlocked[Ex] ? 0 : xx.superGems - Hx.superGems), {
        pack: xx.pack,
        earnedBy: (0, hx.jsx)(Dp.c, {
          amount: xx.superGems
        }),
        toGo: Kx
      }
    }

    function dP(xx, Ex) {
      ih((0, hx.jsx)(GP, {
        prize: xx,
        accruing: Ex
      }))
    }

    function GP(xx) {
      let {
        prize: {
          pack: Ex,
          earnedBy: Hx,
          toGo: rx,
          topPlaces: vx
        },
        accruing: cx
      } = xx;
      const {
        t: Tx
      } = (0, fx.J)(), px = ZP(Ex, Tx), Px = (0, Kx.useMemo)((() => null === Ex ? null : (0, uT.h)(Ex)), [Ex]), Zx = function(xx, Ex, Hx) {
        if (null === Ex) return null;
        if (0 === Ex) return xx("seasonPass:giftingUnlocked");
        return Hx ? xx("seasonPass:giftingPreviewLocked", {
          superGems: Ex.toLocaleString()
        }) : xx("seasonPass:seasonOver")
      }(Tx, rx, cx);
      return (0, hx.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, hx.jsx)(Dh.e, {
          children: px.name
        }), (0, hx.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, hx.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: Hx
          }), (0, hx.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, hx.jsx)(ox.c, {
              name: "gift"
            }), Tx("seasonPass:giftingTab")]
          })]
        }), (0, hx.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== Px && (0, hx.jsx)(EP, {
            outfit: Px
          }), null === Px && (0, hx.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, hx.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== px.previewUrl && (0, hx.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: px.previewUrl,
                alt: "",
                draggable: !1
              }), null === px.previewUrl && (0, hx.jsx)(ox.c, {
                name: "crown"
              })]
            })
          })]
        }), null === Ex && (0, hx.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: Tx("seasonPass:giftingUltraCharacterText")
        }), null !== Ex && void 0 !== vx && (0, hx.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, hx.jsx)(nT.b, {
            tier: lc.c[Ex].tier
          }), Tx("seasonPass:giftingTopPrizeText", {
            places: vx
          })]
        }), null !== Zx && (0, hx.jsxs)("div", {
          className: Bx()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === rx
          }),
          children: [(0, hx.jsx)(ox.c, {
            name: 0 === rx ? "check" : "lock"
          }), Zx]
        }), 0 !== rx && cx && (0, hx.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, hx.jsx)(YP, {
            onBeforeOpen: zh
          })
        })]
      })
    }

    function uP(xx) {
      let {
        config: Ex,
        own: Hx,
        accruing: Kx
      } = xx;
      const {
        t: rx
      } = (0, fx.J)(), vx = (0, ZE.usePurchasesAllowed)(), Bx = (0, kh.e)(Kx && vx);
      return (0, hx.jsxs)(WE.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, hx.jsxs)("div", {
          children: [(0, hx.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, hx.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: rx("seasonPass:giftingExplainerTitle")
            }), (0, hx.jsx)(ep.d, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, hx.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, hx.jsx)("li", {
                  children: rx("seasonPass:giftingUltraCharacterText")
                }), (0, hx.jsx)("li", {
                  children: rx("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, hx.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: rx("seasonPass:giftingExplainerText")
          })]
        }), (0, hx.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [Ex.tiers.map(((xx, Ex) => (0, hx.jsx)(aP, {
            prize: SP(xx, Ex, Hx),
            accruing: Kx
          }, xx.pack))), (0, hx.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), Ex.topPacks.map(((xx, Ex) => {
            let {
              pack: vx,
              places: Bx
            } = xx;
            return (0, hx.jsx)(aP, {
              prize: {
                pack: vx,
                earnedBy: rx("seasonPass:giftingTopPlaces", {
                  places: Bx
                }),
                toGo: null !== Hx && void 0 !== Hx && Hx.topPacksOwned[Ex] ? 0 : null,
                topPlaces: Bx
              },
              accruing: Kx
            }, vx)
          })), (0, hx.jsx)(aP, {
            prize: {
              pack: null,
              earnedBy: rx("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: Kx
          })]
        }), Kx && (0, hx.jsx)(YP, {
          className: "SeasonGiftingExplainerCta"
        }), Bx && (0, hx.jsx)(kh.d, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function aP(xx) {
      let {
        prize: Ex,
        accruing: Hx
      } = xx;
      const {
        t: Kx
      } = (0, fx.J)(), rx = ZP(Ex.pack, Kx);
      return (0, hx.jsxs)("button", {
        type: "button",
        className: Bx()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === Ex.pack
        }),
        onClick: () => {
          dP(Ex, Hx)
        },
        children: [(0, hx.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== rx.previewUrl && (0, hx.jsx)("img", {
            src: rx.previewUrl,
            alt: "",
            draggable: !1
          }), null === rx.previewUrl && (0, hx.jsx)(ox.c, {
            name: "crown"
          })]
        }), (0, hx.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: rx.name
        }), (0, hx.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: Ex.earnedBy
        })]
      })
    }
    var RP = Hx(6564),
      tP = Hx(4729),
      AP = Hx(4559);

    function bP(xx) {
      let {
        leaderboard: Ex,
        config: Hx,
        accruing: Kx
      } = xx;
      const {
        t: rx
      } = (0, fx.J)(), vx = (0, hP.c)(Ex), cx = (0, PP.e)((0, RP.d)(Hx).pack), {
        userContext: Tx
      } = (0, dx.c)(), px = (0, RP.e)(Hx.tiers, Ex.own.superGems, Tx.playerHasRank("developer"), !0 === Ex.totalsForAll) ? Ex.own.superGems : null, Px = Hx.tiers.length;
      return (0, hx.jsxs)(WE.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, hx.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: rx("seasonPass:giftingLeaderboard")
        }), 0 === Ex.entries.length && (0, hx.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: rx("seasonPass:giftingEmpty")
        }), Ex.entries.length > 0 && (0, hx.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: Ex.entries.map((xx => (0, hx.jsxs)("li", {
            className: Bx()("SeasonGiftingRow", {
              SeasonGiftingRowOwn: xx.isOwn,
              SeasonGiftingRowTop: null !== xx.topPlace
            }),
            children: [(0, hx.jsx)("span", {
              className: "SeasonGiftingRank",
              children: xx.rank
            }), (0, hx.jsx)("div", {
              className: "SeasonGiftingPlayer",
              children: (0, hx.jsx)(AP.d, {
                playerSocialPreview: {
                  ...xx.player,
                  location: {
                    status: "offline"
                  }
                },
                showLocation: !1
              })
            }), !0 === Ex.totalsForAll && (0, hx.jsx)(nP, {
              topPlace: xx.topPlace,
              config: Hx,
              accruing: Kx
            }), !0 !== Ex.totalsForAll && (0, hx.jsxs)(hx.Fragment, {
              children: [1 === xx.topPlace && (0, hx.jsx)("span", {
                className: "SeasonGiftingRowCrown",
                title: rx("seasonPass:giftingWinsCharacter"),
                "aria-label": rx("seasonPass:giftingWinsCharacter"),
                role: "img",
                children: (0, hx.jsx)(ox.c, {
                  name: "crown"
                })
              }), null !== xx.topPlace && null !== cx && (0, hx.jsx)("img", {
                className: "SeasonGiftingRowCape",
                src: cx,
                alt: rx("seasonPass:giftingWinsCape"),
                title: rx("seasonPass:giftingWinsCape"),
                draggable: !1
              })]
            }), (0, hx.jsx)(wP, {
              superGems: xx.superGems,
              lastTier: Px
            })]
          }, xx.player.name)))
        }), null !== vx && (0, hx.jsxs)("div", {
          className: Bx()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === Ex.totalsForAll
          }),
          children: ["number" === typeof vx && (0, hx.jsxs)(hx.Fragment, {
            children: [(0, hx.jsx)("span", {
              className: "SeasonGiftingRank",
              children: vx.toLocaleString()
            }), (0, hx.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: rx("seasonPass:giftingYou")
            })]
          }), "unnumbered" === vx && (0, hx.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: rx("seasonPass:giftingYou")
          }), "unranked" === vx && (0, hx.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: rx("seasonPass:giftingNotRanked", {
              places: tP.g.toLocaleString()
            })
          }), (0, hx.jsx)(wP, {
            superGems: px,
            lastTier: Px
          })]
        })]
      })
    }
    const QP = {
      seasonGifting1GiftBot: "robot"
    };

    function nP(xx) {
      let {
        topPlace: Ex,
        config: Hx,
        accruing: Kx
      } = xx;
      const {
        t: rx
      } = (0, fx.J)(), vx = (0, dx.c)().userContext.getOwnedCosmeticPacks();
      if (null === Ex) return null;
      const cx = [];
      1 === Ex && cx.push({
        key: "ultra",
        name: rx("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: rx("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const Tx = [...Hx.topPacks].sort(((xx, Ex) => xx.places - Ex.places));
      for (const {
          pack: Bx,
          places: ox
        }
        of Tx)
        if (Ex <= ox) {
          var px;
          const xx = jP(Bx);
          cx.push({
            key: Bx,
            name: xx.name,
            previewUrl: xx.previewUrl,
            icon: null !== (px = QP[Bx]) && void 0 !== px ? px : null,
            prize: {
              pack: Bx,
              earnedBy: rx("seasonPass:giftingTopPlaces", {
                places: ox
              }),
              toGo: vx.includes(Bx) ? 0 : null,
              topPlaces: ox
            }
          })
        } return (0, hx.jsx)(hx.Fragment, {
        children: cx.map((xx => {
          let {
            key: Ex,
            name: Hx,
            previewUrl: rx,
            icon: vx,
            prize: fx
          } = xx;
          return (0, hx.jsxs)("button", {
            type: "button",
            className: Bx()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === vx
            }),
            title: Hx,
            "aria-label": Hx,
            onClick: () => {
              dP(fx, Kx)
            },
            children: [null !== vx && (0, hx.jsx)(ox.c, {
              name: vx
            }), null === vx && null !== rx && (0, hx.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: rx,
              alt: "",
              draggable: !1
            })]
          }, Ex)
        }))
      })
    }

    function wP(xx) {
      let {
        superGems: Ex,
        lastTier: Hx
      } = xx;
      const {
        t: Kx
      } = (0, fx.J)();
      return null === Ex ? (0, hx.jsx)(ep.d, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: Kx("seasonPass:giftingTotalsHidden", {
          tier: Hx
        })
      }) : (0, hx.jsx)(Dp.c, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: Ex
      })
    }

    function DP(xx) {
      var Ex, Hx;
      let {
        config: rx,
        own: vx,
        accruing: cx
      } = xx;
      const {
        t: Tx
      } = (0, fx.J)(), px = null !== (Ex = null === vx || void 0 === vx ? void 0 : vx.superGems) && void 0 !== Ex ? Ex : 0, Px = null !== (Hx = null === vx || void 0 === vx ? void 0 : vx.unlocked) && void 0 !== Hx ? Hx : [], Zx = rx.tiers[rx.tiers.length - 1], jx = null !== vx && Px.every(Boolean), Yx = Math.min((0, RP.b)(rx.tiers, px), rx.tiers.length - 1);
      return (0, hx.jsxs)(WE.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, hx.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, hx.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: Tx("seasonPass:giftingYourGifts")
          }), jx && cx && (0, hx.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: Tx("seasonPass:giftingAllUnlocked")
          }), !cx && (0, hx.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: Tx("seasonPass:seasonOver")
          })]
        }), null !== vx && (0, hx.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": Tx("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": Zx.superGems,
          "aria-valuenow": Math.min(px, Zx.superGems),
          "aria-valuetext": Tx("seasonPass:giftingTotalA11y", {
            superGems: px.toLocaleString()
          })
        }), (0, hx.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: rx.tiers.map(((xx, Ex) => {
            const Hx = jP(xx.pack),
              fx = (0, hP.b)(rx.tiers, Ex, px);
            return (0, hx.jsxs)(Kx.Fragment, {
              children: [(0, hx.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, hx.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * fx + "%"
                  }
                }), null !== vx && Ex === Yx && (0, hx.jsx)(WE.b, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": fx
                  },
                  children: (0, hx.jsx)(Dp.c, {
                    amount: px
                  })
                })]
              }), (0, hx.jsxs)("button", {
                type: "button",
                className: Bx()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: Px[Ex]
                }),
                onClick: () => {
                  dP(SP(xx, Ex, vx), cx)
                },
                children: [(0, hx.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, hx.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: Tx("seasonPass:previewTier", {
                      tier: Ex + 1
                    })
                  }), null !== Hx.previewUrl && (0, hx.jsx)("img", {
                    src: Hx.previewUrl,
                    alt: "",
                    draggable: !1
                  }), Px[Ex] && (0, hx.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: Tx("seasonPass:giftingUnlocked"),
                    children: (0, hx.jsx)(ox.c, {
                      name: "check"
                    })
                  })]
                }), (0, hx.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: Hx.name
                }), (0, hx.jsx)(Dp.c, {
                  className: "SeasonGiftingRoadAmount",
                  amount: xx.superGems
                })]
              })]
            }, xx.pack)
          }))
        })]
      })
    }

    function FP(xx) {
      let {
        message: Ex,
        onRetry: Hx
      } = xx;
      const {
        t: Kx
      } = (0, fx.J)();
      return (0, hx.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, hx.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: Ex
        }), (0, hx.jsx)(Tx.f, {
          className: "SeasonPassScreenRetry",
          onClick: Hx,
          children: Kx("seasonPass:retry")
        })]
      })
    }
    var XP = Hx(6569);

    function qP(xx) {
      let {
        seasonId: Ex,
        config: Hx,
        accruing: Kx
      } = xx;
      const {
        t: rx
      } = (0, fx.J)(), {
        state: vx,
        retry: Bx
      } = (0, XP.d)(Ex, !0), ox = (0, dx.c)().userContext.getOwnedCosmeticPacks(), cx = "loaded" === vx.status ? {
        superGems: vx.leaderboard.own.superGems,
        unlocked: (0, hP.g)(Hx.tiers, vx.leaderboard.own.superGems, ox),
        topPacksOwned: Hx.topPacks.map((xx => {
          let {
            pack: Ex
          } = xx;
          return ox.includes(Ex)
        }))
      } : null;
      return (0, hx.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, hx.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === vx.status && (0, hx.jsxs)(hx.Fragment, {
            children: [(0, hx.jsx)(DP, {
              config: Hx,
              own: null,
              accruing: Kx
            }), (0, hx.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, hx.jsx)(nx.d, {})
            })]
          }), "error" === vx.status && (0, hx.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, hx.jsx)(FP, {
              message: rx("seasonPass:errorLoadGifting"),
              onRetry: Bx
            })
          }), "loaded" === vx.status && null !== cx && (0, hx.jsxs)(hx.Fragment, {
            children: [(0, hx.jsx)(DP, {
              config: Hx,
              own: cx,
              accruing: Kx
            }), (0, hx.jsx)(bP, {
              leaderboard: vx.leaderboard,
              config: Hx,
              accruing: Kx
            })]
          })]
        }), (0, hx.jsx)(uP, {
          config: Hx,
          own: cx,
          accruing: Kx
        })]
      })
    }

    function gP(xx) {
      let {
        show: Ex
      } = xx;
      const {
        keys: Hx,
        shownKey: Kx
      } = BP(Ex);
      return (0, hx.jsx)(hx.Fragment, {
        children: Hx.map((xx => (0, hx.jsx)(VP, {
          show: xx === Kx
        }, xx)))
      })
    }

    function VP(xx) {
      let {
        show: Ex
      } = xx;
      const {
        t: Hx
      } = (0, fx.J)(), rx = (0, aB.e)();
      (0, Kx.useEffect)((() => Ex ? zh : void 0), [Ex]);
      const [vx, Bx] = (0, Zh.h)((xx => {
        (0, zE.reportAnalyticsClick)({
          id: "season_pass.open",
          value: xx
        })
      })), {
        userContext: ox
      } = (0, dx.c)(), cx = "loaded" === rx.status ? rx.view : "noSeason" === rx.status ? null : function(xx) {
        var Ex;
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Kx = (0, FT.x)(Hx),
          rx = (0, Yh.l)(Kx);
        if (null === rx) return null;
        if ((null === (Ex = Sh) || void 0 === Ex ? void 0 : Ex.config) !== rx || Sh.state.hasHyperRank !== xx || dh !== (0, FT.e)()) {
          dh = (0, FT.e)();
          const Ex = {
            seasonId: rx.seasonId,
            seasonNumber: rx.seasonNumber,
            xp: 0,
            endsInMs: rx.endsAtMs - Kx,
            claimEndsInMs: rx.endsAtMs + rx.claimGraceMs - Kx,
            hasHyperRank: xx,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          Sh = {
            ...(0, jh.h)(rx, Ex, Hx),
            claimable: [],
            placeholder: !0
          }
        }
        return Sh
      }(ox.getPlayerRanks().includes("hyper"));
      return (0, hx.jsxs)("div", {
        className: "SeasonPassScreen",
        style: Ex ? void 0 : vP,
        children: [null === cx && "loading" === rx.status && (0, hx.jsx)(nx.d, {}), null === cx && "error" === rx.status && (0, hx.jsx)(IP, {}), "noSeason" === rx.status && (0, hx.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, hx.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, uT.e)(Hx)
          })
        }), null !== cx && (0, hx.jsx)(yP, {
          show: Ex,
          view: cx,
          claimingKeys: "loaded" === rx.status ? rx.claimingKeys : lP,
          loadFailed: "error" === rx.status,
          tab: vx,
          onTabChange: Bx
        })]
      })
    }

    function IP() {
      const {
        t: xx
      } = (0, fx.J)();
      return (0, hx.jsx)(FP, {
        message: xx("seasonPass:errorLoad"),
        onRetry: () => {
          aB.c.retry()
        }
      })
    }
    const lP = new Set;

    function yP(xx) {
      let {
        show: Ex,
        view: Hx,
        claimingKeys: rx,
        loadFailed: vx,
        tab: ox,
        onTabChange: fx
      } = xx;
      const cx = Hx.config.gifting,
        Tx = null !== cx && "gifting" === ox,
        px = Hx.config.tiers.filter((xx => "needsHyper" === Hx.tileState({
          tier: xx.tier,
          track: "hyper"
        }))).length,
        Px = rx.size > 0,
        Zx = (0, Lh.w)(),
        jx = (0, Kx.useRef)({
          view: Hx,
          itemsEnabled: Zx
        });
      jx.current = {
        view: Hx,
        itemsEnabled: Zx
      };
      const Yx = (0, Kx.useCallback)((xx => {
          const {
            view: Ex,
            itemsEnabled: Hx
          } = jx.current, Kx = (0, Ph.h)(Ex.config, xx);
          null !== Kx && (0, jh.v)(Kx, Ex, Hx) ? Wh(Kx, xx) : function(xx) {
            aB.c.claim(xx).catch((xx => {
              console.error("Failed to claim season pass reward", xx)
            }))
          }(xx)
        }), []),
        {
          keys: Sx,
          shownKey: dx
        } = BP(!Tx && !vx);
      return (0, hx.jsxs)("div", {
        className: Bx()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: Tx,
          SeasonPassScreenPlaceholder: Hx.placeholder
        }),
        children: [(0, hx.jsx)(th, {
          view: Hx,
          claiming: Px,
          tabs: null !== cx ? {
            value: ox,
            onChange: fx
          } : null
        }), Tx && (0, hx.jsx)(qP, {
          seasonId: Hx.state.seasonId,
          config: cx,
          accruing: (0, jh.u)(Hx)
        }, Hx.state.seasonId), !Tx && vx && (0, hx.jsx)(IP, {}), Sx.map((xx => {
          const vx = !Ex || xx !== dx;
          return (0, hx.jsxs)(Kx.Fragment, {
            children: [(0, hx.jsx)(oP, {
              view: Hx,
              claimingKeys: rx,
              hyperWaitingCount: px,
              onClaim: Yx,
              hidden: vx
            }), (0, hx.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: vx ? vP : void 0,
              children: [(0, hx.jsx)(Rh, {
                count: Hx.claimable.length,
                claiming: Px
              }), (0, hx.jsx)(Jh, {
                waitingCount: px,
                hasHyperRank: Hx.state.hasHyperRank,
                accruing: (0, jh.u)(Hx)
              })]
            })]
          }, xx)
        }))]
      })
    }
    var UP = Hx(3920),
      kP = Hx(37613),
      MP = Hx(5457),
      JP = Hx(37620);
    const eP = (0, Hx(4211).c)() ? {
        Label: (0, Kx.lazy)((() => Promise.all([Hx.e(288), Hx.e(318), Hx.e(287), Hx.e(299), Hx.e(319), Hx.e(317)]).then((() => Hx(42464))).then((xx => ({
          default: xx.AchievementsTabLabel
        }))))),
        Shown: (0, Kx.lazy)((() => Promise.all([Hx.e(288), Hx.e(318), Hx.e(287), Hx.e(299), Hx.e(319), Hx.e(317)]).then((() => Hx(42464))).then((xx => ({
          default: xx.AchievementsTabShown
        }))))),
        Body: (0, Kx.lazy)((() => Promise.all([Hx.e(288), Hx.e(318), Hx.e(287), Hx.e(299), Hx.e(319), Hx.e(317)]).then((() => Hx(42464)))))
      } : null,
      mP = xx => {
        let {
          action: Ex,
          padAction: Hx
        } = xx;
        const {
          isTouchScreen: Kx
        } = (0, Dx.j)(["isTouchScreen"]), rx = (0, wr.z)();
        return Kx && !rx ? null : (0, hx.jsx)(ur.c, {
          className: "EverythingMenuTabKey",
          noaAction: Ex,
          padHidesKey: !0,
          padMenuShortcut: Hx
        })
      },
      LP = (0, Kx.memo)((function() {
        const {
          t: xx
        } = (0, fx.J)(), {
          gameState: Ex,
          openEverythingMenuName: Hx,
          crosshairGameView: vx,
          everythingMenuOverLoadingScreen: ox
        } = (0, Dx.j)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: cx
        } = (0, dx.c)(), px = (0, aB.h)(), Px = (0, ZE.usePurchasesAllowed)(), Zx = (0, kE.T)(), {
          view: jx
        } = (0, yH.E)(), Yx = "dot" === Zx || null === Zx && "ready" === (null === jx || void 0 === jx ? void 0 : jx.kind), Sx = (xx, Ex) => (0, hx.jsx)(mP, {
          action: xx,
          padAction: Ex
        }), [Gx, ux] = (0, Kx.useState)(null), [ax, tx] = (0, Kx.useState)(null), Ax = (0, Kx.useRef)(null), bx = (0, Kx.useRef)(null);
        (0, Kx.useEffect)((() => {
          var xx;
          const Ex = null === (xx = bx.current) || void 0 === xx ? void 0 : xx.querySelector(".EverythingMenuTabActive");
          null === Ex || void 0 === Ex || Ex.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [Hx]);
        const Qx = {
            ..."inGame" === Ex ? {} : (0, Tx.hb)({
              focusOnClick: !1
            }),
            ...bB.g
          },
          nx = xx => {
            const Ex = (0, QB.f)((Ex => {
              (0, Tx.fb)(Ex.currentTarget), Dx.d.set({
                openEverythingMenuName: xx
              })
            }), "pointerup");
            return {
              ...Qx,
              onPointerDown: xx => {
                Qx.onPointerDown(xx), Ex.onPointerDown(xx)
              },
              onPointerUp: xx => {
                Qx.onPointerUp(xx), Ex.onPointerUp(xx)
              },
              onClick: Ex.onClick
            }
          },
          wx = eP && (0, hx.jsx)("div", {
            ...nx(rH.t),
            "data-pad-tab": !0,
            "data-pad-selected": Hx === rH.t ? "true" : void 0,
            className: Bx()("EverythingMenuTab EverythingMenuTabAchievements", {
              EverythingMenuTabActive: Hx === rH.t
            }),
            children: (0, hx.jsx)(Kx.Suspense, {
              fallback: null,
              children: (0, hx.jsx)(eP.Label, {})
            })
          }),
          Fx = null !== Hx;
        (0, Kx.useEffect)((() => {
          Hx === rH.l.CUSTOMISATION ? (0, zE.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, UP.e)()
          }) : null === Hx && Dx.d.get("everythingMenuOverLoadingScreen") && Dx.d.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [Hx]);
        const Xx = Hx !== rH.l.COSMETIC_SHOP && !vx,
          qx = Hx === rH.l.SHOP;
        async function Vx() {
          await async function() {
            if (!Gx) return;
            await Gx(), ux(null)
          }(), Dx.d.set({
            openEverythingMenuName: null
          })
        }
        const Ix = (0, Kx.useRef)(null),
          lx = (0, Kx.useCallback)((() => null !== Ix.current && (0, kp.d)(Ix.current)), []);

        function yx() {
          lx() || Vx()
        }(0, Kx.useEffect)((() => (0, Fc.c)(lx)), [lx]);
        const Ux = (0, Kx.useMemo)((() => "inGame" === Ex ? {
            text: xx("settingsMenu:exitGame"),
            onClick: () => {
              (0, Up.c)()
            }
          } : (0, gx.isDiscordClient)() ? {
            text: xx("settingsMenu:exitGame"),
            onClick: () => {
              KH.bloxdSdkManager.discordActivity().then((xx => {
                xx.exit("User exited the game")
              }))
            }
          } : null), [Ex, xx]),
          kx = Fx && !vx,
          Mx = "inGame" !== Ex,
          Jx = kx && Mx,
          ex = Mx || Hx === rH.t;
        (0, Kx.useLayoutEffect)((() => {
          if (Jx) return Dx.d.set({
            menuCoversPage: !0
          }), () => {
            Dx.d.set({
              menuCoversPage: !1
            })
          }
        }), [Jx]);
        const mx = (0, Kx.useRef)(null),
          Lx = kx && !(0, Fc.p)(Hx) && "inGame" === Ex;
        (0, kP.e)(mx, Lx, ".EverythingMenuBackButton", "leave"), (0, kP.e)(mx, Lx, ".EverythingMenuBody", "menu");
        const Ox = (0, hx.jsx)("div", {
          className: Bx()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== ax
          }),
          onClick: yx,
          children: (0, hx.jsx)(Tx.k, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, hx.jsx)(nB.b, {
          showing: Fx,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: qx,
          doGameplayStartStopOnShow: "inGame" === Ex,
          children: (0, hx.jsx)(DB.e, {
            className: Bx()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: ox
            }),
            show: kx,
            children: (0, hx.jsx)(wB.b, {
              close: yx,
              togglePointerLock: !1,
              closeClassnameList: null !== ax ? pc : void 0,
              closeOnPressBackground: Pc,
              children: (0, hx.jsxs)("div", {
                className: "EverythingMenu",
                ref: mx,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": ex ? "1" : "0.85"
                },
                children: [!(0, Fc.p)(Hx) && (0, hx.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, hx.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [Ux && (0, hx.jsx)(Tx.c, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: Ux.onClick,
                      children: Ux.text
                    }), (0, hx.jsx)(ph.h, {}), Fx && Px && (0, hx.jsx)("div", {
                      ...Qx,
                      className: "EverythingMenuWallet",
                      title: xx("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, kE.t)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, hx.jsx)(yp.g, {})
                    })]
                  }), (0, hx.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: bx,
                    "data-pad-tabs": "1",
                    children: [(0, hx.jsxs)("div", {
                      ...nx(rH.l.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": Hx === rH.l.SETTINGS ? "true" : void 0,
                      className: Bx()("EverythingMenuTab", {
                        EverythingMenuTabActive: Hx === rH.l.SETTINGS
                      }),
                      children: [xx("general:settings"), Sx("OpenSettings", "pause")]
                    }), (0, hx.jsxs)("div", {
                      ...nx(rH.l.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": Hx === rH.l.CUSTOMISATION ? "true" : void 0,
                      className: Bx()("EverythingMenuTab", {
                        EverythingMenuTabActive: Hx === rH.l.CUSTOMISATION
                      }),
                      children: [xx("general:player"), Sx("OpenCharacterCustomization")]
                    }), Rx.featureFlags.useSocialFeatures && (0, hx.jsxs)("div", {
                      ...nx(rH.l.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": Hx === rH.l.SOCIAL ? "true" : void 0,
                      className: Bx()("EverythingMenuTab", {
                        EverythingMenuTabActive: Hx === rH.l.SOCIAL
                      }),
                      ...(0, zE.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, Hx === rH.l.SOCIAL),
                      children: [xx("socialBar:social"), (0, hx.jsx)(hh.c, {})]
                    }), px && (0, hx.jsx)("div", {
                      ...nx(rH.l.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": Hx === rH.l.SEASON_PASS ? "true" : void 0,
                      className: Bx()("EverythingMenuTab", {
                        EverythingMenuTabActive: Hx === rH.l.SEASON_PASS
                      }),
                      children: (0, uT.D)(xx, px.seasonId)
                    }), wx && eP && (0, hx.jsx)(Kx.Suspense, {
                      fallback: wx,
                      children: (0, hx.jsx)(eP.Shown, {
                        children: wx
                      })
                    }), (0, yH.v)(jx) && (0, hx.jsxs)("div", {
                      ...nx(rH.l.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": Hx === rH.l.COSMETIC_SHOP ? "true" : void 0,
                      className: Bx()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: Hx === rH.l.COSMETIC_SHOP
                      }),
                      children: [(0, hx.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: xx("store:title")
                      }), "new" === Zx && (0, hx.jsx)(aT, {}), Yx && (0, hx.jsx)("span", {
                        className: "EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === Ex && (0, hx.jsxs)("div", {
                      ...nx(rH.l.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": Hx === rH.l.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: Bx()("EverythingMenuTab", {
                        EverythingMenuTabActive: Hx === rH.l.LOBBY_LEADERBOARD
                      }),
                      children: [xx("general:lobby"), Sx("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, hx.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: Ox
                  })]
                }), (0, Fc.p)(Hx) && null === ax && Ox, (0, Fc.p)(Hx) && null !== ax && (0, rx.createPortal)(Ox, ax), (0, hx.jsxs)("div", {
                  ref: Ix,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  children: [(0, hx.jsx)(dB, {
                    show: Hx === rH.l.SETTINGS,
                    setBeforeResumeCallback: ux
                  }), (0, hx.jsx)(AB, {
                    show: Hx === rH.l.CUSTOMISATION
                  }), (0, hx.jsx)(lf.Provider, {
                    value: tx,
                    children: (0, hx.jsx)(Kx.Suspense, {
                      fallback: null,
                      children: (0, hx.jsx)(Ac, {
                        show: Hx === rH.l.SHOP
                      })
                    })
                  }), (0, hx.jsx)(Vc, {
                    show: Hx === rH.l.LOBBY_LEADERBOARD
                  }), Px && (0, hx.jsx)(lp, {
                    show: Hx === rH.l.COSMETIC_SHOP
                  }), !Px && (0, hx.jsx)(tp, {
                    show: Hx === rH.l.COSMETIC_SHOP
                  }), (0, hx.jsx)(ch, {
                    show: Hx === rH.l.SOCIAL
                  }), (0, hx.jsx)(gP, {
                    show: Hx === rH.l.SEASON_PASS
                  }), eP && Hx === rH.t && (0, hx.jsx)(Kx.Suspense, {
                    fallback: null,
                    children: (0, hx.jsx)(eP.Body, {})
                  })]
                }), (0, hx.jsx)(Kx.Suspense, {
                  fallback: null,
                  children: (0, hx.jsx)(JP.e, {})
                }), !(0, Rx.isMobileApp)() && (0, MP.l)() && (0, FB.e)(cx.getPlayerRanks()) && (0, hx.jsx)(DB.e, {
                  ref: Ax,
                  className: Bx()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: qx
                  }),
                  show: Xx,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, hx.jsx)(Mp.c, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: Ax
                    },
                    showing: Fx && Xx,
                    verticalAlign: "center",
                    horizontalAlign: qx ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  37581: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => jx,
      g: () => Sx
    });
    Hx(37583);
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(1391),
      ox = Hx(1475),
      fx = Hx(1772),
      cx = Hx(4338),
      Tx = Hx(1700),
      px = Hx(3992),
      hx = Hx(4634),
      Px = Hx(2982),
      Zx = Hx(1482);

    function jx(xx) {
      let {
        endsAt: Ex,
        className: Hx,
        children: Kx
      } = xx;
      return (0, Zx.jsxs)(ox.b, {
        level: 2,
        as: "span",
        className: vx()("NewPlayerDealClock", Hx),
        children: [(0, Zx.jsx)(Tx.c, {
          name: "hourglass"
        }), (0, Zx.jsx)(cx.g, {
          toTime: Ex
        }), Kx]
      })
    }

    function Yx(xx) {
      let {
        offered: Ex,
        needsLogin: Hx,
        busy: Kx,
        highlight: rx,
        lit: cx,
        onBuy: Tx
      } = xx;
      const {
        t: jx
      } = (0, Bx.J)(), {
        pack: Yx
      } = Ex, Sx = (0, hx.f)(Ex.package), dx = jx("newPlayerDeal:split", {
        usual: Yx.usualGems.toLocaleString(),
        bonus: (Yx.gems - Yx.usualGems).toLocaleString()
      });
      return (0, Zx.jsxs)(ox.b, {
        level: 2,
        className: vx()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: rx
        }),
        children: [(0, Zx.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [cx && (0, Zx.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, Zx.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, Zx.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Zx.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Zx.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, Zx.jsx)("img", {
            src: Px.b[Ex.tier],
            alt: "",
            draggable: !1
          }), (0, Zx.jsx)(ox.b, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: jx("newPlayerDeal:tag")
          })]
        }), (0, Zx.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, Zx.jsx)(px.c, {
            className: "NewPlayerDealPackAmount",
            amount: Yx.gems
          }), cx && (0, Zx.jsx)(ox.b, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: dx
          }), !cx && (0, Zx.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: dx
          })]
        }), (0, Zx.jsx)(fx.m, {
          className: "NewPlayerDealBuy",
          loading: Kx,
          onClick: Tx,
          ariaLabel: jx("newPlayerDeal:buyLabel", {
            amount: Yx.gems.toLocaleString(),
            price: Sx
          }),
          children: jx(Hx ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: Sx
          })
        })]
      })
    }

    function Sx(xx) {
      let {
        view: Ex,
        needsLogin: Hx,
        busy: rx,
        highlight: fx,
        lit: cx = !1,
        limitBelow: Tx = !0,
        onBuy: px
      } = xx;
      const {
        t: hx
      } = (0, Bx.J)();
      return (0, Zx.jsxs)("div", {
        className: vx()("NewPlayerDealPacks", Ex.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [Ex.packs.map(((xx, Ex) => (0, Zx.jsxs)(Kx.Fragment, {
          children: [Ex > 0 && (0, Zx.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, Zx.jsx)("i", {})
          }), (0, Zx.jsx)(Yx, {
            offered: xx,
            needsLogin: Hx,
            busy: rx,
            highlight: fx === xx.pack.packageId,
            lit: cx,
            onBuy: () => {
              px(xx)
            }
          })]
        }, xx.pack.packageId))), Tx && (0, Zx.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, Zx.jsx)(ox.b, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: hx("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  37590: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Rx,
      g: () => Ax
    });
    Hx(37583);
    var Kx = Hx(4414),
      rx = Hx(1811),
      vx = Hx(4404),
      Bx = Hx(4459),
      ox = Hx(4486),
      fx = Hx(4428),
      cx = Hx(1391),
      Tx = Hx(1662),
      px = Hx(1326),
      hx = Hx(1772),
      Px = Hx(1700),
      Zx = Hx(3992),
      jx = Hx(4353),
      Yx = Hx(4311),
      Sx = Hx(4316),
      dx = Hx(4325),
      Gx = Hx(1482);
    const ux = new ox.c(fx.getBillingClient, fx.addPurchaseRecordListener);

    function ax(xx, Ex) {
      null !== xx && (0, Yx.q)(xx) || ((0, rx.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${Ex.pack.packageId}`
      }), null !== xx && (0, Yx.x)(xx), Rx(Ex.pack.gems))
    }

    function Rx(xx) {
      Tx.NotificationProvider.showCustomPopup({
        body: Ex => (0, Gx.jsx)(tx, {
          gems: xx,
          close: Ex
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function tx(xx) {
      let {
        gems: Ex,
        close: Hx
      } = xx;
      const {
        t: Kx
      } = (0, cx.J)();
      return (0, Gx.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Gx.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Gx.jsx)(Px.c, {
            name: "circle-check"
          }), (0, Gx.jsx)(Zx.c, {
            amount: Ex
          }), (0, Gx.jsx)("span", {
            children: Kx("newPlayerDeal:added")
          })]
        }), (0, Gx.jsx)(hx.m, {
          className: "NewPlayerDealAddedOk",
          onClick: Hx,
          children: Kx("general:ok")
        })]
      })
    }

    function Ax(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: Hx
      } = (0, px.c)(), rx = (xx, Hx) => {
        Ex(), (0, vx.b)(xx, Hx, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: ox,
        notice: cx,
        buy: Tx
      } = (0, Bx.c)(rx), hx = (0, fx.usePageBillingEligible)(Hx), Px = (0, Sx.n)(), Zx = null === Px ? !hx : Px.guest && !Hx.isLoggedIn();
      return {
        purchaseUnderWay: ox,
        notice: cx,
        needsLogin: Zx,
        buyPack: function(Ex, vx) {
          (0, Yx.H)("new_player_deal.buy", (0, dx.b)(Ex.arm, xx, vx.pack.packageId)), null === Px ? Tx(function(xx) {
            return {
              sku: xx.pack.packageId,
              tier: xx.tier,
              amount: xx.pack.gems,
              bonusPercent: 0,
              package: xx.package
            }
          }(vx), null, "newPlayerDeal", {
            followPending: !1
          }).then((xx => {
            ! function(xx, Ex, Hx) {
              const rx = (0, Yx.c)(Ex);
              switch (xx.kind) {
                case "completed":
                  ax(rx, Hx);
                  break;
                case "pending":
                case "blocked":
                  ux.followForPage(xx.intentId, (() => {
                    jx.premiumCurrencyWalletStore.refresh(), ax(rx, Hx)
                  }));
                  break;
                case "unknownPackage":
                  (0, Yx.N)(Ex, null);
                  break;
                case "failed":
                  xx.errorKey === Kx.d.newPlayerDealUnavailable && (0, Yx.N)(Ex, null)
              }
            }(xx, Hx, vx)
          })) : Zx ? rx(vx.pack.packageId, null) : ax((0, Yx.c)(Hx), vx)
        }
      }
    }
  },
  7273: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => hx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(1700),
      Bx = Hx(1781),
      ox = Hx(4761),
      fx = Hx(799),
      cx = Hx(4718),
      Tx = Hx(6012),
      px = Hx(1482);

    function hx(xx) {
      let {
        game: Ex
      } = xx;
      const Hx = (0, fx.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Kx = (0, cx.g)(Ex, Hx),
        hx = (0, ox.g)(Kx),
        Px = void 0 !== hx.blurhash;
      return (0, px.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [hx.isLoading && !Px && (0, px.jsx)(Bx.d, {
          loaderType: "Secondary"
        }), !hx.failed && (null !== hx.src || Px) && (0, px.jsx)("div", {
          className: rx()("SchematicImage", Tx.f, {
            SchematicImageFadeIn: hx.fadeIn && !Px
          }),
          style: (0, Tx.d)(hx),
          children: (0, px.jsx)(Tx.b, {
            image: hx
          })
        }), hx.failed && (0, px.jsx)("div", {
          className: "SchematicImageError",
          children: (0, px.jsx)(vx.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7393: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Yx
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(7351),
      ox = Hx(1781),
      fx = Hx(1391),
      cx = Hx(5616),
      Tx = Hx(5740),
      px = Hx(1700),
      hx = Hx(5625),
      Px = Hx(7398),
      Zx = Hx(7402),
      jx = Hx(1482);

    function Yx(xx) {
      let {
        folderName: Ex,
        onTexturePackUpdated: rx,
        disabled: Yx = !1,
        maxFileSizeMb: Sx,
        packOwner: dx
      } = xx;
      const {
        t: Gx
      } = (0, fx.J)(), [ux, ax] = (0, Kx.useState)(!1), [Rx, tx] = (0, Kx.useState)(null), [Ax, bx] = (0, Kx.useState)(null), Qx = (0, Kx.useRef)(null);
      async function nx(xx) {
        ax(!0);
        try {
          const Ex = await (0, cx.o)(xx);
          if ("customGame" === dx && (0, Tx.i)(Ex)) return void tx(Gx(Tx.e));
          if (void 0 !== Sx) {
            const xx = JSON.stringify(Ex).length / 1048576;
            if (xx > Sx) return void tx(Gx("customTexturePack:packTooBig", {
              size: xx.toFixed(1),
              max: Sx
            }))
          }
          tx(null), bx(null), rx(Ex), Qx.current = Ex,
            function(xx, Ex) {
              const Kx = xx.modelOverrides;
              Kx && Promise.all([Hx.e(274), Hx.e(273)]).then((() => Hx(37702))).then((Hx => {
                let {
                  packDisplayName: rx,
                  refusedPackModels: vx,
                  packModelSummary: Bx
                } = Hx;
                const ox = rx(xx.metaData);
                Ex(Bx(ox, vx(ox, Kx, !1)))
              })).catch((xx => {
                console.error("Checking the texture pack's models failed:", xx)
              }))
            }(Ex, (xx => {
              Qx.current === Ex && bx(xx)
            }))
        } catch (Ex) {
          if (Ex instanceof hx.c) {
            const xx = "customTexturePack:invalidPack" !== Ex.translationKey || (0, Zx.i)() ? Ex.translationKey : "customTexturePack:invalidPackZip";
            tx((0, Px.h)(Gx, xx, Ex.params))
          } else console.error("Couldn't read the texture pack", Ex), tx(Gx("customTexturePack:errorTitle"))
        } finally {
          ax(!1)
        }
      }
      const {
        getRootProps: wx,
        getInputProps: Dx,
        isDragActive: Fx,
        open: Xx
      } = (0, Bx.d)({
        onDrop: nx,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Yx
      });
      return (0, jx.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, jx.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [Gx("settingsMenu:customTextureWarning"), ".", (0, jx.jsx)("br", {}), Gx("settingsMenu:viewDocumentation"), ":", " ", (0, jx.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Rx && (0, jx.jsxs)("div", {
          className: "CustomTextureError",
          children: [Gx("general:error"), ": ", Rx]
        }), Ax && (0, jx.jsx)("div", {
          className: "CustomTextureError",
          children: Ax
        }), (0, jx.jsxs)("div", {
          ...wx({
            className: vx()("CustomTextureFolderUpload", {
              ActiveDrag: Fx,
              Disabled: Yx
            })
          }),
          children: [(0, jx.jsx)("input", {
            ...Dx({
              webkitdirectory: "true"
            })
          }), ux && (0, jx.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, jx.jsx)(ox.d, {})
          }), !ux && !Fx && Ex && (0, jx.jsxs)(jx.Fragment, {
            children: [(0, jx.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, jx.jsx)(px.c, {
                name: "folder-image"
              })
            }), (0, jx.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: Ex
            })]
          }), !ux && (Fx || !Ex) && (0, jx.jsxs)(jx.Fragment, {
            children: [(0, jx.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, jx.jsx)(px.c, {
                name: "up-from-bracket"
              })
            }), (0, jx.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: Gx((0, Zx.i)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !ux && (0, jx.jsx)(Zx.e, {
            disabled: Yx,
            openFolderPicker: Xx,
            onFiles: xx => {
              nx(xx)
            }
          })]
        })]
      })
    }
  },
  7402: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Tx,
      i: () => cx
    });
    var Kx = Hx(76),
      rx = Hx(1772),
      vx = Hx(1391),
      Bx = Hx(113),
      ox = Hx(5569),
      fx = Hx(1482);

    function cx() {
      return !(0, Bx.isMobile)()
    }

    function Tx(xx) {
      let {
        disabled: Ex,
        openFolderPicker: Hx,
        onFiles: Bx
      } = xx;
      const {
        t: Tx
      } = (0, vx.J)(), px = (0, Kx.useRef)(null);
      return (0, fx.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, fx.jsx)("input", {
          ref: px,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(xx) {
            const Ex = Array.from(xx.target.files);
            xx.target.value = "", Bx(Ex)
          }
        }), cx() && (0, fx.jsx)(rx.f, {
          disabled: Ex,
          onClick: Hx,
          children: Tx("general:chooseFolder")
        }), (0, fx.jsx)(rx.f, {
          disabled: Ex,
          onClick: () => {
            (0, ox.e)(px.current)
          },
          children: Tx("general:chooseZip")
        })]
      })
    }
  },
  7387: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => jx,
      g: () => Yx
    });
    var Kx = Hx(5616),
      rx = Hx(2801),
      vx = Hx(76),
      Bx = Hx(1311),
      ox = Hx.n(Bx),
      fx = Hx(1475),
      cx = Hx(1781),
      Tx = Hx(5607),
      px = Hx(1662),
      hx = Hx(7393),
      Px = Hx(7407),
      Zx = Hx(1482);

    function jx() {
      var xx;
      const [, Ex] = (0, vx.useReducer)((xx => xx + 1), 0);

      function Hx(xx) {
        Tx.d.setFromJson(xx, "player");
        const Hx = Tx.d.saveTexturePack(),
          Kx = Tx.d.toJson();
        Hx.then((xx => {
          xx && (0, Px.c)(Kx)
        })), Ex()
      }
      async function Bx(xx) {
        if (Tx.d.getId() !== xx.metaData.id) {
          if (Tx.d.getId() === rx.l.CUSTOM && Tx.d.getFromFolderName()) {
            const xx = px.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await xx.getResult()) return
          }
          Hx(xx)
        }
      }
      const ox = Kx.c,
        fx = [ox, ...Object.values(rx.l).filter((xx => xx !== ox))];
      return (0, Zx.jsx)(Zx.Fragment, {
        children: (0, Zx.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, Zx.jsx)("div", {
            className: "TexturePackList",
            children: fx.map((xx => (0, Zx.jsx)(Yx, {
              id: xx,
              isSelected: xx === Tx.d.getId(),
              setSelected: Bx
            }, xx)))
          }), Tx.d.getId() === rx.l.CUSTOM && (0, Zx.jsx)(hx.b, {
            folderName: null !== (xx = Tx.d.getFromFolderName()) && void 0 !== xx ? xx : null,
            onTexturePackUpdated: function(xx) {
              Hx(xx)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Yx(xx) {
      let {
        id: Ex,
        isSelected: Hx,
        setSelected: Bx,
        disabled: Tx = !1
      } = xx;
      const [px, hx] = (0, vx.useState)(!0), [Px, jx] = (0, vx.useState)(""), [Yx, Sx] = (0, vx.useState)(""), [dx, Gx] = (0, vx.useState)(""), ux = (0, vx.useRef)({});
      return (0, vx.useEffect)((() => {
        (0, Kx.m)(Ex).then((xx => {
          var Ex;
          xx && (ux.current = xx, hx(!1), jx(ux.current.metaData.name), Sx(ux.current.metaData.author), Gx(null !== (Ex = ux.current.metaData.previewImage) && void 0 !== Ex ? Ex : ""))
        })).catch((xx => {
          console.warn(`Failed to fetch texture pack ${Ex}`, xx)
        }))
      }), [Ex]), (0, Zx.jsxs)(fx.b, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Tx || void 0,
        className: ox()("TexturePack", {
          Selected: Hx,
          Custom: Ex === rx.l.CUSTOM,
          Disabled: Tx
        }),
        onClick: () => {
          px || Tx || Bx(ux.current)
        },
        children: [(0, Zx.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: dx ? `url(${dx})` : void 0
          }
        }), px && (0, Zx.jsx)("div", {
          className: "TexturePackName",
          children: (0, Zx.jsx)(cx.d, {})
        }), !px && Px && (0, Zx.jsx)("div", {
          className: "TexturePackName",
          children: Px
        }), !px && Yx && (0, Zx.jsx)("div", {
          className: "TexturePackAuthor",
          children: Yx
        })]
      })
    }
  },
  7398: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox,
      d: () => Bx,
      h: () => vx
    });
    var Kx = Hx(5312);
    const rx = [xx => xx.strict ? "strict" : "nonStrict", xx => xx.program];

    function vx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Kx = {};
      for (const rx in Hx) Kx[rx] = `\0${rx}\0`;
      return xx(Ex, Kx).replace(/\0(\w+)\0/g, ((xx, Ex) => Hx[Ex]))
    }

    function Bx(xx) {
      return null === xx.file ? null : xx.line > 0 ? `${xx.file}:${xx.line}` : xx.file
    }

    function ox(xx) {
      const Ex = new Map(xx.map((xx => [fx(xx).join("."), xx])));
      if (0 === Ex.size) return [];
      const Hx = Tx([...Ex.values()]);
      return 0 === Hx[0].length ? [] : Hx
    }

    function fx(xx) {
      return rx.map((Ex => Ex(xx)))
    }
    const cx = rx.map((xx => new Set(Kx.d.map(xx)).size));

    function Tx(xx) {
      const Ex = rx.map((Ex => new Set(xx.map(Ex)))),
        Hx = Ex.reduce(((xx, Ex) => xx * Ex.size), 1),
        Kx = Ex.every(((xx, Ex) => 1 === xx.size || xx.size === cx[Ex]));
      if (Hx === xx.length && Kx) return [rx.filter(((xx, Hx) => 1 === Ex[Hx].size)).map((Ex => Ex(xx[0])))];
      let vx = null;
      for (let Bx = 0; Bx < rx.length; Bx++) {
        if (1 === Ex[Bx].size) continue;
        const Hx = px(xx, rx[Bx]).flatMap(Tx);
        (null === vx || Hx.length < vx.length) && (vx = Hx)
      }
      return vx
    }

    function px(xx, Ex) {
      const Hx = new Map;
      for (const rx of xx) {
        var Kx;
        const xx = Ex(rx);
        Hx.set(xx, [...null !== (Kx = Hx.get(xx)) && void 0 !== Kx ? Kx : [], rx])
      }
      return [...Hx.values()]
    }
  },
  37489: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => hx
    });
    var Kx = Hx(1475),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(1811),
      ox = Hx(1803),
      fx = Hx(2589),
      cx = Hx(2395),
      Tx = Hx(1482);

    function px(xx) {
      return Array.isArray(xx) ? xx.map((xx => "object" === typeof xx && "style" in xx && xx.style ? {
        ...xx,
        style: {
          ...xx.style,
          colour: void 0,
          color: void 0
        }
      } : xx)) : xx
    }

    function hx(xx) {
      var Ex, Hx;
      let {
        title: rx,
        buttonText: hx,
        onClick: Px,
        analyticsClick: Zx,
        touchPressOn: jx,
        compact: Yx = !1
      } = xx;
      return (0, Tx.jsxs)(Kx.b, {
        level: 2,
        className: vx()("ShopHyperOffer", {
          Compact: Yx
        }),
        "data-pad-focusable": !0,
        ...(0, Bx.getAnalyticsClickAttributes)(Zx),
        ...jx ? (0, ox.f)(Px, jx) : {
          onClick: Px
        },
        children: [(0, Tx.jsx)(fx.e, {
          className: "ShopHyperOfferLogo"
        }), (0, Tx.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, Tx.jsx)(cx.c, {
            text: null !== (Ex = px(rx)) && void 0 !== Ex ? Ex : ""
          })
        }), !Yx && void 0 !== hx && (0, Tx.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, Tx.jsx)(cx.c, {
            text: null !== (Hx = px(hx)) && void 0 !== Hx ? Hx : ""
          })
        })]
      })
    }
  },
  37341: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Sx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(6526),
      Bx = Hx(1391),
      ox = Hx(1700),
      fx = Hx(1772),
      cx = Hx(1834),
      Tx = Hx(1662),
      px = Hx(4181),
      hx = Hx(1475),
      Px = Hx(1482);
    const Zx = {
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

    function jx(xx) {
      let {
        platform: Ex
      } = xx;
      const Hx = "youtube" === Ex;
      return (0, Px.jsxs)("span", {
        className: rx()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Hx
        }),
        children: [Hx && (0, Px.jsx)(px.e, {
          variant: "white"
        }), !Hx && (0, Px.jsx)(ox.c, {
          name: Zx[Ex].icon,
          kit: "brands"
        })]
      })
    }

    function Yx(xx) {
      let {
        platform: Ex,
        link: Hx,
        editable: Kx,
        userContext: rx,
        onLinksUpdated: px
      } = xx;
      const {
        t: Yx
      } = (0, Bx.J)(), Sx = Zx[Ex];
      if (!Hx && !Kx) return null;

      function dx() {
        var xx;
        if (!rx || !px) return;
        Tx.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Sx.name
            }
          },
          prefixText: vx.D[Ex],
          placeholderText: "playBloxd",
          initialValue: null !== (xx = null === Hx || void 0 === Hx ? void 0 : Hx.handle) && void 0 !== xx ? xx : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Hx ? "general:remove" : void 0
        }).getResult().then((async xx => {
          if ("notificationTornDown" !== xx && null !== xx) try {
            "submit" === xx.type ? await cx.d.setSocialLink(rx, Ex, xx.value) : await cx.d.clearSocialLink(rx, Ex), px()
          } catch (Hx) {
            console.error("Failed to update social link", Hx), Tx.NotificationProvider.showAlertPopup({
              title: Hx.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Hx) {
        const xx = `@${Hx.handle}`;
        return (0, Px.jsxs)(hx.b, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": Sx.color
          },
          href: Hx.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Px.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Px.jsx)(jx, {
              platform: Ex
            }), (0, Px.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Px.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: xx
              })
            })]
          }), Kx && (0, Px.jsx)(hx.b, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, fx.hb)({
              stopPropagation: !0
            }),
            onClick: xx => {
              xx.stopPropagation(), xx.preventDefault(), dx()
            },
            children: (0, Px.jsx)(ox.c, {
              name: "pen-to-square"
            })
          }), !Kx && (0, Px.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Px.jsx)(ox.c, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Px.jsxs)(hx.b, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": Sx.color
        },
        ...(0, fx.hb)(),
        onClick: () => {
          dx()
        },
        children: [(0, Px.jsx)(jx, {
          platform: Ex
        }), (0, Px.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Px.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Sx.name
          }), (0, Px.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: Yx("homePage:profileSocialLinkAdd")
          })]
        }), (0, Px.jsx)(hx.b, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Px.jsx)(ox.c, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Sx(xx) {
      let {
        socialLinks: Ex,
        editable: Hx = !1,
        userContext: Kx,
        onLinksUpdated: rx
      } = xx;
      if (!Hx && 0 === Ex.length) return null;
      const Bx = new Map(Ex.map((xx => [xx.platform, xx]))),
        ox = Hx ? vx.z : Ex.map((xx => xx.platform));
      return (0, Px.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Px.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: ox.map((xx => (0, Px.jsx)(Yx, {
            platform: xx,
            link: Bx.get(xx),
            editable: Hx,
            userContext: Kx,
            onLinksUpdated: rx
          }, xx)))
        })
      })
    }
  },
  37526: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(1482);

    function Bx(xx) {
      let {
        owned: Ex,
        total: Hx
      } = xx;
      return Hx <= 1 ? null : (0, vx.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: Hx
        }, ((xx, Hx) => (0, vx.jsx)("span", {
          className: rx()("TierPip", {
            Filled: Hx < Ex
          })
        }, Hx)))
      })
    }
  },
  37576: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx
    });
    var Kx = Hx(76),
      rx = Hx(5896);

    function vx() {
      const [xx, Ex] = (0, Kx.useState)(!1);
      return (0, Kx.useLayoutEffect)((() => {
        let xx = !0;
        return (0, rx.d)().then((() => {
          xx && Ex(!0)
        })), () => {
          xx = !1
        }
      }), []), xx
    }
  },
  37602: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx
    });
    var Kx = Hx(2437),
      rx = Hx(1834);
    const vx = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(xx, Ex) {
        xx !== this.userContext && this.sendHeld(), this.userContext = xx;
        for (const [Kx, rx] of Ex) this.pending.set(Kx, rx);
        if (null !== this.timer) return;
        const Hx = this.lastSentAt + 1100 - Date.now();
        Hx <= 0 ? this.send(xx) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Hx), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(xx) {
        const Ex = Array.from(this.pending, (xx => {
          let [Ex, Hx] = xx;
          return {
            nH: Ex,
            wH: Hx
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), rx.d.updateCosmetics(xx, Ex).catch((xx => {
          console.error("Failed to update cosmetics", xx)
        }))
      }
    };

    function Bx(xx, Ex) {
      for (const [Hx, Kx] of Ex) xx.setPlayerCosmetics(Hx, Kx);
      if (null === Kx.gameBridge.latest("connectedGame").websocketUrl) vx.save(xx, Ex);
      else
        for (const [Hx, rx] of Ex) Kx.gameBridge.send("updateMyCosmetic", {
          nH: Hx,
          wH: rx
        })
    }
  },
  37417: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => jx,
      f: () => Zx
    });
    Hx(37426);
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(76),
      Bx = Hx(37414);

    function ox(xx, Ex) {
      return Math.max(1, Math.round(xx * Ex))
    }

    function fx(xx, Ex) {
      const Hx = Ex * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        Kx = function(xx, Ex) {
          if (xx.lines) return ox(xx.lineThickness, Ex) % 2;
          if (xx.dot) return ox(xx.dotSize, Ex) % 2;
          return cx(xx, Ex) % 2
        }(xx, Ex),
        rx = Tx(xx.lineThickness * Hx, Kx),
        vx = ox(xx.lineLength, Hx),
        Bx = Math.round(xx.gap * Hx),
        fx = xx.outline > 0 ? ox(xx.outline, Hx) : 0,
        hx = [];
      if (xx.lines && (hx.push({
          x: rx + Bx,
          y: 0,
          w: vx,
          h: rx,
          arm: "right"
        }), hx.push({
          x: -Bx - vx,
          y: 0,
          w: vx,
          h: rx,
          arm: "left"
        }), hx.push({
          x: 0,
          y: rx + Bx,
          w: rx,
          h: vx,
          arm: "down"
        }), xx.tStyle || hx.push({
          x: 0,
          y: -Bx - vx,
          w: rx,
          h: vx,
          arm: "up"
        }), 0 === Bx && hx.push({
          x: 0,
          y: 0,
          w: rx,
          h: rx
        })), xx.dot) {
        const Ex = Tx(xx.dotSize * Hx, Kx),
          vx = xx.lines && 0 === Bx && xx.dotSize > xx.lineThickness ? Math.max(Ex, rx + 2) : Ex,
          ox = (rx - vx) / 2;
        hx.push({
          x: ox,
          y: ox,
          w: vx,
          h: vx
        })
      }
      const Px = hx.map((xx => ({
        ...xx,
        x: xx.x - fx,
        y: xx.y - fx,
        w: xx.w + 2 * fx,
        h: xx.h + 2 * fx
      })));
      let Zx = null,
        jx = null;
      if (xx.circle) {
        const Ex = ox(xx.circleThickness, Hx),
          vx = function(xx, Ex) {
            return xx + (xx % 2 === Ex ? 0 : 1)
          }(cx(xx, Hx), Kx),
          Bx = (rx - vx) / 2;
        Zx = px(Bx, vx, Ex), fx > 0 && (jx = px(Bx - fx, vx + 2 * fx, Ex + 2 * fx))
      }
      return {
        cell: rx,
        fills: hx,
        outlines: fx > 0 ? Px : [],
        ring: Zx,
        ringOutline: jx
      }
    }

    function cx(xx, Ex) {
      return Math.round(xx.circleRadius * Ex * 2 + ox(xx.circleThickness, Ex))
    }

    function Tx(xx, Ex) {
      return Math.max(2 - Ex, 2 * Math.round((xx - Ex) / 2) + Ex)
    }

    function px(xx, Ex, Hx) {
      const Kx = 2 * Hx >= Ex - 1;
      return {
        x: xx,
        y: xx,
        size: Ex,
        border: Math.min(Hx, Math.floor(Ex / 2)),
        filled: Kx
      }
    }
    var hx = Hx(1482);
    const Px = 1.4;

    function Zx(xx, Ex) {
      return xx && Ex ? `scale(${Px})` : "scale(1)"
    }

    function jx(xx) {
      return "classic" === xx.settings.style ? (0, hx.jsx)(dx, {
        ...xx
      }) : (0, hx.jsx)(bx, {
        ...xx
      })
    }
    const Yx = .125;

    function Sx(xx, Ex) {
      const Hx = {};
      if (xx.color !== Bx.f.color && (Hx.color = (0, Bx.k)(xx.color)), xx.opacity !== Bx.f.opacity && (Hx.opacity = xx.opacity / 100), xx.outline !== Bx.f.outline || xx.outlineColor !== Bx.f.outlineColor) {
        const Ex = xx.outline,
          Kx = (0, Bx.k)(xx.outlineColor);
        Hx.textShadow = Ex > 0 ? `-${Ex}px 0 ${Kx}, 0 ${Ex}px ${Kx}, ${Ex}px 0 ${Kx}, 0 -${Ex}px ${Kx}` : "none"
      }
      if (xx.size !== Bx.f.size) {
        const Kx = xx.size / 100;
        Hx.fontSize = Ex ? `calc(max(1.3rem, 18px) * ${Kx})` : `calc(1.3rem * ${Kx})`, Hx.marginTop = `-${Yx}em`, Hx.transformOrigin = `50% calc(50% + ${Yx}em)`
      }
      return Hx
    }

    function dx(xx) {
      let {
        settings: Ex,
        touch: Hx,
        inPreview: Kx,
        inEditor: vx,
        pressed: Bx = !1,
        pressRef: ox
      } = xx;
      return (0, hx.jsx)("div", {
        className: rx()("Crosshair", {
          Touch: Hx,
          CrosshairInPreview: Kx,
          CrosshairInEditor: vx || Kx
        }),
        ref: ox,
        style: {
          transform: Zx(Bx, Ex.growOnClick),
          ...Sx(Ex, Hx)
        },
        children: "+"
      })
    }

    function Gx(xx, Ex) {
      return xx / Ex + "px"
    }

    function ux(xx, Ex, Hx, Kx) {
      return {
        ...tx(xx, Ex, Hx),
        width: Gx(xx.w, Hx),
        height: Gx(xx.h, Hx),
        background: Kx
      }
    }

    function ax(xx, Ex, Hx) {
      return {
        left: Gx(xx.x, Ex),
        top: Gx(xx.y, Ex),
        width: Gx(xx.size, Ex),
        height: Gx(xx.size, Ex),
        borderWidth: Gx(xx.border, Ex),
        borderColor: Hx,
        background: xx.filled ? Hx : void 0
      }
    }
    const Rx = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function tx(xx, Ex, Hx) {
      const [Kx, rx] = xx.arm ? Rx[xx.arm] : [0, 0], vx = Math.round(Ex * Hx);
      return {
        left: Gx(xx.x + Kx * vx, Hx),
        top: Gx(xx.y + rx * vx, Hx)
      }
    }

    function Ax(xx) {
      return xx.arm ? {
        "data-arm": xx.arm,
        "data-x": xx.x,
        "data-y": xx.y
      } : {}
    }

    function bx(xx) {
      let {
        settings: Ex,
        inPreview: Hx,
        inEditor: Kx,
        pressed: ox = !1,
        spread: cx,
        spreadRef: Tx
      } = xx;
      const px = (0, vx.useRef)(null),
        {
          box: Zx,
          dpr: jx
        } = function(xx) {
          const [Ex, Hx] = (0, vx.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, vx.useLayoutEffect)((() => {
            const Ex = xx.current;
            if (!Ex) return;
            const Kx = () => {
              const xx = Ex.getBoundingClientRect(),
                Kx = window.devicePixelRatio || 1;
              Hx((Ex => Ex.dpr === Kx && Ex.box.left === xx.left && Ex.box.top === xx.top && Ex.box.width === xx.width && Ex.box.height === xx.height ? Ex : {
                box: {
                  left: xx.left,
                  top: xx.top,
                  width: xx.width,
                  height: xx.height
                },
                dpr: Kx
              }))
            };
            Kx();
            const rx = new ResizeObserver(Kx);
            return rx.observe(Ex), window.addEventListener("resize", Kx), window.addEventListener("scroll", Kx, !0), () => {
              rx.disconnect(), window.removeEventListener("resize", Kx), window.removeEventListener("scroll", Kx, !0)
            }
          }), [xx]), Ex
        }(px),
        Yx = (0, vx.useRef)(jx);
      Yx.current = jx;
      const Sx = fx(Ex, jx, ox && Ex.growOnClick ? Px : 1),
        dx = function(xx, Ex, Hx) {
          const Kx = Math.round((xx.left + xx.width / 2) * Hx - Ex / 2),
            rx = Math.round((xx.top + xx.height / 2) * Hx - Ex / 2);
          return {
            x: Kx / Hx - xx.left,
            y: rx / Hx - xx.top
          }
        }(Zx, Sx.cell, jx),
        Gx = (0, Bx.k)(Ex.color),
        Rx = (0, Bx.k)(Ex.outlineColor),
        bx = (0, vx.useRef)(0);
      (0, vx.useLayoutEffect)((() => {
        if (Tx) return Tx.current = xx => {
          var Ex;
          bx.current = xx, null === (Ex = px.current) || void 0 === Ex || Ex.querySelectorAll("[data-arm]").forEach((Ex => {
            Object.assign(Ex.style, tx(function(xx) {
              return {
                x: Number(xx.dataset.x),
                y: Number(xx.dataset.y),
                arm: xx.dataset.arm
              }
            }(Ex), xx, Yx.current))
          }))
        }, () => {
          Tx.current = null
        }
      }), [Tx]);
      const Qx = null !== cx && void 0 !== cx ? cx : bx.current;
      return (0, hx.jsx)("div", {
        ref: px,
        className: rx()("CrosshairShapes", {
          CrosshairInPreview: Hx,
          CrosshairInEditor: Kx || Hx,
          CrosshairSpreads: void 0 !== Tx
        }),
        children: (0, hx.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: dx.x,
            top: dx.y,
            opacity: Ex.opacity / 100
          },
          children: (0, hx.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [Sx.ringOutline && (0, hx.jsx)("div", {
              className: "CrosshairRing",
              style: ax(Sx.ringOutline, jx, Rx)
            }), Sx.outlines.map(((xx, Ex) => (0, hx.jsx)("div", {
              className: "CrosshairPart",
              ...Ax(xx),
              style: ux(xx, Qx, jx, Rx)
            }, `o${Ex}`))), Sx.ring && (0, hx.jsx)("div", {
              className: "CrosshairRing",
              style: ax(Sx.ring, jx, Gx)
            }), Sx.fills.map(((xx, Ex) => (0, hx.jsx)("div", {
              className: "CrosshairPart",
              ...Ax(xx),
              style: ux(xx, Qx, jx, Gx)
            }, `f${Ex}`)))]
          })
        })
      })
    }
  },
  37430: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Tx,
      c: () => Yx,
      f: () => jx
    });
    var Kx = Hx(37414);
    const rx = "XH1-",
      vx = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      Bx = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      ox = ["color", "outlineColor"],
      fx = 1 + 3 * ox.length + Bx.length + 1,
      cx = Math.ceil(8 * fx / Math.log2(62)),
      Tx = rx.length + cx;

    function px(xx) {
      let Ex = 90;
      for (const Hx of xx) Ex = 31 * Ex + Hx & 255;
      return Ex
    }
    const hx = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      Px = BigInt(hx.length);

    function Zx(xx, Ex) {
      let Hx = 0n;
      for (const rx of xx) {
        const xx = hx.indexOf(rx);
        if (xx < 0) return null;
        Hx = Hx * Px + BigInt(xx)
      }
      if (Hx >> BigInt(8 * Ex) !== 0n) return null;
      const Kx = [];
      for (let rx = 0; rx < Ex; rx++) Kx.unshift(Number(0xffn & Hx)), Hx >>= 8n;
      return Kx
    }

    function jx(xx) {
      let Ex = "shapes" === xx.style ? 1 : 0;
      vx.forEach(((Hx, Kx) => {
        xx[Hx] && (Ex |= 1 << Kx + 1)
      }));
      const Hx = [Ex];
      for (const rx of ox) {
        const Ex = (0, Kx.g)(rx, xx[rx]);
        Hx.push(Ex >> 16 & 255, Ex >> 8 & 255, 255 & Ex)
      }
      for (const rx of Bx) {
        const {
          min: Ex,
          step: vx
        } = Kx.c[rx];
        Hx.push(Math.round(((0, Kx.g)(rx, xx[rx]) - Ex) / vx))
      }
      return Hx.push(px(Hx)), rx + function(xx, Ex) {
        let Hx = 0n;
        for (const rx of xx) Hx = Hx << 8n | BigInt(rx);
        let Kx = "";
        for (let rx = 0; rx < Ex; rx++) Kx = hx[Number(Hx % Px)] + Kx, Hx /= Px;
        return Kx
      }(Hx, cx)
    }

    function Yx(xx) {
      for (const Ex of xx.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${cx}})`, "gi"))) {
        const xx = Sx(Zx(Ex[1], fx));
        if (xx) return xx
      }
      return null
    }

    function Sx(xx) {
      if (!xx || xx.length !== fx || px(xx.slice(0, -1)) !== xx[xx.length - 1]) return null;
      const Ex = xx[0],
        Hx = {
          ...Kx.f,
          style: 1 & Ex ? "shapes" : "classic"
        };
      vx.forEach(((xx, Kx) => {
        Hx[xx] = 0 !== (Ex & 1 << Kx + 1)
      }));
      let rx = 1;
      for (const Kx of ox) Hx[Kx] = xx[rx] << 16 | xx[rx + 1] << 8 | xx[rx + 2], rx += 3;
      for (const vx of Bx) {
        const {
          min: Ex,
          step: Bx
        } = Kx.c[vx];
        Hx[vx] = (0, Kx.g)(vx, Ex + xx[rx] * Bx), rx++
      }
      return Hx
    }
  },
  37414: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Kx,
      f: () => rx,
      g: () => vx,
      k: () => cx,
      m: () => fx,
      n: () => Tx,
      o: () => ox,
      s: () => Bx
    });
    const Kx = {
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
      rx = Object.freeze({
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

    function vx(xx, Ex) {
      var Hx;
      const {
        min: vx,
        max: Bx,
        step: ox
      } = Kx[xx];
      if (!Number.isFinite(Ex)) return rx[xx];
      const fx = (null !== (Hx = String(ox).split(".")[1]) && void 0 !== Hx ? Hx : "").length,
        cx = Number((Math.round(Ex / ox) * ox).toFixed(fx));
      return Math.min(Bx, Math.max(vx, cx))
    }

    function Bx(xx, Ex, Hx) {
      const Kx = "number" === typeof Hx ? vx(Ex, Hx) : Hx;
      return {
        ...xx,
        [Ex]: Kx
      }
    }

    function ox(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(rx).every((Kx => Hx.includes(Kx) || xx[Kx] === Ex[Kx]))
    }

    function fx(xx) {
      return ox(xx, rx)
    }

    function cx(xx) {
      return `#${xx.toString(16).padStart(6,"0")}`
    }

    function Tx(xx) {
      const Ex = /^#?([0-9a-f]{6})$/i.exec(xx.trim());
      return Ex ? parseInt(Ex[1], 16) : null
    }
  },
  37437: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Tx,
      f: () => px,
      g: () => hx,
      k: () => Px
    });
    var Kx = Hx(76),
      rx = Hx(42),
      vx = Hx(37430),
      Bx = Hx(37414);
    const ox = "crosshairCode";
    let fx = null;
    const cx = new Set;

    function Tx() {
      if (null === fx) {
        var xx;
        const Ex = rx.j.getItem(ox);
        fx = null !== (xx = "string" === typeof Ex ? (0, vx.c)(Ex) : null) && void 0 !== xx ? xx : Bx.f
      }
      return fx
    }

    function px(xx) {
      fx = xx, (0, Bx.m)(xx) ? rx.j.removeItem(ox) : rx.j.setItem(ox, (0, vx.f)(xx));
      for (const Ex of cx) Ex()
    }

    function hx(xx) {
      return cx.add(xx), () => {
        cx.delete(xx)
      }
    }

    function Px() {
      const [xx, Ex] = (0, Kx.useState)(Tx);
      return (0, Kx.useEffect)((() => {
        const xx = () => {
          Ex(Tx())
        };
        return xx(), hx(xx)
      }), []), xx
    }
  },
  37529: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx,
      f: () => Bx,
      i: () => vx
    });
    var Kx = Hx(76);
    const rx = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(xx) {
        var Ex;
        return null !== (Ex = this.inFlight.get(xx)) && void 0 !== Ex ? Ex : 0
      }
      setInFlight(xx, Ex) {
        this.getInFlight(xx) !== Ex && (this.inFlight.set(xx, Ex), this.notify())
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      getLanding(xx) {
        var Ex, Hx;
        return null !== (Ex = null === (Hx = this.landings.get(xx)) || void 0 === Hx ? void 0 : Hx.at(-1)) && void 0 !== Ex ? Ex : null
      }
      hasLanding(xx, Ex) {
        var Hx, Kx;
        return null !== (Hx = null === (Kx = this.landings.get(xx)) || void 0 === Kx ? void 0 : Kx.includes(Ex)) && void 0 !== Hx && Hx
      }
      addLanding(xx, Ex) {
        var Hx;
        const Kx = null !== (Hx = this.landings.get(xx)) && void 0 !== Hx ? Hx : [];
        return this.landings.set(xx, [...Kx, Ex]), this.notify(), () => {
          this.landings.set(xx, this.landings.get(xx).filter((xx => xx !== Ex))), this.notify()
        }
      }
      notify() {
        for (const xx of this.listeners) xx()
      }
    };

    function vx(xx, Ex) {
      const [Hx, vx] = (0, Kx.useState)((() => rx.getInFlight(xx)));
      return (0, Kx.useLayoutEffect)((() => {
        const Ex = () => {
          vx(rx.getInFlight(xx))
        };
        return Ex(), rx.subscribe(Ex)
      }), [xx]), Math.max(0, Ex - Hx)
    }

    function Bx(xx, Ex) {
      let Hx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, Kx.useLayoutEffect)((() => {
        if (Hx) return rx.addLanding(xx, Ex.current)
      }), [xx, Ex, Hx])
    }
  },
  37451: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => vx,
      h: () => Bx,
      i: () => fx,
      l: () => cx,
      p: () => ox
    });
    var Kx = Hx(113),
      rx = Hx(2199);
    const vx = ".bloxdreplay",
      Bx = "application/octet-stream";

    function ox() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${vx}`
    }

    function fx() {
      return !(0, Kx.isMobileApp)()
    }

    function cx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ox();
      return (0, rx.c)(new Blob([xx], {
        type: Bx
      }), Ex), Ex
    }
  },
  37645: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx,
      e: () => vx
    });
    var Kx = Hx(11706);
    let rx = {
      open: async () => {
        throw new Error(Kx.e.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function vx(xx) {
      rx = xx
    }

    function Bx() {
      return rx
    }
  },
  11706: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Bx,
      g: () => cx,
      h: () => Tx,
      l: () => fx
    });
    var Kx = Hx(30);
    const rx = 1500,
      vx = 1e3,
      Bx = {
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
      ox = new Set(Object.values(Bx).filter((xx => "Error" === xx.type)).map((xx => xx.text)));

    function fx(xx) {
      return xx instanceof Error && ox.has(xx.message) ? xx.message : void 0
    }

    function cx(xx) {
      Kx.l.ap("hideBottomMessage", xx.text)
    }

    function Tx(xx) {
      var Ex;
      const Hx = null !== (Ex = xx.timeoutMs) && void 0 !== Ex ? Ex : "Error" === xx.type ? rx : vx;
      Kx.l.ap("showBottomMessage", {
        message: xx.text,
        timeoutLength: Hx,
        type: xx.type
      })
    }
  },
  37408: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx,
      c: () => rx
    });
    var Kx = Hx(25);

    function rx(xx, Ex) {
      return xx && !Ex
    }

    function vx() {
      return rx(Kx.d.get("isTouchScreen"), Kx.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  37534: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      A: () => Tx,
      B: () => Sx,
      c: () => vx,
      f: () => rx,
      h: () => ox,
      i: () => px,
      k: () => cx,
      m: () => Bx,
      o: () => Zx,
      s: () => jx,
      v: () => dx,
      x: () => hx,
      z: () => fx
    });
    var Kx = Hx(468);
    const rx = "bedwarsHud:",
      vx = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function Bx(xx) {
      if ("" !== xx) return {
        "--team": (0, Kx.U)(xx),
        "--teamText": (0, Kx.V)(xx)
      }
    }

    function ox(xx) {
      return `${(0,Kx.R)(xx)} Bed`
    }

    function fx(xx) {
      const Ex = /^_?(\w+) Bed$/.exec(xx);
      return Ex ? (0, Kx.J)(Ex[1]) : null
    }

    function cx(xx, Ex) {
      return xx(`${rx}team_${Ex}`)
    }

    function Tx(xx, Ex) {
      return [...xx.filter((xx => {
        let [Hx] = xx;
        return Hx === Ex
      })), ...xx.filter((xx => {
        let [Hx] = xx;
        return Hx !== Ex
      }))]
    }

    function px(xx, Ex) {
      return xx(`${rx}phase_${Ex}`)
    }

    function hx(xx) {
      switch (xx) {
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
    const Px = new Set(["armour", "damage", "generator"]);

    function Zx(xx, Ex, Hx) {
      return Px.has(Ex) ? xx(`${rx}upgrade_${Ex}`, {
        level: (0, Kx.K)(Hx)
      }) : xx("alarm" === Ex && Hx >= 2 ? `${rx}upgrade_recallAlarm` : `${rx}upgrade_${Ex}`)
    }

    function jx(xx) {
      return xx.chest ? null : vx.map((Ex => {
        let Hx = 0;
        for (const rx of xx.player) {
          var Kx;
          if ((null === rx || void 0 === rx ? void 0 : rx.name) === Ex) Hx += null !== (Kx = rx.amount) && void 0 !== Kx ? Kx : 1
        }
        return Hx
      })).join(",")
    }

    function Yx(xx) {
      return xx.split(",").map(Number)
    }

    function Sx(xx, Ex) {
      const Hx = null === Ex ? void 0 : Yx(Ex);
      return Object.fromEntries(vx.map(((Ex, Kx) => {
        var rx;
        const vx = xx[Ex],
          Bx = null !== (rx = null === vx || void 0 === vx ? void 0 : vx.amount) && void 0 !== rx ? rx : 0,
          ox = null === vx || void 0 === vx ? void 0 : vx.inventoryAmount;
        return [Ex, Hx && void 0 !== ox ? Math.max(0, Bx + Hx[Kx] - ox) : Bx]
      })))
    }

    function dx(xx, Ex) {
      const Hx = Yx(Ex);
      return vx.every(((Ex, Kx) => {
        var rx;
        return (null === (rx = xx[Ex]) || void 0 === rx ? void 0 : rx.inventoryAmount) === Hx[Kx]
      }))
    }
  },
  37370: (xx, Ex, Hx) => {
    function Kx(xx, Ex) {
      return xx && !Ex
    }
    Hx.d(Ex, {
      e: () => Kx
    })
  },
  37337: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => dx,
      i: () => cx,
      l: () => jx,
      m: () => Zx
    });
    var Kx = Hx(727),
      rx = Hx(1460),
      vx = Hx(1404),
      Bx = Hx(1331),
      ox = Hx(2177);
    const fx = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function cx(xx) {
      return fx[xx]
    }

    function Tx(xx) {
      return (0, ox.c)(xx) ? "outdated" : xx instanceof Kx.c ? 429 === xx.httpCode ? "busy" : "server" : "offline"
    }

    function px(xx, Ex, Hx) {
      return (0, Bx.postJsonWithMetricsCookiesAndJsonResponse)(`${vx.clientSideServerUrls.indexUrl}${Ex}`, Hx, {
        retries: 3
      }, xx.getMetricsCookies()).catch((xx => (console.error("Bad response from the server when trying to change name:", Ex, xx), {
        outcome: "failed",
        failure: Tx(xx)
      })))
    }

    function hx(xx) {
      return "outcome" in xx && "failed" === xx.outcome
    }

    function Px(xx) {
      return console.error("Error when trying to get with new name from DB", xx), {
        outcome: "refused",
        message: xx
      }
    }
    async function Zx(xx) {
      const Ex = await px(xx, "/index/name/random", {});
      return hx(Ex) ? Ex : "err" in Ex ? Px(Ex.err) : (xx.setPlayerName(Ex.name), {
        outcome: "changed",
        name: Ex.name
      })
    }
    async function jx(xx, Ex) {
      const Hx = await px(xx, "/index/name/update", {
        name: Ex
      });
      return hx(Hx) ? Hx : "err" in Hx ? Px(Hx.err) : Hx.nameExists ? {
        outcome: "taken"
      } : (xx.setPlayerName(Ex), {
        outcome: "changed",
        name: Ex
      })
    }

    function Yx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Kx = 1 === Ex ? 1 : 10 ** (Ex - 1),
        vx = String(Kx + Math.floor(Hx() * (10 ** Ex - Kx)));
      return `${xx.slice(0,rx.g-Ex)}${vx}`
    }
    const Sx = [1, 2, 3, 4];
    async function dx(xx, Ex) {
      const Hx = await jx(xx, Ex);
      if ("taken" !== Hx.outcome) return Hx;
      for (const Kx of Sx) {
        const Hx = Yx(Ex, Kx),
          rx = await jx(xx, Hx);
        if ("taken" !== rx.outcome) return rx
      }
      return {
        outcome: "taken"
      }
    }
  },
  37397: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => ox,
      g: () => vx,
      k: () => Bx
    });
    var Kx = Hx(37376);
    let rx = null;

    function vx(xx) {
      rx = null === xx ? null : {
        ...xx
      }
    }

    function Bx(xx) {
      return null === rx ? xx : {
        horizontal: Math.min(xx.horizontal, rx.horizontal),
        vertical: Math.min(xx.vertical, rx.vertical)
      }
    }

    function ox(xx) {
      const [Ex, Hx] = (0, Kx.d)(xx);
      return null === rx ? [Ex, Hx] : [Math.max(xx[0], Math.min(Ex, rx.horizontal)), Math.max(xx[1], Math.min(Hx, rx.vertical))]
    }
  },
  37395: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => ox,
      h: () => fx
    });
    var Kx = Hx(25);
    const rx = 24,
      vx = "farNametags",
      Bx = 1e5;

    function ox() {
      var xx;
      return null === (xx = Kx.d.get("showDistantNametags")) || void 0 === xx || xx
    }

    function fx() {
      var xx;
      return null !== (xx = function() {
        const xx = new URLSearchParams(window.location.search).get(vx),
          Ex = null === xx || "" === xx ? NaN : Number(xx);
        return Number.isFinite(Ex) && Ex >= 0 ? Math.min(Ex, Bx) : null
      }()) && void 0 !== xx ? xx : ox() ? 0 : rx
    }
  },
  7411: (xx, Ex, Hx) => {
    function Kx(xx, Ex) {
      return Bx(xx, Ex)
    }

    function rx(xx, Ex) {
      return Bx(vx(xx), vx(Ex))
    }

    function vx(xx) {
      var Ex, Hx, Kx, rx, vx;
      return {
        textureOverrides: null !== (Ex = xx.textureOverrides) && void 0 !== Ex ? Ex : {},
        modelOverrides: null !== (Hx = xx.modelOverrides) && void 0 !== Hx ? Hx : {},
        skyBoxes: null !== (Kx = xx.skyBoxes) && void 0 !== Kx ? Kx : {},
        customCss: null !== (rx = xx.customCss) && void 0 !== rx ? rx : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (vx = xx.animations) && void 0 !== vx ? vx : {}
      }
    }

    function Bx(xx, Ex) {
      if (xx === Ex) return !0;
      if ("object" !== typeof xx || "object" !== typeof Ex || null === xx || null === Ex || Array.isArray(xx) !== Array.isArray(Ex)) return !1;
      const Hx = xx,
        Kx = Ex,
        rx = Object.keys(Hx);
      return rx.length === Object.keys(Kx).length && rx.every((xx => Object.prototype.hasOwnProperty.call(Kx, xx) && Bx(Hx[xx], Kx[xx])))
    }
    Hx.d(Ex, {
      e: () => rx,
      g: () => Kx
    })
  },
  7407: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx,
      g: () => ox
    });
    var Kx = Hx(2801),
      rx = Hx(7411);
    let vx = null;

    function Bx(xx) {
      vx = {
        pack: xx.metaData.id === Kx.b ? null : xx
      }
    }

    function ox(xx) {
      return !(null === vx || !(0, rx.g)(vx.pack, xx)) && (vx = null, !0)
    }
  },
  37402: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => cx,
      f: () => px,
      g: () => Tx
    });
    var Kx = Hx(911),
      rx = Hx(113),
      vx = Hx(784),
      Bx = Hx(1015);
    const ox = new Set(["mali_bifrost"]);

    function fx() {
      return !1
    }

    function cx() {
      if (Bx.f) return;
      const xx = (0, rx.pageOperatingSystem)();
      if ("android" !== xx && "windows" !== xx) return;
      if ("windows" === xx) {
        if ((0, Bx.d)("webgl_default")) return;
        return xx => "qualcomm" === (0, rx.normaliseGpuVendor)((0, vx.c)(xx).vendor)
      }
      const Ex = (0, Kx.s)();
      return null !== Ex && ox.has(Ex) ? (0, Bx.d)("bifrost_webgl2") ? void 0 : xx => (0, Kx.q)((0, vx.c)(xx).vendor, Ex) : (0, Bx.d)("webgl_default") ? void 0 : fx
    }

    function Tx(xx, Ex) {
      if ("override" === xx) return () => !0;
      const Hx = Ex();
      return "setting" === xx && Hx === fx ? void 0 : Hx
    }
    async function px() {
      try {
        const xx = cx(),
          Ex = navigator.gpu;
        if (void 0 === xx || xx === fx || void 0 === Ex) return !1;
        const Hx = await (0, vx.n)(Ex, {
          seed: !1,
          compatibility: xx
        });
        return "string" !== typeof Hx && Hx.compatibility && !(0, vx.f)(Hx.adapter)
      } catch (xx) {
        return console.error("WebGPU compatibility-mode adapter request failed.", xx), !1
      }
    }
  },
  37539: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => rx,
      d: () => Bx
    });
    const Kx = [{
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

    function rx(xx) {
      let Ex, Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof xx) {
        if (!Number.isFinite(xx)) return "0";
        if (Math.abs(xx) < 100) {
          const Ex = xx < 0 ? "-" : "",
            Hx = Math.abs(xx);
          return Hx >= 10 ? `${Ex}${Hx.toFixed(1).replace(/\.0$/,"")}` : `${Ex}${Hx.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Ex = BigInt(Math.floor(xx))
      } else Ex = xx;
      const rx = Ex < 0n ? -Ex : Ex,
        vx = Ex < 0n ? "-" : "",
        Bx = rx.toString();
      if (Bx.length <= Hx) return `${vx}${Bx}`;
      const ox = 3 * Math.floor((Bx.length - 1) / 3);
      if (ox < 3) return `${vx}${Bx}`;
      if (ox > 3 * Kx.length) {
        const xx = Bx[0],
          Ex = Bx.slice(1, 3).replace(/0+$/, "");
        return `${vx}${Ex?`${xx}.${Ex}`:xx}e${Bx.length-1}`
      }
      const {
        threshold: fx,
        suffix: cx
      } = Kx[Kx.length - ox / 3], Tx = rx / fx, px = Number(1000n * (rx % fx) / fx), hx = Number(Tx) + px / 1e3;
      let Px;
      return Px = hx >= 100 ? Math.floor(hx).toString() : hx >= 10 ? hx.toFixed(1).replace(/\.0$/, "") : hx.toFixed(2).replace(/\.?0+$/, ""), `${vx}${Px}${cx}`
    }
    const vx = Kx.map((xx => {
      let {
        threshold: Ex,
        suffix: Hx
      } = xx;
      return {
        threshold: Number(Ex),
        suffix: Hx
      }
    })).filter((xx => {
      let {
        threshold: Ex
      } = xx;
      return Number.isFinite(Ex)
    }));

    function Bx(xx) {
      const Ex = Math.abs(xx),
        Hx = xx < 0 ? "-" : "";
      for (const {
          threshold: Kx,
          suffix: rx
        }
        of vx)
        if (Ex >= Kx) {
          const xx = Ex / Kx;
          if (xx >= 1e3) return `${Hx}${Ex.toExponential(2).replace("e+","e")}`;
          let vx;
          return vx = xx >= 100 ? Math.floor(xx).toString() : xx >= 10 ? xx.toFixed(1).replace(/\.0$/, "") : xx.toFixed(2).replace(/\.?0+$/, ""), `${Hx}${vx}${rx}`
        } return `${Hx}${Ex}`
    }
  },
  37376: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => rx
    });
    var Kx = Hx(873);

    function rx(xx) {
      return [Math.max(Kx.f.maxChunkHorizAddDistance, xx[0]), Math.max(Kx.f.maxChunkVertAddDistance, xx[1])]
    }
  },
  37483: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => px,
      f: () => Bx,
      g: () => cx,
      h: () => fx
    });
    var Kx = Hx(468);
    const rx = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      vx = {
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

    function Bx(xx) {
      var Ex;
      return null !== (Ex = vx[xx]) && void 0 !== Ex ? Ex : {
        translationKey: ""
      }
    }
    const ox = {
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

    function fx(xx) {
      return rx.includes(xx)
    }

    function cx(xx) {
      var Ex;
      return !0 === (null === xx || void 0 === xx || null === (Ex = xx.customAttributes) || void 0 === Ex ? void 0 : Ex.cannotEnchant)
    }

    function Tx(xx) {
      const Ex = Math.sin(xx / 80),
        Hx = xx => {
          if (xx <= 0) return 0;
          if (xx > 1) return 1;
          let Ex = 0;
          const Hx = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let Kx = 0; Kx < Hx.length; Kx++) {
            Ex += (Kx % 2 === 0 ? 1 : -1) * Hx[Kx] * Math.pow(xx, 2 + Kx) / (2 + Kx)
          }
          return 72 * Ex
        },
        Kx = .3 - .78 * Ex,
        rx = .5 - .78 * Ex,
        vx = .6 - .7 * Ex,
        Bx = .8 - .6 * Ex;
      let ox = Hx(Kx),
        fx = Hx(rx) - ox,
        cx = Hx(vx) - fx - ox,
        Tx = Hx(Bx) - cx - fx - ox;
      Kx < .041 && (fx /= 1 - ox, cx /= 1 - ox, Tx /= 1 - ox, ox = 0), rx < .041 && (ox /= 1 - fx, cx /= 1 - fx, Tx /= 1 - fx, fx = 0), vx < .041 && (ox /= 1 - cx, fx /= 1 - cx, Tx /= 1 - cx, cx = 0), Bx < .041 && (ox /= 1 - Tx, fx /= 1 - Tx, cx /= 1 - Tx, Tx = 0);
      return {
        commonProb: ox,
        uncommonProb: fx,
        rareProb: cx,
        epicProb: Tx,
        legendaryProb: 1 - (Tx + cx + fx + ox)
      }
    }

    function px(xx, Ex) {
      const {
        min: Hx,
        max: rx
      } = ox[xx][Ex], vx = Kx.e.sampleUniformIntDistribution(Hx, rx, "includeMax");
      return {
        ...Tx(vx),
        level: vx
      }
    }
  },
  37593: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Kx
    });
    const Kx = 10
  },
  37462: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Kx,
      f: () => rx,
      i: () => ox,
      l: () => vx,
      m: () => Bx
    });
    const Kx = 4194304,
      rx = 16777216,
      vx = 25,
      Bx = 4096,
      ox = 8192
  },
  37458: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => vx,
      h: () => fx,
      i: () => rx,
      l: () => ox,
      p: () => Bx,
      q: () => Tx,
      u: () => cx,
      y: () => px
    });
    var Kx = Hx(37462);
    const rx = "/v1/part",
      vx = "/v1/finish",
      Bx = "/v1/release",
      ox = "/v1/relay",
      fx = Kx.e,
      cx = 6e4,
      Tx = 15e3;

    function px(xx) {
      return Math.ceil(xx / 16384 * 1e3)
    }
  },
  37426: () => {},
  37583: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);