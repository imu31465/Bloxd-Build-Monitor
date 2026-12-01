export const id = 93;
export const ids = [93];
export const modules = {
  35837: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      EverythingMenu: () => Mo
    });
    var rx = Ox(64),
      Kx = Ox(1271),
      hx = Ox.n(Kx),
      cx = Ox(1360),
      Jx = Ox(1641),
      tx = Ox(2465),
      Sx = Ox(1778),
      Dx = Ox(1281),
      ox = Ox(1484);

    function ix(xx) {
      return !!xx.iconElement || !!xx.faIcon
    }

    function Xx(xx) {
      var Hx;
      let {
        items: Ox,
        link: rx,
        onClick: Kx,
        selectedItemId: Xx,
        className: Ix,
        padStartsOnTab: jx = !0
      } = xx;
      const {
        t: Nx
      } = (0, cx.D)(), Ax = (0, Dx.i)(), fx = [];
      for (const hx of Ox) {
        var Tx;
        const xx = fx[fx.length - 1];
        var ax;
        if (xx && xx.title === (null !== (Tx = hx.section) && void 0 !== Tx ? Tx : null)) xx.items.push(hx);
        else fx.push({
          title: null !== (ax = hx.section) && void 0 !== ax ? ax : null,
          items: [hx]
        })
      }
      const Px = Ax && Ox.every(ix);
      return (0, ox.jsxs)("div", {
        className: hx()("MenuSideBarBody", Ix),
        "data-pad-tabs": "2",
        children: [fx.map(((xx, Hx) => {
          var Ox;
          return (0, ox.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [xx.title && (0, ox.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: Nx(xx.title)
            }), xx.items.map((xx => {
              var Hx;
              const Ox = ix(xx);
              return (0, ox.jsxs)("div", {
                "data-pad-tab": !0,
                "data-pad-selected": Xx === xx.id ? "true" : void 0,
                "data-pad-default-focus": jx && Xx === xx.id || void 0,
                className: hx()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: Xx === xx.id
                }),
                onClick: () => {
                  Kx(xx.id)
                },
                children: [Ox && (0, ox.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (Hx = xx.iconElement) && void 0 !== Hx ? Hx : (0, ox.jsx)(Jx.e, {
                    name: xx.faIcon
                  })
                }), (!Ax || !Ox) && (0, ox.jsx)("div", {
                  children: Nx(xx.title)
                }), xx.redDot && (0, ox.jsx)(tx.e, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, xx.id)
            }))]
          }, null !== (Ox = xx.title) && void 0 !== Ox ? Ox : Hx)
        })), rx && (0, ox.jsxs)("div", {
          ...(0, Sx.U)(),
          "data-pad-destructive": null === (Hx = rx.padDestructive) || void 0 === Hx || Hx || void 0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": Px ? Nx(rx.title) : void 0,
          title: Px ? Nx(rx.title) : void 0,
          onClick: rx.onClick,
          children: [(0, ox.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, ox.jsx)(Jx.e, {
              name: rx.faIcon
            })
          }), !Px && (0, ox.jsx)("div", {
            children: Nx(rx.title)
          }), !Px && (0, ox.jsx)(Jx.e, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var Ix = Ox(3253),
      jx = Ox(1289),
      Nx = Ox(3633),
      Ax = Ox(4603),
      fx = Ox(99),
      Tx = Ox(2318),
      ax = Ox(3499),
      Px = Ox(3503),
      zx = Ox(2027),
      Wx = Ox(1636),
      Yx = Ox(6192),
      Fx = Ox(17),
      ux = Ox(35840);

    function dx(xx) {
      let {
        setApplySettingsCallback: Hx
      } = xx;
      const {
        clientEscMenuOptions: Ox
      } = (0, Fx.k)(["clientEscMenuOptions"]), [Kx, hx] = (0, rx.useState)(!1), [cx, Jx] = (0, rx.useState)(!1), [tx, Dx] = (0, rx.useState)(6400), [ix, Xx] = (0, rx.useState)(3600), [Ix, jx] = (0, rx.useState)(!1), [Nx, Ax] = (0, rx.useState)(!1);

      function fx(xx) {
        const Hx = "screenshot" === xx ? Jx : hx;
        Hx(!0);
        const Ox = Ix ? "normals" : Nx ? "depth" : null;
        ux.devTools.downloadScene(xx, {
          width: tx,
          height: ix,
          colouring: Ox
        }).catch((xx => {
          console.error("Couldn't download the scene", xx)
        })).finally((() => {
          Hx(!1)
        }))
      }
      return (0, ox.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, ox.jsx)(Yx.b, {
          label: "Disable Ambient Occlusion",
          checked: Ox.disableAmbientOcclusion,
          onClick: xx => {
            Fx.b.setClientEscMenuOptions({
              disableAmbientOcclusion: xx
            }), Hx((() => Yx.n))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), ux.devTools.supports("ambientLight") && (0, ox.jsx)(Yx.j, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: Ox.ambientLightIntensity,
          onChange: xx => {
            ux.devTools.setAmbientLightIntensity(xx).then((() => {
              Fx.b.setClientEscMenuOptions({
                ambientLightIntensity: xx
              })
            })).catch((xx => {
              console.error("Couldn't set the ambient light", xx)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), ux.devTools.supports("weaponRaycasts") && (0, ox.jsx)(Yx.b, {
          label: "Show Weapon Raycasts",
          checked: Ox.showWeaponRaycasts,
          onClick: xx => {
            Fx.b.setClientEscMenuOptions({
              showWeaponRaycasts: xx
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), ux.devTools.supports("sceneDownload") && (0, ox.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, ox.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, ox.jsx)(Yx.b, {
              label: "Apply normal-based coloring",
              checked: Ix,
              onClick: xx => {
                jx(xx), xx && Ax(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, ox.jsx)(Yx.b, {
              label: "Apply depth-based coloring",
              checked: Nx,
              onClick: xx => {
                Ax(xx), xx && jx(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, ox.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, ox.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, ox.jsx)(zx.b, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (xx, Hx) => {
                  const Ox = parseInt(xx) || 6400;
                  Dx(Ox)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: tx.toString()
              }), (0, ox.jsx)("span", {
                children: "X"
              }), (0, ox.jsx)(zx.b, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (xx, Hx) => {
                  const Ox = parseInt(xx) || 3600;
                  Xx(Ox)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: ix.toString()
              })]
            }), (0, ox.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, ox.jsxs)(Sx.g, {
                onClick: () => {
                  fx("screenshot")
                },
                disabled: cx,
                children: [cx && (0, ox.jsx)(Wx.c, {}), "Download Screenshot"]
              }), (0, ox.jsxs)(Sx.g, {
                onClick: () => {
                  fx("glb")
                },
                disabled: Kx,
                children: [Kx && (0, ox.jsx)(Wx.c, {}), "Download GLB"]
              })]
            })]
          }), (0, ox.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var Gx = Ox(142),
      bx = Ox(1294),
      Mx = Ox(35846),
      Qx = Ox(4376),
      mx = Ox(1844),
      sx = Ox(1452),
      nx = Ox(1416),
      lx = Ox(2438),
      ex = Ox(1824),
      px = Ox(409),
      Ex = Ox(701),
      Rx = Ox(3269),
      Ux = Ox(3330);
    const qx = "store:retiredRankEnds";

    function Lx(xx) {
      let {
        until: Hx,
        className: Ox
      } = xx;
      const {
        t: rx,
        selectedLanguage: Kx
      } = (0, cx.D)(), hx = new Date(Hx).toLocaleDateString((0, cx.p)(Kx.code, qx), {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      return (0, ox.jsx)("span", {
        className: Ox,
        children: rx(qx, {
          date: hx
        })
      })
    }
    var Vx = Ox(3260),
      wx = Ox(4408),
      Bx = Ox(3264),
      Zx = Ox(1999),
      gx = Ox(4401);
    const Cx = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function kx(xx, Hx) {
      return null !== Hx && void 0 !== Hx ? Hx : wx.q[xx]
    }

    function yx(xx, Hx) {
      let {
        store: Ox,
        managementUrl: rx
      } = xx;
      if (!(0, wx.j)(Ox)) return null;
      return {
        store: Ox,
        url: Ox === Hx || !(0, Bx.c)(Hx) ? kx(Ox, rx) : null
      }
    }
    async function vx() {
      try {
        return function(xx) {
          const Hx = new Map;
          for (const {
              store: Ox,
              status: rx,
              autoRenewStatus: Kx,
              managementUrl: hx
            }
            of Object.values(xx.subscriptions)) !(0, wx.j)(Ox) || (0, wx.n)(rx) || "willNotRenew" === Kx || Hx.has(Ox) || Hx.set(Ox, kx(Ox, hx));
          return Array.from(Hx, (xx => {
            let [Hx, Ox] = xx;
            return {
              store: Hx,
              managementUrl: Ox
            }
          }))
        }(await (0, Zx.j)((0, gx.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (xx) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", xx), null
      }
    }
    var xH = Ox(4413),
      HH = Ox(224),
      OH = Ox(1979),
      rH = Ox(1430),
      KH = Ox(4434);

    function hH(xx, Hx, Ox) {
      const rx = Ex.o[(0, Ex.j)(Ex.o, Hx)],
        Kx = void 0 === rx ? void 0 : (0, HH.b)(xx.entitlements, rx.entitlementId);
      return void 0 === Kx || null === Kx.expiresAt || (0, wx.g)(Kx) <= Ox ? null : Kx.willRenew && null === Kx.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(Kx.expiresAt, Ox)
      } : {
        renews: !1,
        at: (0, wx.g)(Kx)
      }
    }
    var cH = Ox(4399);
    const JH = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function tH(xx) {
      return xx instanceof xH.d && "storeUnavailable" === xx.code ? (console.warn("Billing: the store didn't take a subscription change:", xx), "store:subscriptionStoreUnavailable") : xx instanceof xH.d && "subscriptionActionUnavailable" === xx.code ? (console.warn("Billing: a subscription action billing no longer offers:", xx), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", xx), "store:subscriptionChangeFailed")
    }
    async function SH() {
      try {
        var xx;
        const {
          offering: Hx
        } = await (0, gx.getBillingClient)().getOfferings((0, Rx.l)(Ex.d.id).placementId);
        return null !== (xx = null === Hx || void 0 === Hx ? void 0 : Hx.packages.find(cH.isPricedPackage)) && void 0 !== xx ? xx : null
      } catch (Hx) {
        return console.warn("Billing: loading the rank plan's price failed:", Hx), null
      }
    }

    function DH(xx) {
      const {
        userContext: Hx
      } = (0, jx.b)(), {
        superRankInfo: Ox
      } = Hx, Kx = (0, Vx.usePurchasesAllowed)(), hx = (0, px.Ec)(Ox), cx = xx && Kx && (hx || Hx.ranksMayChange), [Jx, tx] = (0, rx.useState)(null), [Sx, Dx] = (0, rx.useState)(!1), [ox, ix] = (0, rx.useState)(!1), [Xx, Ix] = (0, rx.useState)(null);
      (0, rx.useEffect)((() => {
        if (!cx) return;
        let xx = !1;
        const Ox = () => {
          Promise.all([(0, gx.getBillingClient)().getSubscriptions(), SH()]).then((Ox => {
            let [rx, Kx] = Ox;
            xx || (tx({
              for: Hx,
              answer: rx,
              pkg: Kx
            }), Dx(!1))
          }), (Hx => {
            console.error("Billing: loading the player's subscriptions failed:", Hx), xx || Dx(!0)
          }))
        };
        Ox();
        const rx = OH.c.addRefetchListener("billing", Ox);
        return () => {
          xx = !0, rx()
        }
      }), [cx, Hx]);
      const Nx = cx && hx && null !== Jx && Jx.for === Hx ? function(xx, Hx, Ox, rx) {
        var Kx;
        const {
          customerInfo: hx,
          actions: cx
        } = xx, Jx = Ex.o[(0, Ex.j)(Ex.o, Hx)], tx = void 0 === Jx ? void 0 : (0, HH.b)(hx.entitlements, Jx.entitlementId), Sx = hH(hx, Hx, rx);
        if (void 0 === tx || null === Sx) return null;
        const Dx = Object.entries(hx.subscriptions).find((xx => {
          let [, Hx] = xx;
          return Hx.productId === tx.productId && Hx.store === tx.store && !(0, wx.n)(Hx.status)
        }));
        if (void 0 === Dx) return null;
        const [ox, ix] = Dx, Xx = (0, Vx.getBillingStore)(), Ix = (null === Ox || void 0 === Ox ? void 0 : Ox.productId) === ix.productId && ix.store === Xx;
        return {
          key: ox,
          tierId: Hx,
          info: ix,
          actions: null !== (Kx = (0, HH.b)(cx, ox)) && void 0 !== Kx ? Kx : JH,
          date: Sx,
          pkg: Ix ? Ox : null,
          storePage: yx(ix, Xx)
        }
      }(Jx.answer, Ox.tier, Jx.pkg, Date.now()) : null;
      return {
        subscription: Nx,
        loadFailed: cx && hx && Sx,
        busy: ox,
        errorKey: Xx,
        change: async function(xx) {
          if (null === Nx || ox) return;
          ix(!0), Ix(null);
          const Ox = (0, gx.getBillingClient)();
          try {
            const rx = await ("cancel" === xx ? Ox.cancelSubscription(Nx.key) : Ox.resumeSubscription(Nx.key));
            tx({
              for: Hx,
              answer: rx,
              pkg: Nx.pkg
            }), (0, KH.h)()
          } catch (rx) {
            Ix(tH(rx))
          } finally {
            ix(!1)
          }
        },
        openManagePage: async function() {
          if (null === Nx || ox) return;
          const xx = window.open("", "_blank");
          ix(!0), Ix(null);
          try {
            const Hx = await (0, gx.getBillingClient)().subscriptionManagementUrl(Nx.key, rH.f.get().getCurrentLanguageCode());
            null === xx ? window.open(Hx, "_blank", "noopener") : (xx.opener = null, xx.location.href = Hx)
          } catch (Hx) {
            null === xx || void 0 === xx || xx.close(), Ix(tH(Hx))
          } finally {
            ix(!1)
          }
        }
      }
    }
    var oH = Ox(1662),
      iH = Ox(4464);

    function XH(xx, Hx) {
      return new Date(xx).toLocaleDateString(Hx, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function IH(xx) {
      var Hx;
      let {
        showing: Ox,
        className: rx
      } = xx;
      const {
        t: Kx,
        selectedLanguage: tx
      } = (0, cx.D)(), {
        subscription: Dx,
        loadFailed: ix,
        busy: Xx,
        errorKey: Ix,
        change: jx,
        openManagePage: Nx
      } = DH(Ox);
      if (ix) return (0, ox.jsx)("div", {
        className: hx()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", rx),
        children: Kx("store:subscriptionLoadFailed")
      });
      if (null === Dx) return null;
      const {
        date: Ax,
        info: fx,
        actions: Tx,
        pkg: ax,
        storePage: Px
      } = Dx, zx = Ax.renews ? "store:renewsOn" : "store:endsOn", Wx = XH(Ax.at, (0, cx.p)(tx.code, zx)), Yx = Kx((0, Rx.l)(Dx.tierId).nameKey), Fx = null !== fx.billingIssueDetectedAt, ux = null === Px ? null : Kx("store:manageInStore", {
        store: Cx[Px.store]
      }), dx = null !== (Hx = null === Px || void 0 === Px ? void 0 : Px.url) && void 0 !== Hx ? Hx : null;
      return (0, ox.jsxs)("div", {
        className: hx()("RankSubscriptionManage", rx),
        children: [(0, ox.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [Kx(zx, {
            date: Wx
          }), Ax.renews && null !== ax && (0, Vx.subscriptionsSold)() && (0, ox.jsxs)(ox.Fragment, {
            children: [" \xb7 ", Kx("store:pricePerMonth", {
              price: (0, iH.d)(ax)
            })]
          })]
        }), Fx && (0, ox.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, ox.jsx)(Jx.e, {
            name: "triangle-exclamation"
          }), " ", Kx("store:paymentFailing", {
            rank: Yx
          })]
        }), null !== ux && null === dx && (0, ox.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: ux
        }), (0, ox.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== dx && (0, ox.jsx)(Sx.h, {
            onClick: () => {
              window.open(dx, "_blank", "noopener")
            },
            children: ux
          }), Tx.manage && (0, ox.jsx)(Sx.h, {
            disabled: Xx,
            onClick: () => {
              Nx()
            },
            children: Kx(Fx ? "store:updatePayment" : "payments:manageSubscription")
          }), Tx.resume && (0, ox.jsx)(Sx.g, {
            loading: Xx,
            onClick: () => {
              jx("resume")
            },
            children: Kx("store:resumeSubscription")
          }), Tx.cancel && (0, ox.jsx)(Sx.M, {
            loading: Xx,
            onClick: () => {
              (async function(xx, Hx, Ox) {
                const rx = Date.now() >= xx.info.currentPeriodEnd;
                return !0 === await oH.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: rx ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: Hx
                    },
                    subtitle: {
                      rank: Hx,
                      date: Ox
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              })(Dx, Yx, XH(fx.currentPeriodEnd, (0, cx.p)(tx.code, "store:cancelKeepsUntil"))).then((xx => {
                xx && jx("cancel")
              }))
            },
            children: Kx("store:cancelSubscription")
          })]
        }), null !== Ix && (0, ox.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: Kx(Ix)
        })]
      })
    }
    var jH = Ox(3355),
      NH = Ox(3880);

    function AH(xx) {
      const {
        t: Hx,
        selectedLanguage: Ox
      } = (0, cx.D)(), {
        userContext: Kx
      } = (0, jx.b)(), {
        superRankInfo: hx
      } = Kx, Jx = (0, Vx.usePurchasesAllowed)(), tx = xx && ((0, px.Ec)(hx) || Kx.ranksMayChange) && Jx, {
        accountId: Sx,
        data: Dx
      } = (0, NH.h)(KH.e, tx);
      if ((0, rx.useEffect)((() => {
          if (tx) return KH.e.watchAccount(), OH.c.addRefetchListener("billing", (xx => {
            "reconnected" === xx ? KH.e.refreshAfterReconnect() : KH.e.refresh()
          }))
        }), [tx]), !tx || !(0, px.Ec)(hx) || null === Dx || Sx !== Kx.whamm) return null;
      const ox = hH(Dx, hx.tier, Date.now());
      if (null === ox) return null;
      const ix = ox.renews ? "store:renewsOn" : "store:endsOn",
        Xx = (0, cx.f)(Ox.code, ix, ox.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        Ix = (0, Vx.getBillingStore)(),
        Nx = null !== Ix && (0, wx.j)(Ix) ? function(xx, Hx) {
          const Ox = Object.values(xx.subscriptions).find((xx => xx.store === Hx && !(0, wx.n)(xx.status)));
          return void 0 === Ox ? null : kx(Hx, Ox.managementUrl)
        }(Dx, Ix) : null;
      return {
        text: Hx(ix, {
          date: Xx
        }),
        manageUrl: Nx
      }
    }
    var fH = Ox(1672),
      TH = Ox(1388),
      aH = Ox(6062),
      PH = Ox(1803),
      zH = Ox(5256),
      WH = Ox(3577);

    function YH(xx) {
      let {
        showing: Hx
      } = xx;
      const {
        t: Ox
      } = (0, cx.D)(), {
        data: rx,
        failed: Kx
      } = (0, NH.h)(zH.h, Hx);
      return 0 === (null === rx || void 0 === rx ? void 0 : rx.length) || null === rx && !Kx ? null : (0, ox.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, ox.jsx)("div", {
          className: "AccountSettingsLabel",
          children: Ox("paymentHistory:title")
        }), null === rx && Kx && (0, ox.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: Ox("paymentHistory:loadFailed")
        }), null !== rx && (0, ox.jsx)("ul", {
          className: "PaymentHistoryList",
          children: rx.map((xx => (0, ox.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, ox.jsx)(WH.c, {
              entry: xx
            }), (0, ox.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, ox.jsx)("div", {
                children: (0, WH.e)(Ox, xx)
              }), (0, ox.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(xx.at).toLocaleDateString(), "number" === typeof xx.orderId && ` \xb7 ${Ox("paymentHistory:order",{orderId:xx.orderId})}`]
              })]
            })]
          }, (0, zH.e)(xx))))
        })]
      })
    }
    var FH = Ox(2532);

    function uH() {
      (0, FH.d)({
        titleKey: "payments:logInToRestore"
      })
    }

    function dH(xx) {
      let {
        status: Hx
      } = xx;
      switch (Hx) {
        case "restored":
          return (0, KH.h)(), {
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

    function GH() {
      const xx = (0, gx.usePageBillingClient)(),
        {
          userContext: Hx
        } = (0, jx.b)(),
        [Ox, Kx] = (0, rx.useState)(!1),
        [hx, cx] = (0, rx.useState)(null);
      return {
        restoring: Ox,
        notice: hx,
        restore: () => {
          Hx.isLoggedIn() ? (Kx(!0), cx(null), xx.restorePurchases().then(dH, (xx => xx instanceof xH.d && "loginRequired" === xx.code ? (uH(), null) : function(xx) {
            return xx instanceof xH.d && "storeBusy" === xx.code ? {
              key: "payments:storeBusy",
              failed: !0
            } : (console.error("Billing: restoring purchases failed:", xx), (0, KH.h)(), {
              key: "payments:restoreFailed",
              failed: !0
            })
          }(xx))).then(cx).finally((() => {
            Kx(!1)
          }))) : uH()
        }
      }
    }

    function bH(xx) {
      let {
        restoring: Hx,
        notice: Ox,
        restore: Kx
      } = xx;
      const {
        t: Jx
      } = (0, cx.D)(), tx = (0, Vx.usePurchasesAllowed)(), Dx = (0, Vx.getBillingStore)(), ix = (0, rx.useRef)(null);
      return (0, rx.useEffect)((() => {
        var xx;
        null === (xx = ix.current) || void 0 === xx || xx.scrollIntoView({
          block: "nearest"
        })
      }), [Ox]), tx && (0, Bx.c)(Dx) ? (0, ox.jsxs)("div", {
        className: "AccountSettingsRestorePurchases",
        children: [(0, ox.jsx)(Sx.h, {
          className: "AccountSettingsRestorePurchasesButton",
          loading: Hx,
          onClick: Kx,
          children: Jx("payments:restorePurchases")
        }), null !== Ox && (0, ox.jsx)("div", {
          ref: ix,
          className: hx()("AccountSettingsRestorePurchasesNotice SmallTextBold", {
            AccountSettingsRestorePurchasesFailed: Ox.failed
          }),
          children: Jx(Ox.key)
        })]
      }) : null
    }
    var MH = Ox(2278),
      QH = Ox(1422),
      mH = Ox(1373),
      sH = Ox(1595),
      nH = Ox(390),
      lH = Ox(3750);
    const eH = {
      appStore: {
        name: Cx.appStore,
        ...nH.Qb.appStore
      },
      googlePlay: {
        name: Cx.googlePlay,
        ...nH.Qb.googlePlay
      },
      discord: {
        name: Cx.discord,
        ...nH.Qb.discord
      }
    };

    function pH(xx) {
      let {
        warning: Hx,
        subscriptions: Ox
      } = xx;
      const {
        t: rx
      } = (0, cx.D)();
      return null !== Ox && 0 === Ox.length ? (0, ox.jsx)(ox.Fragment, {
        children: rx(Hx)
      }) : (0, ox.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [rx(Hx), null === Ox && (0, ox.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: rx("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== Ox && (0, ox.jsxs)(ox.Fragment, {
          children: [(0, ox.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: rx("auth:deleteAccountStoreSubscriptions")
          }), (0, ox.jsx)(lH.e, {
            className: "DeleteAccountSubtitleLinks",
            links: Ox.map((xx => {
              let {
                store: Hx,
                managementUrl: Ox
              } = xx;
              return {
                ...eH[Hx],
                url: Ox
              }
            }))
          })]
        })]
      })
    }
    var EH = Ox(5775);

    function RH(xx) {
      let {
        showing: Hx
      } = xx;
      const {
        userContext: Ox,
        isUserContextUpdating: Kx
      } = (0, jx.b)(), {
        t: hx
      } = (0, cx.D)(), [Jx, tx] = (0, rx.useState)(!1), [Dx, ix] = (0, rx.useState)(null), Xx = (0, rx.useRef)(Hx);
      (0, rx.useEffect)((() => (Xx.current = Hx, () => {
        Xx.current = !1
      })), [Hx]);
      const Ix = Kx || Jx;
      return (0, ox.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, ox.jsxs)(Sx.M, {
          onClick: async function() {
            if (!Jx) {
              tx(!0);
              try {
                const xx = await async function() {
                  const [xx, Hx] = await Promise.all([(0, MH.b)(Ox.availableUserContextTypes) ? vx() : [], qH(Ox)]);
                  if (!Xx.current) return QH.e.ok();
                  const rx = (0, sx.e)(Ox.getPlayerName(), !fx.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await oH.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: rx
                        }
                      },
                      subtitle: (0, ox.jsx)(pH, {
                        warning: UH(Ox.isLoggedIn(), Hx),
                        subscriptions: xx
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: Hx ? hx("auth:deleteAccountTypedConfirm", {
                        playerName: rx
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return QH.e.ok();
                  const Kx = await (0, bx.postJsonWithMetricsCookiesAndJsonResponse)(`${mH.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: Fx.b.get("gameState")
                  }, {
                    retries: 3
                  }, Ox.getMetricsCookies());
                  if (Kx.error) return QH.e.error(Kx.error);
                  (0, Gx.isDiscordClient)() && (await sH.j.discordActivity()).exit("User deleted their account");
                  return EH.e.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), (0, bx.forgetStoredGuestAccount)(Ox.whamm), (0, bx.forceGlobalSignOut)(!0), QH.e.ok()
                }(), Hx = xx.isError() ? xx.asError().message : null;
                ix(Hx)
              } catch (xx) {
                console.error("Failed to delete account:", xx), ix(hx("auth:genericDeleteAccountError"))
              }
              tx(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: Ix,
          children: [Ix && (0, ox.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, ox.jsx)(Wx.c, {})
          }), hx("auth:deleteAccount")]
        }), Dx && (0, ox.jsx)("div", {
          className: "DeleteAccountError",
          children: Dx
        })]
      })
    }

    function UH(xx, Hx) {
      return (0, Gx.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : xx ? "auth:deleteAccountLossWarning" : Hx ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function qH(xx) {
      try {
        const {
          accountCreatedAt: Hx
        } = await (0, Zx.j)(ex.b.getPlayerProfile(xx, {
          lowerCaseName: xx.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== Hx && Date.now() - Hx >= 7 * px.i
      } catch (Hx) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", Hx), !0
      }
    }
    var LH = Ox(5178),
      VH = Ox(5195),
      wH = Ox(5186);

    function BH(xx) {
      let {
        showing: Hx
      } = xx;
      const {
        t: Ox
      } = (0, cx.D)(), {
        data: rx,
        failed: Kx
      } = (0, NH.h)(LH.d, Hx), hx = null === rx ? null : (0, LH.h)(rx);
      return (0, ox.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, ox.jsx)("div", {
          className: "AccountSettingsLabel",
          children: Ox("settingsMenu:blockedAndIgnoredPlayers")
        }), null === hx && !Kx && (0, ox.jsx)(Wx.c, {}), null === hx && Kx && (0, ox.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [Ox("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, ox.jsx)(Sx.g, {
            className: "SmallTextLight",
            onClick: () => {
              LH.d.refresh()
            },
            children: Ox("general:tryAgain")
          })]
        }), 0 === (null === hx || void 0 === hx ? void 0 : hx.length) && (0, ox.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: Ox("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== hx && hx.length > 0 && (0, ox.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: hx.map((xx => {
            let {
              name: Hx,
              exclusion: rx
            } = xx;
            const Kx = wH.f[rx];
            return (0, ox.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, ox.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: Hx
              }), (0, ox.jsx)(Sx.h, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, VH.g)(Kx, Hx, {
                    chatMessage: null
                  })
                },
                children: Ox(wH.j[Kx].text)
              })]
            }, Hx)
          }))
        })]
      })
    }
    const ZH = (0, rx.memo)((function(xx) {
      var Hx, Ox;
      let {
        showing: Kx,
        inGame: tx
      } = xx;
      const {
        t: Dx,
        selectedLanguage: ix
      } = (0, cx.D)(), {
        hideSocialLocationFrom: Xx
      } = (0, Fx.k)(["hideSocialLocationFrom"]), Nx = (0, Vx.usePurchasesAllowed)(), Ax = GH(), Tx = (0, Ix.c)(), {
        userContext: ax,
        isUserContextUpdating: Px
      } = (0, jx.b)(), [ux, dx] = (0, rx.useState)(null !== (Hx = ax.getPlayerName()) && void 0 !== Hx ? Hx : ""), [qx, wx] = (0, rx.useState)(null), {
        purchasing: Bx,
        outcome: Zx,
        purchase: gx
      } = (0, Qx.b)("/super-rank-welcome"), Cx = (0, px.oc)((0, cx.p)(ix.code, "general:timeLeft"), ax.superRankInfo), kx = null === (Ox = AH(Kx)) || void 0 === Ox ? void 0 : Ox.text, yx = Date.now(), vx = (0, Ux.i)(yx), xH = (0, Rx.r)(yx), HH = (0, Ux.f)(yx), OH = (0, Rx.l)(vx.id), rH = HH && (0, ox.jsxs)(Sx.l, {
        className: "AccountSettingsSuperRankProlong",
        onClick: () => {
          (0, jH.p)({
            mode: "gift",
            source: "accountSettings",
            openItem: "superRank"
          })
        },
        children: [(0, ox.jsx)(Jx.e, {
          name: "bolt"
        }), Dx(OH.giftKey)]
      }), KH = (0, Rx.h)(ax.getPlayerRanks(), yx), hH = (0, Rx.m)(ax.superRankInfo, yx), cH = vx.id !== Ex.s.id || (0, px.Ec)(ax.superRankInfo), JH = cH && !KH && (0, px.Ec)(ax.superRankInfo) ? ax.superRankInfo : null, tH = Cx ? Dx("general:timeLeft", {
        time: Cx
      }) : !(cH && Nx) && kx, [SH, DH] = (0, rx.useState)(!1), [oH, iH] = (0, rx.useState)(!1), XH = (0, rx.useRef)(null), NH = (0, rx.useRef)(null), zH = (0, lx.e)({
        showProgressUpdateMessage: !0,
        enabled: !0
      }), WH = null === zH, FH = null !== zH && void 0 !== zH ? zH : [], uH = ax !== bx.NULL_USER_CONTEXT && !ax.isLoggedIn(), dH = uH && 0 !== (null === zH || void 0 === zH ? void 0 : zH.length), [MH, QH] = (0, rx.useState)([]), [mH, sH] = (0, rx.useState)(!1), nH = ax.playerHasRank("youtuber"), lH = (0, rx.useCallback)((() => ex.b.getPlayerProfile(ax, {
        lowerCaseName: ax.getPlayerName().toLowerCase()
      }).then((xx => {
        QH(xx.socialLinks)
      })).catch((xx => {
        console.error("Failed to refresh social links", xx)
      }))), [ax]);

      function eH(xx) {
        xx !== ux && ((0, sx.m)(xx) ? (xx = (0, sx.q)(xx), wx(Dx("homePage:nameCharacters"))) : wx(null), XH.current && (XH.current.value = xx), dx(xx))
      }
      return (0, rx.useEffect)((() => (!0 === Kx ? (clearInterval(NH.current), NH.current = setInterval(Tx, 1e3)) : clearInterval(NH.current), () => {
        clearInterval(NH.current)
      })), [Kx, Tx]), (0, rx.useEffect)((() => {
        var xx;
        dx(null !== (xx = ax.getPlayerName()) && void 0 !== xx ? xx : "")
      }), [ax]), (0, rx.useEffect)((() => {
        if (!Kx || !nH || Px) return;
        let xx = !1;
        return sH(!0), QH([]), ex.b.getPlayerProfile(ax, {
          lowerCaseName: ax.getPlayerName().toLowerCase()
        }).then((Hx => {
          xx || QH(Hx.socialLinks)
        })).catch((xx => {
          console.error("Failed to load social links", xx)
        })).finally((() => {
          xx || sH(!1)
        })), () => {
          xx = !0
        }
      }), [Kx, nH, Px, ax]), (0, ox.jsxs)("div", {
        className: hx()("SettingsMenuRightInner AccountSettings", {
          AccountSettingsLocked: tx
        }),
        children: [tx && (0, ox.jsx)("div", {
          className: "AccountSettingsInGameWarning",
          children: Dx("settingsMenu:accountSettingsInGameWarning")
        }), (0, ox.jsxs)("div", {
          className: "SettingBox SetAccountNameDiv SmallTextLight",
          children: [(0, ox.jsxs)("div", {
            className: "AccountSettingsLabel AccountSettingsNameLabel",
            children: [Dx("homePage:discordNamePopupTitle"), (0, ox.jsxs)(mx.LinkPreserveSearch, {
              className: "AccountSettingsViewProfile",
              to: (0, nx.e)({
                name: ax.getPlayerName()
              }),
              onClick: () => {
                Fx.b.set({
                  openEverythingMenuName: null
                })
              },
              children: [(0, ox.jsx)(Jx.e, {
                name: "arrow-up-right-from-square"
              }), " ", Dx("profileCard:viewProfile")]
            })]
          }), (0, ox.jsxs)("div", {
            className: "EnterAccNameDivWrapper",
            "data-pad-initial-area": !0,
            children: [(0, ox.jsxs)("div", {
              className: "EnterAccNameInputRow",
              children: [fx.featureFlags.canChangeName && (0, ox.jsx)(zx.b, {
                className: "EnterName",
                placeholderText: Dx("homePage:enterName"),
                maxLength: sx.h,
                defaultValue: ux,
                onValueChange: xx => {
                  eH(xx)
                },
                forcedText: SH || !fx.featureFlags.canChangeName ? ux : null,
                blurOnEnter: !0,
                domRef: XH
              }), (0, ox.jsx)(Sx.g, {
                className: "ChooseRandomNameButton",
                onClick: () => {
                  eH((0, sx.g)())
                },
                children: (0, ox.jsx)(Jx.e, {
                  name: "dice",
                  className: "ChooseRandomNameIcon"
                })
              }), !fx.featureFlags.canChangeName && (0, ox.jsx)("div", {
                className: "EnterName NoInput",
                children: (0, sx.e)(ux, !fx.featureFlags.canSeeRealPlayerNames)
              })]
            }), (0, ox.jsx)(Sx.g, {
              className: "ChooseNameButton",
              disabled: SH || ux === ax.getPlayerName(),
              onClick: () => {
                ux.length < sx.l ? wx(Dx("homePage:changeNameMinLengthError", {
                  length: sx.l
                })) : ux.length > sx.h ? wx(Dx("homePage:changeNameMaxLengthError", {
                  length: sx.h
                })) : (DH(!0), wx(null), (0, Mx.h)(ax, ux).then((xx => {
                  DH(!1), "taken" === xx.outcome ? wx(Dx("homePage:nameTaken")) : "refused" === xx.outcome ? wx(xx.message) : "failed" === xx.outcome && wx(Dx((0, Mx.e)(xx.failure)))
                })))
              },
              children: Dx("general:choose")
            })]
          }), qx && (0, ox.jsx)("div", {
            className: "ChooseAccNameError",
            children: qx
          })]
        }), (0, ox.jsx)(Yx.b, {
          label: (() => {
            if ((0, TH.o)(Xx)) {
              const xx = (0, cx.p)(ix.code, "general:timeLeft"),
                Hx = (0, px.ab)(xx, Date.now(), Xx + TH.m);
              return `${Dx("settingsMenu:hideSocialLocation")} (${Dx("general:timeLeft",{time:Hx})})`
            }
            return Dx("settingsMenu:hideSocialLocation")
          })(),
          onClick: () => {
            const xx = !(0, TH.o)(Xx);
            (0, PH.reportAnalyticsClick)({
              id: "social.hide_location",
              value: xx ? "on" : "off"
            }), iH(!0), ex.b.setHideSocialLocation(ax, xx).then((() => {
              Fx.b.set({
                hideSocialLocationFrom: xx ? Date.now() : null
              })
            })).finally((() => {
              iH(!1)
            }))
          },
          checked: (0, TH.o)(Xx),
          disabled: oH
        }), nH && (0, ox.jsxs)("div", {
          className: "SettingBox AccountSettingsSocialLinks",
          children: [(0, ox.jsx)("div", {
            className: "AccountSettingsLabel",
            children: Dx("settingsMenu:socialLinks")
          }), mH && (0, ox.jsx)(Wx.c, {}), !mH && (0, ox.jsx)(aH.b, {
            socialLinks: MH,
            editable: !0,
            userContext: ax,
            onLinksUpdated: lH
          })]
        }), (0, ox.jsxs)("div", {
          className: "SettingBox",
          children: [(0, ox.jsx)("div", {
            className: "AccountSettingsLabel",
            children: Dx(dH ? "auth:loginOrSwitchAccount" : "auth:login")
          }), WH && (0, ox.jsx)(Wx.c, {}), !WH && 0 === FH.length && (0, ox.jsx)("div", {
            className: "NoLoginOptions",
            children: Dx("auth:noLoginOptions")
          }), !WH && FH.length > 0 && "crazygames" !== Gx.siteUsed && (0, ox.jsx)("div", {
            className: "AccountSettingsLoginButtons",
            children: FH
          }), !WH && FH.length > 0 && "crazygames" === Gx.siteUsed && (0, ox.jsxs)("div", {
            className: "AccountSettingsLoginButtons",
            children: [FH[0], FH.length > 1 && (0, ox.jsxs)(ox.Fragment, {
              children: [(0, ox.jsxs)("div", {
                className: "LegacyLoginOptionsHeader",
                children: [(0, ox.jsx)("span", {
                  className: "LegacyLoginOptionsTitle",
                  children: Dx("auth:legacyLoginOptions")
                }), (0, ox.jsx)(fH.c, {
                  className: "LegacyLoginOptionsInfoIcon",
                  hoverInfo: Dx("auth:legacyLoginOptionsInfo")
                })]
              }), (0, ox.jsx)("div", {
                className: "LegacyAccountSettingsLoginButtons",
                children: FH.slice(1)
              })]
            })]
          }), fx.featureFlags.useLogin && (null !== ax.loggedInInfo || ax.isLoggedIn()) && (0, ox.jsxs)(ox.Fragment, {
            children: [(0, ox.jsx)("div", {
              className: "AccountSettingsLoginDivider"
            }), (0, ox.jsxs)(Sx.M, {
              onClick: () => {
                (0, bx.forceGlobalSignOut)()
              },
              className: "AccountSettingsSignedInButton",
              children: [(0, ox.jsx)(Jx.e, {
                name: "right-from-bracket"
              }), Dx("auth:signOut")]
            })]
          })]
        }), null !== JH && (0, ox.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, ox.jsx)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: (0, ox.jsx)(Rx.f, {
              tierId: JH.tier
            })
          }), (0, ox.jsx)(IH, {
            showing: Kx
          })]
        }), !KH && Nx && (0, ox.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, ox.jsx)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: (0, ox.jsx)(Rx.f, {
              tierId: vx.id
            })
          }), null !== hH && (0, ox.jsx)(Lx, {
            className: "AccountSettingsSuperRankRetired SmallTextBold",
            until: hH
          }), (0, ox.jsxs)("div", {
            className: "AccountSettingsSuperRankProlongContainer",
            children: [(0, ox.jsxs)(Sx.l, {
              className: "AccountSettingsSuperRankProlong",
              onClick: () => {
                (0, jH.p)({
                  mode: "self",
                  source: "accountSettings",
                  openItem: "superRank"
                })
              },
              children: [(0, ox.jsx)(Jx.e, {
                name: "bolt"
              }), Dx(null !== hH ? "store:upgradeToHyperRank" : OH.getKey)]
            }), rH]
          }), (0, ox.jsx)(bH, {
            ...Ax
          })]
        }), KH && (0, ox.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, ox.jsxs)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: [(0, ox.jsx)(Rx.f, {
              tierId: vx.id
            }), tH && (0, ox.jsxs)("div", {
              className: "AccountSettingsSuperRankTimeLeft",
              children: ["(", tH, ")"]
            })]
          }), cH && (0, ox.jsx)(IH, {
            showing: Kx
          }), Nx && HH && (0, ox.jsxs)("div", {
            className: "AccountSettingsSuperRankProlongContainer",
            children: [!(0, px.Ec)(ax.superRankInfo) && (0, ox.jsxs)(Sx.l, {
              className: "AccountSettingsSuperRankProlong",
              loading: Bx,
              onClick: () => {
                gx(xH.id, null)
              },
              children: [(0, ox.jsx)(Jx.e, {
                name: "bolt"
              }), Dx("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
                days: xH.product.days,
                price: xH.price
              })]
            }), rH]
          }), Zx && (0, ox.jsx)("div", {
            className: "AccountSettingsSuperRankProlongError SmallTextBold",
            children: Dx(Zx.translationKey)
          }), (0, ox.jsx)(bH, {
            ...Ax
          })]
        }), (0, ox.jsx)(YH, {
          showing: Kx
        }), fx.featureFlags.useSocialFeatures && (0, ox.jsx)(BH, {
          showing: Kx
        }), (0, ox.jsxs)("div", {
          className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
          children: [(0, ox.jsxs)("div", {
            className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
            children: [(0, ox.jsx)("div", {
              className: "AccountSettingsDeleteAccountButtonTitle",
              children: Dx(gH(uH, dH))
            }), (0, Gx.isDiscordClient)() && (0, ox.jsx)("div", {
              className: "AccountSettingsDeleteAccountButtonTitle",
              children: Dx("auth:discordActivityKickWarning")
            }), (0, ox.jsx)(RH, {
              showing: Kx
            })]
          }), (0, ox.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: Dx(uH ? "auth:deleteGuestAccountWarning" : "auth:deleteAccountLossWarning")
          })]
        })]
      })
    }));

    function gH(xx, Hx) {
      return xx ? Hx ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountWarning" : "auth:deleteAccountButtonTitle"
    }
    var CH = Ox(35850),
      kH = Ox(4623),
      yH = Ox(1755),
      vH = Ox(2355),
      xO = Ox(10368),
      HO = Ox(35859);

    function OO() {
      const {
        t: xx
      } = (0, cx.D)();
      return (0, vH.i)("localPlayerAlive") ? (0, ox.jsx)(xO.b, {
        icon: "camera-alt",
        title: xx("screenshotMode:title"),
        sub: xx("screenshotMode:entrySub"),
        onClick: HO.e
      }) : null
    }
    var rO = Ox(35876);
    const KO = (0, rx.memo)((function(xx) {
        let {
          inGame: Hx
        } = xx;
        const {
          t: Ox,
          selectedLanguage: rx
        } = (0, cx.D)(), {
          clientEscMenuOptions: Kx,
          showDebugOverlay: hx,
          isTouchScreen: Jx
        } = (0, Fx.k)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), tx = (0, Nx.k)("hideCoordinates");
        let Sx = "settingsMenu:showCoordinates",
          Dx = "settingsMenu:showChunkCoordinates";

        function ix(xx) {
          const Hx = new Intl.DisplayNames([xx], {
            type: "language"
          }).of(xx);
          return Hx.charAt(0).toUpperCase() + Hx.slice(1)
        }
        return tx && (Sx = "settingsMenu:showCoordinatesHidden", Dx = "settingsMenu:showChunkCoordinatesHidden"), (0, ox.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [Hx && fx.featureFlags.canUseInviteLinks && (0, ox.jsxs)("div", {
            className: "SettingBox",
            children: [(0, ox.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: Ox("settingsMenu:inviteLink")
            }), (0, ox.jsx)(CH.i, {})]
          }), (0, ox.jsxs)("div", {
            className: "SettingBox",
            children: [(0, ox.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: Ox("settingsMenu:language")
            }), (0, ox.jsx)(kH.e, {
              options: Object.entries(cx.m).map((xx => {
                let [Hx, Ox] = xx;
                return {
                  label: (0, ox.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, ox.jsx)("img", {
                      src: Ox.flagImg,
                      alt: "flag"
                    }), (0, ox.jsxs)("span", {
                      children: [ix(Hx), " ", (0, ox.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", Hx, ")"]
                      })]
                    })]
                  }),
                  value: Hx
                }
              })),
              value: rx.code,
              onChange: xx => {
                rH.f.get().setCurrentLanguage(xx.value)
              }
            })]
          }), Hx && Jx && (0, rO.b)() && (0, ox.jsx)(OO, {}), !(0, fx.isMobileApp)() && (0, yH.h)() && fx.featureFlags.useForceRotateForceFullscreenOverlay && (0, ox.jsx)(Yx.b, {
            label: Ox("settingsMenu:disableFullscreenMode"),
            checked: Kx.disableFullscreen,
            onClick: xx => {
              Fx.b.setClientEscMenuOptions({
                disableFullscreen: xx
              })
            }
          }), (0, ox.jsx)(Yx.b, {
            label: Ox(Sx),
            checked: Kx.showCoordinates,
            onClick: xx => {
              Fx.b.setClientEscMenuOptions({
                showCoordinates: xx
              })
            },
            disabled: tx
          }), (0, ox.jsx)(Yx.b, {
            label: Ox(Dx),
            checked: Kx.showChunkCoordinates,
            onClick: xx => {
              Fx.b.setClientEscMenuOptions({
                showChunkCoordinates: xx
              })
            },
            disabled: tx
          }), (0, ox.jsx)(Yx.b, {
            label: Ox("settingsMenu:showFps"),
            checked: Kx.showFPS,
            onClick: xx => {
              Fx.b.setClientEscMenuOptions({
                showFPS: xx
              })
            }
          }), (0, ox.jsx)(Yx.b, {
            label: Ox("settingsMenu:disableBunnyHopping"),
            checked: Kx.disableBunnyHopping,
            onClick: xx => {
              Fx.b.setClientEscMenuOptions({
                disableBunnyHopping: xx
              })
            }
          }), (0, sH.x)() && (0, ox.jsx)(Yx.b, {
            label: Ox("settingsMenu:showChat"),
            checked: Kx.showChat,
            onClick: xx => {
              Fx.b.setClientEscMenuOptions({
                showChat: xx
              })
            }
          }), (0, ox.jsx)(Yx.b, {
            label: Ox("settingsMenu:showDebugOverlay"),
            checked: hx,
            onClick: xx => {
              Fx.b.set({
                showDebugOverlay: xx
              })
            }
          }), fx.featureFlags.useSocialFeatures && (0, ox.jsx)(Yx.b, {
            label: Ox("settingsMenu:showFriendOnlineToasts"),
            checked: Kx.showFriendOnlineToasts,
            onClick: xx => {
              Fx.b.setClientEscMenuOptions({
                showFriendOnlineToasts: xx
              })
            }
          }), (0, ox.jsx)(Yx.b, {
            label: Ox("settingsMenu:showNewItemIndicator"),
            checked: Kx.showNewItemIndicator,
            onClick: xx => {
              Fx.b.setClientEscMenuOptions({
                showNewItemIndicator: xx
              })
            }
          }), (0, ox.jsx)(Yx.b, {
            label: Ox("settingsMenu:showTeamSymbols"),
            checked: Kx.showTeamSymbols,
            onClick: xx => {
              Fx.b.setClientEscMenuOptions({
                showTeamSymbols: xx
              })
            },
            circleInfoText: Ox("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      hO = (0, rx.memo)((function() {
        const {
          t: xx
        } = (0, cx.D)(), {
          soundVolume: Hx,
          musicVolume: Ox,
          clientEscMenuOptions: rx
        } = (0, Fx.k)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, ox.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, ox.jsx)(Yx.j, {
            name: xx("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Ox,
            onChange: xx => {
              Fx.b.set({
                musicVolume: Math.round(100 * xx) / 100
              })
            },
            format: xx => xx.toFixed(2)
          }), (0, ox.jsx)(Yx.j, {
            name: xx("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Hx,
            onChange: xx => {
              Fx.b.set({
                soundVolume: Math.round(100 * xx) / 100
              })
            },
            format: xx => xx.toFixed(2)
          }), (0, ox.jsx)(Yx.b, {
            label: xx("settingsMenu:showSoundDirections"),
            checked: rx.showSoundDirections,
            onClick: xx => {
              Fx.b.setClientEscMenuOptions({
                showSoundDirections: xx
              })
            },
            circleInfoText: xx("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var cO = Ox(857),
      JO = Ox(1770),
      tO = Ox(3573),
      SO = Ox(3564),
      DO = Ox(5068);
    const oO = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function iO() {
      const {
        t: xx
      } = (0, cx.D)(), Hx = (0, DO.d)(), {
        mobilePushNotificationsCanAsk: Ox
      } = (0, Fx.k)(["mobilePushNotificationsCanAsk"]), [Kx, hx] = (0, rx.useState)(null), [Jx, tx] = (0, rx.useState)(!1), [Dx, ix] = (0, rx.useState)(null), [Xx, Ix] = (0, rx.useState)(!1), jx = (0, rx.useCallback)((() => {
        (0, tO.c)().then((xx => {
          Hx.current && (hx(xx), tx(!1))
        })).catch((xx => {
          console.error("Failed to load push notification targets:", xx), Hx.current && tx(!0)
        }))
      }), [Hx]), Nx = (0, rx.useCallback)((() => {
        (0, SO.g)().then((xx => {
          Hx.current && ix((() => xx))
        }))
      }), [Hx]);
      (0, rx.useEffect)((() => {
        jx()
      }), [jx]), (0, rx.useEffect)((() => {
        Nx()
      }), [Nx, Ox]), (0, JO.e)(tO.h, jx);
      const Ax = null === Kx ? [] : Object.keys(oO).filter((xx => Kx[xx] > 0));
      return (0, ox.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, ox.jsx)("div", {
          className: "SliderText",
          children: xx("notificationSettings:pushNotifications")
        }), null === Kx && Jx && (0, ox.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: xx("notificationSettings:pushTargetsLoadFailed")
        }), null !== Kx && 0 === Ax.length && (0, ox.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: xx("notificationSettings:pushTargetsNone")
        }), Ax.length > 0 && (0, ox.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: Ax.map((Hx => {
            var Ox;
            return (0, ox.jsx)("li", {
              children: xx(oO[Hx], {
                count: null !== (Ox = null === Kx || void 0 === Kx ? void 0 : Kx[Hx]) && void 0 !== Ox ? Ox : 0
              })
            }, Hx)
          }))
        }), null !== Dx && (0, ox.jsx)(Sx.g, {
          className: "PushNotificationSettingsButton",
          loading: Xx,
          onClick: () => {
            Ix(!0), Dx().catch((xx => {
              console.error("Failed to turn on push notifications:", xx)
            })).finally((() => {
              Hx.current && (Ix(!1), Nx())
            }))
          },
          children: xx("notificationSettings:pushTurnOn")
        })]
      })
    }
    var XO = Ox(3796),
      IO = Ox(3552),
      jO = Ox(2242),
      NO = Ox(29);
    async function AO() {
      return "dailyDropReminderAsked_" + (await bx.userContextManager.getCurrentUserContext()).whamm
    }

    function fO(xx) {
      return async function(xx) {
        if (xx.remindersOn || (0, Fx.d)(Fx.b.get("gameState"))) return null;
        const Hx = await AO();
        if (null !== NO.g.getItem(Hx)) return null;
        const [Ox, rx] = await Promise.all([(0, SO.g)().catch((xx => (console.error("Couldn't tell whether this device can take push notifications:", xx), null))), TO()]);
        if (null === Ox && !rx) return null;
        if (null !== Ox && ((0, IO.b)() || (0, SO.k)())) return null;
        return {
          askedKey: Hx,
          requester: Ox
        }
      }(xx).catch((xx => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", xx), null)))
    }

    function TO() {
      return (0, tO.c)().then((xx => xx.app + xx.browser + xx.msnPlay > 0), (xx => (console.error("Couldn't tell where push notifications reach this account:", xx), !0)))
    }
    async function aO(xx) {
      const Hx = (0, XO.v)({
          remindersOn: !0
        }),
        Ox = null === xx ? Promise.resolve() : xx(),
        [rx, Kx] = await Promise.allSettled([Hx, Ox]);
      "rejected" === rx.status && console.error("Failed to turn on Lucky Skin Block reminders:", rx.reason), "rejected" === Kx.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", Kx.reason), "rejected" !== rx.status && "rejected" !== Kx.status || jO.g.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const PO = {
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
      zO = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function WO(xx) {
      let {
        setting: Hx,
        value: Ox
      } = xx;
      const {
        t: Kx
      } = (0, cx.D)(), Jx = (0, DO.d)(), [tx, Sx] = (0, rx.useState)(null), [Dx, ix] = (0, rx.useState)(!1), [Xx, Ix] = (0, rx.useState)(null);
      return (0, rx.useEffect)((() => {
        "remindersOn" === Hx && (0, SO.g)().then((xx => {
          Jx.current && Ix((() => xx))
        }), (xx => {
          console.error("Couldn't tell whether this device can take push notifications:", xx)
        }))
      }), [Hx, Jx]), (0, ox.jsx)(Yx.b, {
        className: hx()({
          DailyDropSettingFailed: Dx
        }),
        label: Kx(zO[Hx].label),
        checked: null !== tx && void 0 !== tx ? tx : Ox,
        note: Dx ? Kx("dailyDrop:settingFailed") : void 0,
        onClick: xx => {
          null === tx && (Sx(xx), ix(!1), xx && null !== Xx && Xx().catch((xx => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", xx)
          })), (0, XO.r)("daily_drop.setting", `${zO[Hx].reportAs}_${xx?"on":"off"}`), "remindersOn" === Hx && AO().then((xx => {
            NO.g.setItem(xx, !0)
          }), (xx => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", xx)
          })), (0, XO.v)("hidden" === Hx ? {
            hidden: xx
          } : {
            remindersOn: xx
          }).catch((xx => {
            console.error(`Failed to save the Lucky Skin Block's ${Hx} setting:`, xx), Jx.current && ix(!0)
          })).finally((() => {
            Jx.current && Sx(null)
          })))
        }
      })
    }
    const YO = (0, rx.memo)((function() {
      const {
        t: xx
      } = (0, cx.D)(), {
        clientEscMenuOptions: Hx
      } = (0, Fx.k)(["clientEscMenuOptions"]), {
        userContext: Ox
      } = (0, jx.b)(), rx = Ox.dailyDrop;
      return (0, ox.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [fx.featureFlags.useSocialFeatures && (0, ox.jsx)(Yx.f, {
          label: xx("notificationSettings:friendRequests"),
          options: cO.c.map((Hx => ({
            value: Hx,
            label: xx(PO[Hx].label)
          }))),
          value: Hx.friendRequestNotifications,
          onChange: xx => {
            Fx.b.setClientEscMenuOptions({
              friendRequestNotifications: xx
            })
          },
          circleInfoText: (0, ox.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: cO.c.map((Hx => (0, ox.jsxs)("div", {
              children: [(0, ox.jsx)("b", {
                children: xx(PO[Hx].label)
              }), ": ", xx(PO[Hx].info)]
            }, Hx)))
          })
        }), null !== rx && (0, ox.jsxs)(ox.Fragment, {
          children: [(0, ox.jsx)(WO, {
            setting: "remindersOn",
            value: rx.remindersOn
          }), (0, ox.jsx)(WO, {
            setting: "hidden",
            value: rx.hidden
          })]
        }), (0, ox.jsx)(iO, {})]
      })
    }));
    var FO = Ox(5597),
      uO = Ox(212),
      dO = Ox(381),
      GO = Ox(7981),
      bO = Ox(5005),
      MO = Ox(35883),
      QO = Ox(730),
      mO = Ox(21),
      sO = Ox(882),
      nO = Ox(899),
      lO = Ox(889);

    function eO() {
      const {
        t: xx
      } = (0, cx.D)(), {
        clientEscMenuOptions: Hx
      } = (0, Fx.k)(["clientEscMenuOptions"]), Ox = (0, lO.k)(sO.v), Kx = (0, rx.useRef)({
        landscape: !1,
        portrait: !1
      });
      Kx.current.landscape ||= (0, nO.d)(), Kx.current.portrait ||= (0, nO.g)();
      const hx = function(xx, Hx, Ox) {
        return xx ? Hx ? ["portrait", "landscape"] : ["portrait"] : Ox ? ["landscape", "portrait"] : ["landscape"]
      }(Ox, Kx.current.landscape, Kx.current.portrait);
      return (0, ox.jsx)(ox.Fragment, {
        children: hx.map((Ox => {
          const rx = function(xx) {
              return "portrait" === xx ? "cameraFOVPortrait" : "cameraFOV"
            }(Ox),
            Kx = "portrait" === Ox || hx.length > 1,
            cx = xx("portrait" === Ox ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, ox.jsx)(Yx.j, {
            name: Kx ? `${xx("settingsMenu:fieldOfView")} (${cx})` : xx("settingsMenu:fieldOfView"),
            min: sO.h,
            max: sO.g,
            step: 1,
            initValue: Hx[rx],
            onChange: xx => {
              Fx.b.setClientEscMenuOptions("cameraFOVPortrait" === rx ? {
                cameraFOVPortrait: xx
              } : {
                cameraFOV: xx
              })
            }
          }, Ox)
        }))
      })
    }
    var pO = Ox(769),
      EO = Ox(5424);
    const RO = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function UO(xx) {
      return RO.has(xx) ? Tx.gameBridge.lookup("UW", null) : null
    }

    function qO(xx) {
      if (!(0, QO.O)(Fx.b.get("clientEscMenuOptions")[xx])) return Fx.b.get("clientEscMenuOptions")[xx];
      const Hx = UO(xx);
      return null !== Hx ? Hx[RO.get(xx)] : NO.g.getItem(xx)
    }

    function LO(xx, Hx) {
      if ("useTouchControls" === xx) return void(0, EO.b)(Hx);
      xx in Fx.b.get("clientEscMenuOptions") && Fx.b.setClientEscMenuOptions({
        [xx]: Hx
      });
      const Ox = UO(xx);
      null !== Ox && Tx.gameBridge.send("setChunkAddDistance", {
        ...Ox,
        [RO.get(xx)]: Hx
      }), NO.g.setItem(xx, Hx)
    }
    var VO = Ox(5514),
      wO = Ox(35886);

    function BO() {
      var xx;
      const {
        t: Hx
      } = (0, cx.D)(), {
        clientEscMenuOptions: Ox
      } = (0, Fx.k)(["clientEscMenuOptions"]), [Kx, hx] = (0, rx.useState)(!1), [Jx, tx] = (0, rx.useState)(!1), Sx = () => {
        hx((0, wO.t)()), tx((0, VO.d)("pixelScale"))
      };
      let Dx;
      return (0, rx.useEffect)((() => (Sx(), (0, wO.C)(Sx))), []), (0, JO.e)("appManagerUpdated|clientEscMenuOptions", Sx), pO.G && (Dx = Jx && Ox.pixelSmoothing ? (0, ox.jsx)(ZO, {}) : null), (0, ox.jsx)(Yx.j, {
        name: Hx("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (xx = Ox.pixelScale) && void 0 !== xx ? xx : 1,
        onChange: xx => {
          const Hx = xx !== Fx.b.get("clientEscMenuOptions").pixelScale || (0, wO.r)();
          Hx && (0, VO.h)("pixelScale"), Fx.b.setClientEscMenuOptions({
            pixelScale: xx
          }), Hx && (0, wO.d)()
        },
        circleInfoText: Hx("settingsMenu:pixelScaleInfo"),
        note: Kx ? Hx("settingsMenu:pixelScaleLowered") : void 0,
        format: xx => `${xx}x`,
        labelAction: Dx
      })
    }

    function ZO() {
      const {
        t: xx
      } = (0, cx.D)();
      return (0, ox.jsx)(Sx.R, {
        ariaLabel: xx("settingsMenu:pixelScaleAutoLabel"),
        onClick: () => {
          (0, VO.c)("pixelScale"), Fx.b.setClientEscMenuOptions({
            pixelScale: (0, fx.getDeviceDefaultPixelScale)()
          }), (0, wO.d)()
        },
        children: xx("settingsMenu:pixelScaleAuto")
      })
    }
    var gO = Ox(35900),
      CO = Ox(5593),
      kO = Ox(35905);

    function yO(xx) {
      let {
        hitFreeze: Hx,
        hitFreezeFull: Ox
      } = xx;
      return Hx ? Ox ? "full" : "light" : "off"
    }

    function vO(xx) {
      var Hx, Kx, Jx;
      let {
        minChunkAddDist: tx,
        getValue: Sx,
        onChange: Dx,
        setApplySettingsCallback: ix
      } = xx;
      const {
        t: Xx
      } = (0, cx.D)(), {
        clientEscMenuOptions: Ix
      } = (0, Fx.k)(["clientEscMenuOptions", "showDistantNametags"]), jx = (0, rx.useRef)(Sx("showFog")), Ax = (0, rx.useRef)(Ix.antiAliasing), Tx = (0, rx.useRef)(Ix.useWebGpu), [ax, Px] = (0, rx.useState)(null), [zx, Wx] = (0, rx.useState)(!1), [dx, Gx] = (0, rx.useState)((() => (0, bO.c)(fx.featureFlags.settings.canUseShaderPacks))), [bx] = (0, rx.useState)((() => Fx.b.isWebGpuDefaultOff())), [Mx] = (0, rx.useState)(dO.m), [Qx] = (0, rx.useState)((() => !0 === NO.g.getItem(nH.bc))), [mx] = (0, rx.useState)((() => Fx.b.isWebGpuOnStored()));
      (0, rx.useEffect)((() => {
        let xx = !1;
        return (0, fx.hasUsableWebGpuAdapter)().then((async Hx => {
          const Ox = Qx || mx,
            rx = !Hx && pO.G && await (0, kO.e)(Ox);
          xx || (Px(Hx || rx), Wx(rx))
        })), (0, bO.g)(fx.featureFlags.settings.canUseShaderPacks) && (0, GO.e)().then((async Hx => {
          const rx = null !== Hx && await async function(xx) {
            const [{
              isShaderPackActive: Hx
            }, {
              loadPageShaderPackCompiler: rx
            }] = await Promise.all([Ox.e(156).then((() => Ox(7978))), Promise.all([Ox.e(92), Ox.e(153), Ox.e(155)]).then((() => Ox(7933)))]);
            return Hx(xx, await rx())
          }(Hx);
          xx || Gx(rx)
        })), () => {
          xx = !0
        }
      }), [Qx, mx]);
      const sx = (!(dx && !Qx) || !zx) && ax,
        nx = function(xx, Hx, Ox, rx, Kx) {
          return (0, MO.c)(Ox, rx) && !0 === Hx ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== Hx ? "settingsMenu:newWebGpu" : Kx ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: xx && !1 !== Hx,
            disabled: !0 !== Hx
          }
        }(Ix.useWebGpu, sx, dx, bx, Mx),
        lx = (Ix.useWebGpu || (0, MO.c)(dx, bx)) && dx && !0 === sx,
        ex = (0, Nx.k)("lightingOverride"),
        px = !(0, QO.O)(ex);
      let Ex = "settingsMenu:enableLighting";
      px && (Ex = ex ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const Rx = xx => {
          var Hx, Ox, rx;
          const Kx = null !== (Hx = xx.showFog) && void 0 !== Hx ? Hx : Sx("showFog"),
            hx = null !== (Ox = xx.antiAliasing) && void 0 !== Ox ? Ox : Ix.antiAliasing,
            cx = null !== (rx = xx.useWebGpu) && void 0 !== rx ? rx : Ix.useWebGpu,
            Jx = !pO.G && Kx !== jx.current || hx !== Ax.current || cx !== Tx.current;
          ix(Jx ? () => Yx.n : null)
        },
        Ux = (0, Nx.k)("fogChunkDistanceOverride"),
        qx = (0, Nx.k)("fogBlockDistanceOverride"),
        Lx = !(0, QO.O)(Ux) || !(0, QO.O)(qx),
        Vx = Lx ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [wx, Bx] = (0, FO.h)(tx),
        [Zx, gx] = (0, CO.k)(tx),
        Cx = Xx("settingsMenu:chunkLoadDistanceDeviceLimit"),
        kx = Zx < wx,
        yx = Math.min(null !== (Hx = Sx("chunkHorizAddDist")) && void 0 !== Hx ? Hx : tx[0], Zx),
        vx = !Lx && function(xx, Hx) {
          return !0 === xx.showFog && xx.fogChunkDistance > Hx
        }(Ix, yx);
      return (0, ox.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, ox.jsx)(Yx.j, {
          name: Xx("settingsMenu:horizontalChunkLoadDistance"),
          min: tx[0],
          max: wx,
          selectableMax: Zx,
          cappedNote: Cx,
          step: 1,
          initValue: yx,
          onChange: xx => {
            !0 === Sx("showFog") && xx < Sx("fogChunkDistance") && Dx("fogChunkDistance", xx), Dx("chunkHorizAddDist", xx), mO.j.ao("updatedChunkLoadDist")
          },
          circleInfoText: Xx("settingsMenu:chunkLoadDistanceInfo")
        }), (0, ox.jsx)(Yx.j, {
          name: Xx("settingsMenu:verticalChunkLoadDistance"),
          min: tx[1],
          max: Bx,
          selectableMax: gx,
          cappedNote: kx ? void 0 : Cx,
          step: 1,
          initValue: Math.min(null !== (Kx = Sx("chunkVertAddDist")) && void 0 !== Kx ? Kx : tx[1], gx),
          onChange: xx => {
            Dx("chunkVertAddDist", xx), mO.j.ao("updatedChunkLoadDist")
          },
          circleInfoText: Xx("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, ox.jsx)(Yx.b, {
          label: Xx("settingsMenu:chunkFadeIn"),
          checked: Ix.chunkFadeIn,
          onClick: xx => {
            Fx.b.setClientEscMenuOptions({
              chunkFadeIn: xx
            })
          },
          circleInfoText: Xx("settingsMenu:chunkFadeInInfo")
        }), ux.devTools.supports("chunkBorders") && (0, ox.jsx)(Yx.b, {
          label: Xx("settingsMenu:showChunkBorders"),
          checked: Ix.showChunkBorders,
          onClick: xx => {
            Fx.b.setClientEscMenuOptions({
              showChunkBorders: xx
            })
          },
          circleInfoText: Xx("settingsMenu:showChunkBordersInfo")
        }), (0, ox.jsx)(Yx.b, {
          label: Xx(Ex),
          checked: Ix.enableLighting,
          onClick: xx => {
            Fx.b.setClientEscMenuOptions({
              enableLighting: xx
            })
          },
          disabled: px
        }), (0, ox.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, ox.jsx)(Yx.b, {
            label: Xx(Vx),
            checked: Ix.showFog,
            onClick: xx => {
              Rx({
                showFog: xx
              }), Fx.b.setClientEscMenuOptions({
                showFog: xx
              })
            },
            disabled: Lx,
            className: hx()({
              SettingBoxWarning: vx
            })
          }), (0, ox.jsx)(Yx.j, {
            name: Xx("settingsMenu:fogChunkDistance"),
            min: tx[0],
            max: uO.i.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (Jx = Ix.fogChunkDistance) && void 0 !== Jx ? Jx : tx[0],
            onChange: xx => {
              Fx.b.setClientEscMenuOptions({
                fogChunkDistance: xx
              }), mO.j.ao("fogChunkDistanceChanged", xx)
            },
            circleInfoText: Xx("settingsMenu:fogChunkDistanceInfo"),
            disabled: Lx || !1 === Sx("showFog"),
            className: hx()({
              SettingBoxWarning: vx
            })
          }), vx && (0, ox.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: Xx("settingsMenu:fogChunkDistanceInfo")
          })]
        }), !pO.G && (0, ox.jsx)(Yx.b, {
          label: Xx(lx ? "settingsMenu:disableBlockTextureAtlasUnavailableWithShaderPack" : "settingsMenu:disableBlockTextureAtlas"),
          checked: !lx && Ix.disableTexAtlas,
          onClick: xx => {
            Fx.b.setClientEscMenuOptions({
              disableTexAtlas: xx
            })
          },
          circleInfoText: Xx("settingsMenu:disableBlockTextureAtlasInfo"),
          disabled: lx
        }), (0, ox.jsx)(eO, {}), (0, ox.jsx)(Yx.b, {
          label: Xx("settingsMenu:disableViewBobbing"),
          checked: Ix.disableBobbing,
          onClick: xx => {
            Fx.b.setClientEscMenuOptions({
              disableBobbing: xx
            })
          },
          circleInfoText: Xx("settingsMenu:disableViewBobbingInfo")
        }), pO.G && (0, ox.jsx)(Yx.f, {
          label: Xx("settingsMenu:hitFreeze"),
          options: [{
            value: "off",
            label: Xx("general:off")
          }, {
            value: "light",
            label: Xx("settingsMenu:hitFreezeLight")
          }, {
            value: "full",
            label: Xx("settingsMenu:hitFreezeFull")
          }],
          value: yO(Ix),
          onChange: xx => {
            Fx.b.setClientEscMenuOptions({
              hitFreeze: "off" !== xx,
              hitFreezeFull: "full" === xx
            })
          },
          circleInfoText: Xx("settingsMenu:hitFreezeInfo")
        }), (0, ox.jsx)(Yx.b, {
          label: Xx("settingsMenu:antiAliasing"),
          checked: Ix.antiAliasing,
          onClick: xx => {
            Rx({
              antiAliasing: xx
            }), (0, VO.h)("antiAliasing"), Fx.b.setClientEscMenuOptions({
              antiAliasing: xx
            })
          },
          circleInfoText: Xx("settingsMenu:antiAliasingInfo")
        }), (0, ox.jsx)(BO, {}), (0, ox.jsx)(Yx.b, {
          label: Xx("settingsMenu:pixelSmoothing"),
          checked: Ix.pixelSmoothing,
          onClick: xx => {
            Fx.b.setClientEscMenuOptions({
              pixelSmoothing: xx
            })
          },
          circleInfoText: Xx("settingsMenu:pixelSmoothingInfo")
        }), pO.G && (0, ox.jsx)(Yx.b, {
          label: Xx("settingsMenu:distantNametags"),
          checked: (0, gO.c)(),
          onClick: xx => {
            Fx.b.set({
              showDistantNametags: xx
            })
          },
          circleInfoText: Xx("settingsMenu:distantNametagsInfo")
        }), (0, ox.jsx)(Yx.b, {
          label: Xx(nx.translationKey),
          checked: nx.checked,
          onClick: xx => {
            Rx({
              useWebGpu: xx
            }), Fx.b.setClientEscMenuOptions({
              useWebGpu: xx
            })
          },
          circleInfoText: Xx("settingsMenu:newWebGpuInfo"),
          disabled: nx.disabled
        })]
      })
    }
    var xr = Ox(5508),
      Hr = Ox(10344),
      Or = Ox(35912),
      rr = Ox(10352),
      Kr = Ox(10410),
      hr = Ox(35920);
    const cr = {
        color: 16777215,
        name: "white"
      },
      Jr = {
        color: 0,
        name: "black"
      },
      tr = [cr, {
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
      }, Jr],
      Sr = [Jr, cr];

    function Dr(xx) {
      return `${xx} px`
    }

    function or(xx) {
      return `${xx}%`
    }

    function ir(xx) {
      let {
        settings: Hx,
        onChange: Ox
      } = xx;
      const {
        t: rx
      } = (0, cx.D)(), Kx = (xx, rx) => {
        Ox((0, hr.u)(Hx, xx, rx))
      }, hx = function(xx, Ox) {
        let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Dr;
        const {
          min: hx,
          max: cx,
          step: Jx
        } = hr.c[xx];
        return (0, ox.jsx)(Yx.j, {
          name: Ox,
          min: hx,
          max: cx,
          step: Jx,
          initValue: Hx[xx],
          format: rx,
          onChange: Hx => {
            Kx(xx, Hx)
          }
        }, xx)
      }, Jx = (xx, Ox, hx) => (0, ox.jsx)(Kr.e, {
        label: xx,
        value: (0, hr.k)(Hx[Ox]),
        swatches: hx.map((xx => {
          let {
            color: Hx,
            name: Ox
          } = xx;
          return {
            colour: (0, hr.k)(Hx),
            label: rx(`crosshairSettings:color_${Ox}`)
          }
        })),
        customLabel: rx("crosshairSettings:customColor"),
        onChange: xx => {
          const Hx = (0, hr.o)(xx);
          null !== Hx && Kx(Ox, Hx)
        }
      }), tx = ["lines", "dot", "circle"].filter((xx => Hx[xx])), Sx = (xx, Ox, rx) => (0, ox.jsx)(Yx.b, {
        label: Ox,
        checked: Hx[xx],
        disabled: 1 === tx.length && tx[0] === xx,
        circleInfoText: rx,
        onClick: Hx => {
          Kx(xx, Hx)
        }
      }, xx), Dx = "shapes" === Hx.style;
      return (0, ox.jsxs)(ox.Fragment, {
        children: [(0, ox.jsx)(Yx.f, {
          label: rx("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: rx("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: rx("crosshairSettings:styleShapes")
          }],
          value: Hx.style,
          onChange: xx => {
            Kx("style", xx)
          }
        }), Jx(rx("crosshairSettings:color"), "color", tr), hx("opacity", rx("crosshairSettings:opacity"), or), !Dx && hx("size", rx("crosshairSettings:size"), or), Dx && (0, ox.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Sx("lines", rx("crosshairSettings:lines")), Hx.lines && hx("lineLength", rx("crosshairSettings:lineLength")), Hx.lines && hx("lineThickness", rx("crosshairSettings:lineThickness")), Hx.lines && hx("gap", rx("crosshairSettings:gap")), Hx.lines && Sx("tStyle", rx("crosshairSettings:tStyle"))]
        }), Dx && (0, ox.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Sx("dot", rx("crosshairSettings:dot")), Hx.dot && hx("dotSize", rx("crosshairSettings:dotSize"))]
        }), Dx && (0, ox.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Sx("circle", rx("crosshairSettings:circle")), Hx.circle && hx("circleRadius", rx("crosshairSettings:circleRadius")), Hx.circle && hx("circleThickness", rx("crosshairSettings:circleThickness"))]
        }), (0, ox.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [hx("outline", rx("crosshairSettings:outline"), (xx => xx > 0 ? Dr(xx) : rx("crosshairSettings:off"))), Hx.outline > 0 && Jx(rx("crosshairSettings:outlineColor"), "outlineColor", Sr)]
        }), Sx("growOnClick", rx("crosshairSettings:growOnClick")), Dx && Sx("forGuns", rx("crosshairSettings:forGuns"), rx("crosshairSettings:forGunsInfo"))]
      })
    }
    var Xr = Ox(83),
      Ir = Ox(1468),
      jr = Ox(14472),
      Nr = Ox(15650),
      Ar = Ox(17119),
      fr = Ox(17617);
    const Tr = ["sky", "grass", "stone", "sand", "snow", "night"],
      ar = "4rem";

    function Pr(xx) {
      return {
        backgroundImage: `url(${xx})`,
        backgroundSize: `${ar} ${ar}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function zr(xx) {
      return {
        ...(() => {
          switch (xx) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return Pr(jr);
            case "stone":
              return Pr(Nr);
            case "sand":
              return Pr(Ar);
            case "snow":
              return Pr(fr);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function Wr(xx) {
      return Object.freeze({
        ...hr.f,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...xx
      })
    }
    const Yr = [{
        id: "default",
        settings: hr.f
      }, {
        id: "cross",
        settings: Wr({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: Wr({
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
        settings: Wr({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: Wr({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: Wr({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: Wr({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: Wr({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      Fr = ["growOnClick", "forGuns"];
    var ur = Ox(35926);

    function dr(xx) {
      let {
        label: Hx,
        selected: Ox,
        onClick: rx,
        className: Kx,
        style: cx,
        children: Jx
      } = xx;
      return (0, ox.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": Ox,
        title: Hx,
        "aria-label": Hx,
        "data-pad-focusable": !0,
        className: hx()("CrosshairBackdropSwatch", Kx, {
          Selected: Ox
        }),
        style: cx,
        onClick: rx,
        children: Jx
      })
    }

    function Gr(xx) {
      let {
        backdrop: Hx,
        onChange: Ox,
        game: rx
      } = xx;
      const {
        t: Kx
      } = (0, cx.D)();
      return (0, ox.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": Kx("crosshairSettings:background"),
        children: [rx && (0, ox.jsx)(dr, {
          label: Kx("crosshairSettings:bg_game"),
          selected: rx.selected,
          onClick: rx.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, ox.jsx)(Jx.e, {
            name: "cube"
          })
        }), Tr.map((xx => (0, ox.jsx)(dr, {
          label: Kx(`crosshairSettings:bg_${xx}`),
          selected: !(null !== rx && void 0 !== rx && rx.selected) && xx === Hx,
          style: zr(xx),
          onClick: () => {
            Ox(xx)
          }
        }, xx)))]
      })
    }

    function br(xx) {
      let {
        settings: Hx,
        touch: Ox,
        backdrop: rx,
        onChange: Kx
      } = xx;
      const {
        t: Jx
      } = (0, cx.D)(), tx = function(xx) {
        var Hx;
        return null !== (Hx = Yr.find((Hx => (0, hr.s)(Hx.settings, xx, Fr)))) && void 0 !== Hx ? Hx : null
      }(Hx);
      return (0, ox.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": Jx("crosshairSettings:presets"),
        children: Yr.map((xx => {
          const cx = (null === tx || void 0 === tx ? void 0 : tx.id) === xx.id;
          return (0, ox.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": cx,
            "data-pad-focusable": !0,
            className: hx()("CrosshairPreset", {
              Selected: cx
            }),
            onClick: () => {
              Kx(function(xx, Hx) {
                return {
                  ...Hx.settings,
                  growOnClick: xx.growOnClick,
                  forGuns: xx.forGuns
                }
              }(Hx, xx))
            },
            children: [(0, ox.jsx)("div", {
              className: "CrosshairPresetStage",
              style: zr(rx),
              children: (0, ox.jsx)(ur.c, {
                settings: xx.settings,
                touch: Ox,
                inPreview: !0
              })
            }), (0, ox.jsx)("div", {
              className: "CrosshairPresetName",
              children: Jx(`crosshairSettings:preset_${xx.id}`)
            })]
          }, xx.id)
        }))
      })
    }
    var Mr = Ox(2024);

    function Qr(xx, Hx) {
      const [Ox, Kx] = (0, rx.useState)(!1), hx = () => {
        Kx(!1)
      }, [cx, Jx] = (0, rx.useState)(!1), tx = (0, rx.useRef)({
        growOnClick: xx.growOnClick,
        forGuns: xx.forGuns
      });
      (0, rx.useEffect)((() => {
        const Hx = tx.current;
        tx.current = {
          growOnClick: xx.growOnClick,
          forGuns: xx.forGuns
        }, (xx.growOnClick && !Hx.growOnClick || xx.forGuns && !Hx.forGuns) && Jx(!0)
      }), [xx.growOnClick, xx.forGuns]), (0, rx.useEffect)((() => {
        if (!cx) return;
        const xx = setTimeout((() => {
          Jx(!1)
        }), 600);
        return () => {
          clearTimeout(xx)
        }
      }), [cx]);
      const Sx = Ox || cx;
      return {
        view: {
          pressed: Sx,
          spread: Sx && xx.forGuns && !xx.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: xx => {
            !xx.target.closest(Hx) && (0, Mr.e)(xx.currentTarget, xx.pointerId) && Kx(!0)
          },
          onPointerUp: hx,
          onPointerCancel: hx,
          onLostPointerCapture: hx
        }
      }
    }

    function mr(xx) {
      let {
        settings: Hx,
        touch: Ox,
        backdrop: rx,
        className: Kx,
        children: cx,
        label: Jx
      } = xx;
      const tx = Qr(Hx, ".CrosshairStageControls");
      return (0, ox.jsxs)("div", {
        className: hx()("CrosshairStage", Kx),
        style: zr(rx),
        ...tx.handlers,
        children: [(0, ox.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": Jx,
          children: (0, ox.jsx)(ur.c, {
            settings: Hx,
            touch: Ox,
            inPreview: !0,
            ...tx.view
          })
        }), cx]
      })
    }
    const sr = "crosshairFullScreen";

    function nr(xx) {
      let {
        settings: Hx,
        touch: Ox,
        backdrop: Kx,
        onBackdrop: tx,
        inGame: Dx,
        onChange: ix,
        onClose: Xx
      } = xx;
      const {
        t: Ix
      } = (0, cx.D)(), jx = (0, rx.useRef)(null);
      (0, Ir.m)("popup", jx, Xx),
      function(xx) {
        const Hx = (0, rx.useRef)(xx);
        Hx.current = xx, (0, rx.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [sr]: !0
          }, "");
          let xx = !1;
          const Ox = () => {
            xx = !0, Hx.current()
          };
          return window.addEventListener("popstate", Ox), () => {
            var Hx;
            window.removeEventListener("popstate", Ox), !xx && null !== (Hx = window.history.state) && void 0 !== Hx && Hx[sr] && window.history.back()
          }
        }), [])
      }(Xx);
      const Nx = (0, rx.useRef)(Xx);
      Nx.current = Xx, (0, rx.useEffect)((() => {
        function xx(xx) {
          "Escape" === xx.key && (xx.stopPropagation(), Nx.current())
        }
        return window.addEventListener("keydown", xx, !0), () => {
          window.removeEventListener("keydown", xx, !0)
        }
      }), []);
      const Ax = Qr(Hx, ".CrosshairFullScreenPanel"),
        [fx, Tx] = (0, rx.useState)(!0),
        ax = fx && Dx;
      (0, rx.useEffect)((() => {
        if (ax) return Fx.b.set({
          crosshairGameView: !0
        }), () => {
          Fx.b.set({
            crosshairGameView: !1
          })
        }
      }), [ax]);
      const [Px, zx] = (0, rx.useState)(!0);
      return (0, Xr.createPortal)((0, ox.jsxs)("div", {
        ref: jx,
        className: "CrosshairFullScreen",
        style: ax ? void 0 : zr(Kx),
        ...Ax.handlers,
        children: [(0, ox.jsx)(ur.c, {
          settings: Hx,
          touch: Ox,
          inEditor: !0,
          ...Ax.view
        }), (0, ox.jsxs)("div", {
          className: hx()("CrosshairFullScreenPanel", {
            Collapsed: !Px
          }),
          children: [(0, ox.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, ox.jsx)(Gr, {
              backdrop: Kx,
              onChange: xx => {
                Tx(!1), tx(xx)
              },
              game: Dx ? {
                selected: ax,
                onSelect: () => {
                  Tx(!0)
                }
              } : void 0
            }), (0, ox.jsx)(Sx.R, {
              className: "CrosshairPanelToggle",
              ariaLabel: Ix(Px ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                zx(!Px)
              },
              children: (0, ox.jsx)(Jx.e, {
                name: Px ? "caret-up" : "pen"
              })
            }), (0, ox.jsx)(Sx.g, {
              className: "CrosshairFullScreenDone",
              onClick: Xx,
              padDefaultFocus: !0,
              children: Ix("crosshairSettings:done")
            })]
          }), Px && (0, ox.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, ox.jsx)(br, {
              settings: Hx,
              touch: Ox,
              backdrop: Kx,
              onChange: ix
            }), (0, ox.jsx)(ir, {
              settings: Hx,
              onChange: ix
            })]
          })]
        })]
      }), document.body)
    }
    var lr = Ox(3999),
      er = Ox(35933);

    function pr(xx) {
      let {
        settings: Hx,
        onChange: Ox
      } = xx;
      const {
        t: Kx
      } = (0, cx.D)(), tx = (0, er.k)(Hx), [Dx, ix] = (0, lr.g)(), [Xx, Ix] = (0, rx.useState)(!1), jx = (0, rx.useRef)(null), [Nx, Ax] = (0, lr.g)(), [fx, Tx] = (0, rx.useState)(!1);
      return (0, ox.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, ox.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, ox.jsxs)(Sx.R, {
            className: hx()("CrosshairCopy", {
              ActiveSecondaryButton: Dx
            }),
            onClick: () => {
              (0, lr.f)(tx, {
                useShareSheet: !1,
                onOutcome: xx => {
                  Ix("failed" === xx), "copied" === xx && ix()
                }
              })
            },
            children: [(0, ox.jsx)(Jx.e, {
              name: Dx ? "check" : "copy"
            }), " ", Kx(Dx ? "general:copied" : "crosshairSettings:copy")]
          }), (0, ox.jsx)(zx.b, {
            className: "CrosshairPaste",
            domRef: jx,
            ariaLabel: Kx("crosshairSettings:paste"),
            placeholderText: Kx("crosshairSettings:paste"),
            onValueChange: xx => {
              const Hx = (0, er.i)(xx);
              Tx(!Hx && xx.trim().length >= er.e), Hx && (Ox(Hx), jx.current.value = "", Ax())
            }
          })]
        }), Xx && (0, ox.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: tx,
          "aria-label": Kx("crosshairSettings:copy"),
          onFocus: xx => {
            xx.currentTarget.select()
          }
        }), (0, ox.jsxs)("div", {
          "aria-live": "polite",
          children: [fx && (0, ox.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: Kx("crosshairSettings:pasteInvalid")
          }), Nx && !fx && (0, ox.jsx)("div", {
            className: "CrosshairShareNote",
            children: Kx("crosshairSettings:applied")
          })]
        })]
      })
    }
    var Er = Ox(35942);
    let Rr = "sky";

    function Ur(xx) {
      let {
        showing: Hx
      } = xx;
      const {
        t: Ox
      } = (0, cx.D)(), {
        isTouchScreen: Kx,
        gameState: hx,
        clientEscMenuOptions: tx
      } = (0, Fx.k)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), Dx = (0, Er.h)(), [ix, Xx] = (0, rx.useState)(Rr), Ix = xx => {
        Rr = xx, Xx(xx)
      }, [jx, Nx] = (0, rx.useState)(!1);
      return (0, rx.useEffect)((() => {
        Hx || Nx(!1)
      }), [Hx]), (0, ox.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, ox.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, ox.jsx)(mr, {
            className: "CrosshairPreviewStage",
            settings: Dx,
            touch: Kx,
            backdrop: ix,
            label: Ox("crosshairSettings:preview"),
            children: (0, ox.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, ox.jsx)(Gr, {
                backdrop: ix,
                onChange: Ix
              }), (0, ox.jsxs)(Sx.R, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  Nx(!0)
                },
                children: [(0, ox.jsx)(Jx.e, {
                  name: "expand"
                }), " ", Ox("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, ox.jsx)("div", {
          className: "SettingBox",
          children: (0, ox.jsx)(br, {
            settings: Dx,
            touch: Kx,
            backdrop: ix,
            onChange: Er.d
          })
        }), (0, ox.jsx)(pr, {
          settings: Dx,
          onChange: Er.d
        }), Kx && (0, ox.jsx)(rr.e, {
          note: (0, Or.i)(Kx, tx.touchActionButtons) ? Ox("crosshairSettings:touchNote") : void 0
        }), (0, ox.jsx)(ir, {
          settings: Dx,
          onChange: Er.d
        }), jx && (0, ox.jsx)(nr, {
          settings: Dx,
          touch: Kx,
          backdrop: ix,
          onBackdrop: Ix,
          inGame: "inGame" === hx,
          onChange: Er.d,
          onClose: () => {
            Nx(!1)
          }
        })]
      })
    }
    var qr = Ox(10350),
      Lr = Ox(1716),
      Vr = Ox(6189),
      wr = Ox(35950),
      Br = Ox(5268),
      Zr = Ox(2368),
      gr = Ox(864);
    const Cr = (0, rx.memo)((function() {
      const {
        clientEscMenuOptions: xx
      } = (0, Fx.k)(["clientEscMenuOptions"]), {
        recording: Hx,
        clipping: Ox,
        hasClipBuffer: Kx
      } = (0, vH.i)("replayRecorder"), cx = (0, vH.g)("connectedGame", (xx => xx.replay)), Jx = (0, Br.h)(), tx = !1 === (0, Nx.k)("canRecordReplays");
      (0, rx.useEffect)((() => {
        Tx.gameBridge.send("setRecorderPrefs", {
          clipping: xx.enableClipping,
          clipSeconds: xx.clipDurationSeconds
        })
      }), [xx.enableClipping, xx.clipDurationSeconds]);
      const Dx = Jx || cx,
        ix = !Dx && !tx,
        Xx = Hx || ix,
        Ix = ix,
        jx = Ix && Ox && !Hx;

      function Ax() {
        Xx && Tx.gameBridge.send("toggleRecording", null)
      }
      return (0, ox.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, ox.jsxs)("div", {
          className: "SettingBox",
          children: [(0, ox.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: Hx ? (0, ox.jsxs)(ox.Fragment, {
              children: [(0, ox.jsxs)(Sx.M, {
                className: "ReplayViewerCategoryButton",
                onClick: Ax,
                disabled: !Xx,
                children: [(0, ox.jsx)("span", {
                  children: "Stop Recording"
                }), (0, ox.jsx)(Zr.e, {
                  noaAction: "recordGame"
                })]
              }), (0, ox.jsx)(wr.b, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, ox.jsxs)(Sx.g, {
              className: "ReplayViewerCategoryButton",
              onClick: Ax,
              disabled: !Xx,
              children: [(0, ox.jsx)("span", {
                children: "Start Recording"
              }), (0, ox.jsx)(Zr.e, {
                noaAction: "recordGame"
              })]
            })
          }), tx && (0, ox.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), Dx && !Hx && (0, ox.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, ox.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, ox.jsx)(Yx.b, {
            label: "Enable clipping",
            checked: xx.enableClipping,
            disabled: !Ix,
            onClick: function(xx) {
              Ix && Fx.b.setClientEscMenuOptions({
                enableClipping: xx
              })
            },
            className: hx()({
              SettingBoxDisabled: !Ix
            })
          }), (0, ox.jsx)(Yx.j, {
            name: "Clip duration (seconds)",
            min: gr.m,
            max: gr.l,
            step: gr.d,
            initValue: xx.clipDurationSeconds,
            onChange: function(xx) {
              Fx.b.setClientEscMenuOptions({
                clipDurationSeconds: xx
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !Ix || !xx.enableClipping
          })]
        }), (0, ox.jsxs)("div", {
          className: "SettingBox",
          children: [(0, ox.jsxs)(Sx.g, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              jx && Tx.gameBridge.send("saveClip", null)
            },
            disabled: !jx,
            children: [(0, ox.jsx)("span", {
              children: "Record clip"
            }), (0, ox.jsx)(Zr.e, {
              noaAction: "recordClip"
            })]
          }), xx.enableClipping && !Kx && Ix && !Hx && (0, ox.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), Hx && (0, ox.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, ox.jsxs)("div", {
          className: "SettingBox",
          children: [(0, ox.jsxs)(Sx.g, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, Br.f)(!0), Fx.b.set({
                openEverythingMenuName: null
              })
            },
            disabled: Jx,
            children: [(0, ox.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, ox.jsx)(Zr.e, {
              noaAction: "replayViewerOpen"
            })]
          }), Jx && (0, ox.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, ox.jsxs)("div", {
          className: "SettingBox",
          children: [(0, ox.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, ox.jsx)("iframe", {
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
    var kr = Ox(2282);
    const yr = {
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
        icon: () => (0, ox.jsx)("svg", {
          className: "svg-inline--fa",
          viewBox: "0 0 640 512",
          "aria-hidden": "true",
          children: (0, ox.jsx)("path", {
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
      eI: {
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

    function vr() {
      return Promise.all([Ox.e(92), Ox.e(153), Ox.e(152), Ox.e(148)]).then((() => Ox(43663))).then((xx => ({
        default: xx.ShaderPackCategory
      })), (xx => (console.error("Failed to load the shader pack settings", xx), {
        default: xK
      })))
    }

    function xK() {
      const {
        t: xx
      } = (0, cx.D)();
      return (0, ox.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: xx("shaderPack:tabLoadFailed")
      })
    }
    var HK = Ox(1703),
      OK = Ox(195);
    const rK = /party\s*voice/i;
    let KK = !1;

    function hK(xx) {
      return Object.keys(xx).some((xx => xx.startsWith("__reactFiber$")))
    }
    const cK = ".MenuSideBarBody, .MenuSideBarSection";

    function JK(xx) {
      var Hx;
      return (null !== (Hx = xx.textContent) && void 0 !== Hx ? Hx : "").replace(/\s+/g, " ").trim()
    }

    function tK(xx) {
      for (const Hx of function(xx) {
          const Hx = new Set;
          for (const Ox of xx.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) Hx.add(Ox);
          for (const Ox of [xx, ...xx.querySelectorAll(cK)])
            for (const xx of Ox.children) Hx.add(xx);
          return [...Hx]
        }(xx))
        if (!hK(Hx) || !Hx.matches(cK) && rK.test(JK(Hx))) return Hx;
      return null
    }

    function SK(xx) {
      return xx.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const DK = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function oK(xx) {
      const Hx = document.createTreeWalker(xx, NodeFilter.SHOW_TEXT, {
        acceptNode: xx => {
          var Hx, Ox;
          return DK.has(null !== (Hx = null === (Ox = xx.parentElement) || void 0 === Ox ? void 0 : Ox.tagName.toUpperCase()) && void 0 !== Hx ? Hx : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let hx = Hx.nextNode(); null !== hx; hx = Hx.nextNode()) {
        var Ox;
        const xx = (null !== (Ox = hx.textContent) && void 0 !== Ox ? Ox : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== xx) {
          var rx, Kx;
          return (null !== (rx = null === (Kx = xx.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === Kx ? void 0 : Kx[0]) && void 0 !== rx ? rx : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function iK(xx, Hx) {
      const Ox = SK(Hx).slice(0, 40) || "blank";
      return `${(SK(xx.toLowerCase())||"none").slice(0,Math.max(23,OK.W-1-Ox.length))}:${Ox}`.slice(0, OK.W)
    }
    const XK = ["bug", "feedback"],
      IK = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      jK = ["idea", "balance", "like", "dislike", "other"],
      NK = {
        bug: IK,
        feedback: jK
      },
      AK = ["minor", "moderate", "urgent"],
      fK = ["image/png", "image/jpeg", "image/webp"],
      TK = [...fK, "video/mp4", "video/webm"];
    const aK = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      PK = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var zK = Ox(35957),
      WK = Ox(170),
      YK = Ox(1379);
    const FK = 1024 * Number.parseInt("32KB", 10),
      uK = ["recentErrors", "deviceLines"];

    function dK(xx) {
      var Hx;
      return (new TextEncoder).encode(null !== (Hx = JSON.stringify(xx)) && void 0 !== Hx ? Hx : "").length
    }

    function GK(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var xx, Hx;
          const Ox = null !== (xx = null === (Hx = bx.userContextManager.peekCurrentUserContext()) || void 0 === Hx ? void 0 : Hx.getMetricsCookies()) && void 0 !== xx ? xx : null;
          return FK - (null === Ox ? 4096 : dK(Ox) + 512)
        }(),
        Ox = xx;
      for (const rx of uK) {
        if (dK(Ox) <= Hx) break;
        const xx = {
          ...Ox.context
        };
        delete xx[rx], Ox = {
          ...Ox,
          context: xx
        }
      }
      return Ox
    }
    var bK = Ox(737),
      MK = Ox(1399),
      QK = Ox(1809),
      mK = Ox(2033),
      sK = Ox(4365),
      nK = Ox(1602),
      lK = Ox(796);
    async function eK(xx, Hx) {
      let Ox;
      const rx = new Promise((xx => {
        Ox = setTimeout((() => {
          xx(!1)
        }), Hx)
      }));
      try {
        return await Promise.race([xx.then((() => !0)), rx])
      } finally {
        clearTimeout(Ox)
      }
    }
    var pK = Ox(786),
      EK = Ox(1611),
      RK = Ox(2146);
    async function UK(xx) {
      const Hx = aK,
        rx = (0, lK.g)(),
        Kx = {
          build: "" === rx ? String(bK.c) : `${bK.c}+${rx}`,
          client: pO.u.client,
          site: Gx.siteUsed,
          userAgent: navigator.userAgent.slice(0, Hx.userAgentLength),
          language: rH.f.get().getCurrentLanguageCode()
        },
        hx = (0, pK.peekVisitSessionId)();
      null !== hx && (Kx.visitSessionId = hx);
      const cx = (0, QK.d)().route.slice(0, Hx.routeLength);
      "" !== cx && (Kx.route = cx);
      const Jx = (0, sK.i)();
      null !== Jx && (Kx.replayRecordingId = Jx);
      const tx = mK.c.appHello;
      if (tx) {
        Kx.app = {
          platform: tx.platform
        };
        const xx = [tx.appVersion, "" === tx.build ? "" : `(${tx.build})`].filter(Boolean).join(" ");
        "" !== xx && (Kx.app.version = xx.slice(0, Hx.stringLength))
      }
      const Sx = (0, EK.n)();
      null !== Sx.renderBackend && (Kx.renderBackend = Sx.renderBackend.slice(0, Hx.stringLength));
      const Dx = (0, nK.c)();
      if (null !== Dx.gameNameWithVariation) {
        Kx.game = Dx.gameNameWithVariation, null !== Dx.lobbyName && (Kx.lobby = (0, MK.I)(Dx.lobbyName) ? String(Dx.lobbyName) : "private");
        const xx = function(xx) {
          if (null !== xx) try {
            return new URL(xx).host || void 0
          } catch {
            return
          }
        }(Dx.websocketUrl);
        void 0 !== xx && (Kx.serverId = xx.slice(0, Hx.stringLength)), null !== Sx.fps && (Kx.fps = Math.round(10 * Sx.fps) / 10), null !== Sx.pingMs && (Kx.pingMs = Math.round(Sx.pingMs))
      } else void 0 !== xx && "" !== xx && (Kx.game = xx.slice(0, Hx.stringLength));
      const ox = function() {
        const xx = aK.recentErrorFieldLength;
        return (0, RK.o)().slice(-aK.recentErrors).map((Hx => {
          let {
            atMs: Ox,
            kind: rx,
            code: Kx,
            message: hx,
            fingerprint: cx
          } = Hx;
          const Jx = {
            atMs: Math.round(Ox),
            kind: rx.slice(0, xx),
            code: Kx.slice(0, xx),
            message: hx
          };
          return null !== cx && (Jx.fingerprint = cx), Jx
        }))
      }();
      ox.length > 0 && (Kx.recentErrors = ox);
      const ix = await async function() {
        let xx;
        return await eK((async () => {
          const Hx = await Ox.e(35).then((() => Ox(35835)));
          await eK(Hx.clientHintsRead, 300), xx = Hx.debugDeviceLines().slice(0, aK.deviceLines).map((xx => xx.slice(0, aK.deviceLineLength)))
        })().catch((xx => {
          console.warn("The player report's device lines didn't load", xx)
        })), 1500), xx
      }();
      return void 0 !== ix && (Kx.deviceLines = ix), Kx
    }
    var qK = Ox(364),
      LK = Ox(5358);
    let VK = null,
      wK = !1,
      BK = null,
      ZK = 0;
    const gK = new Set;

    function CK() {
      return !0 === VK && !wK
    }

    function kK() {
      for (const Hx of [...gK]) try {
        Hx()
      } catch (xx) {
        console.warn("A player report listener threw", xx)
      }
    }

    function yK() {
      return null !== BK || null !== VK || performance.now() < ZK || (BK = (0, LK.g)(qK.s).catch((xx => (console.warn("The player reports flag couldn't be read", xx), null))).then((xx => {
        if (BK = null, null === xx) return void(ZK = performance.now() + 6e4);
        const Hx = CK();
        VK = xx, CK() !== Hx && kK()
      }))), CK()
    }

    function vK(xx) {
      const {
        maxAttachments: Hx,
        contentTypes: Ox
      } = function(xx) {
        return xx ? {
          maxAttachments: 2,
          contentTypes: fK
        } : {
          maxAttachments: 5,
          contentTypes: TK
        }
      }(xx);
      return {
        maxFiles: Hx,
        contentTypes: Ox,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function xh() {
      return vK(function() {
        var xx;
        const Hx = null === (xx = bx.userContextManager.peekCurrentUserContext()) || void 0 === xx ? void 0 : xx.signedInAccountId();
        return void 0 === Hx || null === Hx
      }())
    }
    async function Hh(xx, Hx) {
      const Ox = new Set,
        rx = new Set;
      return await Promise.all(xx.map((async xx => {
        const Kx = Hx[xx.index];
        void 0 === Kx || rx.has(xx.index) || (rx.add(xx.index), await async function(xx, Hx) {
          try {
            const Ox = await fetch(xx.uploadUrl, {
                method: "PUT",
                headers: xx.headers,
                body: Hx,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, YK.s)(zK.p + (0, zK.r)(Hx.size))
              }),
              rx = Ox.ok || 412 === Ox.status;
            return rx || console.warn(`A player report attachment's upload was answered ${Ox.status}`), rx
          } catch (Ox) {
            return console.warn("A player report attachment didn't upload", Ox instanceof Error ? Ox.name : ""), !1
          }
        }(xx, Kx) && Ox.add(xx.index))
      }))), Hx.flatMap(((xx, Hx) => Ox.has(Hx) ? [] : [Hx]))
    }

    function Oh(xx) {
      if (!(xx instanceof WK.c)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === xx.httpCode) {
        const Hx = xx.responseBody,
          Ox = function(xx) {
            return "string" === typeof xx && PK.includes(xx)
          }(null === Hx || void 0 === Hx ? void 0 : Hx.reason) ? Hx.reason : "invalid";
        return "disabled" === Ox ? (function() {
          const xx = CK();
          wK = !0, xx && kK()
        }(), {
          ok: !1,
          reason: Ox
        }) : "rateLimited" === Ox ? {
          ok: !1,
          reason: Ox
        } : {
          ok: !1,
          reason: "refused",
          refusal: Ox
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

    function rh(xx) {
      return (0, bx.postJsonWithMetricsCookiesAndJsonResponse)(`${mH.clientSideServerUrls.indexUrl}/index/player-report/submit`, xx, {
        retries: 0
      })
    }
    async function Kh(xx) {
      try {
        if (!1 === VK || wK) return {
          ok: !1,
          reason: "disabled"
        };
        const Ox = {
            ...xx,
            text: xx.text.trim(),
            files: [...xx.files]
          },
          rx = function(xx, Hx) {
            let {
              kind: Ox,
              category: rx,
              severity: Kx,
              text: hx,
              files: cx
            } = xx;
            if (!(Ox in NK)) return "invalid";
            if (!NK[Ox].includes(rx)) return "badCategory";
            if ("bug" === Ox && (void 0 === Kx || !AK.includes(Kx))) return "badSeverity";
            if (hx.length < Hx.minTextLength) return "textTooShort";
            if (hx.length > Hx.maxTextLength) return "textTooLong";
            if (cx.length > Hx.maxFiles) return "tooManyAttachments";
            for (const Jx of cx) {
              if (!Hx.contentTypes.includes(Jx.type)) return "attachmentTypeNotAllowed";
              if (Jx.size < 1) return "invalid";
              if (Jx.size > Hx.maxFileBytes) return "attachmentTooLarge"
            }
            return null
          }(Ox, xh());
        if (null !== rx) return {
          ok: !1,
          reason: "refused",
          refusal: rx
        };
        const Kx = Ox.files.map((xx => ({
            contentType: xx.type,
            byteLength: xx.size
          }))),
          hx = await UK(Ox.game).catch((xx => (console.warn("A player report's context couldn't be read", xx), {}))),
          cx = {
            kind: Ox.kind,
            category: Ox.category,
            text: Ox.text,
            attachments: Kx,
            context: hx
          };
        let Jx;
        "bug" === Ox.kind && (cx.severity = Ox.severity);
        try {
          Jx = await async function(xx) {
            const Hx = GK(xx);
            try {
              return await rh(Hx)
            } catch (Ox) {
              const rx = GK(xx, 0);
              if (!(Ox instanceof WK.c) || 413 !== Ox.httpCode || JSON.stringify(rx) === JSON.stringify(Hx)) throw Ox;
              return await rh(rx)
            }
          }(cx)
        } catch (Hx) {
          return Oh(Hx)
        }
        const tx = !0 === Jx.attachmentsRefused,
          Sx = tx ? [] : await Hh(Array.isArray(Jx.uploads) ? Jx.uploads : [], Ox.files);
        return {
          ok: !0,
          reportId: String(Jx.reportId),
          attachmentsFailed: Sx.length,
          attachmentsRefused: tx
        }
      } catch (Ox) {
        return console.warn("A player report couldn't be sent", Ox instanceof Error ? Ox.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var hh = Ox(1665),
      ch = Ox(4492);
    const Jh = {
      kind: "bug",
      categories: {
        bug: null,
        feedback: null
      },
      severity: "minor",
      text: "",
      game: ""
    };
    let th = Jh,
      Sh = null,
      Dh = 0;

    function oh() {
      var xx;
      const Hx = bx.userContextManager.peekCurrentUserContextOwner();
      return null === Hx ? null : null !== (xx = Hx.signedInAccountId()) && void 0 !== xx ? xx : "guest"
    }

    function ih(xx, Hx) {
      return xx.kind === Hx.kind && xx.categories.bug === Hx.categories.bug && xx.categories.feedback === Hx.categories.feedback && xx.severity === Hx.severity && xx.text === Hx.text && xx.game === Hx.game
    }

    function Xh() {
      const xx = oh();
      return null !== xx && null !== Sh && xx !== Sh && jh(), {
        opened: th,
        owner: null !== xx && void 0 !== xx ? xx : Sh,
        confirmedSends: Dh
      }
    }

    function Ih(xx, Hx) {
      th = function(xx) {
        let {
          categories: Hx,
          text: Ox,
          game: rx
        } = xx;
        return null === Hx.bug && null === Hx.feedback && "" === Ox && "" === rx
      }(xx) ? Jh : xx, Sh = null !== Hx && void 0 !== Hx ? Hx : oh()
    }

    function jh() {
      th = Jh, Sh = null
    }
    const Nh = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      Ah = {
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
      fh = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      Th = {
        minor: "feedback:severityMinor",
        moderate: "feedback:severityModerate",
        urgent: "feedback:severityUrgent"
      },
      ah = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      Ph = 1048576;

    function zh(xx) {
      return xx.contentTypes.some((xx => xx.startsWith("video/")))
    }

    function Wh(xx) {
      return {
        min: String(xx.minTextLength),
        max: String(xx.maxFiles),
        size: String(Math.floor(xx.maxFileBytes / Ph))
      }
    }
    const Yh = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function Fh(xx, Hx) {
      return "attachmentTypeNotAllowed" !== xx || zh(Hx) ? Yh[xx] : "feedback:fileTypeImages"
    }
    var uh = Ox(4637);
    const dh = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function Gh(xx) {
      var Hx;
      const Ox = null === (Hx = /\.([a-z0-9]+)$/i.exec(xx.name)) || void 0 === Hx ? void 0 : Hx[1].toLowerCase(),
        rx = "" === xx.type && void 0 !== Ox ? dh[Ox] : void 0;
      return void 0 === rx ? xx : new File([xx], xx.name, {
        type: rx,
        lastModified: xx.lastModified
      })
    }

    function bh(xx, Hx) {
      return xx.contentTypes.some((xx => xx === Hx))
    }

    function Mh(xx) {
      let {
        files: Hx,
        onChange: Ox,
        limits: Kx,
        disabled: hx
      } = xx;
      const {
        t: tx
      } = (0, cx.D)(), Dx = (0, rx.useRef)(null), [ix, Xx] = (0, rx.useState)(null), Ix = Wh(Kx);
      return (0, ox.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, ox.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, ox.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [zh(Kx) && tx("feedback:attachHintClips", Ix), !zh(Kx) && tx("feedback:attachHintImages", Ix)]
          }), (0, ox.jsx)("input", {
            ref: Dx,
            type: "file",
            accept: Kx.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: xx => {
              var rx;
              const hx = Array.from(null !== (rx = xx.target.files) && void 0 !== rx ? rx : []);
              xx.target.value = "";
              const cx = function(xx, Hx, Ox) {
                const rx = [...xx];
                let Kx = null;
                for (const hx of Hx.map(Gh)) {
                  let xx = null;
                  bh(Ox, hx.type) ? 0 === hx.size ? xx = "invalid" : hx.size > Ox.maxFileBytes ? xx = "attachmentTooLarge" : rx.length >= Ox.maxFiles && (xx = "tooManyAttachments") : xx = "attachmentTypeNotAllowed", null === xx ? rx.push(hx) : Kx ??= xx
                }
                return {
                  files: rx,
                  refusal: Kx
                }
              }(Hx, hx, Kx);
              Xx(cx.refusal), Ox(cx.files)
            }
          }), (0, ox.jsx)(Sx.g, {
            className: "PlayerFeedbackAttachButton",
            disabled: hx || Hx.length >= Kx.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, uh.h)(Dx.current)
            },
            children: tx("feedback:attach")
          })]
        }), Hx.length > 0 && (0, ox.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: Hx.map(((xx, rx) => {
            return (0, ox.jsxs)("li", {
              className: "PlayerFeedbackFile",
              children: [(0, ox.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: xx.name
              }), (0, ox.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (Kx = xx.size, Kx >= Ph ? `${(Kx/Ph).toFixed(1)} MB` : `${Math.max(1,Math.round(Kx/1024))} KB`)
              }), (0, ox.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": tx("feedback:removeFile", {
                  name: xx.name
                }),
                onClick: () => {
                  Xx(null), Ox(Hx.filter(((xx, Hx) => Hx !== rx)))
                },
                children: (0, ox.jsx)(Jx.e, {
                  name: "xmark"
                })
              })]
            }, `${rx}:${xx.name}`);
            var Kx
          }))
        }), null !== ix && (0, ox.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: tx(Fh(ix, Kx), Ix)
        })]
      })
    }

    function Qh(xx, Hx) {
      return xx.attachmentsRefused && Hx > 0 ? "feedback:sentWithoutAttachments" : xx.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : "feedback:sent"
    }

    function mh(xx) {
      let {
        close: Hx
      } = xx;
      const {
        t: Ox
      } = (0, cx.D)(), {
        gameState: Kx
      } = (0, Fx.k)(["gameState"]), hx = xh(), [Jx] = (0, rx.useState)(Xh), {
        opened: tx
      } = Jx, [Sx, Dx] = (0, rx.useState)(tx.kind), [ix, Xx] = (0, rx.useState)(tx.categories), [Ix, jx] = (0, rx.useState)(tx.severity), [Nx, Ax] = (0, rx.useState)(tx.text), [Tx, ax] = (0, rx.useState)(tx.game), [Px, Wx] = (0, rx.useState)([]), [Yx, ux] = (0, rx.useState)(!1), [dx, Gx] = (0, rx.useState)(null), bx = (0, rx.useRef)(!0), Mx = (0, rx.useRef)(!1), Qx = (0, rx.useRef)(tx);
      Qx.current = {
        kind: Sx,
        categories: ix,
        severity: Ix,
        text: Nx,
        game: Tx
      }, (0, rx.useEffect)((() => () => {
        bx.current = !1, Mx.current || function(xx, Hx) {
          Hx.confirmedSends !== Dh && ih(xx, Hx.opened) || Ih(xx, Hx.owner)
        }(Qx.current, Jx)
      }), [Jx]);
      const mx = "bug" === Sx,
        sx = ix[Sx],
        nx = Nx.trim(),
        lx = nx.length >= hx.minTextLength,
        ex = null !== sx && lx && !Yx,
        px = "inGame" !== Kx,
        Ex = !(0, fx.isMobileApp)(),
        Rx = Wh(hx),
        Ux = async () => {
          if (null === sx || !ex) return;
          ux(!0), Gx(null);
          const xx = Tx.trim(),
            Ox = {
              kind: Sx,
              category: sx,
              ...mx ? {
                severity: Ix
              } : {},
              text: nx,
              files: Px,
              ...px && "" !== xx ? {
                game: xx
              } : {}
            },
            rx = Qx.current;
          let Kx;
          Mx.current = !0, Ih(rx, Jx.owner);
          try {
            Kx = await Kh(Ox)
          } catch (tx) {
            console.warn("The feedback form's report threw", tx), Kx = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === Kx.ok) return Dh++, ih(th, rx) && jh(), jO.g.showMessage({
            translationKey: Qh(Kx, Px.length)
          }), void Hx();
          if (!bx.current) {
            const xx = "disabled" === Kx.reason ? "feedback:disabled" : function(xx) {
              const Hx = oh();
              return ih(th, xx) && (null === Hx || null === Sh || Hx === Sh)
            }(rx) ? "feedback:failedKept" : "feedback:failed";
            return void jO.g.showMessage({
              translationKey: xx
            })
          }
          const cx = function(xx, Hx) {
            switch (xx.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return Fh(xx.refusal, Hx);
              default:
                return "feedback:failed"
            }
          }(Kx, hx);
          Mx.current = !1, ux(!1), Gx(cx)
        }, qx = mx ? IK.map((xx => ({
          value: xx,
          label: Ox(Ah[xx])
        }))) : jK.map((xx => ({
          value: xx,
          label: Ox(fh[xx])
        })));
      return (0, ox.jsxs)(hh.e, {
        className: "PlayerFeedbackForm",
        title: "feedback:title",
        confirm: {
          text: "feedback:send",
          onClick: () => {
            Ux()
          },
          disabled: !ex,
          loading: Yx
        },
        cancel: {
          text: "feedback:close",
          onClick: Hx
        },
        padStartsOn: "content",
        children: [(0, ox.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: Yx,
          children: (0, ox.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, ox.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, ox.jsx)(ch.b, {
                className: "PlayerFeedbackKind",
                ariaLabel: Ox("feedback:title"),
                options: XK.map((xx => ({
                  value: xx,
                  label: Ox(Nh[xx])
                }))),
                value: Sx,
                onChange: Dx,
                padTabs: "1"
              })
            }), (0, ox.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, ox.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Ox("feedback:type")
              }), (0, ox.jsx)(kH.e, {
                options: qx,
                value: null !== sx && void 0 !== sx ? sx : "",
                placeholder: Ox("feedback:chooseType"),
                disabled: Yx,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: xx => {
                  Xx(mx ? {
                    ...ix,
                    bug: xx.value
                  } : {
                    ...ix,
                    feedback: xx.value
                  })
                }
              }, Sx)]
            }), mx && (0, ox.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, ox.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Ox("feedback:howBad")
              }), (0, ox.jsx)(ch.b, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: Ox("feedback:howBad"),
                options: AK.map((xx => ({
                  value: xx,
                  label: Ox(Th[xx])
                }))),
                value: Ix,
                onChange: jx
              })]
            }), px && (0, ox.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, ox.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Ox("general:game")
              }), (0, ox.jsx)(zx.b, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: tx.game,
                placeholderText: Ox("feedback:gamePlaceholder"),
                ariaLabel: Ox("feedback:gamePlaceholder"),
                onValueChange: ax
              })]
            }), (0, ox.jsx)(zx.b, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: hx.maxTextLength,
              defaultValue: tx.text,
              placeholderText: Ox(ah[Sx]),
              ariaLabel: Ox(ah[Sx]),
              onValueChange: Ax
            }), (0, ox.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, ox.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!lx && Ox("feedback:tooShort", Rx), lx && null === sx && Ox("feedback:chooseTypeToSend")]
              }), (0, ox.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${Nx.length} / ${hx.maxTextLength}`
              })]
            }), Ex && (0, ox.jsx)(Mh, {
              files: Px,
              onChange: Wx,
              limits: hx,
              disabled: Yx
            }), mx && (0, ox.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: Ox("feedback:playerReportNote")
            })]
          })
        }), null !== dx && (0, ox.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: Ox(dx, Rx)
        })]
      })
    }

    function sh() {
      const [xx, Hx] = (0, rx.useState)(yK);
      return (0, rx.useEffect)((() => {
        const xx = () => {
          Hx(yK())
        };
        return xx(), Ox = xx, gK.add(Ox), () => {
          gK.delete(Ox)
        };
        var Ox
      }), []), xx
    }

    function nh() {
      oH.NotificationProvider.showCustomPopup({
        body: xx => (0, ox.jsx)(mh, {
          close: xx
        }),
        middleScreenPopupClassName: "PlayerFeedbackPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        unlockPointerKey: "playerFeedbackForm"
      })
    }
    const lh = (0, rx.lazy)((() => Ox.e(314).then((() => Ox(43642))).then((xx => ({
        default: xx.BloxdInformation
      }))))),
      eh = (0, rx.lazy)(vr);

    function ph(xx) {
      return xx ? "general" : "account"
    }
    const Eh = new Map,
      Rh = (0, rx.memo)((function(xx) {
        let {
          show: Hx,
          setBeforeResumeCallback: Ox
        } = xx;
        (0, Ax.e)();
        const {
          gameState: Kx,
          openSettingsCategory: hx
        } = (0, Fx.k)(["gameState", "openSettingsCategory"]), {
          userContext: tx
        } = (0, jx.b)(), {
          t: Dx
        } = (0, cx.D)(), ix = (0, Ix.c)(), zx = function() {
          if (sh()) return {
            faIcon: "bug",
            title: "feedback:entry",
            onClick: nh,
            padDestructive: !1
          }
        }(), Wx = (0, Nx.k)("minChunkAddDist"), Yx = "inGame" === Kx, [ux, bx] = (0, rx.useState)(ph(Yx)), [Mx, Qx] = (0, rx.useState)(null), [mx, sx] = (0, rx.useState)([]), nx = (0, rx.useRef)(function() {
          const xx = new Date,
            Hx = 6 * (xx.getMonth() + xx.getDate()) % nH.y.length;
          return [...nH.y, ...nH.y].slice(Hx, Hx + 6)
        }()), lx = (0, rx.useRef)(null), ex = (0, rx.useRef)(null), px = (0, JO.i)(Lr.h, (0, Lr.e)()), Ex = Object.keys(yr).filter((xx => {
          switch (xx) {
            case "replayViewer":
              return Yx;
            case "developerTools":
              return tx.playerHasRank("developer") || !1;
            case "texturePack":
              return fx.featureFlags.settings.canChangeTexturePack;
            case "eI":
              return fx.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return fx.featureFlags.useSocialFeatures || null !== tx.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== Gx.siteUsed;
            case "controller":
              return fx.featureFlags.useControllerSupport && (px || "controller" === ux);
            default:
              return !0
          }
        }));
        (0, JO.e)("toggleFullCoordinateOverlay", (() => {
          const xx = qO("showCoordinates") && qO("showChunkCoordinates") && qO("showFPS");
          LO("showCoordinates", !xx), LO("showChunkCoordinates", !xx), LO("showFPS", !xx), ix()
        })), (0, JO.e)("updatedChunkLoadDist", (() => {
          ix()
        })), (0, rx.useEffect)((() => {
          if (Qx(null), null === Fx.b.get("openSettingsCategory")) {
            const xx = (0, HK.j)() ? Eh.get(Yx) : void 0;
            bx(xx && Ex.includes(xx) ? xx : ph(Yx))
          }
        }), [Hx]), (0, rx.useEffect)((() => {
          if (Hx && ex.current) return function(xx) {
            if (KK) return () => {};
            let Hx = null,
              Ox = null;
            const rx = () => {
                var xx;
                null !== Ox && (clearTimeout(Ox), Ox = null), null === (xx = Hx) || void 0 === xx || xx.disconnect(), Hx = null
              },
              Kx = () => {
                const Hx = tK(xx);
                null !== Hx && (KK = !0, rx(), (0, PH.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: iK(window.location.hostname, oK(Hx))
                }))
              };
            return Ox = setTimeout((() => {
              Ox = null, Kx(), KK || (Hx = new MutationObserver(Kx), Hx.observe(xx, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), rx
          }(ex.current)
        }), [Hx]), (0, rx.useEffect)((() => {
          null !== hx && (bx(hx), Eh.set(Yx, hx), Fx.b.set({
            openSettingsCategory: null
          }))
        }), [hx, Yx]), (0, rx.useLayoutEffect)((() => {
          lx.current && (lx.current.scrollTop = 0)
        }), [ux, Hx]), (0, rx.useEffect)((() => {
          "updateLog" === ux && (0, Px.e)().then(sx)
        }), [ux]), (0, rx.useEffect)((() => {
          if ((0, QO.O)(Wx)) return;
          const [xx, Hx] = (0, xr.f)(), [Ox, rx] = (0, FO.h)(Wx), Kx = (0, kr.f)(Wx[0], xx, Ox), hx = (0, kr.f)(Wx[1], Hx, rx);
          Tx.gameBridge.send("setChunkAddDistance", {
            horizontal: Kx,
            vertical: hx
          })
        }), [Wx]);
        const Rx = (0, rx.useCallback)((async () => {
          Mx && (await Mx(), Qx(null))
        }), [Mx]);

        function Ux() {
          Fx.b.set({
            openEverythingMenuName: null
          })
        }
        return (0, rx.useEffect)((() => {
          Ox((() => Rx))
        }), [Rx, Ox]), (0, ox.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: Hx ? {} : {
            display: "none"
          },
          children: [(0, ox.jsx)("div", {
            ref: ex,
            className: "MenuSideBar",
            children: (0, ox.jsx)("div", {
              className: "MenuSideBarBody",
              children: (0, ox.jsx)(Xx, {
                items: Ex.map((xx => {
                  const Hx = yr[xx].icon;
                  return {
                    id: xx,
                    faIcon: "string" === typeof Hx ? Hx : void 0,
                    iconElement: "string" === typeof Hx ? void 0 : (0, ox.jsx)(Hx, {}),
                    title: Dx(yr[xx].displayName),
                    redDot: !1
                  }
                })),
                link: zx,
                selectedItemId: ux,
                onClick: xx => {
                  !async function(xx) {
                    await Rx(), bx(xx), Eh.set(Yx, xx)
                  }(xx)
                }
              })
            })
          }), (0, ox.jsxs)("div", {
            ref: lx,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === ux && (0, ox.jsx)(ZH, {
              showing: Hx,
              inGame: Yx
            }), "general" === ux && (0, ox.jsx)(KO, {
              inGame: Yx
            }), "audio" === ux && (0, ox.jsx)(hO, {}), "notifications" === ux && (0, ox.jsx)(YO, {}), "graphics" === ux && (0, ox.jsx)(vO, {
              minChunkAddDist: null !== Wx && void 0 !== Wx ? Wx : [2, 2],
              getValue: qO,
              onChange: LO,
              setApplySettingsCallback: Qx
            }), "controls" === ux && (0, ox.jsx)(Hr.f, {}), "crosshair" === ux && (0, ox.jsx)(Ur, {
              showing: Hx
            }), "controller" === ux && fx.featureFlags.useControllerSupport && (0, ox.jsx)(qr.e, {}), fx.featureFlags.settings.canChangeTexturePack && "texturePack" === ux && (0, ox.jsx)(Vr.e, {
              setApplySettingsCallback: Qx
            }), fx.featureFlags.settings.canUseShaderPacks && "eI" === ux && (0, ox.jsx)(rx.Suspense, {
              fallback: null,
              children: (0, ox.jsx)(eh, {
                setApplySettingsCallback: Qx
              })
            }), "updateLog" === ux && (0, ox.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, ox.jsx)("div", {
                className: "UpdateLogsContainer",
                children: mx.map(((xx, Hx) => (0, ox.jsx)(ax.c, {
                  updateLog: xx,
                  index: Hx,
                  close: Ux
                }, Hx)))
              })
            }), "information" === ux && (0, ox.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, ox.jsx)(rx.Suspense, {
                fallback: null,
                children: (0, ox.jsx)(lh, {})
              })
            }), "alternativeDomains" === ux && (0, ox.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, ox.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: Dx("settingsMenu:unblockedDomainsDescription")
              }), (0, ox.jsx)("div", {
                className: "AlternativeDomainsList",
                children: nx.current.map((xx => (0, ox.jsxs)(Sx.g, {
                  onClick: () => {
                    window.open(`https://${xx}`)
                  },
                  children: [(0, ox.jsx)(Jx.e, {
                    name: "arrow-up-right-from-square"
                  }), " ", xx]
                }, xx)))
              })]
            }), "replayViewer" === ux && (0, ox.jsx)(Cr, {}), "developerTools" === ux && (0, ox.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, ox.jsx)(dx, {
                setApplySettingsCallback: Qx
              })
            }), null !== Mx && (0, ox.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, ox.jsx)(Sx.g, {
                className: "SettingsMenuRightFooterButton",
                onClick: Rx,
                children: Dx("general:apply")
              })
            })]
          })]
        })
      }));
    var Uh = Ox(3932),
      qh = Ox(1912),
      Lh = Ox(3312),
      Vh = Ox(5406);
    const wh = (0, rx.lazy)((() => Promise.resolve().then((() => Ox(5761))).then((xx => (xx.needGameClientAfterPaint(), (0, Uh.b)((xx => xx.loadCharacterCustomisationUI()), (xx => xx.CharacterCustomisationUI))))))),
      Bh = "openCustomisationTab";

    function Zh(xx) {
      var Hx, Ox, Kx;
      let {
        show: hx
      } = xx;
      const {
        userContext: cx
      } = (0, jx.b)(), Jx = (0, Vx.usePurchasesAllowed)(), tx = (0, rx.useRef)(null);
      var Sx, Dx;
      cx !== bx.NULL_USER_CONTEXT && (null === (Hx = tx.current) || void 0 === Hx ? void 0 : Hx.whamm) !== cx.whamm && (tx.current = {
        whamm: cx.whamm,
        mountKey: (null !== (Sx = null === (Dx = tx.current) || void 0 === Dx ? void 0 : Dx.mountKey) && void 0 !== Sx ? Sx : -1) + 1
      });
      const [ix, Ix] = (0, rx.useState)("characters");
      if ((0, JO.e)(Bh, Ix), !hx) return null;
      const Nx = null !== (0, qh.h)(Date.now()),
        Ax = cx.getOwnedCosmeticPacks(),
        fx = nH.Lb.filter((xx => "pet" === xx || "aura" === xx ? Nx || (0, Lh.q)(xx).some((Hx => Hx !== `${xx}_none` && (0, Lh.E)(xx, Hx, Ax))) : "cape" !== xx && "nameColour" !== xx || (0, Ex.b)(cx.getPlayerRanks()) || Jx)).map((xx => ({
          id: xx,
          faIcon: nH.I[xx],
          title: nH.J[xx],
          redDot: !1
        })));
      return (0, ox.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, ox.jsx)("div", {
          className: "MenuSideBar",
          children: (0, ox.jsx)(Xx, {
            items: fx,
            selectedItemId: ix,
            onClick: xx => {
              Ix(xx)
            }
          })
        }), (0, ox.jsx)("div", {
          className: "MenuBody",
          children: (0, ox.jsx)(rx.Suspense, {
            fallback: (0, ox.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, ox.jsx)(Wx.c, {})
            }),
            children: (0, ox.jsx)(wh, {
              selectedTab: ix,
              noWebGlFallback: Ch
            }, null !== (Ox = null === (Kx = tx.current) || void 0 === Kx ? void 0 : Kx.mountKey) && void 0 !== Ox ? Ox : 0)
          })
        })]
      })
    }

    function gh() {
      const {
        t: xx
      } = (0, cx.D)();
      return (0, ox.jsx)("div", {
        className: "CharacterCustomisationNoWebGl SmallTextBold",
        children: xx((0, Vh.g)((0, Vh.e)()))
      })
    }
    const Ch = (0, ox.jsx)(gh, {});
    var kh = Ox(1792),
      yh = Ox(1796),
      vh = Ox(35970),
      xc = Ox(5633),
      Hc = Ox(4955),
      Oc = Ox(5056),
      rc = Ox(10243),
      Kc = Ox(35974),
      hc = Ox(35981),
      cc = Ox(2302),
      Jc = Ox(2290),
      tc = Ox(6084),
      Sc = Ox(1444),
      Dc = Ox(2019),
      oc = Ox(10333),
      ic = Ox(3645),
      Xc = Ox(3652);

    function Ic(xx) {
      return xx ? Object.keys(xx).sort(((Hx, Ox) => {
        var rx, Kx, hx, cx;
        const Jx = (null !== (rx = null === (Kx = xx[Ox]) || void 0 === Kx ? void 0 : Kx.sortPriority) && void 0 !== rx ? rx : 0) - (null !== (hx = null === (cx = xx[Hx]) || void 0 === cx ? void 0 : cx.sortPriority) && void 0 !== hx ? hx : 0);
        return 0 !== Jx ? Jx : Hx.localeCompare(Ox)
      })) : []
    }
    const jc = [{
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

    function Nc(xx) {
      for (const {
          threshold: Hx,
          suffix: Ox
        }
        of jc)
        if (xx >= Hx) {
          const rx = xx / Hx;
          return rx >= 100 ? `${Math.floor(rx)}${Ox}` : rx >= 10 ? `${rx.toFixed(1).replace(/\.0$/,"")}${Ox}` : `${rx.toFixed(2).replace(/\.?0+$/,"")}${Ox}`
        } return String(xx)
    }
    const Ac = {
        normal: "0.8em",
        big: "1em"
      },
      fc = (0, rx.memo)((function(xx) {
        let {
          item: Hx,
          amount: Ox = 0,
          size: rx = "normal",
          tier: Kx = null
        } = xx;
        return (0, ox.jsx)("div", {
          className: hx()("SmpSlot", `SmpSlot-${rx}`),
          children: Hx && (0, ox.jsx)(cc.b, {
            itemName: Hx,
            amount: Ox > 1 ? Ox : 0,
            amountFontSize: Ac[rx],
            enchantmentTier: Kx
          })
        })
      }));

    function Tc(xx) {
      let {
        amount: Hx,
        exact: Ox = !1,
        className: rx
      } = xx;
      return (0, ox.jsxs)("span", {
        className: hx()("SmpGold", rx),
        children: [(0, ox.jsx)("span", {
          className: "SmpCoin",
          children: (0, ox.jsx)(cc.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), Ox ? Hx.toLocaleString("en-US") : Nc(Hx)]
      })
    }

    function ac(xx) {
      let {
        count: Hx = 5,
        grid: Ox = !1
      } = xx;
      return (0, ox.jsx)("div", {
        className: Ox ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: Hx
        }, ((xx, Hx) => (0, ox.jsxs)("div", {
          className: hx()(Ox ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, ox.jsx)("div", {
            className: hx()("SmpSlot", Ox ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, ox.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, ox.jsx)("b", {}), (0, ox.jsx)("small", {})]
          }), (0, ox.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, Hx)))
      })
    }

    function Pc(xx) {
      let {
        title: Hx,
        children: Ox
      } = xx;
      return (0, ox.jsxs)("div", {
        className: "SmpEmpty",
        children: [(0, ox.jsx)("b", {
          children: Hx
        }), Ox && (0, ox.jsx)("small", {
          children: Ox
        })]
      })
    }

    function zc(xx) {
      let {
        entry: Hx
      } = xx;
      return (0, ox.jsx)(Pc, {
        title: (0, ox.jsx)(Jc.e, {
          text: Hx.item.customTitle
        }),
        children: (0, ox.jsx)(Jc.e, {
          text: Hx.item.description
        })
      })
    }

    function Wc(xx) {
      return (0, ox.jsx)(ch.b, {
        ...xx,
        className: hx()("SmpChoice", xx.className),
        reselectable: !0
      })
    }

    function Yc() {
      return (0, ox.jsx)("span", {
        className: "SmpLoader",
        children: (0, ox.jsx)(Wx.c, {})
      })
    }

    function Fc(xx) {
      let {
        value: Hx,
        onChange: Ox,
        min: Kx = 1,
        max: hx,
        step: cx = 1,
        label: Jx
      } = xx;
      const tx = (0, rx.useRef)(null),
        Sx = (0, rx.useRef)(Hx);
      Sx.current = Hx;
      const [Dx, ix] = (0, rx.useState)(null), Xx = xx => Math.max(Kx, Math.min(hx, Math.floor(xx))), Ix = xx => {
        const Hx = Sx.current,
          rx = "function" === typeof cx ? cx(Hx, xx) : cx,
          Kx = Xx(Hx + rx * xx);
        Sx.current = Kx, Ox(Kx)
      };
      (0, rx.useEffect)((() => {
        if (null === Dx) return;
        let xx;
        const Hx = () => {
            ix(null)
          },
          Ox = setTimeout((() => {
            xx = setInterval((() => {
              Ix(Dx);
              const xx = Sx.current;
              (Dx > 0 ? xx >= hx : xx <= Kx) && Hx()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", Hx), window.addEventListener("pointercancel", Hx), window.addEventListener("blur", Hx), () => {
          clearTimeout(Ox), clearInterval(xx), window.removeEventListener("pointerup", Hx), window.removeEventListener("pointercancel", Hx), window.removeEventListener("blur", Hx)
        }
      }), [Dx]), (0, rx.useEffect)((() => {
        const xx = tx.current;
        xx && document.activeElement !== xx && xx.value !== String(Hx) && (xx.value = String(Hx))
      }), [Hx]), (0, rx.useEffect)((() => {
        const xx = tx.current;
        if (!xx) return;
        const Hx = () => {
          xx.value = String(Sx.current)
        };
        return xx.addEventListener("blur", Hx), () => {
          xx.removeEventListener("blur", Hx)
        }
      }), []);
      const jx = xx => (0, ox.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${xx>0?"More":"Less"} ${Jx}`,
        disabled: xx > 0 ? Hx >= hx : Hx <= Kx,
        onPointerDown: Hx => {
          0 === Hx.button && (Ix(xx), ix(xx))
        },
        onKeyDown: Hx => {
          "Enter" !== Hx.key && " " !== Hx.key || Ix(xx)
        },
        onContextMenu: xx => {
          xx.preventDefault()
        },
        children: xx > 0 ? "+" : "\u2212"
      });
      return (0, ox.jsxs)("div", {
        className: "SmpStepper",
        children: [jx(-1), (0, ox.jsx)(zx.b, {
          className: "SmpStepperInput",
          domRef: tx,
          defaultValue: String(Hx),
          ariaLabel: Jx,
          type: "text",
          blurOnEnter: !0,
          onValueChange: xx => {
            const Hx = xx.replace(/[^\d]/g, "");
            tx.current && Hx !== xx && (tx.current.value = Hx), "" !== Hx && Ox(Xx(Number(Hx)))
          }
        }), jx(1)]
      })
    }

    function uc(xx) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, xx))) - 1))
    }
    var dc = Ox(35985),
      Gc = Ox(1419);
    const bc = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    Gc.B, px.Jc.length;
    new Map;
    var Mc = Ox(4787);

    function Qc(xx, Hx) {
      var Ox;
      return Hx && (null === (Ox = xx[Hx]) || void 0 === Ox ? void 0 : Ox.smp) || null
    }

    function mc(xx, Hx) {
      const Ox = [];
      for (const Kx of Ic(xx)) {
        var rx;
        const hx = xx[Kx];
        (null === (rx = hx.smp) || void 0 === rx ? void 0 : rx.kind) === Hx && Ox.push({
          key: Kx,
          item: hx,
          meta: hx.smp
        })
      }
      return Ox
    }

    function sc(xx, Hx) {
      var Ox;
      return null !== (Ox = mc(xx, Hx)[0]) && void 0 !== Ox ? Ox : null
    }
    const nc = "50% 0% 50% 0%",
      lc = [{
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

    function ec(xx) {
      const Hx = xx - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: Ox,
          suffix: rx
        }
        of lc)
        if (Hx >= Ox) return `${Math.floor(Hx/Ox)}${rx}`;
      return "<1s"
    }

    function pc(xx) {
      const Hx = xx.map(rc.c),
        Ox = [];
      return Hx.forEach(((xx, rx) => {
        const Kx = function(xx) {
            const Hx = xx.match(/\d+/);
            return Hx ? Number(Hx[0]) : 0
          }(xx),
          hx = rx === Hx.length - 1;
        (hx || 1 === Kx || 10 === Kx || 100 === Kx) && Ox.push({
          label: xx,
          quantity: Kx,
          isAll: hx
        })
      })), Ox
    }
    let Ec = null;

    function Rc(xx, Hx) {
      const Ox = Hx.trim().toLowerCase();
      if (!Ox) return [];
      const rx = xx => {
          if (xx === Ox) return 0;
          if (xx.startsWith(Ox)) return 1;
          const Hx = xx.indexOf(Ox);
          return -1 === Hx ? -1 : 2 + Hx
        },
        Kx = [];
      for (const Jx of xx) {
        const xx = [rx(Jx.lowerLabel), rx(Jx.lowerName)].filter((xx => -1 !== xx));
        xx.length && Kx.push({
          item: Jx,
          rank: Math.min(...xx)
        })
      }
      if (Kx.length > 0) return Kx.sort(((xx, Hx) => xx.rank - Hx.rank)).map((xx => xx.item));
      const hx = [...Ox],
        cx = xx => {
          let Hx = 0;
          for (const Ox of hx) {
            if (Hx = xx.indexOf(Ox, Hx), -1 === Hx) return !1;
            Hx++
          }
          return !0
        };
      return xx.filter((xx => cx(xx.lowerLabel) || cx(xx.lowerName)))
    }

    function Uc(xx, Hx) {
      var Ox;
      return null !== (Ox = null === xx || void 0 === xx ? void 0 : xx[Hx]) && void 0 !== Ox ? Ox : Hx
    }

    function qc(xx, Hx) {
      const Ox = xx.userInput;
      return void 0 !== Hx && "dropdown" === (null === Ox || void 0 === Ox ? void 0 : Ox.type) && Ox.dropdownOptions.map(rc.c).includes(Hx) ? Hx : function(xx) {
        const Hx = xx.userInput;
        if ("dropdown" !== (null === Hx || void 0 === Hx ? void 0 : Hx.type) || 0 === Hx.dropdownOptions.length) return null;
        const Ox = Hx.dropdownOptions.map(rc.c);
        return Hx.initialValue && Ox.includes(Hx.initialValue) ? Hx.initialValue : Ox[Ox.length - 1]
      }(xx)
    }

    function Lc(xx) {
      return void 0 === xx ? "" : JSON.stringify(xx)
    }
    const Vc = (0, rx.createContext)(null);

    function wc() {
      return (0, rx.useContext)(Vc)
    }
    var Bc = Ox(4001);
    const Zc = (0, rx.memo)((function(xx) {
        let {
          name: Hx,
          label: Ox,
          onPick: rx
        } = xx;
        return (0, ox.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: Ox,
          onClick: () => {
            rx(Hx)
          },
          children: [(0, ox.jsx)(fc, {
            item: Hx,
            size: "big"
          }), (0, ox.jsx)("span", {
            children: Ox
          })]
        })
      })),
      gc = (0, rx.memo)((function(xx) {
        let {
          items: Hx,
          query: Ox,
          onPick: Kx
        } = xx;
        const {
          t: hx
        } = (0, cx.D)(), [Jx, tx] = (0, rx.useState)(new Set), Sx = (0, rx.useMemo)((() => function(xx) {
          const Hx = new Map;
          for (const Ox of xx) {
            let xx = Hx.get(Ox.category);
            xx || (xx = [], Hx.set(Ox.category, xx)), xx.push(Ox)
          }
          return [...bc, "other"].filter((xx => Hx.has(xx))).map((xx => ({
            category: xx,
            items: Hx.get(xx)
          })))
        }(Hx)), [Hx]), Dx = (0, rx.useMemo)((() => Rc(Hx, Ox).slice(0, 60)), [Hx, Ox]);
        return Ox.trim() ? 0 === Dx.length ? (0, ox.jsx)(Pc, {
          title: hx("smpShop:noItemsFound", {
            query: Ox.trim()
          }),
          children: hx("smpShop:tryShorterName")
        }) : (0, ox.jsx)(Bc.d, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: nc,
          observerUpdateDeps: [Ox],
          children: Dx.map((xx => (0, ox.jsx)(Zc, {
            name: xx.name,
            label: xx.label,
            onPick: Kx
          }, xx.name)))
        }) : (0, ox.jsx)(ox.Fragment, {
          children: Sx.map((xx => {
            let {
              category: Hx,
              items: Ox
            } = xx;
            const rx = Jx.has(Hx) || Ox.length <= 48,
              cx = rx ? Ox : Ox.slice(0, 48);
            return (0, ox.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, ox.jsxs)("h4", {
                children: [hx("other" === Hx ? "smpShop:otherItems" : `creativeInventory:${Hx}`), !rx && (0, ox.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    tx(new Set([...Jx, Hx]))
                  },
                  children: hx("smpShop:showAll", {
                    count: Ox.length
                  })
                })]
              }), (0, ox.jsx)(Bc.d, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: nc,
                observerUpdateDeps: [rx],
                children: cx.map((xx => (0, ox.jsx)(Zc, {
                  name: xx.name,
                  label: xx.label,
                  onPick: Kx
                }, xx.name)))
              })]
            }, Hx)
          }))
        })
      }));

    function Cc(xx, Hx) {
      const {
        searched: Ox,
        shown: Kx,
        searchFor: hx,
        loading: cx
      } = function(xx, Hx) {
        var Ox;
        const Kx = wc(),
          [hx, cx] = (0, rx.useState)(void 0),
          Jx = (0, rx.useRef)(void 0),
          tx = (0, rx.useRef)(0),
          Sx = (0, rx.useRef)(void 0),
          Dx = null !== (Ox = null === xx || void 0 === xx ? void 0 : xx.meta.item) && void 0 !== Ox ? Ox : null,
          ox = !!xx && Kx.isPending(xx.key);
        (0, rx.useEffect)((() => {
          if (!xx || ox || !Hx || void 0 === hx || hx === Dx) return;
          const Ox = hx === Jx.current && Kx.gaveUpAt(xx.key) > tx.current && Sx.current !== hx;
          (hx !== Jx.current || Ox) && Kx.act(xx.key, null !== hx && void 0 !== hx ? hx : "*", Ox) && (Ox && (Sx.current = hx), Jx.current = hx, tx.current = Date.now())
        }), [xx, ox, Hx, hx, Dx, Kx]);
        const ix = (0, rx.useCallback)((xx => {
            Jx.current = void 0, Sx.current = void 0, cx(xx)
          }), []),
          Xx = void 0 !== hx && hx !== Dx && (ox || Jx.current !== hx);
        return {
          searched: Dx,
          shown: Xx ? hx : Dx,
          searchFor: ix,
          loading: Xx || ox || null !== Dx && !Hx
        }
      }(xx, Hx), Jx = (0, rx.useMemo)((() => function() {
        var xx;
        let Hx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Kx = `${(0,Mc.m)()}\x1f${Hx.join("\x1e")}\x1f${Ox.join("\x1e")}\x1f${JSON.stringify(rx)}`;
        if ((null === (xx = Ec) || void 0 === xx ? void 0 : xx.key) === Kx) return Ec.items;
        const hx = new Set(Ox),
          cx = new Set,
          Jx = [],
          tx = (xx, Hx) => {
            var Ox;
            if (!xx || cx.has(xx) || hx.has(xx)) return;
            cx.add(xx);
            const Kx = null !== (Ox = rx[xx]) && void 0 !== Ox ? Ox : xx;
            Jx.push({
              name: xx,
              label: Kx,
              lowerLabel: Kx.toLowerCase(),
              lowerName: xx.toLowerCase(),
              category: Hx
            })
          };
        for (const Dx of (0, dc.creativeItemIds)()) {
          var Sx;
          (0, dc.itemIsDisabled)(Dx, !0, !0, !1) || (0, dc.showOnlyInCreativeSearch)(Dx) || tx((0, Mc.i)(Dx), null !== (Sx = (0, dc.creativeCategoryOf)(Dx)) && void 0 !== Sx ? Sx : "other")
        }
        for (const Dx of Hx) tx(Dx, "other");
        return Ec = {
          key: Kx,
          items: Jx
        }, Jx
      }(null === xx || void 0 === xx ? void 0 : xx.meta.extra, null === xx || void 0 === xx ? void 0 : xx.meta.excluded, null === xx || void 0 === xx ? void 0 : xx.meta.names)), [null === xx || void 0 === xx ? void 0 : xx.meta.extra, null === xx || void 0 === xx ? void 0 : xx.meta.excluded, null === xx || void 0 === xx ? void 0 : xx.meta.names]), [tx, Sx] = (0, rx.useState)(""), [Dx, ox] = (0, rx.useState)(0), [ix, Xx] = (0, rx.useState)("recent"), Ix = (0, rx.useCallback)((xx => {
        Sx(""), ox((xx => xx + 1)), hx(xx)
      }), [hx]), jx = "browse" === ix || "" !== tx.trim();
      return {
        searched: Ox,
        shown: Kx,
        searchFor: hx,
        loading: cx,
        catalogue: Jx,
        names: null === xx || void 0 === xx ? void 0 : xx.meta.names,
        query: tx,
        setQuery: Sx,
        searchBoxKey: Dx,
        pickItem: Ix,
        setView: Xx,
        browsing: jx
      }
    }

    function kc(xx) {
      let {
        browser: Hx,
        children: Ox
      } = xx;
      const {
        t: rx
      } = (0, cx.D)(), Kx = wc();
      return (0, ox.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, ox.jsx)("div", {
          className: "SmpSearch",
          children: (0, ox.jsx)(zx.b, {
            className: "SmpSearchInput",
            placeholderText: rx("smpShop:searchPlaceholder"),
            defaultValue: Hx.query,
            onValueChange: xx => {
              Hx.setQuery(xx), Hx.searched && xx.trim() && Hx.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const xx = Rc(Hx.catalogue, Hx.query)[0];
              xx ? Hx.pickItem(xx.name) : Hx.query.trim() && Kx.notify(rx("smpShop:noItemsFound", {
                query: Hx.query.trim()
              }))
            }
          }, Hx.searchBoxKey)
        }), Ox]
      })
    }

    function yc(xx) {
      let {
        browser: Hx,
        recentLabel: Ox,
        children: rx
      } = xx;
      const {
        t: Kx
      } = (0, cx.D)();
      return (0, ox.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, ox.jsx)(Wc, {
          options: [{
            value: "recent",
            label: Ox
          }, {
            value: "browse",
            label: Kx("smpShop:browseItems")
          }],
          value: Hx.browsing ? "browse" : "recent",
          onChange: Hx.setView,
          ariaLabel: Kx("smpShop:show")
        }), !Hx.browsing && rx]
      })
    }

    function vc(xx) {
      let {
        item: Hx,
        names: Ox,
        summary: rx,
        onBack: Kx,
        children: hx
      } = xx;
      const {
        t: Jx
      } = (0, cx.D)();
      return (0, ox.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, ox.jsx)(Sx.e, {
          className: "SmpBackButton",
          onClick: Kx,
          children: Jx("general:back")
        }), (0, ox.jsx)(fc, {
          item: Hx,
          size: "big"
        }), (0, ox.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, ox.jsx)("b", {
            children: Uc(Ox, Hx)
          }), rx && (0, ox.jsx)("small", {
            children: rx
          })]
        }), hx]
      })
    }

    function xJ(xx) {
      let {
        browser: Hx,
        className: Ox,
        action: rx,
        above: Kx,
        list: cx,
        summary: Jx,
        recentLabel: tx,
        listControls: Sx,
        onBack: Dx
      } = xx;
      return (0, ox.jsxs)("div", {
        className: hx()("SmpScreen", Ox),
        children: [(0, ox.jsx)(kc, {
          browser: Hx,
          children: rx
        }), Hx.shown && (0, ox.jsx)(vc, {
          item: Hx.shown,
          names: Hx.names,
          summary: !Hx.loading && Jx,
          onBack: () => {
            null === Dx || void 0 === Dx || Dx(), Hx.searchFor(null)
          },
          children: Sx
        }), Kx, Hx.shown ? cx : (0, ox.jsxs)(ox.Fragment, {
          children: [(0, ox.jsx)(yc, {
            browser: Hx,
            recentLabel: tx,
            children: Sx
          }), Hx.browsing ? (0, ox.jsx)(gc, {
            items: Hx.catalogue,
            query: Hx.query,
            onPick: Hx.pickItem
          }) : cx]
        })]
      })
    }

    function HJ(xx, Hx) {
      const Ox = xx.map((xx => {
        let {
          meta: Hx
        } = xx;
        return Hx.pricePerItem
      }));
      return "min" === Hx ? Math.min(...Ox) : Math.max(...Ox)
    }
    var OJ = Ox(7900);
    const rJ = (0, rx.memo)((function(xx) {
      var Hx;
      const {
        t: Ox
      } = (0, cx.D)(), rx = null === xx.seller, Kx = xx.quantity * xx.pricePerItem;
      return (0, ox.jsxs)("div", {
        className: xx.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, ox.jsx)(fc, {
          item: xx.item,
          amount: xx.quantity,
          size: xx.grid ? "big" : "normal",
          tier: xx.tier
        }), (0, ox.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, ox.jsx)("b", {
            children: (0, ox.jsx)(Jc.e, {
              text: null !== (Hx = xx.title) && void 0 !== Hx ? Hx : `${xx.quantity}x ${xx.item}`
            })
          }), (0, ox.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, ox.jsx)("span", {
              children: rx ? Ox("smpShop:you") : (0, ox.jsx)(Jc.e, {
                text: [{
                  entityName: xx.seller
                }]
              })
            }), (0, ox.jsx)("span", {
              children: Ox("smpShop:timeLeft", {
                time: ec(xx.expiresAt)
              })
            })]
          })]
        }), (0, ox.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, ox.jsx)(Tc, {
            amount: xx.pricePerItem
          }), (0, ox.jsx)("small", {
            children: Ox("smpShop:each")
          })]
        }), (0, ox.jsx)(Sx.g, {
          className: "SmpBuyButton",
          disabled: rx || !xx.canAfford && !xx.busy,
          loading: xx.busy,
          onClick: () => {
            xx.onBuy(xx.itemKey)
          },
          children: rx ? Ox("smpShop:yours") : (0, ox.jsx)(Tc, {
            amount: Kx
          })
        })]
      })
    }));

    function KJ(xx) {
      let {
        view: Hx,
        onChange: Ox
      } = xx;
      const {
        t: rx
      } = (0, cx.D)();
      return (0, ox.jsx)(ch.b, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: rx("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, ox.jsx)(Jx.e, {
            name: "list"
          }),
          ariaLabel: rx("smpShop:listView")
        }, {
          value: "grid",
          label: (0, ox.jsx)(Jx.e, {
            name: "grid-2"
          }),
          ariaLabel: rx("smpShop:gridView")
        }],
        value: Hx,
        onChange: Ox
      })
    }

    function hJ(xx) {
      let {
        entries: Hx,
        view: Ox
      } = xx;
      const {
        t: rx
      } = (0, cx.D)(), Kx = wc(), hx = "grid" === Ox;
      return (0, ox.jsxs)(ox.Fragment, {
        children: [!hx && (0, ox.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, ox.jsx)("span", {}), (0, ox.jsx)("span", {
            children: rx("smpShop:columnItem")
          }), (0, ox.jsx)("span", {
            children: rx("smpShop:columnPriceEach")
          }), (0, ox.jsx)("span", {
            children: rx("smpShop:columnTotal")
          })]
        }), (0, ox.jsx)(Bc.d, {
          lazyLoadedClassName: hx ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: nc,
          observerUpdateDeps: [Hx.length],
          children: Hx.map((xx => {
            var Hx, Ox;
            let {
              key: rx,
              item: cx,
              meta: Jx
            } = xx;
            const tx = Jx.quantity * Jx.pricePerItem;
            return (0, ox.jsx)(rJ, {
              itemKey: rx,
              item: Jx.item,
              title: cx.customTitle,
              quantity: Jx.quantity,
              pricePerItem: Jx.pricePerItem,
              seller: Jx.seller,
              expiresAt: Jx.expiresAt,
              tier: null !== (Hx = null === (Ox = cx.enchant) || void 0 === Ox ? void 0 : Ox.tier) && void 0 !== Hx ? Hx : null,
              busy: Kx.isPending(rx) || null !== Jx.seller && !1 === cx.canBuy,
              canAfford: Kx.canAfford(cx, tx),
              grid: hx,
              onBuy: Kx.act
            }, rx)
          }))
        }, Ox)]
      })
    }
    const cJ = [1, 10, 100],
      JJ = [1, 10, 100, 999];

    function tJ(xx) {
      var Hx, Ox, Kx, tx, Dx, ix, Xx, Ix, jx, Nx;
      const {
        t: Ax
      } = (0, cx.D)(), fx = wc(), {
        creator: Tx,
        mode: ax
      } = xx, [Px, Wx] = (0, rx.useState)(null !== (Hx = null === Tx || void 0 === Tx ? void 0 : Tx.meta.item) && void 0 !== Hx ? Hx : null), [Yx, Fx] = (0, rx.useState)(1), [ux, dx] = (0, rx.useState)(0), [Gx, bx] = (0, rx.useState)(""), [Mx, Qx] = (0, rx.useState)(0), mx = (0, rx.useRef)(Px), sx = (0, rx.useRef)(!1), [nx, lx] = (0, rx.useState)(!1), ex = null !== (Ox = null === Tx || void 0 === Tx ? void 0 : Tx.meta.item) && void 0 !== Ox ? Ox : null, px = null !== (Kx = null === Tx || void 0 === Tx ? void 0 : Tx.meta.owned) && void 0 !== Kx ? Kx : 0;
      (0, rx.useEffect)((() => {
        xx.searching || null === ex || ex === mx.current || (mx.current = ex, sx.current = !1, Wx(ex), dx(0), Fx("list" === ax ? Math.max(1, px) : 1))
      }), [ex, xx.searching]);
      const Ex = !!Tx && !!Px && Tx.meta.item === Px,
        Rx = Ex ? Tx.meta.owned : null !== (tx = null === (Dx = xx.inventory) || void 0 === Dx || null === (ix = Dx.find((xx => xx.item === Px))) || void 0 === ix ? void 0 : ix.quantity) && void 0 !== tx ? tx : 0,
        Ux = "list" === ax ? Math.max(1, Rx) : 45954,
        qx = null !== (Xx = xx.prices[0]) && void 0 !== Xx ? Xx : null,
        Lx = xx.prices.length ? Math.round(xx.prices.reduce(((xx, Hx) => xx + Hx), 0) / xx.prices.length) : null,
        Vx = null === (Ix = xx.inventory) || void 0 === Ix || null === (jx = Ix.find((xx => xx.item === Px))) || void 0 === jx ? void 0 : jx.sellPrice;
      (0, rx.useEffect)((() => {
        var xx;
        Ex && (Fx((xx => "list" === ax ? Math.min(Math.max(1, xx), Math.max(1, Rx)) : xx)), sx.current || dx(null !== (xx = null !== qx && void 0 !== qx ? qx : Lx) && void 0 !== xx ? xx : Math.max(1, null !== Vx && void 0 !== Vx ? Vx : 1)))
      }), [Ex, Rx, Px, qx, Lx]);
      const wx = xx => {
          sx.current = !0, dx(xx)
        },
        Bx = Hx => {
          var Ox, rx, Kx;
          mx.current = Hx, sx.current = !1, lx(!1), bx(""), Qx((xx => xx + 1)), Wx(Hx), dx(0), Fx("list" === ax && null !== (Ox = null === (rx = xx.inventory) || void 0 === rx || null === (Kx = rx.find((xx => xx.item === Hx))) || void 0 === Kx ? void 0 : Kx.quantity) && void 0 !== Ox ? Ox : 1), (null === Tx || void 0 === Tx ? void 0 : Tx.meta.item) !== Hx && xx.onPickItem(Hx)
        },
        Zx = Yx * ux,
        gx = "list" === ax && null !== Tx && void 0 !== Tx && Tx.meta.fee ? function(xx, Hx) {
          const Ox = Math.max(0, Hx - xx.taxFreeAllowance);
          return Math.ceil(Math.round(Ox * xx.rate * 1e6) / 1e6)
        }(Tx.meta.fee, Zx) : 0,
        Cx = !!Tx && fx.isPending(Tx.key),
        kx = Ex && !xx.searching && Yx >= 1 && ux >= 1 && ("order" === ax || Rx >= Yx) && !Cx,
        yx = !!Px && !Ex && !xx.searching && Yx >= 1 && ux >= 1,
        vx = () => {
          kx ? fx.act(Tx.key, `${Yx}|${ux}`) : yx && (xx.onPickItem(Px), lx(!0))
        };
      (0, rx.useEffect)((() => {
        nx && Ex && !xx.searching && (lx(!1), vx())
      }), [nx, Ex, xx.searching]);
      const xH = !!Px && !Ex && (xx.searching || nx),
        HH = Px ? Uc(xx.names, Px) : "",
        OH = (0, rx.useMemo)((() => Rc(xx.catalogue, Gx).slice(0, 8)), [xx.catalogue, Gx]),
        rH = ("list" === ax ? cJ.filter((xx => xx < Rx)) : JJ).map((xx => ({
          value: xx,
          label: String(xx)
        })));
      "list" === ax && Rx > 0 && rH.push({
        value: Rx,
        label: Ax("smpShop:all", {
          count: Rx
        })
      });
      const KH = [];
      return null !== qx && (qx > 1 && KH.push({
        value: qx - 1,
        label: Ax("smpShop:undercut", {
          price: Nc(qx - 1)
        })
      }), KH.push({
        value: qx,
        label: Ax("smpShop:lowest", {
          price: Nc(qx)
        })
      })), null !== Lx && Lx !== qx && KH.push({
        value: Lx,
        label: Ax("smpShop:average", {
          price: Nc(Lx)
        })
      }), (0, ox.jsxs)("div", {
        className: "SmpTradeForm",
        children: [(0, ox.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, ox.jsx)("b", {
            children: Ax("list" === ax ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, ox.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": Ax("smpShop:close"),
            onClick: xx.onClose,
            children: (0, ox.jsx)(Jx.e, {
              name: "xmark"
            })
          })]
        }), "list" === ax && (0, ox.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (Nx = xx.inventory) && void 0 !== Nx && Nx.length ? xx.inventory.map((xx => {
            let {
              item: Hx,
              quantity: Ox
            } = xx;
            return (0, ox.jsx)("button", {
              type: "button",
              title: Hx,
              className: hx()("SmpPickerSlot", {
                SmpPickerSlotOn: Hx === Px
              }),
              onClick: () => {
                Bx(Hx)
              },
              children: (0, ox.jsx)(fc, {
                item: Hx,
                amount: Ox
              })
            }, Hx)
          })) : (0, ox.jsx)("span", {
            className: "SmpMuted",
            children: Ax("smpShop:nothingToList")
          })
        }), ("list" === ax || !Px) && (0, ox.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, ox.jsx)(zx.b, {
            className: "SmpSearchInput",
            placeholderText: Ax("list" === ax ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: Gx,
            onValueChange: bx,
            blurOnEnter: !0,
            onEnter: () => {
              OH[0] && Bx(OH[0].name)
            }
          }, Mx), OH.length > 0 && (0, ox.jsx)("div", {
            className: "SmpPicker",
            children: OH.map((xx => {
              let {
                name: Hx
              } = xx;
              return (0, ox.jsx)("button", {
                type: "button",
                title: Hx,
                className: hx()("SmpPickerSlot", {
                  SmpPickerSlotOn: Hx === Px
                }),
                onClick: () => {
                  Bx(Hx)
                },
                children: (0, ox.jsx)(fc, {
                  item: Hx
                })
              }, Hx)
            }))
          })]
        }), Px && (0, ox.jsxs)(ox.Fragment, {
          children: [(0, ox.jsxs)("div", {
            className: "SmpPickedName",
            children: [HH, xH && (0, ox.jsx)(Yc, {})]
          }), (0, ox.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, ox.jsxs)("div", {
              className: "SmpField",
              children: [(0, ox.jsxs)("span", {
                children: [Ax("smpShop:quantity"), "list" === ax && Ex && (0, ox.jsx)("small", {
                  children: Ax("smpShop:youHave", {
                    count: Rx
                  })
                })]
              }), (0, ox.jsx)(Fc, {
                value: Yx,
                onChange: Fx,
                max: Ux,
                label: Ax("smpShop:quantity")
              }), (0, ox.jsx)(Wc, {
                options: rH,
                value: Yx,
                onChange: Fx,
                ariaLabel: Ax("smpShop:quantity")
              })]
            }), (0, ox.jsxs)("div", {
              className: "SmpField",
              children: [(0, ox.jsx)("span", {
                children: Ax("smpShop:pricePerItem")
              }), (0, ox.jsx)(Fc, {
                value: Math.max(1, ux),
                onChange: wx,
                max: 9999999,
                step: uc,
                label: Ax("smpShop:pricePerItem")
              }), (0, ox.jsx)(Wc, {
                options: KH,
                value: ux,
                onChange: wx,
                ariaLabel: Ax("smpShop:pricePerItem")
              })]
            })]
          }), "list" === ax && (0, ox.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, ox.jsxs)("span", {
              children: [Ax("smpShop:youGet"), " ", (0, ox.jsx)(Tc, {
                amount: Math.max(0, Zx - gx),
                exact: !0
              })]
            }), (0, ox.jsx)("small", {
              children: gx > 0 ? Ax("smpShop:listingFee", {
                fee: gx.toLocaleString("en-US")
              }) : Ax("smpShop:listingRules")
            })]
          }), (0, ox.jsx)(Sx.r, {
            className: "SmpSubmit",
            disabled: !kx && !yx && !Cx,
            loading: Cx || xH || Ex && xx.searching,
            onClick: vx,
            children: "list" === ax ? Ax("smpShop:listButton", {
              count: Yx,
              item: HH
            }) : (0, ox.jsxs)(ox.Fragment, {
              children: [Ax("smpShop:orderButton", {
                count: Yx,
                item: HH
              }), " ", ux >= 1 && (0, ox.jsx)(Tc, {
                amount: Zx
              })]
            })
          })]
        })]
      })
    }

    function SJ() {
      var xx;
      const {
        t: Hx
      } = (0, cx.D)(), Ox = wc(), Kx = null === (xx = Ox.shopInfo[Ox.categoryKey]) || void 0 === xx ? void 0 : xx.items, hx = sc(Kx, "search"), Jx = sc(Kx, "creator"), tx = mc(Kx, "enchantedCreator"), Dx = mc(Kx, "listing"), ix = sc(Kx, "empty"), Xx = Cc(hx, Dx.length > 0 || null !== ix), {
        searched: Ix,
        shown: jx,
        loading: Nx
      } = Xx, [Ax, fx] = (0, rx.useState)(!1), [Tx, ax] = function() {
        const [xx, Hx] = (0, OJ.e)("smpMarketView", "list");
        return ["grid" === xx ? "grid" : "list", Hx]
      }(), Px = "grid" === Tx, zx = (0, rx.useMemo)((() => Dx.filter((xx => {
        let {
          meta: Hx
        } = xx;
        return null !== Hx.seller && Hx.item === Ix
      })).map((xx => {
        let {
          meta: Hx
        } = xx;
        return Hx.pricePerItem
      })).sort(((xx, Hx) => xx - Hx))), [Dx, Ix]), Wx = (0, rx.useMemo)((() => {
        const xx = new Set(Xx.catalogue.map((xx => {
          let {
            name: Hx
          } = xx;
          return Hx
        })));
        return function(xx) {
          for (const Hx in xx)
            if ("sell" === xx[Hx].smp) return mc(xx[Hx].items, "sell").filter((xx => {
              let {
                item: Hx
              } = xx;
              return !Hx.enchant
            })).map((xx => {
              let {
                meta: Hx
              } = xx;
              return {
                item: Hx.item,
                quantity: Hx.quantity,
                sellPrice: Hx.pricePerItem
              }
            }));
          return []
        }(Ox.shopInfo).filter((Hx => {
          let {
            item: Ox
          } = Hx;
          return xx.has(Ox)
        }))
      }), [Ox.shopInfo, Xx.catalogue]);
      return (0, ox.jsx)(xJ, {
        browser: Xx,
        className: "SmpMarketTab",
        recentLabel: Hx("smpShop:recentlyListed"),
        action: (0, ox.jsx)(Sx.r, {
          className: "SmpSellButton",
          onClick: () => {
            fx((xx => !xx))
          },
          children: Hx("smpShop:sell")
        }),
        above: Ax && (0, ox.jsxs)(ox.Fragment, {
          children: [(0, ox.jsx)(tJ, {
            mode: "list",
            creator: Jx,
            inventory: Wx,
            catalogue: Xx.catalogue,
            names: Xx.names,
            searching: Nx,
            prices: zx,
            onPickItem: Xx.searchFor,
            onClose: () => {
              fx(!1)
            }
          }), tx.length > 0 && (0, ox.jsx)(DJ, {
            entries: tx
          })]
        }),
        listControls: (0, ox.jsx)(KJ, {
          view: Tx,
          onChange: ax
        }),
        summary: jx && (Dx.length > 0 ? Hx(1 === Dx.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: Dx.length,
          price: Nc(HJ(Dx, "min"))
        }) : Hx("smpShop:noOneSelling", {
          item: Uc(Xx.names, jx)
        })),
        list: Nx ? (0, ox.jsx)(ac, {
          grid: Px
        }) : Dx.length > 0 ? (0, ox.jsx)(hJ, {
          entries: Dx,
          view: Tx
        }) : ix ? (0, ox.jsx)(zc, {
          entry: ix
        }) : (0, ox.jsx)(ac, {
          count: 3,
          grid: Px
        })
      })
    }

    function DJ(xx) {
      let {
        entries: Hx
      } = xx;
      const {
        t: Ox
      } = (0, cx.D)(), Kx = wc(), [hx, Jx] = (0, rx.useState)({});
      return (0, ox.jsx)("div", {
        className: "SmpList",
        children: Hx.map((xx => {
          var Hx, rx, cx;
          let {
            key: tx,
            item: Dx,
            meta: ix
          } = xx;
          const Xx = null !== (Hx = hx[tx]) && void 0 !== Hx ? Hx : 1;
          return (0, ox.jsxs)("div", {
            className: "SmpRow",
            children: [(0, ox.jsx)(fc, {
              item: ix.item,
              amount: ix.quantity,
              tier: null !== (rx = null === (cx = Dx.enchant) || void 0 === cx ? void 0 : cx.tier) && void 0 !== rx ? rx : null
            }), (0, ox.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, ox.jsx)("b", {
                children: (0, ox.jsx)(Jc.e, {
                  text: Dx.customTitle
                })
              }), (0, ox.jsx)("small", {
                children: Ox("smpShop:enchantedListing")
              })]
            }), (0, ox.jsx)(Fc, {
              value: Xx,
              onChange: xx => {
                Jx({
                  ...hx,
                  [tx]: xx
                })
              },
              max: 9999999,
              step: uc,
              label: Ox("smpShop:pricePerItem")
            }), (0, ox.jsxs)(Sx.r, {
              loading: Kx.isPending(tx),
              onClick: () => {
                Kx.act(tx, String(Xx))
              },
              children: [Ox("smpShop:list"), " ", (0, ox.jsx)(Tc, {
                amount: Xx
              })]
            })]
          }, tx)
        }))
      })
    }
    const oJ = (0, rx.memo)((function(xx) {
      let {
        itemKey: Hx,
        item: Ox,
        quantity: rx,
        pricePerItem: Kx,
        tier: cx,
        selected: Jx,
        onSelect: tx
      } = xx;
      return (0, ox.jsxs)("button", {
        type: "button",
        className: hx()("SmpInventorySlot", {
          SmpInventorySlotOn: Jx
        }),
        title: Ox,
        onClick: () => {
          tx(Hx)
        },
        children: [(0, ox.jsx)(fc, {
          item: Ox,
          amount: rx,
          tier: cx
        }), (0, ox.jsx)(Tc, {
          amount: Kx
        })]
      })
    }));

    function iJ() {
      var xx;
      const {
        t: Hx
      } = (0, cx.D)(), Ox = wc(), Kx = null === (xx = Ox.shopInfo[Ox.categoryKey]) || void 0 === xx ? void 0 : xx.items, Jx = mc(Kx, "sell"), tx = sc(Kx, "empty"), [Sx, Dx] = (0, rx.useState)(null), [ix, Xx] = (0, rx.useState)({}), Ix = Jx.find((xx => {
        let {
          key: Hx
        } = xx;
        return Hx === Sx
      }));
      return 0 === Jx.length ? (0, ox.jsx)("div", {
        className: "SmpScreen",
        children: (0, ox.jsx)(Pc, {
          title: tx ? (0, ox.jsx)(Jc.e, {
            text: tx.item.customTitle
          }) : Hx("smpShop:nothingToSell"),
          children: tx && (0, ox.jsx)(Jc.e, {
            text: tx.item.description
          })
        })
      }) : (0, ox.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, ox.jsx)("div", {
          className: "SmpInventoryGrid",
          children: Jx.map((xx => {
            var Hx, Ox;
            let {
              key: rx,
              item: Kx,
              meta: hx
            } = xx;
            return (0, ox.jsx)(oJ, {
              itemKey: rx,
              item: hx.item,
              quantity: hx.quantity,
              pricePerItem: hx.pricePerItem,
              tier: null !== (Hx = null === (Ox = Kx.enchant) || void 0 === Ox ? void 0 : Ox.tier) && void 0 !== Hx ? Hx : null,
              selected: rx === Sx,
              onSelect: Dx
            }, rx)
          }))
        }), (0, ox.jsx)("div", {
          className: hx()("SmpSellBar", {
            SmpSellBarIdle: !Ix
          }),
          children: Ix ? (0, ox.jsx)(XJ, {
            entry: Ix,
            choice: qc(Ix.item, ix[Ix.key]),
            onChoose: xx => {
              Xx({
                ...ix,
                [Ix.key]: xx
              })
            }
          }) : (0, ox.jsx)("span", {
            className: "SmpMuted",
            children: Hx("smpShop:tapToSell")
          })
        })]
      })
    }

    function XJ(xx) {
      var Hx, Ox, rx, Kx;
      let {
        entry: hx,
        choice: Jx,
        onChoose: tx
      } = xx;
      const {
        t: Dx
      } = (0, cx.D)(), ix = wc(), {
        key: Xx,
        item: Ix,
        meta: jx
      } = hx, Nx = pc("dropdown" === (null === (Hx = Ix.userInput) || void 0 === Hx ? void 0 : Hx.type) ? Ix.userInput.dropdownOptions : []), Ax = null === Jx ? 0 : -(0, rc.b)(Ix, Jx);
      return (0, ox.jsxs)(ox.Fragment, {
        children: [(0, ox.jsx)(fc, {
          item: jx.item,
          amount: jx.quantity,
          tier: null !== (Ox = null === (rx = Ix.enchant) || void 0 === rx ? void 0 : rx.tier) && void 0 !== Ox ? Ox : null
        }), (0, ox.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, ox.jsx)("b", {
            children: (0, ox.jsx)(Jc.e, {
              text: null !== (Kx = Ix.customTitle) && void 0 !== Kx ? Kx : jx.item
            })
          }), (0, ox.jsx)("small", {
            children: Dx("smpShop:sellEach", {
              count: jx.quantity
            })
          })]
        }), (0, ox.jsx)(Wc, {
          options: Nx.map((xx => {
            let {
              label: Hx,
              quantity: Ox,
              isAll: rx
            } = xx;
            return {
              value: Hx,
              label: rx ? Dx("smpShop:all", {
                count: Ox
              }) : String(Ox)
            }
          })),
          value: Jx,
          onChange: tx,
          ariaLabel: Dx("smpShop:quantity")
        }), (0, ox.jsxs)(Sx.r, {
          loading: ix.isPending(Xx),
          disabled: null === Jx,
          onClick: () => {
            ix.act(Xx, Jx)
          },
          children: [Dx("smpShop:sellButton"), " ", (0, ox.jsx)(Tc, {
            amount: Ax
          })]
        })]
      })
    }
    var IJ = Ox(3383),
      jJ = Ox(35992),
      NJ = Ox(3349);

    function AJ(xx) {
      let {
        count: Hx
      } = xx;
      const {
        t: Ox
      } = (0, cx.D)(), rx = (0, jx.b)().userContext.getPlayerRanks().includes(Ex.d.rank), Kx = (0, jJ.d)(), hx = rx ? IJ.n : IJ.h;
      return (0, ox.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [Hx > hx ? Ox("smpShop:listingsKept", {
          count: Hx
        }) : Ox("smpShop:activeListingsOfLimit", {
          count: Hx,
          limit: hx
        }), !rx && Kx && (0, ox.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, NJ.p)("smpListings", "hyperLimit")
          },
          children: [(0, ox.jsx)(Rx.b, {}), " ", Ox("smpShop:hyperRankUpTo", {
            count: IJ.n
          })]
        })]
      })
    }

    function fJ() {
      var xx;
      const {
        t: Hx
      } = (0, cx.D)(), Ox = wc(), rx = null === (xx = Ox.shopInfo[Ox.categoryKey]) || void 0 === xx ? void 0 : xx.items, Kx = mc(rx, "collect"), hx = mc(rx, "myListing"), Jx = (xx, Hx) => Ox.isPending(xx) || !1 === Hx.canBuy;
      return (0, ox.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, ox.jsx)("h3", {
          className: "SmpSectionTitle",
          children: Hx("smpShop:readyToCollect")
        }), Kx.length > 0 ? (0, ox.jsx)("div", {
          className: "SmpList",
          children: Kx.map((xx => {
            var rx, Kx;
            let {
              key: hx,
              item: cx,
              meta: tx
            } = xx;
            return (0, ox.jsxs)("div", {
              className: "SmpRow",
              children: [(0, ox.jsx)(fc, {
                item: "sold" === tx.type ? "Gold Coin" : tx.item,
                amount: "sold" === tx.type ? 0 : tx.quantity,
                tier: null !== (rx = null === (Kx = cx.enchant) || void 0 === Kx ? void 0 : Kx.tier) && void 0 !== rx ? rx : null
              }), (0, ox.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, ox.jsx)("b", {
                  children: (0, ox.jsx)(Jc.e, {
                    text: cx.customTitle
                  })
                }), (0, ox.jsx)("small", {
                  children: (0, ox.jsx)(Jc.e, {
                    text: cx.description
                  })
                })]
              }), (0, ox.jsx)(Sx.l, {
                loading: Jx(hx, cx),
                onClick: () => {
                  Ox.act(hx)
                },
                children: Hx("smpShop:collect")
              })]
            }, hx)
          }))
        }) : (0, ox.jsx)(Pc, {
          title: Hx("smpShop:nothingToCollect"),
          children: Hx("smpShop:nothingToCollectHint")
        }), (0, ox.jsx)(AJ, {
          count: hx.length
        }), hx.length > 0 ? (0, ox.jsx)("div", {
          className: "SmpList",
          children: hx.map((xx => {
            var rx, Kx;
            let {
              key: hx,
              item: cx,
              meta: tx
            } = xx;
            return (0, ox.jsxs)("div", {
              className: "SmpRow",
              children: [(0, ox.jsx)(fc, {
                item: tx.item,
                amount: tx.quantity,
                tier: null !== (rx = null === (Kx = cx.enchant) || void 0 === Kx ? void 0 : Kx.tier) && void 0 !== rx ? rx : null
              }), (0, ox.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, ox.jsx)("b", {
                  children: (0, ox.jsx)(Jc.e, {
                    text: cx.customTitle
                  })
                }), (0, ox.jsx)("small", {
                  children: Hx("smpShop:timeLeft", {
                    time: ec(tx.expiresAt)
                  })
                })]
              }), (0, ox.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, ox.jsx)(Tc, {
                  amount: tx.pricePerItem
                }), (0, ox.jsx)("small", {
                  children: Hx("smpShop:each")
                })]
              }), (0, ox.jsx)(Sx.M, {
                loading: Jx(hx, cx),
                onClick: () => {
                  Ox.act(hx)
                },
                children: Hx("smpShop:cancel")
              })]
            }, hx)
          }))
        }) : (0, ox.jsx)(Pc, {
          title: Hx("smpShop:noActiveListings"),
          children: Hx("smpShop:noActiveListingsHint")
        })]
      })
    }

    function TJ(xx) {
      let {
        done: Hx,
        of: Ox
      } = xx;
      return (0, ox.jsx)("span", {
        className: "SmpProgress",
        children: (0, ox.jsx)("i", {
          style: {
            width: `${Math.min(100,Hx/Math.max(1,Ox)*100)}%`
          }
        })
      })
    }

    function aJ(xx) {
      var Hx, Ox, rx;
      let {
        entry: Kx,
        choice: hx,
        onChoose: Jx
      } = xx;
      const {
        t: tx
      } = (0, cx.D)(), Dx = wc(), {
        key: ix,
        item: Xx,
        meta: Ix
      } = Kx, jx = "dropdown" === (null === (Hx = Xx.userInput) || void 0 === Hx ? void 0 : Hx.type) ? Xx.userInput.dropdownOptions : [], Nx = !0 === Ix.processing, Ax = null !== Ix.creator && (Ix.owned > 0 || Nx), fx = Ax && Ix.owned > 0 ? pc(jx) : [], Tx = null === hx ? 0 : null !== (Ox = null === (rx = fx.find((xx => xx.label === hx))) || void 0 === rx ? void 0 : rx.quantity) && void 0 !== Ox ? Ox : 0;
      return (0, ox.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, ox.jsx)(fc, {
          item: Ix.item
        }), (0, ox.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, ox.jsx)("b", {
            children: (0, ox.jsx)(Jc.e, {
              text: Xx.customTitle
            })
          }), (0, ox.jsxs)("small", {
            children: [(0, ox.jsx)(Tc, {
              amount: Ix.pricePerItem
            }), " ", tx("smpShop:each"), " \xb7", " ", null === Ix.creator ? tx("smpShop:you") : (0, ox.jsx)(Jc.e, {
              text: [{
                entityName: Ix.creator
              }]
            })]
          }), (0, ox.jsx)(TJ, {
            done: Ix.delivered,
            of: Ix.wanted
          })]
        }), Ax ? (0, ox.jsxs)(ox.Fragment, {
          children: [(0, ox.jsx)(Wc, {
            options: fx.map((xx => {
              let {
                label: Hx,
                quantity: Ox,
                isAll: rx
              } = xx;
              return {
                value: Hx,
                label: rx ? tx("smpShop:max", {
                  count: Ox
                }) : String(Ox)
              }
            })),
            value: hx,
            onChange: Jx,
            ariaLabel: tx("smpShop:quantity")
          }), (0, ox.jsxs)(Sx.r, {
            loading: Dx.isPending(ix) || Nx,
            disabled: null === hx,
            onClick: () => {
              Dx.act(ix, hx)
            },
            children: [tx("smpShop:deliver"), " ", (0, ox.jsx)(Tc, {
              amount: Tx * Ix.pricePerItem
            })]
          })]
        }) : (0, ox.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === Ix.creator ? tx("smpShop:yourOrder") : tx("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function PJ() {
      var xx;
      const {
        t: Hx
      } = (0, cx.D)(), Ox = wc(), Kx = null === (xx = Ox.shopInfo[Ox.categoryKey]) || void 0 === xx ? void 0 : xx.items, hx = sc(Kx, "search"), Jx = sc(Kx, "creator"), tx = mc(Kx, "order"), Dx = sc(Kx, "empty"), ix = Cc(hx, tx.length > 0 || null !== Dx), [Xx, Ix] = (0, rx.useState)(!1), [jx, Nx] = (0, rx.useState)({});
      return (0, ox.jsx)(xJ, {
        browser: ix,
        recentLabel: Hx("smpShop:recentOrders"),
        action: (0, ox.jsx)(Sx.r, {
          onClick: () => {
            Ix((xx => !xx))
          },
          children: Hx("smpShop:createOrder")
        }),
        above: Xx && (0, ox.jsx)(tJ, {
          mode: "order",
          creator: Jx,
          catalogue: ix.catalogue,
          names: ix.names,
          searching: ix.loading,
          prices: [],
          onPickItem: ix.searchFor,
          onClose: () => {
            Ix(!1)
          }
        }),
        onBack: () => {
          Ix(!1)
        },
        summary: tx.length > 0 && Hx(1 === tx.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: tx.length,
          price: Nc(HJ(tx, "max"))
        }),
        list: ix.loading ? (0, ox.jsx)(ac, {}) : tx.length > 0 ? (0, ox.jsx)(Bc.d, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: nc,
          observerUpdateDeps: [tx.length],
          children: tx.map((xx => (0, ox.jsx)(aJ, {
            entry: xx,
            choice: qc(xx.item, jx[xx.key]),
            onChoose: Hx => {
              Nx({
                ...jx,
                [xx.key]: Hx
              })
            }
          }, xx.key)))
        }) : Dx ? (0, ox.jsx)(zc, {
          entry: Dx
        }) : (0, ox.jsx)(ac, {
          count: 3
        })
      })
    }

    function zJ() {
      var xx;
      const {
        t: Hx
      } = (0, cx.D)(), Ox = wc(), rx = mc(null === (xx = Ox.shopInfo[Ox.categoryKey]) || void 0 === xx ? void 0 : xx.items, "myOrder");
      return 0 === rx.length ? (0, ox.jsx)("div", {
        className: "SmpScreen",
        children: (0, ox.jsx)(Pc, {
          title: Hx("smpShop:noOrders"),
          children: Hx("smpShop:noOrdersHint")
        })
      }) : (0, ox.jsx)("div", {
        className: "SmpScreen",
        children: (0, ox.jsx)("div", {
          className: "SmpList",
          children: rx.map((xx => {
            let {
              key: rx,
              item: Kx,
              meta: hx
            } = xx;
            const cx = Ox.isPending(rx) || !1 === Kx.canBuy;
            return (0, ox.jsxs)("div", {
              className: "SmpRow",
              children: [(0, ox.jsx)(fc, {
                item: hx.item,
                amount: hx.collectable
              }), (0, ox.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, ox.jsx)("b", {
                  children: (0, ox.jsx)(Jc.e, {
                    text: Kx.customTitle
                  })
                }), (0, ox.jsxs)("small", {
                  children: [(0, ox.jsx)(Tc, {
                    amount: hx.pricePerItem
                  }), " ", Hx("smpShop:each"), hx.collectable > 0 && ` \xb7 ${Hx("smpShop:readyCount",{count:hx.collectable})}`]
                }), (0, ox.jsx)(TJ, {
                  done: hx.delivered,
                  of: hx.wanted
                })]
              }), hx.collectable > 0 ? (0, ox.jsx)(Sx.l, {
                loading: cx,
                onClick: () => {
                  Ox.act(rx)
                },
                children: Hx("smpShop:collectCount", {
                  count: hx.collectable
                })
              }) : (0, ox.jsx)(Sx.M, {
                loading: cx,
                onClick: () => {
                  Ox.act(rx)
                },
                children: Hx("smpShop:cancel")
              })]
            }, rx)
          }))
        })
      })
    }
    const WJ = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      YJ = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function FJ(xx, Hx) {
      let Ox = !1;
      const rx = {};
      for (const Kx in xx) Hx(Kx, xx[Kx]) ? rx[Kx] = xx[Kx] : Ox = !0;
      return Ox ? rx : xx
    }

    function uJ(xx) {
      var Hx, Ox, Kx, tx;
      const {
        show: Sx,
        shopInfo: Dx,
        selectedCategoryKey: ix
      } = xx, {
        t: Xx
      } = (0, cx.D)(), Ix = null !== ix && void 0 !== ix ? ix : "", jx = Qc(Dx, Ix), Nx = null === (Hx = Dx[Ix]) || void 0 === Hx ? void 0 : Hx.items, Ax = null !== jx, [fx, Tx] = (0, rx.useState)({}), [ax, Px] = (0, rx.useState)([]), [zx, Wx] = (0, rx.useState)(!1), [Yx, Fx] = (0, rx.useState)(null), [, ux] = (0, rx.useState)(0), dx = (0, rx.useRef)(0), Gx = (0, rx.useRef)({}), bx = (0, rx.useRef)({
        items: Nx,
        pending: fx,
        shopInfo: Dx,
        active: Ax,
        show: Sx,
        canAfford: xx.canAfford,
        buy: xx.buy
      });
      bx.current = {
        items: Nx,
        pending: fx,
        shopInfo: Dx,
        active: Ax,
        show: Sx,
        canAfford: xx.canAfford,
        buy: xx.buy
      };
      const Mx = (0, rx.useCallback)((xx => {
        dx.current++;
        const Hx = dx.current;
        Px((Ox => [{
          id: Hx,
          text: xx
        }, ...Ox].slice(0, 8))), Fx(Hx)
      }), []);
      (0, rx.useEffect)((() => {
        if (null === Yx) return;
        const xx = setTimeout((() => {
          Fx(null)
        }), 3e3);
        return () => {
          clearTimeout(xx)
        }
      }), [Yx]), (0, rx.useEffect)((() => {
        const Hx = xx.message;
        if (!Hx) return;
        const {
          shopInfo: Ox,
          active: rx,
          items: Kx
        } = bx.current, hx = null !== Hx.categoryKey ? null !== Qc(Ox, Hx.categoryKey) : rx;
        (hx || rx) && Mx(Hx.text), hx && Tx((xx => FJ(xx, (xx => {
          var Hx, Ox;
          return !WJ.has(null === Kx || void 0 === Kx || null === (Hx = Kx[xx]) || void 0 === Hx || null === (Ox = Hx.smp) || void 0 === Ox ? void 0 : Ox.kind)
        }))))
      }), [xx.message, Mx]), (0, rx.useEffect)((() => {
        Tx((xx => FJ(xx, ((xx, Hx) => Lc(null === Nx || void 0 === Nx ? void 0 : Nx[xx]) === Hx.snapshot))))
      }), [Dx, Nx]);
      const Qx = Object.keys(fx).length > 0;
      (0, rx.useEffect)((() => {
        if (!Qx) return;
        const xx = setInterval((() => {
          const {
            pending: xx,
            items: Hx,
            show: Ox
          } = bx.current;
          if (!Ox) return;
          ux((xx => xx + 1));
          const rx = Date.now(),
            Kx = Object.keys(xx).filter((Ox => rx - xx[Ox].at >= 12e3 && Lc(null === Hx || void 0 === Hx ? void 0 : Hx[Ox]) === xx[Ox].snapshot));
          if (0 === Kx.length) return;
          const hx = Kx.some((Ox => {
            var rx, Kx;
            return "search" !== (null === Hx || void 0 === Hx || null === (rx = Hx[Ox]) || void 0 === rx || null === (Kx = rx.smp) || void 0 === Kx ? void 0 : Kx.kind) || xx[Ox].resend
          }));
          for (const cx of Kx) Gx.current[cx] = rx;
          Tx((xx => FJ(xx, (xx => !Kx.includes(xx))))), hx && Mx(Xx("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(xx)
        }
      }), [Qx]), (0, rx.useEffect)((() => {
        Tx({})
      }), [Ix]), (0, rx.useEffect)((() => {
        Sx || Wx(!1)
      }), [Sx]);
      const mx = (0, rx.useCallback)((function(xx, Hx) {
          let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: rx,
            pending: Kx,
            canAfford: hx,
            buy: cx
          } = bx.current, Jx = null === rx || void 0 === rx ? void 0 : rx[xx];
          if (!Jx || xx in Kx || !1 === Jx.canBuy) return !1;
          if (!hx(Jx, (0, rc.b)(Jx, Hx))) return !1;
          cx(xx, Jx, Hx);
          const tx = {
            snapshot: Lc(Jx),
            at: Date.now(),
            resend: Ox
          };
          return bx.current.pending = {
            ...bx.current.pending,
            [xx]: tx
          }, Tx((Hx => ({
            ...Hx,
            [xx]: tx
          }))), !0
        }), []),
        sx = (0, rx.useMemo)((() => ({
          shopInfo: Dx,
          categoryKey: Ix,
          canAfford: xx.canAfford,
          isPending: xx => xx in fx,
          gaveUpAt: xx => {
            var Hx;
            return null !== (Hx = Gx.current[xx]) && void 0 !== Hx ? Hx : 0
          },
          act: mx,
          notify: Mx
        })), [Dx, Ix, xx.canAfford, fx, mx, Mx]),
        nx = Math.min(...Object.values(fx).map((xx => xx.at))),
        lx = Qx && Date.now() - nx > 1500,
        ex = ax.length > 1,
        px = null !== (Ox = null === (Kx = Dx[Ix]) || void 0 === Kx ? void 0 : Kx.customTitle) && void 0 !== Ox ? Ox : Ix,
        Ex = null === (tx = Dx[Ix]) || void 0 === tx ? void 0 : tx.description;
      let Rx = null;
      return "market" === jx ? Rx = (0, ox.jsx)(SJ, {}) : "sell" === jx ? Rx = (0, ox.jsx)(iJ, {}) : "collect" === jx ? Rx = (0, ox.jsx)(fJ, {}) : "orders" === jx ? Rx = (0, ox.jsx)(PJ, {}) : "myOrders" === jx && (Rx = (0, ox.jsx)(zJ, {})), (0, ox.jsx)(Vc.Provider, {
        value: sx,
        children: (0, ox.jsx)("div", {
          className: "SmpShopHost",
          hidden: !Ax,
          children: (0, ox.jsxs)("div", {
            className: "SmpShop",
            children: [(0, ox.jsx)("header", {
              className: "SmpHeader",
              children: (0, ox.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, ox.jsxs)("h2", {
                  children: [jx && (0, ox.jsx)(Jx.e, {
                    name: YJ[jx]
                  }), Xx(px)]
                }), Ex && (0, ox.jsx)("p", {
                  children: (0, ox.jsx)(Jc.e, {
                    text: Ex
                  })
                })]
              })
            }), (0, ox.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: Sx && Rx
            }), (0, ox.jsxs)("button", {
              type: "button",
              className: hx()("SmpStatus", {
                SmpStatusWaiting: Qx,
                SmpStatusFresh: !Qx && null !== Yx,
                SmpStatusHasHistory: ex
              }),
              "aria-live": "polite",
              "aria-expanded": ex ? zx : void 0,
              onClick: () => {
                ex && Wx((xx => !xx))
              },
              children: [Qx ? (0, ox.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, ox.jsx)(Yc, {}), Xx(lx ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : ax[0] ? (0, ox.jsx)("span", {
                className: "SmpStatusText",
                children: (0, ox.jsx)(Jc.e, {
                  text: ax[0].text
                })
              }, ax[0].id) : (0, ox.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: Xx("smpShop:ready")
              }), ex && (0, ox.jsx)("small", {
                children: Xx("smpShop:recentMessages", {
                  count: ax.length
                })
              })]
            }), zx && ex && (0, ox.jsx)("div", {
              className: "SmpStatusHistory",
              children: ax.map((xx => (0, ox.jsx)("div", {
                children: (0, ox.jsx)(Jc.e, {
                  text: xx.text
                })
              }, xx.id)))
            })]
          })
        })
      })
    }
    var dJ = Ox(2336),
      GJ = Ox(36e3);
    const bJ = "\x1floadout";

    function MJ(xx) {
      const Hx = [];
      for (const Ox in xx) {
        const rx = xx[Ox].loadout;
        rx && Hx.push({
          categoryKey: Ox,
          config: rx
        })
      }
      return Hx.sort(((xx, Hx) => QJ(xx.config) - QJ(Hx.config)))
    }

    function QJ(xx) {
      return "gun" === xx.slot ? 0 : xx.tier
    }

    function mJ(xx) {
      const Hx = [];
      for (const Ox of Ic(xx)) xx[Ox].loadout ? Hx.includes(bJ) || Hx.push(bJ) : Hx.push(Ox);
      return Hx
    }

    function sJ(xx, Hx) {
      const Ox = [];
      for (const rx in xx) {
        const Kx = xx[rx].loadout;
        (null === Kx || void 0 === Kx ? void 0 : Kx.kind) === Hx && Ox.push({
          key: rx,
          item: xx[rx],
          meta: Kx
        })
      }
      return Ox.sort(((xx, Hx) => {
        const Ox = lJ(xx.meta) - lJ(Hx.meta);
        return 0 !== Ox ? Ox : xx.meta.free !== Hx.meta.free ? xx.meta.free ? -1 : 1 : xx.key.localeCompare(Hx.key)
      }))
    }
    const nJ = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function lJ(xx) {
      return "gun" === xx.kind ? nJ.indexOf(xx.gunClass) : 0
    }
    const eJ = ["damage", "fireRate", "accuracy"];

    function pJ(xx, Hx) {
      var Ox, rx, Kx;
      const hx = GJ.c[xx];
      if (!hx) return null;
      const cx = {
        ...hx,
        ...Hx
      };
      return {
        damage: cx.damage * (null !== (Ox = cx.shotPelletCount) && void 0 !== Ox ? Ox : 1),
        fireRate: EJ(cx.fireRate, null !== (rx = cx.burstCount) && void 0 !== rx ? rx : 1, null !== (Kx = cx.burstDelay) && void 0 !== Kx ? Kx : 0),
        accuracy: -(cx.altInaccuracyStanding + cx.altInaccuracyFromShot),
        clipSize: cx.clipSize
      }
    }

    function EJ(xx, Hx, Ox) {
      return 6e4 * Hx / (6e4 / xx + (Hx - 1) * Ox)
    }

    function RJ(xx, Hx, Ox, rx) {
      if ("accuracy" !== xx) return Ox <= 0 ? 1 : Hx / Ox;
      const Kx = Math.sqrt(-rx) - Math.sqrt(-Ox);
      return Kx <= 0 ? 1 : 1 - (Math.sqrt(-Hx) - Math.sqrt(-Ox)) / Kx * .94
    }

    function UJ(xx) {
      let {
        iconName: Hx
      } = xx;
      return Tx.gameBridge.lookup("isItemName", Hx) ? (0, ox.jsx)(cc.b, {
        itemName: Hx,
        amount: 1
      }) : (0, ox.jsx)(Jx.e, {
        name: Hx,
        className: "2x"
      })
    }
    const qJ = {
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

    function LJ(xx) {
      let {
        entry: Hx,
        stats: Ox,
        bars: rx,
        compared: Kx,
        buy: tx,
        canAfford: Sx,
        currency: Dx
      } = xx;
      const {
        t: ix
      } = (0, cx.D)(), {
        meta: Xx
      } = Hx;
      return (0, ox.jsxs)("div", {
        className: hx()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: Xx.equipped,
          LoadoutCardLocked: !Xx.unlocked
        }),
        children: [!Xx.unlocked && (0, ox.jsx)(Jx.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, ox.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, ox.jsx)(cc.b, {
            itemName: Xx.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, ox.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, ox.jsx)("b", {
            children: Hx.key
          }), (0, ox.jsxs)("small", {
            children: [ix(qJ[Xx.gunClass]), Ox && (0, ox.jsxs)(ox.Fragment, {
              children: [" \xb7 ", ix("loadoutShop:rounds", {
                count: Ox.clipSize
              })]
            })]
          })]
        }), Ox && rx && (0, ox.jsx)("div", {
          className: "LoadoutStats",
          children: eJ.map((xx => {
            const Hx = Kx ? function(xx, Hx) {
              const Ox = Math.max(Math.abs(xx), Math.abs(Hx), 1);
              return Math.abs(xx - Hx) / Ox < .05 ? null : xx > Hx ? "better" : "worse"
            }(Ox[xx], Kx[xx]) : null;
            return (0, ox.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, ox.jsx)("span", {
                children: ix(`loadoutShop:${xx}`)
              }), (0, ox.jsx)("div", {
                className: "LoadoutBar",
                children: (0, ox.jsx)("i", {
                  className: hx()({
                    LoadoutBarBetter: "better" === Hx,
                    LoadoutBarWorse: "worse" === Hx
                  }),
                  style: {
                    width: 100 * rx[xx] + "%"
                  }
                })
              })]
            }, xx)
          }))
        }), (0, ox.jsx)(wJ, {
          entry: Hx,
          buy: tx,
          canAfford: Sx,
          currency: Dx
        })]
      })
    }

    function VJ(xx) {
      let {
        entry: Hx,
        buy: Ox,
        canAfford: rx,
        currency: Kx
      } = xx;
      const {
        meta: cx
      } = Hx;
      return (0, ox.jsxs)("div", {
        className: hx()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: cx.equipped,
          LoadoutCardLocked: !cx.unlocked
        }),
        children: [!cx.unlocked && (0, ox.jsx)(Jx.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, ox.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, ox.jsx)(Jx.e, {
            name: cx.icon
          })
        }), (0, ox.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, ox.jsx)("b", {
            children: Hx.key
          }), (0, ox.jsx)("small", {
            children: cx.description
          })]
        }), (0, ox.jsx)(wJ, {
          entry: Hx,
          buy: Ox,
          canAfford: rx,
          currency: Kx
        })]
      })
    }

    function wJ(xx) {
      let {
        entry: Hx,
        buy: Ox,
        canAfford: rx,
        currency: Kx
      } = xx;
      const {
        t: tx
      } = (0, cx.D)(), {
        meta: Dx,
        item: ix
      } = Hx, Xx = () => {
        Ox(Hx.key, ix)
      };
      return (0, ox.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [Dx.equipped && (0, ox.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, ox.jsx)(Jx.e, {
            name: "check"
          }), tx("loadoutShop:equipped")]
        }), Dx.unlocked && !Dx.equipped && (0, ox.jsxs)(ox.Fragment, {
          children: [(0, ox.jsx)("span", {
            className: "LoadoutCardState",
            children: Dx.free ? tx("loadoutShop:free") : tx("loadoutShop:owned")
          }), (0, ox.jsx)(Sx.g, {
            className: "LoadoutCardButton",
            disabled: !rx,
            onClick: Xx,
            children: tx("loadoutShop:equip")
          })]
        }), !Dx.unlocked && (0, ox.jsxs)(ox.Fragment, {
          children: [(0, ox.jsxs)("span", {
            className: hx()("LoadoutPrice", {
              LoadoutPriceShort: !rx
            }),
            children: [Kx && (0, ox.jsx)("span", {
              className: "LoadoutPriceIcon",
              style: {
                color: Kx.iconColour
              },
              children: (0, ox.jsx)(UJ, {
                iconName: Kx.icon
              })
            }), ix.cost]
          }), (0, ox.jsx)(Sx.l, {
            className: "LoadoutCardButton",
            disabled: !rx,
            onClick: Xx,
            children: tx("loadoutShop:unlock")
          })]
        })]
      })
    }

    function BJ(xx) {
      let {
        shopInfo: Hx,
        selectedCategoryKey: Ox,
        selectCategory: Kx,
        buy: hx,
        canAfford: Jx,
        currencyAmounts: tx
      } = xx;
      const {
        t: Sx
      } = (0, cx.D)(), Dx = MJ(Hx), {
        loadout: ix,
        items: Xx
      } = Hx[Ox], Ix = xx => Jx(xx, (0, rc.b)(xx, null)), jx = {
        buy: (xx, Hx) => {
          Ix(Hx) && hx(xx, Hx)
        },
        affordable: Ix,
        currencyAmounts: tx
      };
      return (0, ox.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, ox.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, ox.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, ox.jsx)("h2", {
              children: Sx("loadoutShop:title")
            }), (0, ox.jsx)("p", {
              children: Sx("loadoutShop:subtitle")
            })]
          }), (0, ox.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: Dx.map((xx => {
              var hx, cx;
              const {
                config: Jx
              } = xx;
              return (0, ox.jsxs)(rx.Fragment, {
                children: ["perk" === Jx.slot && (0, ox.jsx)(gJ, {
                  points: Jx.points,
                  reached: (null !== (hx = null === tx || void 0 === tx || null === (cx = tx[Jx.pointsCurrency]) || void 0 === cx ? void 0 : cx.amount) && void 0 !== hx ? hx : 0) >= Jx.points
                }), (0, ox.jsx)(CJ, {
                  slot: xx,
                  items: Hx[xx.categoryKey].items,
                  selected: xx.categoryKey === Ox,
                  onClick: () => {
                    Kx(xx.categoryKey)
                  }
                })]
              }, xx.categoryKey)
            }))
          }), (0, ox.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === ix || void 0 === ix ? void 0 : ix.slot) && (0, ox.jsx)(yJ, {
              items: Xx,
              ...jx
            }), "perk" === (null === ix || void 0 === ix ? void 0 : ix.slot) && (0, ox.jsxs)(ox.Fragment, {
              children: [(0, ox.jsx)("p", {
                className: "LoadoutPickerNote",
                children: Sx("loadoutShop:tierPicker", {
                  tier: ix.tier,
                  points: ix.points
                })
              }), (0, ox.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: sJ(Xx, "perk").map((xx => (0, ox.jsx)(VJ, {
                  entry: xx,
                  buy: jx.buy,
                  canAfford: Ix(xx.item),
                  currency: ZJ(tx, xx.item)
                }, xx.key)))
              })]
            })]
          })]
        })
      })
    }

    function ZJ(xx, Hx) {
      return Hx.currency ? null === xx || void 0 === xx ? void 0 : xx[Hx.currency] : void 0
    }

    function gJ(xx) {
      let {
        points: Hx,
        reached: Ox
      } = xx;
      const {
        t: rx
      } = (0, cx.D)();
      return (0, ox.jsxs)("div", {
        className: hx()("LoadoutStep", {
          LoadoutStepReached: Ox
        }),
        title: rx("loadoutShop:pointsTooltip", {
          points: Hx
        }),
        children: [(0, ox.jsx)(Jx.e, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, ox.jsxs)("span", {
          children: [Ox && (0, ox.jsx)(Jx.e, {
            name: "check"
          }), rx("loadoutShop:points", {
            points: Hx
          })]
        })]
      })
    }

    function CJ(xx) {
      let {
        slot: Hx,
        items: Ox,
        selected: rx,
        onClick: Kx
      } = xx;
      const {
        t: tx
      } = (0, cx.D)(), {
        config: Sx
      } = Hx, Dx = "gun" === Sx.slot ? kJ(sJ(Ox, "gun")) : kJ(sJ(Ox, "perk")), ix = "gun" === Sx.slot ? tx("loadoutShop:gun") : tx("loadoutShop:tier", {
        tier: Sx.tier
      });
      return (0, ox.jsxs)("button", {
        type: "button",
        className: hx()("LoadoutSlot", {
          LoadoutSlotSelected: rx,
          LoadoutSlotEmpty: !Dx
        }),
        "data-pad-tab": !0,
        "data-pad-selected": rx ? "true" : void 0,
        "aria-pressed": rx,
        onClick: Kx,
        children: [(0, ox.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === Dx || void 0 === Dx ? void 0 : Dx.meta.kind) && (0, ox.jsx)(cc.b, {
            itemName: Dx.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === Dx || void 0 === Dx ? void 0 : Dx.meta.kind) && (0, ox.jsx)(Jx.e, {
            name: Dx.meta.icon
          }), !Dx && (0, ox.jsx)(Jx.e, {
            name: "plus"
          })]
        }), (0, ox.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, ox.jsx)("small", {
            children: ix
          }), (0, ox.jsx)("b", {
            children: Dx ? Dx.key : tx("gun" === Sx.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function kJ(xx) {
      var Hx;
      return null !== (Hx = xx.find((xx => xx.meta.equipped))) && void 0 !== Hx ? Hx : null
    }

    function yJ(xx) {
      let {
        items: Hx,
        buy: Ox,
        affordable: rx,
        currencyAmounts: Kx
      } = xx;
      const {
        t: hx
      } = (0, cx.D)(), Jx = sJ(Hx, "gun"), tx = kJ(Jx), Sx = {};
      for (const {
          meta: cx
        }
        of Jx) {
        const xx = dJ.b.get(`${cx.gun}GunStats`),
          Hx = pJ(cx.gun, xx);
        Hx && (Sx[cx.gun] = Hx)
      }
      const Dx = function(xx) {
          const Hx = {},
            Ox = {};
          for (const Kx of eJ) {
            Hx[Kx] = -1 / 0, Ox[Kx] = 1 / 0;
            for (const rx in xx) Hx[Kx] = Math.max(Hx[Kx], xx[rx][Kx]), Ox[Kx] = Math.min(Ox[Kx], xx[rx][Kx])
          }
          const rx = {};
          for (const Kx in xx) {
            rx[Kx] = {};
            for (const hx of eJ) rx[Kx][hx] = Math.max(.06, RJ(hx, xx[Kx][hx], Hx[hx], Ox[hx]))
          }
          return rx
        }(Sx),
        ix = tx ? Sx[tx.meta.gun] : void 0,
        [Xx, Ix] = hx("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, ox.jsxs)(ox.Fragment, {
        children: [tx && (0, ox.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [Xx, (0, ox.jsx)("b", {
            className: "LoadoutGold",
            children: tx.key
          }), Ix]
        }), (0, ox.jsx)("div", {
          className: "LoadoutGunGrid",
          children: Jx.map((xx => (0, ox.jsx)(LJ, {
            entry: xx,
            stats: Sx[xx.meta.gun],
            bars: Dx[xx.meta.gun],
            compared: xx.meta.equipped ? void 0 : ix,
            buy: Ox,
            canAfford: rx(xx.item),
            currency: ZJ(Kx, xx.item)
          }, xx.key)))
        })]
      })
    }
    var vJ = Ox(36014),
      xt = Ox(36005);

    function Ht(xx) {
      let {
        currency: Hx,
        info: Ox,
        smaller: Kx,
        show: cx
      } = xx;
      const Jx = (0, rx.useRef)(null);
      (0, xt.e)(Hx, Jx, cx);
      const tx = (0, xt.i)(Hx, Ox.amount);
      return (0, ox.jsxs)("div", {
        className: hx()("ShopCurrencyDiv", {
          SmallText: Kx
        }),
        children: [(0, ox.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, ox.jsx)("div", {
            ref: Jx,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: Ox.iconColour
            },
            children: (0, ox.jsx)(UJ, {
              iconName: Ox.icon
            })
          }), "\xa0", (0, vJ.c)(tx, 6)]
        }), void 0 !== Ox.subtext && Ox.subtext.length > 0 && (0, ox.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, ox.jsx)(Jc.e, {
            text: Ox.subtext
          })
        })]
      })
    }
    class Ot {
      constructor(xx) {
        this.info = xx
      }
      static fromShopInfo(xx) {
        const Hx = {};
        for (const Ox in xx) {
          const rx = !0 === xx[Ox].redDot && !0 !== xx[Ox].forceRemoveRedDot;
          Hx[Ox] = {
            redDot: rx,
            items: {}
          };
          for (const Kx in xx[Ox].items) {
            const rx = xx[Ox].items[Kx],
              hx = !0 === rx.redDot && !0 !== rx.forceRemoveRedDot;
            Hx[Ox].items[Kx] = {
              redDot: hx
            }
          }
        }
        return new Ot(Hx)
      }
      anyCategoryHasRedDots() {
        for (const xx in this.info)
          if (this.categoryHasRedDot(xx)) return !0;
        return !1
      }
      doesCategoryExist(xx) {
        return !(0, QO.O)(this.info[xx])
      }
      categoryHasRedDot(xx) {
        return !0 === this.info[xx].redDot
      }
      updateCategoryRedDot(xx, Hx) {
        this.info[xx].redDot = Hx
      }
      doesItemExist(xx, Hx) {
        return this.doesCategoryExist(xx) && !(0, QO.O)(this.info[xx].items[Hx])
      }
      itemHasRedDot(xx, Hx) {
        return !0 === this.info[xx].items[Hx].redDot
      }
      updateItemRedDot(xx, Hx, Ox) {
        this.info[xx].items[Hx].redDot = Ox
      }
      shallowCopy() {
        return new Ot(this.info)
      }
    }

    function rt(xx, Hx) {
      return `${xx}\x1f${Hx}`
    }

    function Kt(xx, Hx, Ox) {
      const rx = Ot.fromShopInfo(xx);
      for (const Jx in xx) {
        var Kx;
        if (Ox.doesCategoryExist(Jx)) {
          (null === (Kx = Hx[Jx]) || void 0 === Kx ? void 0 : Kx.redDot) === xx[Jx].redDot && rx.updateCategoryRedDot(Jx, Ox.categoryHasRedDot(Jx));
          for (const Kx in xx[Jx].items) {
            var hx, cx;
            Ox.doesItemExist(Jx, Kx) && ((null === (hx = Hx[Jx]) || void 0 === hx || null === (cx = hx.items[Kx]) || void 0 === cx ? void 0 : cx.redDot) === xx[Jx].items[Kx].redDot && rx.updateItemRedDot(Jx, Kx, Ox.itemHasRedDot(Jx, Kx)))
          }
        }
      }
      return rx
    }

    function ht(xx, Hx, Ox, rx) {
      if (null !== Hx && !rx) return Hx;
      if (null === Ox || !xx[Ox]) {
        const Hx = Ic(xx);
        return Hx.length > 0 ? Hx[0] : null
      }
      return Ox
    }

    function ct(xx, Hx, Ox) {
      if ((0, QO.O)(xx) || 0 === Object.keys(xx).length) return {
        shopInfo: {},
        redDotInfo: Ot.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: rx,
        autoSelectCategory: Kx
      } = function(xx) {
        const Hx = Gx.siteUsedData[Gx.siteUsed].adConfig.showRewardedAds,
          Ox = {};
        let rx = null;
        for (const Kx in xx) {
          const hx = xx[Kx],
            cx = {};
          let Jx = !1;
          for (const xx in hx.items) {
            const Ox = hx.items[xx];
            (0, rc.i)(Ox, Hx) && (cx[xx] = Ox, Jx = !0)
          }
          Jx && (Ox[Kx] = {
            ...hx,
            items: cx
          }, !0 === hx.autoSelectCategory && (rx = Kx))
        }
        return {
          shopInfo: Ox,
          autoSelectCategory: rx
        }
      }(xx);
      return {
        shopInfo: rx,
        redDotInfo: Kt(rx, Hx.shopInfo, Hx.redDotInfo),
        selectedCategoryKey: ht(rx, Kx, Hx.selectedCategoryKey, Ox)
      }
    }

    function Jt(xx, Hx, Ox, rx, Kx) {
      const hx = {},
        cx = (xx, Hx, cx, Jx) => {
          var tx, Sx;
          const Dx = rt(xx, Hx),
            ox = null !== (tx = Ox[Dx]) && void 0 !== tx ? tx : Ox[Hx];
          if (null !== (Sx = Jx.userInput) && void 0 !== Sx && Sx.type) switch (Jx.userInput.type) {
            case "dropdown": {
              var ix;
              const xx = !ox || !Jx.userInput.dropdownOptions.some((xx => (0, rc.c)(xx) === ox)),
                Hx = Jx.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === cx || void 0 === cx || null === (ix = cx.userInput) || void 0 === ix ? void 0 : ix.type) || JSON.stringify(cx.userInput.dropdownOptions) !== JSON.stringify(Jx.userInput.dropdownOptions)),
                Ox = Jx.userInput,
                rx = !(0, QO.O)(Ox.initialValue) && Ox.dropdownOptions.some((xx => (0, rc.c)(xx) === Ox.initialValue));
              var Xx;
              if (xx || Hx)
                if (rx) hx[Dx] = null !== (Xx = Jx.userInput.initialValue) && void 0 !== Xx ? Xx : null;
                else Jx.userInput.dropdownOptions.length > 0 ? hx[Dx] = (0, rc.c)(Jx.userInput.dropdownOptions[0]) : hx[Dx] = null;
              else hx[Dx] = ox;
              return
            }
            case "text":
            case "number":
              var Ix, jx, Nx;
              if ((null === cx || void 0 === cx ? void 0 : cx.userInput) !== Jx.userInput) hx[Dx] = null !== (Ix = null !== (jx = Jx.userInput.initialValue) && void 0 !== jx ? jx : ox) && void 0 !== Ix ? Ix : "";
              else hx[Dx] = null !== (Nx = null !== ox && void 0 !== ox ? ox : Jx.userInput.initialValue) && void 0 !== Nx ? Nx : "";
              return;
            case "color":
              var Ax, fx, Tx;
              if ((null === cx || void 0 === cx ? void 0 : cx.userInput) !== Jx.userInput) hx[Dx] = null !== (Ax = null !== (fx = Jx.userInput.initialValue) && void 0 !== fx ? fx : ox) && void 0 !== Ax ? Ax : "#000000";
              else hx[Dx] = null !== (Tx = null !== ox && void 0 !== ox ? ox : Jx.userInput.initialValue) && void 0 !== Tx ? Tx : "#000000";
              return;
            case "player": {
              const xx = (0, rc.g)(rx, Kx, Jx.userInput);
              return void(ox && xx.includes(ox) ? hx[Dx] = ox : hx[Dx] = xx.length > 0 ? xx[0] : null)
            }
          }
        };
      for (const tx in xx)
        for (const Ox in xx[tx].items) {
          var Jx;
          const rx = xx[tx].items[Ox];
          cx(tx, Ox, null === (Jx = Hx[tx]) || void 0 === Jx ? void 0 : Jx.items[Ox], rx)
        }
      return hx
    }

    function tt(xx, Hx) {
      return !(0, QO.O)(Hx) && !(0, QO.O)(xx) && Hx in xx
    }
    const St = (0, rx.memo)((function(xx) {
      var Hx, Ox;
      let {
        show: Kx
      } = xx;
      const cx = (0, vH.g)("players", jt),
        Jx = (0, vH.g)("players", Nt),
        Dx = (0, ic.d)(),
        [ix, Ix] = (0, rx.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: Ot.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        jx = (0, rx.useRef)(""),
        Ax = (0, rx.useRef)(null),
        fx = (0, rx.useRef)(null),
        ax = (0, rx.useRef)(0),
        Px = (0, rx.useRef)(void 0),
        zx = (0, rx.useRef)(null),
        Wx = (0, rx.useRef)(ix),
        Yx = (0, rx.useRef)(null),
        ux = ix.redDotInfo.anyCategoryHasRedDots(),
        [dx, Gx] = (0, rx.useState)(null),
        bx = (0, rx.useRef)(!1);
      let Mx = !1,
        Qx = 0,
        mx = 0;
      if (ix.currencyAmounts) {
        for (const xx in ix.currencyAmounts) {
          var sx;
          const Hx = ix.currencyAmounts[xx];
          Hx.hidden || (Qx++, (null === (sx = Hx.subtext) || void 0 === sx ? void 0 : sx.length) > 0 && mx++)
        }
        Mx = Qx + mx > 4
      }(0, rx.useEffect)((() => {
        mO.j.ao("showShopIconRedDot", ux, !0)
      }), [ux]), (0, rx.useEffect)((() => {
        Tx.gameBridge.send("setShopOpen", Kx), Kx || (clearTimeout(Px.current), Ix((xx => xx.awaitingPurchase ? {
          ...xx,
          awaitingPurchase: !1
        } : xx)))
      }), [Kx]), (0, rx.useEffect)((() => () => {
        Tx.gameBridge.send("setShopOpen", !1), clearTimeout(Px.current)
      }), []), (0, rx.useEffect)((() => {
        Wx.current = ix
      }), [ix]), (0, rx.useEffect)((() => {
        if (null === dx) return;
        return (0, Dc.d)("pointerdown", (xx => {
          const Hx = xx.target;
          null !== Hx && void 0 !== Hx && Hx.closest(".ShopItem") || Gx(null)
        }))
      }), [dx]);
      const nx = xx => {
          Ix((Hx => ({
            ...Hx,
            ...xx
          })))
        },
        lx = xx => {
          var Hx;
          clearTimeout(null === (Hx = ix.onBoughtInfo) || void 0 === Hx ? void 0 : Hx.timeout);
          const Ox = setTimeout((() => {
            nx({
              onBoughtInfo: null
            })
          }), 3e3);
          jx.current = xx, nx({
            onBoughtInfo: {
              text: xx,
              timeout: Ox,
              categoryKey: Ax.current
            }
          })
        },
        ex = xx => {
          const Hx = ct(xx, ix, !0);
          return 0 === Object.keys(Hx.shopInfo).length && Fx.b.set({
            openEverythingMenuName: null
          }), {
            ...Hx,
            userInputsPerItem: Jt(Hx.shopInfo, ix.shopInfo, ix.userInputsPerItem, cx, Jx)
          }
        },
        Ex = () => {
          var xx;
          return null !== (xx = Yx.current) && void 0 !== xx ? xx : ix
        },
        Rx = xx => {
          const Hx = Ex(),
            Ox = ct(xx, Hx, !1);
          Yx.current = Ox;
          const rx = Ox.redDotInfo.anyCategoryHasRedDots();
          rx !== Hx.redDotInfo.anyCategoryHasRedDots() && mO.j.ao("showShopIconRedDot", rx, !0)
        },
        Ux = () => {
          const xx = Yx.current;
          null !== xx && (Yx.current = null, Ix((Hx => {
            const Ox = Jt(xx.shopInfo, Hx.shopInfo, Hx.userInputsPerItem, cx, Jx);
            return {
              ...Hx,
              ...xx,
              userInputsPerItem: Ox
            }
          })))
        },
        qx = (xx, Hx, Ox) => {
          const rx = ix.selectedCategoryKey,
            Kx = rt(rx, xx),
            hx = null !== Ox && void 0 !== Ox ? Ox : ix.userInputsPerItem[Kx],
            cx = {
              categoryKey: rx,
              itemKey: xx,
              userInput: hx
            };
          if (Ax.current = rx, Hx.isRewardedAd) {
            if (Date.now() - ax.current < 5e3) return;
            (0, sH.X)((() => {
              var Ox, rx, hx;
              console.log("bought rewarded ad");
              const Jx = Yx.current,
                tx = (null !== Jx && void 0 !== Jx ? Jx : Wx.current).shopInfo,
                Sx = cx.categoryKey ? null === (Ox = tx[cx.categoryKey]) || void 0 === Ox ? void 0 : Ox.items[xx] : null;
              if (!Sx || !Sx.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (rx = Hx.userInput) || void 0 === rx ? void 0 : rx.type) === (null === Sx || void 0 === Sx || null === (hx = Sx.userInput) || void 0 === hx ? void 0 : hx.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: Dx,
                userInputsPerItem: ox
              } = Wx.current, ix = wx.current;
              cx.userInput = (null === Jx ? ox : Jt(Jx.shopInfo, Dx, ox, ix.playerIds, ix.localPlayerId))[Kx], Tx.gameBridge.send("buyShopItem", cx), Hx.onBoughtMessage && lx(Hx.onBoughtMessage)
            })), ax.current = Date.now()
          } else {
            Tx.gameBridge.send("buyShopItem", cx), nx({
              awaitingPurchase: !0
            }), clearTimeout(Px.current), Px.current = setTimeout((() => {
              zx.current = null, nx({
                awaitingPurchase: !1
              })
            }), 1e3);
            const xx = (0, rc.b)(Hx, hx);
            if (zx.current = null, !isNaN(xx) && tt(ix.currencyAmounts, Hx.currency)) {
              0 !== xx && (zx.current = {
                currency: Hx.currency,
                amountBefore: ix.currencyAmounts[Hx.currency].amount
              });
              const Ox = {
                ...ix.currencyAmounts
              };
              Ox[Hx.currency].amount -= xx, nx({
                currencyAmounts: Ox
              })
            }
            Hx.onBoughtMessage && lx(Hx.onBoughtMessage)
          }
        },
        Lx = (xx, Hx) => {
          if (null === Hx || !xx.shopInfo[Hx]) return xx;
          let Ox = xx.redDotInfo;
          return Ox.categoryHasRedDot(Hx) && (Ox.updateCategoryRedDot(Hx, !1), Ox = Ox.shallowCopy()), {
            ...xx,
            selectedCategoryKey: Hx,
            redDotInfo: Ox
          }
        },
        Vx = xx => {
          Ux(), Ix((Hx => Lx(Hx, xx)))
        };
      (0, JO.e)(oc.i, (() => {
        Ux(), Ix((xx => {
          const Hx = (0, oc.m)(Ic(xx.shopInfo), xx.selectedCategoryKey, (Hx => (0, oc.h)(xx.shopInfo[Hx].items)));
          return Hx === xx.selectedCategoryKey ? xx : Lx(xx, Hx)
        }))
      })), (0, JO.e)("showShopFromServer", (xx => {
        let {
          toggle: Hx,
          xc: Ox
        } = xx;
        const rx = 0 !== Object.keys(Ex().shopInfo).length;
        Ox && Vx(Ox), !rx || Hx && Kx ? Fx.b.set({
          openEverythingMenuName: null
        }) : Fx.b.set({
          openEverythingMenuName: nH.m.SHOP
        })
      })), (0, JO.e)("closeShopOnDamaged", (() => {
        Kx && Fx.b.set({
          openEverythingMenuName: null
        })
      })), (0, JO.e)("overShopInfo", (xx => {
        lx(xx)
      })), (0, Nx.i)("currencyAmounts", (xx => {
        var Hx;
        const Ox = zx.current;
        Ox && (null === xx || void 0 === xx || null === (Hx = xx[Ox.currency]) || void 0 === Hx ? void 0 : Hx.amount) === Ox.amountBefore ? nx({
          currencyAmounts: xx
        }) : (zx.current = null, nx({
          currencyAmounts: xx,
          awaitingPurchase: !1
        }))
      })), (0, Nx.i)("shopInfo", (xx => {
        Kx ? nx({
          ...ex(xx),
          awaitingPurchase: !1
        }) : Rx(xx)
      })), (0, rx.useLayoutEffect)((() => {
        Kx && Ux()
      }), [Kx]);
      const wx = (0, rx.useRef)({
        playerIds: cx,
        localPlayerId: Jx
      });
      (0, rx.useEffect)((() => {
        wx.current.playerIds === cx && wx.current.localPlayerId === Jx || (wx.current = {
          playerIds: cx,
          localPlayerId: Jx
        }, Kx ? Ix((xx => {
          const Hx = ex(xx.shopInfo);
          return {
            ...xx,
            ...Hx
          }
        })) : Rx(Ex().shopInfo))
      }), [cx, Jx]);
      const Bx = ix.selectedCategoryKey,
        Zx = (0, jJ.d)(),
        gx = (xx, Hx) => {
          var Ox, rx;
          return (isNaN(Hx) || (0, QO.O)(xx.currency) || tt(ix.currencyAmounts, xx.currency) && Hx <= ix.currencyAmounts[xx.currency].amount) && (null === (Ox = xx.canBuy) || void 0 === Ox || Ox) && !(null !== (rx = xx.hidden) && void 0 !== rx && rx)
        },
        Cx = (xx, Hx) => {
          var Ox, rx, Kx;
          const cx = rt(Bx, xx),
            Jx = ix.shopInfo[Bx].items[xx],
            Dx = Zx ? Jx : function(xx) {
              var Hx, Ox, rx, Kx;
              const hx = xx.ifHyperRankUnsold;
              if (!hx) return xx;
              return {
                ...xx,
                canBuy: null !== (Hx = hx.canBuy) && void 0 !== Hx ? Hx : xx.canBuy,
                buyButtonText: null !== (Ox = hx.buyButtonText) && void 0 !== Ox ? Ox : xx.buyButtonText,
                customTitle: null !== (rx = hx.customTitle) && void 0 !== rx ? rx : xx.customTitle,
                description: null !== (Kx = hx.description) && void 0 !== Kx ? Kx : xx.description
              }
            }(Jx),
            Xx = ix.userInputsPerItem[cx],
            Ix = (0, rc.b)(Dx, Xx),
            jx = gx(Dx, Ix),
            Nx = Dx.enchant,
            Ax = Nx ? (0, px.vb)(null !== (Ox = Dx.customTitle) && void 0 !== Ox ? Ox : xx, {
              colour: px.pb[Nx.tier]
            }) : null !== (rx = Dx.customTitle) && void 0 !== rx ? rx : xx,
            fx = Hx => {
              const Ox = null !== Hx && void 0 !== Hx ? Hx : Xx,
                rx = void 0 !== Hx ? (0, rc.b)(Dx, Hx) : Ix;
              gx(Dx, rx) && null !== Ox && qx(xx, Dx, Hx);
              let Kx = ix.redDotInfo;
              Kx.itemHasRedDot(Bx, xx) && (Kx.updateItemRedDot(Bx, xx, !1), Kx = Kx.shallowCopy()), nx({
                redDotInfo: Kx
              })
            };
          return (0, ox.jsxs)("div", {
            className: hx()("ShopItem", {
              ShopItemNoInput: !Dx.userInput,
              ShopItemNoInputCanBuy: !Dx.userInput && jx,
              ShopItemNoInputSelected: Dx.isSelected,
              ShopItemEnchant: !!Nx
            }),
            "data-pad-focusable": !Dx.userInput || void 0,
            "data-pad-unavailable": !Dx.userInput && !jx || void 0,
            "data-pad-repeat": null !== (Kx = (0, oc.d)(Dx)) && void 0 !== Kx ? Kx : void 0,
            "data-pad-repeat-wait": ix.awaitingPurchase || void 0,
            onClick: () => {
              if (Nx && bx.current) {
                if (dx !== cx) return void Gx(cx);
                Gx(null)
              }
              Dx.userInput || fx()
            },
            onPointerDown: xx => {
              Nx && (bx.current = (0, hc.r)(xx))
            },
            onPointerEnter: xx => {
              Nx && !(0, hc.r)(xx) && Gx(cx)
            },
            onPointerLeave: xx => {
              Nx && !(0, hc.r)(xx) && Gx((xx => xx === cx ? null : xx))
            },
            style: {
              zIndex: Object.keys(ix.shopInfo[Bx].items).length - Hx
            },
            children: [ix.redDotInfo.itemHasRedDot(Bx, xx) && (0, ox.jsx)(tx.e, {
              top: "-6px",
              right: "-6px"
            }), Dx.badge && (0, ox.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, ox.jsx)("div", {
                className: hx()("ShopBadgeMain", Dx.badge.type),
                children: (0, ox.jsx)(Jc.e, {
                  text: Dx.badge.text
                })
              })
            }), (0, ox.jsx)("div", {
              className: "ShopItemLeft",
              children: Dx.image && (0, ox.jsx)(Dt, {
                item: Dx,
                minWidth: 5,
                minHeight: 4.8
              })
            }), (0, ox.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, ox.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, ox.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, ox.jsx)(Jc.e, {
                    text: Ax
                  })
                }), (0, ox.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, ox.jsx)(Jc.e, {
                    text: Dx.description
                  })
                })]
              }), Dx.userInput && (0, ox.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: xx => {
                  xx.stopPropagation()
                },
                children: [(0, ox.jsx)(Xt, {
                  item: Dx,
                  currInput: Xx,
                  updateInput: Hx => {
                    ((xx, Hx, Ox) => {
                      const rx = rt(xx, Hx),
                        Kx = {
                          ...ix.userInputsPerItem
                        };
                      Kx[rx] = Ox, nx({
                        userInputsPerItem: Kx
                      })
                    })(Bx, xx, Hx)
                  },
                  onSubmit: xx => {
                    fx(xx)
                  }
                }), ("dropdown" !== Dx.userInput.type || !Dx.userInput.autoSubmit) && (0, ox.jsx)(Sx.g, {
                  className: "ItemCostButton",
                  disabled: !jx && null !== Xx,
                  onClick: () => {
                    fx()
                  },
                  children: (0, ox.jsx)(it, {
                    item: Dx,
                    cost: Ix,
                    currencyAmounts: ix.currencyAmounts
                  })
                })]
              })]
            }), !Dx.userInput && (0, ox.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, ox.jsx)(it, {
                item: Dx,
                cost: Ix,
                currencyAmounts: ix.currencyAmounts
              })
            }), Nx && dx === cx && (0, ox.jsxs)("div", {
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, ox.jsx)(Jc.e, {
                text: Ax
              }), (0, ox.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, ox.jsx)(Jc.e, {
                  text: (0, Kc.e)("", Nx.enchantments, Nx.enchantmentData)
                })
              })]
            })]
          }, cx)
        },
        kx = function(xx) {
          for (const Hx in xx)
            if (xx[Hx].smp) return !0;
          return !1
        }(ix.shopInfo),
        yx = Qc(ix.shopInfo, Bx),
        vx = function(xx, Hx) {
          var Ox;
          return !!Hx && !(null === (Ox = xx[Hx]) || void 0 === Ox || !Ox.loadout)
        }(ix.shopInfo, Bx),
        xH = (0, ox.jsx)("div", {
          className: hx()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== ix.onBoughtInfo
          }),
          children: (0, ox.jsx)(Jc.e, {
            text: jx.current
          })
        });
      return (0, ox.jsx)(Hc.d, {
        className: "Menu ShopBody",
        show: Kx,
        children: 0 !== Object.keys(ix.shopInfo).length && (0, ox.jsxs)(ox.Fragment, {
          children: [(0, ox.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, ox.jsx)(Xx, {
              items: mJ(ix.shopInfo).map((xx => {
                var Hx;
                return xx === bJ ? {
                  id: xx,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: xx,
                  title: null !== (Hx = ix.shopInfo[xx].customTitle) && void 0 !== Hx ? Hx : xx,
                  redDot: ix.redDotInfo.categoryHasRedDot(xx)
                }
              })),
              link: Dx ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: () => {
                  (0, Xc.e)({
                    page: (0, Xc.d)(),
                    source: "shop"
                  })
                }
              } : void 0,
              selectedItemId: vx ? bJ : Bx,
              onClick: xx => {
                xx !== bJ ? Vx(xx) : vx || Vx(MJ(ix.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, oc.g)(Bx)
            }), (0, ox.jsx)("div", {
              className: "MenuSideBarFooter",
              children: ix.currencyAmounts && Object.keys(ix.currencyAmounts).map((xx => {
                const Hx = ix.currencyAmounts[xx];
                return Hx.hidden ? null : (0, ox.jsx)(Ht, {
                  currency: xx,
                  info: Hx,
                  smaller: Mx,
                  show: Kx
                }, xx)
              }))
            })]
          }), (0, ox.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [kx && (0, ox.jsx)(uJ, {
              show: Kx,
              shopInfo: ix.shopInfo,
              selectedCategoryKey: Bx,
              buy: (xx, Hx, Ox) => {
                qx(xx, Hx, Ox)
              },
              canAfford: gx,
              message: ix.onBoughtInfo
            }), vx && Kx && (0, ox.jsxs)(ox.Fragment, {
              children: [xH, (0, ox.jsx)(BJ, {
                shopInfo: ix.shopInfo,
                selectedCategoryKey: Bx,
                selectCategory: Vx,
                buy: qx,
                canAfford: gx,
                currencyAmounts: ix.currencyAmounts
              })]
            }), null === yx && !vx && (0, ox.jsxs)(ox.Fragment, {
              children: [xH, (0, ox.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, ox.jsxs)("div", {
                  className: "ShopItemsInner",
                  children: [(null === (Hx = ix.shopInfo[Bx]) || void 0 === Hx ? void 0 : Hx.description) && (0, ox.jsx)("div", {
                    className: "ShopCategoryDescription",
                    children: (0, ox.jsx)(Jc.e, {
                      text: ix.shopInfo[Bx].description
                    })
                  }), Kx && (0, ox.jsx)("div", {
                    className: "ShopItems",
                    ref: fx,
                    "data-pad-initial-area": !0,
                    children: Ic(null === (Ox = ix.shopInfo[Bx]) || void 0 === Ox ? void 0 : Ox.items).map(((xx, Hx) => Cx(xx, Hx)))
                  })]
                })
              })]
            })]
          })]
        })
      })
    }));

    function Dt(xx) {
      let {
        item: Hx,
        minWidth: Ox,
        minHeight: rx
      } = xx;
      const {
        image: Kx,
        schematicId: hx,
        imageColour: cx
      } = Hx;
      if (hx) return (0, ox.jsx)("div", {
        className: "ShopSchematic",
        style: {
          width: `${Ox}rem`,
          height: `${rx}rem`
        },
        children: (0, ox.jsx)(tc.d, {
          game: {
            schematicId: hx
          }
        })
      });
      var tx, Sx;
      if ((0, cc.e)(Kx)) return (0, ox.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${Ox}rem`,
          height: "0",
          minHeight: `${rx}rem`
        },
        children: (0, ox.jsx)(cc.b, {
          itemName: Kx,
          amount: null !== (tx = Hx.amount) && void 0 !== tx ? tx : 0,
          amountFontSize: rx / 4 + "rem",
          enchantmentTier: null === (Sx = Hx.enchant) || void 0 === Sx ? void 0 : Sx.tier
        })
      });
      const Dx = Kx.slice(-4);
      return ".jpg" === Dx || ".png" === Dx ? (0, ox.jsx)(ot, {
        image: Kx,
        minWidth: Ox
      }) : (0, ox.jsx)(Jx.e, {
        name: Kx,
        className: "SelectedItemImage",
        style: {
          color: cx
        }
      })
    }

    function ot(xx) {
      let {
        image: Hx,
        minWidth: Ox
      } = xx;
      const {
        gameNameWithVariation: rx
      } = (0, vH.i)("connectedGame"), Kx = Hx.endsWith(".jpg");
      return (0, ox.jsx)("img", {
        className: hx()({
          ShopPixelImage: !Kx
        }),
        style: {
          width: `${Kx?1.6*Ox:Ox}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,px.Yb)(rx)}/${Hx}`,
        alt: Hx,
        draggable: !1
      })
    }

    function it(xx) {
      let {
        item: Hx,
        cost: Ox,
        currencyAmounts: rx
      } = xx;
      const Kx = !isNaN(Ox) && 0 !== Ox && tt(rx, Hx.currency);
      let hx = null;
      return Hx.buyButtonText ? hx = Hx.buyButtonText : Kx ? (hx = Ox, Hx.sell && (hx = -1 * Ox), hx = hx.toString()) : 0 === Ox ? hx = "Free" : Hx.isRewardedAd && (hx = "Watch ad"), (0, QO.O)(hx) || " " === hx ? null : (0, ox.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [Kx && (0, ox.jsx)("div", {
          style: {
            color: rx[Hx.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, ox.jsx)(UJ, {
            iconName: rx[Hx.currency].icon
          })
        }), (0, ox.jsx)("div", {
          className: "BuyItemCost",
          children: (0, ox.jsx)(Jc.e, {
            text: hx
          })
        })]
      })
    }

    function Xt(xx) {
      let {
        item: Hx,
        currInput: Ox,
        updateInput: Kx,
        onSubmit: hx
      } = xx;
      const {
        t: Jx
      } = (0, cx.D)(), tx = (0, rx.useRef)(null);
      if ((0, rx.useEffect)((() => {
          const xx = tx.current;
          xx && xx.value !== Ox && document.activeElement !== xx && (xx.value = null !== Ox && void 0 !== Ox ? Ox : "")
        }), [Ox]), !Hx.userInput) return null;
      let Sx = Hx.userInput;
      if (fx.featureFlags.sanitizeShopInput && "text" === Hx.userInput.type && (Sx = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === Sx.type || "number" === Sx.type) {
        var Dx, ix;
        console.assert(void 0 !== Ox, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Hx)}`);
        const xx = "text" === Sx.type && Sx.wordCharsOnly;
        return (0, ox.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, ox.jsx)(zx.b, {
            className: "ShopItemUserInputText",
            placeholderText: Jx(Sx.placeholderText),
            defaultValue: Ox,
            domRef: tx,
            onValueChange: (Hx, Ox) => {
              !0 === xx && (Hx = (0, MK.gb)(Hx)), tx.current.value = Hx, Kx(Hx)
            },
            onEnter: hx,
            type: Sx.type
          }, (null !== (Dx = Sx.initialValue) && void 0 !== Dx ? Dx : "") + (null !== (ix = Sx.placeholderText) && void 0 !== ix ? ix : ""))
        })
      }
      if ("dropdown" === Sx.type) {
        console.assert(void 0 !== Ox, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Hx)}`);
        const xx = Sx.autoSubmit;
        return (0, ox.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, ox.jsx)(kH.e, {
            options: Sx.dropdownOptions.map((xx => (0, rc.c)(xx))),
            value: Ox,
            onChange: Hx => {
              let {
                value: Ox
              } = Hx;
              Kx(Ox), xx && hx(Ox)
            }
          })
        })
      }
      return "player" === Sx.type ? (0, ox.jsx)(It, {
        userInput: Sx,
        currInput: Ox,
        updateInput: Kx
      }) : "color" === Sx.type ? (0, ox.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, ox.jsx)("input", {
          type: "color",
          value: Ox,
          onChange: xx => {
            Kx(xx.target.value)
          }
        })
      }) : null
    }

    function It(xx) {
      let {
        userInput: Hx,
        currInput: Ox,
        updateInput: rx
      } = xx;
      const Kx = (0, vH.i)("players"),
        hx = (0, vH.i)("hiddenPlayerNames"),
        cx = (0, rc.g)(Kx.ids, Kx.localId, Hx);
      return (0, ox.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, ox.jsx)(kH.e, {
          options: cx.map((xx => {
            const {
              name: Hx
            } = Kx.byId[xx];
            return {
              value: xx,
              label: null === Hx ? "" : (0, Sc.f)(Hx, hx)
            }
          })),
          value: Ox,
          onChange: xx => {
            let {
              value: Hx
            } = xx;
            rx(Hx)
          }
        })
      })
    }

    function jt(xx) {
      let {
        ids: Hx
      } = xx;
      return Hx
    }

    function Nt(xx) {
      let {
        localId: Hx
      } = xx;
      return Hx
    }
    var At = Ox(1975);
    const ft = (0, Ox(1723).j)((xx => xx.PadLobbyShortcuts)),
      Tt = (0, rx.lazy)((() => Promise.resolve().then((() => Ox(5761))).then((xx => ({
        default: xx.Lobbyleaderboard
      }))))),
      Pt = (0, rx.lazy)((() => Ox.e(263).then((() => Ox(43670))).then((xx => ({
        default: xx.LobbyManageView
      })))));

    function zt(xx) {
      let {
        show: Hx
      } = xx;
      return Hx ? (0, ox.jsx)(Wt, {}) : null
    }

    function Wt() {
      const xx = (0, ic.d)();
      return (0, ox.jsxs)(ox.Fragment, {
        children: [(0, ox.jsx)(ft, {}), (0, ox.jsxs)(rx.Suspense, {
          fallback: (0, ox.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, ox.jsx)(Wx.c, {})
          }),
          children: [xx && (0, ox.jsx)(Pt, {
            leaderboard: (0, ox.jsx)(Tt, {})
          }), !xx && (0, ox.jsx)(Tt, {})]
        })]
      })
    }
    var Yt = Ox(1892),
      Ft = Ox(3339),
      ut = Ox(2082),
      dt = Ox(4447),
      Gt = Ox(3872),
      bt = Ox(1816),
      Mt = Ox(1781),
      Qt = Ox(4374),
      mt = Ox(4385),
      st = Ox(4533),
      nt = Ox(3371);
    const lt = "storeRecentGiftRecipients",
      et = new Map;

    function pt() {
      try {
        const xx = NO.g.getItem(lt);
        return Array.isArray(xx) ? xx.filter((xx => "string" === typeof(null === xx || void 0 === xx ? void 0 : xx.name) && xx.name.length > 0)).map((xx => ({
          name: xx.name,
          cosmetics: xx.cosmetics && "object" === typeof xx.cosmetics ? xx.cosmetics : null
        }))) : []
      } catch {
        return []
      }
    }

    function Et(xx, Hx) {
      var Ox;
      const [Kx, hx] = (0, rx.useState)(""), [cx, Jx] = (0, rx.useState)("search"), [tx, Sx] = (0, rx.useState)(null), [Dx, ox] = (0, rx.useState)(null), ix = (0, rx.useRef)(null), Xx = (0, rx.useRef)(null);
      (0, rx.useEffect)((() => () => {
        ix.current && clearTimeout(ix.current)
      }), []), (0, rx.useEffect)((() => {
        Hx || Nx()
      }), [Hx]);
      const Ix = null !== (Ox = null === tx || void 0 === tx ? void 0 : tx.name) && void 0 !== Ox ? Ox : null;

      function jx() {
        ix.current && (clearTimeout(ix.current), ix.current = null)
      }

      function Nx() {
        jx(), hx(""), Jx("search"), Sx(null)
      }(0, rx.useEffect)((() => {
        if (null === Ix || xx === bx.NULL_USER_CONTEXT) return;
        const Hx = Ix.toLowerCase();
        if (Hx === xx.getPlayerName().toLowerCase()) return void ox({
          name: Ix,
          result: {
            giftRecipientFound: !1,
            giftRecipientError: "store:giftRecipientIsYou"
          }
        });
        const Ox = et.get(Hx);
        if (Ox) return void ox({
          name: Ix,
          result: Ox
        });
        let rx = !1;
        return async function(xx, Hx) {
          try {
            const Ox = await (0, bx.postJsonWithMetricsCookiesAndJsonResponse)(`${mH.clientSideServerUrls.indexUrl}/index/store/gift-recipient`, {
              giftRecipientName: Hx
            }, {
              retries: 1
            }, xx.getMetricsCookies());
            if ("boolean" !== typeof(null === Ox || void 0 === Ox ? void 0 : Ox.giftRecipientFound)) throw new Error(`Unexpected gift recipient lookup response: ${JSON.stringify(Ox)}`);
            return Ox
          } catch (Ox) {
            return console.error("Failed to look up gift recipient:", Ox), {
              giftRecipientFound: !1,
              giftRecipientError: "store:giftRecipientLookupFailed"
            }
          }
        }(xx, Ix).catch((xx => (console.error("Gift recipient lookup failed:", xx), {
          giftRecipientFound: !1,
          giftRecipientError: "store:giftRecipientLookupFailed"
        }))).then((xx => {
          !0 !== xx.giftRecipientFound && "store:giftRecipientLookupFailed" === xx.giftRecipientError || et.set(Hx, xx), rx || ox({
            name: Ix,
            result: xx
          })
        })), () => {
          rx = !0
        }
      }), [Ix, xx]);
      const Ax = (0, rx.useMemo)((() => {
        const xx = Kx.trim();
        if (!xx) return {
          status: "none"
        };
        if (!tx || tx.name !== xx || (null === Dx || void 0 === Dx ? void 0 : Dx.name) !== tx.name) return {
          status: "pending",
          name: xx
        };
        const Hx = Dx.result;
        return !1 === Hx.giftRecipientFound ? {
          status: "error",
          name: tx.name,
          error: Hx.giftRecipientError
        } : {
          status: "found",
          name: Hx.giftRecipientName,
          ownedPacks: Hx.giftRecipientOwnedPacks,
          hasSuperRank: Hx.giftRecipientHasSuperRank,
          isSubscriber: Hx.giftRecipientIsSubscriber
        }
      }), [Kx, tx, Dx]);
      (0, rx.useEffect)((() => {
        "found" === Ax.status && "typed" === (null === tx || void 0 === tx ? void 0 : tx.source) && Xx.current !== Ax.name && (Xx.current = Ax.name, (0, PH.reportAnalyticsClick)({
          id: "store.gift_recipient",
          value: "typed"
        }))
      }), [Ax, tx]);
      const fx = (null === Dx || void 0 === Dx ? void 0 : Dx.name) === (null === tx || void 0 === tx ? void 0 : tx.name) ? null === Dx || void 0 === Dx ? void 0 : Dx.result : null,
        Tx = !0 === (null === fx || void 0 === fx ? void 0 : fx.giftRecipientFound) ? fx.giftRecipientCosmetics : null;
      return {
        query: Kx,
        via: cx,
        recipient: Ax,
        recipientCosmetics: Tx,
        type: function(xx) {
          hx(xx), Jx("search"), jx();
          const Hx = xx.trim();
          Hx ? ix.current = setTimeout((() => {
            Sx({
              name: Hx,
              source: "typed"
            })
          }), 400) : Sx(null)
        },
        choose: function(xx, Hx) {
          jx(), hx(xx), Jx("typed" === Hx ? "search" : "prefilled" === Hx ? "prefilled" : "suggestion"), Sx({
            name: xx,
            source: Hx
          }), "typed" !== Hx && "prefilled" !== Hx && (0, PH.reportAnalyticsClick)({
            id: "store.gift_recipient",
            value: Hx
          })
        },
        clear: Nx,
        recordGift: function(xx, Hx) {
          ! function(xx) {
            et.delete(xx.toLowerCase())
          }(xx), ox((Ox => {
            if (!Ox || Ox.name.toLowerCase() !== xx.toLowerCase() || !0 !== Ox.result.giftRecipientFound || "superRank" === Hx) return Ox;
            const rx = Ox.result.giftRecipientOwnedPacks;
            return {
              ...Ox,
              result: {
                ...Ox.result,
                giftRecipientOwnedPacks: rx.includes(Hx) ? rx : [...rx, Hx]
              }
            }
          }))
        }
      }
    }
    var Rt = Ox(3362),
      Ut = Ox(5773),
      qt = Ox(279),
      Lt = Ox(4255);
    const Vt = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var wt = Ox(3273),
      Bt = Ox(716),
      Zt = Ox(3536),
      gt = Ox(3913);

    function Ct(xx) {
      let {
        cosmetics: Hx
      } = xx;
      return (0, ox.jsx)("span", {
        className: "StoreRecipientAvatar",
        children: (0, ox.jsx)(Zt.b, {
          cosmetics: Hx
        })
      })
    }

    function kt(xx, Hx) {
      var Ox, rx;
      const Kx = null !== (Ox = xx.friend) && void 0 !== Ox ? Ox : {
        isError: !1,
        name: xx.name,
        ranks: [],
        cosmetics: null !== (rx = xx.cosmetics) && void 0 !== rx ? rx : {},
        nameColour: Bt.b,
        location: {
          status: "noGamePlayed"
        }
      };
      return Hx ? {
        ...Kx,
        cosmetics: Hx
      } : Kx
    }

    function yt(xx) {
      let {
        pending: Hx
      } = xx;
      return (0, ox.jsx)("span", {
        className: "StoreRecipientLoader",
        children: Hx && (0, ox.jsx)(Wx.c, {})
      })
    }

    function vt(xx) {
      var Hx;
      let {
        selfName: Ox,
        giftRecipient: Kx,
        suggestionsVersion: tx,
        pulseSignal: Dx,
        disabled: ix
      } = xx;
      const {
        t: Xx
      } = (0, cx.D)(), Ix = (0, OH.n)(), jx = (0, rx.useRef)(null), Nx = (0, rx.useRef)(null), {
        query: Ax,
        via: Tx,
        recipient: ax,
        recipientCosmetics: Px
      } = Kx, Wx = (0, nt.j)(Ax), Yx = (0, rx.useMemo)((() => {
        const xx = fx.featureFlags.useSocialFeatures ? Ix.friends.filter((xx => !xx.isError)) : [];
        return (0, nt.g)({
          onlineFriends: (0, OH.g)(xx),
          recentRecipients: pt(),
          friends: xx,
          selfName: Ox,
          max: 8
        })
      }), [Ix.friends, Ox, tx]), Fx = Ax.trim().toLowerCase(), ux = "search" !== Tx && Fx ? Yx.find((xx => xx.name.toLowerCase() === Fx)) : void 0, dx = ux && "prefilled" === Tx ? [ux, ...Yx.filter((xx => xx !== ux))] : Yx, Gx = "" !== Fx && !ux, bx = Gx ? Ax : "", Mx = dx.length > 0;
      (0, rx.useEffect)((() => {
        jx.current && jx.current.value !== bx && (jx.current.value = bx)
      }), [bx]), (0, rx.useEffect)((() => {
        jx.current && (jx.current.disabled = ix)
      }), [ix, Dx]);
      const Qx = (0, rx.useRef)(0);

      function mx() {
        "self" !== Wx && (0, PH.reportAnalyticsClick)({
          id: "store.mode",
          value: "self"
        }), Kx.clear()
      }

      function nx(xx) {
        var Hx, Ox;
        if (ix) return;
        if (" " === xx.key || "Enter" === xx.key) return xx.preventDefault(), void xx.currentTarget.click();
        const rx = Array.from(null !== (Hx = null === (Ox = Nx.current) || void 0 === Ox ? void 0 : Ox.querySelectorAll("[role=radio]")) && void 0 !== Hx ? Hx : []),
          Kx = rx.indexOf(xx.currentTarget);
        let hx;
        "ArrowRight" === xx.key || "ArrowDown" === xx.key ? hx = rx[(Kx + 1) % rx.length] : "ArrowLeft" === xx.key || "ArrowUp" === xx.key ? hx = rx[(Kx - 1 + rx.length) % rx.length] : "Home" === xx.key ? hx = rx[0] : "End" === xx.key && (hx = rx[rx.length - 1]), hx && (xx.preventDefault(), hx.focus(), hx.click())
      }(0, rx.useEffect)((() => {
        var xx;
        Dx > Qx.current && !ix && (Qx.current = Dx, null === (xx = jx.current) || void 0 === xx || xx.focus())
      }), [Dx, ix]);
      const lx = "self" === Wx,
        ex = null !== (Hx = null === ux || void 0 === ux ? void 0 : ux.name) && void 0 !== Hx ? Hx : null,
        px = "error" === ax.status ? ax.error : null,
        Ex = "store:giftRecipientLookupFailed" === px;
      return (0, ox.jsxs)("div", {
        className: hx()("StoreRecipientStrip", {
          StoreRecipientStripDisabled: ix,
          StoreRecipientStripNoChips: !Mx
        }),
        children: [(0, ox.jsx)("span", {
          className: "StoreRecipientLabel",
          "aria-hidden": !0,
          children: Xx("store:buyingFor")
        }), (0, ox.jsxs)("div", {
          ref: Nx,
          className: "StoreRecipientRadios",
          role: "radiogroup",
          "aria-label": Xx("store:whoIsItFor"),
          children: [(0, ox.jsxs)("div", {
            role: "radio",
            "data-pad-focusable": !0,
            "aria-checked": lx,
            tabIndex: ix || !lx && null !== ex ? -1 : 0,
            className: hx()("StoreRecipientMe", {
              StoreRecipientChecked: lx
            }),
            onClick: () => {
              ix || mx()
            },
            onKeyDown: nx,
            children: [(0, ox.jsx)(Jx.e, {
              name: "user"
            }), " ", Xx("store:me")]
          }), Mx && (0, ox.jsx)("div", {
            className: "StoreRecipientChips",
            children: dx.map((xx => {
              const Hx = xx === ux;
              return (0, ox.jsx)("div", {
                role: "radio",
                "data-pad-focusable": !0,
                "aria-checked": Hx,
                tabIndex: !ix && Hx ? 0 : -1,
                title: xx.name,
                className: hx()("StoreRecipientChip", {
                  StoreRecipientChecked: Hx
                }),
                onClick: () => {
                  ix || function(xx) {
                    "gift" !== Wx && (0, PH.reportAnalyticsClick)({
                      id: "store.mode",
                      value: "gift"
                    }), Kx.choose(xx.name, xx.kind)
                  }(xx)
                },
                onKeyDown: nx,
                children: (0, ox.jsx)(gt.g, {
                  playerSocialPreview: kt(xx, Hx ? Px : null),
                  opensProfileCard: !1,
                  isFriend: null !== xx.friend,
                  hideFriendBadge: !0,
                  showLocation: null !== xx.friend,
                  status: null === xx.friend ? null : void 0,
                  trailing: Hx ? (0, ox.jsx)(yt, {
                    pending: "pending" === ax.status
                  }) : void 0
                })
              }, xx.name)
            }))
          })]
        }), (0, ox.jsxs)("div", {
          className: hx()("StoreRecipientSearch", {
            StoreRecipientChecked: Gx,
            StoreRecipientSearchPulse: Dx > 0 && !Gx,
            StoreRecipientSearchError: null !== px && !Ex
          }),
          onClick: () => {
            var xx;
            null === (xx = jx.current) || void 0 === xx || xx.focus()
          },
          children: [Gx && "found" === ax.status && Px && (0, ox.jsx)(Ct, {
            cosmetics: Px
          }), !(Gx && "found" === ax.status && Px) && (0, ox.jsx)(Jx.e, {
            name: "magnifying-glass",
            className: "StoreRecipientSearchIcon"
          }), (0, ox.jsx)(zx.b, {
            className: "StoreRecipientSearchInput",
            domRef: jx,
            placeholderText: Xx("store:searchName"),
            defaultValue: bx,
            maxLength: sx.h,
            onValueChange: function(xx) {
              "gift" !== Wx && xx.trim() && (0, PH.reportAnalyticsClick)({
                id: "store.mode",
                value: "gift"
              }), Kx.type(xx)
            },
            onEnter: () => {
              var xx;
              const Hx = null === (xx = jx.current) || void 0 === xx ? void 0 : xx.value.trim();
              Hx && Kx.choose(Hx, "typed")
            },
            blurOnEnter: !0
          }), Gx && (0, ox.jsx)(yt, {
            pending: "pending" === ax.status
          }), Gx && (0, ox.jsx)("div", {
            ...(0, Sx.U)({
              disabled: ix
            }),
            "aria-label": Xx("store:clearRecipient"),
            title: Xx("store:clearRecipient"),
            className: "StoreRecipientClear",
            onClick: xx => {
              xx.stopPropagation(), ix || mx()
            },
            children: (0, ox.jsx)(Jx.e, {
              name: "xmark"
            })
          })]
        }, Dx), px && (0, ox.jsx)("div", {
          className: hx()("StoreRecipientPopover", {
            StoreRecipientPopoverSoft: Ex
          }),
          role: "status",
          children: Xx(px)
        })]
      })
    }
    var xS = Ox(36020),
      HS = Ox(1906),
      OS = Ox(5169),
      rS = Ox(4607),
      KS = Ox(5278),
      hS = Ox(36025),
      cS = Ox(5200),
      JS = Ox(3926);
    const tS = {
      cape: Ex.d.cape
    };

    function SS(xx) {
      var Hx, Ox;
      let {
        wearer: Kx,
        active: Jx,
        tryOn: tx = tS,
        framing: Sx = "store",
        glow: Dx = !0,
        turnable: ix = !1,
        className: Xx
      } = xx;
      const {
        t: Ix
      } = (0, cx.D)(), jx = (0, rx.useRef)(null), [Nx] = (0, rx.useState)(Lt.j), Ax = function(xx) {
        const [Hx, Ox] = (0, rx.useState)(!1);
        return (0, rx.useEffect)((() => {
          const Hx = new IntersectionObserver((xx => {
            Ox(xx[xx.length - 1].isIntersecting)
          }));
          return Hx.observe(xx.current), () => {
            Hx.disconnect()
          }
        }), [xx]), Hx
      }(jx), fx = (0, cS.c)("storeRank"), Tx = null !== (Hx = Kx.name) && void 0 !== Hx ? Hx : Ix(Kx.gift ? "store:hyperWearerFriend" : "store:hyperWearerYou"), ax = null !== (Ox = Kx.cosmetics) && void 0 !== Ox ? Ox : {}, Px = `${Tx}|${JSON.stringify(ax)}`, zx = Jx && Ax && !Nx && !fx, [Wx, Yx] = (0, rx.useState)(null);
      zx || null === Wx || Yx(null);
      const Fx = zx && Wx === Px;
      return (0, ox.jsxs)("div", {
        ref: jx,
        className: hx()("HyperRankStage", Xx, {
          HyperRankStageDrawn: Fx
        }),
        children: [Dx && (0, ox.jsx)("div", {
          className: "HyperRankStageGlow"
        }), (0, ox.jsx)(Rx.b, {
          className: "HyperRankStageStandIn"
        }), zx && (0, ox.jsx)(DS, {
          name: Tx,
          cosmetics: ax,
          tryOn: tx,
          framing: Sx,
          turnable: ix,
          onDrawn: () => {
            Yx(Px)
          }
        }, Px), (0, ox.jsx)("div", {
          className: "HyperRankStageFloor"
        })]
      })
    }

    function DS(xx) {
      let {
        name: Hx,
        cosmetics: Ox,
        tryOn: Kx,
        framing: cx,
        turnable: Jx,
        onDrawn: tx
      } = xx;
      const Sx = (0, rx.useRef)(null),
        Dx = (0, rx.useRef)(0),
        ix = (0, rx.useRef)(null),
        Xx = (0, rx.useMemo)((() => {
          var xx;
          return {
            name: Hx,
            ranks: [Ex.d.rank],
            nameColour: null !== (xx = Ox.nameColour) && void 0 !== xx ? xx : Bt.b
          }
        }), [Hx, Ox.nameColour]),
        Ix = xx => {
          var Hx;
          (null === (Hx = ix.current) || void 0 === Hx ? void 0 : Hx.pointerId) === xx.pointerId && (ix.current = null)
        },
        jx = Jx ? {
          onPointerDown: xx => {
            0 === xx.button && (ix.current = {
              pointerId: xx.pointerId,
              x: xx.clientX
            }, xx.currentTarget.setPointerCapture(xx.pointerId))
          },
          onPointerMove: xx => {
            var Hx;
            const Ox = ix.current;
            (null === Ox || void 0 === Ox ? void 0 : Ox.pointerId) === xx.pointerId && (Dx.current -= (xx.clientX - Ox.x) * hS.c, Ox.x = xx.clientX, null === (Hx = Sx.current) || void 0 === Hx || Hx.turnCamera(Dx.current))
          },
          onPointerUp: Ix,
          onPointerCancel: Ix
        } : {};
      return (0, ox.jsx)("div", {
        className: hx()("HyperRankStageLive", {
          HyperRankStageTurnable: Jx
        }),
        ...jx,
        children: (0, ox.jsx)(rx.Suspense, {
          fallback: null,
          children: (0, ox.jsx)(JS.b, {
            ref: Sx,
            owner: "storeRank",
            framing: cx,
            forcedCosmetics: Kx,
            nametag: Xx,
            onReady: () => {
              var xx;
              null === (xx = Sx.current) || void 0 === xx || xx.setAllCosmetics(Ox)
            },
            onDrawn: tx
          })
        })
      })
    }
    var oS = Ox(36029);
    const iS = ["snowmanSet", "skis", "reindeerPet"];

    function XS() {
      const xx = (0, oS.g)(Date.now()),
        Hx = {};
      let Ox = 0;
      for (const Kx of xx.tiers) {
        const xx = Kx.hyper;
        var rx;
        if ("cosmetic" === (null === xx || void 0 === xx ? void 0 : xx.kind) && iS.includes(xx.id)) Object.assign(Hx, null === (rx = (0, KS.s)(xx)) || void 0 === rx ? void 0 : rx.cosmetics), Ox++
      }
      return Ox < iS.length && console.warn(`Hyper Rank's page wears ${Ox} of its ${iS.length} rewards: ${xx.seasonId} lacks the others`), {
        ...Hx,
        cape: Ex.d.cape
      }
    }

    function IS(xx) {
      let {
        wearer: Hx
      } = xx;
      const Ox = (0, rx.useMemo)(XS, []);
      return (0, ox.jsx)(SS, {
        className: "HyperRankShowcase",
        wearer: Hx,
        active: !0,
        tryOn: Ox,
        framing: "showcase",
        glow: !1,
        turnable: !0
      })
    }
    var jS = Ox(3279);
    const NS = Ox.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function AS() {
      (0, jS.h)(NS, {
        lowPriority: !1
      })
    }

    function fS() {
      const {
        t: xx
      } = (0, cx.D)(), [Hx, Ox] = (0, rx.useState)("starting"), Kx = (0, rx.useRef)(null), hx = (0, DO.d)(), tx = (0, rx.useRef)(null), Dx = (0, rx.useCallback)((() => {
        const xx = Kx.current;
        null !== xx.error && xx.load();
        const Hx = xx.play();
        tx.current = Hx, Hx.catch((xx => {
          (0, OS.e)("Failed to play Super Rank video", xx), hx.current && tx.current === Hx && Ox("failed")
        }))
      }), [hx]);
      return (0, rx.useEffect)((() => {
        const xx = Kx.current;
        let Hx;

        function Ox() {
          clearTimeout(Hx), Hx = setTimeout(Dx, 3e3)
        }
        return Dx(), xx.addEventListener("ended", Ox), () => {
          clearTimeout(Hx), xx.removeEventListener("ended", Ox)
        }
      }), [Dx]), (0, ox.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, ox.jsx)("video", {
          ref: Kx,
          src: `${mH.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: NS,
          muted: !0,
          playsInline: !0,
          controls: "playing" === Hx,
          onPlaying: () => {
            Ox("playing")
          },
          onError: () => {
            Ox("failed")
          }
        }), ("failed" === Hx || "loading" === Hx) && (0, ox.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, ox.jsx)(Sx.g, {
            ariaLabel: xx("general:play"),
            loading: "loading" === Hx,
            onClick: () => {
              Ox("loading"), Dx()
            },
            touchPressOn: "pointerup",
            children: (0, ox.jsx)(Jx.e, {
              name: "play"
            })
          })
        })]
      })
    }

    function TS(xx) {
      let {
        tierId: Hx,
        wearer: Ox,
        onBack: rx,
        cta: Kx,
        recipient: Jx,
        afterCta: tx
      } = xx;
      const {
        t: Dx
      } = (0, cx.D)(), ix = "hyper" === (0, Rx.l)(Hx).look;
      return (0, ox.jsxs)("div", {
        className: hx()("StoreSuperRankDetail", {
          StoreHyperRankDetail: ix
        }),
        children: [(0, ox.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, ox.jsx)(Sx.e, {
            className: "StoreDetailBackButton",
            onClick: rx,
            padBack: !0,
            children: Dx("general:back")
          }), (0, ox.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, ox.jsx)(Rx.f, {
              tierId: Hx
            })
          }), Jx]
        }), (0, ox.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [ix && (0, ox.jsx)(IS, {
            wearer: Ox
          }), !ix && (0, ox.jsx)(fS, {}), (0, ox.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [ix && (0, ox.jsx)(oS.c, {}), !ix && (0, ox.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, ox.jsx)(rS.e, {
                tierId: Hx
              })
            }), (0, ox.jsxs)("div", {
              className: "StoreTileActions",
              children: [Kx, tx]
            })]
          })]
        })]
      })
    }
    var aS = Ox(36035);

    function PS() {
      const {
        t: xx
      } = (0, cx.D)();
      return (0, ox.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, ox.jsxs)("li", {
          children: [(0, ox.jsx)(Jx.e, {
            name: "check"
          }), (0, ox.jsx)(xS.f, {
            text: xx("store:colourfulNames")
          })]
        }), (0, ox.jsxs)("li", {
          children: [(0, ox.jsx)(Jx.e, {
            name: "check"
          }), xx("store:perkCapes")]
        }), (0, ox.jsxs)("li", {
          children: [(0, ox.jsx)(Jx.e, {
            name: "check"
          }), xx("store:perkNoAdverts")]
        }), (0, ox.jsxs)("li", {
          children: [(0, ox.jsx)(Jx.e, {
            name: "check"
          }), xx("store:perkFriends", {
            count: (0, TH.e)(["super"])
          })]
        })]
      })
    }

    function zS(xx, Hx) {
      return 1 === Hx ? xx("store:oneDayLeft") : xx("store:daysLeft", {
        days: Hx
      })
    }

    function WS(xx) {
      let {
        daysLeft: Hx,
        totalDays: Ox,
        urgent: rx
      } = xx;
      const {
        t: Kx
      } = (0, cx.D)(), Jx = Ox > 0 ? Math.min(1, Math.max(.03, Hx / Ox)) : 1;
      return (0, ox.jsxs)("div", {
        className: hx()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: rx
        }),
        children: [(0, ox.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: zS(Kx, Hx)
        }), (0, ox.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, ox.jsx)("i", {
            style: {
              width: 100 * Jx + "%"
            }
          })
        })]
      })
    }

    function YS(xx) {
      var Hx;
      let {
        state: Ox,
        urgent: Kx,
        daysLeft: Jx,
        totalDays: tx,
        recipientHasSuperRank: Sx,
        busy: Dx,
        highlight: ix,
        onOpen: Xx,
        onAct: Ix,
        onNeedRecipient: Nx,
        onLogin: Ax,
        wearer: Tx,
        live: ax,
        onWake: Px
      } = xx;
      const {
        t: zx
      } = (0, cx.D)(), {
        userContext: Wx
      } = (0, jx.b)(), Yx = Date.now(), Fx = (0, Rx.o)(Yx), ux = "hyper" === Fx.look, dx = ux ? void 0 : AS, Gx = (0, xS.l)(Ox), bx = (0, Rx.r)(Yx), {
        days: Mx
      } = bx.product, Qx = zx("store:recipientHasSuperRank", {
        giftDays: Mx
      }), mx = null === (Hx = AH("subscribed" === Ox)) || void 0 === Hx ? void 0 : Hx.text, sx = Gx ? null : (0, Rx.m)(Wx.superRankInfo, Yx), nx = ux && !Gx && "subscribed" !== Ox && "pending" !== Ox && (0, Vx.subscriptionsSold)() && !(0, fx.isMobileApp)(), [lx, ex] = (0, rx.useState)(!0);
      return (0, ox.jsxs)("div", {
        className: hx()("StoreTile StoreSuperRankTile", {
          StoreTileGift: Gx,
          StoreSuperRankTileUrgent: "recharge" === Ox && Kx,
          StoreSuperRankTileWithChip: Sx,
          StoreSuperRankTileGiftReady: "gift" === Ox,
          StoreHyperRankTile: ux
        }),
        ...(0, xS.j)(zx(Fx.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: dx,
        onFocus: dx,
        onPointerMove: xx => {
          !ux || ax || "mouse" !== xx.pointerType || 0 === xx.movementX && 0 === xx.movementY || Px()
        },
        onClick: Xx,
        children: [ux && (0, ox.jsx)(SS, {
          className: "StoreHyperRankTileStage",
          wearer: Tx,
          active: ax
        }), !ux && (0, ox.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${Fx.artUrl})`
          }
        }), Gx && (0, ox.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, ox.jsxs)("div", {
          className: "StoreTileContent",
          children: [Sx && (0, ox.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: Qx,
            children: Qx
          }), (0, ox.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, ox.jsx)(Rx.f, {
              tierId: (0, Ux.i)(Yx).id
            })
          }), Gx && (0, ox.jsx)("div", {
            className: "StoreTilePitch",
            children: zx("store:giftPitch", {
              days: Mx
            })
          }), ux && ("buy" === Ox || "login" === Ox) && null === sx && (0, ox.jsx)("div", {
            className: "StoreTilePitch",
            children: zx("store:hyperHook")
          }), "recharge" === Ox && (0, ox.jsx)(WS, {
            daysLeft: Jx,
            totalDays: tx,
            urgent: Kx
          }), mx && (0, ox.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, ox.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: mx
            })
          }), null !== sx && (0, ox.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, ox.jsx)(Lx, {
              className: "StoreSuperRankDaysLeft",
              until: sx
            })
          }), ux && (0, ox.jsx)(oS.e, {}), !ux && (0, ox.jsx)(PS, {}), (0, ox.jsxs)("div", {
            className: "StoreTileActions",
            children: [nx && (0, ox.jsx)(aS.e, {
              onOfferedChange: ex
            }), (0, HS.g)(bx.product.tierId, Yx) && (0, ox.jsx)(xS.i, {
              state: Ox,
              item: "superRank",
              price: bx.price,
              busy: Dx,
              highlight: ix,
              secondary: nx && lx,
              onAct: Ix,
              onNeedRecipient: Nx,
              onLogin: Ax
            }), "needsRecipient" === Ox && (0, ox.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: zx("store:pickRecipientFirst")
            }), "recharge" === Ox && Kx && (0, ox.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === Jx ? zx("store:endsInOneDay") : zx("store:endsInDays", {
                days: Jx
              })
            })]
          })]
        })]
      })
    }
    var FS = Ox(1889),
      uS = Ox(1789),
      dS = Ox(5157);

    function GS() {
      return (0, ox.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var bS = Ox(1656),
      MS = Ox(1898),
      QS = Ox(36041);

    function mS(xx) {
      let {
        character: Hx,
        drawn: Ox,
        onDrawn: Kx
      } = xx;
      const cx = (0, rx.useRef)(null),
        Jx = (0, QS.d)(Hx);
      return (0, ox.jsx)("div", {
        className: hx()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: Ox
        }),
        children: (0, ox.jsx)(rx.Suspense, {
          fallback: null,
          children: (0, ox.jsx)(JS.b, {
            ref: cx,
            framing: "store",
            turntableFromYaw: Ox ? Jx.yaw : null,
            onReady: () => {
              var xx, Ox;
              null === (xx = cx.current) || void 0 === xx || xx.setOrbit(Jx), null === (Ox = cx.current) || void 0 === Ox || Ox.setAllCosmetics(MS.d[Hx].cosmetics)
            },
            onDrawn: Kx
          })
        })
      })
    }
    var sS = Ox(4585),
      nS = Ox(4541),
      lS = Ox(4548);
    const eS = {
        common: "StoreCharacterCardCommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic"
      },
      pS = new Set(["wildSpirits"]);

    function ES(xx) {
      var Hx;
      let {
        tile: Ox,
        design: Kx,
        canGoLive: tx,
        live: Sx,
        busy: Dx,
        highlight: ix,
        onLiveStart: Xx,
        onLiveEnd: Ix,
        onOpen: jx,
        onAct: Nx,
        onNeedRecipient: Ax,
        onLogin: fx
      } = xx;
      const {
        t: Tx
      } = (0, cx.D)(), {
        pack: ax,
        state: Px
      } = Ox, zx = Yt.d[ax], Wx = (0, Yt.h)(ax), Yx = (0, wt.j)(ax), Fx = Qt.i[Yx], ux = pS.has(Yx), {
        tier: dx
      } = zx, Gx = (0, lS.g)(ax), bx = "legendary" === dx || "mythic" === dx, Mx = (0, rx.useRef)(null);
      (0, bS.e)(Mx, "epic" === dx || bx || ux);
      const [Qx, sx] = (0, rx.useState)(!1);
      return !Sx && Qx && sx(!1), (0, ox.jsxs)("div", {
        ref: Mx,
        className: hx()("StoreCharacterCard", `StoreCharacterCard${Kx}`, eS[dx], {
          StoreCharacterCardOwned: "owned" === Px || "recipientOwns" === Px,
          StoreCharacterCardGift: (0, xS.l)(Px),
          StoreCharacterCardItem: void 0 === Wx
        }),
        onPointerMove: xx => {
          "mouse" !== xx.pointerType || 0 === xx.movementX && 0 === xx.movementY || !tx || Sx || void 0 === Wx || Xx()
        },
        onPointerLeave: Ix,
        children: [(0, ox.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: Fx && (0, ox.jsx)(Fx, {
            simple: !0
          })
        }), bx && (0, ox.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, ox.jsxs)(mx.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, FS.c)({
            kind: "pack",
            pack: ax
          }, Date.now()),
          "data-store-item": ax,
          onClick: xx => {
            (0, uS.b)(xx) && (xx.preventDefault(), jx())
          },
          children: [(0, ox.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, ox.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, ox.jsx)("div", {
              className: hx()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: Qx
              }),
              style: {
                backgroundImage: `url(${(0,wt.q)(ax)})`
              }
            }), Sx && void 0 !== Wx && (0, ox.jsx)(mS, {
              character: Wx,
              drawn: Qx,
              onDrawn: () => {
                sx(!0)
              }
            })]
          }), (0, ox.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (Hx = zx.displayName) && void 0 !== Hx ? Hx : ax
          }), (0, ox.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, ox.jsx)(sS.d, {
              tier: dx
            }), Gx && (0, ox.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, ox.jsx)(Jx.e, {
                name: "film"
              }), Tx("packPerks:badgeAnimated")]
            })]
          })]
        }), (0, ox.jsx)("div", {
          className: "StoreCharacterScrim"
        }), ux && (0, ox.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, ox.jsx)(GS, {})
        }), (0, ox.jsx)(nS.b, {
          pack: ax,
          iconOnly: !0,
          className: hx()({
            PackAnimatedBadgeBelowOwned: "owned" === Px
          })
        }), "owned" === Px && (0, ox.jsx)("span", {
          className: "StoreCharacterOwned",
          title: Tx("general:owned"),
          "aria-label": Tx("general:owned"),
          children: (0, ox.jsx)(Jx.e, {
            name: "check"
          })
        }), (0, ox.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, ox.jsx)(xS.i, {
            state: Px,
            item: ax,
            price: (0, Ft.f)(ax),
            busy: Dx,
            highlight: ix,
            onAct: Nx,
            onNeedRecipient: Ax,
            onLogin: fx
          })
        })]
      })
    }

    function RS(xx) {
      let {
        tiles: Hx,
        busy: Ox,
        highlightItem: Kx,
        onOpen: hx,
        onAct: cx,
        onNeedRecipient: Jx,
        onLogin: tx,
        livePack: Sx,
        setLivePack: Dx
      } = xx;
      const ix = (0, dS.s)("storeCharacterCardFoil"),
        Xx = (0, dS.s)("storeCharacterCardSpotlight"),
        Ix = ix ? "Foil" : Xx ? "Spotlight" : "Showcase",
        [jx] = (0, rx.useState)(Lt.j);
      return (0, ox.jsx)("div", {
        className: "StoreCharacterGrid",
        children: Hx.map((xx => (0, ox.jsx)(ES, {
          tile: xx,
          design: Ix,
          canGoLive: !jx,
          live: Sx === xx.pack,
          busy: Ox,
          highlight: Kx === xx.pack,
          onLiveStart: () => {
            Dx(xx.pack)
          },
          onLiveEnd: () => {
            Dx((Hx => Hx === xx.pack ? null : Hx))
          },
          onOpen: () => {
            hx(xx.pack)
          },
          onAct: () => {
            cx(xx.pack)
          },
          onNeedRecipient: Jx,
          onLogin: () => {
            tx(xx.pack)
          }
        }, xx.pack)))
      })
    }
    var US = Ox(36049);

    function qS(xx) {
      let {
        title: Hx
      } = xx;
      return (0, ox.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, ox.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: Hx
        })
      })
    }

    function LS(xx) {
      let {
        mountAtOnce: Hx,
        children: Ox
      } = xx;
      const Kx = (0, rx.useRef)(null),
        [hx, cx] = (0, rx.useState)(Hx),
        Jx = (0, US.c)();
      return (0, rx.useLayoutEffect)((() => {
        const xx = Kx.current;
        xx && xx.getBoundingClientRect().top < xx.parentElement.getBoundingClientRect().bottom && cx(!0)
      }), []), hx || Jx ? (0, ox.jsx)(ox.Fragment, {
        children: Ox
      }) : (0, ox.jsx)("div", {
        ref: Kx
      })
    }

    function VS(xx) {
      let {
        layout: Hx,
        mountAtOnce: Ox,
        bundleGift: Kx,
        superRankTotalDays: hx,
        busy: Jx,
        highlightItem: tx,
        onOpen: Sx,
        onAct: Dx,
        onNeedRecipient: ix,
        onLogin: Xx,
        dailyDropTile: Ix,
        dealBanner: jx,
        rankWearer: Nx
      } = xx;
      const {
        t: Ax
      } = (0, cx.D)(), fx = Hx.packs.filter((xx => void 0 === (0, Yt.h)(xx.pack) && !(0, Yt.o)(xx.pack))), Tx = Hx.packs.filter((xx => void 0 !== (0, Yt.h)(xx.pack))), ax = Hx.packs.filter((xx => (0, Yt.o)(xx.pack))), [Px, zx] = (0, rx.useState)(null), [Wx, Yx] = (0, rx.useState)(!1), {
        gameState: ux
      } = (0, Fx.k)(["gameState"]), dx = null === Px && (Wx || "inGame" === ux);
      return (0, ox.jsxs)(ox.Fragment, {
        children: [(0, ox.jsx)(iH.c, {
          className: "StoreSuperGems",
          gift: Kx,
          highlightSku: tx,
          leadingTile: Ix,
          afterLeadingTile: jx
        }), null !== Hx.superRank && (0, ox.jsxs)(ox.Fragment, {
          children: [(0, ox.jsx)(qS, {
            title: Ax("store:rank")
          }), (0, ox.jsx)(YS, {
            state: Hx.superRank.state,
            urgent: Hx.superRank.urgent,
            daysLeft: Hx.superRankDaysLeft,
            totalDays: hx,
            recipientHasSuperRank: Hx.recipientHasSuperRank,
            wearer: Nx,
            live: dx,
            onWake: () => {
              Yx(!0)
            },
            busy: Jx,
            highlight: "superRank" === tx,
            onOpen: () => {
              Sx("superRank")
            },
            onAct: () => {
              Dx("superRank")
            },
            onNeedRecipient: ix,
            onLogin: () => {
              Xx("superRank")
            }
          })]
        }), (0, ox.jsxs)(LS, {
          mountAtOnce: Ox,
          children: [(0, ox.jsx)(qS, {
            title: Ax("store:bundles")
          }), (0, ox.jsx)("div", {
            className: "StorePackGrid",
            children: fx.map((xx => (0, ox.jsx)(xS.b, {
              pack: xx.pack,
              state: xx.state,
              busy: Jx,
              onOpen: () => {
                Sx(xx.pack)
              },
              onAct: () => {
                Dx(xx.pack)
              },
              onNeedRecipient: ix,
              onLogin: () => {
                Xx(xx.pack)
              }
            }, xx.pack)))
          }), (0, ox.jsxs)(LS, {
            mountAtOnce: Ox,
            children: [(0, ox.jsx)(qS, {
              title: Ax("store:characters")
            }), (0, ox.jsx)(RS, {
              tiles: Tx,
              busy: Jx,
              highlightItem: tx,
              onOpen: Sx,
              onAct: Dx,
              onNeedRecipient: ix,
              onLogin: Xx,
              livePack: Px,
              setLivePack: zx
            }), ax.length > 0 && (0, ox.jsxs)(ox.Fragment, {
              children: [(0, ox.jsx)(qS, {
                title: Ax("store:premiumItems")
              }), (0, ox.jsx)(RS, {
                tiles: ax,
                busy: Jx,
                highlightItem: tx,
                onOpen: Sx,
                onAct: Dx,
                onNeedRecipient: ix,
                onLogin: Xx,
                livePack: Px,
                setLivePack: zx
              })]
            })]
          })]
        })]
      })
    }

    function wS(xx) {
      let {
        giftName: Hx,
        onChooseRecipient: Ox
      } = xx;
      const {
        t: rx
      } = (0, cx.D)();
      return Hx ? (0, ox.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: rx("store:giftFor", {
          name: Hx
        }),
        children: [nt.c, " ", rx("store:giftFor", {
          name: Hx
        })]
      }) : (0, ox.jsxs)("div", {
        ...(0, Sx.U)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: Ox,
        children: [nt.c, " ", rx("store:chooseRecipient")]
      })
    }

    function BS(xx) {
      return (0, Ux.c)(Date.now()) ? (0, ox.jsx)(gS, {
        ...xx
      }) : (0, ox.jsx)(ZS, {
        ...xx
      })
    }

    function ZS(xx) {
      let {
        state: Hx,
        wearer: Ox,
        mode: rx,
        giftName: Kx,
        busy: hx,
        highlight: Jx,
        purchaseError: tx,
        onBack: Sx,
        onChooseRecipient: Dx,
        onAct: ix,
        onLogin: Xx
      } = xx;
      const {
        t: Ix
      } = (0, cx.D)(), jx = AH("gift" !== rx);
      return (0, ox.jsx)(TS, {
        tierId: Ex.s.id,
        wearer: Ox,
        onBack: Sx,
        recipient: "gift" === rx && (0, ox.jsx)(wS, {
          giftName: Kx,
          onChooseRecipient: Dx
        }),
        cta: (0, ox.jsx)(xS.i, {
          state: Hx,
          item: "superRank",
          price: (0, Rx.r)(Date.now()).price,
          busy: hx,
          highlight: Jx,
          onAct: ix,
          onNeedRecipient: Dx,
          onLogin: Xx
        }),
        afterCta: (0, ox.jsxs)(ox.Fragment, {
          children: [jx && (0, ox.jsx)("span", {
            className: "StoreTileNote",
            children: jx.text
          }), (null === jx || void 0 === jx ? void 0 : jx.manageUrl) && (0, ox.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: jx.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            children: Ix("payments:manageSubscription")
          }), tx && (0, ox.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: Ix(tx)
          })]
        })
      })
    }

    function gS(xx) {
      let {
        state: Hx,
        daysLeft: Ox,
        wearer: Kx,
        mode: hx,
        giftName: Jx,
        busy: tx,
        highlight: Sx,
        purchaseError: Dx,
        onBack: ix,
        onChooseRecipient: Xx,
        onAct: Ix,
        onLogin: Nx
      } = xx;
      const {
        t: Ax
      } = (0, cx.D)(), {
        userContext: fx
      } = (0, jx.b)(), Tx = Date.now(), ax = "gift" !== hx, Px = ax && "subscribed" === Hx, zx = ax ? (0, Rx.m)(fx.superRankInfo, Tx) : null, Wx = ax && !Px && "pending" !== Hx && (0, Vx.subscriptionsSold)(), [Yx, Fx] = (0, rx.useState)(!0);
      return (0, ox.jsx)(TS, {
        tierId: Ex.d.id,
        wearer: Kx,
        onBack: ix,
        recipient: !ax && (0, ox.jsx)(wS, {
          giftName: Jx,
          onChooseRecipient: Xx
        }),
        cta: (0, ox.jsxs)(ox.Fragment, {
          children: [null !== zx && (0, ox.jsx)(Lx, {
            className: "StoreTileNote StoreDetailNote",
            until: zx
          }), "recharge" === Hx && Ox > 0 && (0, ox.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: zS(Ax, Ox)
          }), Wx && (0, ox.jsx)(aS.e, {
            onOfferedChange: Fx
          }), ax && (0, ox.jsx)(IH, {
            showing: !0
          }), !Px && (0, HS.g)(Ex.d.id, Tx) && (0, ox.jsx)(xS.i, {
            state: Hx,
            item: "superRank",
            price: (0, Rx.r)(Tx).price,
            busy: tx,
            highlight: Sx,
            secondary: Wx && Yx,
            onAct: Ix,
            onNeedRecipient: Xx,
            onLogin: Nx
          })]
        }),
        afterCta: Dx && (0, ox.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: Ax(Dx)
        })
      })
    }

    function CS() {}

    function kS() {
      const {
        userContext: xx
      } = (0, jx.b)();
      return "true" === new URLSearchParams(window.location.search).get("tempSubscription") && xx.playerHasRank("developer") ? (0, ox.jsx)("div", {
        className: "StoreTempSubscribe",
        children: (0, ox.jsx)(aS.e, {
          onOfferedChange: CS
        })
      }) : null
    }
    var yS = Ox(3811);

    function vS(xx) {
      let {
        state: Hx,
        view: Ox,
        claiming: Kx,
        onOpen: Jx
      } = xx;
      const {
        t: Dx
      } = (0, cx.D)(), ix = (0, rx.useRef)(null), Xx = "ready" === Ox.kind;
      return (0, bS.e)(ix, Xx), (0, ox.jsxs)("div", {
        ref: ix,
        className: hx()("DailyDropTile", {
          DailyDropTileReady: Xx
        }),
        children: [Xx && (0, ox.jsx)(tx.e, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, ox.jsx)("div", {
          className: "DailyDropTileTitle",
          children: Dx("dailyDrop:name")
        }), (0, ox.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, ox.jsx)(yS.b, {
            className: "DailyDropTileBlock"
          }), (0, ox.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, ox.jsx)("span", {
              children: Dx("dailyDrop:basicItems")
            }), " ", (0, ox.jsx)("span", {
              children: Dx("dailyDrop:collected", {
                count: Hx.collected.length,
                total: Hx.total
              })
            })]
          })]
        }), "ready" === Ox.kind && (0, ox.jsx)(Sx.l, {
          className: "DailyDropTileOpen",
          onClick: Jx,
          loading: Kx,
          children: Dx("dailyDrop:open")
        }), "waiting" === Ox.kind && (0, ox.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: Dx("dailyDrop:nextIn", {
            count: Ox.hours
          })
        })]
      })
    }
    var xD = Ox(3316);
    const HD = Math.PI / 180;

    function OD(xx) {
      return xx / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function rD(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const rx = (xx / (2 * Math.PI / Ox) % Ox + Ox) % Ox;
      let Kx = null,
        hx = 1 / 0;
      for (let cx = 0; cx < Ox; cx++) {
        if (!Hx[cx]) continue;
        const xx = Math.abs(cx - rx),
          Jx = Math.min(xx, Ox - xx);
        Jx < hx && (Kx = cx, hx = Jx)
      }
      return Kx
    }

    function KD(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const rx = rD(xx, Hx, Ox);
      if (null === rx) return xx;
      const Kx = OD(rx, Ox) - xx;
      return xx + Kx - 2 * Math.PI * Math.round(Kx / (2 * Math.PI))
    }
    const hD = 32;

    function cD(xx) {
      if (0 === xx.width || 0 === xx.height) return !0;
      const Hx = document.createElement("canvas");
      Hx.width = hD, Hx.height = hD;
      const Ox = Hx.getContext("2d", {
        willReadFrequently: !0
      });
      if (!Ox) return !0;
      Ox.drawImage(xx, 0, 0, hD, hD);
      const {
        data: rx
      } = Ox.getImageData(0, 0, hD, hD);
      for (let Kx = 3; Kx < rx.length; Kx += 4)
        if (rx[Kx] > 0) return !1;
      return !0
    }

    function JD(xx) {
      xx.width = 0, xx.height = 0
    }

    function tD() {
      return "hidden" === document.visibilityState
    }
    async function SD(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (tD() ? new Promise((xx => {
          const Hx = () => {
            tD() || (document.removeEventListener("visibilitychange", Hx), xx())
          };
          document.addEventListener("visibilitychange", Hx)
        })) : Promise.resolve());
        const Ox = Math.min(Hx(), 1e3);
        if (Ox <= 0) return null;
        const rx = await xx.captureFrame(Ox);
        if (null !== rx || !tD()) return null !== rx && cD(rx) ? (JD(rx), null) : rx
      }
    }
    async function DD(xx, Hx) {
      const Ox = performance.now();
      let rx = 0,
        Kx = tD() ? Ox : null;
      const hx = () => {
          tD() ? Kx ??= performance.now() : null !== Kx && (rx += performance.now() - Kx, Kx = null)
        },
        cx = () => {
          const xx = performance.now();
          return 3e3 - (xx - Ox - rx - (null === Kx ? 0 : xx - Kx))
        };
      document.addEventListener("visibilitychange", hx);
      try {
        let Ox = await SD(xx);
        for (; null === Ox && Hx() && cx() > 0;) Ox = await SD(xx, cx);
        return Ox
      } finally {
        document.removeEventListener("visibilitychange", hx)
      }
    }

    function oD(xx) {
      let {
        cosmetics: Hx
      } = xx;
      return (0, ox.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, ox.jsx)(Zt.b, {
          cosmetics: Hx
        })
      })
    }

    function iD(xx) {
      let {
        worn: Hx,
        sH: Ox,
        nH: Kx,
        prompting: tx,
        className: Sx
      } = xx;
      const {
        t: Dx
      } = (0, cx.D)(), ix = (0, rx.useRef)(null), [Xx, Ix] = (0, rx.useState)(null), [jx, Nx] = (0, rx.useState)(!1), [Ax, fx] = (0, rx.useState)(!1), Tx = (0, rx.useRef)([]), ax = (0, rx.useRef)(null), Px = (0, rx.useRef)(0), zx = (0, rx.useRef)(null), Yx = (0, rx.useRef)(!0), Fx = (0, rx.useCallback)((() => {
        const xx = ax.current,
          Hx = Tx.current,
          Ox = rD(Px.current, Hx),
          rx = null === Ox ? null : Hx[Ox],
          Kx = null === xx || void 0 === xx ? void 0 : xx.getContext("2d");
        xx && rx && Kx && (xx.width === rx.width && xx.height === rx.height || (xx.width = rx.width, xx.height = rx.height), Kx.clearRect(0, 0, xx.width, xx.height), Kx.drawImage(rx, 0, 0))
      }), []);
      async function ux(xx, Hx) {
        const Ox = performance.now(),
          rx = () => ix.current === xx;
        let Kx = 0;
        for (const hx of function() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const Hx = [],
              Ox = new Set;
            for (let rx = xx / 2; rx >= 1 && Number.isInteger(rx); rx /= 2)
              for (let Kx = 0; Kx < xx; Kx += rx) Ox.has(Kx) || (Ox.add(Kx), Hx.push(Kx));
            for (let rx = 0; rx < xx; rx++) Ox.has(rx) || Hx.push(rx);
            return Hx
          }()) {
          if (!rx()) break;
          xx.turnCamera(OD(hx));
          const Ox = 0 === hx ? await DD(Hx, rx) : await SD(Hx);
          if (!rx()) {
            null !== Ox && JD(Ox);
            break
          }
          if (null !== Ox) Tx.current[hx] = Ox, Kx++, 0 === hx && Ix("stills");
          else if (0 === hx) break
        }
        Kx > 0 && console.info(`Lucky Skin Block's Before: ${Kx} stills in ${Math.round(performance.now()-Ox)} ms`)
      }

      function dx(xx) {
        var Hx, Ox;
        (null === (Hx = zx.current) || void 0 === Hx ? void 0 : Hx.pointerId) === xx.pointerId && (zx.current = null, Yx.current || (Px.current = KD(Px.current, Tx.current), Fx(), null === (Ox = ix.current) || void 0 === Ox || Ox.turnCamera(Px.current)))
      }(0, rx.useEffect)((() => {
        "stills" === Xx && Fx()
      }), [Xx, Fx]), (0, rx.useEffect)((() => () => {
        for (const xx of Tx.current) xx && JD(xx);
        Tx.current = []
      }), []);
      const Gx = tx && !Ax,
        bx = Gx ? {
          onPointerDown: xx => {
            null === zx.current && (xx.currentTarget.setPointerCapture(xx.pointerId), zx.current = {
              pointerId: xx.pointerId,
              startX: xx.clientX,
              startTurn: Px.current
            })
          },
          onPointerMove: xx => {
            const Hx = zx.current;
            var Ox;
            null !== Hx && Hx.pointerId === xx.pointerId && (Px.current = Hx.startTurn - (xx.clientX - Hx.startX) * HD, Fx(), Yx.current || null === (Ox = ix.current) || void 0 === Ox || Ox.turnCamera(Px.current))
          },
          onPointerUp: dx,
          onPointerCancel: dx
        } : {};
      return (0, ox.jsxs)("div", {
        className: hx()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: Gx
        }, Sx),
        children: [(0, ox.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, ox.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            ...bx,
            children: ["stills" === Xx && (0, ox.jsx)("canvas", {
              ref: ax,
              className: "DailyDropRevealBeforeStill"
            }), "head" === Xx && (0, ox.jsx)(oD, {
              cosmetics: Hx
            }), null === Xx && (0, ox.jsx)(Wx.c, {})]
          }), (0, ox.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Dx("dailyDrop:before")
          })]
        }), (0, ox.jsx)(Jx.e, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, ox.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, ox.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            children: [(0, ox.jsx)("div", {
              className: hx()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: jx
              }),
              children: (0, ox.jsx)(rx.Suspense, {
                fallback: null,
                children: (0, ox.jsx)(JS.b, {
                  onNoWebGl: () => {
                    Ix("head"), fx(!0)
                  },
                  ref: ix,
                  onReady: () => {
                    var xx, Ox;
                    null === (xx = ix.current) || void 0 === xx || xx.resetCamera(), null === (Ox = ix.current) || void 0 === Ox || Ox.setAllCosmetics(Hx)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const xx = ix.current;
                        if (!xx) return;
                        const Hx = xx.getDevTools();
                        try {
                          Hx && await ux(xx, Hx)
                        } catch (hx) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", hx)
                        } finally {
                          Yx.current = !1
                        }
                        if (ix.current !== xx) return;
                        Tx.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, XO.r)("daily_drop.before_head", "no_front_still"), Ix("head")), null === zx.current && (Px.current = KD(Px.current, Tx.current)), xx.turnCamera(Px.current), Fx(), xx.updateCosmetic(Ox, Kx);
                        const rx = new Promise((xx => {
                          setTimeout(xx, 1e4)
                        }));
                        await Promise.race([xx.ensureReadyForCapture(Ox), rx]).catch((xx => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", xx)
                        })), ix.current === xx && Nx(!0)
                      }()
                    }))
                  }
                })
              })
            }), Ax && (Gc.V.includes(Ox) ? (0, ox.jsx)(oD, {
              cosmetics: {
                ...Hx,
                [Ox]: Kx
              }
            }) : (0, ox.jsx)("img", {
              className: "DailyDropRevealAfterPiece",
              src: `/textures/charSkins/previews/${(0,xD.f)(Ox,Kx).previewTex}.png`,
              alt: "",
              draggable: !1
            })), !jx && !Ax && (0, ox.jsx)(Wx.c, {}), (0, ox.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...bx
            })]
          }), (0, ox.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Dx("dailyDrop:after")
          })]
        })]
      })
    }
    const XD = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      ID = {
        opening: 900,
        shrinking: 700
      };

    function jD(xx) {
      let {
        drop: Hx,
        onClose: Ox
      } = xx;
      const {
        t: Kx
      } = (0, cx.D)(), {
        userContext: tx
      } = (0, jx.b)(), {
        state: Dx,
        view: ix
      } = (0, XO.w)(), [Xx, Ix] = (0, rx.useState)("closed"), [Nx] = (0, rx.useState)((() => ({
        ...tx.getPlayerCosmetics()
      }))), [Ax] = (0, rx.useState)((() => (0, XO.g)(Hx, Nx))), [fx, Tx] = (0, rx.useState)(!1), [ax, Px] = (0, rx.useState)(!1), [zx] = (0, rx.useState)((() => null === Dx ? Promise.resolve(null) : fO(Dx))), [Wx, Yx] = (0, rx.useState)(null), ux = (0, DO.d)(), {
        gameState: dx
      } = (0, Fx.k)(["gameState"]);
      async function Gx() {
        const xx = await zx;
        ux.current && (null === xx ? (Ox(), async function(xx) {
          let Hx = null;
          try {
            const Ox = await AO();
            null === xx || xx.remindersOn || null !== NO.g.getItem(Ox) || (Hx = Ox)
          } catch (rx) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", rx)
          }
          if (null === Hx) return void await (0, IO.g)("dailyDrop");
          const Ox = Hx;
          await (0, IO.g)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              NO.g.setItem(Ox, !0), aO(null)
            }
          })
        }(Dx)) : ((0, IO.c)(), Yx(xx), Ix("remind")))
      }

      function bx(xx) {
        null !== Wx && function(xx, Hx) {
          NO.g.setItem(xx.askedKey, !0), (0, SO.l)(), (0, XO.r)("daily_drop.remind", Hx ? "yes" : "no"), Hx && aO(xx.requester)
        }(Wx, xx), Ox()
      }(0, rx.useEffect)((() => {
        (0, XO.r)("daily_drop.reveal_step", Xx)
      }), [Xx]), (0, rx.useEffect)((() => {
        const xx = ID[Xx];
        if (void 0 === xx) return;
        const Hx = setTimeout((() => {
          Ix(XD[Xx])
        }), xx);
        return () => {
          clearTimeout(Hx)
        }
      }), [Xx]);
      const Mx = Kx(`dailyDrop:kind_${Ax.sH}`),
        Qx = Dx && Kx("dailyDrop:collected", {
          count: Dx.collected.length,
          total: Dx.total
        }),
        mx = "revealed" === Xx || "shrinking" === Xx,
        sx = "equip" !== Xx && "remind" !== Xx;
      return (0, ox.jsx)(xc.e, {
        className: "DailyDropRevealScreen",
        close: "remind" === Xx ? () => {
          bx(!1)
        } : Ox,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, ox.jsxs)("div", {
          className: hx()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === Xx,
            DailyDropRevealShrinking: "shrinking" === Xx,
            DailyDropRevealFiguresShown: "shrinking" === Xx || "equip" === Xx || "remind" === Xx
          }),
          children: [(0, ox.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, ox.jsx)(iD, {
              className: "DailyDropRevealStageFigures",
              worn: Nx,
              sH: Ax.sH,
              nH: Ax.nH,
              prompting: !sx
            }), ("closed" === Xx || "opening" === Xx) && (0, ox.jsx)(yS.b, {
              className: "DailyDropRevealBlock",
              open: "opening" === Xx
            }), mx && (0, ox.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, ox.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,xD.f)(Ax.sH,Ax.nH).previewTex}.png`,
                alt: Mx,
                draggable: !1
              })
            })]
          }), sx && (0, ox.jsxs)(ox.Fragment, {
            children: [(0, ox.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, ox.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: mx ? Mx : Kx("dailyDrop:name")
              }), "closed" === Xx && (0, ox.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Kx("dailyDrop:tapToOpen")
              }), "revealed" === Xx && (0, ox.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Kx("dailyDrop:tapToContinue")
              })]
            }), (0, ox.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": Kx("closed" === Xx ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                Ix(XD[Xx])
              }
            })]
          }), "equip" === Xx && (0, ox.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, ox.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Mx
            }), (0, ox.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Kx("dailyDrop:equipQuestion")
            }), (0, ox.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, ox.jsx)(Sx.g, {
                className: "DailyDropRevealButton",
                disabled: fx,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, XO.r)("daily_drop.not_now", Hx), Gx()
                },
                children: Kx("dailyDrop:notNow")
              }), (0, ox.jsx)(Sx.g, {
                className: "DailyDropRevealButton",
                loading: fx,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, XO.r)("daily_drop.equip", Hx), Tx(!0), Px(!1);
                    try {
                      await (0, XO.f)(tx, Ax.sH, Ax.nH)
                    } catch (xx) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", xx), Tx(!1), void Px(!0)
                    }
                    await Gx()
                  }()
                },
                children: Kx("dailyDrop:equip")
              })]
            }), ax && (0, ox.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: Kx("dailyDrop:equipFailed")
            }), !(0, Fx.d)(dx) && (0, ox.jsxs)("button", {
              type: "button",
              className: "DailyDropRevealCustomise",
              disabled: fx,
              onClick: () => {
                var xx;
                (0, XO.r)("daily_drop.customise", Hx), xx = Ax.sH, mO.j.ao(Bh, xx), Fx.b.set({
                  openEverythingMenuName: nH.m.CUSTOMISATION
                }), Ox()
              },
              children: [Kx("dailyDrop:customise"), " ", (0, ox.jsx)(Jx.e, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), Qx && (0, ox.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [Qx, "waiting" === (null === ix || void 0 === ix ? void 0 : ix.kind) && ` \xb7 ${Kx("dailyDrop:nextInInline",{count:ix.hours})}`]
            })]
          }), "remind" === Xx && (0, ox.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, ox.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Kx("dailyDrop:remindTitle")
            }), (0, ox.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Kx("dailyDrop:remindSubtitle")
            }), (0, ox.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, ox.jsx)(Sx.g, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  bx(!1)
                },
                children: Kx("dailyDrop:remindNo")
              }), (0, ox.jsx)(Sx.l, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  bx(!0)
                },
                children: Kx("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function ND(xx, Hx) {
      const {
        t: Ox
      } = (0, cx.D)(), Kx = function(xx, Hx) {
        const {
          state: Ox,
          view: Kx
        } = (0, XO.w)(), [hx, cx] = (0, rx.useState)(!1), [Jx, tx] = (0, rx.useState)(!1), [Sx, Dx] = (0, rx.useState)(null), ox = (0, rx.useRef)(null), ix = (0, rx.useRef)(!1), Xx = Hx && "ready" === (null === Kx || void 0 === Kx ? void 0 : Kx.kind);
        (0, rx.useEffect)((() => {
          xx ? Xx && !ix.current && (ix.current = !0, (0, XO.r)("daily_drop.shown", "tile")) : ix.current = !1
        }), [xx, Xx]), (0, rx.useEffect)((() => {
          xx || (Ax(), tx(!1))
        }), [xx]);
        const Ix = xx && null === Sx && !(0, XO.n)(Kx);
        (0, rx.useEffect)((() => {
          Ix && Fx.b.set({
            openEverythingMenuName: nH.m.CUSTOMISATION
          })
        }), [Ix]);
        const jx = (0, rx.useRef)(!1),
          Nx = (0, rx.useRef)(xx);

        function Ax() {
          null !== ox.current && (ox.current = null, Dx(null))
        }
        return Nx.current = xx, {
          state: Ox,
          view: Kx,
          claiming: hx,
          claimFailed: Jx,
          reveal: Sx,
          open: async function() {
            if (!jx.current) {
              jx.current = !0, cx(!0), tx(!1);
              try {
                const {
                  state: xx,
                  drop: Hx
                } = await (0, XO.c)();
                if (null === xx || null === Hx) return;
                if (!Nx.current) return;
                (0, XO.r)("daily_drop.open", Hx), ox.current = {
                  state: xx,
                  drop: Hx
                }, Dx(ox.current)
              } catch (xx) {
                console.error("Failed to claim the Lucky Skin Block", xx), Nx.current && tx(!0)
              } finally {
                jx.current = !1, cx(!1)
              }
            }
          },
          closeReveal: Ax
        }
      }(xx, Hx);
      return {
        shown: (0, XO.n)(Kx.view) || null !== Kx.reveal,
        tile: Kx.state && Kx.view && (0, ox.jsx)(vS, {
          state: Kx.state,
          view: Kx.view,
          claiming: Kx.claiming,
          onOpen: Kx.open
        }),
        claimFailed: Kx.claimFailed && (0, ox.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: Ox("dailyDrop:claimFailed")
        }),
        reveal: Kx.reveal && (0, ox.jsx)(jD, {
          drop: Kx.reveal.drop,
          onClose: Kx.closeReveal
        })
      }
    }

    function AD(xx) {
      let {
        show: Hx
      } = xx;
      const Ox = ND(Hx, Hx);
      return (0, jH.z)(Hx && Ox.shown, (0, jH.A)(), (xx => {
        (0, XO.r)("daily_drop.store_only_open", xx)
      })), Hx && Ox.shown ? (0, ox.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [Ox.claimFailed, Ox.tile && (0, ox.jsx)("div", {
          className: "StoreDailyDropOnlyTile",
          children: Ox.tile
        }), Ox.reveal]
      }) : null
    }
    var fD = Ox(3825),
      TD = Ox(4471),
      aD = Ox(36053),
      PD = Ox(36064);

    function zD(xx) {
      let {
        view: Hx,
        highlight: Ox,
        scrollSignal: Kx,
        onScrolledIntoView: hx
      } = xx;
      const {
        t: Jx
      } = (0, cx.D)(), {
        purchaseUnderWay: tx,
        notice: Sx,
        needsLogin: Dx,
        buyPack: ix
      } = (0, PD.d)("banner");
      (0, fD.N)(Hx.arm, "banner");
      const Xx = (0, rx.useRef)(null);
      return (0, rx.useEffect)((() => {
        var xx;
        Kx > 0 && (null === (xx = Xx.current) || void 0 === xx || xx.scrollIntoView({
          block: "nearest"
        }), hx())
      }), [Kx]), (0, ox.jsxs)("div", {
        ref: Xx,
        className: "NewPlayerDealBanner",
        children: [(0, ox.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, ox.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: Jx("newPlayerDeal:title")
          }), (0, ox.jsx)(aD.e, {
            endsAt: Hx.endsAt
          })]
        }), (0, ox.jsx)(aD.h, {
          view: Hx,
          needsLogin: Dx,
          busy: tx,
          highlight: Ox,
          onBuy: xx => {
            ix(Hx, xx)
          }
        }), (0, ox.jsx)(TD.h, {
          notice: Sx,
          className: "SmallTextBold NewPlayerDealNotice"
        })]
      })
    }
    Ox(36060);
    var WD = Ox(3579),
      YD = Ox(3828);

    function FD(xx) {
      let {
        wallet: Hx,
        close: Ox
      } = xx;
      const {
        t: rx
      } = (0, cx.D)();
      return (0, ox.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, ox.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, ox.jsx)("span", {
            children: rx("newPlayerDeal:giftable")
          }), (0, ox.jsx)(WD.b, {
            amount: (0, Gt.e)(Hx)
          }), (0, ox.jsx)("span", {
            children: rx("newPlayerDeal:ungiftable")
          }), (0, ox.jsx)(WD.b, {
            amount: Hx.ungiftable
          })]
        }), (0, ox.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: rx("newPlayerDeal:ungiftableWhy")
        }), (0, ox.jsx)(Sx.l, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: Ox,
          children: rx("general:ok")
        })]
      })
    }

    function uD(xx) {
      oH.NotificationProvider.showCustomPopup({
        body: Hx => (0, ox.jsx)(FD, {
          wallet: xx,
          close: Hx
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const dD = {
      kind: "board"
    };
    let GD = !1;

    function bD(xx) {
      return "found" === xx.status || "error" === xx.status && "store:giftRecipientLookupFailed" === xx.error ? xx.name : null
    }(0, jH.s)(cH.prefetchBillingOfferings);
    const MD = (0, rx.memo)((function(xx) {
      var Hx;
      let {
        show: Kx
      } = xx;
      const {
        t: Jx
      } = (0, cx.D)(), {
        userContext: tx
      } = (0, jx.b)(), Sx = (0, Vx.usePurchasesAllowed)(), Dx = tx !== bx.NULL_USER_CONTEXT, ix = Et(tx, Kx), [Xx, Ix] = (0, Ax.e)(), {
        page: Nx,
        urlMode: fx,
        goTo: Tx
      } = (0, Rt.f)(), ax = function(xx) {
        return "superRank" === xx.kind ? "superRank" : "pack" === xx.kind ? xx.pack : null
      }(Nx), {
        openEverythingMenuName: Px,
        gameState: zx
      } = (0, Fx.k)(["openEverythingMenuName", "gameState"]), Wx = null !== Px, Yx = "landingPage" === zx;
      ! function(xx, Hx) {
        const [Kx] = (0, rx.useState)(Lt.j), [hx, cx] = (0, rx.useState)(!1);
        Kx && Hx && !hx && cx(!0);
        const Jx = (0, HK.u)(),
          tx = Kx && hx && xx && !Jx;
        (0, rx.useEffect)((() => {
          if (!tx) return;
          let xx = null,
            Hx = null,
            rx = null;
          const Kx = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, gx.getBillingClient)().purchaseUnderWay,
            hx = () => {
              var Ox;
              null === (Ox = rx) || void 0 === Ox || Ox(), rx = null, null !== xx && (clearTimeout(xx), xx = null), null !== Hx && (clearTimeout(Hx), Hx = null)
            },
            cx = () => {
              (0, Ut.n)(!1), (0, Ut.m)(!1), hx(), xx = setTimeout((() => {
                xx = null, rx = (0, qt.b)((() => {
                  rx = null, Kx() ? cx() : ((0, Ut.n)(!0), Hx = setTimeout((() => {
                    Hx = null, rx = (0, qt.b)((() => {
                      rx = null, Kx() ? cx() : (0, Ut.m)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => Ox(5761))).then((xx => {
                    xx.startBackgroundGameSetup()
                  }), (xx => {
                    console.warn("Background game setup: its chunk failed to load", xx)
                  })))
                }))
              }), 2e3)
            };
          for (const Ox of Vt) window.addEventListener(Ox, cx, {
            capture: !0,
            passive: !0
          });
          return cx(), () => {
            for (const xx of Vt) window.removeEventListener(xx, cx, {
              capture: !0
            });
            hx(), (0, Ut.n)(!1), (0, Ut.m)(!1)
          }
        }), [tx])
      }(Kx && Wx && Yx, "pack" === Nx.kind), (0, rx.useEffect)((() => {
        Wx && (0, cH.prefetchBillingOfferings)()
      }), [Wx]), (0, rx.useEffect)((() => {
        Wx && !Kx && Yx && (0, wt.u)()
      }), [Wx, Kx, Yx]);
      const [ux, dx] = (0, rx.useState)(0), [Gx, Mx] = (0, rx.useState)(null), [Qx, mx] = (0, rx.useState)(null), [sx, nx] = (0, rx.useState)(null), [lx, ex] = (0, rx.useState)(null), [px, Ex] = (0, rx.useState)(0), qx = (0, rx.useRef)(null), Lx = (0, rx.useRef)(null), wx = (0, rx.useRef)(null), Bx = (0, rx.useRef)(!1), Zx = (0, jH.A)(), Cx = (0, rx.useRef)(0);

      function kx() {
        dx((xx => xx + 1))
      }(0, rx.useEffect)((() => {
        if (Kx) {
          if (GD = !0, (0, jH.o)(), Zx && Zx.seq !== Cx.current) {
            var xx;
            Cx.current = Zx.seq, "loginResume" !== Zx.source && (0, jH.y)();
            const Hx = (0, jH.d)(Zx);
            fx || Tx(Hx), ex(null !== (xx = Zx.highlight) && void 0 !== xx ? xx : null);
            const Ox = "newPlayerDeal" === Zx.source || "loginResume" === Zx.source && void 0 !== Zx.highlight && (0, fD.g)(tx).includes(Zx.highlight);
            Ex((xx => Ox ? xx + 1 : 0)), mx(null), "gift" === Zx.mode && Zx.giftRecipientName ? ix.choose(Zx.giftRecipientName, "prefilled") : ix.clear(), "gift" !== Zx.mode || Zx.giftRecipientName || kx()
          }
        } else Ex(0)
      }), [Kx, Zx]), (0, jH.z)(Kx, Zx, (xx => {
        (0, PH.reportAnalyticsClick)({
          id: "store.open",
          value: xx
        })
      }));
      const yx = (0, fD.J)(),
        vx = null !== lx && null === yx && null === (0, fD.h)((0, fD.c)(tx)) && (0, fD.g)(tx).includes(lx);
      (0, rx.useEffect)((() => {
        if (!lx) return;
        const xx = setTimeout((() => {
          ex(null)
        }), vx ? 15e3 : 4e3);
        return () => {
          clearTimeout(xx)
        }
      }), [lx, vx]), (0, rx.useLayoutEffect)((() => {
        const xx = qx.current;
        if (!Kx || !xx) return Lx.current = null, void(wx.current = null);
        var Hx;
        if (ax) Lx.current = ax, null === (Hx = xx.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === Hx || Hx.focus();
        else if (Lx.current) {
          const Hx = wx.current;
          null !== Hx && (xx.scrollTop = Hx);
          const Ox = xx.querySelector(`[data-store-item="${Lx.current}"]`);
          if (Ox) {
            const rx = Ox.getBoundingClientRect(),
              Kx = xx.getBoundingClientRect();
            Ox.focus({
              preventScroll: null !== Hx && rx.bottom > Kx.top && rx.top < Kx.bottom
            })
          }
          Lx.current = null
        }
      }), [ax, Kx]), (0, rx.useEffect)((() => {
        mx(null)
      }), [ix.query]), (0, rx.useEffect)((() => {
        if (!sx) return;
        const xx = setTimeout((() => {
          nx(null)
        }), 8e3);
        return () => {
          clearTimeout(xx)
        }
      }), [sx]);
      const xH = tx.superRankInfo,
        HH = tx.isLoggedIn() || (0, Vx.guestsMayBuy)(),
        OH = tx.getOwnedCosmeticPacks(),
        rH = (0, nt.j)(ix.query),
        KH = (0, nt.e)({
          mode: rH,
          loggedIn: Dx ? HH : null,
          superRankInfo: xH,
          soldTierId: (0, Rx.r)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: OH,
          packs: Yt.v,
          recipient: ix.recipient
        });
      (0, rx.useEffect)((() => {
        if (!HH || !Kx) return;
        const xx = (0, fD.g)(tx),
          Hx = (0, jH.y)((Hx => !xx.includes(Hx.item))),
          Ox = Hx && (0, nt.i)(Hx, Yt.v);
        Hx && Ox && ((0, PH.reportAnalyticsClick)({
          id: "store.login_resume",
          value: Hx.item
        }), (0, jH.p)(Ox))
      }), [HH, Kx]);
      const hH = Kx && "gift" === rH,
        JH = (0, rx.useRef)(hH);
      JH.current = hH;
      const tH = "none" !== ix.recipient.status,
        SH = (0, rx.useRef)(!1);
      (0, rx.useEffect)((() => {
        hH ? tH && !SH.current && (SH.current = !0, async function(xx) {
          var Hx;
          if ("gift" === (null === (Hx = (0, YD.i)()) || void 0 === Hx ? void 0 : Hx.show)) return void uD(YD.c);
          const Ox = await (0, Gt.f)();
          null !== Ox && Ox.ungiftable > 0 && xx() && uD(Ox)
        }((() => JH.current))) : SH.current = !1
      }), [hH, tH]);
      const DH = (0, nt.l)({
        superRankDaysLeft: KH.superRankDaysLeft,
        openedThisSession: GD || Kx,
        seenNewItems: (0, jH.k)()
      });
      (0, rx.useEffect)((() => {
        (0, jH.w)(DH)
      }), [DH]);
      const oH = "self" === rH,
        iH = ND(Kx, Kx && oH && "board" === Nx.kind);
      if (!Kx || !Sx) return null;
      const XH = Ix > Xx && Xx <= 700,
        IH = !XH && Ix <= 420,
        NH = "gift" === rH ? bD(ix.recipient) : null,
        AH = null !== Gx,
        fH = "gift" === rH ? {
          name: NH,
          cosmetics: ix.recipientCosmetics,
          gift: !0
        } : {
          name: Dx && tx.getPlayerName() || null,
          cosmetics: tx.getPlayerCosmetics(),
          gift: !1
        };

      function TH(xx) {
        (0, dt.b)(xx, "gift" === rH ? ix.query.trim() : null)
      }

      function aH(xx, Hx) {
        (0, PH.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${Hx?"gift":"self"}:${xx}`
        }), Hx && (ix.recordGift(Hx.name, xx), zH(Hx))
      }

      function zH(xx) {
        ! function(xx) {
          try {
            NO.g.setItem(lt, (0, nt.u)(pt(), xx))
          } catch {}
        }({
          name: xx.name,
          cosmetics: xx.cosmetics
        }), Tx(dD), nx((Hx => {
          var Ox;
          return {
            name: xx.name,
            seq: (null !== (Ox = null === Hx || void 0 === Hx ? void 0 : Hx.seq) && void 0 !== Ox ? Ox : 0) + 1
          }
        }))
      }
      async function WH(xx) {
        var Hx, Ox;
        if (Bx.current) return;
        if (!HH) return void TH(xx);
        mx(null), ex(null);
        const rx = "gift" === rH ? {
          name: bD(ix.recipient),
          cosmetics: ix.recipientCosmetics
        } : null;
        if (rx && !rx.name) return void kx();
        const Kx = "superRank" === xx ? (0, Rx.r)(Date.now()).id : (0, Ft.d)(xx);
        Bx.current = !0;
        const hx = await (0, mt.b)(Kx, null !== (Hx = null === rx || void 0 === rx ? void 0 : rx.name) && void 0 !== Hx ? Hx : null);
        if (Bx.current = !1, !hx) return;
        Mx(xx);
        const cx = await Gt.h.purchase(Kx, null !== (Ox = null === rx || void 0 === rx ? void 0 : rx.name) && void 0 !== Ox ? Ox : null, hx);
        Mx(null), cx ? mx(cx) : (aH(xx, rx), rx && (0, st.d)(Kx, hx, rx.name), rx || (await (0, bt.flushClientAnalyticsEvents)(), (0, ut.refreshWithoutConfirmation)("superRank" === xx ? "/super-rank-welcome" : `/pack-welcome/${xx}`)))
      }
      const YH = hx()("Store", {
        StoreGift: "gift" === rH,
        StorePortrait: XH,
        StoreCompact: IH
      });
      if ("pack" === Nx.kind) {
        const xx = Nx.pack,
          Hx = KH.packs.find((Hx => Hx.pack === xx));
        return (0, ox.jsx)("div", {
          ref: qx,
          className: "CosmeticShopContainer",
          children: (0, ox.jsx)(Qt.d, {
            pack: xx,
            onBack: () => {
              Tx(dD)
            },
            onPurchased: Hx => {
              aH(xx, Hx ? {
                name: Hx,
                cosmetics: null
              } : null)
            },
            giftCta: "gift" === rH && NH && Hx && (0, ox.jsxs)(ox.Fragment, {
              children: [(0, ox.jsx)(xS.i, {
                state: Hx.state,
                item: xx,
                price: (FH = xx, "superRank" === FH ? (0, Rx.r)(Date.now()).price : (0, Ft.f)(FH)),
                busy: AH,
                onAct: () => {
                  WH(xx)
                },
                onNeedRecipient: () => {
                  Tx(dD), kx()
                },
                onLogin: () => {
                  TH(xx)
                },
                highlight: lx === xx
              }), Qx && (0, ox.jsx)("span", {
                className: "CosmeticShopGiftError SmallTextBold",
                children: Jx(Qx)
              })]
            }),
            ownedPacks: OH,
            startAsGift: "gift" === rH,
            initialGiftRecipient: "gift" === rH ? null !== NH && void 0 !== NH ? NH : ix.query.trim() : "",
            highlightCta: lx === xx
          }, xx)
        })
      }
      var FH;
      return "superRank" === Nx.kind && null !== KH.superRank ? (0, ox.jsx)("div", {
        ref: qx,
        className: hx()(YH, "StoreDetailView"),
        children: (0, ox.jsx)(BS, {
          state: KH.superRank.state,
          daysLeft: KH.superRankDaysLeft,
          wearer: fH,
          mode: rH,
          giftName: NH,
          busy: AH,
          highlight: "superRank" === lx,
          purchaseError: Qx,
          onBack: () => {
            Tx(dD)
          },
          onChooseRecipient: () => {
            Tx(dD), kx()
          },
          onAct: () => {
            WH("superRank")
          },
          onLogin: () => {
            TH("superRank")
          }
        })
      }) : (0, ox.jsxs)("div", {
        ref: qx,
        className: YH,
        onScroll: xx => {
          wx.current = xx.currentTarget.scrollTop
        },
        children: [(0, ox.jsx)("div", {
          className: "StoreTopRow",
          children: (0, ox.jsx)(vt, {
            selfName: Dx ? tx.getPlayerName() : "",
            giftRecipient: ix,
            suggestionsVersion: null !== (Hx = null === sx || void 0 === sx ? void 0 : sx.seq) && void 0 !== Hx ? Hx : 0,
            pulseSignal: ux,
            disabled: AH || !Dx
          })
        }), sx && (0, ox.jsxs)("div", {
          className: "StoreNotice StoreNoticeGiftSent",
          onClick: () => {
            nx(null)
          },
          children: [(0, ox.jsx)(Mt.b, {
            showSignal: sx.seq
          }), nt.c, " ", Jx("store:giftSent", {
            name: sx.name
          })]
        }, sx.seq), !sx && Qx && (0, ox.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: Jx(Qx)
        }), oH && iH.claimFailed, (0, ox.jsx)(VS, {
          layout: KH,
          mountAtOnce: null !== Lx.current,
          bundleGift: "gift" === rH ? {
            recipientName: NH,
            lookingUp: "pending" === ix.recipient.status,
            busy: AH,
            onNeedRecipient: kx,
            onSent: xx => {
              (0, PH.reportAnalyticsClick)({
                id: "store.purchase_done",
                value: "gift:superGems"
              }), zH({
                name: xx,
                cosmetics: ix.recipientCosmetics
              })
            }
          } : null,
          superRankTotalDays: (0, nt.o)(xH),
          busy: AH,
          highlightItem: lx,
          onOpen: function(xx) {
            (0, PH.reportAnalyticsClick)({
              id: "store.item_open",
              value: xx
            }), Tx((0, jH.g)(xx))
          },
          onAct: WH,
          onNeedRecipient: kx,
          onLogin: TH,
          dailyDropTile: oH && iH.tile,
          rankWearer: fH,
          dealBanner: "self" === rH && null !== yx && (0, ox.jsx)(zD, {
            view: yx,
            highlight: lx,
            scrollSignal: px,
            onScrolledIntoView: () => {
              Ex(0)
            }
          })
        }), "gift" !== rH && !(0, Ux.c)(Date.now()) && (0, ox.jsx)(kS, {}), iH.reveal]
      })
    }));
    var QD = Ox(3863),
      mD = Ox(10328),
      sD = Ox(10132),
      nD = Ox(4100),
      lD = Ox(3850),
      eD = Ox(3960),
      pD = Ox(3969),
      ED = Ox(3971),
      RD = Ox(3974),
      UD = Ox(4033),
      qD = Ox(4010),
      LD = Ox(3514),
      VD = Ox(3587),
      wD = Ox(3543),
      BD = Ox(2432),
      ZD = Ox(3981),
      gD = Ox(3592),
      CD = Ox(934);

    function kD(xx) {
      let {
        show: Hx
      } = xx;
      return Hx ? (0, ox.jsx)(yD, {}) : null
    }

    function yD() {
      const {
        t: xx
      } = (0, cx.D)(), {
        followsLeader: Hx
      } = (0, lD.g)(), {
        loading: Ox,
        friends: Kx,
        requests: tx,
        invites: Dx,
        sameNetwork: ix
      } = (0, OH.n)(), {
        userContext: Xx
      } = (0, jx.b)(), {
        hideSocialLocationFrom: Ix
      } = (0, Fx.k)(["hideSocialLocationFrom"]), Nx = CD.h && (0, TH.o)(Ix), [Ax, fx] = (0, rx.useState)(gD.n);
      (0, rx.useEffect)((() => {
        (0, gD.b)()
      }), []);
      const Tx = tx.map((xx => xx.name)),
        {
          state: ax,
          recentRequesters: Px
        } = (0, qD.r)(),
        Yx = new Map([...("loaded" === ax.status ? ax.recentPlayers : []).map((xx => [xx.preview.name, xx])), ...Px.map((xx => [xx.name, xx]))]),
        ux = (0, rx.useRef)(null),
        [dx, Gx] = (0, rx.useState)(""),
        [bx, Mx] = (0, rx.useState)("Enter"),
        [Qx, mx] = (0, rx.useState)(null);

      function nx() {
        dx && (Mx("Loading"), (0, wD.h)(dx, "social_menu").then((xx => {
          if (ux.current) switch (xx.kind) {
            case "sent":
              Mx("Success");
              break;
            case "becameFriends":
              Mx("BecameFriends");
              break;
            case "failed":
              mx(xx.message), Mx("Error")
          }
        })))
      }
      return (0, rx.useEffect)((() => {
        if ("Enter" === bx || "Loading" === bx) return;
        const xx = setTimeout((() => {
          ux.current.value = "", Gx(""), Mx("Enter")
        }), "Success" === bx ? 1e3 : 4e3);
        return () => {
          clearTimeout(xx)
        }
      }), [bx]), (0, ox.jsx)("div", {
        className: "SocialMenu",
        children: (0, ox.jsxs)("div", {
          className: "SocialMenuInner",
          children: [(0, ox.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, ox.jsxs)("div", {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, ox.jsx)(RD.d, {
                label: xx("socialBar:addFriend")
              }), (0, ox.jsxs)("div", {
                className: "AddFriendBody",
                children: [(0, ox.jsxs)("div", {
                  className: hx()("AddFriendBodyOverlay", {
                    [`AddFriendBodyOverlay${bx}`]: !0
                  }),
                  children: ["Loading" === bx && (0, ox.jsx)(Wx.c, {}), "Success" === bx && (0, ox.jsx)(Jx.e, {
                    name: "check"
                  }), "BecameFriends" === bx && (0, ox.jsx)(ox.Fragment, {
                    children: xx("socialBar:nowFriends", {
                      playerName: dx
                    })
                  }), "Error" === bx && Qx && (0, ox.jsx)(ox.Fragment, {
                    children: xx(Qx.translationKey, Qx.params)
                  })]
                }), (0, ox.jsxs)("div", {
                  className: "PlayerSearch",
                  children: [(0, ox.jsx)(zx.b, {
                    className: "PlayerSearchInput",
                    placeholderText: xx("socialBar:enterPlayerName"),
                    domRef: ux,
                    onValueChange: xx => {
                      Gx((0, sx.q)(xx)), ux.current.value = (0, sx.q)(xx)
                    },
                    onEnter: () => {
                      dx && (0, PH.reportAnalyticsClick)({
                        id: "social.add_friend",
                        value: "social_menu"
                      }), nx()
                    }
                  }), (0, ox.jsxs)(Sx.g, {
                    className: "PlayerSearchInputButton SmallTextLight",
                    onClick: () => {
                      nx()
                    },
                    analyticsClick: {
                      id: "social.add_friend",
                      value: "social_menu"
                    },
                    children: [(0, ox.jsx)(Jx.e, {
                      name: "user-plus"
                    }), " ", xx("socialBar:sendRequest")]
                  })]
                })]
              }), (0, ox.jsx)(ZD.e, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), Dx.length > 0 && (0, ox.jsxs)("div", {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, ox.jsx)(RD.d, {
                label: xx("socialBar:invites"),
                meta: Dx.length
              }), Dx.map((Hx => (0, ox.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, ox.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, ox.jsx)(LD.d, {
                    invite: Hx
                  })
                }), (0, ox.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, ox.jsx)(LD.f, {
                    invite: Hx
                  })
                }), (0, ox.jsx)(Sx.l, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, VD.g)(Hx)
                  },
                  analyticsClick: {
                    id: "social.accept_invite",
                    value: `social_menu:${Hx.destination.kind}`
                  },
                  children: xx("general:join")
                }), (0, ox.jsx)(fH.e, {
                  tooltipInner: (0, ox.jsx)(ox.Fragment, {
                    children: xx("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, ox.jsx)(Sx.h, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === Ax || void 0 === Ax ? void 0 : Ax.kind) && Ax.inviteId === Hx.id,
                    onClick: () => {
                      OH.c.declineInvite(Hx.id)
                    },
                    analyticsClick: {
                      id: "social.decline_invite",
                      value: `social_menu:${Hx.destination.kind}`
                    },
                    children: (0, ox.jsx)(Jx.e, {
                      name: "xmark"
                    })
                  })
                })]
              }, Hx.id)))]
            }), (0, ox.jsxs)("div", {
              className: hx()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !Ox && 0 === tx.length
              }),
              children: [(0, ox.jsx)(RD.d, {
                label: (0, ox.jsxs)(ox.Fragment, {
                  children: [(0, ox.jsx)(Jx.e, {
                    name: BD.e
                  }), " ", xx("socialBar:requests")]
                }),
                meta: (0, ox.jsxs)(ox.Fragment, {
                  children: [tx.length, tx.length === TH.s && (0, ox.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: xx("socialBar:limitReached")
                  })]
                })
              }), Ox && (0, ox.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, ox.jsx)(Wx.c, {})
              }), !Ox && 0 === tx.length && (0, ox.jsx)("div", {
                className: "SocialMenuEmpty",
                children: xx("socialBar:noFriendRequests")
              }), !Ox && tx.length > 0 && (0, ox.jsx)("div", {
                className: "PlayerRows",
                children: (0, ox.jsx)(Bc.d, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [tx],
                  children: tx.map(((Hx, Ox) => {
                    const rx = Yx.get(Hx.name);
                    return (0, ox.jsxs)(pD.h, {
                      playerSocialPreview: Hx,
                      zIndex: tx.length - Ox,
                      padDefaultFocus: (0, gD.j)(Ax, Hx.name, Ox),
                      status: rx && (0, ox.jsx)(UD.b, {
                        gameNameWithVariation: rx.gameNameWithVariation,
                        isPrivateLobby: rx.isPrivateLobby
                      }),
                      children: [(0, ox.jsx)(fH.e, {
                        tooltipInner: (0, ox.jsx)(ox.Fragment, {
                          children: xx("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, ox.jsx)(Sx.g, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            fx((0, gD.f)(Tx, Ox)), (0, wD.d)(Hx.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, ox.jsx)(Jx.e, {
                            name: "check"
                          })
                        })
                      }), (0, ox.jsx)(fH.e, {
                        tooltipInner: (0, ox.jsx)(ox.Fragment, {
                          children: xx("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, ox.jsx)(Sx.h, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            fx((0, gD.f)(Tx, Ox)), (0, wD.d)(Hx.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, ox.jsx)(Jx.e, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${Hx.name}_${Hx.isError}`)
                  }))
                })
              })]
            }), (0, ox.jsx)(UD.f, {})]
          }), (0, ox.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, ox.jsxs)("div", {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, ox.jsx)(RD.d, {
                label: xx("socialBar:party")
              }), (0, ox.jsx)(eD.b, {})]
            }), CD.h && !Ox && ix.length > 0 && (0, ox.jsxs)("div", {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, ox.jsx)(RD.d, {
                label: (0, ox.jsxs)(ox.Fragment, {
                  children: [(0, ox.jsx)(Jx.e, {
                    name: "wifi"
                  }), " ", xx("socialBar:sameNetwork")]
                }),
                meta: ix.length
              }), (0, ox.jsx)(ED.d, {
                players: ix,
                friends: Kx,
                followsLeader: Hx
              })]
            }), (0, ox.jsxs)("div", {
              className: "SocialMenuBox SocialMenuFriends",
              children: [Nx && (0, ox.jsxs)("div", {
                className: "SocialMenuHiddenLocationWarning",
                children: [(0, ox.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningIcon",
                  children: (0, ox.jsx)(Jx.e, {
                    name: "info-circle"
                  })
                }), (0, ox.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningText",
                  children: xx("socialBar:locationIsHidden")
                })]
              }), (0, ox.jsx)(RD.d, {
                label: (0, ox.jsxs)(ox.Fragment, {
                  children: [(0, ox.jsx)(Jx.e, {
                    name: BD.b
                  }), " ", xx("socialBar:friends")]
                }),
                meta: (0, ox.jsxs)(ox.Fragment, {
                  children: [Kx.length, Kx.length >= (0, TH.e)(Xx.getPlayerRanks()) && (0, ox.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: xx("socialBar:limitReached")
                  })]
                })
              }), Ox && (0, ox.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, ox.jsx)(Wx.c, {})
              }), !Ox && 0 === Kx.length && (0, ox.jsx)("div", {
                className: "SocialMenuEmpty",
                children: xx("socialBar:noFriends")
              }), !Ox && Kx.length > 0 && (0, ox.jsx)("div", {
                className: "PlayerRows",
                children: (0, ox.jsx)(Bc.d, {
                  lazyLoadedClassName: "SocialMenuFriendsLazy",
                  observerUpdateDeps: [Kx],
                  children: Kx.map(((xx, Ox) => (0, ox.jsx)(pD.h, {
                    playerSocialPreview: xx,
                    isFriend: !0,
                    hideFriendBadge: !0,
                    onFriendRemoved: xx => {
                      OH.c.removeFriendFromState(xx)
                    },
                    zIndex: Kx.length - Ox,
                    children: (0, ox.jsx)(pD.e, {
                      friend: xx,
                      followsLeader: Hx,
                      analyticsSurface: "social_menu"
                    })
                  }, `${xx.name}_${xx.isError}`)))
                })
              })]
            })]
          })]
        })
      })
    }
    var vD = Ox(3781),
      xo = Ox(5208),
      Ho = Ox(1356),
      Oo = Ox(5206),
      ro = Ox(5217);

    function Ko(xx) {
      let {
        count: Hx,
        claiming: Ox
      } = xx;
      const {
        t: rx
      } = (0, cx.D)();
      return 0 === Hx ? null : (0, ox.jsx)(Sx.l, {
        className: "SeasonPassClaimAllButton",
        loading: Ox,
        onClick: () => {
          xo.g.claimAll().catch((xx => {
            console.error("Failed to claim all season pass rewards", xx)
          }))
        },
        children: rx("seasonPass:claimAll", {
          count: Hx
        })
      })
    }

    function ho(xx) {
      let {
        view: Hx,
        claiming: Ox
      } = xx;
      const {
        t: rx
      } = (0, cx.D)(), {
        userContext: Kx
      } = (0, jx.b)(), {
        config: hx,
        state: tx,
        tier: Sx,
        xpIntoTier: Dx,
        xpForNextTier: ix
      } = Hx, Xx = Date.now(), Ix = (0, ro.m)(Hx, Xx), Nx = Sx >= hx.tierCount, Ax = Ix && !Nx && ix > 0, fx = ix > 0 && !Nx ? Math.min(100, Dx / ix * 100) : 100, Tx = tx.xpToday >= hx.maxXpPerDay, ax = null !== Hx.xpBoost && Hx.xpBoost.endsAtMs > Xx && !Tx ? Hx.xpBoost : null;
      return (0, ox.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, ox.jsx)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: (0, ox.jsx)("h1", {
            className: "SeasonPassHeaderTitle",
            children: rx("seasonPass:titleSeason", {
              season: tx.seasonNumber
            })
          })
        }), (0, ox.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, ox.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, ox.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: rx("seasonPass:tier"),
              "aria-label": `${rx("seasonPass:tier")} ${Sx}`,
              children: Sx
            }), (0, ox.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": Math.round(fx),
              children: [(0, ox.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${fx}%`
                }
              }), (0, ox.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [Nx && rx("seasonPass:passComplete"), Ax && rx("seasonPass:xpProgress", {
                  xp: Dx,
                  xpForNextTier: ix
                })]
              })]
            }), Ax && (0, ox.jsxs)(ox.Fragment, {
              children: [(0, ox.jsx)(Jx.e, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, ox.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: Sx + 1
              })]
            })]
          }), (0, ox.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [(0, ox.jsxs)("span", {
              className: "SeasonPassHeaderTimeLeft",
              children: [(0, ox.jsx)(Jx.e, {
                name: "hourglass"
              }), " ", Ix ? rx("seasonPass:endsIn", {
                time: (0, Oo.c)((Hx.endsAtMs - Xx) / 6e4)
              }) : (0, KS.d)(Hx.claimEndsAtMs, rx, Xx)]
            }), Ix && !Nx && (0, ox.jsx)("span", {
              className: Tx ? "SeasonPassHeaderDailyCapped" : "SeasonPassHeaderDaily",
              children: Tx ? rx("seasonPass:dailyCapReached") : rx("seasonPass:dailyXp", {
                xp: tx.xpToday,
                cap: hx.maxXpPerDay
              })
            }), Ix && !Nx && ax && (0, ox.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, ox.jsx)(Jx.e, {
                name: "angles-up"
              }), " ", rx("seasonPass:xpBoostActive", {
                multiplier: ax.multiplier,
                time: (0, Oo.c)(Math.ceil((ax.endsAtMs - Xx) / 6e4))
              })]
            }), Ix && !Nx && !Tx && !ax && (0, ox.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: rx("seasonPass:playToEarn")
            }), Kx.type === Ho.b.ANONYMOUS && (0, ox.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: rx("seasonPass:logInToKeep")
            })]
          })]
        }), (0, ox.jsx)(Ko, {
          count: Hx.claimable.length,
          claiming: Ox
        })]
      })
    }
    var co = Ox(5286),
      Jo = Ox(4568),
      to = Ox(4570);

    function So(xx) {
      return null !== (0, KS.y)(xx) || null !== (0, KS.s)(xx)
    }
    let Do = null;

    function oo() {
      var xx;
      null === (xx = Do) || void 0 === xx || xx.tearDownNotification()
    }

    function io(xx) {
      let {
        reward: Hx
      } = xx;
      const {
        t: Ox
      } = (0, cx.D)(), {
        userContext: rx
      } = (0, jx.b)(), Kx = (0, KS.y)(Hx);
      return (0, ox.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, ox.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: (0, KS.l)(Hx, Ox)
        }), null !== Kx && (0, ox.jsx)("div", {
          className: "SeasonPassRewardPreviewProfileEffect",
          children: (0, ox.jsx)(Jo.c, {
            profileEffect: Kx,
            name: rx.getPlayerName(),
            cosmetics: rx.getPlayerCosmetics()
          })
        }), null === Kx && (0, ox.jsx)(Xo, {
          reward: Hx
        })]
      })
    }

    function Xo(xx) {
      let {
        reward: Hx
      } = xx;
      const {
        userContext: Ox
      } = (0, jx.b)(), Kx = (0, rx.useRef)(null), {
        previewEmote: hx,
        playEmote: cx
      } = (0, to.e)(), Jx = (0, rx.useMemo)((() => (0, KS.s)(Hx)), [Hx]), tx = Jx.emote;
      return (0, ox.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, ox.jsx)(rx.Suspense, {
          fallback: (0, ox.jsx)(Wx.c, {}),
          children: (0, ox.jsx)(JS.b, {
            ref: Kx,
            framing: "store",
            forcedCosmetics: Jx.cosmetics,
            Ic: hx.id,
            emotePlaySeq: hx.seq,
            onReady: () => {
              var xx, Hx;
              null === (xx = Kx.current) || void 0 === xx || xx.resetCamera(), null === (Hx = Kx.current) || void 0 === Hx || Hx.setAllCosmetics(Ox.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== tx && cx(tx)
            }
          })
        })
      })
    }

    function Io(xx) {
      let {
        waitingCount: Hx
      } = xx;
      const {
        t: Ox
      } = (0, cx.D)();
      return (0, Vx.usePurchasesAllowed)() ? (0, ox.jsxs)("div", {
        className: "SeasonPassHyperUpsell",
        children: [Hx > 0 && (0, ox.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === Hx ? Ox("seasonPass:hyperRewardWaiting") : Ox("seasonPass:hyperRewardsWaiting", {
            count: Hx
          })
        }), (0, ox.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, ox.jsxs)(Sx.s, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              (0, jH.p)({
                mode: "self",
                source: "seasonPass",
                openItem: "superRank"
              })
            },
            children: [(0, ox.jsx)(Rx.b, {}), " ", Ox("homePage:getHyperRank")]
          }), Hx > 0 && (0, ox.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: Hx
          })]
        })]
      }) : null
    }
    var jo = Ox(36069);

    function No(xx) {
      let {
        stub: Hx,
        name: Ox
      } = xx;
      const {
        t: rx
      } = (0, cx.D)();
      return (0, ox.jsxs)("span", {
        className: "SeasonPassTrackLabelName",
        children: [(0, ox.jsx)("span", {
          className: "SeasonPassTicketStub",
          children: Hx
        }), (0, ox.jsxs)("span", {
          className: "SeasonPassTicketBody",
          children: [(0, ox.jsx)("span", {
            className: "SeasonPassTicketPass",
            children: rx("seasonPass:trackTicketPass")
          }), (0, ox.jsx)("span", {
            className: "SeasonPassTicketName",
            children: Ox
          })]
        })]
      })
    }

    function Ao(xx) {
      var Hx, Ox;
      let {
        view: Kx,
        claimingKeys: hx,
        hyperWaitingCount: tx,
        onClaim: Sx
      } = xx;
      const {
        t: Dx
      } = (0, cx.D)(), ix = (0, rx.useRef)(null), Xx = (0, rx.useRef)(null);
      (0, bS.e)(Xx);
      const {
        config: Ix,
        tier: jx,
        xpIntoTier: Nx,
        xpForNextTier: Ax,
        state: fx
      } = Kx, Tx = (0, ro.m)(Kx), ax = (0, rx.useRef)(!1), Px = null !== (Hx = null === (Ox = Kx.claimable[0]) || void 0 === Ox ? void 0 : Ox.tier) && void 0 !== Hx ? Hx : Math.min(jx + 1, Ix.tierCount);
      (0, rx.useLayoutEffect)((() => {
        if (ax.current) return;
        const xx = ix.current,
          Hx = xx.querySelector(`[data-tier="${Px}"]`).getBoundingClientRect(),
          Ox = xx.getBoundingClientRect();
        xx.scrollLeft += Hx.left - Ox.left - .3 * xx.clientWidth, xx.scrollTop += Hx.top - Ox.top - .3 * xx.clientHeight
      }), [Px]), (0, rx.useEffect)((() => {
        const xx = ix.current;

        function Hx(Hx) {
          ax.current = !0, Math.abs(Hx.deltaY) <= Math.abs(Hx.deltaX) || xx.scrollWidth <= xx.clientWidth || (Hx.preventDefault(), xx.scrollLeft += Hx.deltaY)
        }
        return xx.addEventListener("wheel", Hx, {
          passive: !1
        }), () => {
          xx.removeEventListener("wheel", Hx)
        }
      }), []);
      const zx = Ax > 0 ? Nx / Ax : 1;
      return (0, ox.jsxs)("div", {
        className: "SeasonPassTrack",
        children: [(0, ox.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, ox.jsxs)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelHyper",
            ref: Xx,
            children: [(0, ox.jsx)(No, {
              stub: (0, ox.jsx)(Rx.b, {}),
              name: Dx("seasonPass:hyperTrack")
            }), !fx.hasHyperRank && (0, ox.jsx)(Io, {
              waitingCount: tx
            })]
          }), (0, ox.jsxs)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: [(0, ox.jsx)(No, {
              stub: (0, ox.jsx)(Jx.e, {
                name: "star"
              }),
              name: Dx("seasonPass:freeTrack")
            }), (0, ox.jsx)("span", {
              className: "SeasonPassTrackLabelHint",
              children: Dx("seasonPass:freeTrackHint")
            })]
          })]
        }), (0, ox.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: ix,
          onPointerDown: () => {
            ax.current = !0
          },
          children: (0, ox.jsx)("div", {
            className: "SeasonPassTrackRow",
            children: Ix.tiers.map((xx => {
              const Hx = xx.tier,
                Ox = function(xx, Hx, Ox) {
                  if (xx <= Hx) return "reached";
                  return Ox && xx === Hx + 1 ? "earning" : "locked"
                }(Hx, jx, Tx),
                rx = "earning" === Ox;
              return (0, ox.jsx)(fo, {
                tierRewards: xx,
                nodeState: Ox,
                progress: rx ? zx : 0,
                freeState: Kx.tileState({
                  tier: Hx,
                  track: "free"
                }),
                hyperState: Kx.tileState({
                  tier: Hx,
                  track: "hyper"
                }),
                freeClaiming: hx.has((0, ro.q)({
                  tier: Hx,
                  track: "free"
                })),
                hyperClaiming: hx.has((0, ro.q)({
                  tier: Hx,
                  track: "hyper"
                })),
                hasHyperRank: fx.hasHyperRank,
                onClaim: Sx
              }, Hx)
            }))
          })
        })]
      })
    }
    const fo = (0, rx.memo)((function(xx) {
      let {
        tierRewards: Hx,
        nodeState: Ox,
        progress: rx,
        freeState: Kx,
        hyperState: cx,
        freeClaiming: Jx,
        hyperClaiming: tx,
        hasHyperRank: Sx,
        onClaim: Dx
      } = xx;
      const {
        tier: ix
      } = Hx;
      return (0, ox.jsxs)("div", {
        className: hx()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnLocked: "reached" !== Ox
        }),
        "data-tier": ix,
        children: [(0, ox.jsx)(To, {
          tier: ix,
          track: "hyper",
          reward: Hx.hyper,
          tileState: cx,
          claiming: tx,
          padlock: !Sx && "claimed" !== cx,
          onClaim: Dx
        }), (0, ox.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, ox.jsx)("span", {
            className: hx()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
              SeasonPassTrackRoadFilled: "reached" === Ox
            }),
            children: "earning" === Ox && (0, ox.jsx)("span", {
              className: "SeasonPassTrackRoadProgress",
              style: {
                "--seasonPassRoadProgress": 100 * rx + "%"
              }
            })
          }), (0, ox.jsx)("span", {
            className: hx()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
              SeasonPassTrackRoadFilled: "reached" === Ox
            })
          }), (0, ox.jsx)(jo.b, {
            tier: ix,
            state: Ox,
            progress: rx
          })]
        }), (0, ox.jsx)(To, {
          tier: ix,
          track: "free",
          reward: Hx.free,
          tileState: Kx,
          claiming: Jx,
          padlock: !1,
          onClaim: Dx
        })]
      })
    }));

    function To(xx) {
      let {
        tier: Hx,
        track: Ox,
        reward: rx,
        tileState: Kx,
        claiming: hx,
        padlock: cx,
        onClaim: Jx
      } = xx;
      return rx ? (0, ox.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Ox}`,
        children: (0, ox.jsx)(co.f, {
          reward: rx,
          tileState: Kx,
          track: Ox,
          size: "large",
          onClaim: () => {
            Jx({
              tier: Hx,
              track: Ox
            })
          },
          claiming: hx,
          padlock: cx,
          onPreview: So(rx) ? () => {
            ! function(xx) {
              const Hx = oH.NotificationProvider.showCustomPopup({
                body: (0, ox.jsx)(io, {
                  reward: xx
                })
              });
              Do = Hx, Hx.getResult().finally((() => {
                Do === Hx && (Do = null)
              }))
            }(rx)
          } : void 0
        })
      }) : (0, ox.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Ox}`
      })
    }

    function ao(xx) {
      let {
        show: Hx
      } = xx;
      return Hx ? (0, ox.jsx)(Po, {}) : null
    }

    function Po() {
      const {
        t: xx
      } = (0, cx.D)(), Hx = (0, xo.i)();
      return (0, rx.useEffect)((() => oo), []), (0, ox.jsxs)("div", {
        className: "SeasonPassScreen",
        children: ["loading" === Hx.status && (0, ox.jsx)(Wx.c, {}), "error" === Hx.status && (0, ox.jsxs)("div", {
          className: "SeasonPassScreenNotice",
          children: [(0, ox.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: xx("seasonPass:errorLoad")
          }), (0, ox.jsx)(Sx.g, {
            className: "SeasonPassScreenRetry",
            onClick: () => {
              xo.g.retry()
            },
            children: xx("seasonPass:retry")
          })]
        }), "noSeason" === Hx.status && (0, ox.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, ox.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, KS.h)(xx)
          })
        }), "loaded" === Hx.status && (0, ox.jsx)(zo, {
          view: Hx.view,
          claimingKeys: Hx.claimingKeys
        })]
      })
    }

    function zo(xx) {
      let {
        view: Hx,
        claimingKeys: Ox
      } = xx;
      const rx = Hx.config.tiers.filter((xx => "needsHyper" === Hx.tileState({
          tier: xx.tier,
          track: "hyper"
        }))).length,
        Kx = Ox.size > 0;
      return (0, ox.jsxs)("div", {
        className: "SeasonPassScreenLoaded",
        children: [(0, ox.jsx)(ho, {
          view: Hx,
          claiming: Kx
        }), (0, ox.jsx)(Ao, {
          view: Hx,
          claimingKeys: Ox,
          hyperWaitingCount: rx,
          onClaim: Wo
        }), (0, ox.jsxs)("div", {
          className: "SeasonPassScreenActions",
          children: [(0, ox.jsx)(Ko, {
            count: Hx.claimable.length,
            claiming: Kx
          }), !Hx.state.hasHyperRank && (0, ox.jsx)(Io, {
            waitingCount: rx
          })]
        })]
      })
    }

    function Wo(xx) {
      xo.g.claim(xx).catch((xx => {
        console.error("Failed to claim season pass reward", xx)
      }))
    }
    var Yo = Ox(3492),
      Fo = Ox(5863);
    var uo = Ox(4304),
      Go = Ox(36074);
    const bo = xx => {
        let {
          action: Hx,
          padAction: Ox
        } = xx;
        const {
          isTouchScreen: rx
        } = (0, Fx.k)(["isTouchScreen"]), Kx = (0, HK.u)();
        return rx && !Kx ? null : (0, ox.jsx)(Zr.e, {
          className: "EverythingMenuTabKey",
          noaAction: Hx,
          padHidesKey: !0,
          padMenuShortcut: Ox
        })
      },
      Mo = (0, rx.memo)((function() {
        const {
          t: xx
        } = (0, cx.D)(), {
          gameState: Hx,
          openEverythingMenuName: Ox,
          crosshairGameView: Kx,
          everythingMenuOverLoadingScreen: tx
        } = (0, Fx.k)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: Dx
        } = (0, jx.b)(), ix = (0, qh.h)(Date.now()), Xx = (0, Vx.usePurchasesAllowed)(), Ix = (0, jH.C)(), {
          view: Nx
        } = (0, XO.w)(), Ax = "dot" === Ix || null === Ix && "ready" === (null === Nx || void 0 === Nx ? void 0 : Nx.kind), Tx = (xx, Hx) => (0, ox.jsx)(bo, {
          action: xx,
          padAction: Hx
        }), [ax, Px] = (0, rx.useState)(null), zx = (0, rx.useRef)(null), Wx = (0, rx.useRef)(null);
        (0, rx.useEffect)((() => {
          var xx;
          const Hx = null === (xx = Wx.current) || void 0 === xx ? void 0 : xx.querySelector(".EverythingMenuTabActive");
          null === Hx || void 0 === Hx || Hx.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [Ox]);
        const Yx = {
            ..."inGame" === Hx ? {} : (0, Sx.U)({
              focusOnClick: !1
            }),
            ...kh.g
          },
          ux = xx => {
            const Hx = (0, yh.d)((Hx => {
              (0, Sx.T)(Hx.currentTarget), Fx.b.set({
                openEverythingMenuName: xx
              })
            }), "pointerup");
            return {
              ...Yx,
              onPointerDown: xx => {
                Yx.onPointerDown(xx), Hx.onPointerDown(xx)
              },
              onPointerUp: xx => {
                Yx.onPointerUp(xx), Hx.onPointerUp(xx)
              },
              onClick: Hx.onClick
            }
          },
          dx = null !== Ox;
        (0, rx.useEffect)((() => {
          Ox === nH.m.CUSTOMISATION ? (0, PH.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, Yo.g)()
          }) : null === Ox && Fx.b.get("everythingMenuOverLoadingScreen") && Fx.b.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [Ox]);
        const bx = Ox !== nH.m.COSMETIC_SHOP && !Kx;
        async function Mx() {
          await async function() {
            if (!ax) return;
            await ax(), Px(null)
          }(), Fx.b.set({
            openEverythingMenuName: null
          })
        }
        const Qx = (0, rx.useRef)(null),
          mx = (0, rx.useCallback)((() => null !== Qx.current && (0, sD.f)(Qx.current)), []);

        function sx() {
          mx() || Mx()
        }(0, rx.useEffect)((() => (0, At.C)(mx)), [mx]);
        const nx = (0, rx.useMemo)((() => "inGame" === Hx ? {
            text: xx("settingsMenu:exitGame"),
            onClick: () => {
              (0, mD.e)()
            }
          } : (0, Gx.isDiscordClient)() ? {
            text: xx("settingsMenu:exitGame"),
            onClick: () => {
              sH.j.discordActivity().then((xx => {
                xx.exit("User exited the game")
              }))
            }
          } : null), [Hx, xx]),
          lx = dx && !Kx,
          ex = "inGame" !== Hx,
          px = lx && ex;
        (0, rx.useLayoutEffect)((() => {
          if (px) return Fx.b.set({
            menuCoversPage: !0
          }), () => {
            Fx.b.set({
              menuCoversPage: !1
            })
          }
        }), [px]);
        const Ex = (0, rx.useRef)(null);
        ! function(xx, Hx) {
          (0, rx.useEffect)((() => {
            var Ox;
            const rx = (0, Fo.d)();
            if (!Hx || null === rx || !(0, Fo.b)({
                site: Gx.siteUsed,
                isMobileApp: (0, fx.isMobileApp)(),
                isTouchScreen: Fx.b.get("isTouchScreen")
              })) return;
            const Kx = null === (Ox = xx.current) || void 0 === Ox ? void 0 : Ox.querySelector(".EverythingMenuBackButton");
            return Kx ? rx(Kx) : void 0
          }), [xx, Hx])
        }(Ex, lx && !(0, At.f)(Ox) && "inGame" === Hx);
        const Rx = (0, ox.jsx)("div", {
          className: "EverythingMenuCloseButtonClickZone",
          onClick: sx,
          children: (0, ox.jsx)(Sx.j, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, ox.jsx)(vh.d, {
          showing: dx,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: Ox === nH.m.SHOP,
          doGameplayStartStopOnShow: "inGame" === Hx,
          children: (0, ox.jsx)(Hc.d, {
            className: hx()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: tx
            }),
            show: lx,
            children: (0, ox.jsx)(xc.e, {
              close: sx,
              togglePointerLock: !1,
              children: (0, ox.jsxs)("div", {
                className: "EverythingMenu",
                ref: Ex,
                children: [!(0, At.f)(Ox) && (0, ox.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, ox.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [nx && (0, ox.jsx)(Sx.e, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: () => {
                        nx.onClick()
                      },
                      children: nx.text
                    }), dx && Xx && (0, ox.jsx)("div", {
                      ...Yx,
                      className: "EverythingMenuWallet",
                      title: xx("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, jH.p)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, ox.jsx)(QD.f, {})
                    })]
                  }), (0, ox.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: Wx,
                    "data-pad-tabs": "1",
                    children: [(0, ox.jsxs)("div", {
                      ...ux(nH.m.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": Ox === nH.m.SETTINGS ? "true" : void 0,
                      className: hx()("EverythingMenuTab", {
                        EverythingMenuTabActive: Ox === nH.m.SETTINGS
                      }),
                      children: [xx("general:settings"), Tx("OpenSettings", "pause")]
                    }), (0, ox.jsxs)("div", {
                      ...ux(nH.m.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": Ox === nH.m.CUSTOMISATION ? "true" : void 0,
                      className: hx()("EverythingMenuTab", {
                        EverythingMenuTabActive: Ox === nH.m.CUSTOMISATION
                      }),
                      children: [xx("general:player"), Tx("OpenCharacterCustomization")]
                    }), fx.featureFlags.useSocialFeatures && (0, ox.jsxs)("div", {
                      ...ux(nH.m.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": Ox === nH.m.SOCIAL ? "true" : void 0,
                      className: hx()("EverythingMenuTab", {
                        EverythingMenuTabActive: Ox === nH.m.SOCIAL
                      }),
                      ...(0, PH.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, Ox === nH.m.SOCIAL),
                      children: [xx("socialBar:social"), (0, ox.jsx)(vD.e, {})]
                    }), ix && (0, ox.jsxs)("div", {
                      ...ux(nH.m.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": Ox === nH.m.SEASON_PASS ? "true" : void 0,
                      className: hx()("EverythingMenuTab", {
                        EverythingMenuTabActive: Ox === nH.m.SEASON_PASS
                      }),
                      children: [(0, ox.jsx)(Jx.e, {
                        name: "ticket-perforated"
                      }), xx("seasonPass:title")]
                    }), (0, XO.n)(Nx) && (0, ox.jsxs)("div", {
                      ...ux(nH.m.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": Ox === nH.m.COSMETIC_SHOP ? "true" : void 0,
                      className: hx()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: Ox === nH.m.COSMETIC_SHOP
                      }),
                      children: [(0, ox.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: xx("store:title")
                      }), "new" === Ix && (0, ox.jsx)(GS, {}), Ax && (0, ox.jsx)("span", {
                        className: "EverythingMenuTabStoreBadge EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === Hx && (0, ox.jsxs)("div", {
                      ...ux(nH.m.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": Ox === nH.m.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: hx()("EverythingMenuTab", {
                        EverythingMenuTabActive: Ox === nH.m.LOBBY_LEADERBOARD
                      }),
                      children: [xx("general:lobby"), Tx("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, ox.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: Rx
                  })]
                }), (0, At.f)(Ox) && Rx, (0, ox.jsxs)("div", {
                  ref: Qx,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  style: {
                    "--everythingMenuBodyBackgroundOpacity": ex ? "1" : "0.85"
                  },
                  children: [(0, ox.jsx)(Rh, {
                    show: Ox === nH.m.SETTINGS,
                    setBeforeResumeCallback: Px
                  }), (0, ox.jsx)(Zh, {
                    show: Ox === nH.m.CUSTOMISATION
                  }), (0, ox.jsx)(rx.Suspense, {
                    fallback: null,
                    children: (0, ox.jsx)(St, {
                      show: Ox === nH.m.SHOP
                    })
                  }), (0, ox.jsx)(zt, {
                    show: Ox === nH.m.LOBBY_LEADERBOARD
                  }), Xx && (0, ox.jsx)(MD, {
                    show: Ox === nH.m.COSMETIC_SHOP
                  }), !Xx && (0, ox.jsx)(AD, {
                    show: Ox === nH.m.COSMETIC_SHOP
                  }), (0, ox.jsx)(kD, {
                    show: Ox === nH.m.SOCIAL
                  }), (0, ox.jsx)(ao, {
                    show: Ox === nH.m.SEASON_PASS
                  })]
                }), (0, ox.jsx)(rx.Suspense, {
                  fallback: null,
                  children: (0, ox.jsx)(Go.e, {})
                }), !(0, fx.isMobileApp)() && (0, uo.n)() && (0, Oc.e)(Dx.getPlayerRanks()) && (0, ox.jsx)(Hc.d, {
                  ref: zx,
                  className: "EverythingMenuBannerDiv",
                  show: bx,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, ox.jsx)(nD.c, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: zx
                    },
                    showing: dx && bx,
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
  36053: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Ix,
      h: () => Nx
    });
    Ox(36060);
    var rx = Ox(64),
      Kx = Ox(1271),
      hx = Ox.n(Kx),
      cx = Ox(1360),
      Jx = Ox(1778),
      tx = Ox(3848),
      Sx = Ox(1641),
      Dx = Ox(3579),
      ox = Ox(4464),
      ix = Ox(3273),
      Xx = Ox(1484);

    function Ix(xx) {
      let {
        endsAt: Hx,
        className: Ox
      } = xx;
      return (0, Xx.jsxs)("span", {
        className: hx()("NewPlayerDealClock", Ox),
        children: [(0, Xx.jsx)(Sx.e, {
          name: "hourglass"
        }), (0, Xx.jsx)(tx.g, {
          toTime: Hx
        })]
      })
    }

    function jx(xx) {
      let {
        offered: Hx,
        needsLogin: Ox,
        busy: rx,
        highlight: Kx,
        onBuy: tx
      } = xx;
      const {
        t: Sx
      } = (0, cx.D)(), {
        pack: Ix
      } = Hx, jx = (0, ox.d)(Hx.package);
      return (0, Xx.jsxs)("div", {
        className: hx()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Kx
        }),
        children: [(0, Xx.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [(0, Xx.jsx)("img", {
            src: ix.e[Hx.tier],
            alt: "",
            draggable: !1
          }), (0, Xx.jsx)("span", {
            className: "NewPlayerDealTag",
            children: Sx("newPlayerDeal:tag")
          })]
        }), (0, Xx.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, Xx.jsx)(Dx.b, {
            className: "NewPlayerDealPackAmount",
            amount: Ix.gems
          }), (0, Xx.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Sx("newPlayerDeal:split", {
              usual: Ix.usualGems.toLocaleString(),
              bonus: (Ix.gems - Ix.usualGems).toLocaleString()
            })
          })]
        }), (0, Xx.jsx)(Jx.l, {
          className: "NewPlayerDealBuy",
          loading: rx,
          onClick: tx,
          ariaLabel: Sx("newPlayerDeal:buyLabel", {
            amount: Ix.gems.toLocaleString(),
            price: jx
          }),
          children: Sx(Ox ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: jx
          })
        })]
      })
    }

    function Nx(xx) {
      let {
        view: Hx,
        needsLogin: Ox,
        busy: Kx,
        highlight: Jx,
        onBuy: tx
      } = xx;
      const {
        t: Sx
      } = (0, cx.D)();
      return (0, Xx.jsxs)("div", {
        className: hx()("NewPlayerDealPacks", Hx.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [Hx.packs.map(((xx, Hx) => (0, Xx.jsxs)(rx.Fragment, {
          children: [Hx > 0 && (0, Xx.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, Xx.jsx)("i", {})
          }), (0, Xx.jsx)(jx, {
            offered: xx,
            needsLogin: Ox,
            busy: Kx,
            highlight: Jx === xx.pack.packageId,
            onBuy: () => {
              tx(xx)
            }
          })]
        }, xx.pack.packageId))), (0, Xx.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, Xx.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: Sx("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  36064: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Fx,
      d: () => dx
    });
    Ox(36060);
    var rx = Ox(4456),
      Kx = Ox(1803),
      hx = Ox(3260),
      cx = Ox(4447),
      Jx = Ox(4422),
      tx = Ox(4454),
      Sx = Ox(4401),
      Dx = Ox(1360),
      ox = Ox(1662),
      ix = Ox(1289),
      Xx = Ox(1778),
      Ix = Ox(1641),
      jx = Ox(3579),
      Nx = Ox(3872),
      Ax = Ox(3825),
      fx = Ox(3828),
      Tx = Ox(3837),
      ax = Ox(1484);
    const Px = new tx.d(Sx.getBillingClient, Sx.addPurchaseRecordListener);
    let zx = !1;

    function Wx(xx, Hx) {
      null !== xx && (0, Ax.m)(xx) || ((0, Kx.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${Hx.pack.packageId}`
      }), null !== xx && (0, Ax.r)(xx), Fx(Hx.pack.gems))
    }

    function Yx(xx, Hx, Ox) {
      const Kx = (0, Ax.c)(Hx);
      switch (xx.kind) {
        case "completed":
          Wx(Kx, Ox);
          break;
        case "pending":
          hx = xx.intentId, cx = () => {
            Nx.h.refresh(), Wx(Kx, Ox)
          }, zx || (zx = !0, Px.listen()), Px.follow(hx, cx);
          break;
        case "unknownPackage":
          (0, Ax.F)(Hx, null);
          break;
        case "failed":
          xx.errorKey === rx.e.newPlayerDealUnavailable && (0, Ax.F)(Hx, null)
      }
      var hx, cx
    }

    function Fx(xx) {
      ox.NotificationProvider.showCustomPopup({
        body: Hx => (0, ax.jsx)(ux, {
          gems: xx,
          close: Hx
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function ux(xx) {
      let {
        gems: Hx,
        close: Ox
      } = xx;
      const {
        t: rx
      } = (0, Dx.D)();
      return (0, ax.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, ax.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, ax.jsx)(Ix.e, {
            name: "circle-check"
          }), (0, ax.jsx)(jx.b, {
            amount: Hx
          }), (0, ax.jsx)("span", {
            children: rx("newPlayerDeal:added")
          })]
        }), (0, ax.jsx)(Xx.l, {
          className: "NewPlayerDealAddedOk",
          onClick: Ox,
          children: rx("general:ok")
        })]
      })
    }

    function dx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cx.b;
      const {
        userContext: Ox
      } = (0, ix.b)(), {
        purchaseUnderWay: rx,
        notice: Kx,
        buy: tx
      } = (0, Jx.c)(Hx), Sx = (0, fx.i)(), Dx = Ox.mayBuy() || (0, hx.guestsMayBuy)(), ox = null === Sx ? !Dx : Sx.guest && !Ox.isLoggedIn();
      return {
        purchaseUnderWay: rx,
        notice: Kx,
        needsLogin: ox,
        buyPack: function(rx, Kx) {
          (0, Ax.y)("new_player_deal.buy", (0, Tx.d)(rx.arm, xx, Kx.pack.packageId)), null === Sx ? tx(function(xx) {
            return {
              sku: xx.pack.packageId,
              tier: xx.tier,
              amount: xx.pack.gems,
              bonusPercent: 0,
              package: xx.package
            }
          }(Kx), null, {
            followPending: !1
          }).then((xx => {
            Yx(xx, Ox, Kx)
          })) : ox ? Hx(Kx.pack.packageId, null) : Wx((0, Ax.c)(Ox), Kx)
        }
      }
    }
  },
  6062: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Nx
    });
    var rx = Ox(1271),
      Kx = Ox.n(rx),
      hx = Ox(5723),
      cx = Ox(1360),
      Jx = Ox(1641),
      tx = Ox(1778),
      Sx = Ox(1824),
      Dx = Ox(1662),
      ox = Ox(3759),
      ix = Ox(1484);
    const Xx = {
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

    function Ix(xx) {
      let {
        platform: Hx
      } = xx;
      const Ox = "youtube" === Hx;
      return (0, ix.jsxs)("span", {
        className: Kx()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Ox
        }),
        children: [Ox && (0, ix.jsx)(ox.d, {
          variant: "white"
        }), !Ox && (0, ix.jsx)(Jx.e, {
          name: Xx[Hx].icon,
          kit: "brands"
        })]
      })
    }

    function jx(xx) {
      let {
        platform: Hx,
        link: Ox,
        editable: rx,
        userContext: Kx,
        onLinksUpdated: ox
      } = xx;
      const {
        t: jx
      } = (0, cx.D)(), Nx = Xx[Hx];
      if (!Ox && !rx) return null;

      function Ax() {
        var xx;
        if (!Kx || !ox) return;
        Dx.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Nx.name
            }
          },
          prefixText: hx.v[Hx],
          placeholderText: "playBloxd",
          initialValue: null !== (xx = null === Ox || void 0 === Ox ? void 0 : Ox.handle) && void 0 !== xx ? xx : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Ox ? "general:remove" : void 0
        }).getResult().then((async xx => {
          if ("notificationTornDown" !== xx && null !== xx) try {
            "submit" === xx.type ? await Sx.b.setSocialLink(Kx, Hx, xx.value) : await Sx.b.clearSocialLink(Kx, Hx), ox()
          } catch (Ox) {
            console.error("Failed to update social link", Ox), Dx.NotificationProvider.showAlertPopup({
              title: Ox.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Ox) {
        const xx = `@${Ox.handle}`;
        return (0, ix.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: Nx.color
          },
          href: Ox.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, ix.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, ix.jsx)(Ix, {
              platform: Hx
            }), (0, ix.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, ix.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: xx
              })
            })]
          }), rx && (0, ix.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, tx.U)({
              stopPropagation: !0
            }),
            onClick: xx => {
              xx.stopPropagation(), xx.preventDefault(), Ax()
            },
            children: (0, ix.jsx)(Jx.e, {
              name: "pen-to-square"
            })
          }), !rx && (0, ix.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, ix.jsx)(Jx.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, ix.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: Nx.color
        },
        ...(0, tx.U)(),
        onClick: () => {
          Ax()
        },
        children: [(0, ix.jsx)(Ix, {
          platform: Hx
        }), (0, ix.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, ix.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Nx.name
          }), (0, ix.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: jx("homePage:profileSocialLinkAdd")
          })]
        }), (0, ix.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, ix.jsx)(Jx.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Nx(xx) {
      let {
        socialLinks: Hx,
        editable: Ox = !1,
        userContext: rx,
        onLinksUpdated: Kx
      } = xx;
      if (!Ox && 0 === Hx.length) return null;
      const cx = new Map(Hx.map((xx => [xx.platform, xx]))),
        Jx = Ox ? hx.r : Hx.map((xx => xx.platform));
      return (0, ix.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, ix.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Jx.map((xx => (0, ix.jsx)(jx, {
            platform: xx,
            link: cx.get(xx),
            editable: Ox,
            userContext: rx,
            onLinksUpdated: Kx
          }, xx)))
        })
      })
    }
  },
  36049: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx
    });
    var rx = Ox(64),
      Kx = Ox(4972);

    function hx() {
      const [xx, Hx] = (0, rx.useState)(!1);
      return (0, rx.useLayoutEffect)((() => {
        let xx = !0;
        return (0, Kx.e)().then((() => {
          xx && Hx(!0)
        })), () => {
          xx = !1
        }
      }), []), xx
    }
  },
  35926: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => jx,
      g: () => Ix
    });
    Ox(35929);
    var rx = Ox(1271),
      Kx = Ox.n(rx),
      hx = Ox(64),
      cx = Ox(35920);

    function Jx(xx, Hx) {
      return Math.max(1, Math.round(xx * Hx))
    }

    function tx(xx, Hx) {
      const Ox = Hx * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        rx = function(xx, Hx) {
          if (xx.lines) return Jx(xx.lineThickness, Hx) % 2;
          if (xx.dot) return Jx(xx.dotSize, Hx) % 2;
          return Sx(xx, Hx) % 2
        }(xx, Hx),
        Kx = Dx(xx.lineThickness * Ox, rx),
        hx = Jx(xx.lineLength, Ox),
        cx = Math.round(xx.gap * Ox),
        tx = xx.outline > 0 ? Jx(xx.outline, Ox) : 0,
        ix = [];
      if (xx.lines && (ix.push({
          x: Kx + cx,
          y: 0,
          w: hx,
          h: Kx,
          arm: "right"
        }), ix.push({
          x: -cx - hx,
          y: 0,
          w: hx,
          h: Kx,
          arm: "left"
        }), ix.push({
          x: 0,
          y: Kx + cx,
          w: Kx,
          h: hx,
          arm: "down"
        }), xx.tStyle || ix.push({
          x: 0,
          y: -cx - hx,
          w: Kx,
          h: hx,
          arm: "up"
        }), 0 === cx && ix.push({
          x: 0,
          y: 0,
          w: Kx,
          h: Kx
        })), xx.dot) {
        const Hx = Dx(xx.dotSize * Ox, rx),
          hx = xx.lines && 0 === cx && xx.dotSize > xx.lineThickness ? Math.max(Hx, Kx + 2) : Hx,
          Jx = (Kx - hx) / 2;
        ix.push({
          x: Jx,
          y: Jx,
          w: hx,
          h: hx
        })
      }
      const Xx = ix.map((xx => ({
        ...xx,
        x: xx.x - tx,
        y: xx.y - tx,
        w: xx.w + 2 * tx,
        h: xx.h + 2 * tx
      })));
      let Ix = null,
        jx = null;
      if (xx.circle) {
        const Hx = Jx(xx.circleThickness, Ox),
          hx = function(xx, Hx) {
            return xx + (xx % 2 === Hx ? 0 : 1)
          }(Sx(xx, Ox), rx),
          cx = (Kx - hx) / 2;
        Ix = ox(cx, hx, Hx), tx > 0 && (jx = ox(cx - tx, hx + 2 * tx, Hx + 2 * tx))
      }
      return {
        cell: Kx,
        fills: ix,
        outlines: tx > 0 ? Xx : [],
        ring: Ix,
        ringOutline: jx
      }
    }

    function Sx(xx, Hx) {
      return Math.round(xx.circleRadius * Hx * 2 + Jx(xx.circleThickness, Hx))
    }

    function Dx(xx, Hx) {
      return Math.max(2 - Hx, 2 * Math.round((xx - Hx) / 2) + Hx)
    }

    function ox(xx, Hx, Ox) {
      const rx = 2 * Ox >= Hx - 1;
      return {
        x: xx,
        y: xx,
        size: Hx,
        border: Math.min(Ox, Math.floor(Hx / 2)),
        filled: rx
      }
    }
    var ix = Ox(1484);
    const Xx = 1.4;

    function Ix(xx, Hx) {
      return xx && Hx ? `scale(${Xx})` : "scale(1)"
    }

    function jx(xx) {
      return "classic" === xx.settings.style ? (0, ix.jsx)(fx, {
        ...xx
      }) : (0, ix.jsx)(Fx, {
        ...xx
      })
    }
    const Nx = .125;

    function Ax(xx, Hx) {
      const Ox = {};
      if (xx.color !== cx.f.color && (Ox.color = (0, cx.k)(xx.color)), xx.opacity !== cx.f.opacity && (Ox.opacity = xx.opacity / 100), xx.outline !== cx.f.outline || xx.outlineColor !== cx.f.outlineColor) {
        const Hx = xx.outline,
          rx = (0, cx.k)(xx.outlineColor);
        Ox.textShadow = Hx > 0 ? `-${Hx}px 0 ${rx}, 0 ${Hx}px ${rx}, ${Hx}px 0 ${rx}, 0 -${Hx}px ${rx}` : "none"
      }
      if (xx.size !== cx.f.size) {
        const rx = xx.size / 100;
        Ox.fontSize = Hx ? `calc(max(1.3rem, 18px) * ${rx})` : `calc(1.3rem * ${rx})`, Ox.marginTop = `-${Nx}em`, Ox.transformOrigin = `50% calc(50% + ${Nx}em)`
      }
      return Ox
    }

    function fx(xx) {
      let {
        settings: Hx,
        touch: Ox,
        inPreview: rx,
        inEditor: hx,
        pressed: cx = !1,
        pressRef: Jx
      } = xx;
      return (0, ix.jsx)("div", {
        className: Kx()("Crosshair", {
          Touch: Ox,
          CrosshairInPreview: rx,
          CrosshairInEditor: hx || rx
        }),
        ref: Jx,
        style: {
          transform: Ix(cx, Hx.growOnClick),
          ...Ax(Hx, Ox)
        },
        children: "+"
      })
    }

    function Tx(xx, Hx) {
      return xx / Hx + "px"
    }

    function ax(xx, Hx, Ox, rx) {
      return {
        ...Wx(xx, Hx, Ox),
        width: Tx(xx.w, Ox),
        height: Tx(xx.h, Ox),
        background: rx
      }
    }

    function Px(xx, Hx, Ox) {
      return {
        left: Tx(xx.x, Hx),
        top: Tx(xx.y, Hx),
        width: Tx(xx.size, Hx),
        height: Tx(xx.size, Hx),
        borderWidth: Tx(xx.border, Hx),
        borderColor: Ox,
        background: xx.filled ? Ox : void 0
      }
    }
    const zx = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function Wx(xx, Hx, Ox) {
      const [rx, Kx] = xx.arm ? zx[xx.arm] : [0, 0], hx = Math.round(Hx * Ox);
      return {
        left: Tx(xx.x + rx * hx, Ox),
        top: Tx(xx.y + Kx * hx, Ox)
      }
    }

    function Yx(xx) {
      return xx.arm ? {
        "data-arm": xx.arm,
        "data-x": xx.x,
        "data-y": xx.y
      } : {}
    }

    function Fx(xx) {
      let {
        settings: Hx,
        inPreview: Ox,
        inEditor: rx,
        pressed: Jx = !1,
        spread: Sx,
        spreadRef: Dx
      } = xx;
      const ox = (0, hx.useRef)(null),
        {
          box: Ix,
          dpr: jx
        } = function(xx) {
          const [Hx, Ox] = (0, hx.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, hx.useLayoutEffect)((() => {
            const Hx = xx.current;
            if (!Hx) return;
            const rx = () => {
              const xx = Hx.getBoundingClientRect(),
                rx = window.devicePixelRatio || 1;
              Ox((Hx => Hx.dpr === rx && Hx.box.left === xx.left && Hx.box.top === xx.top && Hx.box.width === xx.width && Hx.box.height === xx.height ? Hx : {
                box: {
                  left: xx.left,
                  top: xx.top,
                  width: xx.width,
                  height: xx.height
                },
                dpr: rx
              }))
            };
            rx();
            const Kx = new ResizeObserver(rx);
            return Kx.observe(Hx), window.addEventListener("resize", rx), window.addEventListener("scroll", rx, !0), () => {
              Kx.disconnect(), window.removeEventListener("resize", rx), window.removeEventListener("scroll", rx, !0)
            }
          }), [xx]), Hx
        }(ox),
        Nx = (0, hx.useRef)(jx);
      Nx.current = jx;
      const Ax = tx(Hx, jx, Jx && Hx.growOnClick ? Xx : 1),
        fx = function(xx, Hx, Ox) {
          const rx = Math.round((xx.left + xx.width / 2) * Ox - Hx / 2),
            Kx = Math.round((xx.top + xx.height / 2) * Ox - Hx / 2);
          return {
            x: rx / Ox - xx.left,
            y: Kx / Ox - xx.top
          }
        }(Ix, Ax.cell, jx),
        Tx = (0, cx.k)(Hx.color),
        zx = (0, cx.k)(Hx.outlineColor),
        Fx = (0, hx.useRef)(0);
      (0, hx.useLayoutEffect)((() => {
        if (Dx) return Dx.current = xx => {
          var Hx;
          Fx.current = xx, null === (Hx = ox.current) || void 0 === Hx || Hx.querySelectorAll("[data-arm]").forEach((Hx => {
            Object.assign(Hx.style, Wx(function(xx) {
              return {
                x: Number(xx.dataset.x),
                y: Number(xx.dataset.y),
                arm: xx.dataset.arm
              }
            }(Hx), xx, Nx.current))
          }))
        }, () => {
          Dx.current = null
        }
      }), [Dx]);
      const ux = null !== Sx && void 0 !== Sx ? Sx : Fx.current;
      return (0, ix.jsx)("div", {
        ref: ox,
        className: Kx()("CrosshairShapes", {
          CrosshairInPreview: Ox,
          CrosshairInEditor: rx || Ox,
          CrosshairSpreads: void 0 !== Dx
        }),
        children: (0, ix.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: fx.x,
            top: fx.y,
            opacity: Hx.opacity / 100
          },
          children: (0, ix.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [Ax.ringOutline && (0, ix.jsx)("div", {
              className: "CrosshairRing",
              style: Px(Ax.ringOutline, jx, zx)
            }), Ax.outlines.map(((xx, Hx) => (0, ix.jsx)("div", {
              className: "CrosshairPart",
              ...Yx(xx),
              style: ax(xx, ux, jx, zx)
            }, `o${Hx}`))), Ax.ring && (0, ix.jsx)("div", {
              className: "CrosshairRing",
              style: Px(Ax.ring, jx, Tx)
            }), Ax.fills.map(((xx, Hx) => (0, ix.jsx)("div", {
              className: "CrosshairPart",
              ...Yx(xx),
              style: ax(xx, ux, jx, Tx)
            }, `f${Hx}`)))]
          })
        })
      })
    }
  },
  35933: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Dx,
      i: () => Nx,
      k: () => jx
    });
    var rx = Ox(35920);
    const Kx = "XH1-",
      hx = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      cx = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      Jx = ["color", "outlineColor"],
      tx = 1 + 3 * Jx.length + cx.length + 1,
      Sx = Math.ceil(8 * tx / Math.log2(62)),
      Dx = Kx.length + Sx;

    function ox(xx) {
      let Hx = 90;
      for (const Ox of xx) Hx = 31 * Hx + Ox & 255;
      return Hx
    }
    const ix = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      Xx = BigInt(ix.length);

    function Ix(xx, Hx) {
      let Ox = 0n;
      for (const Kx of xx) {
        const xx = ix.indexOf(Kx);
        if (xx < 0) return null;
        Ox = Ox * Xx + BigInt(xx)
      }
      if (Ox >> BigInt(8 * Hx) !== 0n) return null;
      const rx = [];
      for (let Kx = 0; Kx < Hx; Kx++) rx.unshift(Number(0xffn & Ox)), Ox >>= 8n;
      return rx
    }

    function jx(xx) {
      let Hx = "shapes" === xx.style ? 1 : 0;
      hx.forEach(((Ox, rx) => {
        xx[Ox] && (Hx |= 1 << rx + 1)
      }));
      const Ox = [Hx];
      for (const Kx of Jx) {
        const Hx = (0, rx.g)(Kx, xx[Kx]);
        Ox.push(Hx >> 16 & 255, Hx >> 8 & 255, 255 & Hx)
      }
      for (const Kx of cx) {
        const {
          min: Hx,
          step: hx
        } = rx.c[Kx];
        Ox.push(Math.round(((0, rx.g)(Kx, xx[Kx]) - Hx) / hx))
      }
      return Ox.push(ox(Ox)), Kx + function(xx, Hx) {
        let Ox = 0n;
        for (const Kx of xx) Ox = Ox << 8n | BigInt(Kx);
        let rx = "";
        for (let Kx = 0; Kx < Hx; Kx++) rx = ix[Number(Ox % Xx)] + rx, Ox /= Xx;
        return rx
      }(Ox, Sx)
    }

    function Nx(xx) {
      for (const Hx of xx.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${Sx}})`, "gi"))) {
        const xx = Ax(Ix(Hx[1], tx));
        if (xx) return xx
      }
      return null
    }

    function Ax(xx) {
      if (!xx || xx.length !== tx || ox(xx.slice(0, -1)) !== xx[xx.length - 1]) return null;
      const Hx = xx[0],
        Ox = {
          ...rx.f,
          style: 1 & Hx ? "shapes" : "classic"
        };
      hx.forEach(((xx, rx) => {
        Ox[xx] = 0 !== (Hx & 1 << rx + 1)
      }));
      let Kx = 1;
      for (const rx of Jx) Ox[rx] = xx[Kx] << 16 | xx[Kx + 1] << 8 | xx[Kx + 2], Kx += 3;
      for (const hx of cx) {
        const {
          min: Hx,
          step: cx
        } = rx.c[hx];
        Ox[hx] = (0, rx.g)(hx, Hx + xx[Kx] * cx), Kx++
      }
      return Ox
    }
  },
  35920: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx,
      f: () => Kx,
      g: () => hx,
      k: () => Sx,
      n: () => tx,
      o: () => Dx,
      s: () => Jx,
      u: () => cx
    });
    const rx = {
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
      Kx = Object.freeze({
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

    function hx(xx, Hx) {
      var Ox;
      const {
        min: hx,
        max: cx,
        step: Jx
      } = rx[xx];
      if (!Number.isFinite(Hx)) return Kx[xx];
      const tx = (null !== (Ox = String(Jx).split(".")[1]) && void 0 !== Ox ? Ox : "").length,
        Sx = Number((Math.round(Hx / Jx) * Jx).toFixed(tx));
      return Math.min(cx, Math.max(hx, Sx))
    }

    function cx(xx, Hx, Ox) {
      const rx = "number" === typeof Ox ? hx(Hx, Ox) : Ox;
      return {
        ...xx,
        [Hx]: rx
      }
    }

    function Jx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(Kx).every((rx => Ox.includes(rx) || xx[rx] === Hx[rx]))
    }

    function tx(xx) {
      return Jx(xx, Kx)
    }

    function Sx(xx) {
      return `#${xx.toString(16).padStart(6,"0")}`
    }

    function Dx(xx) {
      const Hx = /^#?([0-9a-f]{6})$/i.exec(xx.trim());
      return Hx ? parseInt(Hx[1], 16) : null
    }
  },
  35942: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => ox,
      h: () => ix
    });
    var rx = Ox(64),
      Kx = Ox(29),
      hx = Ox(35933),
      cx = Ox(35920);
    const Jx = "crosshairCode";
    let tx = null;
    const Sx = new Set;

    function Dx() {
      if (null === tx) {
        var xx;
        const Hx = Kx.g.getItem(Jx);
        tx = null !== (xx = "string" === typeof Hx ? (0, hx.i)(Hx) : null) && void 0 !== xx ? xx : cx.f
      }
      return tx
    }

    function ox(xx) {
      tx = xx, (0, cx.n)(xx) ? Kx.g.removeItem(Jx) : Kx.g.setItem(Jx, (0, hx.k)(xx));
      for (const Hx of Sx) Hx()
    }

    function ix() {
      const [xx, Hx] = (0, rx.useState)(Dx);
      return (0, rx.useEffect)((() => {
        const xx = () => {
          Hx(Dx())
        };
        return xx(), Ox = xx, Sx.add(Ox), () => {
          Sx.delete(Ox)
        };
        var Ox
      }), []), xx
    }
  },
  36005: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx,
      e: () => cx,
      i: () => hx
    });
    var rx = Ox(64);
    const Kx = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(xx) {
        var Hx;
        return null !== (Hx = this.inFlight.get(xx)) && void 0 !== Hx ? Hx : 0
      }
      setInFlight(xx, Hx) {
        this.getInFlight(xx) !== Hx && (this.inFlight.set(xx, Hx), this.notify())
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      getLanding(xx) {
        var Hx, Ox;
        return null !== (Hx = null === (Ox = this.landings.get(xx)) || void 0 === Ox ? void 0 : Ox.at(-1)) && void 0 !== Hx ? Hx : null
      }
      hasLanding(xx, Hx) {
        var Ox, rx;
        return null !== (Ox = null === (rx = this.landings.get(xx)) || void 0 === rx ? void 0 : rx.includes(Hx)) && void 0 !== Ox && Ox
      }
      addLanding(xx, Hx) {
        var Ox;
        const rx = null !== (Ox = this.landings.get(xx)) && void 0 !== Ox ? Ox : [];
        return this.landings.set(xx, [...rx, Hx]), this.notify(), () => {
          this.landings.set(xx, this.landings.get(xx).filter((xx => xx !== Hx))), this.notify()
        }
      }
      notify() {
        for (const xx of this.listeners) xx()
      }
    };

    function hx(xx, Hx) {
      const [Ox, hx] = (0, rx.useState)((() => Kx.getInFlight(xx)));
      return (0, rx.useLayoutEffect)((() => {
        const Hx = () => {
          hx(Kx.getInFlight(xx))
        };
        return Hx(), Kx.subscribe(Hx)
      }), [xx]), Math.max(0, Hx - Ox)
    }

    function cx(xx, Hx) {
      let Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, rx.useLayoutEffect)((() => {
        if (Ox) return Kx.addLanding(xx, Hx.current)
      }), [xx, Hx, Ox])
    }
  },
  36098: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx,
      d: () => hx
    });
    var rx = Ox(10452);
    let Kx = {
      open: async () => {
        throw new Error(rx.d.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function hx(xx) {
      Kx = xx
    }

    function cx() {
      return Kx
    }
  },
  10452: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx,
      f: () => Sx,
      h: () => Dx,
      i: () => tx
    });
    var rx = Ox(21);
    const Kx = 1500,
      hx = 1e3,
      cx = {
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
      Jx = new Set(Object.values(cx).filter((xx => "Error" === xx.type)).map((xx => xx.text)));

    function tx(xx) {
      return xx instanceof Error && Jx.has(xx.message) ? xx.message : void 0
    }

    function Sx(xx) {
      rx.j.ao("hideBottomMessage", xx.text)
    }

    function Dx(xx) {
      var Hx;
      const Ox = null !== (Hx = xx.timeoutMs) && void 0 !== Hx ? Hx : "Error" === xx.type ? Kx : hx;
      rx.j.ao("showBottomMessage", {
        message: xx.text,
        timeoutLength: Ox,
        type: xx.type
      })
    }
  },
  35912: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx,
      i: () => Kx
    });
    var rx = Ox(17);

    function Kx(xx, Hx) {
      return xx && !Hx
    }

    function hx() {
      return Kx(rx.b.get("isTouchScreen"), rx.b.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  5863: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx,
      d: () => hx,
      h: () => Kx
    });
    let rx = null;

    function Kx(xx) {
      rx = xx
    }

    function hx() {
      return rx
    }

    function cx(xx) {
      return "bloxd" === xx.site && !xx.isMobileApp && !xx.isTouchScreen
    }
  },
  35883: (xx, Hx, Ox) => {
    function rx(xx, Hx) {
      return xx && !Hx
    }
    Ox.d(Hx, {
      c: () => rx
    })
  },
  35895: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx
    });
    var rx = Ox(1518);

    function Kx() {
      var xx, Hx;
      return null !== (xx = null === (Hx = screen.orientation) || void 0 === Hx ? void 0 : Hx.type) && void 0 !== xx ? xx : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const hx = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && Kx() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = Kx(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, rx.gj)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const xx of this.resizers) xx()
          }
        }), 1e3)
      }
      heldSizer(xx) {
        let Hx = !1;
        return () => {
          if (Hx && this.isHeld()) return null;
          const Ox = xx();
          return Hx ||= null !== Ox, Ox
        }
      }
      onRelease(xx) {
        return this.resizers.add(xx), () => {
          this.resizers.delete(xx)
        }
      }
    }
  },
  35846: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => fx,
      e: () => Sx,
      h: () => jx,
      k: () => Ix
    });
    var rx = Ox(170),
      Kx = Ox(1452),
      hx = Ox(1373),
      cx = Ox(1294),
      Jx = Ox(2073);
    const tx = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Sx(xx) {
      return tx[xx]
    }

    function Dx(xx) {
      return (0, Jx.e)(xx) ? "outdated" : xx instanceof rx.c ? 429 === xx.httpCode ? "busy" : "server" : "offline"
    }

    function ox(xx, Hx, Ox) {
      return (0, cx.postJsonWithMetricsCookiesAndJsonResponse)(`${hx.clientSideServerUrls.indexUrl}${Hx}`, Ox, {
        retries: 3
      }, xx.getMetricsCookies()).catch((xx => (console.error("Bad response from the server when trying to change name:", Hx, xx), {
        outcome: "failed",
        failure: Dx(xx)
      })))
    }

    function ix(xx) {
      return "outcome" in xx && "failed" === xx.outcome
    }

    function Xx(xx) {
      return console.error("Error when trying to get with new name from DB", xx), {
        outcome: "refused",
        message: xx
      }
    }
    async function Ix(xx) {
      const Hx = await ox(xx, "/index/name/random", {});
      return ix(Hx) ? Hx : "err" in Hx ? Xx(Hx.err) : (xx.setPlayerName(Hx.name), {
        outcome: "changed",
        name: Hx.name
      })
    }
    async function jx(xx, Hx) {
      const Ox = await ox(xx, "/index/name/update", {
        name: Hx
      });
      return ix(Ox) ? Ox : "err" in Ox ? Xx(Ox.err) : Ox.nameExists ? {
        outcome: "taken"
      } : (xx.setPlayerName(Hx), {
        outcome: "changed",
        name: Hx
      })
    }

    function Nx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const rx = 1 === Hx ? 1 : 10 ** (Hx - 1),
        hx = String(rx + Math.floor(Ox() * (10 ** Hx - rx)));
      return `${xx.slice(0,Kx.h-Hx)}${hx}`
    }
    const Ax = [1, 2, 3, 4];
    async function fx(xx, Hx) {
      const Ox = await jx(xx, Hx);
      if ("taken" !== Ox.outcome) return Ox;
      for (const rx of Ax) {
        const Ox = Nx(Hx, rx),
          Kx = await jx(xx, Ox);
        if ("taken" !== Kx.outcome) return Kx
      }
      return {
        outcome: "taken"
      }
    }
  },
  35900: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Jx,
      e: () => tx
    });
    var rx = Ox(17);
    const Kx = 24,
      hx = "farNametags",
      cx = 1e5;

    function Jx() {
      var xx;
      return null === (xx = rx.b.get("showDistantNametags")) || void 0 === xx || xx
    }

    function tx() {
      var xx;
      return null !== (xx = function() {
        const xx = new URLSearchParams(window.location.search).get(hx),
          Hx = null === xx || "" === xx ? NaN : Number(xx);
        return Number.isFinite(Hx) && Hx >= 0 ? Math.min(Hx, cx) : null
      }()) && void 0 !== xx ? xx : Jx() ? 0 : Kx
    }
  },
  36025: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx,
      e: () => ox,
      i: () => Dx
    });
    const rx = .01,
      Kx = .08,
      hx = .01,
      cx = 5,
      Jx = 100,
      tx = 40,
      Sx = 800;

    function Dx(xx, Hx, Ox) {
      return {
        ...xx,
        alpha: xx.alpha - Hx * rx,
        beta: Math.min(Math.PI - hx, Math.max(hx, xx.beta - Ox * rx))
      }
    }

    function ox(xx) {
      const {
        canvas: Hx
      } = xx;
      let Ox = null;
      const rx = xx => {
          var rx;
          Ox = {
            pointer: xx.pointerId,
            x: xx.clientX,
            y: xx.clientY
          }, null === (rx = Hx.setPointerCapture) || void 0 === rx || rx.call(Hx, xx.pointerId)
        },
        hx = Hx => {
          var rx;
          const Kx = xx.orbit;
          if ((null === (rx = Ox) || void 0 === rx ? void 0 : rx.pointer) !== Hx.pointerId || null === Kx) return;
          const hx = Hx.clientX - Ox.x,
            cx = Hx.clientY - Ox.y;
          Ox = {
            ...Ox,
            x: Hx.clientX,
            y: Hx.clientY
          }, xx.setOrbit({
            ...Dx(Kx, hx, cx),
            radius: Kx.radius
          })
        },
        ox = xx => {
          var Hx;
          (null === (Hx = Ox) || void 0 === Hx ? void 0 : Hx.pointer) === xx.pointerId && (Ox = null)
        },
        ix = Hx => {
          const Ox = xx.orbit;
          if (null === Ox) return;
          Hx.preventDefault();
          const rx = Hx.deltaY * (Hx.deltaMode === WheelEvent.DOM_DELTA_LINE ? tx : Hx.deltaMode === WheelEvent.DOM_DELTA_PAGE ? Sx : 1),
            hx = Math.min(Jx, Math.max(cx, Ox.radius + rx * Kx));
          xx.setOrbit({
            ...Ox,
            radius: hx
          })
        };
      return Hx.style.touchAction = "none", Hx.addEventListener("pointerdown", rx), Hx.addEventListener("pointermove", hx), Hx.addEventListener("pointerup", ox), Hx.addEventListener("pointercancel", ox), Hx.addEventListener("wheel", ix, {
        passive: !1
      }), () => {
        Hx.removeEventListener("pointerdown", rx), Hx.removeEventListener("pointermove", hx), Hx.removeEventListener("pointerup", ox), Hx.removeEventListener("pointercancel", ox), Hx.removeEventListener("wheel", ix)
      }
    }
  },
  35905: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Sx,
      e: () => ox,
      g: () => Dx
    });
    var rx = Ox(295),
      Kx = Ox(99),
      hx = Ox(136),
      cx = Ox(128),
      Jx = Ox(757);
    const tx = new Set(["mali_bifrost"]);

    function Sx() {
      if (Jx.g) return;
      const xx = (0, Kx.pageOperatingSystem)();
      if ("android" !== xx && "windows" !== xx || (0, Jx.c)("webgl_default")) return;
      if ("windows" === xx) return xx => "qualcomm" === (0, Kx.normaliseGpuVendor)((0, cx.c)(xx).vendor);
      const Hx = (0, hx.m)(),
        Ox = null === Hx ? (0, rx.p)() : (0, rx.g)(Hx.vendor, Hx.renderer);
      return null !== Ox && tx.has(Ox) ? xx => (0, rx.m)((0, cx.c)(xx).vendor, Ox) : void 0
    }

    function Dx(xx, Hx) {
      return xx ? () => !0 : Hx()
    }
    async function ox(xx) {
      try {
        const Hx = Dx(xx, Sx),
          Ox = navigator.gpu;
        if (void 0 === Hx || void 0 === Ox) return !1;
        const rx = await (0, cx.j)(Ox, {
          seed: !1,
          compatibility: Hx
        });
        return "string" !== typeof rx && rx.compatibility && !(0, cx.h)(rx.adapter)
      } catch (Hx) {
        return console.error("WebGPU compatibility-mode adapter request failed.", Hx), !1
      }
    }
  },
  36014: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx,
      g: () => cx
    });
    const rx = [{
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

    function Kx(xx) {
      let Hx, Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof xx) {
        if (!Number.isFinite(xx)) return "0";
        if (Math.abs(xx) < 100) {
          const Hx = xx < 0 ? "-" : "",
            Ox = Math.abs(xx);
          return Ox >= 10 ? `${Hx}${Ox.toFixed(1).replace(/\.0$/,"")}` : `${Hx}${Ox.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Hx = BigInt(Math.floor(xx))
      } else Hx = xx;
      const Kx = Hx < 0n ? -Hx : Hx,
        hx = Hx < 0n ? "-" : "",
        cx = Kx.toString();
      if (cx.length <= Ox) return `${hx}${cx}`;
      const Jx = 3 * Math.floor((cx.length - 1) / 3);
      if (Jx < 3) return `${hx}${cx}`;
      if (Jx > 3 * rx.length) {
        const xx = cx[0],
          Hx = cx.slice(1, 3).replace(/0+$/, "");
        return `${hx}${Hx?`${xx}.${Hx}`:xx}e${cx.length-1}`
      }
      const {
        threshold: tx,
        suffix: Sx
      } = rx[rx.length - Jx / 3], Dx = Kx / tx, ox = Number(1000n * (Kx % tx) / tx), ix = Number(Dx) + ox / 1e3;
      let Xx;
      return Xx = ix >= 100 ? Math.floor(ix).toString() : ix >= 10 ? ix.toFixed(1).replace(/\.0$/, "") : ix.toFixed(2).replace(/\.?0+$/, ""), `${hx}${Xx}${Sx}`
    }
    const hx = rx.map((xx => {
      let {
        threshold: Hx,
        suffix: Ox
      } = xx;
      return {
        threshold: Number(Hx),
        suffix: Ox
      }
    })).filter((xx => {
      let {
        threshold: Hx
      } = xx;
      return Number.isFinite(Hx)
    }));

    function cx(xx) {
      const Hx = Math.abs(xx),
        Ox = xx < 0 ? "-" : "";
      for (const {
          threshold: rx,
          suffix: Kx
        }
        of hx)
        if (Hx >= rx) {
          const xx = Hx / rx;
          if (xx >= 1e3) return `${Ox}${Hx.toExponential(2).replace("e+","e")}`;
          let hx;
          return hx = xx >= 100 ? Math.floor(xx).toString() : xx >= 10 ? xx.toFixed(1).replace(/\.0$/, "") : xx.toFixed(2).replace(/\.?0+$/, ""), `${Ox}${hx}${Kx}`
        } return `${Ox}${Hx}`
    }
  },
  35978: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Dx,
      d: () => ix,
      h: () => ox,
      l: () => cx,
      p: () => Sx,
      t: () => tx
    });
    var rx = Ox(409);
    const Kx = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      hx = {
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

    function cx(xx) {
      var Hx;
      return null !== (Hx = hx[xx]) && void 0 !== Hx ? Hx : {
        translationKey: ""
      }
    }
    const Jx = {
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

    function tx(xx) {
      return Kx.includes(xx)
    }

    function Sx(xx) {
      var Hx;
      return !0 === (null === xx || void 0 === xx || null === (Hx = xx.customAttributes) || void 0 === Hx ? void 0 : Hx.cannotEnchant)
    }

    function Dx(xx, Hx) {
      const {
        max: Ox
      } = Jx[xx].at(-1);
      return Hx <= Ox
    }

    function ox(xx) {
      const Hx = Math.sin(xx / 80),
        Ox = xx => {
          if (xx <= 0) return 0;
          if (xx > 1) return 1;
          let Hx = 0;
          const Ox = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let rx = 0; rx < Ox.length; rx++) {
            Hx += (rx % 2 === 0 ? 1 : -1) * Ox[rx] * Math.pow(xx, 2 + rx) / (2 + rx)
          }
          return 72 * Hx
        },
        rx = .3 - .78 * Hx,
        Kx = .5 - .78 * Hx,
        hx = .6 - .7 * Hx,
        cx = .8 - .6 * Hx;
      let Jx = Ox(rx),
        tx = Ox(Kx) - Jx,
        Sx = Ox(hx) - tx - Jx,
        Dx = Ox(cx) - Sx - tx - Jx;
      rx < .041 && (tx /= 1 - Jx, Sx /= 1 - Jx, Dx /= 1 - Jx, Jx = 0), Kx < .041 && (Jx /= 1 - tx, Sx /= 1 - tx, Dx /= 1 - tx, tx = 0), hx < .041 && (Jx /= 1 - Sx, tx /= 1 - Sx, Dx /= 1 - Sx, Sx = 0), cx < .041 && (Jx /= 1 - Dx, tx /= 1 - Dx, Sx /= 1 - Dx, Dx = 0);
      return {
        commonProb: Jx,
        uncommonProb: tx,
        rareProb: Sx,
        epicProb: Dx,
        legendaryProb: 1 - (Dx + Sx + tx + Jx)
      }
    }

    function ix(xx, Hx) {
      const {
        min: Ox,
        max: Kx
      } = Jx[xx][Hx], hx = rx.b.sampleUniformIntDistribution(Ox, Kx, "includeMax");
      return {
        ...ox(hx),
        level: hx
      }
    }
  },
  35963: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx,
      f: () => Kx,
      g: () => Jx,
      i: () => hx,
      k: () => cx
    });
    const rx = 4194304,
      Kx = 16777216,
      hx = 25,
      cx = 4096,
      Jx = 8192
  },
  35957: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx,
      e: () => tx,
      g: () => Kx,
      j: () => Jx,
      l: () => cx,
      n: () => Dx,
      p: () => Sx,
      r: () => ox
    });
    var rx = Ox(35963);
    const Kx = "/v1/part",
      hx = "/v1/finish",
      cx = "/v1/release",
      Jx = "/v1/relay",
      tx = rx.b,
      Sx = 6e4,
      Dx = 15e3;

    function ox(xx) {
      return Math.ceil(xx / 16384 * 1e3)
    }
  },
  35929: () => {},
  36060: () => {},
  14472: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAaUlEQVR4AWyOQQ6AIAwECwGNr/HkYzz4Hy9+WEkq01BDDCRDy3ZbGo9rU2c/V+1Bj9JOeW7RokaTBO0zpDxJXmYJKXjdohlwOqbWi4YaJFIgcYEIaGAT+JvHCDNQ8El9ziQz/BdzE00vAAAA//+cTXaSAAAABklEQVQDAHI9N5g1NM74AAAAAElFTkSuQmCC"
  },
  15650: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAGBJREFUGJVNjjEOxEAIA+dW22Rpk2+nSndPZFtMewU6FBdIjJHx536+ABARUl7XCbjvyV9mJqX7BtY6RkS0t9bRc0op5ZuaGTAqtPZCpfG+AqSs8FFlulh7s6j7rh9d9wclFjd0V4Z2HAAAAABJRU5ErkJggg=="
  },
  17119: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAbUlEQVR4nESOSwqAMAxEow0pive/gIcTBBdSsZh+NG20DlnkM8MLhnXuzHSnAwBaI8LIV2RXOiIkaGfMKfXGyByZparbyQZpGNUV/KaHGrWowZKVgSx8Qr8vzdXgAkYFCIn9mZP7E8pQ1Q9fzAMAAP//PTNTFgAAAAZJREFUAwAk1D9dXrbJngAAAABJRU5ErkJggg=="
  },
  17617: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAE1JREFUGJVNjsEOwDAIQp/GZv3/j+xx5zVbsh0wZFxEImCsc88RRwHsB5OaI8SA636hjwosNXSUWuRTphxp5iahHX+pozQs+Yt0rU1SPg0CIfgDMgomAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);