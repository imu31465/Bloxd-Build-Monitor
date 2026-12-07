export const id = 101;
export const ids = [101, 253];
export const modules = {
  36787: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      EverythingMenu: () => Iw
    });
    var Zx = gx(74),
      Px = gx(92),
      Ux = gx(1352),
      bx = gx.n(Ux),
      Fx = gx(1693),
      fx = gx(1429),
      zx = gx(2616),
      kx = gx(1770),
      sx = gx(1363),
      ax = gx(1526);

    function wx(xx) {
      return !!xx.iconElement || !!xx.faIcon
    }

    function Nx(xx) {
      let {
        items: px,
        link: gx,
        onClick: Zx,
        selectedItemId: Px,
        className: Ux,
        padStartsOnTab: Nx = !0
      } = xx;
      const {
        t: lx
      } = (0, fx.D)(), Ix = (0, sx.m)(), cx = [];
      for (const bx of px) {
        var vx;
        const xx = cx[cx.length - 1];
        var dx;
        if (xx && xx.title === (null !== (vx = bx.section) && void 0 !== vx ? vx : null)) xx.items.push(bx);
        else cx.push({
          title: null !== (dx = bx.section) && void 0 !== dx ? dx : null,
          items: [bx]
        })
      }
      const Yx = Ix && px.every(wx);
      return (0, ax.jsxs)("div", {
        className: bx()("MenuSideBarBody", Ux),
        "data-pad-tabs": "2",
        children: [cx.map(((xx, px) => {
          var gx;
          return (0, ax.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [xx.title && (0, ax.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: lx(xx.title)
            }), xx.items.map((xx => {
              var px;
              const gx = wx(xx);
              return (0, ax.jsxs)("div", {
                "data-pad-tab": !0,
                "data-pad-selected": Px === xx.id ? "true" : void 0,
                "data-pad-default-focus": Nx && Px === xx.id || void 0,
                className: bx()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: Px === xx.id
                }),
                onClick: () => {
                  Zx(xx.id)
                },
                children: [gx && (0, ax.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (px = xx.iconElement) && void 0 !== px ? px : (0, ax.jsx)(Fx.b, {
                    name: xx.faIcon
                  })
                }), (!Ix || !gx) && (0, ax.jsx)("div", {
                  children: lx(xx.title)
                }), xx.redDot && (0, ax.jsx)(zx.b, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, xx.id)
            }))]
          }, null !== (gx = xx.title) && void 0 !== gx ? gx : px)
        })), gx && (0, ax.jsxs)("div", {
          ...(0, kx.$)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": Yx ? lx(gx.title) : void 0,
          title: Yx ? lx(gx.title) : void 0,
          onClick: gx.onClick,
          children: [(0, ax.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, ax.jsx)(Fx.b, {
              name: gx.faIcon
            })
          }), !Yx && (0, ax.jsx)("div", {
            children: lx(gx.title)
          }), !Yx && (0, ax.jsx)(Fx.b, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var lx = gx(6160);

    function Ix(xx) {
      let {
        columnRef: px,
        shown: gx = !0,
        ...Px
      } = xx;
      const Ux = (0, Zx.useRef)(null),
        {
          before: fx,
          after: zx
        } = (0, lx.f)(Ux, "y");
      return (0, Zx.useLayoutEffect)((() => {
        const xx = Ux.current,
          px = xx.querySelector(".ActiveMenuSideBarBodyTab");
        if (!px || 0 === xx.clientHeight) return;
        const gx = parseFloat(getComputedStyle(xx).scrollPaddingTop) || 0,
          Zx = xx.getBoundingClientRect(),
          Px = px.getBoundingClientRect();
        Px.top < Zx.top + gx ? xx.scrollTop -= Zx.top + gx - Px.top : Px.bottom > Zx.bottom - gx && (xx.scrollTop += Px.bottom - (Zx.bottom - gx))
      }), [Px.selectedItemId, gx]), (0, ax.jsxs)("div", {
        ref: px,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, ax.jsx)("div", {
          ref: Ux,
          className: bx()("MenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: fx,
            MenuSidebarScrollMoreBelow: zx
          }),
          children: (0, ax.jsx)(Nx, {
            ...Px
          })
        }), zx && (0, ax.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, ax.jsx)(Fx.b, {
            name: "angle-down"
          })
        })]
      })
    }
    var cx = gx(3618),
      vx = gx(1369),
      dx = gx(3876),
      Yx = gx(4462),
      qx = gx(110),
      hx = gx(2406),
      nx = gx(3780),
      ox = gx(3787),
      Lx = gx(2074),
      Tx = gx(1780),
      Cx = gx(7045),
      Hx = gx(24),
      Bx = gx(36796);

    function ex(xx) {
      let {
        setApplySettingsCallback: px
      } = xx;
      const {
        clientEscMenuOptions: gx
      } = (0, Hx.p)(["clientEscMenuOptions"]), [Px, Ux] = (0, Zx.useState)(!1), [bx, Fx] = (0, Zx.useState)(!1), [fx, zx] = (0, Zx.useState)(6400), [sx, wx] = (0, Zx.useState)(3600), [Nx, lx] = (0, Zx.useState)(!1), [Ix, cx] = (0, Zx.useState)(!1);

      function vx(xx) {
        const px = "screenshot" === xx ? Fx : Ux;
        px(!0);
        const gx = Nx ? "normals" : Ix ? "depth" : null;
        Bx.devTools.downloadScene(xx, {
          width: fx,
          height: sx,
          colouring: gx
        }).catch((xx => {
          console.error("Couldn't download the scene", xx)
        })).finally((() => {
          px(!1)
        }))
      }
      return (0, ax.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, ax.jsx)(Cx.b, {
          label: "Disable Ambient Occlusion",
          checked: gx.disableAmbientOcclusion,
          onClick: xx => {
            Hx.e.setClientEscMenuOptions({
              disableAmbientOcclusion: xx
            }), px((() => Cx.i))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), Bx.devTools.supports("ambientLight") && (0, ax.jsx)(Cx.h, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: gx.ambientLightIntensity,
          onChange: xx => {
            Bx.devTools.setAmbientLightIntensity(xx).then((() => {
              Hx.e.setClientEscMenuOptions({
                ambientLightIntensity: xx
              })
            })).catch((xx => {
              console.error("Couldn't set the ambient light", xx)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), Bx.devTools.supports("weaponRaycasts") && (0, ax.jsx)(Cx.b, {
          label: "Show Weapon Raycasts",
          checked: gx.showWeaponRaycasts,
          onClick: xx => {
            Hx.e.setClientEscMenuOptions({
              showWeaponRaycasts: xx
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), Bx.devTools.supports("sceneDownload") && (0, ax.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, ax.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, ax.jsx)(Cx.b, {
              label: "Apply normal-based coloring",
              checked: Nx,
              onClick: xx => {
                lx(xx), xx && cx(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, ax.jsx)(Cx.b, {
              label: "Apply depth-based coloring",
              checked: Ix,
              onClick: xx => {
                cx(xx), xx && lx(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, ax.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, ax.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, ax.jsx)(Lx.d, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (xx, px) => {
                  const gx = parseInt(xx) || 6400;
                  zx(gx)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: fx.toString()
              }), (0, ax.jsx)("span", {
                children: "X"
              }), (0, ax.jsx)(Lx.d, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (xx, px) => {
                  const gx = parseInt(xx) || 3600;
                  wx(gx)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: sx.toString()
              })]
            }), (0, ax.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, ax.jsxs)(kx.g, {
                onClick: () => {
                  vx("screenshot")
                },
                disabled: bx,
                children: [bx && (0, ax.jsx)(Tx.e, {}), "Download Screenshot"]
              }), (0, ax.jsxs)(kx.g, {
                onClick: () => {
                  vx("glb")
                },
                disabled: Px,
                children: [Px && (0, ax.jsx)(Tx.e, {}), "Download GLB"]
              })]
            })]
          }), (0, ax.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var Xx = gx(11287),
      yx = gx(825),
      Dx = gx(1376),
      Jx = gx(6281),
      Qx = gx(36812),
      Kx = gx(4334),
      Wx = gx(4356),
      tx = gx(1844),
      Ox = gx(1498),
      Vx = gx(787),
      Mx = gx(2585),
      Gx = gx(2673),
      Sx = gx(1834),
      ux = gx(488),
      ix = gx(730),
      rx = gx(3795),
      mx = gx(2535);
    const Ex = "store:retiredRankEnds";

    function jx(xx) {
      let {
        until: px,
        className: gx
      } = xx;
      const {
        t: Zx,
        selectedLanguage: Px
      } = (0, fx.D)(), Ux = new Date(px).toLocaleDateString((0, fx.o)(Px.code, Ex), {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      return (0, ax.jsx)("span", {
        className: gx,
        children: Zx(Ex, {
          date: Ux
        })
      })
    }
    var Rx = gx(739),
      Ax = gx(4241),
      xp = gx(1648),
      pp = gx(4191),
      gp = gx(4536);

    function Zp(xx) {
      let {
        preview: px
      } = xx;
      const {
        t: gx
      } = (0, fx.D)(), Zx = (0, gp.i)(px, "store:retiredRankRefundText");
      return (0, ax.jsx)(ax.Fragment, {
        children: gx("store:retiredRankRefundText", {
          time: Zx,
          amount: px.premiumCurrency.toLocaleString()
        })
      })
    }

    function Pp(xx, px) {
      xp.NotificationProvider.showAlertPopup({
        title: xx,
        textOpts: px,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function Up(xx, px, gx) {
      const Zx = px instanceof Rx.b ? px.errorMessageForUser : null;
      null === Zx && console.error(`Retired rank refund: ${xx} failed:`, px), Pp(null !== Zx && void 0 !== Zx ? Zx : gx)
    }

    function bp(xx) {
      let {
        className: px
      } = xx;
      const {
        t: gx
      } = (0, fx.D)(), [Px, Ux] = (0, Zx.useState)(!1);
      return (0, ax.jsx)(kx.j, {
        className: px,
        loading: Px,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          Ux(!0), async function() {
            let xx;
            try {
              xx = await (0, Ax.k)()
            } catch (px) {
              return void Up("loading the preview", px, "store:rankCheckFailed")
            }
            if (!0 === await xp.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, ax.jsx)(Zp, {
                  preview: xx
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const xx = await (0, Ax.p)();
              (await Dx.userContextManager.getCurrentUserContext()).setRanks(xx.ranks), pp.premiumCurrencyWalletStore.refresh(), Pp("store:retiredRankRefunded", {
                title: {
                  amount: xx.premiumCurrency.toLocaleString()
                }
              })
            } catch (px) {
              Up("refunding", px, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            Ux(!1)
          }))
        },
        children: gx("store:retiredRankRefund")
      })
    }
    var Fp = gx(4340),
      fp = gx(2502),
      zp = gx(4268),
      kp = gx(2514),
      sp = gx(1233),
      ap = gx(4259);
    const wp = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function Np(xx, px) {
      return null !== px && void 0 !== px ? px : zp.n[xx]
    }

    function lp(xx, px) {
      let {
        store: gx,
        managementUrl: Zx
      } = xx;
      if (!(0, zp.h)(gx)) return null;
      return {
        store: gx,
        url: gx === px || !(0, kp.b)(px) ? Np(gx, Zx) : null
      }
    }
    async function Ip() {
      try {
        return function(xx) {
          const px = new Map;
          for (const {
              store: gx,
              status: Zx,
              autoRenewStatus: Px,
              managementUrl: Ux
            }
            of Object.values(xx.subscriptions)) !(0, zp.h)(gx) || (0, zp.l)(Zx) || "willNotRenew" === Px || px.has(gx) || px.set(gx, Np(gx, Ux));
          return Array.from(px, (xx => {
            let [px, gx] = xx;
            return {
              store: px,
              managementUrl: gx
            }
          }))
        }(await (0, sp.k)((0, ap.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (xx) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", xx), null
      }
    }
    var cp = gx(4272),
      vp = gx(142),
      dp = gx(2663),
      Yp = gx(1986),
      qp = gx(1480),
      hp = gx(4039),
      np = gx(4289);

    function op(xx, px, gx) {
      const Zx = ix.m[(0, ix.i)(ix.m, px)],
        Px = void 0 === Zx ? void 0 : (0, vp.d)(xx.entitlements, Zx.entitlementId);
      return void 0 === Px || null === Px.expiresAt || (0, zp.e)(Px) <= gx ? null : Px.willRenew && null === Px.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(Px.expiresAt, gx)
      } : {
        renews: !1,
        at: (0, zp.e)(Px)
      }
    }
    var Lp = gx(4253);
    const Tp = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function Cp() {
      (0, dp.c)({
        titleKey: "payments:logInToManageSubscription"
      })
    }
    async function Hp() {
      try {
        var xx;
        const {
          offering: px
        } = await (0, ap.getBillingClient)().getOfferings((0, rx.n)(ix.d.id).placementId);
        return null !== (xx = null === px || void 0 === px ? void 0 : px.packages.find(Lp.isPricedPackage)) && void 0 !== xx ? xx : null
      } catch (px) {
        return console.warn("Billing: loading the rank plan's price failed:", px), null
      }
    }

    function Bp(xx) {
      const {
        userContext: px
      } = (0, vx.c)(), {
        superRankInfo: gx
      } = px, Px = (0, fp.usePurchasesAllowed)(), Ux = (0, ux.Rc)(gx), bx = xx && Px && (Ux || px.ranksMayChange), [Fx, fx] = (0, Zx.useState)(null), [zx, kx] = (0, Zx.useState)(!1), [sx, ax] = (0, Zx.useState)(!1), [wx, Nx] = (0, Zx.useState)(null);
      (0, Zx.useEffect)((() => {
        if (!bx) return;
        let xx = !1;
        const gx = () => {
          Promise.all([(0, ap.getBillingClient)().getSubscriptions(), Hp()]).then((gx => {
            let [Zx, Px] = gx;
            xx || (fx({
              for: px,
              answer: Zx,
              pkg: Px
            }), kx(!1))
          }), (px => {
            console.error("Billing: loading the player's subscriptions failed:", px), xx || kx(!0)
          }))
        };
        gx();
        const Zx = Yp.e.addRefetchListener("billing", gx);
        return () => {
          xx = !0, Zx()
        }
      }), [bx, px]);
      const lx = bx && Ux && null !== Fx && Fx.for === px ? function(xx, px, gx, Zx) {
        var Px;
        const {
          customerInfo: Ux,
          actions: bx
        } = xx, Fx = ix.m[(0, ix.i)(ix.m, px)], fx = void 0 === Fx ? void 0 : (0, vp.d)(Ux.entitlements, Fx.entitlementId), zx = op(Ux, px, Zx);
        if (void 0 === fx || null === zx) return null;
        const kx = Object.entries(Ux.subscriptions).find((xx => {
          let [, px] = xx;
          return px.productId === fx.productId && px.store === fx.store && !(0, zp.l)(px.status)
        }));
        if (void 0 === kx) return null;
        const [sx, ax] = kx, wx = (0, fp.getBillingStore)(), Nx = (null === gx || void 0 === gx ? void 0 : gx.productId) === ax.productId && ax.store === wx;
        return {
          key: sx,
          tierId: px,
          info: ax,
          actions: null !== (Px = (0, vp.d)(bx, sx)) && void 0 !== Px ? Px : Tp,
          date: zx,
          pkg: Nx ? gx : null,
          storePage: lp(ax, wx)
        }
      }(Fx.answer, gx.tier, Fx.pkg, Date.now()) : null;

      function Ix() {
        return !(0, fp.sessionActsForAccount)(px) && (Cp(), !0)
      }

      function cx(xx) {
        xx instanceof cp.b && "loginRequired" === xx.code ? Cp() : Nx(function(xx) {
          return xx instanceof cp.b && "storeUnavailable" === xx.code ? (console.warn("Billing: the store didn't take a subscription change:", xx), "store:subscriptionStoreUnavailable") : xx instanceof cp.b && "subscriptionActionUnavailable" === xx.code ? (console.warn("Billing: a subscription action billing no longer offers:", xx), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", xx), "store:subscriptionChangeFailed")
        }(xx))
      }
      return {
        subscription: lx,
        loadFailed: bx && Ux && zx,
        busy: sx,
        errorKey: wx,
        change: async function(xx, gx) {
          if (null === lx || sx || Ix()) return;
          if (void 0 !== gx && !await gx()) return;
          ax(!0), Nx(null);
          const Zx = (0, ap.getBillingClient)();
          try {
            const gx = await ("cancel" === xx ? Zx.cancelSubscription(lx.key) : Zx.resumeSubscription(lx.key));
            fx({
              for: px,
              answer: gx,
              pkg: lx.pkg
            }), (0, np.e)()
          } catch (Px) {
            cx(Px)
          } finally {
            ax(!1)
          }
        },
        openManagePage: async function() {
          if (null === lx || sx || Ix()) return;
          const xx = (0, yx.isDiscordClient)() ? null : window.open("", "_blank");
          ax(!0), Nx(null);
          try {
            const px = await (0, ap.getBillingClient)().subscriptionManagementUrl(lx.key, qp.g.get().getCurrentLanguageCode());
            null === xx ? await (0, hp.j)(px) : (xx.opener = null, xx.location.href = px)
          } catch (px) {
            null === xx || void 0 === xx || xx.close(), cx(px)
          } finally {
            ax(!1)
          }
        }
      }
    }
    var ep = gx(4477);

    function Xp(xx, px) {
      return new Date(xx).toLocaleDateString(px, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function yp(xx) {
      var px;
      let {
        showing: gx,
        className: Zx
      } = xx;
      const {
        t: Px,
        selectedLanguage: Ux
      } = (0, fx.D)(), {
        subscription: zx,
        loadFailed: sx,
        busy: wx,
        errorKey: Nx,
        change: lx,
        openManagePage: Ix
      } = Bp(gx);
      if (sx) return (0, ax.jsx)("div", {
        className: bx()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", Zx),
        children: Px("store:subscriptionLoadFailed")
      });
      if (null === zx) return null;
      const {
        date: cx,
        info: vx,
        actions: dx,
        pkg: Yx,
        storePage: qx
      } = zx, hx = cx.renews ? "store:renewsOn" : "store:endsOn", nx = Xp(cx.at, (0, fx.o)(Ux.code, hx)), ox = Px((0, rx.n)(zx.tierId).nameKey), Lx = null !== vx.billingIssueDetectedAt, Tx = null === qx ? null : Px("store:manageInStore", {
        store: wp[qx.store]
      }), Cx = null !== (px = null === qx || void 0 === qx ? void 0 : qx.url) && void 0 !== px ? px : null;
      return (0, ax.jsxs)("div", {
        className: bx()("RankSubscriptionManage", Zx),
        children: [(0, ax.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [Px(hx, {
            date: nx
          }), cx.renews && null !== Yx && (0, fp.subscriptionsSold)() && (0, ax.jsxs)(ax.Fragment, {
            children: [" \xb7 ", Px("store:pricePerMonth", {
              price: (0, ep.g)(Yx)
            })]
          })]
        }), Lx && (0, ax.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, ax.jsx)(Fx.b, {
            name: "triangle-exclamation"
          }), " ", Px("store:paymentFailing", {
            rank: ox
          })]
        }), null !== Tx && null === Cx && (0, ax.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: Tx
        }), (0, ax.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== Cx && (0, ax.jsx)(kx.j, {
            onClick: () => {
              (0, hp.j)(Cx).catch((() => {}))
            },
            children: Tx
          }), dx.manage && (0, ax.jsx)(kx.j, {
            disabled: wx,
            onClick: () => {
              Ix()
            },
            children: Px(Lx ? "store:updatePayment" : "payments:manageSubscription")
          }), dx.resume && (0, ax.jsx)(kx.g, {
            loading: wx,
            onClick: () => {
              lx("resume")
            },
            children: Px("store:resumeSubscription")
          }), dx.cancel && (0, ax.jsx)(kx.L, {
            loading: wx,
            onClick: () => {
              lx("cancel", (() => async function(xx, px, gx) {
                const Zx = Date.now() >= xx.info.currentPeriodEnd;
                return !0 === await xp.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: Zx ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: px
                    },
                    subtitle: {
                      rank: px,
                      date: gx
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              }(zx, ox, Xp(vx.currentPeriodEnd, (0, fx.o)(Ux.code, "store:cancelKeepsUntil")))))
            },
            children: Px("store:cancelSubscription")
          })]
        }), null !== Nx && (0, ax.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: Px(Nx)
        })]
      })
    }
    var Dp = gx(2861),
      Jp = gx(4224),
      Qp = gx(4197);

    function Kp(xx) {
      const {
        t: px,
        selectedLanguage: gx
      } = (0, fx.D)(), {
        userContext: Px
      } = (0, vx.c)(), {
        superRankInfo: Ux
      } = Px, bx = (0, fp.usePurchasesAllowed)(), Fx = xx && ((0, ux.Rc)(Ux) || Px.ranksMayChange) && bx, {
        accountId: zx,
        data: kx
      } = (0, Qp.g)(np.c, Fx);
      if ((0, Zx.useEffect)((() => {
          if (Fx) return np.c.watchAccount(), Yp.e.addRefetchListener("billing", ((xx, px) => {
            "reconnected" === xx ? np.c.refreshAfterReconnect(px) : np.c.refresh()
          }))
        }), [Fx]), !Fx || !(0, ux.Rc)(Ux) || null === kx || zx !== Px.whamm) return null;
      const sx = op(kx, Ux.tier, Date.now());
      if (null === sx) return null;
      const ax = sx.renews ? "store:renewsOn" : "store:endsOn",
        wx = (0, fx.f)(gx.code, ax, sx.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        Nx = (0, fp.getBillingStore)(),
        lx = null !== Nx && (0, zp.h)(Nx) ? function(xx, px) {
          const gx = Object.values(xx.subscriptions).find((xx => xx.store === px && !(0, zp.l)(xx.status)));
          return void 0 === gx ? null : Np(px, gx.managementUrl)
        }(kx, Nx) : null;
      return {
        text: px(ax, {
          date: wx
        }),
        manageUrl: lx
      }
    }
    var Wp = gx(4611),
      tp = gx(4637);

    function Op(xx) {
      let {
        subscribable: px,
        days: gx,
        price: Px,
        buying: Ux,
        onBuyDays: bx
      } = xx;
      const {
        t: Fx
      } = (0, fx.D)(), [zx, sx] = (0, Zx.useState)(fp.subscriptionsSold), wx = px && zx;
      return (0, ax.jsxs)(ax.Fragment, {
        children: [px && (0, ax.jsx)("div", {
          className: "AccountSettingsSuperRankSubscribe",
          children: (0, ax.jsx)(tp.b, {
            onOfferedChange: sx,
            source: "accountSettings"
          })
        }), wx && (0, ax.jsx)(Wp.e, {
          days: gx,
          price: Px,
          disabled: Ux,
          onClick: bx
        }), !wx && (0, ax.jsxs)(kx.p, {
          className: "AccountSettingsSuperRankProlong",
          loading: Ux,
          onClick: bx,
          children: [(0, ax.jsx)(rx.h, {}), Fx("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: gx,
            price: Px
          })]
        })]
      })
    }
    var Vp = gx(1460),
      Mp = gx(36814),
      Gp = gx(1812),
      Sp = gx(4803),
      ip = gx(3833);

    function rp(xx) {
      let {
        showing: px
      } = xx;
      const {
        t: gx
      } = (0, fx.D)(), {
        data: Zx,
        failed: Px
      } = (0, Qp.g)(Sp.d, px);
      return 0 === (null === Zx || void 0 === Zx ? void 0 : Zx.length) || null === Zx && !Px ? null : (0, ax.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, ax.jsx)("div", {
          className: "AccountSettingsLabel",
          children: gx("paymentHistory:title")
        }), null === Zx && Px && (0, ax.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: gx("paymentHistory:loadFailed")
        }), null !== Zx && (0, ax.jsx)("ul", {
          className: "PaymentHistoryList",
          children: Zx.map((xx => (0, ax.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, ax.jsx)(ip.c, {
              entry: xx
            }), (0, ax.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, ax.jsx)("div", {
                children: (0, ip.g)(gx, xx)
              }), (0, ax.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(xx.at).toLocaleDateString(), "number" === typeof xx.orderId && ` \xb7 ${gx("paymentHistory:order",{orderId:xx.orderId})}`]
              })]
            })]
          }, (0, Sp.b)(xx))))
        })]
      })
    }
    var mp = gx(4645),
      Ep = gx(1471),
      jp = gx(1444),
      Rp = gx(1620),
      Ap = gx(475),
      xg = gx(4012);
    const pg = {
      appStore: {
        name: wp.appStore,
        ...Ap.Qb.appStore
      },
      googlePlay: {
        name: wp.googlePlay,
        ...Ap.Qb.googlePlay
      },
      discord: {
        name: wp.discord,
        ...Ap.Qb.discord
      }
    };

    function gg(xx) {
      let {
        warning: px,
        subscriptions: gx
      } = xx;
      const {
        t: Zx
      } = (0, fx.D)();
      return null !== gx && 0 === gx.length ? (0, ax.jsx)(ax.Fragment, {
        children: Zx(px)
      }) : (0, ax.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [Zx(px), null === gx && (0, ax.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: Zx("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== gx && (0, ax.jsxs)(ax.Fragment, {
          children: [(0, ax.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: Zx("auth:deleteAccountStoreSubscriptions")
          }), (0, ax.jsx)(xg.b, {
            className: "DeleteAccountSubtitleLinks",
            links: gx.map((xx => {
              let {
                store: px,
                managementUrl: gx
              } = xx;
              return {
                ...pg[px],
                url: gx
              }
            }))
          })]
        })]
      })
    }

    function Zg(xx) {
      let {
        deletion: px
      } = xx;
      const {
        t: gx,
        selectedLanguage: Zx
      } = (0, fx.D)(), Px = xx => null === xx ? "" : (0, fx.f)(Zx.code, px.message, xx, {
        dateStyle: "medium"
      });
      return (0, ax.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [gx(px.message, {
          date: Px(px.erasesAt),
          until: Px(px.keptUntil),
          reviewDate: Px(px.reviewAt)
        }), (0, ax.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: gx("auth:accountDeletionFooter")
        })]
      })
    }
    var Pg = gx(6303);

    function Ug(xx) {
      let {
        showing: px
      } = xx;
      const {
        userContext: gx,
        isUserContextUpdating: Px
      } = (0, vx.c)(), {
        t: Ux
      } = (0, fx.D)(), [bx, Fx] = (0, Zx.useState)(!1), [zx, sx] = (0, Zx.useState)(null), [wx, Nx] = (0, Zx.useState)(null), lx = (0, Zx.useRef)(px);
      (0, Zx.useEffect)((() => (lx.current = px, () => {
        lx.current = !1
      })), [px]);
      const Ix = Px || bx,
        cx = bx || Px && (null === wx || void 0 === wx ? void 0 : wx.account) === gx.whamm;
      return (0, ax.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, ax.jsxs)(kx.L, {
          onClick: async function() {
            if (!bx) {
              Fx(!0);
              try {
                const xx = await async function() {
                  const [xx, px] = await Promise.all([Ip(), Fg(gx)]);
                  if (!lx.current) return Ep.b.ok();
                  const Zx = (0, Ox.b)(gx.getPlayerName(), !qx.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await xp.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: Zx
                        }
                      },
                      subtitle: (0, ax.jsx)(gg, {
                        warning: bg(gx.hasLogin(), px),
                        subscriptions: xx
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: px ? Ux("auth:deleteAccountTypedConfirm", {
                        playerName: Zx
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return Ep.b.ok();
                  const Px = await (0, Dx.postJsonWithMetricsCookiesAndJsonResponse)(`${jp.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: Hx.e.get("gameState")
                  }, {
                    retries: 3
                  }, gx.getMetricsCookies());
                  if (Px.error) return Ep.b.error(Px.error);
                  const {
                    deletion: bx
                  } = Px;
                  await xp.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, ax.jsx)(Zg, {
                      deletion: bx
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, yx.isDiscordClient)() && (await Rp.bloxdSdkManager.discordActivity()).exit("User deleted their account");
                  return Pg.b.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), Nx({
                    account: gx.whamm
                  }), (0, Jx.f)(gx.whamm, {
                    keepStoredGuest: !0
                  }), Ep.b.ok()
                }(), px = xx.isError() ? xx.asError().message : null;
                sx(px)
              } catch (xx) {
                console.error("Failed to delete account:", xx), sx(Ux("auth:genericDeleteAccountError"))
              }
              Fx(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: Ix,
          children: [cx && (0, ax.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, ax.jsx)(Tx.e, {})
          }), Ux("auth:deleteAccount")]
        }), zx && (0, ax.jsx)("div", {
          className: "DeleteAccountError",
          children: zx
        })]
      })
    }

    function bg(xx, px) {
      return (0, yx.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : xx ? "auth:deleteAccountLossWarning" : px ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function Fg(xx) {
      try {
        const {
          accountCreatedAt: px
        } = await (0, sp.k)(Sx.e.getPlayerProfile(xx, {
          lowerCaseName: xx.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== px && Date.now() - px >= 7 * ux.h
      } catch (px) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", px), !0
      }
    }
    var fg = gx(5668),
      zg = gx(5680),
      kg = gx(5677);

    function sg(xx) {
      let {
        showing: px
      } = xx;
      const {
        t: gx
      } = (0, fx.D)(), {
        data: Zx,
        failed: Px
      } = (0, Qp.g)(fg.b, px), Ux = null === Zx ? null : (0, fg.f)(Zx);
      return (0, ax.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, ax.jsx)("div", {
          className: "AccountSettingsLabel",
          children: gx("settingsMenu:blockedAndIgnoredPlayers")
        }), null === Ux && !Px && (0, ax.jsx)(Tx.e, {}), null === Ux && Px && (0, ax.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [gx("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, ax.jsx)(kx.g, {
            className: "SmallTextLight",
            onClick: () => {
              fg.b.refresh()
            },
            children: gx("general:tryAgain")
          })]
        }), 0 === (null === Ux || void 0 === Ux ? void 0 : Ux.length) && (0, ax.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: gx("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== Ux && Ux.length > 0 && (0, ax.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: Ux.map((xx => {
            let {
              name: px,
              exclusion: Zx
            } = xx;
            const Px = kg.f[Zx];
            return (0, ax.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, ax.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: px
              }), (0, ax.jsx)(kx.j, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, zg.g)(Px, px, {
                    chatMessage: null
                  })
                },
                children: gx(kg.g[Px].text)
              })]
            }, px)
          }))
        })]
      })
    }
    const ag = (0, Zx.memo)((function(xx) {
      var px, gx;
      let {
        showing: Px,
        inGame: Ux
      } = xx;
      const {
        t: zx,
        selectedLanguage: sx
      } = (0, fx.D)(), {
        hideSocialLocationFrom: wx
      } = (0, Hx.p)(["hideSocialLocationFrom"]), Nx = (0, fp.usePurchasesAllowed)(), lx = (0, mp.h)();
      (0, Fp.i)();
      const Ix = (0, cx.b)(),
        {
          userContext: dx,
          isUserContextUpdating: Yx
        } = (0, vx.c)(),
        [hx, nx] = (0, Zx.useState)(null !== (px = dx.getPlayerName()) && void 0 !== px ? px : ""),
        [ox, Bx] = (0, Zx.useState)(null),
        ex = (0, ux.vc)((0, fx.o)(sx.code, "general:timeLeft"), dx.superRankInfo),
        Ex = null === (gx = Kp(Px)) || void 0 === gx ? void 0 : gx.text,
        Rx = Date.now(),
        Ax = (0, mx.e)(Rx),
        xp = (0, rx.w)(Rx),
        pp = (0, mx.d)(Rx),
        gp = (0, rx.n)(Ax.id),
        {
          purchasing: Zp,
          error: Pp,
          purchase: Up
        } = (0, Kx.d)(Wx.c),
        zp = pp && (0, ax.jsxs)(kx.p, {
          className: "AccountSettingsSuperRankProlong",
          onClick: () => {
            (0, Jp.d)({
              productId: xp.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, ax.jsx)(rx.h, {}), zx(gp.giftKey)]
        }),
        kp = (0, rx.k)(dx.getPlayerRanks(), Rx),
        sp = (0, rx.r)(dx.superRankInfo, Rx),
        ap = Ax.id !== ix.o.id || (0, ux.Rc)(dx.superRankInfo),
        wp = ap && !kp && (0, ux.Rc)(dx.superRankInfo) ? dx.superRankInfo : null,
        Np = ex ? zx("general:timeLeft", {
          time: ex
        }) : !(ap && Nx) && Ex,
        [lp, Ip] = (0, Zx.useState)(!1),
        [cp, vp] = (0, Zx.useState)(!1),
        dp = (0, Zx.useRef)(null),
        Yp = (0, Zx.useRef)(null);
      (0, Xx.c)(Yp, Ux);
      const qp = (0, Zx.useRef)(null),
        hp = (0, Mx.f)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        np = dx !== Dx.NULL_USER_CONTEXT && !dx.isLoggedIn(),
        op = np && 0 !== (null === hp || void 0 === hp ? void 0 : hp.length),
        Lp = np && !dx.hasLogin(),
        [Tp, Cp] = (0, Zx.useState)([]),
        [Hp, Bp] = (0, Zx.useState)(!1),
        ep = dx.playerHasRank("youtuber"),
        Xp = (0, Zx.useCallback)((() => Sx.e.getPlayerProfile(dx, {
          lowerCaseName: dx.getPlayerName().toLowerCase()
        }).then((xx => {
          Cp(xx.socialLinks)
        })).catch((xx => {
          console.error("Failed to refresh social links", xx)
        }))), [dx]);

      function Qp(xx) {
        xx !== hx && ((0, Ox.m)(xx) ? (xx = (0, Ox.p)(xx), Bx(zx("homePage:nameCharacters"))) : Bx(null), dp.current && (dp.current.value = xx), nx(xx))
      }
      return (0, Zx.useEffect)((() => (!0 === Px ? (clearInterval(qp.current), qp.current = setInterval(Ix, 1e3)) : clearInterval(qp.current), () => {
        clearInterval(qp.current)
      })), [Px, Ix]), (0, Zx.useEffect)((() => {
        var xx;
        nx(null !== (xx = dx.getPlayerName()) && void 0 !== xx ? xx : "")
      }), [dx]), (0, Zx.useEffect)((() => {
        if (!Px || !ep || Yx) return;
        let xx = !1;
        return Bp(!0), Cp([]), Sx.e.getPlayerProfile(dx, {
          lowerCaseName: dx.getPlayerName().toLowerCase()
        }).then((px => {
          xx || Cp(px.socialLinks)
        })).catch((xx => {
          console.error("Failed to load social links", xx)
        })).finally((() => {
          xx || Bp(!1)
        })), () => {
          xx = !0
        }
      }), [Px, ep, Yx, dx]), (0, ax.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [Ux && (0, ax.jsx)("div", {
          className: "AccountSettingsInGameWarning",
          children: zx("settingsMenu:accountSettingsInGameWarning")
        }), (0, ax.jsxs)("div", {
          ref: Yp,
          className: bx()("AccountSettingsLockable", {
            AccountSettingsLocked: Ux
          }),
          "data-pad-ignore": Ux || void 0,
          children: [(0, ax.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [(0, ax.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsNameLabel",
              children: [zx("homePage:discordNamePopupTitle"), (0, ax.jsxs)(tx.LinkPreserveSearch, {
                className: "AccountSettingsViewProfile",
                to: (0, Vx.k)({
                  name: dx.getPlayerName()
                }),
                onClick: () => {
                  Hx.e.set({
                    openEverythingMenuName: null
                  })
                },
                children: [(0, ax.jsx)(Fx.b, {
                  name: "arrow-up-right-from-square"
                }), " ", zx("profileCard:viewProfile")]
              })]
            }), (0, ax.jsxs)("div", {
              className: "EnterAccNameDivWrapper",
              "data-pad-initial-area": !0,
              children: [(0, ax.jsxs)("div", {
                className: "EnterAccNameInputRow",
                children: [qx.featureFlags.canChangeName && (0, ax.jsx)(Lx.d, {
                  className: "EnterName",
                  placeholderText: zx("homePage:enterName"),
                  maxLength: Ox.h,
                  defaultValue: hx,
                  onValueChange: xx => {
                    Qp(xx)
                  },
                  forcedText: lp || !qx.featureFlags.canChangeName ? hx : null,
                  blurOnEnter: !0,
                  domRef: dp
                }), (0, ax.jsx)(kx.g, {
                  className: "ChooseRandomNameButton",
                  onClick: () => {
                    Qp((0, Ox.e)())
                  },
                  children: (0, ax.jsx)(Fx.b, {
                    name: "dice",
                    className: "ChooseRandomNameIcon"
                  })
                }), !qx.featureFlags.canChangeName && (0, ax.jsx)("div", {
                  className: "EnterName NoInput",
                  children: (0, Ox.b)(hx, !qx.featureFlags.canSeeRealPlayerNames)
                })]
              }), (0, ax.jsx)(kx.g, {
                className: "ChooseNameButton",
                disabled: lp || hx === dx.getPlayerName(),
                onClick: () => {
                  hx.length < Ox.l ? Bx(zx("homePage:changeNameMinLengthError", {
                    length: Ox.l
                  })) : hx.length > Ox.h ? Bx(zx("homePage:changeNameMaxLengthError", {
                    length: Ox.h
                  })) : (Ip(!0), Bx(null), (0, Qx.i)(dx, hx).then((xx => {
                    Ip(!1), "taken" === xx.outcome ? Bx(zx("homePage:nameTaken")) : "refused" === xx.outcome ? Bx(xx.message) : "failed" === xx.outcome && Bx(zx((0, Qx.h)(xx.failure)))
                  })))
                },
                children: zx("general:choose")
              })]
            }), ox && (0, ax.jsx)("div", {
              className: "ChooseAccNameError",
              children: ox
            })]
          }), (0, ax.jsx)(Cx.b, {
            label: (() => {
              if ((0, Vp.j)(wx)) {
                const xx = (0, fx.o)(sx.code, "general:timeLeft"),
                  px = (0, ux.bb)(xx, Date.now(), wx + Vp.i);
                return `${zx("settingsMenu:hideSocialLocation")} (${zx("general:timeLeft",{time:px})})`
              }
              return zx("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const xx = !(0, Vp.j)(wx);
              (0, Gp.reportAnalyticsClick)({
                id: "social.hide_location",
                value: xx ? "on" : "off"
              }), vp(!0), Sx.e.setHideSocialLocation(dx, xx).then((() => {
                Hx.e.set({
                  hideSocialLocationFrom: xx ? Date.now() : null
                })
              })).finally((() => {
                vp(!1)
              }))
            },
            checked: (0, Vp.j)(wx),
            disabled: cp
          }), ep && (0, ax.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, ax.jsx)("div", {
              className: "AccountSettingsLabel",
              children: zx("settingsMenu:socialLinks")
            }), Hp && (0, ax.jsx)(Tx.e, {}), !Hp && (0, ax.jsx)(Mp.d, {
              socialLinks: Tp,
              editable: !0,
              userContext: dx,
              onLinksUpdated: Xp
            })]
          }), (0, ax.jsxs)("div", {
            className: "SettingBox",
            children: [(0, ax.jsx)("div", {
              className: "AccountSettingsLabel",
              children: zx(op ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, ax.jsx)(Gx.d, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), qx.featureFlags.useLogin && (null !== dx.loggedInInfo || dx.isLoggedIn()) && (0, ax.jsxs)(ax.Fragment, {
              children: [(0, ax.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, ax.jsxs)(kx.L, {
                onClick: () => {
                  (0, Jx.f)(dx.whamm)
                },
                analyticsClick: {
                  id: "auth.sign_out",
                  value: dx.type
                },
                className: "AccountSettingsSignedInButton",
                children: [(0, ax.jsx)(Fx.b, {
                  name: "right-from-bracket"
                }), zx("auth:signOut")]
              })]
            })]
          }), null !== wp && (0, ax.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, ax.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, ax.jsx)(rx.e, {
                tierId: wp.tier
              })
            }), (0, ax.jsx)(yp, {
              showing: Px
            })]
          }), !kp && Nx && (0, ax.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, ax.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, ax.jsx)(rx.e, {
                tierId: Ax.id
              })
            }), null !== sp && (0, ax.jsx)(jx, {
              className: "AccountSettingsSuperRankRetired SmallTextBold",
              until: sp
            }), (0, ax.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [(0, ax.jsxs)(kx.p, {
                className: "AccountSettingsSuperRankProlong",
                onClick: () => {
                  (0, Dp.p)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, ax.jsx)(rx.h, {}), zx(null !== sp ? "store:upgradeToHyperRank" : gp.getKey)]
              }), null !== sp && (0, ax.jsx)(bp, {
                className: "AccountSettingsSuperRankProlong"
              }), zp]
            }), (0, ax.jsx)(mp.e, {
              ...lx
            })]
          }), kp && (0, ax.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, ax.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: [(0, ax.jsx)(rx.e, {
                tierId: Ax.id
              }), Np && (0, ax.jsxs)("div", {
                className: "AccountSettingsSuperRankTimeLeft",
                children: ["(", Np, ")"]
              })]
            }), ap && (0, ax.jsx)(yp, {
              showing: Px
            }), Nx && pp && (0, ax.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [!(0, ux.Rc)(dx.superRankInfo) && (0, ax.jsx)(Op, {
                subscribable: Ax.id === ix.d.id,
                days: xp.product.days,
                price: xp.price,
                buying: Zp,
                onBuyDays: () => {
                  Up(xp.id, "accountSettings")
                }
              }), zp]
            }), Pp && (0, ax.jsx)("div", {
              className: "AccountSettingsSuperRankProlongError SmallTextBold",
              children: zx(Pp)
            }), (0, ax.jsx)(mp.e, {
              ...lx
            })]
          }), (0, ax.jsx)(rp, {
            showing: Px
          }), qx.featureFlags.useSocialFeatures && (0, ax.jsx)(sg, {
            showing: Px
          }), (0, ax.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, ax.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, ax.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: zx(wg(Lp, op))
              }), (0, yx.isDiscordClient)() && (0, ax.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: zx("auth:discordActivityKickWarning")
              }), (0, ax.jsx)(Ug, {
                showing: Px
              })]
            }), (0, ax.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: zx(Lp ? "auth:deleteGuestAccountSettingsWarning" : "auth:deleteAccountSettingsWarning")
            })]
          })]
        })]
      })
    }));

    function wg(xx, px) {
      return xx ? px ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountNoLoginButtonTitle" : "auth:deleteAccountButtonTitle"
    }
    var Ng = gx(36821),
      lg = gx(5152),
      Ig = gx(1754),
      cg = gx(2473),
      vg = gx(11234),
      dg = gx(36827);

    function Yg() {
      const {
        t: xx
      } = (0, fx.D)();
      return (0, cg.g)("localPlayerAlive") ? (0, ax.jsx)(vg.b, {
        icon: "camera-alt",
        title: xx("screenshotMode:title"),
        sub: xx("screenshotMode:entrySub"),
        onClick: dg.e
      }) : null
    }
    var qg = gx(36842);
    const hg = (0, Zx.memo)((function(xx) {
        let {
          inGame: px
        } = xx;
        const {
          t: gx,
          selectedLanguage: Zx
        } = (0, fx.D)(), {
          clientEscMenuOptions: Px,
          showDebugOverlay: Ux,
          isTouchScreen: bx
        } = (0, Hx.p)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), Fx = (0, dx.p)("hideCoordinates");
        let zx = "settingsMenu:showCoordinates",
          kx = "settingsMenu:showChunkCoordinates";

        function sx(xx) {
          const px = new Intl.DisplayNames([xx], {
            type: "language"
          }).of(xx);
          return px.charAt(0).toUpperCase() + px.slice(1)
        }
        return Fx && (zx = "settingsMenu:showCoordinatesHidden", kx = "settingsMenu:showChunkCoordinatesHidden"), (0, ax.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [px && qx.featureFlags.canUseInviteLinks && (0, ax.jsxs)("div", {
            className: "SettingBox",
            children: [(0, ax.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: gx("settingsMenu:inviteLink")
            }), (0, ax.jsx)(Ng.g, {})]
          }), (0, ax.jsxs)("div", {
            className: "SettingBox",
            children: [(0, ax.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: gx("settingsMenu:language")
            }), (0, ax.jsx)(lg.e, {
              options: Object.entries(fx.k).map((xx => {
                let [px, gx] = xx;
                return {
                  label: (0, ax.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, ax.jsx)("img", {
                      src: gx.flagImg,
                      alt: "flag"
                    }), (0, ax.jsxs)("span", {
                      children: [sx(px), " ", (0, ax.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", px, ")"]
                      })]
                    })]
                  }),
                  value: px
                }
              })),
              value: Zx.code,
              onChange: xx => {
                qp.g.get().setCurrentLanguage(xx.value)
              }
            })]
          }), px && bx && (0, qg.e)() && (0, ax.jsx)(Yg, {}), !(0, qx.isMobileApp)() && (0, Ig.j)() && qx.featureFlags.useForceRotateForceFullscreenOverlay && (0, ax.jsx)(Cx.b, {
            label: gx("settingsMenu:disableFullscreenMode"),
            checked: Px.disableFullscreen,
            onClick: xx => {
              Hx.e.setClientEscMenuOptions({
                disableFullscreen: xx
              })
            }
          }), (0, ax.jsx)(Cx.b, {
            label: gx(zx),
            checked: Px.showCoordinates,
            onClick: xx => {
              Hx.e.setClientEscMenuOptions({
                showCoordinates: xx
              })
            },
            disabled: Fx
          }), (0, ax.jsx)(Cx.b, {
            label: gx(kx),
            checked: Px.showChunkCoordinates,
            onClick: xx => {
              Hx.e.setClientEscMenuOptions({
                showChunkCoordinates: xx
              })
            },
            disabled: Fx
          }), (0, ax.jsx)(Cx.b, {
            label: gx("settingsMenu:showFps"),
            checked: Px.showFPS,
            onClick: xx => {
              Hx.e.setClientEscMenuOptions({
                showFPS: xx
              })
            }
          }), (0, ax.jsx)(Cx.b, {
            label: gx("settingsMenu:disableBunnyHopping"),
            checked: Px.disableBunnyHopping,
            onClick: xx => {
              Hx.e.setClientEscMenuOptions({
                disableBunnyHopping: xx
              })
            }
          }), (0, Rp.r)() && (0, ax.jsx)(Cx.b, {
            label: gx("settingsMenu:showChat"),
            checked: Px.showChat,
            onClick: xx => {
              Hx.e.setClientEscMenuOptions({
                showChat: xx
              })
            }
          }), (0, ax.jsx)(Cx.b, {
            label: gx("settingsMenu:showDebugOverlay"),
            checked: Ux,
            onClick: xx => {
              Hx.e.set({
                showDebugOverlay: xx
              })
            }
          }), qx.featureFlags.useSocialFeatures && (0, ax.jsx)(Cx.b, {
            label: gx("settingsMenu:showFriendOnlineToasts"),
            checked: Px.showFriendOnlineToasts,
            onClick: xx => {
              Hx.e.setClientEscMenuOptions({
                showFriendOnlineToasts: xx
              })
            }
          }), (0, ax.jsx)(Cx.b, {
            label: gx("settingsMenu:showNewItemIndicator"),
            checked: Px.showNewItemIndicator,
            onClick: xx => {
              Hx.e.setClientEscMenuOptions({
                showNewItemIndicator: xx
              })
            }
          }), (0, ax.jsx)(Cx.b, {
            label: gx("settingsMenu:showTeamSymbols"),
            checked: Px.showTeamSymbols,
            onClick: xx => {
              Hx.e.setClientEscMenuOptions({
                showTeamSymbols: xx
              })
            },
            circleInfoText: gx("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      ng = (0, Zx.memo)((function() {
        const {
          t: xx
        } = (0, fx.D)(), {
          soundVolume: px,
          musicVolume: gx,
          clientEscMenuOptions: Zx
        } = (0, Hx.p)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, ax.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, ax.jsx)(Cx.h, {
            name: xx("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: gx,
            onChange: xx => {
              Hx.e.set({
                musicVolume: Math.round(100 * xx) / 100
              })
            },
            format: xx => xx.toFixed(2)
          }), (0, ax.jsx)(Cx.h, {
            name: xx("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: px,
            onChange: xx => {
              Hx.e.set({
                soundVolume: Math.round(100 * xx) / 100
              })
            },
            format: xx => xx.toFixed(2)
          }), (0, ax.jsx)(Cx.b, {
            label: xx("settingsMenu:showSoundDirections"),
            checked: Zx.showSoundDirections,
            onClick: xx => {
              Hx.e.setClientEscMenuOptions({
                showSoundDirections: xx
              })
            },
            circleInfoText: xx("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var og = gx(1209),
      Lg = gx(1764),
      Tg = gx(2827),
      Cg = gx(2817),
      Hg = gx(2725);
    const Bg = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function eg() {
      const {
        t: xx
      } = (0, fx.D)(), px = (0, Hg.c)(), {
        mobilePushNotificationsCanAsk: gx
      } = (0, Hx.p)(["mobilePushNotificationsCanAsk"]), [Px, Ux] = (0, Zx.useState)(null), [bx, Fx] = (0, Zx.useState)(!1), [zx, sx] = (0, Zx.useState)(null), [wx, Nx] = (0, Zx.useState)(!1), lx = (0, Zx.useCallback)((() => {
        (0, Tg.b)().then((xx => {
          px.current && (Ux(xx), Fx(!1))
        })).catch((xx => {
          console.error("Failed to load push notification targets:", xx), px.current && Fx(!0)
        }))
      }), [px]), Ix = (0, Zx.useCallback)((() => {
        (0, Cg.e)().then((xx => {
          px.current && sx((() => xx))
        }))
      }), [px]);
      (0, Zx.useEffect)((() => {
        lx()
      }), [lx]), (0, Zx.useEffect)((() => {
        Ix()
      }), [Ix, gx]), (0, Lg.g)(Tg.e, lx);
      const cx = null === Px ? [] : Object.keys(Bg).filter((xx => Px[xx] > 0));
      return (0, ax.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, ax.jsx)("div", {
          className: "SliderText",
          children: xx("notificationSettings:pushNotifications")
        }), null === Px && bx && (0, ax.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: xx("notificationSettings:pushTargetsLoadFailed")
        }), null !== Px && 0 === cx.length && (0, ax.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: xx("notificationSettings:pushTargetsNone")
        }), cx.length > 0 && (0, ax.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: cx.map((px => {
            var gx;
            return (0, ax.jsx)("li", {
              children: xx(Bg[px], {
                count: null !== (gx = null === Px || void 0 === Px ? void 0 : Px[px]) && void 0 !== gx ? gx : 0
              })
            }, px)
          }))
        }), null !== zx && (0, ax.jsx)(kx.g, {
          className: "PushNotificationSettingsButton",
          loading: wx,
          onClick: () => {
            Nx(!0), zx().catch((xx => {
              console.error("Failed to turn on push notifications:", xx)
            })).finally((() => {
              px.current && (Nx(!1), Ix())
            }))
          },
          children: xx("notificationSettings:pushTurnOn")
        })]
      })
    }
    var Xg = gx(4094),
      yg = gx(2801),
      Dg = gx(1994),
      Jg = gx(47);
    async function Qg() {
      return "dailyDropReminderAsked_" + (await Dx.userContextManager.getCurrentUserContext()).whamm
    }

    function Kg(xx) {
      return async function(xx) {
        if (xx.remindersOn || (0, Hx.g)(Hx.e.get("gameState"))) return null;
        const px = await Qg();
        if (null !== Jg.e.getItem(px)) return null;
        const [gx, Zx] = await Promise.all([(0, Cg.e)().catch((xx => (console.error("Couldn't tell whether this device can take push notifications:", xx), null))), Wg()]);
        if (null === gx && !Zx) return null;
        if (null !== gx && ((0, yg.d)() || (0, Cg.h)())) return null;
        return {
          askedKey: px,
          requester: gx
        }
      }(xx).catch((xx => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", xx), null)))
    }

    function Wg() {
      return (0, Tg.b)().then((xx => xx.app + xx.browser + xx.msnPlay > 0), (xx => (console.error("Couldn't tell where push notifications reach this account:", xx), !0)))
    }
    async function tg(xx) {
      const px = (0, Xg.s)({
          remindersOn: !0
        }),
        gx = null === xx ? Promise.resolve() : xx(),
        [Zx, Px] = await Promise.allSettled([px, gx]);
      "rejected" === Zx.status && console.error("Failed to turn on Lucky Skin Block reminders:", Zx.reason), "rejected" === Px.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", Px.reason), "rejected" !== Zx.status && "rejected" !== Px.status || Dg.f.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const Og = {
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
      Vg = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function Mg(xx) {
      let {
        setting: px,
        value: gx
      } = xx;
      const {
        t: Px
      } = (0, fx.D)(), Ux = (0, Hg.c)(), [Fx, zx] = (0, Zx.useState)(null), [kx, sx] = (0, Zx.useState)(!1), [wx, Nx] = (0, Zx.useState)(null);
      return (0, Zx.useEffect)((() => {
        "remindersOn" === px && (0, Cg.e)().then((xx => {
          Ux.current && Nx((() => xx))
        }), (xx => {
          console.error("Couldn't tell whether this device can take push notifications:", xx)
        }))
      }), [px, Ux]), (0, ax.jsx)(Cx.b, {
        className: bx()({
          DailyDropSettingFailed: kx
        }),
        label: Px(Vg[px].label),
        checked: null !== Fx && void 0 !== Fx ? Fx : gx,
        note: kx ? Px("dailyDrop:settingFailed") : void 0,
        onClick: xx => {
          null === Fx && (zx(xx), sx(!1), xx && null !== wx && wx().catch((xx => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", xx)
          })), (0, Xg.r)("daily_drop.setting", `${Vg[px].reportAs}_${xx?"on":"off"}`), "remindersOn" === px && Qg().then((xx => {
            Jg.e.setItem(xx, !0)
          }), (xx => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", xx)
          })), (0, Xg.s)("hidden" === px ? {
            hidden: xx
          } : {
            remindersOn: xx
          }).catch((xx => {
            console.error(`Failed to save the Lucky Skin Block's ${px} setting:`, xx), Ux.current && sx(!0)
          })).finally((() => {
            Ux.current && zx(null)
          })))
        }
      })
    }
    const Gg = (0, Zx.memo)((function() {
      const {
        t: xx
      } = (0, fx.D)(), {
        clientEscMenuOptions: px
      } = (0, Hx.p)(["clientEscMenuOptions"]), {
        userContext: gx
      } = (0, vx.c)(), Zx = gx.dailyDrop;
      return (0, ax.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [qx.featureFlags.useSocialFeatures && (0, ax.jsx)(Cx.f, {
          label: xx("notificationSettings:friendRequests"),
          options: og.b.map((px => ({
            value: px,
            label: xx(Og[px].label)
          }))),
          value: px.friendRequestNotifications,
          onChange: xx => {
            Hx.e.setClientEscMenuOptions({
              friendRequestNotifications: xx
            })
          },
          circleInfoText: (0, ax.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: og.b.map((px => (0, ax.jsxs)("div", {
              children: [(0, ax.jsx)("b", {
                children: xx(Og[px].label)
              }), ": ", xx(Og[px].info)]
            }, px)))
          })
        }), null !== Zx && (0, ax.jsxs)(ax.Fragment, {
          children: [(0, ax.jsx)(Mg, {
            setting: "remindersOn",
            value: Zx.remindersOn
          }), (0, ax.jsx)(Mg, {
            setting: "hidden",
            value: Zx.hidden
          })]
        }), (0, ax.jsx)(eg, {})]
      })
    }));
    var Sg = gx(6071),
      ug = gx(909),
      ig = gx(1018),
      rg = gx(1163),
      mg = gx(4902),
      Eg = gx(4899),
      jg = gx(36844),
      Rg = gx(757),
      Ag = gx(32),
      xZ = gx(1240),
      pZ = gx(1250),
      gZ = gx(1243);

    function ZZ() {
      const {
        t: xx
      } = (0, fx.D)(), {
        clientEscMenuOptions: px
      } = (0, Hx.p)(["clientEscMenuOptions"]), gx = (0, gZ.o)(xZ.r), Px = (0, Zx.useRef)({
        landscape: !1,
        portrait: !1
      });
      Px.current.landscape ||= (0, pZ.e)(), Px.current.portrait ||= (0, pZ.i)();
      const Ux = function(xx, px, gx) {
        return xx ? px ? ["portrait", "landscape"] : ["portrait"] : gx ? ["landscape", "portrait"] : ["landscape"]
      }(gx, Px.current.landscape, Px.current.portrait);
      return (0, ax.jsx)(ax.Fragment, {
        children: Ux.map((gx => {
          const Zx = function(xx) {
              return "portrait" === xx ? "cameraFOVPortrait" : "cameraFOV"
            }(gx),
            Px = "portrait" === gx || Ux.length > 1,
            bx = xx("portrait" === gx ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, ax.jsx)(Cx.h, {
            name: Px ? `${xx("settingsMenu:fieldOfView")} (${bx})` : xx("settingsMenu:fieldOfView"),
            min: xZ.g,
            max: xZ.f,
            step: 1,
            initValue: px[Zx],
            onChange: xx => {
              Hx.e.setClientEscMenuOptions("cameraFOVPortrait" === Zx ? {
                cameraFOVPortrait: xx
              } : {
                cameraFOV: xx
              })
            }
          }, gx)
        }))
      })
    }
    var PZ = gx(1046),
      UZ = gx(2355),
      bZ = gx(5986),
      FZ = gx(5878);
    const fZ = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function zZ(xx) {
      return fZ.has(xx) ? hx.gameBridge.lookup("sL", null) : null
    }

    function kZ(xx) {
      if (!(0, Rg.P)(Hx.e.get("clientEscMenuOptions")[xx])) return Hx.e.get("clientEscMenuOptions")[xx];
      const px = zZ(xx);
      return null !== px ? px[fZ.get(xx)] : Jg.e.getItem(xx)
    }

    function sZ(xx, px, gx) {
      return null !== gx && xx >= px && gx > xx
    }

    function aZ(xx) {
      let px, gx = null;
      const Zx = {
        own(Zx) {
          const Px = function(xx, px) {
            if ((0, Rg.P)(Jg.e.getItem(xx))) return null;
            const gx = "vertical" === fZ.get(xx) ? 1 : 0;
            return (0, UZ.e)((0, bZ.c)()[gx], px[gx], (0, Sg.h)(px)[gx])
          }(xx, Zx);
          return void 0 !== px && Px === px || (gx = Px), gx
        },
        toSave(xx, gx, Px) {
          const Ux = Zx.own(Px);
          return px = sZ(xx, gx, Ux) ? Ux : xx, px
        }
      };
      return Zx
    }

    function wZ(xx, px, gx) {
      return Zx => {
        const Px = px.own(gx);
        return sZ(Zx, xx, Px) ? `\u2066${`${Px}\xa0\u2192\xa0${Zx}`}\u2069` : String(Zx)
      }
    }

    function NZ(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : px;
      if ("useTouchControls" === xx) return void(0, FZ.e)(px);
      xx in Hx.e.get("clientEscMenuOptions") && Hx.e.setClientEscMenuOptions({
        [xx]: px
      });
      const Zx = zZ(xx);
      null !== Zx && hx.gameBridge.send("setChunkAddDistance", {
        ...Zx,
        [fZ.get(xx)]: px
      }), Jg.e.setItem(xx, gx)
    }
    var lZ = gx(5990),
      IZ = gx(36846);

    function cZ() {
      var xx;
      const {
        t: px
      } = (0, fx.D)(), {
        clientEscMenuOptions: gx
      } = (0, Hx.p)(["clientEscMenuOptions"]), [Px, Ux] = (0, Zx.useState)(!1), [bx, Fx] = (0, Zx.useState)(!1), zx = () => {
        Ux((0, IZ.s)()), Fx((0, lZ.d)("pixelScale"))
      };
      let kx;
      if ((0, Zx.useEffect)((() => (zx(), (0, IZ.v)(zx))), []), (0, Lg.g)("appManagerUpdated|clientEscMenuOptions", zx), PZ.E) {
        kx = gx.pixelSmoothing && (bx || Px) ? (0, ax.jsx)(vZ, {
          on: !bx
        }) : null
      }
      return (0, ax.jsx)(Cx.h, {
        name: px("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (xx = gx.pixelScale) && void 0 !== xx ? xx : 1,
        onChange: xx => {
          const px = xx !== Hx.e.get("clientEscMenuOptions").pixelScale || (0, IZ.p)();
          px && (0, lZ.g)("pixelScale"), Hx.e.setClientEscMenuOptions({
            pixelScale: xx
          }), px && (0, IZ.c)()
        },
        circleInfoText: px("settingsMenu:pixelScaleInfo"),
        note: Px ? px("settingsMenu:pixelScaleLowered") : void 0,
        format: xx => `${xx}x`,
        labelAction: kx
      })
    }

    function vZ(xx) {
      let {
        on: px
      } = xx;
      const {
        t: gx
      } = (0, fx.D)();
      return (0, ax.jsx)(kx.S, {
        ariaLabel: gx("settingsMenu:pixelScaleAutoLabel"),
        active: px,
        pressed: px,
        onClick: () => {
          px ? (0, lZ.g)("pixelScale") : ((0, lZ.b)("pixelScale"), Hx.e.setClientEscMenuOptions({
            pixelScale: (0, qx.getDeviceDefaultPixelScale)()
          })), (0, IZ.c)()
        },
        children: gx("settingsMenu:pixelScaleAuto")
      })
    }
    var dZ = gx(36863),
      YZ = gx(6063),
      qZ = gx(36871);

    function hZ(xx) {
      let {
        hitFreeze: px,
        hitFreezeFull: gx
      } = xx;
      return px ? gx ? "full" : "light" : "off"
    }

    function nZ(xx) {
      var px, Px, Ux;
      let {
        minChunkAddDist: Fx,
        getValue: zx,
        onChange: kx,
        setApplySettingsCallback: sx
      } = xx;
      const {
        t: wx
      } = (0, fx.D)(), {
        clientEscMenuOptions: Nx
      } = (0, Hx.p)(["clientEscMenuOptions", "showDistantNametags"]), lx = (0, Zx.useRef)(zx("showFog")), Ix = (0, Zx.useRef)(Nx.antiAliasing), cx = (0, Zx.useRef)(Nx.useWebGpu), [vx, Yx] = (0, Zx.useState)(null), [hx, nx] = (0, Zx.useState)(!1), [ox, Lx] = (0, Zx.useState)(!1), [Tx, ex] = (0, Zx.useState)(!1), [Xx, yx] = (0, Zx.useState)((() => (0, Eg.f)(qx.featureFlags.settings.canUseShaderPacks))), [Dx] = (0, Zx.useState)((() => Hx.e.isWebGpuDefaultOff())), [Jx] = (0, Zx.useState)(ig.i), [Qx] = (0, Zx.useState)(rg.h), [Kx] = (0, Zx.useState)((() => {
        const xx = Jg.e.getItem(Ap.ic);
        return "boolean" === typeof xx ? xx : null
      })), Wx = !0 === Kx, [tx] = (0, Zx.useState)((() => Hx.e.isWebGpuOnStored()));
      (0, Zx.useEffect)((() => {
        let xx = !1;
        return (0, qx.hasUsableWebGpuAdapter)().then((async px => {
          const gx = Wx || tx,
            Zx = !px && PZ.E && await (0, qZ.i)(gx),
            Px = function(xx, px, gx) {
              return xx ? {
                usable: !0,
                compatibilityOnly: !1,
                onceTicked: !1
              } : px ? {
                usable: !0,
                compatibilityOnly: !0,
                onceTicked: !1
              } : {
                usable: gx,
                compatibilityOnly: gx,
                onceTicked: gx
              }
            }(px, Zx, !px && !Zx && !gx && PZ.E && await (0, qZ.i)(!0));
          xx || (Yx(Px.usable), nx(Px.compatibilityOnly), Lx(Px.onceTicked))
        })), (0, Eg.k)(qx.featureFlags.settings.canUseShaderPacks) && (0, mg.f)().then((async px => {
          const Zx = null !== px && await async function(xx) {
            const [{
              isShaderPackActive: px
            }, {
              loadPageShaderPackCompiler: Zx
            }] = await Promise.all([gx.e(167).then((() => gx(8724))), Promise.all([gx.e(100), gx.e(163)]).then((() => gx(8695)))]);
            return px(xx, await Zx())
          }(px);
          xx || yx(Zx)
        })), () => {
          xx = !0
        }
      }), [Wx, tx]);
      const Ox = (!(Xx && !Wx) || !hx) && vx,
        Vx = ox ? Tx : Nx.useWebGpu,
        Mx = !ox && cx.current,
        Gx = function(xx, px, gx, Zx, Px, Ux) {
          return Ux ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : (0, jg.c)(gx, Zx) && !0 === px ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== px ? "settingsMenu:newWebGpu" : Px ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: xx && !1 !== px,
            disabled: !0 !== px
          }
        }(Vx, Ox, Xx, Dx, Jx, Qx),
        Sx = (Nx.useWebGpu || (0, jg.c)(Xx, Dx)) && Xx && !0 === Ox,
        ux = (0, dx.p)("lightingOverride"),
        ix = !(0, Rg.P)(ux);
      let rx = "settingsMenu:enableLighting";
      ix && (rx = ux ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const mx = xx => {
          var px, gx, Zx;
          const Px = null !== (px = xx.showFog) && void 0 !== px ? px : zx("showFog"),
            Ux = null !== (gx = xx.antiAliasing) && void 0 !== gx ? gx : Nx.antiAliasing,
            bx = null !== (Zx = xx.useWebGpu) && void 0 !== Zx ? Zx : Vx,
            Fx = !PZ.E && Px !== lx.current || Ux !== Ix.current || bx !== Mx;
          sx(Fx ? () => Cx.i : null)
        },
        Ex = (0, dx.p)("fogChunkDistanceOverride"),
        jx = (0, dx.p)("fogBlockDistanceOverride"),
        Rx = !(0, Rg.P)(Ex) || !(0, Rg.P)(jx),
        Ax = Rx ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [xp, pp] = (0, Sg.h)(Fx),
        [gp, Zp] = (0, YZ.i)(Fx),
        Pp = wx("settingsMenu:chunkLoadDistanceDeviceLimit"),
        Up = Math.min(null !== (px = zx("chunkHorizAddDist")) && void 0 !== px ? px : Fx[0], gp),
        [bp] = (0, Zx.useState)((() => aZ("chunkHorizAddDist"))),
        [Fp] = (0, Zx.useState)((() => aZ("chunkVertAddDist"))),
        fp = !Rx && function(xx, px) {
          return !0 === xx.showFog && xx.fogChunkDistance > px
        }(Nx, Up);
      return (0, ax.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, ax.jsx)(Cx.h, {
          name: wx("settingsMenu:horizontalChunkLoadDistance"),
          min: Fx[0],
          max: xp,
          selectableMax: gp,
          cappedNote: Pp,
          cappedNoteOnPush: !0,
          formatLabel: wZ(gp, bp, Fx),
          step: 1,
          initValue: Up,
          onChange: xx => {
            !0 === zx("showFog") && xx < zx("fogChunkDistance") && kx("fogChunkDistance", xx), kx("chunkHorizAddDist", xx, bp.toSave(xx, gp, Fx)), Ag.m.Ak("updatedChunkLoadDist")
          },
          circleInfoText: wx("settingsMenu:chunkLoadDistanceInfo")
        }), (0, ax.jsx)(Cx.h, {
          name: wx("settingsMenu:verticalChunkLoadDistance"),
          min: Fx[1],
          max: pp,
          selectableMax: Zp,
          cappedNote: Pp,
          cappedNoteOnPush: !0,
          formatLabel: wZ(Zp, Fp, Fx),
          step: 1,
          initValue: Math.min(null !== (Px = zx("chunkVertAddDist")) && void 0 !== Px ? Px : Fx[1], Zp),
          onChange: xx => {
            kx("chunkVertAddDist", xx, Fp.toSave(xx, Zp, Fx)), Ag.m.Ak("updatedChunkLoadDist")
          },
          circleInfoText: wx("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, ax.jsx)(Cx.b, {
          label: wx("settingsMenu:chunkFadeIn"),
          checked: Nx.chunkFadeIn,
          onClick: xx => {
            Hx.e.setClientEscMenuOptions({
              chunkFadeIn: xx
            })
          },
          circleInfoText: wx("settingsMenu:chunkFadeInInfo")
        }), Bx.devTools.supports("chunkBorders") && (0, ax.jsx)(Cx.b, {
          label: wx("settingsMenu:showChunkBorders"),
          checked: Nx.showChunkBorders,
          onClick: xx => {
            Hx.e.setClientEscMenuOptions({
              showChunkBorders: xx
            })
          },
          circleInfoText: wx("settingsMenu:showChunkBordersInfo")
        }), (0, ax.jsx)(Cx.b, {
          label: wx(rx),
          checked: Nx.enableLighting,
          onClick: xx => {
            Hx.e.setClientEscMenuOptions({
              enableLighting: xx
            })
          },
          disabled: ix
        }), (0, ax.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, ax.jsx)(Cx.b, {
            label: wx(Ax),
            checked: Nx.showFog,
            onClick: xx => {
              mx({
                showFog: xx
              }), Hx.e.setClientEscMenuOptions({
                showFog: xx
              })
            },
            disabled: Rx,
            className: bx()({
              SettingBoxWarning: fp
            })
          }), (0, ax.jsx)(Cx.h, {
            name: wx("settingsMenu:fogChunkDistance"),
            min: Fx[0],
            max: ug.f.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (Ux = Nx.fogChunkDistance) && void 0 !== Ux ? Ux : Fx[0],
            onChange: xx => {
              Hx.e.setClientEscMenuOptions({
                fogChunkDistance: xx
              }), Ag.m.Ak("fogChunkDistanceChanged", xx)
            },
            circleInfoText: wx("settingsMenu:fogChunkDistanceInfo"),
            disabled: Rx || !1 === zx("showFog"),
            className: bx()({
              SettingBoxWarning: fp
            })
          }), fp && (0, ax.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: wx("settingsMenu:fogChunkDistanceInfo")
          })]
        }), !PZ.E && (0, ax.jsx)(Cx.b, {
          label: wx(Sx ? "settingsMenu:disableBlockTextureAtlasUnavailableWithShaderPack" : "settingsMenu:disableBlockTextureAtlas"),
          checked: !Sx && Nx.disableTexAtlas,
          onClick: xx => {
            Hx.e.setClientEscMenuOptions({
              disableTexAtlas: xx
            })
          },
          circleInfoText: wx("settingsMenu:disableBlockTextureAtlasInfo"),
          disabled: Sx
        }), (0, ax.jsx)(ZZ, {}), (0, ax.jsx)(Cx.b, {
          label: wx("settingsMenu:disableViewBobbing"),
          checked: Nx.disableBobbing,
          onClick: xx => {
            Hx.e.setClientEscMenuOptions({
              disableBobbing: xx
            })
          },
          circleInfoText: wx("settingsMenu:disableViewBobbingInfo")
        }), PZ.E && (0, ax.jsx)(Cx.f, {
          label: wx("settingsMenu:hitFreeze"),
          options: [{
            value: "off",
            label: wx("general:off")
          }, {
            value: "light",
            label: wx("settingsMenu:hitFreezeLight")
          }, {
            value: "full",
            label: wx("settingsMenu:hitFreezeFull")
          }],
          value: hZ(Nx),
          onChange: xx => {
            Hx.e.setClientEscMenuOptions({
              hitFreeze: "off" !== xx,
              hitFreezeFull: "full" === xx
            })
          },
          circleInfoText: wx("settingsMenu:hitFreezeInfo")
        }), (0, ax.jsx)(Cx.b, {
          label: wx("settingsMenu:antiAliasing"),
          checked: Nx.antiAliasing,
          onClick: xx => {
            mx({
              antiAliasing: xx
            }), (0, lZ.g)("antiAliasing"), Hx.e.setClientEscMenuOptions({
              antiAliasing: xx
            })
          },
          circleInfoText: wx("settingsMenu:antiAliasingInfo")
        }), (0, ax.jsx)(cZ, {}), (0, ax.jsx)(Cx.b, {
          label: wx("settingsMenu:pixelSmoothing"),
          checked: Nx.pixelSmoothing,
          onClick: xx => {
            Hx.e.setClientEscMenuOptions({
              pixelSmoothing: xx
            })
          },
          circleInfoText: wx("settingsMenu:pixelSmoothingInfo")
        }), PZ.E && (0, ax.jsx)(Cx.b, {
          label: wx("settingsMenu:distantNametags"),
          checked: (0, dZ.c)(),
          onClick: xx => {
            Hx.e.set({
              showDistantNametags: xx
            })
          },
          circleInfoText: wx("settingsMenu:distantNametagsInfo")
        }), (0, ax.jsx)(Cx.b, {
          label: wx(Gx.translationKey),
          checked: Gx.checked,
          onClick: xx => {
            mx({
              useWebGpu: xx
            }), ox ? (ex(xx), Hx.e.storeWebGpuTick(xx, Kx)) : Hx.e.setClientEscMenuOptions({
              useWebGpu: xx
            })
          },
          circleInfoText: wx("settingsMenu:newWebGpuInfo"),
          disabled: Gx.disabled
        })]
      })
    }
    var oZ = gx(11206),
      LZ = gx(36876),
      TZ = gx(11218),
      CZ = gx(11295),
      HZ = gx(36880);
    const BZ = {
        color: 16777215,
        name: "white"
      },
      eZ = {
        color: 0,
        name: "black"
      },
      XZ = [BZ, {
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
      }, eZ],
      yZ = [eZ, BZ];

    function DZ(xx) {
      return `${xx} px`
    }

    function JZ(xx) {
      return `${xx}%`
    }

    function QZ(xx) {
      let {
        settings: px,
        onChange: gx
      } = xx;
      const {
        t: Zx
      } = (0, fx.D)(), Px = (xx, Zx) => {
        gx((0, HZ.u)(px, xx, Zx))
      }, Ux = function(xx, gx) {
        let Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DZ;
        const {
          min: Ux,
          max: bx,
          step: Fx
        } = HZ.c[xx];
        return (0, ax.jsx)(Cx.h, {
          name: gx,
          min: Ux,
          max: bx,
          step: Fx,
          initValue: px[xx],
          format: Zx,
          onChange: px => {
            Px(xx, px)
          }
        }, xx)
      }, bx = (xx, gx, Ux) => (0, ax.jsx)(CZ.d, {
        label: xx,
        value: (0, HZ.h)(px[gx]),
        swatches: Ux.map((xx => {
          let {
            color: px,
            name: gx
          } = xx;
          return {
            colour: (0, HZ.h)(px),
            label: Zx(`crosshairSettings:color_${gx}`)
          }
        })),
        customLabel: Zx("crosshairSettings:customColor"),
        onChange: xx => {
          const px = (0, HZ.o)(xx);
          null !== px && Px(gx, px)
        }
      }), Fx = ["lines", "dot", "circle"].filter((xx => px[xx])), zx = (xx, gx, Zx) => (0, ax.jsx)(Cx.b, {
        label: gx,
        checked: px[xx],
        disabled: 1 === Fx.length && Fx[0] === xx,
        circleInfoText: Zx,
        onClick: px => {
          Px(xx, px)
        }
      }, xx), kx = "shapes" === px.style;
      return (0, ax.jsxs)(ax.Fragment, {
        children: [(0, ax.jsx)(Cx.f, {
          label: Zx("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: Zx("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: Zx("crosshairSettings:styleShapes")
          }],
          value: px.style,
          onChange: xx => {
            Px("style", xx)
          }
        }), bx(Zx("crosshairSettings:color"), "color", XZ), Ux("opacity", Zx("crosshairSettings:opacity"), JZ), !kx && Ux("size", Zx("crosshairSettings:size"), JZ), kx && (0, ax.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [zx("lines", Zx("crosshairSettings:lines")), px.lines && Ux("lineLength", Zx("crosshairSettings:lineLength")), px.lines && Ux("lineThickness", Zx("crosshairSettings:lineThickness")), px.lines && Ux("gap", Zx("crosshairSettings:gap")), px.lines && zx("tStyle", Zx("crosshairSettings:tStyle"))]
        }), kx && (0, ax.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [zx("dot", Zx("crosshairSettings:dot")), px.dot && Ux("dotSize", Zx("crosshairSettings:dotSize"))]
        }), kx && (0, ax.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [zx("circle", Zx("crosshairSettings:circle")), px.circle && Ux("circleRadius", Zx("crosshairSettings:circleRadius")), px.circle && Ux("circleThickness", Zx("crosshairSettings:circleThickness"))]
        }), (0, ax.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Ux("outline", Zx("crosshairSettings:outline"), (xx => xx > 0 ? DZ(xx) : Zx("crosshairSettings:off"))), px.outline > 0 && bx(Zx("crosshairSettings:outlineColor"), "outlineColor", yZ)]
        }), zx("growOnClick", Zx("crosshairSettings:growOnClick")), kx && zx("forGuns", Zx("crosshairSettings:forGuns"), Zx("crosshairSettings:forGunsInfo"))]
      })
    }
    var KZ = gx(1511),
      WZ = gx(6409),
      tZ = gx(6527),
      OZ = gx(6567),
      VZ = gx(6583);
    const MZ = ["sky", "grass", "stone", "sand", "snow", "night"],
      GZ = "4rem";

    function SZ(xx) {
      return {
        backgroundImage: `url(${xx})`,
        backgroundSize: `${GZ} ${GZ}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function uZ(xx) {
      return {
        ...(() => {
          switch (xx) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return SZ(WZ);
            case "stone":
              return SZ(tZ);
            case "sand":
              return SZ(OZ);
            case "snow":
              return SZ(VZ);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function iZ(xx) {
      return Object.freeze({
        ...HZ.d,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...xx
      })
    }
    const rZ = [{
        id: "default",
        settings: HZ.d
      }, {
        id: "cross",
        settings: iZ({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: iZ({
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
        settings: iZ({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: iZ({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: iZ({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: iZ({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: iZ({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      mZ = ["growOnClick", "forGuns"];
    var EZ = gx(36884);

    function jZ(xx) {
      let {
        label: px,
        selected: gx,
        onClick: Zx,
        className: Px,
        style: Ux,
        children: Fx
      } = xx;
      return (0, ax.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": gx,
        title: px,
        "aria-label": px,
        "data-pad-focusable": !0,
        className: bx()("CrosshairBackdropSwatch", Px, {
          Selected: gx
        }),
        style: Ux,
        onClick: Zx,
        children: Fx
      })
    }

    function RZ(xx) {
      let {
        backdrop: px,
        onChange: gx,
        game: Zx
      } = xx;
      const {
        t: Px
      } = (0, fx.D)();
      return (0, ax.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": Px("crosshairSettings:background"),
        children: [Zx && (0, ax.jsx)(jZ, {
          label: Px("crosshairSettings:bg_game"),
          selected: Zx.selected,
          onClick: Zx.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, ax.jsx)(Fx.b, {
            name: "cube"
          })
        }), MZ.map((xx => (0, ax.jsx)(jZ, {
          label: Px(`crosshairSettings:bg_${xx}`),
          selected: !(null !== Zx && void 0 !== Zx && Zx.selected) && xx === px,
          style: uZ(xx),
          onClick: () => {
            gx(xx)
          }
        }, xx)))]
      })
    }

    function AZ(xx) {
      let {
        settings: px,
        touch: gx,
        backdrop: Zx,
        onChange: Px
      } = xx;
      const {
        t: Ux
      } = (0, fx.D)(), Fx = function(xx) {
        var px;
        return null !== (px = rZ.find((px => (0, HZ.r)(px.settings, xx, mZ)))) && void 0 !== px ? px : null
      }(px);
      return (0, ax.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": Ux("crosshairSettings:presets"),
        children: rZ.map((xx => {
          const fx = (null === Fx || void 0 === Fx ? void 0 : Fx.id) === xx.id;
          return (0, ax.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": fx,
            "data-pad-focusable": !0,
            className: bx()("CrosshairPreset", {
              Selected: fx
            }),
            onClick: () => {
              Px(function(xx, px) {
                return {
                  ...px.settings,
                  growOnClick: xx.growOnClick,
                  forGuns: xx.forGuns
                }
              }(px, xx))
            },
            children: [(0, ax.jsx)("div", {
              className: "CrosshairPresetStage",
              style: uZ(Zx),
              children: (0, ax.jsx)(EZ.e, {
                settings: xx.settings,
                touch: gx,
                inPreview: !0
              })
            }), (0, ax.jsx)("div", {
              className: "CrosshairPresetName",
              children: Ux(`crosshairSettings:preset_${xx.id}`)
            })]
          }, xx.id)
        }))
      })
    }
    var xP = gx(2069);

    function pP(xx, px) {
      const [gx, Px] = (0, Zx.useState)(!1), Ux = () => {
        Px(!1)
      }, [bx, Fx] = (0, Zx.useState)(!1), fx = (0, Zx.useRef)({
        growOnClick: xx.growOnClick,
        forGuns: xx.forGuns
      });
      (0, Zx.useEffect)((() => {
        const px = fx.current;
        fx.current = {
          growOnClick: xx.growOnClick,
          forGuns: xx.forGuns
        }, (xx.growOnClick && !px.growOnClick || xx.forGuns && !px.forGuns) && Fx(!0)
      }), [xx.growOnClick, xx.forGuns]), (0, Zx.useEffect)((() => {
        if (!bx) return;
        const xx = setTimeout((() => {
          Fx(!1)
        }), 600);
        return () => {
          clearTimeout(xx)
        }
      }), [bx]);
      const zx = gx || bx;
      return {
        view: {
          pressed: zx,
          spread: zx && xx.forGuns && !xx.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: xx => {
            !xx.target.closest(px) && (0, xP.e)(xx.currentTarget, xx.pointerId) && Px(!0)
          },
          onPointerUp: Ux,
          onPointerCancel: Ux,
          onLostPointerCapture: Ux
        }
      }
    }

    function gP(xx) {
      let {
        settings: px,
        touch: gx,
        backdrop: Zx,
        className: Px,
        children: Ux,
        label: Fx
      } = xx;
      const fx = pP(px, ".CrosshairStageControls");
      return (0, ax.jsxs)("div", {
        className: bx()("CrosshairStage", Px),
        style: uZ(Zx),
        ...fx.handlers,
        children: [(0, ax.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": Fx,
          children: (0, ax.jsx)(EZ.e, {
            settings: px,
            touch: gx,
            inPreview: !0,
            ...fx.view
          })
        }), Ux]
      })
    }
    const ZP = "crosshairFullScreen";

    function PP(xx) {
      let {
        settings: px,
        touch: gx,
        backdrop: Ux,
        onBackdrop: zx,
        inGame: sx,
        onChange: wx,
        onClose: Nx
      } = xx;
      const {
        t: lx
      } = (0, fx.D)(), Ix = (0, Zx.useRef)(null);
      (0, KZ.s)("popup", Ix, Nx),
      function(xx) {
        const px = (0, Zx.useRef)(xx);
        px.current = xx, (0, Zx.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [ZP]: !0
          }, "");
          let xx = !1;
          const gx = () => {
            xx = !0, px.current()
          };
          return window.addEventListener("popstate", gx), () => {
            var px;
            window.removeEventListener("popstate", gx), !xx && null !== (px = window.history.state) && void 0 !== px && px[ZP] && window.history.back()
          }
        }), [])
      }(Nx);
      const cx = (0, Zx.useRef)(Nx);
      cx.current = Nx, (0, Zx.useEffect)((() => {
        function xx(xx) {
          "Escape" === xx.key && (xx.stopPropagation(), cx.current())
        }
        return window.addEventListener("keydown", xx, !0), () => {
          window.removeEventListener("keydown", xx, !0)
        }
      }), []);
      const vx = pP(px, ".CrosshairFullScreenPanel"),
        [dx, Yx] = (0, Zx.useState)(!0),
        qx = dx && sx;
      (0, Zx.useEffect)((() => {
        if (qx) return Hx.e.set({
          crosshairGameView: !0
        }), () => {
          Hx.e.set({
            crosshairGameView: !1
          })
        }
      }), [qx]);
      const [hx, nx] = (0, Zx.useState)(!0);
      return (0, Px.createPortal)((0, ax.jsxs)("div", {
        ref: Ix,
        className: "CrosshairFullScreen",
        style: qx ? void 0 : uZ(Ux),
        ...vx.handlers,
        children: [(0, ax.jsx)(EZ.e, {
          settings: px,
          touch: gx,
          inEditor: !0,
          ...vx.view
        }), (0, ax.jsxs)("div", {
          className: bx()("CrosshairFullScreenPanel", {
            Collapsed: !hx
          }),
          children: [(0, ax.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, ax.jsx)(RZ, {
              backdrop: Ux,
              onChange: xx => {
                Yx(!1), zx(xx)
              },
              game: sx ? {
                selected: qx,
                onSelect: () => {
                  Yx(!0)
                }
              } : void 0
            }), (0, ax.jsx)(kx.S, {
              className: "CrosshairPanelToggle",
              ariaLabel: lx(hx ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                nx(!hx)
              },
              children: (0, ax.jsx)(Fx.b, {
                name: hx ? "caret-up" : "pen"
              })
            }), (0, ax.jsx)(kx.g, {
              className: "CrosshairFullScreenDone",
              onClick: Nx,
              padDefaultFocus: !0,
              children: lx("crosshairSettings:done")
            })]
          }), hx && (0, ax.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, ax.jsx)(AZ, {
              settings: px,
              touch: gx,
              backdrop: Ux,
              onChange: wx
            }), (0, ax.jsx)(QZ, {
              settings: px,
              onChange: wx
            })]
          })]
        })]
      }), document.body)
    }
    var UP = gx(4719),
      bP = gx(36897);

    function FP(xx) {
      let {
        settings: px,
        onChange: gx
      } = xx;
      const {
        t: Px
      } = (0, fx.D)(), Ux = (0, bP.g)(px), [zx, sx] = (0, UP.f)(), [wx, Nx] = (0, Zx.useState)(!1), lx = (0, Zx.useRef)(null), [Ix, cx] = (0, UP.f)(), [vx, dx] = (0, Zx.useState)(!1);
      return (0, ax.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, ax.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, ax.jsxs)(kx.S, {
            className: bx()("CrosshairCopy", {
              ActiveSecondaryButton: zx
            }),
            onClick: () => {
              (0, UP.e)(Ux, {
                useShareSheet: !1,
                onOutcome: xx => {
                  Nx("failed" === xx), "copied" === xx && sx()
                }
              })
            },
            children: [(0, ax.jsx)(Fx.b, {
              name: zx ? "check" : "copy"
            }), " ", Px(zx ? "general:copied" : "crosshairSettings:copy")]
          }), (0, ax.jsx)(Lx.d, {
            className: "CrosshairPaste",
            domRef: lx,
            ariaLabel: Px("crosshairSettings:paste"),
            placeholderText: Px("crosshairSettings:paste"),
            onValueChange: xx => {
              const px = (0, bP.c)(xx);
              dx(!px && xx.trim().length >= bP.b), px && (gx(px), lx.current.value = "", cx())
            }
          })]
        }), wx && (0, ax.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: Ux,
          "aria-label": Px("crosshairSettings:copy"),
          onFocus: xx => {
            xx.currentTarget.select()
          }
        }), (0, ax.jsxs)("div", {
          "aria-live": "polite",
          children: [vx && (0, ax.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: Px("crosshairSettings:pasteInvalid")
          }), Ix && !vx && (0, ax.jsx)("div", {
            className: "CrosshairShareNote",
            children: Px("crosshairSettings:applied")
          })]
        })]
      })
    }
    var fP = gx(36900);
    let zP = "sky";

    function kP(xx) {
      let {
        showing: px
      } = xx;
      const {
        t: gx
      } = (0, fx.D)(), {
        isTouchScreen: Px,
        gameState: Ux,
        clientEscMenuOptions: bx
      } = (0, Hx.p)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), zx = (0, fP.m)(), [sx, wx] = (0, Zx.useState)(zP), Nx = xx => {
        zP = xx, wx(xx)
      }, [lx, Ix] = (0, Zx.useState)(!1);
      return (0, Zx.useEffect)((() => {
        px || Ix(!1)
      }), [px]), (0, ax.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, ax.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, ax.jsx)(gP, {
            className: "CrosshairPreviewStage",
            settings: zx,
            touch: Px,
            backdrop: sx,
            label: gx("crosshairSettings:preview"),
            children: (0, ax.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, ax.jsx)(RZ, {
                backdrop: sx,
                onChange: Nx
              }), (0, ax.jsxs)(kx.S, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  Ix(!0)
                },
                children: [(0, ax.jsx)(Fx.b, {
                  name: "expand"
                }), " ", gx("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, ax.jsx)("div", {
          className: "SettingBox",
          children: (0, ax.jsx)(AZ, {
            settings: zx,
            touch: Px,
            backdrop: sx,
            onChange: fP.g
          })
        }), (0, ax.jsx)(FP, {
          settings: zx,
          onChange: fP.g
        }), Px && (0, ax.jsx)(TZ.c, {
          note: (0, LZ.f)(Px, bx.touchActionButtons) ? gx("crosshairSettings:touchNote") : void 0
        }), (0, ax.jsx)(QZ, {
          settings: zx,
          onChange: fP.g
        }), lx && (0, ax.jsx)(PP, {
          settings: zx,
          touch: Px,
          backdrop: sx,
          onBackdrop: Nx,
          inGame: "inGame" === Ux,
          onChange: fP.g,
          onClose: () => {
            Ix(!1)
          }
        })]
      })
    }
    var sP = gx(11210),
      aP = gx(1722),
      wP = gx(7043),
      NP = gx(36904),
      lP = gx(5723),
      IP = gx(2363),
      cP = gx(36909),
      vP = gx(11341),
      dP = gx(1218);
    const YP = (0, Zx.memo)((function() {
      const {
        clientEscMenuOptions: xx
      } = (0, Hx.p)(["clientEscMenuOptions"]), {
        recording: px,
        clipping: gx,
        hasClipBuffer: Px
      } = (0, cg.g)("replayRecorder"), Ux = (0, cg.f)("connectedGame", (xx => xx.replay)), Fx = (0, lP.l)(), fx = !1 === (0, dx.p)("canRecordReplays"), zx = !(0, cP.g)();
      (0, Zx.useEffect)((() => {
        hx.gameBridge.send("setRecorderPrefs", {
          clipping: xx.enableClipping,
          clipSeconds: xx.clipDurationSeconds
        })
      }), [xx.enableClipping, xx.clipDurationSeconds]);
      const sx = Fx || Ux,
        wx = !sx && !fx && !zx,
        Nx = px || wx,
        lx = wx,
        Ix = lx && gx && !px;

      function cx() {
        Nx && hx.gameBridge.send("toggleRecording", null)
      }
      return (0, ax.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, ax.jsxs)("div", {
          className: "SettingBox",
          children: [(0, ax.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: px ? (0, ax.jsxs)(ax.Fragment, {
              children: [(0, ax.jsxs)(kx.L, {
                className: "ReplayViewerCategoryButton",
                onClick: cx,
                disabled: !Nx,
                children: [(0, ax.jsx)("span", {
                  children: "Stop Recording"
                }), (0, ax.jsx)(IP.c, {
                  noaAction: "recordGame"
                })]
              }), (0, ax.jsx)(NP.c, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, ax.jsxs)(kx.g, {
              className: "ReplayViewerCategoryButton",
              onClick: cx,
              disabled: !Nx,
              children: [(0, ax.jsx)("span", {
                children: "Start Recording"
              }), (0, ax.jsx)(IP.c, {
                noaAction: "recordGame"
              })]
            })
          }), zx && (0, ax.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: vP.c.appCantSave.text
          }), fx && !zx && (0, ax.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), sx && !px && !zx && (0, ax.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, ax.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, ax.jsx)(Cx.b, {
            label: "Enable clipping",
            checked: xx.enableClipping,
            disabled: !lx,
            onClick: function(xx) {
              lx && Hx.e.setClientEscMenuOptions({
                enableClipping: xx
              })
            },
            className: bx()({
              SettingBoxDisabled: !lx
            })
          }), (0, ax.jsx)(Cx.h, {
            name: "Clip duration (seconds)",
            min: dP.k,
            max: dP.h,
            step: dP.d,
            initValue: xx.clipDurationSeconds,
            onChange: function(xx) {
              Hx.e.setClientEscMenuOptions({
                clipDurationSeconds: xx
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !lx || !xx.enableClipping
          })]
        }), (0, ax.jsxs)("div", {
          className: "SettingBox",
          children: [(0, ax.jsxs)(kx.g, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              Ix && hx.gameBridge.send("saveClip", null)
            },
            disabled: !Ix,
            children: [(0, ax.jsx)("span", {
              children: "Record clip"
            }), (0, ax.jsx)(IP.c, {
              noaAction: "recordClip"
            })]
          }), xx.enableClipping && !Px && lx && !px && (0, ax.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), px && (0, ax.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, ax.jsxs)("div", {
          className: "SettingBox",
          children: [(0, ax.jsxs)(kx.g, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, lP.i)(!0), Hx.e.set({
                openEverythingMenuName: null
              })
            },
            disabled: Fx,
            children: [(0, ax.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, ax.jsx)(IP.c, {
              noaAction: "replayViewerOpen"
            })]
          }), Fx && (0, ax.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, ax.jsxs)("div", {
          className: "SettingBox",
          children: [(0, ax.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, ax.jsx)("iframe", {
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
    var qP = gx(4544);

    function hP() {
      return Promise.all([gx.e(100), gx.e(163), gx.e(161), gx.e(157)]).then((() => gx(45137))).then((xx => ({
        default: xx.ShaderPackCategory
      })), (xx => (console.error("Failed to load the shader pack settings", xx), {
        default: nP
      })))
    }

    function nP() {
      const {
        t: xx
      } = (0, fx.D)();
      return (0, ax.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: xx("shaderPack:tabLoadFailed")
      })
    }
    var oP = gx(1715),
      LP = gx(897);
    const TP = /party\s*voice/i;
    let CP = !1;

    function HP(xx) {
      return Object.keys(xx).some((xx => xx.startsWith("__reactFiber$")))
    }
    const BP = ".MenuSideBarBody, .MenuSideBarSection";

    function eP(xx) {
      var px;
      return (null !== (px = xx.textContent) && void 0 !== px ? px : "").replace(/\s+/g, " ").trim()
    }

    function XP(xx) {
      for (const px of function(xx) {
          const px = new Set;
          for (const gx of xx.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) px.add(gx);
          for (const gx of [xx, ...xx.querySelectorAll(BP)])
            for (const xx of gx.children) px.add(xx);
          return [...px]
        }(xx))
        if (!HP(px) || !px.matches(BP) && TP.test(eP(px))) return px;
      return null
    }

    function yP(xx) {
      return xx.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const DP = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function JP(xx) {
      const px = document.createTreeWalker(xx, NodeFilter.SHOW_TEXT, {
        acceptNode: xx => {
          var px, gx;
          return DP.has(null !== (px = null === (gx = xx.parentElement) || void 0 === gx ? void 0 : gx.tagName.toUpperCase()) && void 0 !== px ? px : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let Ux = px.nextNode(); null !== Ux; Ux = px.nextNode()) {
        var gx;
        const xx = (null !== (gx = Ux.textContent) && void 0 !== gx ? gx : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== xx) {
          var Zx, Px;
          return (null !== (Zx = null === (Px = xx.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === Px ? void 0 : Px[0]) && void 0 !== Zx ? Zx : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function QP(xx, px) {
      const gx = yP(px).slice(0, 40) || "blank";
      return `${(yP(xx.toLowerCase())||"none").slice(0,Math.max(23,LP.X-1-gx.length))}:${gx}`.slice(0, LP.X)
    }

    function KP(xx, px) {
      const gx = 10 ** px;
      return Math.round(xx * gx) / gx
    }

    function WP(xx, px) {
      return `${KP(xx,1)}x${KP(px,1)}`
    }

    function tP(xx, px, gx, Zx) {
      return `${WP(xx,px)}+${KP(gx,1)}+${KP(Zx,1)}`
    }

    function OP() {
      var xx, px;
      const gx = [`inner ${WP(window.innerWidth,window.innerHeight)}`, `screen ${WP(window.screen.width,window.screen.height)}`],
        Zx = window.visualViewport;
      Zx && gx.push(`visual ${tP(Zx.width,Zx.height,Zx.offsetLeft,Zx.offsetTop)}@${KP(Zx.scale,2)}`), gx.push(`dpr ${KP(window.devicePixelRatio,2)}`, "fullscreen " + ((0, Ig.r)() ? "yes" : "no"));
      const Px = null === (xx = window.screen.orientation) || void 0 === xx ? void 0 : xx.type;
      Px && gx.push(`orientation ${Px}`);
      const Ux = null !== (px = document.getElementById("wasm-game-canvas")) && void 0 !== px ? px : document.getElementById("noa-canvas");
      if (Ux) {
        const xx = Ux.getBoundingClientRect(),
          px = "hidden" === getComputedStyle(Ux).visibility ? " hidden" : "";
        gx.push(`canvas ${tP(xx.width,xx.height,xx.left,xx.top)}${px}`)
      } else gx.push("canvas none");
      return gx.join(" ")
    }
    let VP = null;
    const MP = ["bug", "feedback"],
      GP = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      SP = ["idea", "balance", "like", "dislike", "other"],
      uP = {
        bug: GP,
        feedback: SP
      },
      iP = ["minor", "moderate", "urgent"];
    const rP = ["image/png", "image/jpeg", "image/webp"],
      mP = [...rP, "video/mp4", "video/webm"];
    const EP = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      jP = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var RP = gx(36916),
      AP = gx(1455);
    const xU = 1024 * Number.parseInt("32KB", 10),
      pU = ["recentErrors", "deviceLines"];

    function gU(xx) {
      var px;
      return (new TextEncoder).encode(null !== (px = JSON.stringify(xx)) && void 0 !== px ? px : "").length
    }

    function ZU(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var xx, px;
          const gx = null !== (xx = null === (px = Dx.userContextManager.peekCurrentUserContext()) || void 0 === px ? void 0 : px.getMetricsCookies()) && void 0 !== xx ? xx : null;
          return xU - (null === gx ? 4096 : gU(gx) + 512)
        }(),
        gx = xx;
      for (const Zx of pU) {
        if (gU(gx) <= px) break;
        const xx = {
          ...gx.context
        };
        delete xx[Zx], gx = {
          ...gx,
          context: xx
        }
      }
      return gx
    }
    var PU = gx(766),
      UU = gx(462),
      bU = gx(1816),
      FU = gx(2087),
      fU = gx(5113),
      zU = gx(1626),
      kU = gx(1071);
    async function sU(xx, px) {
      let gx;
      const Zx = new Promise((xx => {
        gx = setTimeout((() => {
          xx(!1)
        }), px)
      }));
      try {
        return await Promise.race([xx.then((() => !0)), Zx])
      } finally {
        clearTimeout(gx)
      }
    }
    var aU = gx(1061),
      wU = gx(1632),
      NU = gx(2239);
    async function lU(xx) {
      const px = EP,
        Zx = (0, kU.i)(),
        Px = {
          build: "" === Zx ? String(PU.e) : `${PU.e}+${Zx}`,
          client: PZ.s.client,
          site: yx.siteUsed,
          userAgent: navigator.userAgent.slice(0, px.userAgentLength),
          language: qp.g.get().getCurrentLanguageCode()
        },
        Ux = (0, aU.peekVisitSessionId)();
      null !== Ux && (Px.visitSessionId = Ux);
      const bx = (0, bU.d)().route.slice(0, px.routeLength);
      "" !== bx && (Px.route = bx), Px.viewport = function() {
        var xx;
        return null !== (xx = VP) && void 0 !== xx ? xx : OP()
      }().slice(0, px.stringLength);
      const Fx = (0, fU.h)();
      null !== Fx && (Px.replayRecordingId = Fx);
      const fx = FU.appBridge.appHello;
      if (fx) {
        Px.app = {
          platform: fx.platform
        };
        const xx = [fx.appVersion, "" === fx.build ? "" : `(${fx.build})`].filter(Boolean).join(" ");
        "" !== xx && (Px.app.version = xx.slice(0, px.stringLength))
      }
      const zx = (0, wU.m)();
      null !== zx.renderBackend && (Px.renderBackend = zx.renderBackend.slice(0, px.stringLength));
      const kx = (0, zU.c)();
      if (null !== kx.gameNameWithVariation) {
        Px.game = kx.gameNameWithVariation, null !== kx.lobbyName && (Px.lobby = (0, UU.L)(kx.lobbyName) ? String(kx.lobbyName) : "private");
        const xx = function(xx) {
          if (null !== xx) try {
            return new URL(xx).host || void 0
          } catch {
            return
          }
        }(kx.websocketUrl);
        void 0 !== xx && (Px.serverId = xx.slice(0, px.stringLength)), null !== zx.fps && (Px.fps = Math.round(10 * zx.fps) / 10), null !== zx.pingMs && (Px.pingMs = Math.round(zx.pingMs))
      } else void 0 !== xx && "" !== xx && (Px.game = xx.slice(0, px.stringLength));
      const sx = function() {
        const xx = EP.recentErrorFieldLength;
        return (0, NU.n)().slice(-EP.recentErrors).map((px => {
          let {
            atMs: gx,
            kind: Zx,
            code: Px,
            message: Ux,
            fingerprint: bx
          } = px;
          const Fx = {
            atMs: Math.round(gx),
            kind: Zx.slice(0, xx),
            code: Px.slice(0, xx),
            message: Ux
          };
          return null !== bx && (Fx.fingerprint = bx), Fx
        }))
      }();
      sx.length > 0 && (Px.recentErrors = sx);
      const ax = await async function() {
        let xx;
        return await sU((async () => {
          const px = await gx.e(38).then((() => gx(36694)));
          await sU(px.clientHintsRead, 300), xx = px.debugDeviceLines().slice(0, EP.deviceLines).map((xx => xx.slice(0, EP.deviceLineLength)))
        })().catch((xx => {
          console.warn("The player report's device lines didn't load", xx)
        })), 1500), xx
      }();
      return void 0 !== ax && (Px.deviceLines = ax), Px
    }
    var IU = gx(1005),
      cU = gx(1596);
    let vU = null,
      dU = !1,
      YU = null,
      qU = 0;
    const hU = new Set;

    function nU() {
      return !0 === vU && !dU
    }

    function oU() {
      for (const px of [...hU]) try {
        px()
      } catch (xx) {
        console.warn("A player report listener threw", xx)
      }
    }

    function LU() {
      return null !== YU || null !== vU || performance.now() < qU || (YU = (0, cU.j)(IU.v).catch((xx => (console.warn("The player reports flag couldn't be read", xx), null))).then((xx => {
        if (YU = null, null === xx) return void(qU = performance.now() + 6e4);
        const px = nU();
        vU = xx, nU() !== px && oU()
      }))), nU()
    }

    function TU(xx) {
      const {
        maxAttachments: px,
        contentTypes: gx
      } = function(xx) {
        return xx ? {
          maxAttachments: 2,
          contentTypes: rP
        } : {
          maxAttachments: 5,
          contentTypes: mP
        }
      }(xx);
      return {
        maxFiles: px,
        contentTypes: gx,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function CU() {
      return TU(function() {
        var xx;
        const px = null === (xx = Dx.userContextManager.peekCurrentUserContext()) || void 0 === xx ? void 0 : xx.signedInAccountId();
        return void 0 === px || null === px
      }())
    }

    function HU(xx, px) {
      let {
        kind: gx,
        category: Zx,
        severity: Px,
        text: Ux,
        files: bx
      } = xx;
      if (!(gx in uP)) return "invalid";
      if (!uP[gx].includes(Zx)) return "badCategory";
      if (! function(xx, px) {
          return void 0 === px || null === px ? "bug" !== xx : iP.includes(px)
        }(gx, Px)) return "badSeverity";
      if (Ux.length < px.minTextLength) return "textTooShort";
      if (Ux.length > px.maxTextLength) return "textTooLong";
      if (bx.length > px.maxFiles) return "tooManyAttachments";
      for (const Fx of bx) {
        if (!px.contentTypes.includes(Fx.type)) return "attachmentTypeNotAllowed";
        if (Fx.size < 1) return "invalid";
        if (Fx.size > px.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function BU(xx, px) {
      const gx = new Set,
        Zx = new Set;
      return await Promise.all(xx.map((async xx => {
        const Px = px[xx.index];
        void 0 === Px || Zx.has(xx.index) || (Zx.add(xx.index), await async function(xx, px) {
          try {
            const gx = await fetch(xx.uploadUrl, {
                method: "PUT",
                headers: xx.headers,
                body: px,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, AP.r)(RP.o + (0, RP.p)(px.size))
              }),
              Zx = gx.ok || 412 === gx.status;
            return Zx || console.warn(`A player report attachment's upload was answered ${gx.status}`), Zx
          } catch (gx) {
            return console.warn("A player report attachment didn't upload", gx instanceof Error ? gx.name : ""), !1
          }
        }(xx, Px) && gx.add(xx.index))
      }))), px.flatMap(((xx, px) => gx.has(px) ? [] : [px]))
    }

    function eU(xx) {
      if (!(xx instanceof Rx.b)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === xx.httpCode) {
        const px = xx.responseBody,
          gx = function(xx) {
            return "string" === typeof xx && jP.includes(xx)
          }(null === px || void 0 === px ? void 0 : px.reason) ? px.reason : "invalid";
        return "disabled" === gx ? (function() {
          const xx = nU();
          dU = !0, xx && oU()
        }(), {
          ok: !1,
          reason: gx
        }) : "rateLimited" === gx ? {
          ok: !1,
          reason: gx
        } : {
          ok: !1,
          reason: "refused",
          refusal: gx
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

    function XU(xx) {
      return (0, Dx.postJsonWithMetricsCookiesAndJsonResponse)(`${jp.clientSideServerUrls.indexUrl}/index/player-report/submit`, xx, {
        retries: 0
      })
    }
    async function yU(xx) {
      try {
        if (!1 === vU || dU) return {
          ok: !1,
          reason: "disabled"
        };
        const gx = {
            ...xx,
            text: xx.text.trim(),
            files: [...xx.files]
          },
          Zx = HU(gx, CU());
        if (null !== Zx) return {
          ok: !1,
          reason: "refused",
          refusal: Zx
        };
        const Px = gx.files.map((xx => ({
            contentType: xx.type,
            byteLength: xx.size
          }))),
          Ux = await lU(gx.game).catch((xx => (console.warn("A player report's context couldn't be read", xx), {}))),
          bx = {
            kind: gx.kind,
            category: gx.category,
            text: gx.text,
            attachments: Px,
            context: Ux
          };
        let Fx;
        void 0 !== gx.severity && (bx.severity = gx.severity);
        try {
          Fx = await async function(xx) {
            const px = ZU(xx);
            try {
              return await XU(px)
            } catch (gx) {
              const Zx = ZU(xx, 0);
              if (!(gx instanceof Rx.b) || 413 !== gx.httpCode || JSON.stringify(Zx) === JSON.stringify(px)) throw gx;
              return await XU(Zx)
            }
          }(bx)
        } catch (px) {
          return eU(px)
        }
        const fx = !0 === Fx.attachmentsRefused,
          zx = fx ? [] : await BU(Array.isArray(Fx.uploads) ? Fx.uploads : [], gx.files);
        return {
          ok: !0,
          reportId: String(Fx.reportId),
          attachmentsFailed: zx.length,
          attachmentsRefused: fx
        }
      } catch (gx) {
        return console.warn("A player report couldn't be sent", gx instanceof Error ? gx.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var DU = gx(4507);
    const JU = {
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
    let QU = JU,
      KU = null,
      WU = 0;

    function tU() {
      var xx;
      const px = Dx.userContextManager.peekCurrentUserContextOwner();
      return null === px ? null : null !== (xx = px.signedInAccountId()) && void 0 !== xx ? xx : "guest"
    }

    function OU(xx, px) {
      return xx.kind === px.kind && xx.categories.bug === px.categories.bug && xx.categories.feedback === px.categories.feedback && xx.severities.bug === px.severities.bug && xx.severities.feedback === px.severities.feedback && xx.text === px.text && xx.game === px.game
    }

    function VU() {
      const xx = tU();
      return null !== xx && null !== KU && xx !== KU && GU(), {
        opened: QU,
        owner: null !== xx && void 0 !== xx ? xx : KU,
        confirmedSends: WU
      }
    }

    function MU(xx, px) {
      QU = function(xx) {
        let {
          categories: px,
          text: gx,
          game: Zx
        } = xx;
        return null === px.bug && null === px.feedback && "" === gx && "" === Zx
      }(xx) ? JU : xx, KU = null !== px && void 0 !== px ? px : tU()
    }

    function GU() {
      QU = JU, KU = null
    }
    const SU = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      uU = {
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
      iU = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      rU = {
        minor: "feedback:severityMinor",
        moderate: "feedback:severityModerate",
        urgent: "feedback:severityUrgent"
      },
      mU = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      EU = 1048576;

    function jU(xx) {
      return xx.contentTypes.some((xx => xx.startsWith("video/")))
    }

    function RU(xx) {
      return {
        min: String(xx.minTextLength),
        max: String(xx.maxFiles),
        size: String(Math.floor(xx.maxFileBytes / EU))
      }
    }
    const AU = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function xb(xx, px) {
      return "attachmentTypeNotAllowed" !== xx || jU(px) ? AU[xx] : "feedback:fileTypeImages"
    }
    var pb = gx(5164);
    const gb = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function Zb(xx) {
      var px;
      const gx = null === (px = /\.([a-z0-9]+)$/i.exec(xx.name)) || void 0 === px ? void 0 : px[1].toLowerCase(),
        Zx = "" === xx.type && void 0 !== gx ? gb[gx] : void 0;
      return void 0 === Zx ? xx : new File([xx], xx.name, {
        type: Zx,
        lastModified: xx.lastModified
      })
    }

    function Pb(xx, px) {
      return xx.contentTypes.some((xx => xx === px))
    }

    function Ub(xx) {
      let {
        files: px,
        onChange: gx,
        limits: Px,
        disabled: Ux
      } = xx;
      const {
        t: bx
      } = (0, fx.D)(), zx = (0, Zx.useRef)(null), [sx, wx] = (0, Zx.useState)(null), Nx = RU(Px);
      return (0, ax.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, ax.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, ax.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [jU(Px) && bx("feedback:attachHintClips", Nx), !jU(Px) && bx("feedback:attachHintImages", Nx)]
          }), (0, ax.jsx)("input", {
            ref: zx,
            type: "file",
            accept: Px.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: xx => {
              var Zx;
              const Ux = Array.from(null !== (Zx = xx.target.files) && void 0 !== Zx ? Zx : []);
              xx.target.value = "";
              const bx = function(xx, px, gx) {
                const Zx = [...xx];
                let Px = null;
                for (const Ux of px.map(Zb)) {
                  let xx = null;
                  Pb(gx, Ux.type) ? 0 === Ux.size ? xx = "invalid" : Ux.size > gx.maxFileBytes ? xx = "attachmentTooLarge" : Zx.length >= gx.maxFiles && (xx = "tooManyAttachments") : xx = "attachmentTypeNotAllowed", null === xx ? Zx.push(Ux) : Px ??= xx
                }
                return {
                  files: Zx,
                  refusal: Px
                }
              }(px, Ux, Px);
              wx(bx.refusal), gx(bx.files)
            }
          }), (0, ax.jsx)(kx.g, {
            className: "PlayerFeedbackAttachButton",
            disabled: Ux || px.length >= Px.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, pb.f)(zx.current)
            },
            children: bx("feedback:attach")
          })]
        }), px.length > 0 && (0, ax.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: px.map(((xx, Zx) => {
            return (0, ax.jsxs)("li", {
              className: "PlayerFeedbackFile",
              children: [(0, ax.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: xx.name
              }), (0, ax.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (Px = xx.size, Px >= EU ? `${(Px/EU).toFixed(1)} MB` : `${Math.max(1,Math.round(Px/1024))} KB`)
              }), (0, ax.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": bx("feedback:removeFile", {
                  name: xx.name
                }),
                onClick: () => {
                  wx(null), gx(px.filter(((xx, px) => px !== Zx)))
                },
                children: (0, ax.jsx)(Fx.b, {
                  name: "xmark"
                })
              })]
            }, `${Zx}:${xx.name}`);
            var Px
          }))
        }), null !== sx && (0, ax.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: bx(xb(sx, Px), Nx)
        })]
      })
    }

    function bb(xx, px) {
      return xx.attachmentsRefused && px > 0 ? "feedback:sentWithoutAttachments" : xx.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : "feedback:sent"
    }

    function Fb(xx) {
      let {
        shown: px,
        onSent: gx
      } = xx;
      const {
        t: Px
      } = (0, fx.D)(), {
        gameState: Ux
      } = (0, Hx.p)(["gameState"]), bx = CU(), [Fx] = (0, Zx.useState)(VU), {
        opened: zx
      } = Fx, [sx, wx] = (0, Zx.useState)(zx.kind), [Nx, lx] = (0, Zx.useState)(zx.categories), [Ix, cx] = (0, Zx.useState)(zx.severities), [vx, dx] = (0, Zx.useState)(zx.text), [Yx, hx] = (0, Zx.useState)(zx.game), [nx, ox] = (0, Zx.useState)([]), [Tx, Cx] = (0, Zx.useState)(!1), [Bx, ex] = (0, Zx.useState)(null), [Xx, yx] = (0, Zx.useState)(0), Dx = (0, Zx.useRef)(!0), Jx = (0, Zx.useRef)(px);
      Jx.current = px;
      const Qx = (0, Zx.useRef)(!1),
        Kx = (0, Zx.useRef)(zx);
      Kx.current = {
        kind: sx,
        categories: Nx,
        severities: Ix,
        text: vx,
        game: Yx
      }, (0, Zx.useEffect)((() => () => {
        Dx.current = !1, Qx.current || function(xx, px) {
          px.confirmedSends !== WU && OU(xx, px.opened) || MU(xx, px.owner)
        }(Kx.current, Fx)
      }), [Fx]);
      const Wx = "bug" === sx,
        tx = Nx[sx],
        Ox = Ix[sx],
        Vx = vx.trim(),
        Mx = Vx.length >= bx.minTextLength,
        Gx = null !== tx && Mx && !Tx,
        Sx = "inGame" !== Ux,
        ux = !(0, qx.isMobileApp)(),
        ix = RU(bx),
        rx = async () => {
          if (null === tx || !Gx) return;
          Cx(!0), ex(null);
          const xx = Yx.trim(),
            px = {
              kind: sx,
              category: tx,
              ...null === Ox ? {} : {
                severity: Ox
              },
              text: Vx,
              files: nx,
              ...Sx && "" !== xx ? {
                game: xx
              } : {}
            },
            Zx = Kx.current;
          let Px;
          Qx.current = !0, MU(Zx, Fx.owner);
          try {
            Px = await yU(px)
          } catch (fx) {
            console.warn("The feedback form's report threw", fx), Px = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === Px.ok) return WU++, OU(QU, Zx) && GU(), Dg.f.showMessage({
            translationKey: bb(Px, nx.length)
          }), void gx();
          if (!Dx.current || !Jx.current) {
            const xx = "disabled" === Px.reason ? "feedback:disabled" : function(xx) {
              const px = tU();
              return OU(QU, xx) && (null === px || null === KU || px === KU)
            }(Zx) ? "feedback:failedKept" : "feedback:failed";
            Dg.f.showMessage({
              translationKey: xx
            })
          }
          if (!Dx.current) return;
          const Ux = function(xx, px) {
            switch (xx.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return xb(xx.refusal, px);
              default:
                return "feedback:failed"
            }
          }(Px, bx);
          Qx.current = !1, Cx(!1), ex(Ux)
        }, mx = Wx ? GP.map((xx => ({
          value: xx,
          label: Px(uU[xx])
        }))) : SP.map((xx => ({
          value: xx,
          label: Px(iU[xx])
        })));
      return (0, ax.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, ax.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: Tx,
          children: (0, ax.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, ax.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, ax.jsx)(DU.e, {
                className: "PlayerFeedbackKind",
                ariaLabel: Px("feedback:title"),
                options: MP.map((xx => ({
                  value: xx,
                  label: Px(SU[xx])
                }))),
                value: sx,
                onChange: wx
              })
            }), (0, ax.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, ax.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Px("feedback:type")
              }), (0, ax.jsx)(lg.e, {
                options: mx,
                value: null !== tx && void 0 !== tx ? tx : "",
                placeholder: Px("feedback:chooseType"),
                disabled: Tx,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: xx => {
                  if (Wx && "social" === xx.value) return yx(Xx + 1), void
                  function(xx) {
                    "inGame" === xx ? (Hx.e.set({
                      openEverythingMenuName: Ap.k.LOBBY_LEADERBOARD
                    }), Dg.f.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : qx.featureFlags.useSocialFeatures ? (Hx.e.set({
                      openEverythingMenuName: Ap.k.SOCIAL
                    }), Dg.f.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : Dg.f.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(Ux);
                  lx(Wx ? {
                    ...Nx,
                    bug: xx.value
                  } : {
                    ...Nx,
                    feedback: xx.value
                  })
                }
              }, `${sx}-${Xx}`)]
            }), (0, ax.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, ax.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Px("feedback:howBad")
              }), (0, ax.jsx)(DU.e, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: Px("feedback:howBad"),
                options: iP.map((xx => ({
                  value: xx,
                  label: Px(rU[xx])
                }))),
                value: Ox,
                onChange: xx => {
                  cx({
                    ...Ix,
                    [sx]: xx
                  })
                }
              })]
            }), Sx && (0, ax.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, ax.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Px("general:game")
              }), (0, ax.jsx)(Lx.d, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: zx.game,
                placeholderText: Px("feedback:gamePlaceholder"),
                ariaLabel: Px("feedback:gamePlaceholder"),
                onValueChange: hx
              })]
            }), (0, ax.jsx)(Lx.d, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: bx.maxTextLength,
              defaultValue: zx.text,
              placeholderText: Px(mU[sx]),
              ariaLabel: Px(mU[sx]),
              onValueChange: dx
            }), (0, ax.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, ax.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!Mx && Px("feedback:tooShort", ix), Mx && null === tx && Px("feedback:chooseTypeToSend")]
              }), (0, ax.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${vx.length} / ${bx.maxTextLength}`
              })]
            }), ux && (0, ax.jsx)(Ub, {
              files: nx,
              onChange: ox,
              limits: bx,
              disabled: Tx
            }), Wx && (0, ax.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: Px("feedback:playerReportNote")
            })]
          })
        }), null !== Bx && (0, ax.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: Px(Bx, ix)
        }), (0, ax.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, ax.jsx)(kx.g, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              rx()
            },
            disabled: !Gx,
            loading: Tx,
            children: Px("feedback:send")
          })
        })]
      })
    }

    function fb(xx) {
      let {
        showing: px
      } = xx;
      const [gx, Px] = (0, Zx.useState)(0);
      return (0, Zx.useEffect)((() => {
        px && function() {
          try {
            VP = OP()
          } catch (xx) {
            VP = null, console.warn("The player report's viewport wasn't read", xx)
          }
        }()
      }), [px]), (0, ax.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, ax.jsx)(Fb, {
          shown: px,
          onSent: () => {
            Px((xx => xx + 1))
          }
        }, gx)
      })
    }

    function zb() {
      const [xx, px] = (0, Zx.useState)(LU);
      return (0, Zx.useEffect)((() => {
        const xx = () => {
          px(LU())
        };
        return xx(), gx = xx, hU.add(gx), () => {
          hU.delete(gx)
        };
        var gx
      }), []), xx
    }
    const kb = (0, Zx.lazy)((() => gx.e(346).then((() => gx(45117))).then((xx => ({
        default: xx.BloxdInformation
      }))))),
      sb = (0, Zx.lazy)(hP);

    function ab(xx) {
      return xx ? "general" : "account"
    }
    const wb = new Map,
      Nb = (0, Zx.memo)((function(xx) {
        let {
          show: px,
          setBeforeResumeCallback: gx
        } = xx;
        (0, Yx.c)();
        const {
          gameState: Px,
          openSettingsCategory: Ux
        } = (0, Hx.p)(["gameState", "openSettingsCategory"]), {
          userContext: bx
        } = (0, vx.c)(), {
          t: zx
        } = (0, fx.D)(), sx = (0, cx.b)(), wx = zb(), Nx = (0, dx.p)("minChunkAddDist"), lx = "inGame" === Px, [Lx, Tx] = (0, Zx.useState)(ab(lx)), [Cx, Bx] = (0, Zx.useState)(null), [Xx, Dx] = (0, Zx.useState)([]), Jx = (0, Zx.useRef)(function() {
          const xx = new Date,
            px = 6 * (xx.getMonth() + xx.getDate()) % Ap.r.length;
          return [...Ap.r, ...Ap.r].slice(px, px + 6)
        }()), Qx = (0, Zx.useRef)(null), Kx = (0, Zx.useRef)(null), Wx = (0, Lg.h)(aP.j, (0, aP.d)()), tx = Object.keys(qP.c).filter((xx => {
          switch (xx) {
            case "replayViewer":
              return lx;
            case "developerTools":
              return bx.playerHasRank("developer") || !1;
            case "texturePack":
              return qx.featureFlags.settings.canChangeTexturePack;
            case "LN":
              return qx.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return qx.featureFlags.useSocialFeatures || null !== bx.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== yx.siteUsed;
            case "controller":
              return qx.featureFlags.useControllerSupport && (Wx || "controller" === Lx);
            case "feedback":
              return wx;
            default:
              return !0
          }
        }));
        (0, Lg.g)("toggleFullCoordinateOverlay", (() => {
          const xx = kZ("showCoordinates") && kZ("showChunkCoordinates") && kZ("showFPS");
          NZ("showCoordinates", !xx), NZ("showChunkCoordinates", !xx), NZ("showFPS", !xx), sx()
        })), (0, Lg.g)("updatedChunkLoadDist", (() => {
          sx()
        })), (0, Zx.useEffect)((() => {
          if (Bx(null), null === Hx.e.get("openSettingsCategory")) {
            const xx = (0, oP.j)() ? wb.get(lx) : void 0;
            Tx(xx && tx.includes(xx) ? xx : ab(lx))
          }
        }), [px]), (0, Zx.useEffect)((() => {
          if (px && Kx.current) return function(xx) {
            if (CP) return () => {};
            let px = null,
              gx = null;
            const Zx = () => {
                var xx;
                null !== gx && (clearTimeout(gx), gx = null), null === (xx = px) || void 0 === xx || xx.disconnect(), px = null
              },
              Px = () => {
                const px = XP(xx);
                null !== px && (CP = !0, Zx(), (0, Gp.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: QP(window.location.hostname, JP(px))
                }))
              };
            return gx = setTimeout((() => {
              gx = null, Px(), CP || (px = new MutationObserver(Px), px.observe(xx, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), Zx
          }(Kx.current)
        }), [px]), (0, Zx.useEffect)((() => {
          null !== Ux && (Tx(Ux), wb.set(lx, Ux), Hx.e.set({
            openSettingsCategory: null
          }))
        }), [Ux, lx]), (0, Zx.useLayoutEffect)((() => {
          Qx.current && (Qx.current.scrollTop = 0)
        }), [Lx, px]), (0, Zx.useEffect)((() => {
          "updateLog" === Lx && (0, ox.c)().then(Dx)
        }), [Lx]), (0, Zx.useEffect)((() => {
          if ((0, Rg.P)(Nx)) return;
          const [xx, px] = (0, bZ.c)(), [gx, Zx] = (0, Sg.h)(Nx), Px = (0, UZ.e)(Nx[0], xx, gx), Ux = (0, UZ.e)(Nx[1], px, Zx);
          hx.gameBridge.send("setChunkAddDistance", {
            horizontal: Px,
            vertical: Ux
          })
        }), [Nx]);
        const Ox = (0, Zx.useCallback)((async () => {
          Cx && (await Cx(), Bx(null))
        }), [Cx]);

        function Vx() {
          Hx.e.set({
            openEverythingMenuName: null
          })
        }
        return (0, Zx.useEffect)((() => {
          gx((() => Ox))
        }), [Ox, gx]), (0, ax.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: px ? {} : {
            display: "none"
          },
          children: [(0, ax.jsx)(Ix, {
            columnRef: Kx,
            shown: px,
            items: tx.map((xx => {
              const px = qP.c[xx].icon;
              return {
                id: xx,
                faIcon: "string" === typeof px ? px : void 0,
                iconElement: "string" === typeof px ? void 0 : (0, ax.jsx)(px, {}),
                title: zx(qP.c[xx].displayName),
                redDot: !1
              }
            })),
            selectedItemId: Lx,
            onClick: xx => {
              !async function(xx) {
                await Ox(), Tx(xx), wb.set(lx, xx)
              }(xx)
            }
          }), (0, ax.jsxs)("div", {
            ref: Qx,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === Lx && (0, ax.jsx)(ag, {
              showing: px,
              inGame: lx
            }), "general" === Lx && (0, ax.jsx)(hg, {
              inGame: lx
            }), "audio" === Lx && (0, ax.jsx)(ng, {}), "notifications" === Lx && (0, ax.jsx)(Gg, {}), "graphics" === Lx && (0, ax.jsx)(nZ, {
              minChunkAddDist: null !== Nx && void 0 !== Nx ? Nx : [2, 2],
              getValue: kZ,
              onChange: NZ,
              setApplySettingsCallback: Bx
            }), "controls" === Lx && (0, ax.jsx)(oZ.g, {}), "crosshair" === Lx && (0, ax.jsx)(kP, {
              showing: px
            }), "controller" === Lx && qx.featureFlags.useControllerSupport && (0, ax.jsx)(sP.c, {}), qx.featureFlags.settings.canChangeTexturePack && "texturePack" === Lx && (0, ax.jsx)(wP.b, {
              setApplySettingsCallback: Bx
            }), qx.featureFlags.settings.canUseShaderPacks && "LN" === Lx && (0, ax.jsx)(Zx.Suspense, {
              fallback: null,
              children: (0, ax.jsx)(sb, {
                setApplySettingsCallback: Bx
              })
            }), "updateLog" === Lx && (0, ax.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, ax.jsx)("div", {
                className: "UpdateLogsContainer",
                children: Xx.map(((xx, px) => (0, ax.jsx)(nx.c, {
                  updateLog: xx,
                  index: px,
                  close: Vx
                }, px)))
              })
            }), "information" === Lx && (0, ax.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, ax.jsx)(Zx.Suspense, {
                fallback: null,
                children: (0, ax.jsx)(kb, {})
              })
            }), "alternativeDomains" === Lx && (0, ax.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, ax.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: zx("settingsMenu:unblockedDomainsDescription")
              }), (0, ax.jsx)("div", {
                className: "AlternativeDomainsList",
                children: Jx.current.map((xx => (0, ax.jsxs)(kx.g, {
                  onClick: () => {
                    window.open(`https://${xx}`)
                  },
                  children: [(0, ax.jsx)(Fx.b, {
                    name: "arrow-up-right-from-square"
                  }), " ", xx]
                }, xx)))
              })]
            }), "replayViewer" === Lx && (0, ax.jsx)(YP, {}), "developerTools" === Lx && (0, ax.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, ax.jsx)(ex, {
                setApplySettingsCallback: Bx
              })
            }), "feedback" === Lx && (0, ax.jsx)(fb, {
              showing: px
            }), null !== Cx && (0, ax.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, ax.jsx)(kx.g, {
                className: "SettingsMenuRightFooterButton",
                onClick: Ox,
                children: zx("general:apply")
              })
            })]
          })]
        })
      }));
    var lb = gx(4369),
      Ib = gx(1897),
      cb = gx(2931),
      vb = gx(5862);
    const db = (0, Zx.lazy)((() => Promise.resolve().then((() => gx(6285))).then((xx => (xx.needGameClientAfterPaint(), (0, lb.d)((xx => xx.loadCharacterCustomisationUI()), (xx => xx.CharacterCustomisationUI))))))),
      Yb = "openCustomisationTab";

    function qb(xx) {
      var px, gx, Px;
      let {
        show: Ux
      } = xx;
      const {
        userContext: bx
      } = (0, vx.c)(), Fx = (0, fp.usePurchasesAllowed)(), fx = (0, Zx.useRef)(null);
      var zx, kx;
      bx !== Dx.NULL_USER_CONTEXT && (null === (px = fx.current) || void 0 === px ? void 0 : px.whamm) !== bx.whamm && (fx.current = {
        whamm: bx.whamm,
        mountKey: (null !== (zx = null === (kx = fx.current) || void 0 === kx ? void 0 : kx.mountKey) && void 0 !== zx ? zx : -1) + 1
      });
      const [sx, wx] = (0, Zx.useState)("characters");
      if ((0, Lg.g)(Yb, wx), !Ux) return null;
      const Nx = null !== (0, Ib.g)(Date.now()),
        lx = bx.getOwnedCosmeticPacks(),
        cx = Ap.Lb.filter((xx => "pet" === xx || "aura" === xx || "hands" === xx || "walk" === xx ? Nx || (0, cb.l)(xx).some((px => px !== `${xx}_none` && (0, cb.z)(xx, px, lx))) : "cape" !== xx && "nameColour" !== xx || ((0, ix.c)(bx.getPlayerRanks()) || Fx || "cape" === xx && (0, cb.l)(xx).some((px => !(0, cb.p)(xx, px) && (0, cb.z)(xx, px, lx)))))).map((xx => ({
          id: xx,
          faIcon: Ap.w[xx],
          title: Ap.A[xx],
          redDot: !1
        })));
      return (0, ax.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, ax.jsx)(Ix, {
          items: cx,
          selectedItemId: sx,
          onClick: xx => {
            wx(xx)
          }
        }), (0, ax.jsx)("div", {
          className: "MenuBody",
          children: (0, ax.jsx)(Zx.Suspense, {
            fallback: (0, ax.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, ax.jsx)(Tx.e, {})
            }),
            children: (0, ax.jsx)(db, {
              selectedTab: sx,
              noWebGlFallback: nb
            }, null !== (gx = null === (Px = fx.current) || void 0 === Px ? void 0 : Px.mountKey) && void 0 !== gx ? gx : 0)
          })
        })]
      })
    }

    function hb() {
      const {
        t: xx
      } = (0, fx.D)();
      return (0, ax.jsx)("div", {
        className: "CharacterCustomisationNoWebGl SmallTextBold",
        children: xx((0, vb.d)((0, vb.c)()))
      })
    }
    const nb = (0, ax.jsx)(hb, {});
    var ob = gx(1802),
      Lb = gx(1809),
      Tb = gx(36926),
      Cb = gx(6090),
      Hb = gx(5469),
      Bb = gx(5568),
      eb = gx(11123),
      Xb = gx(36928),
      yb = gx(36939),
      Db = gx(2556),
      Jb = gx(6936);

    function Qb(xx) {
      let {
        item: px,
        size: gx
      } = xx;
      const {
        image: Zx,
        schematicId: Px,
        imageColour: Ux
      } = px;
      if (Px) return (0, ax.jsx)("div", {
        className: "ShopSchematic",
        style: gx && {
          width: `${gx.width}rem`,
          height: `${gx.height}rem`
        },
        children: (0, ax.jsx)(Jb.e, {
          game: {
            schematicId: Px
          }
        })
      });
      var bx, fx, zx;
      if ((0, Db.g)(Zx)) return gx ? (0, ax.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${gx.width}rem`,
          height: "0",
          minHeight: `${gx.height}rem`
        },
        children: (0, ax.jsx)(Db.d, {
          itemName: Zx,
          amount: null !== (bx = px.amount) && void 0 !== bx ? bx : 0,
          amountFontSize: gx.height / 4 + "rem",
          enchantmentTier: null === (fx = px.enchant) || void 0 === fx ? void 0 : fx.tier
        })
      }) : (0, ax.jsx)(Db.d, {
        itemName: Zx,
        amount: 0,
        enchantmentTier: null === (zx = px.enchant) || void 0 === zx ? void 0 : zx.tier
      });
      const kx = Zx.slice(-4);
      return ".jpg" === kx || ".png" === kx ? (0, ax.jsx)(Kb, {
        image: Zx,
        width: null === gx || void 0 === gx ? void 0 : gx.width
      }) : (0, ax.jsx)(Fx.b, {
        name: Zx,
        className: "SelectedItemImage",
        style: {
          color: Ux
        }
      })
    }

    function Kb(xx) {
      let {
        image: px,
        width: gx
      } = xx;
      const {
        gameNameWithVariation: Zx
      } = (0, cg.g)("connectedGame"), Px = px.endsWith(".jpg");
      return (0, ax.jsx)("img", {
        className: bx()({
          ShopPixelImage: !Px
        }),
        style: void 0 === gx ? void 0 : {
          width: `${Px?1.6*gx:gx}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,ux.ac)(Zx)}/${px}`,
        alt: px,
        draggable: !1
      })
    }
    var Wb = gx(2357),
      tb = gx(36943),
      Ob = gx(1495),
      Vb = gx(2064),
      Mb = gx(11193),
      Gb = gx(3890),
      Sb = gx(3899),
      ub = gx(36946);
    const ib = [{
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

    function rb(xx) {
      for (const {
          threshold: px,
          suffix: gx
        }
        of ib)
        if (xx >= px) {
          const Zx = xx / px;
          return Zx >= 100 ? `${Math.floor(Zx)}${gx}` : Zx >= 10 ? `${Zx.toFixed(1).replace(/\.0$/,"")}${gx}` : `${Zx.toFixed(2).replace(/\.?0+$/,"")}${gx}`
        } return String(xx)
    }
    const mb = {
        normal: "0.8em",
        big: "1em"
      },
      Eb = (0, Zx.memo)((function(xx) {
        let {
          item: px,
          amount: gx = 0,
          size: Zx = "normal",
          tier: Px = null
        } = xx;
        return (0, ax.jsx)("div", {
          className: bx()("SmpSlot", `SmpSlot-${Zx}`),
          children: px && (0, ax.jsx)(Db.d, {
            itemName: px,
            amount: gx > 1 ? gx : 0,
            amountFontSize: mb[Zx],
            enchantmentTier: Px
          })
        })
      }));

    function jb(xx) {
      let {
        amount: px,
        exact: gx = !1,
        className: Zx
      } = xx;
      return (0, ax.jsxs)("span", {
        className: bx()("SmpGold", Zx),
        children: [(0, ax.jsx)("span", {
          className: "SmpCoin",
          children: (0, ax.jsx)(Db.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), gx ? px.toLocaleString("en-US") : rb(px)]
      })
    }

    function Rb(xx) {
      let {
        count: px = 5,
        grid: gx = !1
      } = xx;
      return (0, ax.jsx)("div", {
        className: gx ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: px
        }, ((xx, px) => (0, ax.jsxs)("div", {
          className: bx()(gx ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, ax.jsx)("div", {
            className: bx()("SmpSlot", gx ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, ax.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, ax.jsx)("b", {}), (0, ax.jsx)("small", {})]
          }), (0, ax.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, px)))
      })
    }

    function Ab(xx) {
      let {
        title: px,
        children: gx
      } = xx;
      return (0, ax.jsxs)("div", {
        className: "SmpEmpty",
        children: [(0, ax.jsx)("b", {
          children: px
        }), gx && (0, ax.jsx)("small", {
          children: gx
        })]
      })
    }

    function xF(xx) {
      let {
        entry: px
      } = xx;
      return (0, ax.jsx)(Ab, {
        title: (0, ax.jsx)(Wb.e, {
          text: px.item.customTitle
        }),
        children: (0, ax.jsx)(Wb.e, {
          text: px.item.description
        })
      })
    }

    function pF(xx) {
      return (0, ax.jsx)(DU.e, {
        ...xx,
        className: bx()("SmpChoice", xx.className),
        reselectable: !0
      })
    }

    function gF() {
      return (0, ax.jsx)("span", {
        className: "SmpLoader",
        children: (0, ax.jsx)(Tx.e, {})
      })
    }

    function ZF(xx) {
      let {
        value: px,
        onChange: gx,
        min: Px = 1,
        max: Ux,
        step: bx = 1,
        label: Fx
      } = xx;
      const fx = (0, Zx.useRef)(null),
        zx = (0, Zx.useRef)(px);
      zx.current = px;
      const [kx, sx] = (0, Zx.useState)(null), wx = xx => Math.max(Px, Math.min(Ux, Math.floor(xx))), Nx = xx => {
        const px = zx.current,
          Zx = "function" === typeof bx ? bx(px, xx) : bx,
          Px = wx(px + Zx * xx);
        zx.current = Px, gx(Px)
      };
      (0, Zx.useEffect)((() => {
        if (null === kx) return;
        let xx;
        const px = () => {
            sx(null)
          },
          gx = setTimeout((() => {
            xx = setInterval((() => {
              Nx(kx);
              const xx = zx.current;
              (kx > 0 ? xx >= Ux : xx <= Px) && px()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", px), window.addEventListener("pointercancel", px), window.addEventListener("blur", px), () => {
          clearTimeout(gx), clearInterval(xx), window.removeEventListener("pointerup", px), window.removeEventListener("pointercancel", px), window.removeEventListener("blur", px)
        }
      }), [kx]), (0, Zx.useEffect)((() => {
        const xx = fx.current;
        xx && document.activeElement !== xx && xx.value !== String(px) && (xx.value = String(px))
      }), [px]), (0, Zx.useEffect)((() => {
        const xx = fx.current;
        if (!xx) return;
        const px = () => {
          xx.value = String(zx.current)
        };
        return xx.addEventListener("blur", px), () => {
          xx.removeEventListener("blur", px)
        }
      }), []);
      const lx = xx => (0, ax.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${xx>0?"More":"Less"} ${Fx}`,
        disabled: xx > 0 ? px >= Ux : px <= Px,
        onPointerDown: px => {
          0 === px.button && (Nx(xx), sx(xx))
        },
        onKeyDown: px => {
          "Enter" !== px.key && " " !== px.key || Nx(xx)
        },
        onContextMenu: xx => {
          xx.preventDefault()
        },
        children: xx > 0 ? "+" : "\u2212"
      });
      return (0, ax.jsxs)("div", {
        className: "SmpStepper",
        children: [lx(-1), (0, ax.jsx)(Lx.d, {
          className: "SmpStepperInput",
          domRef: fx,
          defaultValue: String(px),
          ariaLabel: Fx,
          type: "text",
          blurOnEnter: !0,
          onValueChange: xx => {
            const px = xx.replace(/[^\d]/g, "");
            fx.current && px !== xx && (fx.current.value = px), "" !== px && gx(wx(Number(px)))
          }
        }), lx(1)]
      })
    }

    function PF(xx) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, xx))) - 1))
    }
    var UF = gx(36951),
      bF = gx(792);
    const FF = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    bF.p, ux._c.length;
    new Map;
    var fF = gx(5328);

    function zF(xx, px) {
      var gx;
      return px && (null === (gx = xx[px]) || void 0 === gx ? void 0 : gx.smp) || null
    }

    function kF(xx, px) {
      const gx = [];
      for (const Px of (0, ub.k)(xx)) {
        var Zx;
        const Ux = xx[Px];
        (null === (Zx = Ux.smp) || void 0 === Zx ? void 0 : Zx.kind) === px && gx.push({
          key: Px,
          item: Ux,
          meta: Ux.smp
        })
      }
      return gx
    }

    function sF(xx, px) {
      var gx;
      return null !== (gx = kF(xx, px)[0]) && void 0 !== gx ? gx : null
    }
    const aF = "50% 0% 50% 0%",
      wF = [{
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

    function NF(xx) {
      const px = xx - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: gx,
          suffix: Zx
        }
        of wF)
        if (px >= gx) return `${Math.floor(px/gx)}${Zx}`;
      return "<1s"
    }

    function lF(xx) {
      const px = xx.map(eb.i),
        gx = [];
      return px.forEach(((xx, Zx) => {
        const Px = function(xx) {
            const px = xx.match(/\d+/);
            return px ? Number(px[0]) : 0
          }(xx),
          Ux = Zx === px.length - 1;
        (Ux || 1 === Px || 10 === Px || 100 === Px) && gx.push({
          label: xx,
          quantity: Px,
          isAll: Ux
        })
      })), gx
    }
    let IF = null;

    function cF(xx, px) {
      const gx = px.trim().toLowerCase();
      if (!gx) return [];
      const Zx = xx => {
          if (xx === gx) return 0;
          if (xx.startsWith(gx)) return 1;
          const px = xx.indexOf(gx);
          return -1 === px ? -1 : 2 + px
        },
        Px = [];
      for (const Fx of xx) {
        const xx = [Zx(Fx.lowerLabel), Zx(Fx.lowerName)].filter((xx => -1 !== xx));
        xx.length && Px.push({
          item: Fx,
          rank: Math.min(...xx)
        })
      }
      if (Px.length > 0) return Px.sort(((xx, px) => xx.rank - px.rank)).map((xx => xx.item));
      const Ux = [...gx],
        bx = xx => {
          let px = 0;
          for (const gx of Ux) {
            if (px = xx.indexOf(gx, px), -1 === px) return !1;
            px++
          }
          return !0
        };
      return xx.filter((xx => bx(xx.lowerLabel) || bx(xx.lowerName)))
    }

    function vF(xx, px) {
      var gx;
      return null !== (gx = null === xx || void 0 === xx ? void 0 : xx[px]) && void 0 !== gx ? gx : px
    }

    function dF(xx, px) {
      const gx = xx.userInput;
      return void 0 !== px && "dropdown" === (null === gx || void 0 === gx ? void 0 : gx.type) && gx.dropdownOptions.map(eb.i).includes(px) ? px : function(xx) {
        const px = xx.userInput;
        if ("dropdown" !== (null === px || void 0 === px ? void 0 : px.type) || 0 === px.dropdownOptions.length) return null;
        const gx = px.dropdownOptions.map(eb.i);
        return px.initialValue && gx.includes(px.initialValue) ? px.initialValue : gx[gx.length - 1]
      }(xx)
    }

    function YF(xx) {
      return void 0 === xx ? "" : JSON.stringify(xx)
    }
    const qF = (0, Zx.createContext)(null);

    function hF() {
      return (0, Zx.useContext)(qF)
    }
    var nF = gx(4726);
    const oF = (0, Zx.memo)((function(xx) {
        let {
          name: px,
          label: gx,
          onPick: Zx
        } = xx;
        return (0, ax.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: gx,
          onClick: () => {
            Zx(px)
          },
          children: [(0, ax.jsx)(Eb, {
            item: px,
            size: "big"
          }), (0, ax.jsx)("span", {
            children: gx
          })]
        })
      })),
      LF = (0, Zx.memo)((function(xx) {
        let {
          items: px,
          query: gx,
          onPick: Px
        } = xx;
        const {
          t: Ux
        } = (0, fx.D)(), [bx, Fx] = (0, Zx.useState)(new Set), zx = (0, Zx.useMemo)((() => function(xx) {
          const px = new Map;
          for (const gx of xx) {
            let xx = px.get(gx.category);
            xx || (xx = [], px.set(gx.category, xx)), xx.push(gx)
          }
          return [...FF, "other"].filter((xx => px.has(xx))).map((xx => ({
            category: xx,
            items: px.get(xx)
          })))
        }(px)), [px]), kx = (0, Zx.useMemo)((() => cF(px, gx).slice(0, 60)), [px, gx]);
        return gx.trim() ? 0 === kx.length ? (0, ax.jsx)(Ab, {
          title: Ux("smpShop:noItemsFound", {
            query: gx.trim()
          }),
          children: Ux("smpShop:tryShorterName")
        }) : (0, ax.jsx)(nF.d, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: aF,
          observerUpdateDeps: [gx],
          children: kx.map((xx => (0, ax.jsx)(oF, {
            name: xx.name,
            label: xx.label,
            onPick: Px
          }, xx.name)))
        }) : (0, ax.jsx)(ax.Fragment, {
          children: zx.map((xx => {
            let {
              category: px,
              items: gx
            } = xx;
            const Zx = bx.has(px) || gx.length <= 48,
              fx = Zx ? gx : gx.slice(0, 48);
            return (0, ax.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, ax.jsxs)("h4", {
                children: [Ux("other" === px ? "smpShop:otherItems" : `creativeInventory:${px}`), !Zx && (0, ax.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    Fx(new Set([...bx, px]))
                  },
                  children: Ux("smpShop:showAll", {
                    count: gx.length
                  })
                })]
              }), (0, ax.jsx)(nF.d, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: aF,
                observerUpdateDeps: [Zx],
                children: fx.map((xx => (0, ax.jsx)(oF, {
                  name: xx.name,
                  label: xx.label,
                  onPick: Px
                }, xx.name)))
              })]
            }, px)
          }))
        })
      }));

    function TF(xx, px) {
      const {
        searched: gx,
        shown: Px,
        searchFor: Ux,
        loading: bx
      } = function(xx, px) {
        var gx;
        const Px = hF(),
          [Ux, bx] = (0, Zx.useState)(void 0),
          Fx = (0, Zx.useRef)(void 0),
          fx = (0, Zx.useRef)(0),
          zx = (0, Zx.useRef)(void 0),
          kx = null !== (gx = null === xx || void 0 === xx ? void 0 : xx.meta.item) && void 0 !== gx ? gx : null,
          sx = !!xx && Px.isPending(xx.key);
        (0, Zx.useEffect)((() => {
          if (!xx || sx || !px || void 0 === Ux || Ux === kx) return;
          const gx = Ux === Fx.current && Px.gaveUpAt(xx.key) > fx.current && zx.current !== Ux;
          (Ux !== Fx.current || gx) && Px.act(xx.key, null !== Ux && void 0 !== Ux ? Ux : "*", gx) && (gx && (zx.current = Ux), Fx.current = Ux, fx.current = Date.now())
        }), [xx, sx, px, Ux, kx, Px]);
        const ax = (0, Zx.useCallback)((xx => {
            Fx.current = void 0, zx.current = void 0, bx(xx)
          }), []),
          wx = void 0 !== Ux && Ux !== kx && (sx || Fx.current !== Ux);
        return {
          searched: kx,
          shown: wx ? Ux : kx,
          searchFor: ax,
          loading: wx || sx || null !== kx && !px
        }
      }(xx, px), Fx = (0, Zx.useMemo)((() => function() {
        var xx;
        let px = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Px = `${(0,fF.j)()}\x1f${px.join("\x1e")}\x1f${gx.join("\x1e")}\x1f${JSON.stringify(Zx)}`;
        if ((null === (xx = IF) || void 0 === xx ? void 0 : xx.key) === Px) return IF.items;
        const Ux = new Set(gx),
          bx = new Set,
          Fx = [],
          fx = (xx, px) => {
            var gx;
            if (!xx || bx.has(xx) || Ux.has(xx)) return;
            bx.add(xx);
            const Px = null !== (gx = Zx[xx]) && void 0 !== gx ? gx : xx;
            Fx.push({
              name: xx,
              label: Px,
              lowerLabel: Px.toLowerCase(),
              lowerName: xx.toLowerCase(),
              category: px
            })
          };
        for (const kx of (0, UF.creativeItemIds)()) {
          var zx;
          (0, UF.itemIsDisabled)(kx, !0, !0, !1) || (0, UF.showOnlyInCreativeSearch)(kx) || fx((0, fF.g)(kx), null !== (zx = (0, UF.creativeCategoryOf)(kx)) && void 0 !== zx ? zx : "other")
        }
        for (const kx of px) fx(kx, "other");
        return IF = {
          key: Px,
          items: Fx
        }, Fx
      }(null === xx || void 0 === xx ? void 0 : xx.meta.extra, null === xx || void 0 === xx ? void 0 : xx.meta.excluded, null === xx || void 0 === xx ? void 0 : xx.meta.names)), [null === xx || void 0 === xx ? void 0 : xx.meta.extra, null === xx || void 0 === xx ? void 0 : xx.meta.excluded, null === xx || void 0 === xx ? void 0 : xx.meta.names]), [fx, zx] = (0, Zx.useState)(""), [kx, sx] = (0, Zx.useState)(0), [ax, wx] = (0, Zx.useState)("recent"), Nx = (0, Zx.useCallback)((xx => {
        zx(""), sx((xx => xx + 1)), Ux(xx)
      }), [Ux]), lx = "browse" === ax || "" !== fx.trim();
      return {
        searched: gx,
        shown: Px,
        searchFor: Ux,
        loading: bx,
        catalogue: Fx,
        names: null === xx || void 0 === xx ? void 0 : xx.meta.names,
        query: fx,
        setQuery: zx,
        searchBoxKey: kx,
        pickItem: Nx,
        setView: wx,
        browsing: lx
      }
    }

    function CF(xx) {
      let {
        browser: px,
        children: gx
      } = xx;
      const {
        t: Zx
      } = (0, fx.D)(), Px = hF();
      return (0, ax.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, ax.jsx)("div", {
          className: "SmpSearch",
          children: (0, ax.jsx)(Lx.d, {
            className: "SmpSearchInput",
            placeholderText: Zx("smpShop:searchPlaceholder"),
            defaultValue: px.query,
            onValueChange: xx => {
              px.setQuery(xx), px.searched && xx.trim() && px.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const xx = cF(px.catalogue, px.query)[0];
              xx ? px.pickItem(xx.name) : px.query.trim() && Px.notify(Zx("smpShop:noItemsFound", {
                query: px.query.trim()
              }))
            }
          }, px.searchBoxKey)
        }), gx]
      })
    }

    function HF(xx) {
      let {
        browser: px,
        recentLabel: gx,
        children: Zx
      } = xx;
      const {
        t: Px
      } = (0, fx.D)();
      return (0, ax.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, ax.jsx)(pF, {
          options: [{
            value: "recent",
            label: gx
          }, {
            value: "browse",
            label: Px("smpShop:browseItems")
          }],
          value: px.browsing ? "browse" : "recent",
          onChange: px.setView,
          ariaLabel: Px("smpShop:show")
        }), !px.browsing && Zx]
      })
    }

    function BF(xx) {
      let {
        item: px,
        names: gx,
        summary: Zx,
        onBack: Px,
        children: Ux
      } = xx;
      const {
        t: bx
      } = (0, fx.D)();
      return (0, ax.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, ax.jsx)(kx.e, {
          className: "SmpBackButton",
          onClick: Px,
          children: bx("general:back")
        }), (0, ax.jsx)(Eb, {
          item: px,
          size: "big"
        }), (0, ax.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, ax.jsx)("b", {
            children: vF(gx, px)
          }), Zx && (0, ax.jsx)("small", {
            children: Zx
          })]
        }), Ux]
      })
    }

    function eF(xx) {
      let {
        browser: px,
        className: gx,
        action: Zx,
        above: Px,
        list: Ux,
        summary: Fx,
        recentLabel: fx,
        listControls: zx,
        onBack: kx
      } = xx;
      return (0, ax.jsxs)("div", {
        className: bx()("SmpScreen", gx),
        children: [(0, ax.jsx)(CF, {
          browser: px,
          children: Zx
        }), px.shown && (0, ax.jsx)(BF, {
          item: px.shown,
          names: px.names,
          summary: !px.loading && Fx,
          onBack: () => {
            null === kx || void 0 === kx || kx(), px.searchFor(null)
          },
          children: zx
        }), Px, px.shown ? Ux : (0, ax.jsxs)(ax.Fragment, {
          children: [(0, ax.jsx)(HF, {
            browser: px,
            recentLabel: fx,
            children: zx
          }), px.browsing ? (0, ax.jsx)(LF, {
            items: px.catalogue,
            query: px.query,
            onPick: px.pickItem
          }) : Ux]
        })]
      })
    }

    function XF(xx, px) {
      const gx = xx.map((xx => {
        let {
          meta: px
        } = xx;
        return px.pricePerItem
      }));
      return "min" === px ? Math.min(...gx) : Math.max(...gx)
    }
    var yF = gx(8656);
    const DF = (0, Zx.memo)((function(xx) {
      var px;
      const {
        t: gx
      } = (0, fx.D)(), Zx = null === xx.seller, Px = xx.quantity * xx.pricePerItem;
      return (0, ax.jsxs)("div", {
        className: xx.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, ax.jsx)(Eb, {
          item: xx.item,
          amount: xx.quantity,
          size: xx.grid ? "big" : "normal",
          tier: xx.tier
        }), (0, ax.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, ax.jsx)("b", {
            children: (0, ax.jsx)(Wb.e, {
              text: null !== (px = xx.title) && void 0 !== px ? px : `${xx.quantity}x ${xx.item}`
            })
          }), (0, ax.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, ax.jsx)("span", {
              children: Zx ? gx("smpShop:you") : (0, ax.jsx)(Wb.e, {
                text: [{
                  entityName: xx.seller
                }]
              })
            }), (0, ax.jsx)("span", {
              children: gx("smpShop:timeLeft", {
                time: NF(xx.expiresAt)
              })
            })]
          })]
        }), (0, ax.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, ax.jsx)(jb, {
            amount: xx.pricePerItem
          }), (0, ax.jsx)("small", {
            children: gx("smpShop:each")
          })]
        }), (0, ax.jsx)(kx.g, {
          className: "SmpBuyButton",
          disabled: Zx || !xx.canAfford && !xx.busy,
          loading: xx.busy,
          onClick: () => {
            xx.onBuy(xx.itemKey)
          },
          children: Zx ? gx("smpShop:yours") : (0, ax.jsx)(jb, {
            amount: Px
          })
        })]
      })
    }));

    function JF(xx) {
      let {
        view: px,
        onChange: gx
      } = xx;
      const {
        t: Zx
      } = (0, fx.D)();
      return (0, ax.jsx)(DU.e, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: Zx("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, ax.jsx)(Fx.b, {
            name: "list"
          }),
          ariaLabel: Zx("smpShop:listView")
        }, {
          value: "grid",
          label: (0, ax.jsx)(Fx.b, {
            name: "grid-2"
          }),
          ariaLabel: Zx("smpShop:gridView")
        }],
        value: px,
        onChange: gx
      })
    }

    function QF(xx) {
      let {
        entries: px,
        view: gx
      } = xx;
      const {
        t: Zx
      } = (0, fx.D)(), Px = hF(), Ux = "grid" === gx;
      return (0, ax.jsxs)(ax.Fragment, {
        children: [!Ux && (0, ax.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, ax.jsx)("span", {}), (0, ax.jsx)("span", {
            children: Zx("smpShop:columnItem")
          }), (0, ax.jsx)("span", {
            children: Zx("smpShop:columnPriceEach")
          }), (0, ax.jsx)("span", {
            children: Zx("smpShop:columnTotal")
          })]
        }), (0, ax.jsx)(nF.d, {
          lazyLoadedClassName: Ux ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: aF,
          observerUpdateDeps: [px.length],
          children: px.map((xx => {
            var px, gx;
            let {
              key: Zx,
              item: bx,
              meta: Fx
            } = xx;
            const fx = Fx.quantity * Fx.pricePerItem;
            return (0, ax.jsx)(DF, {
              itemKey: Zx,
              item: Fx.item,
              title: bx.customTitle,
              quantity: Fx.quantity,
              pricePerItem: Fx.pricePerItem,
              seller: Fx.seller,
              expiresAt: Fx.expiresAt,
              tier: null !== (px = null === (gx = bx.enchant) || void 0 === gx ? void 0 : gx.tier) && void 0 !== px ? px : null,
              busy: Px.isPending(Zx) || null !== Fx.seller && !1 === bx.canBuy,
              canAfford: Px.canAfford(bx, fx),
              grid: Ux,
              onBuy: Px.act
            }, Zx)
          }))
        }, gx)]
      })
    }
    const KF = [1, 10, 100],
      WF = [1, 10, 100, 999];

    function tF(xx) {
      var px, gx, Px, Ux, zx, sx, wx, Nx, lx, Ix;
      const {
        t: cx
      } = (0, fx.D)(), vx = hF(), {
        creator: dx,
        mode: Yx
      } = xx, [qx, hx] = (0, Zx.useState)(null !== (px = null === dx || void 0 === dx ? void 0 : dx.meta.item) && void 0 !== px ? px : null), [nx, ox] = (0, Zx.useState)(1), [Tx, Cx] = (0, Zx.useState)(0), [Hx, Bx] = (0, Zx.useState)(""), [ex, Xx] = (0, Zx.useState)(0), yx = (0, Zx.useRef)(qx), Dx = (0, Zx.useRef)(!1), [Jx, Qx] = (0, Zx.useState)(!1), Kx = null !== (gx = null === dx || void 0 === dx ? void 0 : dx.meta.item) && void 0 !== gx ? gx : null, Wx = null !== (Px = null === dx || void 0 === dx ? void 0 : dx.meta.owned) && void 0 !== Px ? Px : 0;
      (0, Zx.useEffect)((() => {
        xx.searching || null === Kx || Kx === yx.current || (yx.current = Kx, Dx.current = !1, hx(Kx), Cx(0), ox("list" === Yx ? Math.max(1, Wx) : 1))
      }), [Kx, xx.searching]);
      const tx = !!dx && !!qx && dx.meta.item === qx,
        Ox = tx ? dx.meta.owned : null !== (Ux = null === (zx = xx.inventory) || void 0 === zx || null === (sx = zx.find((xx => xx.item === qx))) || void 0 === sx ? void 0 : sx.quantity) && void 0 !== Ux ? Ux : 0,
        Vx = "list" === Yx ? Math.max(1, Ox) : 45954,
        Mx = null !== (wx = xx.prices[0]) && void 0 !== wx ? wx : null,
        Gx = xx.prices.length ? Math.round(xx.prices.reduce(((xx, px) => xx + px), 0) / xx.prices.length) : null,
        Sx = null === (Nx = xx.inventory) || void 0 === Nx || null === (lx = Nx.find((xx => xx.item === qx))) || void 0 === lx ? void 0 : lx.sellPrice;
      (0, Zx.useEffect)((() => {
        var xx;
        tx && (ox((xx => "list" === Yx ? Math.min(Math.max(1, xx), Math.max(1, Ox)) : xx)), Dx.current || Cx(null !== (xx = null !== Mx && void 0 !== Mx ? Mx : Gx) && void 0 !== xx ? xx : Math.max(1, null !== Sx && void 0 !== Sx ? Sx : 1)))
      }), [tx, Ox, qx, Mx, Gx]);
      const ux = xx => {
          Dx.current = !0, Cx(xx)
        },
        ix = px => {
          var gx, Zx, Px;
          yx.current = px, Dx.current = !1, Qx(!1), Bx(""), Xx((xx => xx + 1)), hx(px), Cx(0), ox("list" === Yx && null !== (gx = null === (Zx = xx.inventory) || void 0 === Zx || null === (Px = Zx.find((xx => xx.item === px))) || void 0 === Px ? void 0 : Px.quantity) && void 0 !== gx ? gx : 1), (null === dx || void 0 === dx ? void 0 : dx.meta.item) !== px && xx.onPickItem(px)
        },
        rx = nx * Tx,
        mx = "list" === Yx && null !== dx && void 0 !== dx && dx.meta.fee ? function(xx, px) {
          const gx = Math.max(0, px - xx.taxFreeAllowance);
          return Math.ceil(Math.round(gx * xx.rate * 1e6) / 1e6)
        }(dx.meta.fee, rx) : 0,
        Ex = !!dx && vx.isPending(dx.key),
        jx = tx && !xx.searching && nx >= 1 && Tx >= 1 && ("order" === Yx || Ox >= nx) && !Ex,
        Rx = !!qx && !tx && !xx.searching && nx >= 1 && Tx >= 1,
        Ax = () => {
          jx ? vx.act(dx.key, `${nx}|${Tx}`) : Rx && (xx.onPickItem(qx), Qx(!0))
        };
      (0, Zx.useEffect)((() => {
        Jx && tx && !xx.searching && (Qx(!1), Ax())
      }), [Jx, tx, xx.searching]);
      const xp = !!qx && !tx && (xx.searching || Jx),
        pp = qx ? vF(xx.names, qx) : "",
        gp = (0, Zx.useMemo)((() => cF(xx.catalogue, Hx).slice(0, 8)), [xx.catalogue, Hx]),
        Zp = ("list" === Yx ? KF.filter((xx => xx < Ox)) : WF).map((xx => ({
          value: xx,
          label: String(xx)
        })));
      "list" === Yx && Ox > 0 && Zp.push({
        value: Ox,
        label: cx("smpShop:all", {
          count: Ox
        })
      });
      const Pp = [];
      return null !== Mx && (Mx > 1 && Pp.push({
        value: Mx - 1,
        label: cx("smpShop:undercut", {
          price: rb(Mx - 1)
        })
      }), Pp.push({
        value: Mx,
        label: cx("smpShop:lowest", {
          price: rb(Mx)
        })
      })), null !== Gx && Gx !== Mx && Pp.push({
        value: Gx,
        label: cx("smpShop:average", {
          price: rb(Gx)
        })
      }), (0, ax.jsxs)("div", {
        className: "SmpTradeForm",
        children: [(0, ax.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, ax.jsx)("b", {
            children: cx("list" === Yx ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, ax.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": cx("smpShop:close"),
            onClick: xx.onClose,
            children: (0, ax.jsx)(Fx.b, {
              name: "xmark"
            })
          })]
        }), "list" === Yx && (0, ax.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (Ix = xx.inventory) && void 0 !== Ix && Ix.length ? xx.inventory.map((xx => {
            let {
              item: px,
              quantity: gx
            } = xx;
            return (0, ax.jsx)("button", {
              type: "button",
              title: px,
              className: bx()("SmpPickerSlot", {
                SmpPickerSlotOn: px === qx
              }),
              onClick: () => {
                ix(px)
              },
              children: (0, ax.jsx)(Eb, {
                item: px,
                amount: gx
              })
            }, px)
          })) : (0, ax.jsx)("span", {
            className: "SmpMuted",
            children: cx("smpShop:nothingToList")
          })
        }), ("list" === Yx || !qx) && (0, ax.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, ax.jsx)(Lx.d, {
            className: "SmpSearchInput",
            placeholderText: cx("list" === Yx ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: Hx,
            onValueChange: Bx,
            blurOnEnter: !0,
            onEnter: () => {
              gp[0] && ix(gp[0].name)
            }
          }, ex), gp.length > 0 && (0, ax.jsx)("div", {
            className: "SmpPicker",
            children: gp.map((xx => {
              let {
                name: px
              } = xx;
              return (0, ax.jsx)("button", {
                type: "button",
                title: px,
                className: bx()("SmpPickerSlot", {
                  SmpPickerSlotOn: px === qx
                }),
                onClick: () => {
                  ix(px)
                },
                children: (0, ax.jsx)(Eb, {
                  item: px
                })
              }, px)
            }))
          })]
        }), qx && (0, ax.jsxs)(ax.Fragment, {
          children: [(0, ax.jsxs)("div", {
            className: "SmpPickedName",
            children: [pp, xp && (0, ax.jsx)(gF, {})]
          }), (0, ax.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, ax.jsxs)("div", {
              className: "SmpField",
              children: [(0, ax.jsxs)("span", {
                children: [cx("smpShop:quantity"), "list" === Yx && tx && (0, ax.jsx)("small", {
                  children: cx("smpShop:youHave", {
                    count: Ox
                  })
                })]
              }), (0, ax.jsx)(ZF, {
                value: nx,
                onChange: ox,
                max: Vx,
                label: cx("smpShop:quantity")
              }), (0, ax.jsx)(pF, {
                options: Zp,
                value: nx,
                onChange: ox,
                ariaLabel: cx("smpShop:quantity")
              })]
            }), (0, ax.jsxs)("div", {
              className: "SmpField",
              children: [(0, ax.jsx)("span", {
                children: cx("smpShop:pricePerItem")
              }), (0, ax.jsx)(ZF, {
                value: Math.max(1, Tx),
                onChange: ux,
                max: 9999999,
                step: PF,
                label: cx("smpShop:pricePerItem")
              }), (0, ax.jsx)(pF, {
                options: Pp,
                value: Tx,
                onChange: ux,
                ariaLabel: cx("smpShop:pricePerItem")
              })]
            })]
          }), "list" === Yx && (0, ax.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, ax.jsxs)("span", {
              children: [cx("smpShop:youGet"), " ", (0, ax.jsx)(jb, {
                amount: Math.max(0, rx - mx),
                exact: !0
              })]
            }), (0, ax.jsx)("small", {
              children: mx > 0 ? cx("smpShop:listingFee", {
                fee: mx.toLocaleString("en-US")
              }) : cx("smpShop:listingRules")
            })]
          }), (0, ax.jsx)(kx.v, {
            className: "SmpSubmit",
            disabled: !jx && !Rx && !Ex,
            loading: Ex || xp || tx && xx.searching,
            onClick: Ax,
            children: "list" === Yx ? cx("smpShop:listButton", {
              count: nx,
              item: pp
            }) : (0, ax.jsxs)(ax.Fragment, {
              children: [cx("smpShop:orderButton", {
                count: nx,
                item: pp
              }), " ", Tx >= 1 && (0, ax.jsx)(jb, {
                amount: rx
              })]
            })
          })]
        })]
      })
    }

    function OF() {
      var xx;
      const {
        t: px
      } = (0, fx.D)(), gx = hF(), Px = null === (xx = gx.shopInfo[gx.categoryKey]) || void 0 === xx ? void 0 : xx.items, Ux = sF(Px, "search"), bx = sF(Px, "creator"), Fx = kF(Px, "enchantedCreator"), zx = kF(Px, "listing"), sx = sF(Px, "empty"), wx = TF(Ux, zx.length > 0 || null !== sx), {
        searched: Nx,
        shown: lx,
        loading: Ix
      } = wx, [cx, vx] = (0, Zx.useState)(!1), [dx, Yx] = function() {
        const [xx, px] = (0, yF.b)("smpMarketView", "list");
        return ["grid" === xx ? "grid" : "list", px]
      }(), qx = "grid" === dx, hx = (0, Zx.useMemo)((() => zx.filter((xx => {
        let {
          meta: px
        } = xx;
        return null !== px.seller && px.item === Nx
      })).map((xx => {
        let {
          meta: px
        } = xx;
        return px.pricePerItem
      })).sort(((xx, px) => xx - px))), [zx, Nx]), nx = (0, Zx.useMemo)((() => {
        const xx = new Set(wx.catalogue.map((xx => {
          let {
            name: px
          } = xx;
          return px
        })));
        return function(xx) {
          for (const px in xx)
            if ("sell" === xx[px].smp) return kF(xx[px].items, "sell").filter((xx => {
              let {
                item: px
              } = xx;
              return !px.enchant
            })).map((xx => {
              let {
                meta: px
              } = xx;
              return {
                item: px.item,
                quantity: px.quantity,
                sellPrice: px.pricePerItem
              }
            }));
          return []
        }(gx.shopInfo).filter((px => {
          let {
            item: gx
          } = px;
          return xx.has(gx)
        }))
      }), [gx.shopInfo, wx.catalogue]);
      return (0, ax.jsx)(eF, {
        browser: wx,
        className: "SmpMarketTab",
        recentLabel: px("smpShop:recentlyListed"),
        action: (0, ax.jsx)(kx.v, {
          className: "SmpSellButton",
          onClick: () => {
            vx((xx => !xx))
          },
          children: px("smpShop:sell")
        }),
        above: cx && (0, ax.jsxs)(ax.Fragment, {
          children: [(0, ax.jsx)(tF, {
            mode: "list",
            creator: bx,
            inventory: nx,
            catalogue: wx.catalogue,
            names: wx.names,
            searching: Ix,
            prices: hx,
            onPickItem: wx.searchFor,
            onClose: () => {
              vx(!1)
            }
          }), Fx.length > 0 && (0, ax.jsx)(VF, {
            entries: Fx
          })]
        }),
        listControls: (0, ax.jsx)(JF, {
          view: dx,
          onChange: Yx
        }),
        summary: lx && (zx.length > 0 ? px(1 === zx.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: zx.length,
          price: rb(XF(zx, "min"))
        }) : px("smpShop:noOneSelling", {
          item: vF(wx.names, lx)
        })),
        list: Ix ? (0, ax.jsx)(Rb, {
          grid: qx
        }) : zx.length > 0 ? (0, ax.jsx)(QF, {
          entries: zx,
          view: dx
        }) : sx ? (0, ax.jsx)(xF, {
          entry: sx
        }) : (0, ax.jsx)(Rb, {
          count: 3,
          grid: qx
        })
      })
    }

    function VF(xx) {
      let {
        entries: px
      } = xx;
      const {
        t: gx
      } = (0, fx.D)(), Px = hF(), [Ux, bx] = (0, Zx.useState)({});
      return (0, ax.jsx)("div", {
        className: "SmpList",
        children: px.map((xx => {
          var px, Zx, Fx;
          let {
            key: fx,
            item: zx,
            meta: sx
          } = xx;
          const wx = null !== (px = Ux[fx]) && void 0 !== px ? px : 1;
          return (0, ax.jsxs)("div", {
            className: "SmpRow",
            children: [(0, ax.jsx)(Eb, {
              item: sx.item,
              amount: sx.quantity,
              tier: null !== (Zx = null === (Fx = zx.enchant) || void 0 === Fx ? void 0 : Fx.tier) && void 0 !== Zx ? Zx : null
            }), (0, ax.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, ax.jsx)("b", {
                children: (0, ax.jsx)(Wb.e, {
                  text: zx.customTitle
                })
              }), (0, ax.jsx)("small", {
                children: gx("smpShop:enchantedListing")
              })]
            }), (0, ax.jsx)(ZF, {
              value: wx,
              onChange: xx => {
                bx({
                  ...Ux,
                  [fx]: xx
                })
              },
              max: 9999999,
              step: PF,
              label: gx("smpShop:pricePerItem")
            }), (0, ax.jsxs)(kx.v, {
              loading: Px.isPending(fx),
              onClick: () => {
                Px.act(fx, String(wx))
              },
              children: [gx("smpShop:list"), " ", (0, ax.jsx)(jb, {
                amount: wx
              })]
            })]
          }, fx)
        }))
      })
    }
    const MF = (0, Zx.memo)((function(xx) {
      let {
        itemKey: px,
        item: gx,
        quantity: Zx,
        pricePerItem: Px,
        tier: Ux,
        selected: Fx,
        onSelect: fx
      } = xx;
      return (0, ax.jsxs)("button", {
        type: "button",
        className: bx()("SmpInventorySlot", {
          SmpInventorySlotOn: Fx
        }),
        title: gx,
        onClick: () => {
          fx(px)
        },
        children: [(0, ax.jsx)(Eb, {
          item: gx,
          amount: Zx,
          tier: Ux
        }), (0, ax.jsx)(jb, {
          amount: Px
        })]
      })
    }));

    function GF() {
      var xx;
      const {
        t: px
      } = (0, fx.D)(), gx = hF(), Px = null === (xx = gx.shopInfo[gx.categoryKey]) || void 0 === xx ? void 0 : xx.items, Ux = kF(Px, "sell"), Fx = sF(Px, "empty"), [zx, kx] = (0, Zx.useState)(null), [sx, wx] = (0, Zx.useState)({}), Nx = Ux.find((xx => {
        let {
          key: px
        } = xx;
        return px === zx
      }));
      return 0 === Ux.length ? (0, ax.jsx)("div", {
        className: "SmpScreen",
        children: (0, ax.jsx)(Ab, {
          title: Fx ? (0, ax.jsx)(Wb.e, {
            text: Fx.item.customTitle
          }) : px("smpShop:nothingToSell"),
          children: Fx && (0, ax.jsx)(Wb.e, {
            text: Fx.item.description
          })
        })
      }) : (0, ax.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, ax.jsx)("div", {
          className: "SmpInventoryGrid",
          children: Ux.map((xx => {
            var px, gx;
            let {
              key: Zx,
              item: Px,
              meta: Ux
            } = xx;
            return (0, ax.jsx)(MF, {
              itemKey: Zx,
              item: Ux.item,
              quantity: Ux.quantity,
              pricePerItem: Ux.pricePerItem,
              tier: null !== (px = null === (gx = Px.enchant) || void 0 === gx ? void 0 : gx.tier) && void 0 !== px ? px : null,
              selected: Zx === zx,
              onSelect: kx
            }, Zx)
          }))
        }), (0, ax.jsx)("div", {
          className: bx()("SmpSellBar", {
            SmpSellBarIdle: !Nx
          }),
          children: Nx ? (0, ax.jsx)(SF, {
            entry: Nx,
            choice: dF(Nx.item, sx[Nx.key]),
            onChoose: xx => {
              wx({
                ...sx,
                [Nx.key]: xx
              })
            }
          }) : (0, ax.jsx)("span", {
            className: "SmpMuted",
            children: px("smpShop:tapToSell")
          })
        })]
      })
    }

    function SF(xx) {
      var px, gx, Zx, Px;
      let {
        entry: Ux,
        choice: bx,
        onChoose: Fx
      } = xx;
      const {
        t: zx
      } = (0, fx.D)(), sx = hF(), {
        key: wx,
        item: Nx,
        meta: lx
      } = Ux, Ix = lF("dropdown" === (null === (px = Nx.userInput) || void 0 === px ? void 0 : px.type) ? Nx.userInput.dropdownOptions : []), cx = null === bx ? 0 : -(0, eb.e)(Nx, bx);
      return (0, ax.jsxs)(ax.Fragment, {
        children: [(0, ax.jsx)(Eb, {
          item: lx.item,
          amount: lx.quantity,
          tier: null !== (gx = null === (Zx = Nx.enchant) || void 0 === Zx ? void 0 : Zx.tier) && void 0 !== gx ? gx : null
        }), (0, ax.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, ax.jsx)("b", {
            children: (0, ax.jsx)(Wb.e, {
              text: null !== (Px = Nx.customTitle) && void 0 !== Px ? Px : lx.item
            })
          }), (0, ax.jsx)("small", {
            children: zx("smpShop:sellEach", {
              count: lx.quantity
            })
          })]
        }), (0, ax.jsx)(pF, {
          options: Ix.map((xx => {
            let {
              label: px,
              quantity: gx,
              isAll: Zx
            } = xx;
            return {
              value: px,
              label: Zx ? zx("smpShop:all", {
                count: gx
              }) : String(gx)
            }
          })),
          value: bx,
          onChange: Fx,
          ariaLabel: zx("smpShop:quantity")
        }), (0, ax.jsxs)(kx.v, {
          loading: sx.isPending(wx),
          disabled: null === bx,
          onClick: () => {
            sx.act(wx, bx)
          },
          children: [zx("smpShop:sellButton"), " ", (0, ax.jsx)(jb, {
            amount: cx
          })]
        })]
      })
    }
    var uF = gx(3627),
      iF = gx(2570),
      rF = gx(2500),
      mF = gx(3622);

    function EF(xx) {
      let {
        count: px
      } = xx;
      const {
        t: gx
      } = (0, fx.D)(), Zx = (0, vx.c)().userContext.getPlayerRanks().includes(ix.d.rank), Px = (0, rF.g)(), Ux = Zx ? uF.j : uF.h;
      return (0, ax.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [gx(px > Ux ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: px,
          limit: Ux
        }), !Zx && Px && (0, ax.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, mF.v)("smpListings", "hyperLimit")
          },
          children: [(0, ax.jsx)(iF.c, {}), " ", gx("smpShop:hyperRankUpTo", {
            count: uF.j
          })]
        })]
      })
    }

    function jF() {
      var xx;
      const {
        t: px
      } = (0, fx.D)(), gx = hF(), Zx = null === (xx = gx.shopInfo[gx.categoryKey]) || void 0 === xx ? void 0 : xx.items, Px = kF(Zx, "collect"), Ux = kF(Zx, "myListing"), bx = (xx, px) => gx.isPending(xx) || !1 === px.canBuy;
      return (0, ax.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, ax.jsx)("h3", {
          className: "SmpSectionTitle",
          children: px("smpShop:readyToCollect")
        }), Px.length > 0 ? (0, ax.jsx)("div", {
          className: "SmpList",
          children: Px.map((xx => {
            var Zx, Px;
            let {
              key: Ux,
              item: Fx,
              meta: fx
            } = xx;
            return (0, ax.jsxs)("div", {
              className: "SmpRow",
              children: [(0, ax.jsx)(Eb, {
                item: "sold" === fx.type ? "Gold Coin" : fx.item,
                amount: "sold" === fx.type ? 0 : fx.quantity,
                tier: null !== (Zx = null === (Px = Fx.enchant) || void 0 === Px ? void 0 : Px.tier) && void 0 !== Zx ? Zx : null
              }), (0, ax.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, ax.jsx)("b", {
                  children: (0, ax.jsx)(Wb.e, {
                    text: Fx.customTitle
                  })
                }), (0, ax.jsx)("small", {
                  children: (0, ax.jsx)(Wb.e, {
                    text: Fx.description
                  })
                })]
              }), (0, ax.jsx)(kx.p, {
                loading: bx(Ux, Fx),
                onClick: () => {
                  gx.act(Ux)
                },
                children: px("smpShop:collect")
              })]
            }, Ux)
          }))
        }) : (0, ax.jsx)(Ab, {
          title: px("smpShop:nothingToCollect"),
          children: px("smpShop:nothingToCollectHint")
        }), (0, ax.jsx)(EF, {
          count: Ux.length
        }), Ux.length > 0 ? (0, ax.jsx)("div", {
          className: "SmpList",
          children: Ux.map((xx => {
            var Zx, Px;
            let {
              key: Ux,
              item: Fx,
              meta: fx
            } = xx;
            return (0, ax.jsxs)("div", {
              className: "SmpRow",
              children: [(0, ax.jsx)(Eb, {
                item: fx.item,
                amount: fx.quantity,
                tier: null !== (Zx = null === (Px = Fx.enchant) || void 0 === Px ? void 0 : Px.tier) && void 0 !== Zx ? Zx : null
              }), (0, ax.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, ax.jsx)("b", {
                  children: (0, ax.jsx)(Wb.e, {
                    text: Fx.customTitle
                  })
                }), (0, ax.jsx)("small", {
                  children: px("smpShop:timeLeft", {
                    time: NF(fx.expiresAt)
                  })
                })]
              }), (0, ax.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, ax.jsx)(jb, {
                  amount: fx.pricePerItem
                }), (0, ax.jsx)("small", {
                  children: px("smpShop:each")
                })]
              }), (0, ax.jsx)(kx.L, {
                loading: bx(Ux, Fx),
                onClick: () => {
                  gx.act(Ux)
                },
                children: px("smpShop:cancel")
              })]
            }, Ux)
          }))
        }) : (0, ax.jsx)(Ab, {
          title: px("smpShop:noActiveListings"),
          children: px("smpShop:noActiveListingsHint")
        })]
      })
    }

    function RF(xx) {
      let {
        done: px,
        of: gx
      } = xx;
      return (0, ax.jsx)("span", {
        className: "SmpProgress",
        children: (0, ax.jsx)("i", {
          style: {
            width: `${Math.min(100,px/Math.max(1,gx)*100)}%`
          }
        })
      })
    }

    function AF(xx) {
      var px, gx, Zx;
      let {
        entry: Px,
        choice: Ux,
        onChoose: bx
      } = xx;
      const {
        t: Fx
      } = (0, fx.D)(), zx = hF(), {
        key: sx,
        item: wx,
        meta: Nx
      } = Px, lx = "dropdown" === (null === (px = wx.userInput) || void 0 === px ? void 0 : px.type) ? wx.userInput.dropdownOptions : [], Ix = !0 === Nx.processing, cx = null !== Nx.creator && (Nx.owned > 0 || Ix), vx = cx && Nx.owned > 0 ? lF(lx) : [], dx = null === Ux ? 0 : null !== (gx = null === (Zx = vx.find((xx => xx.label === Ux))) || void 0 === Zx ? void 0 : Zx.quantity) && void 0 !== gx ? gx : 0;
      return (0, ax.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, ax.jsx)(Eb, {
          item: Nx.item
        }), (0, ax.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, ax.jsx)("b", {
            children: (0, ax.jsx)(Wb.e, {
              text: wx.customTitle
            })
          }), (0, ax.jsxs)("small", {
            children: [(0, ax.jsx)(jb, {
              amount: Nx.pricePerItem
            }), " ", Fx("smpShop:each"), " \xb7", " ", null === Nx.creator ? Fx("smpShop:you") : (0, ax.jsx)(Wb.e, {
              text: [{
                entityName: Nx.creator
              }]
            })]
          }), (0, ax.jsx)(RF, {
            done: Nx.delivered,
            of: Nx.wanted
          })]
        }), cx ? (0, ax.jsxs)(ax.Fragment, {
          children: [(0, ax.jsx)(pF, {
            options: vx.map((xx => {
              let {
                label: px,
                quantity: gx,
                isAll: Zx
              } = xx;
              return {
                value: px,
                label: Zx ? Fx("smpShop:max", {
                  count: gx
                }) : String(gx)
              }
            })),
            value: Ux,
            onChange: bx,
            ariaLabel: Fx("smpShop:quantity")
          }), (0, ax.jsxs)(kx.v, {
            loading: zx.isPending(sx) || Ix,
            disabled: null === Ux,
            onClick: () => {
              zx.act(sx, Ux)
            },
            children: [Fx("smpShop:deliver"), " ", (0, ax.jsx)(jb, {
              amount: dx * Nx.pricePerItem
            })]
          })]
        }) : (0, ax.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === Nx.creator ? Fx("smpShop:yourOrder") : Fx("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function xf() {
      var xx;
      const {
        t: px
      } = (0, fx.D)(), gx = hF(), Px = null === (xx = gx.shopInfo[gx.categoryKey]) || void 0 === xx ? void 0 : xx.items, Ux = sF(Px, "search"), bx = sF(Px, "creator"), Fx = kF(Px, "order"), zx = sF(Px, "empty"), sx = TF(Ux, Fx.length > 0 || null !== zx), [wx, Nx] = (0, Zx.useState)(!1), [lx, Ix] = (0, Zx.useState)({});
      return (0, ax.jsx)(eF, {
        browser: sx,
        recentLabel: px("smpShop:recentOrders"),
        action: (0, ax.jsx)(kx.v, {
          onClick: () => {
            Nx((xx => !xx))
          },
          children: px("smpShop:createOrder")
        }),
        above: wx && (0, ax.jsx)(tF, {
          mode: "order",
          creator: bx,
          catalogue: sx.catalogue,
          names: sx.names,
          searching: sx.loading,
          prices: [],
          onPickItem: sx.searchFor,
          onClose: () => {
            Nx(!1)
          }
        }),
        onBack: () => {
          Nx(!1)
        },
        summary: Fx.length > 0 && px(1 === Fx.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: Fx.length,
          price: rb(XF(Fx, "max"))
        }),
        list: sx.loading ? (0, ax.jsx)(Rb, {}) : Fx.length > 0 ? (0, ax.jsx)(nF.d, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: aF,
          observerUpdateDeps: [Fx.length],
          children: Fx.map((xx => (0, ax.jsx)(AF, {
            entry: xx,
            choice: dF(xx.item, lx[xx.key]),
            onChoose: px => {
              Ix({
                ...lx,
                [xx.key]: px
              })
            }
          }, xx.key)))
        }) : zx ? (0, ax.jsx)(xF, {
          entry: zx
        }) : (0, ax.jsx)(Rb, {
          count: 3
        })
      })
    }

    function pf() {
      var xx;
      const {
        t: px
      } = (0, fx.D)(), gx = hF(), Zx = kF(null === (xx = gx.shopInfo[gx.categoryKey]) || void 0 === xx ? void 0 : xx.items, "myOrder");
      return 0 === Zx.length ? (0, ax.jsx)("div", {
        className: "SmpScreen",
        children: (0, ax.jsx)(Ab, {
          title: px("smpShop:noOrders"),
          children: px("smpShop:noOrdersHint")
        })
      }) : (0, ax.jsx)("div", {
        className: "SmpScreen",
        children: (0, ax.jsx)("div", {
          className: "SmpList",
          children: Zx.map((xx => {
            let {
              key: Zx,
              item: Px,
              meta: Ux
            } = xx;
            const bx = gx.isPending(Zx) || !1 === Px.canBuy;
            return (0, ax.jsxs)("div", {
              className: "SmpRow",
              children: [(0, ax.jsx)(Eb, {
                item: Ux.item,
                amount: Ux.collectable
              }), (0, ax.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, ax.jsx)("b", {
                  children: (0, ax.jsx)(Wb.e, {
                    text: Px.customTitle
                  })
                }), (0, ax.jsxs)("small", {
                  children: [(0, ax.jsx)(jb, {
                    amount: Ux.pricePerItem
                  }), " ", px("smpShop:each"), Ux.collectable > 0 && ` \xb7 ${px("smpShop:readyCount",{count:Ux.collectable})}`]
                }), (0, ax.jsx)(RF, {
                  done: Ux.delivered,
                  of: Ux.wanted
                })]
              }), Ux.collectable > 0 ? (0, ax.jsx)(kx.p, {
                loading: bx,
                onClick: () => {
                  gx.act(Zx)
                },
                children: px("smpShop:collectCount", {
                  count: Ux.collectable
                })
              }) : (0, ax.jsx)(kx.L, {
                loading: bx,
                onClick: () => {
                  gx.act(Zx)
                },
                children: px("smpShop:cancel")
              })]
            }, Zx)
          }))
        })
      })
    }
    const gf = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      Zf = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function Pf(xx, px) {
      let gx = !1;
      const Zx = {};
      for (const Px in xx) px(Px, xx[Px]) ? Zx[Px] = xx[Px] : gx = !0;
      return gx ? Zx : xx
    }

    function Uf(xx) {
      var px, gx, Px, Ux;
      const {
        show: zx,
        shopInfo: kx,
        selectedCategoryKey: sx
      } = xx, {
        t: wx
      } = (0, fx.D)(), Nx = null !== sx && void 0 !== sx ? sx : "", lx = zF(kx, Nx), Ix = null === (px = kx[Nx]) || void 0 === px ? void 0 : px.items, cx = null !== lx, [vx, dx] = (0, Zx.useState)({}), [Yx, qx] = (0, Zx.useState)([]), [hx, nx] = (0, Zx.useState)(!1), [ox, Lx] = (0, Zx.useState)(null), [, Tx] = (0, Zx.useState)(0), Cx = (0, Zx.useRef)(0), Hx = (0, Zx.useRef)({}), Bx = (0, Zx.useRef)({
        items: Ix,
        pending: vx,
        shopInfo: kx,
        active: cx,
        show: zx,
        canAfford: xx.canAfford,
        buy: xx.buy
      });
      Bx.current = {
        items: Ix,
        pending: vx,
        shopInfo: kx,
        active: cx,
        show: zx,
        canAfford: xx.canAfford,
        buy: xx.buy
      };
      const ex = (0, Zx.useCallback)((xx => {
        Cx.current++;
        const px = Cx.current;
        qx((gx => [{
          id: px,
          text: xx
        }, ...gx].slice(0, 8))), Lx(px)
      }), []);
      (0, Zx.useEffect)((() => {
        if (null === ox) return;
        const xx = setTimeout((() => {
          Lx(null)
        }), ub.b);
        return () => {
          clearTimeout(xx)
        }
      }), [ox]), (0, Zx.useEffect)((() => {
        const px = xx.message;
        if (!px) return;
        const {
          shopInfo: gx,
          active: Zx,
          items: Px
        } = Bx.current, Ux = null !== px.categoryKey ? null !== zF(gx, px.categoryKey) : Zx;
        (Ux || Zx) && ex(px.text), Ux && dx((xx => Pf(xx, (xx => {
          var px, gx;
          return !gf.has(null === Px || void 0 === Px || null === (px = Px[xx]) || void 0 === px || null === (gx = px.smp) || void 0 === gx ? void 0 : gx.kind)
        }))))
      }), [xx.message, ex]), (0, Zx.useEffect)((() => {
        dx((xx => Pf(xx, ((xx, px) => YF(null === Ix || void 0 === Ix ? void 0 : Ix[xx]) === px.snapshot))))
      }), [kx, Ix]);
      const Xx = Object.keys(vx).length > 0;
      (0, Zx.useEffect)((() => {
        if (!Xx) return;
        const xx = setInterval((() => {
          const {
            pending: xx,
            items: px,
            show: gx
          } = Bx.current;
          if (!gx) return;
          Tx((xx => xx + 1));
          const Zx = Date.now(),
            Px = Object.keys(xx).filter((gx => Zx - xx[gx].at >= 12e3 && YF(null === px || void 0 === px ? void 0 : px[gx]) === xx[gx].snapshot));
          if (0 === Px.length) return;
          const Ux = Px.some((gx => {
            var Zx, Px;
            return "search" !== (null === px || void 0 === px || null === (Zx = px[gx]) || void 0 === Zx || null === (Px = Zx.smp) || void 0 === Px ? void 0 : Px.kind) || xx[gx].resend
          }));
          for (const bx of Px) Hx.current[bx] = Zx;
          dx((xx => Pf(xx, (xx => !Px.includes(xx))))), Ux && ex(wx("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(xx)
        }
      }), [Xx]), (0, Zx.useEffect)((() => {
        dx({})
      }), [Nx]), (0, Zx.useEffect)((() => {
        zx || nx(!1)
      }), [zx]);
      const yx = (0, Zx.useCallback)((function(xx, px) {
          let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: Zx,
            pending: Px,
            canAfford: Ux,
            buy: bx
          } = Bx.current, Fx = null === Zx || void 0 === Zx ? void 0 : Zx[xx];
          if (!Fx || xx in Px || !1 === Fx.canBuy) return !1;
          if (!Ux(Fx, (0, eb.e)(Fx, px))) return !1;
          bx(xx, Fx, px);
          const fx = {
            snapshot: YF(Fx),
            at: Date.now(),
            resend: gx
          };
          return Bx.current.pending = {
            ...Bx.current.pending,
            [xx]: fx
          }, dx((px => ({
            ...px,
            [xx]: fx
          }))), !0
        }), []),
        Dx = (0, Zx.useMemo)((() => ({
          shopInfo: kx,
          categoryKey: Nx,
          canAfford: xx.canAfford,
          isPending: xx => xx in vx,
          gaveUpAt: xx => {
            var px;
            return null !== (px = Hx.current[xx]) && void 0 !== px ? px : 0
          },
          act: yx,
          notify: ex
        })), [kx, Nx, xx.canAfford, vx, yx, ex]),
        Jx = Math.min(...Object.values(vx).map((xx => xx.at))),
        Qx = Xx && Date.now() - Jx > 1500,
        Kx = Yx.length > 1,
        Wx = null !== (gx = null === (Px = kx[Nx]) || void 0 === Px ? void 0 : Px.customTitle) && void 0 !== gx ? gx : Nx,
        tx = null === (Ux = kx[Nx]) || void 0 === Ux ? void 0 : Ux.description;
      let Ox = null;
      return "market" === lx ? Ox = (0, ax.jsx)(OF, {}) : "sell" === lx ? Ox = (0, ax.jsx)(GF, {}) : "collect" === lx ? Ox = (0, ax.jsx)(jF, {}) : "orders" === lx ? Ox = (0, ax.jsx)(xf, {}) : "myOrders" === lx && (Ox = (0, ax.jsx)(pf, {})), (0, ax.jsx)(qF.Provider, {
        value: Dx,
        children: (0, ax.jsx)("div", {
          className: "SmpShopHost",
          hidden: !cx,
          children: (0, ax.jsxs)("div", {
            className: "SmpShop",
            children: [(0, ax.jsx)("header", {
              className: "SmpHeader",
              children: (0, ax.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, ax.jsxs)("h2", {
                  children: [lx && (0, ax.jsx)(Fx.b, {
                    name: Zf[lx]
                  }), wx(Wx)]
                }), tx && (0, ax.jsx)("p", {
                  children: (0, ax.jsx)(Wb.e, {
                    text: tx
                  })
                })]
              })
            }), (0, ax.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: zx && Ox
            }), (0, ax.jsxs)("button", {
              type: "button",
              className: bx()("SmpStatus", {
                SmpStatusWaiting: Xx,
                SmpStatusFresh: !Xx && null !== ox,
                SmpStatusHasHistory: Kx
              }),
              "aria-live": "polite",
              "aria-expanded": Kx ? hx : void 0,
              onClick: () => {
                Kx && nx((xx => !xx))
              },
              children: [Xx ? (0, ax.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, ax.jsx)(gF, {}), wx(Qx ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : Yx[0] ? (0, ax.jsx)("span", {
                className: "SmpStatusText",
                children: (0, ax.jsx)(Wb.e, {
                  text: Yx[0].text
                })
              }, Yx[0].id) : (0, ax.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: wx("smpShop:ready")
              }), Kx && (0, ax.jsx)("small", {
                children: wx("smpShop:recentMessages", {
                  count: Yx.length
                })
              })]
            }), hx && Kx && (0, ax.jsx)("div", {
              className: "SmpStatusHistory",
              children: Yx.map((xx => (0, ax.jsx)("div", {
                children: (0, ax.jsx)(Wb.e, {
                  text: xx.text
                })
              }, xx.id)))
            })]
          })
        })
      })
    }
    var bf = gx(2431),
      Ff = gx(36956);
    const ff = "\x1floadout";

    function zf(xx) {
      const px = [];
      for (const gx in xx) {
        const Zx = xx[gx].loadout;
        Zx && px.push({
          categoryKey: gx,
          config: Zx
        })
      }
      return px.sort(((xx, px) => kf(xx.config) - kf(px.config)))
    }

    function kf(xx) {
      return "gun" === xx.slot ? 0 : xx.tier
    }

    function sf(xx) {
      const px = [];
      for (const gx of (0, ub.k)(xx)) xx[gx].loadout ? px.includes(ff) || px.push(ff) : px.push(gx);
      return px
    }

    function af(xx, px) {
      const gx = [];
      for (const Zx in xx) {
        const Px = xx[Zx].loadout;
        (null === Px || void 0 === Px ? void 0 : Px.kind) === px && gx.push({
          key: Zx,
          item: xx[Zx],
          meta: Px
        })
      }
      return gx.sort(((xx, px) => {
        const gx = Nf(xx.meta) - Nf(px.meta);
        return 0 !== gx ? gx : xx.meta.free !== px.meta.free ? xx.meta.free ? -1 : 1 : xx.key.localeCompare(px.key)
      }))
    }
    const wf = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function Nf(xx) {
      return "gun" === xx.kind ? wf.indexOf(xx.gunClass) : 0
    }
    const lf = ["damage", "fireRate", "accuracy"];

    function If(xx, px) {
      var gx, Zx, Px;
      const Ux = Ff.b[xx];
      if (!Ux) return null;
      const bx = {
        ...Ux,
        ...px
      };
      return {
        damage: bx.damage * (null !== (gx = bx.shotPelletCount) && void 0 !== gx ? gx : 1),
        fireRate: vf(bx.fireRate, null !== (Zx = bx.burstCount) && void 0 !== Zx ? Zx : 1, null !== (Px = bx.burstDelay) && void 0 !== Px ? Px : 0),
        accuracy: -(bx.altInaccuracyStanding + bx.altInaccuracyFromShot),
        clipSize: bx.clipSize
      }
    }

    function vf(xx, px, gx) {
      return 6e4 * px / (6e4 / xx + (px - 1) * gx)
    }

    function df(xx, px, gx, Zx) {
      if ("accuracy" !== xx) return gx <= 0 ? 1 : px / gx;
      const Px = Math.sqrt(-Zx) - Math.sqrt(-gx);
      return Px <= 0 ? 1 : 1 - (Math.sqrt(-px) - Math.sqrt(-gx)) / Px * .94
    }

    function Yf(xx) {
      let {
        iconName: px
      } = xx;
      return hx.gameBridge.lookup("isItemName", px) ? (0, ax.jsx)(Db.d, {
        itemName: px,
        amount: 1
      }) : (0, ax.jsx)(Fx.b, {
        name: px,
        className: "2x"
      })
    }

    function qf(xx) {
      let {
        currency: px,
        className: gx,
        iconRef: Zx
      } = xx;
      return (0, ax.jsx)("span", {
        ref: Zx,
        className: gx,
        style: {
          color: px.iconColour
        },
        children: (0, ax.jsx)(Yf, {
          iconName: px.icon
        })
      })
    }
    const hf = {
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

    function nf(xx) {
      let {
        entry: px,
        stats: gx,
        bars: Zx,
        compared: Px,
        buy: Ux,
        canAfford: zx,
        currency: kx
      } = xx;
      const {
        t: sx
      } = (0, fx.D)(), {
        meta: wx
      } = px;
      return (0, ax.jsxs)("div", {
        className: bx()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: wx.equipped,
          LoadoutCardLocked: !wx.unlocked
        }),
        children: [!wx.unlocked && (0, ax.jsx)(Fx.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, ax.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, ax.jsx)(Db.d, {
            itemName: wx.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, ax.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, ax.jsx)("b", {
            children: px.key
          }), (0, ax.jsxs)("small", {
            children: [sx(hf[wx.gunClass]), gx && (0, ax.jsxs)(ax.Fragment, {
              children: [" \xb7 ", sx("loadoutShop:rounds", {
                count: gx.clipSize
              })]
            })]
          })]
        }), gx && Zx && (0, ax.jsx)("div", {
          className: "LoadoutStats",
          children: lf.map((xx => {
            const px = Px ? function(xx, px) {
              const gx = Math.max(Math.abs(xx), Math.abs(px), 1);
              return Math.abs(xx - px) / gx < .05 ? null : xx > px ? "better" : "worse"
            }(gx[xx], Px[xx]) : null;
            return (0, ax.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, ax.jsx)("span", {
                children: sx(`loadoutShop:${xx}`)
              }), (0, ax.jsx)("div", {
                className: "LoadoutBar",
                children: (0, ax.jsx)("i", {
                  className: bx()({
                    LoadoutBarBetter: "better" === px,
                    LoadoutBarWorse: "worse" === px
                  }),
                  style: {
                    width: 100 * Zx[xx] + "%"
                  }
                })
              })]
            }, xx)
          }))
        }), (0, ax.jsx)(Lf, {
          entry: px,
          buy: Ux,
          canAfford: zx,
          currency: kx
        })]
      })
    }

    function of(xx) {
      let {
        entry: px,
        buy: gx,
        canAfford: Zx,
        currency: Px
      } = xx;
      const {
        meta: Ux
      } = px;
      return (0, ax.jsxs)("div", {
        className: bx()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: Ux.equipped,
          LoadoutCardLocked: !Ux.unlocked
        }),
        children: [!Ux.unlocked && (0, ax.jsx)(Fx.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, ax.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, ax.jsx)(Fx.b, {
            name: Ux.icon
          })
        }), (0, ax.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, ax.jsx)("b", {
            children: px.key
          }), (0, ax.jsx)("small", {
            children: Ux.description
          })]
        }), (0, ax.jsx)(Lf, {
          entry: px,
          buy: gx,
          canAfford: Zx,
          currency: Px
        })]
      })
    }

    function Lf(xx) {
      let {
        entry: px,
        buy: gx,
        canAfford: Zx,
        currency: Px
      } = xx;
      const {
        t: Ux
      } = (0, fx.D)(), {
        meta: zx,
        item: sx
      } = px, wx = () => {
        gx(px.key, sx)
      };
      return (0, ax.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [zx.equipped && (0, ax.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, ax.jsx)(Fx.b, {
            name: "check"
          }), Ux("loadoutShop:equipped")]
        }), zx.unlocked && !zx.equipped && (0, ax.jsxs)(ax.Fragment, {
          children: [(0, ax.jsx)("span", {
            className: "LoadoutCardState",
            children: zx.free ? Ux("loadoutShop:free") : Ux("loadoutShop:owned")
          }), (0, ax.jsx)(kx.g, {
            className: "LoadoutCardButton",
            disabled: !Zx,
            onClick: wx,
            children: Ux("loadoutShop:equip")
          })]
        }), !zx.unlocked && (0, ax.jsxs)(ax.Fragment, {
          children: [(0, ax.jsxs)("span", {
            className: bx()("LoadoutPrice", {
              LoadoutPriceShort: !Zx
            }),
            children: [Px && (0, ax.jsx)(qf, {
              currency: Px,
              className: "LoadoutPriceIcon"
            }), sx.cost]
          }), (0, ax.jsx)(kx.p, {
            className: "LoadoutCardButton",
            disabled: !Zx,
            onClick: wx,
            children: Ux("loadoutShop:unlock")
          })]
        })]
      })
    }

    function Tf(xx) {
      let {
        shopInfo: px,
        selectedCategoryKey: gx,
        selectCategory: Px,
        buy: Ux,
        canAfford: bx,
        currencyAmounts: Fx
      } = xx;
      const {
        t: zx
      } = (0, fx.D)(), kx = zf(px), {
        loadout: sx,
        items: wx
      } = px[gx], Nx = xx => bx(xx, (0, eb.e)(xx, null)), lx = {
        buy: (xx, px) => {
          Nx(px) && Ux(xx, px)
        },
        affordable: Nx,
        currencyAmounts: Fx
      };
      return (0, ax.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, ax.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, ax.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, ax.jsx)("h2", {
              children: zx("loadoutShop:title")
            }), (0, ax.jsx)("p", {
              children: zx("loadoutShop:subtitle")
            })]
          }), (0, ax.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: kx.map((xx => {
              var Ux, bx;
              const {
                config: fx
              } = xx;
              return (0, ax.jsxs)(Zx.Fragment, {
                children: ["perk" === fx.slot && (0, ax.jsx)(Hf, {
                  points: fx.points,
                  reached: (null !== (Ux = null === Fx || void 0 === Fx || null === (bx = Fx[fx.pointsCurrency]) || void 0 === bx ? void 0 : bx.amount) && void 0 !== Ux ? Ux : 0) >= fx.points
                }), (0, ax.jsx)(Bf, {
                  slot: xx,
                  items: px[xx.categoryKey].items,
                  selected: xx.categoryKey === gx,
                  onClick: () => {
                    Px(xx.categoryKey)
                  }
                })]
              }, xx.categoryKey)
            }))
          }), (0, ax.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === sx || void 0 === sx ? void 0 : sx.slot) && (0, ax.jsx)(Xf, {
              items: wx,
              ...lx
            }), "perk" === (null === sx || void 0 === sx ? void 0 : sx.slot) && (0, ax.jsxs)(ax.Fragment, {
              children: [(0, ax.jsx)("p", {
                className: "LoadoutPickerNote",
                children: zx("loadoutShop:tierPicker", {
                  tier: sx.tier,
                  points: sx.points
                })
              }), (0, ax.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: af(wx, "perk").map((xx => (0, ax.jsx)(of, {
                  entry: xx,
                  buy: lx.buy,
                  canAfford: Nx(xx.item),
                  currency: Cf(Fx, xx.item)
                }, xx.key)))
              })]
            })]
          })]
        })
      })
    }

    function Cf(xx, px) {
      return px.currency ? null === xx || void 0 === xx ? void 0 : xx[px.currency] : void 0
    }

    function Hf(xx) {
      let {
        points: px,
        reached: gx
      } = xx;
      const {
        t: Zx
      } = (0, fx.D)();
      return (0, ax.jsxs)("div", {
        className: bx()("LoadoutStep", {
          LoadoutStepReached: gx
        }),
        title: Zx("loadoutShop:pointsTooltip", {
          points: px
        }),
        children: [(0, ax.jsx)(Fx.b, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, ax.jsxs)("span", {
          children: [gx && (0, ax.jsx)(Fx.b, {
            name: "check"
          }), Zx("loadoutShop:points", {
            points: px
          })]
        })]
      })
    }

    function Bf(xx) {
      let {
        slot: px,
        items: gx,
        selected: Zx,
        onClick: Px
      } = xx;
      const {
        t: Ux
      } = (0, fx.D)(), {
        config: zx
      } = px, kx = "gun" === zx.slot ? ef(af(gx, "gun")) : ef(af(gx, "perk")), sx = "gun" === zx.slot ? Ux("loadoutShop:gun") : Ux("loadoutShop:tier", {
        tier: zx.tier
      });
      return (0, ax.jsxs)("button", {
        type: "button",
        className: bx()("LoadoutSlot", {
          LoadoutSlotSelected: Zx,
          LoadoutSlotEmpty: !kx
        }),
        "data-pad-tab": !0,
        "data-pad-selected": Zx ? "true" : void 0,
        "aria-pressed": Zx,
        onClick: Px,
        children: [(0, ax.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === kx || void 0 === kx ? void 0 : kx.meta.kind) && (0, ax.jsx)(Db.d, {
            itemName: kx.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === kx || void 0 === kx ? void 0 : kx.meta.kind) && (0, ax.jsx)(Fx.b, {
            name: kx.meta.icon
          }), !kx && (0, ax.jsx)(Fx.b, {
            name: "plus"
          })]
        }), (0, ax.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, ax.jsx)("small", {
            children: sx
          }), (0, ax.jsx)("b", {
            children: kx ? kx.key : Ux("gun" === zx.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function ef(xx) {
      var px;
      return null !== (px = xx.find((xx => xx.meta.equipped))) && void 0 !== px ? px : null
    }

    function Xf(xx) {
      let {
        items: px,
        buy: gx,
        affordable: Zx,
        currencyAmounts: Px
      } = xx;
      const {
        t: Ux
      } = (0, fx.D)(), bx = af(px, "gun"), Fx = ef(bx), zx = {};
      for (const {
          meta: fx
        }
        of bx) {
        const xx = bf.d.get(`${fx.gun}GunStats`),
          px = If(fx.gun, xx);
        px && (zx[fx.gun] = px)
      }
      const kx = function(xx) {
          const px = {},
            gx = {};
          for (const Px of lf) {
            px[Px] = -1 / 0, gx[Px] = 1 / 0;
            for (const Zx in xx) px[Px] = Math.max(px[Px], xx[Zx][Px]), gx[Px] = Math.min(gx[Px], xx[Zx][Px])
          }
          const Zx = {};
          for (const Px in xx) {
            Zx[Px] = {};
            for (const Ux of lf) Zx[Px][Ux] = Math.max(.06, df(Ux, xx[Px][Ux], px[Ux], gx[Ux]))
          }
          return Zx
        }(zx),
        sx = Fx ? zx[Fx.meta.gun] : void 0,
        [wx, Nx] = Ux("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, ax.jsxs)(ax.Fragment, {
        children: [Fx && (0, ax.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [wx, (0, ax.jsx)("b", {
            className: "LoadoutGold",
            children: Fx.key
          }), Nx]
        }), (0, ax.jsx)("div", {
          className: "LoadoutGunGrid",
          children: bx.map((xx => (0, ax.jsx)(nf, {
            entry: xx,
            stats: zx[xx.meta.gun],
            bars: kx[xx.meta.gun],
            compared: xx.meta.equipped ? void 0 : sx,
            buy: gx,
            canAfford: Zx(xx.item),
            currency: Cf(Px, xx.item)
          }, xx.key)))
        })]
      })
    }
    var yf = gx(2157);
    const Df = (0, Zx.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var Jf = gx(5460),
      Qf = gx(36958);

    function Kf(xx, px, gx) {
      const Zx = xx.filter((xx => xx !== px));
      return Zx.splice(gx, 0, px), Zx
    }

    function Wf(xx, px) {
      return xx.length === px.length && xx.every(((xx, gx) => xx === px[gx]))
    }
    var tf = gx(36965);

    function Of(xx) {
      let {
        count: px,
        max: gx,
        canReset: Px,
        onReset: Ux,
        onDone: zx
      } = xx;
      const {
        t: kx
      } = (0, fx.D)(), [sx, wx] = (0, Zx.useState)(!1);
      return (0, Zx.useEffect)((() => {
        if (!sx) return;
        const xx = window.setTimeout((() => {
          wx(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(xx)
        }
      }), [sx]), (0, ax.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, ax.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: kx("bedwarsShop:editing")
        }), (0, ax.jsxs)("span", {
          className: bx()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: px >= gx
          }),
          title: kx("bedwarsShop:pinnedCount", {
            pinned: px,
            max: gx
          }),
          children: [(0, ax.jsx)(Fx.b, {
            name: "thumbs-up"
          }), px, "/", gx]
        }), (0, ax.jsxs)("button", {
          type: "button",
          className: bx()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: sx
          }),
          disabled: !Px,
          "aria-label": kx("bedwarsShop:resetQuickBuy"),
          title: kx("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            sx ? (wx(!1), Ux()) : wx(!0)
          },
          children: [(0, ax.jsx)(Fx.b, {
            name: "rotate-left"
          }), sx && kx("bedwarsShop:resetConfirm")]
        }), (0, ax.jsxs)("button", {
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: zx,
          children: [(0, ax.jsx)(Fx.b, {
            name: "check"
          }), kx("bedwarsShop:done")]
        })]
      })
    }
    var Vf = gx(36970);

    function Mf(xx) {
      let {
        item: px,
        state: gx,
        currency: Zx
      } = xx;
      const {
        t: Px
      } = (0, fx.D)();
      if ("done" === gx || "lost" === gx) {
        var Ux;
        const xx = null === (Ux = px.bedwars) || void 0 === Ux ? void 0 : Ux.tiers,
          Zx = void 0 !== xx && xx.owned >= xx.total;
        return (0, ax.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, ax.jsx)(Fx.b, {
            name: "done" === gx ? "check" : "xmark"
          }), Zx && Px("bedwarsShop:max"), !Zx && px.buyButtonText && (0, ax.jsx)(Wb.e, {
            text: px.buyButtonText
          })]
        })
      }
      return (0, ax.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [Zx && (0, ax.jsx)(qf, {
          currency: Zx,
          className: "BedwarsTilePriceIcon"
        }), (0, ax.jsx)("b", {
          children: (0, eb.e)(px, null)
        }), "short" === gx && (0, ax.jsx)(Fx.b, {
          name: "lock"
        })]
      })
    }

    function Gf(xx) {
      var px;
      let {
        item: gx
      } = xx;
      return (0, ax.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, ax.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [gx.image && (0, ax.jsx)(Qb, {
            item: gx
          }), (null !== (px = gx.amount) && void 0 !== px ? px : 0) > 1 && (0, ax.jsx)("b", {
            className: "BedwarsTileAmount",
            children: gx.amount
          })]
        })
      })
    }

    function Sf(xx) {
      var px, gx, Px, Ux, zx;
      let {
        itemKey: kx,
        keyCode: sx,
        touch: wx,
        item: Nx,
        state: lx,
        currency: Ix,
        waiting: cx,
        actions: vx
      } = xx;
      const {
        t: dx
      } = (0, fx.D)(), Yx = (0, Zx.useRef)(null), qx = (0, Zx.useRef)({
        itemKey: kx,
        state: lx,
        actions: vx
      });
      qx.current = {
        itemKey: kx,
        state: lx,
        actions: vx
      };
      const hx = (0, Zx.useRef)(null),
        nx = (0, Zx.useRef)(0),
        ox = (0, Zx.useRef)(0),
        Lx = (0, Zx.useRef)(null),
        Tx = (0, Zx.useRef)(!1),
        Cx = !0 === (null === (px = Nx.bedwars) || void 0 === px ? void 0 : px.stackable),
        Hx = null === (gx = Nx.bedwars) || void 0 === gx ? void 0 : gx.board,
        Bx = () => {
          var xx, px;
          window.clearTimeout(nx.current), window.clearInterval(ox.current), null === (xx = Lx.current) || void 0 === xx || xx.abort(), Lx.current = null, hx.current = null, null === (px = Yx.current) || void 0 === px || px.classList.remove("BedwarsTileHolding")
        };
      (0, Zx.useEffect)((() => Bx), []);
      return (0, ax.jsxs)("button", {
        ref: Yx,
        type: "button",
        className: bx()("BedwarsTile", `BedwarsTile-${lx}`),
        "data-key-code": null !== sx && void 0 !== sx ? sx : void 0,
        "aria-disabled": "done" === lx || "lost" === lx || void 0,
        "data-pad-repeat": null !== (Px = (0, Mb.b)(Nx)) && void 0 !== Px ? Px : void 0,
        "data-pad-repeat-wait": cx || void 0,
        onPointerDown: xx => {
          if (xx.button > 0 || (0, Vb.t)(xx.nativeEvent)) return;
          Bx(), Tx.current = !1, hx.current = {
            x: xx.clientX,
            y: xx.clientY
          };
          const px = "mouse" !== xx.pointerType;
          nx.current = window.setTimeout((() => {
            (xx => {
              const px = Yx.current;
              if (!hx.current || !px) return;
              const gx = Cx && "buy" === qx.current.state;
              if ((gx || xx) && (Tx.current = !0, xx && qx.current.actions.showTip(qx.current.itemKey, px), gx && qx.current.actions.attempt(qx.current.itemKey, px, !1))) {
                px.classList.add("BedwarsTileHolding");
                const xx = new AbortController;
                window.addEventListener("pointerdown", Bx, {
                  capture: !0,
                  signal: xx.signal
                }), window.addEventListener("blur", Bx, {
                  signal: xx.signal
                }), document.addEventListener("visibilitychange", Bx, {
                  signal: xx.signal
                }), Lx.current = xx;
                let gx = 0;
                ox.current = window.setInterval((() => {
                  (++gx > 16 || !qx.current.actions.attempt(qx.current.itemKey, px, !0)) && Bx()
                }), 250)
              }
            })(px)
          }), 380)
        },
        onPointerMove: xx => {
          const px = hx.current;
          !px || Tx.current || (0, Lb.c)(px, xx) || window.clearTimeout(nx.current)
        },
        onPointerUp: Bx,
        onPointerCancel: Bx,
        onPointerLeave: xx => {
          Bx(), "mouse" === xx.pointerType && vx.showTip(null, null)
        },
        onPointerEnter: xx => {
          "mouse" === xx.pointerType && Yx.current && vx.showTip(kx, Yx.current)
        },
        onContextMenu: xx => {
          xx.preventDefault()
        },
        onClick: xx => {
          const px = Tx.current && xx.detail > 0;
          xx.detail > 0 && (Tx.current = !1), px || Yx.current && vx.attempt(kx, Yx.current, !1)
        },
        children: [(sx || wx || Nx.badge) && (0, ax.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [sx && (0, ax.jsx)(IP.c, {
            keyCode: sx,
            padHidesKey: !0
          }), wx && (0, ax.jsx)("span", {
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: xx => {
              xx.stopPropagation()
            },
            onClick: xx => {
              xx.stopPropagation(), vx.showTip(kx, Yx.current)
            },
            children: (0, ax.jsx)(Fx.b, {
              name: "circle-info"
            })
          }), Nx.badge && (0, ax.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, ax.jsx)(Wb.e, {
              text: Nx.badge.text
            })
          })]
        }), (null === (Ux = Nx.bedwars) || void 0 === Ux ? void 0 : Ux.tiers) && (0, ax.jsx)(Vf.c, {
          owned: Nx.bedwars.tiers.owned,
          total: Nx.bedwars.tiers.total
        }), (0, ax.jsx)(Gf, {
          item: Nx
        }), (0, ax.jsxs)("span", {
          className: "BedwarsTileName",
          children: [Hx && dx(`bedwarsShop:${Hx}`), !Hx && (0, ax.jsx)(Wb.e, {
            text: null !== (zx = Nx.customTitle) && void 0 !== zx ? zx : kx
          })]
        }), Hx && (0, ax.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, ax.jsx)(Wb.e, {
            text: Nx.description
          })
        }), (0, ax.jsx)(Mf, {
          item: Nx,
          state: lx,
          currency: Ix
        })]
      })
    }

    function uf(xx) {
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

    function rf(xx) {
      var px, gx;
      let {
        itemKey: Zx,
        item: Px,
        className: Ux,
        corner: Fx,
        extra: fx,
        bar: zx,
        ...kx
      } = xx;
      return (0, ax.jsxs)("button", {
        type: "button",
        className: bx()("BedwarsTile", "BedwarsEditTile", Ux),
        onContextMenu: xx => {
          xx.preventDefault()
        },
        ...kx,
        children: [(0, ax.jsx)("span", {
          className: "BedwarsTileCorner",
          children: Fx
        }), fx, (null === (px = Px.bedwars) || void 0 === px ? void 0 : px.tiers) && (0, ax.jsx)(Vf.c, {
          owned: Px.bedwars.tiers.owned,
          total: Px.bedwars.tiers.total
        }), (0, ax.jsx)(Gf, {
          item: Px
        }), (0, ax.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, ax.jsx)(Wb.e, {
            text: null !== (gx = Px.customTitle) && void 0 !== gx ? gx : Zx
          })
        }), zx]
      })
    }

    function mf(xx) {
      let {
        shopInfo: px,
        categoryKey: gx,
        editable: Px,
        draft: Ux,
        setDraft: zx,
        touch: kx,
        tileStateOf: sx,
        currencyOf: wx,
        keyCodes: Nx
      } = xx;
      const {
        t: lx
      } = (0, fx.D)(), Ix = Px.maxPins, [cx, vx] = (0, Zx.useState)(null), dx = null !== cx && Ux.includes(cx) ? cx : null, Yx = function(xx) {
        const [px, gx] = (0, Zx.useState)(null), Px = (0, Zx.useRef)(null), Ux = (0, Zx.useRef)(null), bx = (0, Zx.useRef)(!1), Fx = (0, Zx.useRef)(xx);
        return Fx.current = xx, (0, Zx.useEffect)((() => () => {
          var xx;
          null === (xx = Ux.current) || void 0 === xx || xx.abort()
        }), []), {
          dragging: px,
          ghostRef: Px,
          onPointerDown: (xx, px) => {
            var Zx;
            if (bx.current = !1, px.button > 0 || (0, Vb.t)(px.nativeEvent)) return;
            null === (Zx = Ux.current) || void 0 === Zx || Zx.abort();
            const fx = new AbortController;
            Ux.current = fx;
            const zx = {
                x: px.clientX,
                y: px.clientY
              },
              kx = px.pointerId;
            let sx = !1;
            window.addEventListener("pointermove", (px => {
              if (px.pointerId !== kx || !sx && (0, Lb.c)(zx, px)) return;
              sx || (sx = !0, gx({
                pin: xx,
                x: px.clientX,
                y: px.clientY
              }));
              const Zx = Px.current;
              Zx && (Zx.style.left = `${px.clientX}px`, Zx.style.top = `${px.clientY}px`), Fx.current(xx, px.clientX, px.clientY)
            }), {
              signal: fx.signal
            });
            const ax = xx => {
              xx.pointerId === kx && (fx.abort(), sx && (bx.current = !0, gx(null)))
            };
            window.addEventListener("pointerup", ax, {
              signal: fx.signal
            }), window.addEventListener("pointercancel", ax, {
              signal: fx.signal
            })
          },
          endsDrag: () => {
            const xx = bx.current;
            return bx.current = !1, xx
          }
        }
      }(((xx, px, gx) => {
        var Zx;
        const Px = null === (Zx = document.elementFromPoint(px, gx)) || void 0 === Zx ? void 0 : Zx.closest("[data-qb-slot]"),
          bx = Px ? Math.min(Number(Px.dataset.qbSlot), Ux.length - 1) : -1; - 1 !== bx && Ux[bx] !== xx && zx(Kf(Ux, xx, bx))
      })), qx = px[gx].items;
      if (gx !== Px.categoryKey) return (0, ax.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, Qf.u)(qx).map((xx => {
          var px;
          const gx = qx[xx],
            Zx = null === (px = gx.bedwars) || void 0 === px ? void 0 : px.pin,
            Px = void 0 !== Zx && Ux.includes(Zx);
          return (0, ax.jsx)(rf, {
            itemKey: xx,
            item: gx,
            className: bx()({
              BedwarsEditTilePinned: Px,
              BedwarsEditTileOff: void 0 === Zx || !Px && Ux.length >= Ix
            }),
            "aria-disabled": void 0 === Zx || void 0,
            "aria-pressed": Px,
            corner: null,
            bar: (0, ax.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, ax.jsx)(Fx.b, {
                name: Px ? "check" : "plus"
              }), lx(Px ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: xx => {
              const px = void 0 === Zx ? null : function(xx, px, gx) {
                return xx.includes(px) ? xx.filter((xx => xx !== px)) : xx.length < gx ? [...xx, px] : null
              }(Ux, Zx, Ix);
              px ? zx(px) : uf(xx.currentTarget)
            }
          }, xx)
        }))
      });
      const hx = function(xx) {
          const px = new Map;
          for (const {
              categoryKey: Zx,
              tab: Px
            }
            of(0, Qf.h)(xx)) {
            if (null === Px || "quickBuy" === Px) continue;
            const Ux = xx[Zx].items;
            for (const xx in Ux) {
              var gx;
              const Px = null === (gx = Ux[xx].bedwars) || void 0 === gx ? void 0 : gx.pin;
              void 0 === Px || px.has(Px) || px.set(Px, {
                categoryKey: Zx,
                itemKey: xx
              })
            }
          }
          return px
        }(px),
        nx = Ux.flatMap((xx => {
          const gx = hx.get(xx);
          return gx ? [{
            pin: xx,
            ...gx,
            item: px[gx.categoryKey].items[gx.itemKey]
          }] : []
        })),
        ox = function(xx) {
          return (0, Qf.u)(xx).filter((px => {
            var gx;
            return void 0 === (null === (gx = xx[px].bedwars) || void 0 === gx ? void 0 : gx.pin)
          }))
        }(qx),
        Lx = Math.max(0, Ix - nx.length),
        Tx = Yx.dragging && hx.get(Yx.dragging.pin),
        Cx = xx => {
          null !== dx && zx(Kf(Ux, dx, Math.min(xx, Ux.length - 1))), vx(null)
        };
      return (0, ax.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [nx.map(((xx, px) => {
          var gx, Zx;
          let {
            pin: Px,
            itemKey: fx,
            item: Ix
          } = xx;
          const cx = kx ? null : null !== (gx = Nx[px]) && void 0 !== gx ? gx : null;
          return (0, ax.jsx)(rf, {
            itemKey: fx,
            item: Ix,
            className: bx()("BedwarsEditTileMovable", `BedwarsTile-${sx(Ix)}`, {
              BedwarsEditTileSelected: dx === Px,
              BedwarsEditTileDragging: (null === (Zx = Yx.dragging) || void 0 === Zx ? void 0 : Zx.pin) === Px
            }),
            "data-qb-slot": px,
            "data-pad-key": `quickBuy-${Px}`,
            "aria-pressed": dx === Px,
            corner: (0, ax.jsxs)(ax.Fragment, {
              children: [cx && (0, ax.jsx)(IP.c, {
                keyCode: cx,
                padHidesKey: !0
              }), kx && (0, ax.jsx)(Fx.b, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, ax.jsx)("span", {
              className: "BedwarsEditRemove",
              "aria-label": lx("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: xx => {
                xx.stopPropagation()
              },
              onClick: xx => {
                xx.stopPropagation(), vx(null), zx(Ux.filter((xx => xx !== Px)))
              },
              children: (0, ax.jsx)(Fx.b, {
                name: "xmark"
              })
            }),
            bar: (0, ax.jsx)(Mf, {
              item: Ix,
              state: sx(Ix),
              currency: wx(Ix)
            }),
            onPointerDown: xx => {
              Yx.onPointerDown(Px, xx)
            },
            onClick: () => {
              Yx.endsDrag() || (null === dx || dx === Px ? vx(dx === Px ? null : Px) : Cx(px))
            }
          }, Px)
        })), ox.map(((xx, px) => {
          var gx;
          const Zx = qx[xx],
            Px = kx ? null : null !== (gx = Nx[nx.length + px]) && void 0 !== gx ? gx : null;
          return (0, ax.jsx)(rf, {
            itemKey: xx,
            item: Zx,
            className: bx()("BedwarsEditTileLocked", `BedwarsTile-${sx(Zx)}`),
            "data-qb-slot": nx.length + px,
            title: lx("bedwarsShop:luckyLocked"),
            corner: (0, ax.jsxs)(ax.Fragment, {
              children: [Px && (0, ax.jsx)(IP.c, {
                keyCode: Px,
                padHidesKey: !0
              }), Zx.badge && (0, ax.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, ax.jsx)(Wb.e, {
                  text: Zx.badge.text
                })
              })]
            }),
            extra: (0, ax.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, ax.jsx)(Fx.b, {
                name: "lock"
              })
            }),
            bar: (0, ax.jsx)(Mf, {
              item: Zx,
              state: sx(Zx),
              currency: wx(Zx)
            }),
            onClick: xx => {
              null === dx ? uf(xx.currentTarget) : Cx(Ux.length - 1)
            }
          }, xx)
        })), Array.from({
          length: Lx
        }, ((xx, px) => (0, ax.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": nx.length + ox.length + px,
          children: (0, ax.jsx)(Fx.b, {
            name: "plus"
          })
        }, px))), Yx.dragging && Tx && (0, ax.jsx)("span", {
          ref: Yx.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: Yx.dragging.x,
            top: Yx.dragging.y
          },
          children: (0, ax.jsx)(Qb, {
            item: px[Tx.categoryKey].items[Tx.itemKey]
          })
        })]
      })
    }
    var Ef = gx(2439);
    const jf = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up"
      },
      Rf = new Map([
        [Ef.k, "shield-halved"],
        [Ef.o, "gavel"],
        [Ef.r, "hammer"]
      ]);

    function Af(xx) {
      let {
        tabs: px,
        labels: gx,
        named: Zx,
        selectedCategoryKey: Px,
        selectCategory: Ux,
        quickBuyDot: kx,
        disabled: sx,
        editKey: wx,
        manageLobby: Nx
      } = xx;
      const {
        t: lx
      } = (0, fx.D)();
      return (0, ax.jsxs)("nav", {
        className: bx()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: Zx
        }),
        "data-pad-tabs": "2",
        children: [px.map(((xx, px) => {
          var fx;
          const {
            categoryKey: wx,
            tab: Nx
          } = xx, lx = wx === Px, Ix = gx[px];
          return (0, ax.jsxs)("button", {
            type: "button",
            className: bx()("BedwarsShopTab", {
              BedwarsShopTabSelected: lx
            }),
            "aria-label": Zx ? void 0 : Ix,
            title: Zx ? void 0 : Ix,
            "aria-pressed": lx,
            disabled: sx(xx),
            "data-pad-tab": !0,
            "data-pad-selected": lx ? "true" : void 0,
            "data-pad-default-focus": lx && (0, Mb.d)(wx) || void 0,
            onClick: () => {
              Ux(wx)
            },
            children: [(0, ax.jsx)(Fx.b, {
              name: null === Nx ? null !== (fx = Rf.get(wx)) && void 0 !== fx ? fx : "list" : jf[Nx]
            }), Zx && (0, ax.jsx)("span", {
              className: "BedwarsShopTabName",
              children: Ix
            }), "quickBuy" === Nx && !lx && kx && (0, ax.jsx)(zx.b, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, wx)
        })), wx && (0, ax.jsx)("button", {
          type: "button",
          className: bx()("BedwarsShopTab", {
            BedwarsShopTabSelected: wx.editing
          }),
          "aria-label": lx(wx.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: lx(wx.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": wx.editing,
          disabled: wx.disabled,
          onClick: wx.toggle,
          children: (0, ax.jsx)(Fx.b, {
            name: wx.editing ? "check" : "pen"
          })
        }), Nx && (0, ax.jsx)("button", {
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": lx("lobbyManageEntry:manageLobby"),
          title: lx("lobbyManageEntry:manageLobby"),
          onClick: Nx,
          "data-pad-destructive": !0,
          children: (0, ax.jsx)(Fx.b, {
            name: "users-gear"
          })
        })]
      })
    }

    function xz(xx) {
      var px;
      const gx = function(xx) {
          var px;
          const gx = (0, Qf.h)(xx).find((xx => {
              let {
                tab: px
              } = xx;
              return "quickBuy" === px
            })),
            Zx = gx && (null === (px = xx[gx.categoryKey].bedwars) || void 0 === px ? void 0 : px.quickBuy);
          return gx && Zx ? {
            categoryKey: gx.categoryKey,
            ...Zx
          } : null
        }(xx),
        [Px, Ux] = (0, Zx.useState)(null),
        bx = (0, Zx.useRef)(Px);
      bx.current = Px;
      const Fx = null === gx || void 0 === gx ? void 0 : gx.pins,
        fx = (0, Zx.useRef)(Fx);
      fx.current = Fx;
      const [zx, kx] = (0, Zx.useState)(null), sx = () => {
        var xx;
        const px = bx.current;
        if (!px) return null;
        const gx = null !== (xx = fx.current) && void 0 !== xx ? xx : px.from;
        return Wf(px.pins, px.from) || Wf(px.pins, gx) ? null : (hx.gameBridge.send("saveBedwarsQuickBuy", {
          pins: px.pins
        }), gx)
      }, ax = () => {
        const xx = sx();
        xx && kx(xx), Ux(null)
      }, wx = null !== gx;
      (0, Zx.useEffect)((() => {
        !wx && bx.current && ax()
      }), [wx]), (0, Zx.useEffect)((() => () => {
        sx()
      }), []);
      const Nx = null !== zx && void 0 !== Fx && Wf(Fx, zx);
      return zx && !Nx && kx(null), {
        editable: gx,
        saving: Nx,
        draft: null !== (px = null === Px || void 0 === Px ? void 0 : Px.pins) && void 0 !== px ? px : null,
        setDraft: xx => {
          Ux((px => px && {
            from: px.from,
            pins: xx
          }))
        },
        start: () => {
          gx && Ux({
            from: gx.pins,
            pins: [...gx.pins]
          })
        },
        finish: ax
      }
    }

    function pz(xx) {
      let {
        scrollerRef: px
      } = xx;
      const gx = (0, Zx.useRef)(null),
        Px = (0, Zx.useRef)(null);
      (0, Zx.useEffect)((() => {
        const xx = px.current,
          Zx = gx.current,
          Ux = Px.current;
        if (!xx || !Zx || !Ux) return;
        const bx = () => {
          const px = xx.clientHeight / Math.max(1, xx.scrollHeight);
          Zx.classList.toggle("BedwarsShopScrollbarIdle", xx.scrollHeight - xx.clientHeight <= 1);
          const gx = Math.max(28, Math.round(Zx.clientHeight * Math.min(1, px))),
            Px = Math.max(1, xx.scrollHeight - xx.clientHeight);
          Ux.style.height = `${gx}px`, Ux.style.transform = `translateY(${Math.round((Zx.clientHeight-gx)*xx.scrollTop/Px)}px)`
        };
        bx(), xx.addEventListener("scroll", bx, {
          passive: !0
        });
        const Fx = new ResizeObserver(bx);
        return Fx.observe(xx), xx.firstElementChild && Fx.observe(xx.firstElementChild), () => {
          xx.removeEventListener("scroll", bx), Fx.disconnect()
        }
      }), [px]);
      return (0, ax.jsx)("div", {
        ref: gx,
        className: "BedwarsShopScrollbar",
        onPointerDown: xx => {
          const gx = px.current,
            Zx = Px.current;
          if (!gx || !Zx || xx.target !== xx.currentTarget) return;
          const Ux = xx.clientY < Zx.getBoundingClientRect().top;
          gx.scrollBy({
            top: (Ux ? -1 : 1) * gx.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, ax.jsx)("div", {
          ref: Px,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: xx => {
            const Zx = px.current,
              Ux = gx.current,
              bx = Px.current;
            if (!Zx || !Ux || !bx) return;
            xx.preventDefault(), xx.stopPropagation(), bx.setPointerCapture(xx.pointerId);
            const Fx = xx.clientY,
              fx = Zx.scrollTop,
              zx = (Zx.scrollHeight - Zx.clientHeight) / Math.max(1, Ux.clientHeight - bx.offsetHeight),
              kx = xx => {
                Zx.scrollTop = fx + (xx.clientY - Fx) * zx
              },
              sx = () => {
                bx.removeEventListener("pointermove", kx), bx.removeEventListener("pointerup", sx), bx.removeEventListener("pointercancel", sx)
              };
            bx.addEventListener("pointermove", kx), bx.addEventListener("pointerup", sx), bx.addEventListener("pointercancel", sx)
          }
        })
      })
    }
    var gz = gx(36989),
      Zz = gx(36974),
      Pz = gx(36980);

    function Uz(xx) {
      let {
        currencyAmounts: px,
        fx: gx,
        onFxEnd: Zx
      } = xx;
      return (0, ax.jsx)("div", {
        className: "BedwarsShopWallet",
        children: px && bz(Object.keys(px)).map((xx => {
          const Px = px[xx];
          return Px.hidden ? null : (0, ax.jsx)(Fz, {
            currency: xx,
            info: Px,
            fx: gx.filter((px => px.currency === xx)),
            onFxEnd: Zx
          }, xx)
        }))
      })
    }

    function bz(xx) {
      const px = xx => {
        const px = Pz.c.indexOf(xx);
        return -1 === px ? Pz.c.length : px
      };
      return [...xx].sort(((xx, gx) => px(xx) - px(gx)))
    }

    function Fz(xx) {
      var px;
      let {
        currency: gx,
        info: Px,
        fx: Ux,
        onFxEnd: Fx
      } = xx;
      const fx = (0, Zx.useRef)(null),
        zx = (0, Zx.useRef)(null);
      (0, Zz.f)(gx, zx);
      const kx = (0, Zz.h)(gx, Px.amount),
        sx = null === (px = Ux.findLast((xx => null === xx.amount))) || void 0 === px ? void 0 : px.id;
      return (0, Zx.useEffect)((() => {
        var xx;
        void 0 !== sx && (null === (xx = fx.current) || void 0 === xx || xx.animate([{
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
      }), [sx]), (0, ax.jsxs)("span", {
        ref: fx,
        className: bx()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === kx
        }),
        title: gx,
        children: [(0, ax.jsx)(qf, {
          currency: Px,
          className: "BedwarsShopChipIcon",
          iconRef: zx
        }), (0, ax.jsx)("b", {
          children: (0, gz.c)(kx, 4)
        }), Ux.map((xx => (0, ax.jsx)("i", {
          className: null === xx.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            Fx(xx.id)
          },
          children: null !== xx.amount && `-${xx.amount}`
        }, xx.id)))]
      })
    }
    const fz = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDivShop", "EverythingMenuBody"];
    let zz = !1;

    function kz() {
      return !zz
    }
    const sz = ["upgrades", "luckyUpgrades"],
      az = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function wz(xx) {
      var px, gx, Px;
      const {
        shopInfo: Ux,
        selectedCategoryKey: Fx,
        selectCategory: zx,
        canAfford: kx,
        currencyAmounts: wx,
        awaitingPurchase: Nx,
        message: lx,
        renderCategoryRows: Ix,
        manageLobby: cx
      } = xx, {
        t: vx
      } = (0, fx.D)(), {
        isTouchScreen: dx
      } = (0, Hx.p)(["isTouchScreen"]), Yx = !0 === (null === (px = (0, tf.h)()) || void 0 === px ? void 0 : px.goldDot), qx = (0, Zx.useContext)(Df), hx = (0, gZ.o)(sx.l) ? Qf.d : Qf.e, nx = (0, Qf.o)(Ux, hx), ox = nx > hx.maxRows, Lx = (0, Zx.useRef)(null), Tx = (0, Zx.useRef)(0), [Cx, Bx] = (0, Zx.useState)(null), [ex, Xx] = (0, Zx.useState)([]), [yx, Dx] = (0, Zx.useState)([]), Jx = xz(Ux), Qx = Jx.draft, Kx = (0, Qf.h)(Ux), Wx = (0, Zx.useRef)(null), tx = Kx.map((xx => {
        var px;
        let {
          categoryKey: gx,
          tab: Zx
        } = xx;
        return vx(null === Zx ? null !== (px = Ux[gx].customTitle) && void 0 !== px ? px : gx : `bedwarsShop:${Zx}`)
      })), Ox = function(xx, px) {
        const [gx, Px] = (0, Zx.useState)(""), [Ux, bx] = (0, Zx.useState)("measureIcons"), Fx = (0, Zx.useRef)(0);
        return (0, Zx.useLayoutEffect)((() => {
          const px = xx.current,
            gx = null === px || void 0 === px ? void 0 : px.querySelector(".BedwarsShopWallet");
          if (!px || !gx) return;
          const Zx = new ResizeObserver((() => {
            Px(`${px.offsetWidth}:${gx.offsetWidth}`)
          }));
          return Zx.observe(px), Zx.observe(gx), () => {
            Zx.disconnect()
          }
        }), [xx]), (0, Zx.useLayoutEffect)((() => {
          bx("measureIcons")
        }), [gx, px]), (0, Zx.useLayoutEffect)((() => {
          const px = xx.current;
          px && 0 !== px.offsetWidth && ("measureIcons" === Ux ? (Fx.current = px.offsetHeight, bx("measureNames")) : "measureNames" === Ux && bx(px.offsetHeight > Fx.current || px.scrollWidth > px.clientWidth + 1 ? "icons" : "names"))
        }), [Ux, gx, xx]), "names" === Ux || "measureNames" === Ux
      }(Wx, [...tx, cx && "manageLobby", Jx.editable && "editQuickBuy", Qx && "editing"].join()), Vx = null === (gx = Kx.find((xx => xx.categoryKey === Fx))) || void 0 === gx ? void 0 : gx.tab, Mx = null === Vx, Gx = Ux[Fx].items, Sx = (0, Qf.j)(Gx), ux = xx => kx(xx, (0, eb.e)(xx, null)), ix = xx => xx.currency ? null === wx || void 0 === wx ? void 0 : wx[xx.currency] : void 0, rx = (0, Zx.useRef)({
        props: xx,
        items: Gx,
        selectedTab: Vx
      });
      rx.current = {
        props: xx,
        items: Gx,
        selectedTab: Vx
      }, (0, Zx.useEffect)((() => {
        var xx;
        null === (xx = Lx.current) || void 0 === xx || xx.scrollTo({
          top: 0
        }), Bx(null)
      }), [Fx]), (0, Jf.e)((xx => !dx && az.includes(xx.code) && !xx.ctrlKey && !xx.altKey && !xx.metaKey && !(0, yf.isTypingInInput)()), (xx => {
        var px, gx;
        (xx.stopPropagation(), xx.repeat) || (null === (px = Lx.current) || void 0 === px || null === (gx = px.querySelector(`.BedwarsTile[data-key-code="${xx.code}"]`)) || void 0 === gx || gx.click())
      }));
      const mx = xx => {
          Xx((px => [...px, xx]))
        },
        Ex = {
          attempt: (xx, px, gx) => {
            const {
              props: Zx,
              items: Px,
              selectedTab: Ux
            } = rx.current, bx = Px[xx];
            if (!bx) return !1;
            if (gx && Zx.awaitingPurchase) return !0;
            const Fx = (0, eb.e)(bx, null),
              fx = (0, Qf.v)(bx, Zx.canAfford(bx, Fx));
            if ("buy" !== fx) return px.animate([{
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
            }), "short" === fx && bx.currency && mx({
              id: Tx.current++,
              currency: bx.currency,
              amount: null
            }), !1;
            Zx.buy(xx, bx), px.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), bx.currency && Fx > 0 && mx({
              id: Tx.current++,
              currency: bx.currency,
              amount: Fx
            });
            const zx = px.querySelector(".BedwarsTileArtBox");
            if (zx && Ux && !sz.includes(Ux)) {
              const xx = zx.getBoundingClientRect(),
                px = {
                  id: Tx.current++,
                  item: bx,
                  left: xx.left,
                  top: xx.top,
                  size: xx.width,
                  drop: window.innerHeight - xx.top
                };
              Dx((xx => [...xx, px]))
            }
            return !0
          },
          showTip: (xx, px) => {
            if (null === xx || null === px) return void Bx(null);
            const gx = px.getBoundingClientRect();
            Bx({
              itemKey: xx,
              left: gx.left + gx.width / 2,
              top: gx.top,
              bottom: gx.bottom
            })
          }
        },
        jx = (xx, px, gx) => {
          var Zx;
          const Px = Gx[px];
          return (0, ax.jsx)(Sf, {
            itemKey: px,
            keyCode: null !== (Zx = az[gx]) && void 0 !== Zx ? Zx : null,
            touch: dx,
            item: Px,
            state: (0, Qf.v)(Px, ux(Px)),
            currency: ix(Px),
            waiting: Nx,
            actions: Ex
          }, xx)
        },
        Rx = Jx.editable,
        Ax = Rx && {
          editing: null !== Qx,
          disabled: Jx.saving,
          toggle: () => {
            null === Qx ? Jx.start() : Jx.finish(), zx(Rx.categoryKey)
          }
        },
        xp = Cx ? Gx[Cx.itemKey] : void 0;
      ! function(xx, px) {
        const gx = (0, Zx.useRef)(xx);
        gx.current = xx, (0, Zx.useEffect)((() => {
          const xx = () => {
            zz = gx.current, px(null)
          };
          return window.addEventListener("pointerdown", xx, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", xx, {
              capture: !0
            }), zz = !1
          }
        }), [px])
      }(void 0 !== xp, Bx);
      const pp = {
        "--bwRows": Math.min(hx.maxRows, nx),
        "--bwCols": hx.columns,
        "--bwRepeat": "250ms"
      };
      return (0, ax.jsxs)("div", {
        className: bx()("BedwarsShopHost", {
          BedwarsShopTouch: dx,
          BedwarsShopScrolls: ox
        }),
        style: pp,
        children: [(0, ax.jsxs)("div", {
          className: bx()("BedwarsShop", {
            BedwarsShopEditing: Qx
          }),
          children: [(0, ax.jsx)("div", {
            ref: qx,
            className: "BedwarsShopClose"
          }), (0, ax.jsxs)("header", {
            ref: Wx,
            className: "BedwarsShopHead",
            children: [(0, ax.jsx)(Af, {
              tabs: Kx,
              labels: tx,
              named: Ox,
              selectedCategoryKey: Fx,
              selectCategory: zx,
              quickBuyDot: Yx,
              disabled: xx => {
                let {
                  categoryKey: px,
                  tab: gx
                } = xx;
                return null !== Qx && ! function(xx, px) {
                  return "quickBuy" === xx || Object.values(px).some((xx => {
                    var px;
                    return void 0 !== (null === (px = xx.bedwars) || void 0 === px ? void 0 : px.pin)
                  }))
                }(gx, Ux[px].items)
              },
              editKey: Ax,
              manageLobby: cx
            }), Qx && Rx && Ax && (0, ax.jsx)(Of, {
              count: Qx.length,
              max: Rx.maxPins,
              canReset: !Wf(Qx, Rx.defaults),
              onReset: () => {
                Jx.setDraft([...Rx.defaults])
              },
              onDone: Ax.toggle
            }), !Qx && (0, ax.jsx)(Uz, {
              currencyAmounts: wx,
              fx: ex,
              onFxEnd: xx => {
                Xx((px => px.filter((px => px.id !== xx))))
              }
            })]
          }), (0, ax.jsxs)("div", {
            className: "BedwarsShopMain",
            children: [(0, ax.jsx)("div", {
              ref: Lx,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                Bx(null)
              },
              children: (0, ax.jsxs)("div", {
                className: "BedwarsShopWellInner",
                children: [Mx && (0, ax.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: Ix()
                }), Sx.length > 0 && (0, ax.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": Sx.length
                  },
                  children: Sx.map(((xx, px) => {
                    let {
                      stat: gx,
                      itemKey: Zx
                    } = xx;
                    return jx(gx, Zx, px)
                  }))
                }), Qx && Rx && !Mx && (0, ax.jsx)(mf, {
                  shopInfo: Ux,
                  categoryKey: Fx,
                  editable: Rx,
                  draft: Qx,
                  setDraft: Jx.setDraft,
                  touch: dx,
                  tileStateOf: xx => (0, Qf.v)(xx, ux(xx)),
                  currencyOf: ix,
                  keyCodes: az
                }, Fx), !Qx && !Mx && (0, ax.jsx)("div", {
                  className: "BedwarsShopGrid",
                  children: (0, Qf.u)(Gx).map(((xx, px) => jx(xx, xx, Sx.length + px)))
                })]
              })
            }), (0, ax.jsx)(pz, {
              scrollerRef: Lx
            })]
          }), lx]
        }), Cx && xp && (0, ax.jsxs)("div", {
          className: bx()("BedwarsShopTip", {
            BedwarsShopTipBelow: Cx.top < 120
          }),
          style: {
            "--bwTipX": `${Cx.left}px`,
            top: Cx.top < 120 ? Cx.bottom : Cx.top
          },
          children: [(0, ax.jsx)("b", {
            children: (0, ax.jsx)(Wb.e, {
              text: null !== (Px = xp.customTitle) && void 0 !== Px ? Px : Cx.itemKey
            })
          }), (0, ax.jsx)(Wb.e, {
            text: xp.description
          })]
        }), yx.map((xx => (0, ax.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: xx.left,
            top: xx.top,
            width: xx.size,
            height: xx.size,
            "--bwDrop": `${xx.drop}px`
          },
          onAnimationEnd: () => {
            Dx((px => px.filter((px => px.id !== xx.id))))
          },
          children: xx.item.image && (0, ax.jsx)(Qb, {
            item: xx.item
          })
        }, xx.id)))]
      })
    }

    function Nz(xx) {
      let {
        currency: px,
        info: gx,
        smaller: Px,
        show: Ux
      } = xx;
      const Fx = (0, Zx.useRef)(null);
      (0, Zz.f)(px, Fx, Ux);
      const fx = (0, Zz.h)(px, gx.amount);
      return (0, ax.jsxs)("div", {
        className: bx()("ShopCurrencyDiv", {
          SmallText: Px
        }),
        children: [(0, ax.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, ax.jsx)("div", {
            ref: Fx,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: gx.iconColour
            },
            children: (0, ax.jsx)(Yf, {
              iconName: gx.icon
            })
          }), "\xa0", (0, gz.c)(fx, 6)]
        }), void 0 !== gx.subtext && gx.subtext.length > 0 && (0, ax.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, ax.jsx)(Wb.e, {
            text: gx.subtext
          })
        })]
      })
    }
    class lz {
      constructor(xx) {
        this.info = xx
      }
      static fromShopInfo(xx) {
        const px = {};
        for (const gx in xx) {
          const Zx = !0 === xx[gx].redDot && !0 !== xx[gx].forceRemoveRedDot;
          px[gx] = {
            redDot: Zx,
            items: {}
          };
          for (const Px in xx[gx].items) {
            const Zx = xx[gx].items[Px],
              Ux = !0 === Zx.redDot && !0 !== Zx.forceRemoveRedDot;
            px[gx].items[Px] = {
              redDot: Ux
            }
          }
        }
        return new lz(px)
      }
      anyCategoryHasRedDots() {
        for (const xx in this.info)
          if (this.categoryHasRedDot(xx)) return !0;
        return !1
      }
      doesCategoryExist(xx) {
        return !(0, Rg.P)(this.info[xx])
      }
      categoryHasRedDot(xx) {
        return !0 === this.info[xx].redDot
      }
      updateCategoryRedDot(xx, px) {
        this.info[xx].redDot = px
      }
      doesItemExist(xx, px) {
        return this.doesCategoryExist(xx) && !(0, Rg.P)(this.info[xx].items[px])
      }
      itemHasRedDot(xx, px) {
        return !0 === this.info[xx].items[px].redDot
      }
      updateItemRedDot(xx, px, gx) {
        this.info[xx].items[px].redDot = gx
      }
      shallowCopy() {
        return new lz(this.info)
      }
    }

    function Iz(xx, px) {
      return `${xx}\x1f${px}`
    }

    function cz(xx, px, gx) {
      const Zx = lz.fromShopInfo(xx);
      for (const Fx in xx) {
        var Px;
        if (gx.doesCategoryExist(Fx)) {
          (null === (Px = px[Fx]) || void 0 === Px ? void 0 : Px.redDot) === xx[Fx].redDot && Zx.updateCategoryRedDot(Fx, gx.categoryHasRedDot(Fx));
          for (const Px in xx[Fx].items) {
            var Ux, bx;
            gx.doesItemExist(Fx, Px) && ((null === (Ux = px[Fx]) || void 0 === Ux || null === (bx = Ux.items[Px]) || void 0 === bx ? void 0 : bx.redDot) === xx[Fx].items[Px].redDot && Zx.updateItemRedDot(Fx, Px, gx.itemHasRedDot(Fx, Px)))
          }
        }
      }
      return Zx
    }

    function vz(xx, px, gx, Zx, Px) {
      if (null !== px && !Zx) return px;
      if (null === gx || !xx[gx] || Px && !Zx) {
        const px = (0, Qf.k)(xx);
        return px.length > 0 ? px[0] : null
      }
      return gx
    }

    function dz(xx, px, gx) {
      if ((0, Rg.P)(xx) || 0 === Object.keys(xx).length) return {
        shopInfo: {},
        redDotInfo: lz.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: Zx,
        autoSelectCategory: Px
      } = function(xx) {
        const px = yx.siteUsedData[yx.siteUsed].adConfig.showRewardedAds,
          gx = {};
        let Zx = null;
        for (const Px in xx) {
          const Ux = xx[Px],
            bx = {};
          let Fx = !1;
          for (const xx in Ux.items) {
            const gx = Ux.items[xx];
            (0, eb.m)(gx, px) && (bx[xx] = gx, Fx = !0)
          }
          Fx && (gx[Px] = {
            ...Ux,
            items: bx
          }, !0 === Ux.autoSelectCategory && (Zx = Px))
        }
        return {
          shopInfo: gx,
          autoSelectCategory: Zx
        }
      }(xx);
      return {
        shopInfo: Zx,
        redDotInfo: cz(Zx, px.shopInfo, px.redDotInfo),
        selectedCategoryKey: vz(Zx, Px, px.selectedCategoryKey, gx, (0, Qf.l)(Zx) && !(0, Qf.l)(px.shopInfo))
      }
    }

    function Yz(xx, px, gx, Zx, Px) {
      const Ux = {},
        bx = (xx, px, bx, Fx) => {
          var fx, zx;
          const kx = Iz(xx, px),
            sx = null !== (fx = gx[kx]) && void 0 !== fx ? fx : gx[px];
          if (null !== (zx = Fx.userInput) && void 0 !== zx && zx.type) switch (Fx.userInput.type) {
            case "dropdown": {
              var ax;
              const xx = !sx || !Fx.userInput.dropdownOptions.some((xx => (0, eb.i)(xx) === sx)),
                px = Fx.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === bx || void 0 === bx || null === (ax = bx.userInput) || void 0 === ax ? void 0 : ax.type) || JSON.stringify(bx.userInput.dropdownOptions) !== JSON.stringify(Fx.userInput.dropdownOptions)),
                gx = Fx.userInput,
                Zx = !(0, Rg.P)(gx.initialValue) && gx.dropdownOptions.some((xx => (0, eb.i)(xx) === gx.initialValue));
              var wx;
              if (xx || px)
                if (Zx) Ux[kx] = null !== (wx = Fx.userInput.initialValue) && void 0 !== wx ? wx : null;
                else Fx.userInput.dropdownOptions.length > 0 ? Ux[kx] = (0, eb.i)(Fx.userInput.dropdownOptions[0]) : Ux[kx] = null;
              else Ux[kx] = sx;
              return
            }
            case "text":
            case "number":
              var Nx, lx, Ix;
              if ((null === bx || void 0 === bx ? void 0 : bx.userInput) !== Fx.userInput) Ux[kx] = null !== (Nx = null !== (lx = Fx.userInput.initialValue) && void 0 !== lx ? lx : sx) && void 0 !== Nx ? Nx : "";
              else Ux[kx] = null !== (Ix = null !== sx && void 0 !== sx ? sx : Fx.userInput.initialValue) && void 0 !== Ix ? Ix : "";
              return;
            case "color":
              var cx, vx, dx;
              if ((null === bx || void 0 === bx ? void 0 : bx.userInput) !== Fx.userInput) Ux[kx] = null !== (cx = null !== (vx = Fx.userInput.initialValue) && void 0 !== vx ? vx : sx) && void 0 !== cx ? cx : "#000000";
              else Ux[kx] = null !== (dx = null !== sx && void 0 !== sx ? sx : Fx.userInput.initialValue) && void 0 !== dx ? dx : "#000000";
              return;
            case "player": {
              const xx = (0, eb.l)(Zx, Px, Fx.userInput);
              return void(sx && xx.includes(sx) ? Ux[kx] = sx : Ux[kx] = xx.length > 0 ? xx[0] : null)
            }
          }
        };
      for (const fx in xx)
        for (const gx in xx[fx].items) {
          var Fx;
          const Zx = xx[fx].items[gx];
          bx(fx, gx, null === (Fx = px[fx]) || void 0 === Fx ? void 0 : Fx.items[gx], Zx)
        }
      return Ux
    }
    const qz = (0, Zx.memo)((function(xx) {
      let {
        show: px
      } = xx;
      const gx = (0, cg.f)("players", Lz),
        Px = (0, cg.f)("players", Tz),
        Ux = (0, Gb.b)(),
        [Fx, fx] = (0, Zx.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: lz.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        sx = (0, Zx.useRef)(""),
        wx = (0, Zx.useRef)(null),
        lx = (0, Zx.useRef)(0),
        Ix = (0, Zx.useRef)(void 0),
        cx = (0, Zx.useRef)(null),
        vx = (0, Zx.useRef)(Fx),
        Yx = (0, Zx.useRef)(null),
        qx = (0, Zx.useRef)(!1),
        nx = Fx.redDotInfo.anyCategoryHasRedDots(),
        [ox, Lx] = (0, Zx.useState)(null),
        Tx = (0, Zx.useRef)(!1);
      let Cx = !1,
        Bx = 0,
        ex = 0;
      if (Fx.currencyAmounts) {
        for (const xx in Fx.currencyAmounts) {
          var Xx;
          const px = Fx.currencyAmounts[xx];
          px.hidden || (Bx++, (null === (Xx = px.subtext) || void 0 === Xx ? void 0 : Xx.length) > 0 && ex++)
        }
        Cx = Bx + ex > 4
      }(0, Zx.useEffect)((() => {
        Ag.m.Ak("showShopIconRedDot", nx, !0)
      }), [nx]), (0, Zx.useEffect)((() => {
        hx.gameBridge.send("setShopOpen", px), px || (clearTimeout(Ix.current), fx((xx => xx.awaitingPurchase ? {
          ...xx,
          awaitingPurchase: !1
        } : xx)))
      }), [px]), (0, Zx.useEffect)((() => () => {
        hx.gameBridge.send("setShopOpen", !1), clearTimeout(Ix.current)
      }), []), (0, Zx.useEffect)((() => {
        var xx;
        vx.current = Fx, (0, tf.e)((null !== (xx = Yx.current) && void 0 !== xx ? xx : Fx).shopInfo, Fx.currencyAmounts)
      }), [Fx]), (0, Zx.useEffect)((() => {
        if (null === ox) return;
        return (0, Vb.d)("pointerdown", (xx => {
          const px = xx.target;
          null !== px && void 0 !== px && px.closest(".ShopItem") || Lx(null)
        }))
      }), [ox]);
      const yx = xx => {
          fx((px => ({
            ...px,
            ...xx
          })))
        },
        Dx = xx => {
          var px;
          clearTimeout(null === (px = Fx.onBoughtInfo) || void 0 === px ? void 0 : px.timeout);
          const gx = setTimeout((() => {
            yx({
              onBoughtInfo: null
            })
          }), ub.b);
          sx.current = xx, yx({
            onBoughtInfo: {
              text: xx,
              timeout: gx,
              categoryKey: wx.current
            }
          })
        },
        Jx = xx => {
          const px = dz(xx, Fx, !0);
          return (0 === Object.keys(px.shopInfo).length || qx.current && !(0, Qf.l)(px.shopInfo)) && Hx.e.set({
            openEverythingMenuName: null
          }), {
            ...px,
            userInputsPerItem: Yz(px.shopInfo, Fx.shopInfo, Fx.userInputsPerItem, gx, Px)
          }
        },
        Qx = () => {
          var xx;
          return null !== (xx = Yx.current) && void 0 !== xx ? xx : Fx
        },
        Kx = xx => {
          const px = Qx(),
            gx = dz(xx, px, !1);
          Yx.current = gx, (0, tf.e)(gx.shopInfo, vx.current.currencyAmounts);
          const Zx = gx.redDotInfo.anyCategoryHasRedDots();
          Zx !== px.redDotInfo.anyCategoryHasRedDots() && Ag.m.Ak("showShopIconRedDot", Zx, !0)
        },
        Wx = () => {
          const xx = Yx.current;
          null !== xx && (Yx.current = null, fx((px => {
            const Zx = Yz(xx.shopInfo, px.shopInfo, px.userInputsPerItem, gx, Px);
            return {
              ...px,
              ...xx,
              userInputsPerItem: Zx
            }
          })))
        },
        tx = (xx, px, gx) => {
          const Zx = Fx.selectedCategoryKey,
            Px = Iz(Zx, xx),
            Ux = null !== gx && void 0 !== gx ? gx : Fx.userInputsPerItem[Px],
            bx = {
              categoryKey: Zx,
              itemKey: xx,
              userInput: Ux
            };
          if (wx.current = Zx, px.isRewardedAd) {
            if (Date.now() - lx.current < 5e3) return;
            (0, Rp.R)((() => {
              var gx, Zx, Ux;
              console.log("bought rewarded ad");
              const Fx = Yx.current,
                fx = (null !== Fx && void 0 !== Fx ? Fx : vx.current).shopInfo,
                zx = bx.categoryKey ? null === (gx = fx[bx.categoryKey]) || void 0 === gx ? void 0 : gx.items[xx] : null;
              if (!zx || !zx.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (Zx = px.userInput) || void 0 === Zx ? void 0 : Zx.type) === (null === zx || void 0 === zx || null === (Ux = zx.userInput) || void 0 === Ux ? void 0 : Ux.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: kx,
                userInputsPerItem: sx
              } = vx.current, ax = Mx.current;
              bx.userInput = (null === Fx ? sx : Yz(Fx.shopInfo, kx, sx, ax.playerIds, ax.localPlayerId))[Px], hx.gameBridge.send("buyShopItem", bx), px.onBoughtMessage && Dx(px.onBoughtMessage)
            })), lx.current = Date.now()
          } else {
            hx.gameBridge.send("buyShopItem", bx), yx({
              awaitingPurchase: !0
            }), clearTimeout(Ix.current), Ix.current = setTimeout((() => {
              cx.current = null, yx({
                awaitingPurchase: !1
              })
            }), 1e3);
            const xx = (0, eb.e)(px, Ux);
            if (cx.current = null, !isNaN(xx) && (0, ub.d)(Fx.currencyAmounts, px.currency)) {
              0 !== xx && (cx.current = {
                currency: px.currency,
                amountBefore: Fx.currencyAmounts[px.currency].amount
              });
              const gx = {
                ...Fx.currencyAmounts
              };
              gx[px.currency].amount -= xx, yx({
                currencyAmounts: gx
              })
            }
            px.onBoughtMessage && Dx(px.onBoughtMessage)
          }
        },
        Ox = (xx, px) => {
          if (null === px || !xx.shopInfo[px]) return xx;
          let gx = xx.redDotInfo;
          return gx.categoryHasRedDot(px) && (gx.updateCategoryRedDot(px, !1), gx = gx.shallowCopy()), {
            ...xx,
            selectedCategoryKey: px,
            redDotInfo: gx
          }
        },
        Vx = xx => {
          Wx(), fx((px => Ox(px, xx)))
        };
      (0, Lg.g)(Mb.i, (() => {
        Wx(), fx((xx => {
          const px = (0, Mb.l)((0, Qf.k)(xx.shopInfo), xx.selectedCategoryKey, (px => (0, Mb.g)(xx.shopInfo[px].items)));
          return px === xx.selectedCategoryKey ? xx : Ox(xx, px)
        }))
      })), (0, Lg.g)("showShopFromServer", (xx => {
        let {
          toggle: gx,
          SU: Zx
        } = xx;
        const Px = 0 !== Object.keys(Qx().shopInfo).length;
        Zx && Vx(Zx), !Px || gx && px ? Hx.e.set({
          openEverythingMenuName: null
        }) : Hx.e.set({
          openEverythingMenuName: Ap.k.SHOP
        })
      })), (0, Lg.g)(ub.h, (xx => {
        Vx(xx), Hx.e.set({
          openEverythingMenuName: Ap.k.SHOP
        })
      })), (0, Lg.g)("closeShopOnDamaged", (() => {
        px && Hx.e.set({
          openEverythingMenuName: null
        })
      })), (0, Lg.g)("overShopInfo", (xx => {
        Dx(xx)
      })), (0, dx.m)("currencyAmounts", (xx => {
        var px;
        const gx = cx.current;
        gx && (null === xx || void 0 === xx || null === (px = xx[gx.currency]) || void 0 === px ? void 0 : px.amount) === gx.amountBefore ? yx({
          currencyAmounts: xx
        }) : (cx.current = null, yx({
          currencyAmounts: xx,
          awaitingPurchase: !1
        }))
      })), (0, dx.m)("shopInfo", (xx => {
        px ? yx({
          ...Jx(xx),
          awaitingPurchase: !1
        }) : Kx(xx)
      })), (0, Zx.useLayoutEffect)((() => {
        px && (qx.current = (0, Qf.l)(Qx().shopInfo), Wx())
      }), [px]);
      const Mx = (0, Zx.useRef)({
        playerIds: gx,
        localPlayerId: Px
      });
      (0, Zx.useEffect)((() => {
        Mx.current.playerIds === gx && Mx.current.localPlayerId === Px || (Mx.current = {
          playerIds: gx,
          localPlayerId: Px
        }, px ? fx((xx => {
          const px = Jx(xx.shopInfo);
          return {
            ...xx,
            ...px
          }
        })) : Kx(Qx().shopInfo))
      }), [gx, Px]);
      const Gx = Fx.selectedCategoryKey,
        Sx = (0, rF.g)(),
        ix = (xx, px) => (0, ub.c)(Fx.currencyAmounts, xx, px),
        rx = (xx, px) => {
          var gx, Zx, Px;
          const Ux = Iz(Gx, xx),
            fx = Fx.shopInfo[Gx].items[xx],
            sx = Sx ? fx : function(xx) {
              var px, gx, Zx, Px, Ux;
              const bx = xx.ifHyperRankUnsold;
              if (!bx) return xx;
              return {
                ...xx,
                canBuy: null !== (px = bx.canBuy) && void 0 !== px ? px : xx.canBuy,
                buyButtonText: null !== (gx = bx.buyButtonText) && void 0 !== gx ? gx : xx.buyButtonText,
                customTitle: null !== (Zx = bx.customTitle) && void 0 !== Zx ? Zx : xx.customTitle,
                description: null !== (Px = bx.description) && void 0 !== Px ? Px : xx.description,
                hidden: null !== (Ux = bx.hidden) && void 0 !== Ux ? Ux : xx.hidden
              }
            }(fx);
          if (sx.hidden) return null;
          const wx = Fx.userInputsPerItem[Ux],
            Nx = (0, eb.e)(sx, wx),
            lx = ix(sx, Nx),
            Ix = sx.enchant,
            cx = Ix ? (0, ux.yb)(null !== (gx = sx.customTitle) && void 0 !== gx ? gx : xx, {
              colour: ux.qb[Ix.tier]
            }) : null !== (Zx = sx.customTitle) && void 0 !== Zx ? Zx : xx,
            vx = px => {
              const gx = null !== px && void 0 !== px ? px : wx,
                Zx = void 0 !== px ? (0, eb.e)(sx, px) : Nx;
              ix(sx, Zx) && null !== gx && tx(xx, sx, px);
              let Px = Fx.redDotInfo;
              Px.itemHasRedDot(Gx, xx) && (Px.updateItemRedDot(Gx, xx, !1), Px = Px.shallowCopy()), yx({
                redDotInfo: Px
              })
            };
          return sx.hyperRankOffer && !sx.userInput ? (0, ax.jsx)(tb.e, {
            title: cx,
            buttonText: sx.buyButtonText,
            onClick: () => {
              vx()
            }
          }, Ux) : (0, ax.jsxs)("div", {
            className: bx()("ShopItem", {
              ShopItemNoInput: !sx.userInput,
              ShopItemNoInputCanBuy: !sx.userInput && lx,
              ShopItemNoInputSelected: sx.isSelected,
              ShopItemEnchant: !!Ix
            }),
            "data-pad-focusable": !sx.userInput || void 0,
            "data-pad-unavailable": !sx.userInput && !lx || void 0,
            "data-pad-repeat": null !== (Px = (0, Mb.b)(sx)) && void 0 !== Px ? Px : void 0,
            "data-pad-repeat-wait": Fx.awaitingPurchase || void 0,
            onClick: () => {
              if (Ix && Tx.current) {
                if (ox !== Ux) return void Lx(Ux);
                Lx(null)
              }
              sx.userInput || vx()
            },
            onPointerDown: xx => {
              Ix && (Tx.current = (0, yb.r)(xx))
            },
            onPointerEnter: xx => {
              Ix && !(0, yb.r)(xx) && Lx(Ux)
            },
            onPointerLeave: xx => {
              Ix && !(0, yb.r)(xx) && Lx((xx => xx === Ux ? null : xx))
            },
            style: {
              zIndex: Object.keys(Fx.shopInfo[Gx].items).length - px
            },
            children: [Fx.redDotInfo.itemHasRedDot(Gx, xx) && (0, ax.jsx)(zx.b, {
              top: "-6px",
              right: "-6px"
            }), sx.badge && (0, ax.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, ax.jsx)("div", {
                className: bx()("ShopBadgeMain", sx.badge.type),
                children: (0, ax.jsx)(Wb.e, {
                  text: sx.badge.text
                })
              })
            }), (0, ax.jsx)("div", {
              className: "ShopItemLeft",
              children: sx.image && (0, ax.jsx)(Qb, {
                item: sx,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, ax.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, ax.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, ax.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, ax.jsx)(Wb.e, {
                    text: cx
                  })
                }), (0, ax.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, ax.jsx)(Wb.e, {
                    text: sx.description
                  })
                })]
              }), sx.userInput && (0, ax.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: xx => {
                  xx.stopPropagation()
                },
                children: [(0, ax.jsx)(nz, {
                  item: sx,
                  currInput: wx,
                  updateInput: px => {
                    ((xx, px, gx) => {
                      const Zx = Iz(xx, px),
                        Px = {
                          ...Fx.userInputsPerItem
                        };
                      Px[Zx] = gx, yx({
                        userInputsPerItem: Px
                      })
                    })(Gx, xx, px)
                  },
                  onSubmit: xx => {
                    vx(xx)
                  }
                }), ("dropdown" !== sx.userInput.type || !sx.userInput.autoSubmit) && (0, ax.jsx)(kx.g, {
                  className: "ItemCostButton",
                  disabled: !lx && null !== wx,
                  onClick: () => {
                    vx()
                  },
                  children: (0, ax.jsx)(hz, {
                    item: sx,
                    cost: Nx,
                    currencyAmounts: Fx.currencyAmounts
                  })
                })]
              })]
            }), !sx.userInput && (0, ax.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, ax.jsx)(hz, {
                item: sx,
                cost: Nx,
                currencyAmounts: Fx.currencyAmounts
              })
            }), Ix && ox === Ux && (0, ax.jsxs)("div", {
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, ax.jsx)(Wb.e, {
                text: cx
              }), (0, ax.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, ax.jsx)(Wb.e, {
                  text: (0, Xb.c)("", Ix.enchantments, Ix.enchantmentData)
                })
              })]
            })]
          }, Ux)
        },
        mx = function(xx) {
          for (const px in xx)
            if (xx[px].smp) return !0;
          return !1
        }(Fx.shopInfo),
        Ex = zF(Fx.shopInfo, Gx),
        jx = function(xx, px) {
          var gx;
          return !!px && !(null === (gx = xx[px]) || void 0 === gx || !gx.loadout)
        }(Fx.shopInfo, Gx),
        Rx = () => {
          (0, Sb.i)({
            page: (0, Sb.e)(),
            source: "shop"
          })
        },
        Ax = (0, Qf.l)(Fx.shopInfo),
        xp = Ax && px,
        pp = () => {
          var xx, gx;
          return (0, ax.jsxs)(ax.Fragment, {
            children: [(null === (xx = Fx.shopInfo[Gx]) || void 0 === xx ? void 0 : xx.description) && (0, ax.jsx)("div", {
              className: "ShopCategoryDescription",
              children: (0, ax.jsx)(Wb.e, {
                text: Fx.shopInfo[Gx].description
              })
            }), px && (0, ax.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, ub.k)(null === (gx = Fx.shopInfo[Gx]) || void 0 === gx ? void 0 : gx.items).map(((xx, px) => rx(xx, px)))
            })]
          })
        },
        gp = (0, ax.jsx)("div", {
          className: bx()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== Fx.onBoughtInfo
          }),
          children: (0, ax.jsx)(Wb.e, {
            text: sx.current
          })
        });
      return (0, ax.jsxs)(Hb.e, {
        className: bx()("Menu ShopBody", {
          ShopBodyBedwars: xp
        }),
        show: px,
        children: [xp && Fx.shopInfo[Gx] && (0, ax.jsx)(wz, {
          shopInfo: Fx.shopInfo,
          selectedCategoryKey: Gx,
          selectCategory: Vx,
          buy: tx,
          canAfford: ix,
          currencyAmounts: Fx.currencyAmounts,
          awaitingPurchase: Fx.awaitingPurchase,
          message: gp,
          renderCategoryRows: pp,
          manageLobby: Ux ? Rx : null
        }), 0 !== Object.keys(Fx.shopInfo).length && !Ax && (0, ax.jsxs)(ax.Fragment, {
          children: [(0, ax.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, ax.jsx)(Nx, {
              items: sf(Fx.shopInfo).map((xx => {
                var px;
                return xx === ff ? {
                  id: xx,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: xx,
                  title: null !== (px = Fx.shopInfo[xx].customTitle) && void 0 !== px ? px : xx,
                  redDot: Fx.redDotInfo.categoryHasRedDot(xx)
                }
              })),
              link: Ux ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: Rx
              } : void 0,
              selectedItemId: jx ? ff : Gx,
              onClick: xx => {
                xx !== ff ? Vx(xx) : jx || Vx(zf(Fx.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, Mb.d)(Gx)
            }), (0, ax.jsx)("div", {
              className: "MenuSideBarFooter",
              children: Fx.currencyAmounts && Object.keys(Fx.currencyAmounts).map((xx => {
                const gx = Fx.currencyAmounts[xx];
                return gx.hidden ? null : (0, ax.jsx)(Nz, {
                  currency: xx,
                  info: gx,
                  smaller: Cx,
                  show: px
                }, xx)
              }))
            })]
          }), (0, ax.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [mx && (0, ax.jsx)(Uf, {
              show: px,
              shopInfo: Fx.shopInfo,
              selectedCategoryKey: Gx,
              buy: (xx, px, gx) => {
                tx(xx, px, gx)
              },
              canAfford: ix,
              message: Fx.onBoughtInfo
            }), jx && px && (0, ax.jsxs)(ax.Fragment, {
              children: [gp, (0, ax.jsx)(Tf, {
                shopInfo: Fx.shopInfo,
                selectedCategoryKey: Gx,
                selectCategory: Vx,
                buy: tx,
                canAfford: ix,
                currencyAmounts: Fx.currencyAmounts
              })]
            }), null === Ex && !jx && (0, ax.jsxs)(ax.Fragment, {
              children: [gp, (0, ax.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, ax.jsx)("div", {
                  className: "ShopItemsInner",
                  children: pp()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function hz(xx) {
      let {
        item: px,
        cost: gx,
        currencyAmounts: Zx
      } = xx;
      const Px = !isNaN(gx) && 0 !== gx && (0, ub.d)(Zx, px.currency);
      let Ux = null;
      return px.buyButtonText ? Ux = px.buyButtonText : Px ? (Ux = gx, px.sell && (Ux = -1 * gx), Ux = Ux.toString()) : 0 === gx ? Ux = "Free" : px.isRewardedAd && (Ux = "Watch ad"), (0, Rg.P)(Ux) || " " === Ux ? null : (0, ax.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [Px && (0, ax.jsx)("div", {
          style: {
            color: Zx[px.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, ax.jsx)(Yf, {
            iconName: Zx[px.currency].icon
          })
        }), (0, ax.jsx)("div", {
          className: "BuyItemCost",
          children: (0, ax.jsx)(Wb.e, {
            text: Ux
          })
        })]
      })
    }

    function nz(xx) {
      let {
        item: px,
        currInput: gx,
        updateInput: Px,
        onSubmit: Ux
      } = xx;
      const {
        t: bx
      } = (0, fx.D)(), Fx = (0, Zx.useRef)(null);
      if ((0, Zx.useEffect)((() => {
          const xx = Fx.current;
          xx && xx.value !== gx && document.activeElement !== xx && (xx.value = null !== gx && void 0 !== gx ? gx : "")
        }), [gx]), !px.userInput) return null;
      let zx = px.userInput;
      if (qx.featureFlags.sanitizeShopInput && "text" === px.userInput.type && (zx = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === zx.type || "number" === zx.type) {
        var kx, sx;
        console.assert(void 0 !== gx, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(px)}`);
        const xx = "text" === zx.type && zx.wordCharsOnly;
        return (0, ax.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, ax.jsx)(Lx.d, {
            className: "ShopItemUserInputText",
            placeholderText: bx(zx.placeholderText),
            defaultValue: gx,
            domRef: Fx,
            onValueChange: (px, gx) => {
              !0 === xx && (px = (0, UU.kb)(px)), Fx.current.value = px, Px(px)
            },
            onEnter: Ux,
            type: zx.type
          }, (null !== (kx = zx.initialValue) && void 0 !== kx ? kx : "") + (null !== (sx = zx.placeholderText) && void 0 !== sx ? sx : ""))
        })
      }
      if ("dropdown" === zx.type) {
        console.assert(void 0 !== gx, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(px)}`);
        const xx = zx.autoSubmit;
        return (0, ax.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, ax.jsx)(lg.e, {
            revealOnOpen: !0,
            options: zx.dropdownOptions.map((xx => (0, eb.i)(xx))),
            value: gx,
            onChange: px => {
              let {
                value: gx
              } = px;
              Px(gx), xx && Ux(gx)
            }
          })
        })
      }
      return "player" === zx.type ? (0, ax.jsx)(oz, {
        userInput: zx,
        currInput: gx,
        updateInput: Px
      }) : "color" === zx.type ? (0, ax.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, ax.jsx)("input", {
          type: "color",
          value: gx,
          onChange: xx => {
            Px(xx.target.value)
          }
        })
      }) : null
    }

    function oz(xx) {
      let {
        userInput: px,
        currInput: gx,
        updateInput: Zx
      } = xx;
      const Px = (0, cg.g)("players"),
        Ux = (0, cg.g)("hiddenPlayerNames"),
        bx = (0, eb.l)(Px.ids, Px.localId, px);
      return (0, ax.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, ax.jsx)(lg.e, {
          revealOnOpen: !0,
          options: bx.map((xx => {
            const {
              name: px
            } = Px.byId[xx];
            return {
              value: xx,
              label: null === px ? "" : (0, Ob.e)(px, Ux)
            }
          })),
          value: gx,
          onChange: xx => {
            let {
              value: px
            } = xx;
            Zx(px)
          }
        })
      })
    }

    function Lz(xx) {
      let {
        ids: px
      } = xx;
      return px
    }

    function Tz(xx) {
      let {
        localId: px
      } = xx;
      return px
    }
    var Cz = gx(1980);
    const Hz = (0, gx(1727).j)((xx => xx.PadLobbyShortcuts)),
      Bz = (0, Zx.lazy)((() => Promise.resolve().then((() => gx(6285))).then((xx => ({
        default: xx.Lobbyleaderboard
      }))))),
      ez = (0, Zx.lazy)((() => gx.e(288).then((() => gx(45145))).then((xx => ({
        default: xx.LobbyManageView
      })))));

    function Xz(xx) {
      let {
        show: px
      } = xx;
      return px ? (0, ax.jsx)(yz, {}) : null
    }

    function yz() {
      const xx = (0, Gb.b)();
      return (0, ax.jsxs)(ax.Fragment, {
        children: [(0, ax.jsx)(Hz, {}), (0, ax.jsxs)(Zx.Suspense, {
          fallback: (0, ax.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, ax.jsx)(Tx.e, {})
          }),
          children: [xx && (0, ax.jsx)(ez, {
            leaderboard: (0, ax.jsx)(Bz, {})
          }), !xx && (0, ax.jsx)(Bz, {})]
        })]
      })
    }
    gx(4227);
    var Dz = gx(1883),
      Jz = gx(3802),
      Qz = gx(4244),
      Kz = gx(1777),
      Wz = gx(4328),
      tz = gx(4251),
      Oz = gx(4511),
      Vz = gx(2960),
      Mz = gx(4630),
      Gz = gx(2955),
      Sz = gx(6294),
      uz = gx(943),
      iz = gx(4465);
    const rz = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var mz = gx(2866),
      Ez = gx(4617),
      jz = gx(4632),
      Rz = gx(4604),
      Az = gx(1894),
      xk = gx(5659),
      pk = gx(5133),
      gk = gx(4807);

    function Zk(xx) {
      let {
        wearer: px
      } = xx;
      return (0, ax.jsx)(gk.d, {
        className: "HyperRankShowcase",
        wearer: px,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var Pk = gx(4577),
      Uk = gx(2884);
    const bk = gx.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function Fk() {
      (0, Uk.j)(bk, {
        lowPriority: !1
      })
    }

    function fk() {
      const {
        t: xx
      } = (0, fx.D)(), [px, gx] = (0, Zx.useState)("starting"), Px = (0, Zx.useRef)(null), Ux = (0, Hg.c)(), bx = (0, Zx.useRef)(null), zx = (0, Zx.useCallback)((() => {
        const xx = Px.current;
        null !== xx.error && xx.load();
        const px = xx.play();
        bx.current = px, px.catch((xx => {
          (0, xk.e)("Failed to play Super Rank video", xx), Ux.current && bx.current === px && gx("failed")
        }))
      }), [Ux]);
      return (0, Zx.useEffect)((() => {
        const xx = Px.current;
        let px;

        function gx() {
          clearTimeout(px), px = setTimeout(zx, 3e3)
        }
        return zx(), xx.addEventListener("ended", gx), () => {
          clearTimeout(px), xx.removeEventListener("ended", gx)
        }
      }), [zx]), (0, ax.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, ax.jsx)("video", {
          ref: Px,
          src: `${jp.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: bk,
          muted: !0,
          playsInline: !0,
          controls: "playing" === px,
          onPlaying: () => {
            gx("playing")
          },
          onError: () => {
            gx("failed")
          }
        }), ("failed" === px || "loading" === px) && (0, ax.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, ax.jsx)(kx.g, {
            ariaLabel: xx("general:play"),
            loading: "loading" === px,
            onClick: () => {
              gx("loading"), zx()
            },
            touchPressOn: "pointerup",
            children: (0, ax.jsx)(Fx.b, {
              name: "play"
            })
          })
        })]
      })
    }

    function zk(xx) {
      let {
        tierId: px,
        wearer: gx,
        onBack: Zx,
        cta: Px,
        recipient: Ux,
        afterCta: Fx
      } = xx;
      const {
        t: zx
      } = (0, fx.D)(), sx = "hyper" === (0, rx.n)(px).look;
      return (0, ax.jsxs)("div", {
        className: bx()("StoreSuperRankDetail", {
          StoreHyperRankDetail: sx
        }),
        children: [(0, ax.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, ax.jsx)(kx.e, {
            className: "StoreDetailBackButton",
            onClick: Zx,
            padBack: !0,
            children: zx("general:back")
          }), (0, ax.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, ax.jsx)(rx.e, {
              tierId: px
            })
          }), Ux]
        }), (0, ax.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [sx && (0, ax.jsx)(Zk, {
            wearer: gx
          }), !sx && (0, ax.jsx)(fk, {}), (0, ax.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [sx && (0, ax.jsx)(Pk.b, {}), !sx && (0, ax.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, ax.jsx)(pk.d, {
                tierId: px
              })
            }), (0, ax.jsxs)("div", {
              className: "StoreTileActions",
              children: [Px, Fx]
            })]
          })]
        })]
      })
    }

    function kk() {
      const {
        t: xx
      } = (0, fx.D)();
      return (0, ax.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, ax.jsxs)("li", {
          children: [(0, ax.jsx)(Fx.b, {
            name: "check"
          }), (0, ax.jsx)(Rz.e, {
            text: xx("store:colourfulNames")
          })]
        }), (0, ax.jsxs)("li", {
          children: [(0, ax.jsx)(Fx.b, {
            name: "check"
          }), xx("store:perkCapes")]
        }), (0, ax.jsxs)("li", {
          children: [(0, ax.jsx)(Fx.b, {
            name: "check"
          }), xx("store:perkNoAdverts")]
        }), (0, ax.jsxs)("li", {
          children: [(0, ax.jsx)(Fx.b, {
            name: "check"
          }), xx("store:perkFriends", {
            count: (0, Vp.c)(["super"])
          })]
        })]
      })
    }

    function sk(xx, px) {
      return 1 === px ? xx("store:oneDayLeft") : xx("store:daysLeft", {
        days: px
      })
    }

    function ak(xx) {
      let {
        daysLeft: px,
        totalDays: gx,
        urgent: Zx
      } = xx;
      const {
        t: Px
      } = (0, fx.D)(), Ux = gx > 0 ? Math.min(1, Math.max(.03, px / gx)) : 1;
      return (0, ax.jsxs)("div", {
        className: bx()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: Zx
        }),
        children: [(0, ax.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: sk(Px, px)
        }), (0, ax.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, ax.jsx)("i", {
            style: {
              width: 100 * Ux + "%"
            }
          })
        })]
      })
    }

    function wk(xx) {
      var px;
      let {
        state: gx,
        urgent: Px,
        daysLeft: Ux,
        totalDays: Fx,
        recipientHasSuperRank: zx,
        busy: kx,
        highlight: sx,
        onOpen: wx,
        onAct: Nx,
        onNeedRecipient: lx,
        wearer: Ix,
        live: cx,
        portrait: vx
      } = xx;
      const {
        t: dx
      } = (0, fx.D)(), Yx = Date.now(), hx = (0, rx.u)(Yx), nx = "hyper" === hx.look, ox = nx ? void 0 : Fk, Lx = (0, Rz.k)(gx), Tx = (0, rx.w)(Yx), {
        days: Cx
      } = Tx.product, Hx = dx("store:recipientHasSuperRank", {
        giftDays: Cx
      }), Bx = null === (px = Kp("subscribed" === gx)) || void 0 === px ? void 0 : px.text, ex = nx && !Lx && "subscribed" !== gx && "pending" !== gx && (0, fp.subscriptionsSold)() && !(0, qx.isMobileApp)(), [Xx, yx] = (0, Zx.useState)(!0);
      return (0, ax.jsxs)("div", {
        className: bx()("StoreTile StoreSuperRankTile", {
          StoreTileGift: Lx,
          StoreSuperRankTileUrgent: "recharge" === gx && Px,
          StoreSuperRankTileWithChip: zx,
          StoreSuperRankTileGiftReady: "gift" === gx,
          StoreHyperRankTile: nx
        }),
        ...(0, Rz.j)(dx(hx.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: ox,
        onFocus: ox,
        onClick: wx,
        children: [nx && (0, ax.jsx)(gk.d, {
          className: "StoreHyperRankTileStage",
          wearer: Ix,
          active: cx,
          turnable: !0
        }), !nx && (0, ax.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${hx.artUrl})`
          }
        }), Lx && (0, ax.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, ax.jsxs)("div", {
          className: "StoreTileContent",
          children: [zx && (0, ax.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: Hx,
            children: Hx
          }), (0, ax.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, ax.jsx)(rx.e, {
              tierId: (0, mx.e)(Yx).id
            })
          }), Lx && (0, ax.jsx)("div", {
            className: "StoreTilePitch",
            children: dx("store:giftPitch", {
              days: Cx
            })
          }), "recharge" === gx && (0, ax.jsx)(ak, {
            daysLeft: Ux,
            totalDays: Fx,
            urgent: Px
          }), Bx && (0, ax.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, ax.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: Bx
            })
          }), nx && (0, ax.jsx)(Pk.c, {
            portrait: vx
          }), !nx && (0, ax.jsx)(kk, {}), (0, ax.jsxs)("div", {
            className: "StoreTileActions",
            children: [ex && (0, ax.jsx)(tp.b, {
              onOfferedChange: yx
            }), (0, Az.g)(Tx.product.tierId, Yx) && (0, ax.jsx)(Rz.f, {
              state: gx,
              item: "superRank",
              price: Tx.price,
              busy: kx,
              highlight: sx,
              quiet: ex && Xx,
              onAct: Nx,
              onNeedRecipient: lx
            }), "needsRecipient" === gx && (0, ax.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: dx("store:pickRecipientFirst")
            }), "recharge" === gx && Px && (0, ax.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === Ux ? dx("store:endsInOneDay") : dx("store:endsInDays", {
                days: Ux
              })
            })]
          })]
        })]
      })
    }
    var Nk = gx(1878),
      lk = gx(1794),
      Ik = gx(4553);

    function ck() {
      return (0, ax.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var vk = gx(1785),
      dk = gx(1887),
      Yk = gx(37004),
      qk = gx(4364);

    function hk(xx) {
      let {
        character: px,
        drawn: gx,
        onDrawn: Px
      } = xx;
      const Ux = (0, Zx.useRef)(null),
        Fx = (0, Yk.d)(px);
      return (0, ax.jsx)("div", {
        className: bx()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: gx
        }),
        children: (0, ax.jsx)(Zx.Suspense, {
          fallback: null,
          children: (0, ax.jsx)(qk.e, {
            ref: Ux,
            framing: "store",
            turntableFromYaw: gx ? Fx.yaw : null,
            onReady: () => {
              var xx, gx;
              null === (xx = Ux.current) || void 0 === xx || xx.setOrbit(Fx), null === (gx = Ux.current) || void 0 === gx || gx.setAllCosmetics(dk.d[px].cosmetics)
            },
            onDrawn: Px
          })
        })
      })
    }
    var nk = gx(4430),
      Lk = gx(4436),
      Tk = gx(4443);
    const Ck = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      Hk = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function Bk(xx) {
      var px;
      let {
        tile: gx,
        seasonPass: Px,
        canGoLive: Ux,
        live: zx,
        busy: kx,
        highlight: sx,
        onLiveStart: wx,
        onLiveEnd: Nx,
        onOpen: lx,
        onAct: Ix,
        onNeedRecipient: cx
      } = xx;
      const {
        t: vx
      } = (0, fx.D)(), {
        pack: dx,
        state: Yx
      } = gx, qx = Dz.c[dx], hx = (0, Dz.e)(dx), nx = (0, mz.o)(dx), ox = Wz.l[nx], Lx = Hk.has(nx), {
        tier: Tx
      } = qx, Cx = (0, Tk.f)(dx), Hx = "legendary" === Tx || "mythic" === Tx || "ultra" === Tx, Bx = (0, Zx.useRef)(null);
      (0, vk.d)(Bx, "epic" === Tx || Hx || Lx);
      const [ex, Xx] = (0, Zx.useState)(!1);
      return !zx && ex && Xx(!1), (0, ax.jsxs)("div", {
        ref: Bx,
        className: bx()("StoreCharacterCard", Ck[Tx], {
          StoreCharacterCardOwned: "owned" === Yx || "recipientOwns" === Yx,
          StoreCharacterCardGift: (0, Rz.k)(Yx),
          StoreCharacterCardItem: void 0 === hx
        }),
        onPointerMove: xx => {
          "mouse" !== xx.pointerType || 0 === xx.movementX && 0 === xx.movementY || !Ux || zx || void 0 === hx || wx()
        },
        onPointerLeave: Nx,
        children: [(0, ax.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: ox && (0, ax.jsx)(ox, {
            simple: !0
          })
        }), Hx && (0, ax.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, ax.jsxs)(tx.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, Nk.f)({
            kind: "pack",
            pack: dx
          }, Date.now()),
          "data-store-item": dx,
          onClick: xx => {
            (0, lk.d)(xx) && (xx.preventDefault(), lx())
          },
          children: [(0, ax.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, ax.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, ax.jsx)("div", {
              className: bx()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: ex
              }),
              style: {
                backgroundImage: `url(${(0,mz.y)(dx)})`
              }
            }), zx && void 0 !== hx && (0, ax.jsx)(hk, {
              character: hx,
              drawn: ex,
              onDrawn: () => {
                Xx(!0)
              }
            })]
          }), (0, ax.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (px = qx.displayName) && void 0 !== px ? px : dx
          }), (0, ax.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, ax.jsx)(nk.c, {
              tier: Tx
            }), Cx && (0, ax.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, ax.jsx)(Fx.b, {
                name: "film"
              }), vx("packPerks:badgeAnimated")]
            }), null !== Px && (0, Ik.M)(Px, dx) && (0, ax.jsx)("span", {
              className: "StoreTierLabel StoreCharacterInSeasonPass",
              children: vx("store:inBlockPass", {
                emoji: Px.emoji
              })
            })]
          })]
        }), (0, ax.jsx)("div", {
          className: "StoreCharacterScrim"
        }), Lx && (0, ax.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, ax.jsx)(ck, {})
        }), (0, ax.jsx)(Lk.d, {
          pack: dx,
          iconOnly: !0,
          className: bx()({
            PackAnimatedBadgeBelowOwned: "owned" === Yx
          })
        }), "owned" === Yx && (0, ax.jsx)("span", {
          className: "StoreCharacterOwned",
          title: vx("general:owned"),
          "aria-label": vx("general:owned"),
          children: (0, ax.jsx)(Fx.b, {
            name: "check"
          })
        }), (0, ax.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, ax.jsx)(Rz.f, {
            state: Yx,
            item: dx,
            price: (0, Jz.g)(dx),
            busy: kx,
            highlight: sx,
            onAct: Ix,
            onNeedRecipient: cx
          })
        })]
      })
    }

    function ek(xx) {
      let {
        tiles: px,
        busy: gx,
        highlightItem: Px,
        onOpen: Ux,
        onAct: bx,
        onNeedRecipient: Fx,
        livePack: fx,
        setLivePack: zx
      } = xx;
      const [kx] = (0, Zx.useState)(iz.n), sx = (0, Ib.c)(Date.now());
      return (0, ax.jsx)("div", {
        className: "StoreCharacterGrid",
        children: px.map((xx => (0, ax.jsx)(Bk, {
          tile: xx,
          seasonPass: sx,
          canGoLive: !kx,
          live: fx === xx.pack,
          busy: gx,
          highlight: Px === xx.pack,
          onLiveStart: () => {
            zx(xx.pack)
          },
          onLiveEnd: () => {
            zx((px => px === xx.pack ? null : px))
          },
          onOpen: () => {
            Ux(xx.pack)
          },
          onAct: () => {
            bx(xx.pack)
          },
          onNeedRecipient: Fx
        }, xx.pack)))
      })
    }
    var Xk = gx(37024);

    function yk(xx) {
      let {
        title: px
      } = xx;
      return (0, ax.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, ax.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: px
        })
      })
    }

    function Dk(xx) {
      let {
        mountAtOnce: px,
        children: gx
      } = xx;
      const Px = (0, Zx.useRef)(null),
        [Ux, bx] = (0, Zx.useState)(px),
        Fx = (0, Xk.c)();
      return (0, Zx.useLayoutEffect)((() => {
        const xx = Px.current;
        xx && xx.getBoundingClientRect().top < xx.parentElement.getBoundingClientRect().bottom && bx(!0)
      }), []), Ux || Fx ? (0, ax.jsx)(ax.Fragment, {
        children: gx
      }) : (0, ax.jsx)("div", {
        ref: Px
      })
    }

    function Jk(xx) {
      let {
        layout: px,
        mountAtOnce: gx,
        bundleGift: Px,
        superRankTotalDays: Ux,
        busy: bx,
        highlightItem: Fx,
        onOpen: zx,
        onAct: kx,
        onNeedRecipient: sx,
        dailyDropTile: wx,
        dealBanner: Nx,
        rankWearer: lx,
        portrait: Ix
      } = xx;
      const {
        t: cx
      } = (0, fx.D)(), vx = px.packs.filter((xx => void 0 === (0, Dz.e)(xx.pack) && !(0, Dz.k)(xx.pack))), dx = px.packs.filter((xx => void 0 !== (0, Dz.e)(xx.pack))), Yx = px.packs.filter((xx => (0, Dz.k)(xx.pack))), [qx, hx] = (0, Zx.useState)(null), nx = null === qx;
      return (0, ax.jsxs)(ax.Fragment, {
        children: [(0, ax.jsx)(ep.c, {
          className: "StoreSuperGems",
          gift: Px,
          highlightSku: Fx,
          leadingTile: wx,
          afterLeadingTile: Nx
        }), null !== px.superRank && (0, ax.jsxs)(ax.Fragment, {
          children: [(0, ax.jsx)(yk, {
            title: cx("store:rank")
          }), (0, ax.jsx)(wk, {
            state: px.superRank.state,
            urgent: px.superRank.urgent,
            daysLeft: px.superRankDaysLeft,
            totalDays: Ux,
            recipientHasSuperRank: px.recipientHasSuperRank,
            wearer: lx,
            live: nx,
            portrait: Ix,
            busy: bx,
            highlight: "superRank" === Fx,
            onOpen: () => {
              zx("superRank")
            },
            onAct: () => {
              kx("superRank")
            },
            onNeedRecipient: sx
          })]
        }), (0, ax.jsxs)(Dk, {
          mountAtOnce: gx,
          children: [(0, ax.jsx)(yk, {
            title: cx("store:bundles")
          }), (0, ax.jsx)("div", {
            className: "StorePackGrid",
            children: vx.map((xx => (0, ax.jsx)(Rz.b, {
              pack: xx.pack,
              state: xx.state,
              busy: bx,
              onOpen: () => {
                zx(xx.pack)
              },
              onAct: () => {
                kx(xx.pack)
              },
              onNeedRecipient: sx
            }, xx.pack)))
          }), (0, ax.jsxs)(Dk, {
            mountAtOnce: gx,
            children: [(0, ax.jsx)(yk, {
              title: cx("store:characters")
            }), (0, ax.jsx)(ek, {
              tiles: dx,
              busy: bx,
              highlightItem: Fx,
              onOpen: zx,
              onAct: kx,
              onNeedRecipient: sx,
              livePack: qx,
              setLivePack: hx
            }), Yx.length > 0 && (0, ax.jsxs)(ax.Fragment, {
              children: [(0, ax.jsx)(yk, {
                title: cx("store:premiumItems")
              }), (0, ax.jsx)(ek, {
                tiles: Yx,
                busy: bx,
                highlightItem: Fx,
                onOpen: zx,
                onAct: kx,
                onNeedRecipient: sx,
                livePack: qx,
                setLivePack: hx
              })]
            })]
          })]
        })]
      })
    }

    function Qk(xx) {
      let {
        giftName: px,
        onChooseRecipient: gx
      } = xx;
      const {
        t: Zx
      } = (0, fx.D)();
      return px ? (0, ax.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: Zx("store:giftFor", {
          name: px
        }),
        children: [Vz.b, " ", Zx("store:giftFor", {
          name: px
        })]
      }) : (0, ax.jsxs)("div", {
        ...(0, kx.$)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: gx,
        children: [Vz.b, " ", Zx("store:chooseRecipient")]
      })
    }

    function Kk(xx) {
      return (0, mx.b)(Date.now()) ? (0, ax.jsx)(tk, {
        ...xx
      }) : (0, ax.jsx)(Wk, {
        ...xx
      })
    }

    function Wk(xx) {
      let {
        state: px,
        wearer: gx,
        mode: Zx,
        giftName: Px,
        busy: Ux,
        highlight: bx,
        purchaseError: Fx,
        onBack: zx,
        onChooseRecipient: kx,
        onAct: sx
      } = xx;
      const {
        t: wx
      } = (0, fx.D)(), Nx = Kp("gift" !== Zx);
      return (0, ax.jsx)(zk, {
        tierId: ix.o.id,
        wearer: gx,
        onBack: zx,
        recipient: "gift" === Zx && (0, ax.jsx)(Qk, {
          giftName: Px,
          onChooseRecipient: kx
        }),
        cta: (0, ax.jsx)(Rz.f, {
          state: px,
          item: "superRank",
          price: (0, rx.w)(Date.now()).price,
          busy: Ux,
          highlight: bx,
          onAct: sx,
          onNeedRecipient: kx
        }),
        afterCta: (0, ax.jsxs)(ax.Fragment, {
          children: [Nx && (0, ax.jsx)("span", {
            className: "StoreTileNote",
            children: Nx.text
          }), (null === Nx || void 0 === Nx ? void 0 : Nx.manageUrl) && (0, ax.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: Nx.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: xx => {
              (0, hp.f)(xx, Nx.manageUrl)
            },
            children: wx("payments:manageSubscription")
          }), Fx && (0, ax.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: wx(Fx)
          })]
        })
      })
    }

    function tk(xx) {
      let {
        state: px,
        daysLeft: gx,
        wearer: Px,
        mode: Ux,
        giftName: bx,
        busy: Fx,
        highlight: zx,
        purchaseError: kx,
        onBack: sx,
        onChooseRecipient: wx,
        onAct: Nx
      } = xx;
      const {
        t: lx
      } = (0, fx.D)(), Ix = Date.now(), cx = "gift" !== Ux, vx = cx && "subscribed" === px, dx = cx && !vx && "pending" !== px && (0, fp.subscriptionsSold)(), [Yx, qx] = (0, Zx.useState)(!0);
      return (0, ax.jsx)(zk, {
        tierId: ix.d.id,
        wearer: Px,
        onBack: sx,
        recipient: !cx && (0, ax.jsx)(Qk, {
          giftName: bx,
          onChooseRecipient: wx
        }),
        cta: (0, ax.jsxs)(ax.Fragment, {
          children: ["recharge" === px && gx > 0 && (0, ax.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: sk(lx, gx)
          }), dx && (0, ax.jsx)(tp.b, {
            onOfferedChange: qx
          }), cx && (0, ax.jsx)(yp, {
            showing: !0
          }), !vx && (0, Az.g)(ix.d.id, Ix) && (0, ax.jsx)(Rz.f, {
            state: px,
            item: "superRank",
            price: (0, rx.w)(Ix).price,
            busy: Fx,
            highlight: zx,
            quiet: dx && Yx,
            onAct: Nx,
            onNeedRecipient: wx
          })]
        }),
        afterCta: kx && (0, ax.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: lx(kx)
        })
      })
    }
    var Ok = gx(4348);
    var Vk = gx(4126);

    function Mk(xx) {
      let {
        state: px,
        view: gx,
        claiming: Px,
        onOpen: Ux
      } = xx;
      const {
        t: Fx
      } = (0, fx.D)(), sx = (0, Zx.useRef)(null), wx = "ready" === gx.kind;
      return (0, vk.d)(sx, wx), (0, ax.jsxs)("div", {
        ref: sx,
        className: bx()("DailyDropTile", {
          DailyDropTileReady: wx
        }),
        children: [wx && (0, ax.jsx)(zx.b, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, ax.jsx)("div", {
          className: "DailyDropTileTitle",
          children: Fx("dailyDrop:name")
        }), (0, ax.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, ax.jsx)(Vk.c, {
            className: "DailyDropTileBlock"
          }), (0, ax.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, ax.jsx)("span", {
              children: Fx("dailyDrop:basicItems")
            }), " ", (0, ax.jsx)("span", {
              children: Fx("dailyDrop:collected", {
                count: px.collected.length,
                total: px.total
              })
            })]
          })]
        }), "ready" === gx.kind && (0, ax.jsx)(kx.p, {
          className: "DailyDropTileOpen",
          onClick: Ux,
          loading: Px,
          children: Fx("dailyDrop:open")
        }), "waiting" === gx.kind && (0, ax.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: Fx("dailyDrop:nextIn", {
            count: gx.hours
          })
        })]
      })
    }
    var Gk = gx(2935),
      Sk = gx(2679);
    const uk = Math.PI / 180;

    function ik(xx) {
      return xx / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function rk(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const Zx = (xx / (2 * Math.PI / gx) % gx + gx) % gx;
      let Px = null,
        Ux = 1 / 0;
      for (let bx = 0; bx < gx; bx++) {
        if (!px[bx]) continue;
        const xx = Math.abs(bx - Zx),
          Fx = Math.min(xx, gx - xx);
        Fx < Ux && (Px = bx, Ux = Fx)
      }
      return Px
    }

    function mk(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const Zx = rk(xx, px, gx);
      if (null === Zx) return xx;
      const Px = ik(Zx, gx) - xx;
      return xx + Px - 2 * Math.PI * Math.round(Px / (2 * Math.PI))
    }
    const Ek = 32;

    function jk(xx) {
      if (0 === xx.width || 0 === xx.height) return !0;
      const px = document.createElement("canvas");
      px.width = Ek, px.height = Ek;
      const gx = px.getContext("2d", {
        willReadFrequently: !0
      });
      if (!gx) return !0;
      gx.drawImage(xx, 0, 0, Ek, Ek);
      const {
        data: Zx
      } = gx.getImageData(0, 0, Ek, Ek);
      for (let Px = 3; Px < Zx.length; Px += 4)
        if (Zx[Px] > 0) return !1;
      return !0
    }

    function Rk(xx) {
      xx.width = 0, xx.height = 0
    }

    function Ak() {
      return "hidden" === document.visibilityState
    }
    async function xs(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (Ak() ? new Promise((xx => {
          const px = () => {
            Ak() || (document.removeEventListener("visibilitychange", px), xx())
          };
          document.addEventListener("visibilitychange", px)
        })) : Promise.resolve());
        const gx = Math.min(px(), 1e3);
        if (gx <= 0) return null;
        const Zx = await xx.captureFrame(gx);
        if (null !== Zx || !Ak()) return null !== Zx && jk(Zx) ? (Rk(Zx), null) : Zx
      }
    }
    async function ps(xx, px) {
      const gx = performance.now();
      let Zx = 0,
        Px = Ak() ? gx : null;
      const Ux = () => {
          Ak() ? Px ??= performance.now() : null !== Px && (Zx += performance.now() - Px, Px = null)
        },
        bx = () => {
          const xx = performance.now();
          return 3e3 - (xx - gx - Zx - (null === Px ? 0 : xx - Px))
        };
      document.addEventListener("visibilitychange", Ux);
      try {
        let gx = await xs(xx);
        for (; null === gx && px() && bx() > 0;) gx = await xs(xx, bx);
        return gx
      } finally {
        document.removeEventListener("visibilitychange", Ux)
      }
    }
    var gs = gx(3831);

    function Zs(xx) {
      let {
        cosmetics: px
      } = xx;
      return (0, ax.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, ax.jsx)(gs.c, {
          cosmetics: px
        })
      })
    }

    function Ps(xx) {
      let {
        worn: px,
        RP: gx,
        AP: Px,
        prompting: Ux,
        className: zx
      } = xx;
      const {
        t: kx
      } = (0, fx.D)(), sx = (0, Zx.useRef)(null), [wx, Nx] = (0, Zx.useState)(null), [lx, Ix] = (0, Zx.useState)(!1), [cx, vx] = (0, Zx.useState)(!1), dx = (0, Zx.useRef)([]), Yx = (0, Zx.useRef)(null), qx = (0, Zx.useRef)(0), hx = (0, Zx.useRef)(null), nx = (0, Zx.useRef)(!0), ox = (0, Zx.useCallback)((() => {
        const xx = Yx.current,
          px = dx.current,
          gx = rk(qx.current, px),
          Zx = null === gx ? null : px[gx],
          Px = null === xx || void 0 === xx ? void 0 : xx.getContext("2d");
        xx && Zx && Px && (xx.width === Zx.width && xx.height === Zx.height || (xx.width = Zx.width, xx.height = Zx.height), Px.clearRect(0, 0, xx.width, xx.height), Px.drawImage(Zx, 0, 0))
      }), []);
      async function Lx(xx, px) {
        const gx = performance.now(),
          Zx = () => sx.current === xx;
        let Px = 0;
        for (const Ux of function() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const px = [],
              gx = new Set;
            for (let Zx = xx / 2; Zx >= 1 && Number.isInteger(Zx); Zx /= 2)
              for (let Px = 0; Px < xx; Px += Zx) gx.has(Px) || (gx.add(Px), px.push(Px));
            for (let Zx = 0; Zx < xx; Zx++) gx.has(Zx) || px.push(Zx);
            return px
          }()) {
          if (!Zx()) break;
          xx.turnCamera(ik(Ux));
          const gx = 0 === Ux ? await ps(px, Zx) : await xs(px);
          if (!Zx()) {
            null !== gx && Rk(gx);
            break
          }
          if (null !== gx) dx.current[Ux] = gx, Px++, 0 === Ux && Nx("stills");
          else if (0 === Ux) break
        }
        Px > 0 && console.info(`Lucky Skin Block's Before: ${Px} stills in ${Math.round(performance.now()-gx)} ms`)
      }

      function Cx(xx) {
        var px, gx;
        (null === (px = hx.current) || void 0 === px ? void 0 : px.pointerId) === xx.pointerId && (hx.current = null, nx.current || (qx.current = mk(qx.current, dx.current), ox(), null === (gx = sx.current) || void 0 === gx || gx.turnCamera(qx.current)))
      }(0, Zx.useEffect)((() => {
        "stills" === wx && ox()
      }), [wx, ox]), (0, Zx.useEffect)((() => () => {
        for (const xx of dx.current) xx && Rk(xx);
        dx.current = []
      }), []);
      const Hx = Ux && !cx,
        Bx = Hx ? {
          onPointerDown: xx => {
            null === hx.current && (xx.currentTarget.setPointerCapture(xx.pointerId), hx.current = {
              pointerId: xx.pointerId,
              startX: xx.clientX,
              startTurn: qx.current
            })
          },
          onPointerMove: xx => {
            const px = hx.current;
            var gx;
            null !== px && px.pointerId === xx.pointerId && (qx.current = px.startTurn - (xx.clientX - px.startX) * uk, ox(), nx.current || null === (gx = sx.current) || void 0 === gx || gx.turnCamera(qx.current))
          },
          onPointerUp: Cx,
          onPointerCancel: Cx
        } : {};
      return (0, ax.jsxs)("div", {
        className: bx()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: Hx
        }, zx),
        children: [(0, ax.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, ax.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            ...Bx,
            children: ["stills" === wx && (0, ax.jsx)("canvas", {
              ref: Yx,
              className: "DailyDropRevealBeforeStill"
            }), "head" === wx && (0, ax.jsx)(Zs, {
              cosmetics: px
            }), null === wx && (0, ax.jsx)(Tx.e, {})]
          }), (0, ax.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: kx("dailyDrop:before")
          })]
        }), (0, ax.jsx)(Fx.b, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, ax.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, ax.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            children: [(0, ax.jsx)("div", {
              className: bx()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: lx
              }),
              children: (0, ax.jsx)(Zx.Suspense, {
                fallback: null,
                children: (0, ax.jsx)(qk.e, {
                  onNoWebGl: () => {
                    Nx("head"), vx(!0)
                  },
                  ref: sx,
                  onReady: () => {
                    var xx, gx;
                    null === (xx = sx.current) || void 0 === xx || xx.resetCamera(), null === (gx = sx.current) || void 0 === gx || gx.setAllCosmetics(px)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const xx = sx.current;
                        if (!xx) return;
                        const px = xx.getDevTools();
                        try {
                          px && await Lx(xx, px)
                        } catch (Ux) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", Ux)
                        } finally {
                          nx.current = !1
                        }
                        if (sx.current !== xx) return;
                        dx.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, Xg.r)("daily_drop.before_head", "no_front_still"), Nx("head")), null === hx.current && (qx.current = mk(qx.current, dx.current)), xx.turnCamera(qx.current), ox(), xx.updateCosmetic(gx, Px);
                        const Zx = new Promise((xx => {
                          setTimeout(xx, 1e4)
                        }));
                        await Promise.race([xx.ensureReadyForCapture(gx), Zx]).catch((xx => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", xx)
                        })), sx.current === xx && Ix(!0)
                      }()
                    }))
                  }
                })
              })
            }), cx && (bF.K.includes(gx) ? (0, ax.jsx)(Zs, {
              cosmetics: {
                ...px,
                [gx]: Px
              }
            }) : (0, ax.jsx)("img", {
              className: "DailyDropRevealAfterPiece",
              src: `/textures/charSkins/previews/${(0,Gk.l)(gx,Px).previewTex}.png`,
              alt: "",
              draggable: !1
            })), !lx && !cx && (0, ax.jsx)(Tx.e, {}), (0, ax.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...Bx
            })]
          }), (0, ax.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: kx("dailyDrop:after")
          })]
        })]
      })
    }
    const Us = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      bs = {
        opening: 900,
        shrinking: 700
      };

    function Fs(xx) {
      let {
        drop: px,
        onClose: gx
      } = xx;
      const {
        t: Px
      } = (0, fx.D)(), {
        userContext: Ux
      } = (0, vx.c)(), {
        state: zx,
        view: sx
      } = (0, Xg.w)(), [wx, Nx] = (0, Zx.useState)("closed"), [lx] = (0, Zx.useState)((() => ({
        ...Ux.getPlayerCosmetics()
      }))), [Ix] = (0, Zx.useState)((() => (0, Xg.i)(px, lx))), [cx, dx] = (0, Zx.useState)(!1), [Yx, qx] = (0, Zx.useState)(!1), [hx] = (0, Zx.useState)((() => null === zx ? Promise.resolve(null) : Kg(zx))), [nx, ox] = (0, Zx.useState)(null), Lx = (0, Hg.c)(), {
        gameState: Tx
      } = (0, Hx.p)(["gameState"]);
      async function Cx() {
        const xx = await hx;
        Lx.current && (null === xx ? (gx(), async function(xx) {
          let px = null;
          try {
            const gx = await Qg();
            null === xx || xx.remindersOn || null !== Jg.e.getItem(gx) || (px = gx)
          } catch (Zx) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", Zx)
          }
          if (null === px) return void await (0, yg.n)("dailyDrop");
          const gx = px;
          await (0, yg.n)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              Jg.e.setItem(gx, !0), tg(null)
            }
          })
        }(zx)) : ((0, yg.f)(), ox(xx), Nx("remind")))
      }

      function Bx(xx) {
        null !== nx && function(xx, px) {
          Jg.e.setItem(xx.askedKey, !0), (0, Cg.j)(), (0, Xg.r)("daily_drop.remind", px ? "yes" : "no"), px && tg(xx.requester)
        }(nx, xx), gx()
      }(0, Zx.useEffect)((() => {
        (0, Xg.r)("daily_drop.reveal_step", wx)
      }), [wx]), (0, Zx.useEffect)((() => {
        const xx = bs[wx];
        if (void 0 === xx) return;
        const px = setTimeout((() => {
          Nx(Us[wx])
        }), xx);
        return () => {
          clearTimeout(px)
        }
      }), [wx]);
      const ex = Px(`dailyDrop:kind_${Ix.RP}`),
        Xx = zx && Px("dailyDrop:collected", {
          count: zx.collected.length,
          total: zx.total
        }),
        yx = "revealed" === wx || "shrinking" === wx,
        Dx = "equip" !== wx && "remind" !== wx;
      return (0, ax.jsx)(Cb.b, {
        className: "DailyDropRevealScreen",
        close: "remind" === wx ? () => {
          Bx(!1)
        } : gx,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, ax.jsxs)("div", {
          className: bx()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === wx,
            DailyDropRevealShrinking: "shrinking" === wx,
            DailyDropRevealFiguresShown: "shrinking" === wx || "equip" === wx || "remind" === wx
          }),
          children: [(0, ax.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, ax.jsx)(Ps, {
              className: "DailyDropRevealStageFigures",
              worn: lx,
              RP: Ix.RP,
              AP: Ix.AP,
              prompting: !Dx
            }), ("closed" === wx || "opening" === wx) && (0, ax.jsx)(Vk.c, {
              className: "DailyDropRevealBlock",
              open: "opening" === wx
            }), yx && (0, ax.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, ax.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,Gk.l)(Ix.RP,Ix.AP).previewTex}.png`,
                alt: ex,
                draggable: !1
              })
            })]
          }), Dx && (0, ax.jsxs)(ax.Fragment, {
            children: [(0, ax.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, ax.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: yx ? ex : Px("dailyDrop:name")
              }), "closed" === wx && (0, ax.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Px("dailyDrop:tapToOpen")
              }), "revealed" === wx && (0, ax.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Px("dailyDrop:tapToContinue")
              })]
            }), (0, ax.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": Px("closed" === wx ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                Nx(Us[wx])
              }
            })]
          }), "equip" === wx && (0, ax.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, ax.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: ex
            }), (0, ax.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Px("dailyDrop:equipQuestion")
            }), (0, ax.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, ax.jsx)(kx.g, {
                className: "DailyDropRevealButton",
                disabled: cx,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, Xg.r)("daily_drop.not_now", px), Cx()
                },
                children: Px("dailyDrop:notNow")
              }), (0, ax.jsx)(kx.g, {
                className: "DailyDropRevealButton",
                loading: cx,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, Xg.r)("daily_drop.equip", px), dx(!0), qx(!1);
                    try {
                      await (0, Xg.f)(Ux, Ix.RP, Ix.AP)
                    } catch (xx) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", xx), dx(!1), void qx(!0)
                    }
                    await Cx()
                  }()
                },
                children: Px("dailyDrop:equip")
              })]
            }), Yx && (0, ax.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: Px("dailyDrop:equipFailed")
            }), !(0, Hx.g)(Tx) && (0, ax.jsxs)(Sk.d, {
              disabled: cx,
              onClick: () => {
                var xx;
                (0, Xg.r)("daily_drop.customise", px), xx = Ix.RP, Ag.m.Ak(Yb, xx), Hx.e.set({
                  openEverythingMenuName: Ap.k.CUSTOMISATION
                }), gx()
              },
              children: [Px("dailyDrop:customise"), " ", (0, ax.jsx)(Fx.b, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), Xx && (0, ax.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [Xx, "waiting" === (null === sx || void 0 === sx ? void 0 : sx.kind) && ` \xb7 ${Px("dailyDrop:nextInInline",{count:sx.hours})}`]
            })]
          }), "remind" === wx && (0, ax.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, ax.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Px("dailyDrop:remindTitle")
            }), (0, ax.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Px("dailyDrop:remindSubtitle")
            }), (0, ax.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, ax.jsx)(kx.g, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  Bx(!1)
                },
                children: Px("dailyDrop:remindNo")
              }), (0, ax.jsx)(kx.p, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  Bx(!0)
                },
                children: Px("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function fs(xx, px) {
      const {
        t: gx
      } = (0, fx.D)(), Px = function(xx, px) {
        const {
          state: gx,
          view: Px
        } = (0, Xg.w)(), [Ux, bx] = (0, Zx.useState)(!1), [Fx, fx] = (0, Zx.useState)(!1), [zx, kx] = (0, Zx.useState)(null), sx = (0, Zx.useRef)(null), ax = (0, Zx.useRef)(!1), wx = px && "ready" === (null === Px || void 0 === Px ? void 0 : Px.kind);
        (0, Zx.useEffect)((() => {
          xx ? wx && !ax.current && (ax.current = !0, (0, Xg.r)("daily_drop.shown", "tile")) : ax.current = !1
        }), [xx, wx]), (0, Zx.useEffect)((() => {
          xx || (cx(), fx(!1))
        }), [xx]);
        const Nx = xx && null === zx && !(0, Xg.o)(Px);
        (0, Zx.useEffect)((() => {
          Nx && Hx.e.set({
            openEverythingMenuName: Ap.k.CUSTOMISATION
          })
        }), [Nx]);
        const lx = (0, Zx.useRef)(!1),
          Ix = (0, Zx.useRef)(xx);

        function cx() {
          null !== sx.current && (sx.current = null, kx(null))
        }
        return Ix.current = xx, {
          state: gx,
          view: Px,
          claiming: Ux,
          claimFailed: Fx,
          reveal: zx,
          open: async function() {
            if (!lx.current) {
              lx.current = !0, bx(!0), fx(!1);
              try {
                const {
                  state: xx,
                  drop: px
                } = await (0, Xg.b)();
                if (null === xx || null === px) return;
                if (!Ix.current) return;
                (0, Xg.r)("daily_drop.open", px), sx.current = {
                  state: xx,
                  drop: px
                }, kx(sx.current)
              } catch (xx) {
                console.error("Failed to claim the Lucky Skin Block", xx), Ix.current && fx(!0)
              } finally {
                lx.current = !1, bx(!1)
              }
            }
          },
          closeReveal: cx
        }
      }(xx, px);
      return {
        shown: (0, Xg.o)(Px.view) || null !== Px.reveal,
        tile: Px.state && Px.view && (0, ax.jsx)(Mk, {
          state: Px.state,
          view: Px.view,
          claiming: Px.claiming,
          onOpen: Px.open
        }),
        claimFailed: Px.claimFailed && (0, ax.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: gx("dailyDrop:claimFailed")
        }),
        reveal: Px.reveal && (0, ax.jsx)(Fs, {
          drop: Px.reveal.drop,
          onClose: Px.closeReveal
        })
      }
    }

    function zs(xx) {
      let {
        show: px
      } = xx;
      const gx = fs(px, px);
      return (0, Dp.D)(px && gx.shown, (0, Dp.H)(), (xx => {
        (0, Xg.r)("daily_drop.store_only_open", xx)
      })), px && gx.shown ? (0, ax.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [gx.claimFailed, gx.tile && (0, ax.jsx)("div", {
          className: "StoreDailyDropOnlyTile",
          children: gx.tile
        }), gx.reveal]
      }) : null
    }
    var ks = gx(4137),
      ss = gx(4493),
      as = gx(37028),
      ws = gx(37045);

    function Ns(xx) {
      let {
        view: px,
        highlight: gx,
        scrollSignal: Px,
        onScrolledIntoView: Ux
      } = xx;
      const {
        t: bx
      } = (0, fx.D)(), {
        purchaseUnderWay: Fx,
        notice: zx,
        needsLogin: kx,
        buyPack: sx
      } = (0, ws.g)("banner");
      (0, ks.L)(px.arm, "banner");
      const wx = (0, Zx.useRef)(null);
      return (0, Zx.useEffect)((() => {
        var xx;
        Px > 0 && (null === (xx = wx.current) || void 0 === xx || xx.scrollIntoView({
          block: "nearest"
        }), Ux())
      }), [Px]), (0, ax.jsxs)("div", {
        ref: wx,
        className: "NewPlayerDealBanner",
        children: [(0, ax.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, ax.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: bx("newPlayerDeal:title")
          }), (0, ax.jsx)(as.d, {
            endsAt: px.endsAt
          })]
        }), (0, ax.jsx)(as.e, {
          view: px,
          needsLogin: kx,
          busy: Fx,
          highlight: gx,
          onBuy: xx => {
            sx(px, xx)
          }
        }), (0, ax.jsx)(ss.f, {
          notice: zx,
          className: "SmallTextBold NewPlayerDealNotice"
        })]
      })
    }
    gx(37036);
    var ls = gx(3840),
      Is = gx(4144);

    function cs(xx) {
      let {
        wallet: px,
        close: gx
      } = xx;
      const {
        t: Zx
      } = (0, fx.D)();
      return (0, ax.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, ax.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, ax.jsx)("span", {
            children: Zx("newPlayerDeal:giftable")
          }), (0, ax.jsx)(ls.d, {
            amount: (0, pp.getGiftableBalance)(px)
          }), (0, ax.jsx)("span", {
            children: Zx("newPlayerDeal:ungiftable")
          }), (0, ax.jsx)(ls.d, {
            amount: px.ungiftable
          })]
        }), (0, ax.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: Zx("newPlayerDeal:ungiftableWhy")
        }), (0, ax.jsx)(kx.p, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: gx,
          children: Zx("general:ok")
        })]
      })
    }

    function vs(xx) {
      xp.NotificationProvider.showCustomPopup({
        body: px => (0, ax.jsx)(cs, {
          wallet: xx,
          close: px
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const ds = {
      kind: "board"
    };
    let Ys = !1;
    (0, Dp.x)(Lp.prefetchBillingOfferings);
    const qs = (0, Zx.memo)((function(xx) {
      var px;
      let {
        show: Px
      } = xx;
      const {
        t: Ux
      } = (0, fx.D)(), {
        userContext: Fx
      } = (0, vx.c)(), zx = (0, fp.usePurchasesAllowed)(), kx = Fx !== Dx.NULL_USER_CONTEXT, sx = (0, Mz.n)(Fx, Px), [wx, Nx] = (0, Yx.c)(), {
        page: lx,
        urlMode: Ix,
        goTo: cx
      } = (0, Gz.f)(), dx = function(xx) {
        return "superRank" === xx.kind ? "superRank" : "pack" === xx.kind ? xx.pack : null
      }(lx), {
        openEverythingMenuName: qx,
        gameState: hx
      } = (0, Hx.p)(["openEverythingMenuName", "gameState"]), nx = null !== qx, ox = "landingPage" === hx;
      ! function(xx, px) {
        const [Px] = (0, Zx.useState)(iz.n), [Ux, bx] = (0, Zx.useState)(!1);
        Px && px && !Ux && bx(!0);
        const Fx = (0, oP.w)(),
          fx = Px && Ux && xx && !Fx;
        (0, Zx.useEffect)((() => {
          if (!fx) return;
          let xx = null,
            px = null,
            Zx = null;
          const Px = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, ap.getBillingClient)().purchaseUnderWay,
            Ux = () => {
              var gx;
              null === (gx = Zx) || void 0 === gx || gx(), Zx = null, null !== xx && (clearTimeout(xx), xx = null), null !== px && (clearTimeout(px), px = null)
            },
            bx = () => {
              (0, Sz.o)(!1), (0, Sz.l)(!1), Ux(), xx = setTimeout((() => {
                xx = null, Zx = (0, uz.e)((() => {
                  Zx = null, Px() ? bx() : ((0, Sz.o)(!0), px = setTimeout((() => {
                    px = null, Zx = (0, uz.e)((() => {
                      Zx = null, Px() ? bx() : (0, Sz.l)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => gx(6285))).then((xx => {
                    xx.startBackgroundGameSetup()
                  }), (xx => {
                    console.warn("Background game setup: its chunk failed to load", xx)
                  })))
                }))
              }), 2e3)
            };
          for (const gx of rz) window.addEventListener(gx, bx, {
            capture: !0,
            passive: !0
          });
          return bx(), () => {
            for (const xx of rz) window.removeEventListener(xx, bx, {
              capture: !0
            });
            Ux(), (0, Sz.o)(!1), (0, Sz.l)(!1)
          }
        }), [fx])
      }(Px && nx && ox, "pack" === lx.kind), (0, Fp.i)(Px), (0, Zx.useEffect)((() => {
        nx && (0, Lp.prefetchBillingOfferings)()
      }), [nx]), (0, Zx.useEffect)((() => {
        nx && !Px && ox && (0, mz.C)()
      }), [nx, Px, ox]);
      const [Lx, Tx] = (0, Zx.useState)(0), [Cx, Bx] = (0, Zx.useState)(null), [ex, Xx] = (0, Zx.useState)(null), [yx, Jx] = (0, Zx.useState)(null), [Qx, Kx] = (0, Zx.useState)(null), [tx, Ox] = (0, Zx.useState)(0), Vx = (0, Zx.useRef)(null), Mx = (0, Zx.useRef)(null), Gx = (0, Zx.useRef)(null), Sx = (0, Zx.useRef)(null), ux = (0, Zx.useRef)(!1), ix = (0, Dp.H)(), mx = (0, Zx.useRef)(0);

      function Ex() {
        Tx((xx => xx + 1))
      }(0, Zx.useEffect)((() => {
        if (Px) {
          if (Ys = !0, (0, Dp.m)(), ix && ix.seq !== mx.current) {
            var xx;
            mx.current = ix.seq, "loginResume" !== ix.source && (0, Dp.z)();
            const px = (0, Dp.e)(ix);
            Ix || cx(px), Kx(null !== (xx = ix.highlight) && void 0 !== xx ? xx : null);
            const gx = "newPlayerDeal" === ix.source || "loginResume" === ix.source && void 0 !== ix.highlight && (0, ks.i)(Fx).includes(ix.highlight);
            Ox((xx => gx ? xx + 1 : 0)), Xx(null), "gift" === ix.mode && ix.giftRecipientName ? sx.choose(ix.giftRecipientName, "prefilled") : sx.clear(), "gift" !== ix.mode || ix.giftRecipientName || Ex()
          }
        } else Ox(0)
      }), [Px, ix]), (0, Dp.D)(Px, ix, (xx => {
        (0, Gp.reportAnalyticsClick)({
          id: "store.open",
          value: xx
        })
      }));
      const jx = (0, ks.K)(),
        Rx = null !== Qx && null === jx && null === (0, ks.j)((0, ks.e)(Fx)) && (0, ks.i)(Fx).includes(Qx);
      (0, Zx.useEffect)((() => {
        if (!Qx) return;
        const xx = setTimeout((() => {
          Kx(null)
        }), Rx ? 15e3 : 4e3);
        return () => {
          clearTimeout(xx)
        }
      }), [Qx, Rx]), (0, Zx.useLayoutEffect)((() => {
        const xx = Vx.current;
        if (!Px || !xx) return Gx.current = null, void(Sx.current = null);
        var px;
        if (dx) Gx.current = dx, null === (px = xx.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === px || px.focus();
        else if (Gx.current) {
          const px = Sx.current;
          null !== px && (xx.scrollTop = px);
          const gx = xx.querySelector(`[data-store-item="${Gx.current}"]`);
          if (gx) {
            const Zx = gx.getBoundingClientRect(),
              Px = xx.getBoundingClientRect();
            gx.focus({
              preventScroll: null !== px && Zx.bottom > Px.top && Zx.top < Px.bottom
            })
          }
          Gx.current = null
        }
      }), [dx, Px]), (0, Zx.useEffect)((() => {
        Xx(null)
      }), [sx.query, dx]), (0, Zx.useEffect)((() => {
        if (!yx) return;
        const xx = setTimeout((() => {
          Jx(null)
        }), 8e3);
        return () => {
          clearTimeout(xx)
        }
      }), [yx]);
      const Ax = Fx.superRankInfo,
        xp = Fx.getOwnedCosmeticPacks(),
        gp = (0, Vz.l)(sx.query),
        Zp = (0, Vz.d)({
          mode: gp,
          playerKnown: kx,
          superRankInfo: Ax,
          soldTierId: (0, rx.w)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: xp,
          packs: Dz.n,
          recipient: sx.recipient
        }),
        Pp = Fx.isLoggedIn();
      (0, Zx.useEffect)((() => {
        if (!Pp || !Px) return;
        const xx = (0, ks.i)(Fx),
          px = (0, Dp.z)((px => !0 !== px.newPlayerDeal && !xx.includes(px.item))),
          gx = px && (0, Vz.k)(px, Dz.n);
        px && gx && ((0, Gp.reportAnalyticsClick)({
          id: "store.login_resume",
          value: px.item
        }), (0, Dp.p)(gx))
      }), [Pp, Px]);
      const Up = Px && "gift" === gp,
        bp = (0, Zx.useRef)(Up);
      bp.current = Up;
      const zp = "none" !== sx.recipient.status,
        kp = (0, Zx.useRef)(!1);
      (0, Zx.useEffect)((() => {
        Up ? zp && !kp.current && (kp.current = !0, async function(xx) {
          var px;
          if ("gift" === (null === (px = (0, Is.m)()) || void 0 === px ? void 0 : px.show)) return void vs(Is.d);
          const gx = await (0, pp.getPremiumCurrencyWallet)();
          null !== gx && gx.ungiftable > 0 && xx() && vs(gx)
        }((() => bp.current))) : kp.current = !1
      }), [Up, zp]);
      const sp = (0, Vz.p)({
        superRankDaysLeft: Zp.superRankDaysLeft,
        openedThisSession: Ys || Px,
        seenNewItems: (0, Dp.l)()
      });
      (0, Zx.useEffect)((() => {
        (0, Dp.y)(sp)
      }), [sp]);
      const wp = "self" === gp,
        Np = fs(Px, Px && wp && "board" === lx.kind);
      if (!Px || !zx) return null;
      const lp = Nx > wx && wx <= 700,
        Ip = !lp && Nx <= 420,
        cp = "gift" === gp ? (0, Vz.i)(sx.recipient) : null,
        vp = null !== Cx,
        dp = "gift" === gp ? {
          name: cp,
          cosmetics: sx.recipientCosmetics,
          gift: !0
        } : {
          name: kx && Fx.getPlayerName() || null,
          cosmetics: Fx.getPlayerCosmetics(),
          gift: !1
        };

      function Yp(xx, px) {
        (0, Gp.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${px?"gift":"self"}:${xx}`
        }), px && (sx.recordGift(px.name, xx), qp(px))
      }

      function qp(xx) {
        (0, Mz.k)({
          name: xx.name,
          cosmetics: xx.cosmetics
        }), cx(ds), Jx((px => {
          var gx;
          return {
            name: xx.name,
            seq: (null !== (gx = null === px || void 0 === px ? void 0 : px.seq) && void 0 !== gx ? gx : 0) + 1
          }
        }))
      }
      async function hp(xx) {
        var px, gx;
        if (ux.current) return;
        Xx(null), Kx(null);
        const Zx = "gift" === gp ? {
          name: (0, Vz.i)(sx.recipient),
          cosmetics: sx.recipientCosmetics
        } : null;
        if (Zx && !Zx.name) return void Ex();
        const Px = "superRank" === xx ? (0, rx.w)(Date.now()).id : (0, Jz.e)(xx),
          Ux = (0, Dp.k)();
        ux.current = !0;
        const bx = await (0, tz.h)(Px, null !== (px = null === Zx || void 0 === Zx ? void 0 : Zx.name) && void 0 !== px ? px : null, Wx.e, Ux);
        if (ux.current = !1, !bx) return;
        Bx(xx);
        const Fx = await pp.premiumCurrencyWalletStore.purchase(Px, null !== (gx = null === Zx || void 0 === Zx ? void 0 : Zx.name) && void 0 !== gx ? gx : null, bx, Ux);
        if (Bx(null), Fx) return Fx === Qz.c.rankTierNotSold && (0, Fp.d)(Px), void Xx(Fx);
        Yp(xx, Zx), Zx ? (0, Oz.h)(bx) : (0, Ok.d)(Px)
      }
      const np = bx()("Store", {
        StoreGift: "gift" === gp,
        StorePortrait: lp,
        StoreCompact: Ip
      });
      if ("pack" === lx.kind) {
        const xx = lx.pack,
          px = Zp.packs.find((px => px.pack === xx)),
          gx = "error" === sx.recipient.status ? sx.recipient.error : null,
          Zx = null !== ex && void 0 !== ex ? ex : gx;
        return (0, ax.jsx)("div", {
          ref: Vx,
          className: "CosmeticShopContainer",
          children: (0, ax.jsx)(Wz.h, {
            pack: xx,
            onBack: () => {
              cx(ds)
            },
            onPurchased: () => {
              Yp(xx, null)
            },
            giftCta: px && (0, ax.jsx)(Rz.f, {
              state: "gift" === gp ? px.state : "needsRecipient",
              item: xx,
              price: (op = xx, "superRank" === op ? (0, rx.w)(Date.now()).price : (0, Jz.g)(op)),
              busy: vp,
              onAct: () => {
                hp(xx)
              },
              onNeedRecipient: () => {
                Mx.current ? Mx.current.focus() : (cx(ds), Ex())
              },
              highlight: Qx === xx
            }),
            giftNote: Zx && Ux(Zx),
            recipientInput: (0, ax.jsx)(jz.d, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: Ux("socialBar:enterPlayerName"),
              giftRecipient: sx,
              inputRef: Mx,
              text: sx.query
            }),
            onBuyForYourself: sx.clear,
            ownedPacks: xp,
            startAsGift: "gift" === gp,
            highlightCta: Qx === xx
          }, xx)
        })
      }
      var op;
      return "superRank" === lx.kind && null !== Zp.superRank ? (0, ax.jsx)("div", {
        ref: Vx,
        className: bx()(np, "StoreDetailView"),
        children: (0, ax.jsx)(Kk, {
          state: Zp.superRank.state,
          daysLeft: Zp.superRankDaysLeft,
          wearer: dp,
          mode: gp,
          giftName: cp,
          busy: vp,
          highlight: "superRank" === Qx,
          purchaseError: ex,
          onBack: () => {
            cx(ds)
          },
          onChooseRecipient: () => {
            cx(ds), Ex()
          },
          onAct: () => {
            hp("superRank")
          }
        })
      }) : (0, ax.jsxs)("div", {
        ref: Vx,
        className: np,
        onScroll: xx => {
          Sx.current = xx.currentTarget.scrollTop
        },
        children: [(0, ax.jsx)("div", {
          className: "StoreTopRow",
          children: (0, ax.jsx)(Ez.c, {
            selfName: kx ? Fx.getPlayerName() : "",
            giftRecipient: sx,
            suggestionsVersion: null !== (px = null === yx || void 0 === yx ? void 0 : yx.seq) && void 0 !== px ? px : 0,
            pulseSignal: Lx,
            disabled: vp || !kx
          })
        }), yx && (0, ax.jsxs)("div", {
          className: "StoreNotice StoreNoticeGiftSent",
          onClick: () => {
            Jx(null)
          },
          children: [(0, ax.jsx)(Kz.d, {
            showSignal: yx.seq
          }), Vz.b, " ", Ux("store:giftSent", {
            name: yx.name
          })]
        }, yx.seq), !yx && ex && (0, ax.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: Ux(ex)
        }), wp && Np.claimFailed, (0, ax.jsx)(Jk, {
          layout: Zp,
          mountAtOnce: null !== Gx.current,
          bundleGift: "gift" === gp ? {
            recipientName: cp,
            lookingUp: "pending" === sx.recipient.status,
            busy: vp,
            onNeedRecipient: Ex,
            onSent: xx => {
              (0, Gp.reportAnalyticsClick)({
                id: "store.purchase_done",
                value: "gift:superGems"
              }), qp({
                name: xx,
                cosmetics: sx.recipientCosmetics
              })
            }
          } : null,
          superRankTotalDays: (0, Vz.s)(Ax),
          busy: vp,
          highlightItem: Qx,
          onOpen: function(xx) {
            (0, Gp.reportAnalyticsClick)({
              id: "store.item_open",
              value: xx
            }), cx((0, Dp.g)(xx))
          },
          onAct: hp,
          onNeedRecipient: Ex,
          dailyDropTile: wp && Np.tile,
          rankWearer: dp,
          portrait: lp,
          dealBanner: "self" === gp && null !== jx && (0, ax.jsx)(Ns, {
            view: jx,
            highlight: Qx,
            scrollSignal: tx,
            onScrolledIntoView: () => {
              Ox(0)
            }
          })
        }), Np.reveal]
      })
    }));
    var hs = gx(4184),
      ns = gx(11187),
      os = gx(11007),
      Ls = gx(4830),
      Ts = gx(4167),
      Cs = gx(1662),
      Hs = gx(4674),
      Bs = gx(4687),
      es = gx(4691),
      Xs = gx(4693),
      ys = gx(4758),
      Ds = gx(4737),
      Qs = gx(3817),
      Ks = gx(2775),
      Ws = gx(2784),
      ts = gx(2485),
      Os = gx(4702),
      Vs = gx(5147),
      Ms = gx(2842),
      Gs = gx(1285);

    function Ss(xx) {
      let {
        show: px
      } = xx;
      return px ? (0, ax.jsx)(us, {}) : null
    }

    function us() {
      const {
        t: xx
      } = (0, fx.D)(), {
        followsLeader: px
      } = (0, Ts.d)(), {
        loading: gx,
        friends: Px,
        requests: Ux,
        invites: zx,
        sameNetwork: sx
      } = (0, Yp.n)(), {
        userContext: wx
      } = (0, vx.c)(), {
        hideSocialLocationFrom: Nx
      } = (0, Hx.p)(["hideSocialLocationFrom"]), lx = Gs.l && (0, Vp.j)(Nx), [Ix, cx] = (0, Zx.useState)(Ms.p);
      (0, Zx.useEffect)((() => {
        (0, Ms.e)()
      }), []);
      const dx = Ux.map((xx => xx.name)),
        {
          state: Yx,
          recentRequesters: qx
        } = (0, Ds.o)(),
        hx = new Map([...("loaded" === Yx.status ? Yx.recentPlayers : []).map((xx => [xx.preview.name, xx])), ...qx.map((xx => [xx.name, xx]))]);
      return (0, ax.jsx)("div", {
        className: "SocialMenu",
        children: (0, ax.jsxs)("div", {
          className: "SocialMenuInner",
          children: [(0, ax.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, ax.jsxs)("div", {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, ax.jsx)(Xs.d, {
                label: xx("socialBar:addFriend")
              }), (0, ax.jsx)(Vs.c, {
                analyticsValue: "social_menu"
              }), (0, ax.jsx)(Os.c, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), zx.length > 0 && (0, ax.jsxs)("div", {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, ax.jsx)(Xs.d, {
                label: xx("socialBar:invites"),
                meta: zx.length
              }), zx.map((px => (0, ax.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, ax.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, ax.jsx)(Qs.c, {
                    invite: px
                  })
                }), (0, ax.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, ax.jsx)(Qs.e, {
                    invite: px
                  })
                }), (0, ax.jsx)(kx.p, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, Ks.c)(px)
                  },
                  analyticsClick: {
                    id: "social.accept_invite",
                    value: `social_menu:${px.destination.kind}`
                  },
                  children: xx("general:join")
                }), (0, ax.jsx)(Cs.h, {
                  tooltipInner: (0, ax.jsx)(ax.Fragment, {
                    children: xx("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, ax.jsx)(kx.j, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === Ix || void 0 === Ix ? void 0 : Ix.kind) && Ix.inviteId === px.id,
                    onClick: () => {
                      Yp.e.declineInvite(px.id)
                    },
                    analyticsClick: {
                      id: "social.decline_invite",
                      value: `social_menu:${px.destination.kind}`
                    },
                    children: (0, ax.jsx)(Fx.b, {
                      name: "xmark"
                    })
                  })
                })]
              }, px.id)))]
            }), (0, ax.jsxs)("div", {
              className: bx()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !gx && 0 === Ux.length
              }),
              children: [(0, ax.jsx)(Xs.d, {
                label: (0, ax.jsxs)(ax.Fragment, {
                  children: [(0, ax.jsx)(Fx.b, {
                    name: ts.g
                  }), " ", xx("socialBar:requests")]
                }),
                meta: (0, ax.jsxs)(ax.Fragment, {
                  children: [Ux.length, Ux.length === Vp.n && (0, ax.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: xx("socialBar:limitReached")
                  })]
                })
              }), gx && (0, ax.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, ax.jsx)(Tx.e, {})
              }), !gx && 0 === Ux.length && (0, ax.jsx)("div", {
                className: "SocialMenuEmpty",
                children: xx("socialBar:noFriendRequests")
              }), !gx && Ux.length > 0 && (0, ax.jsx)("div", {
                className: "PlayerRows",
                children: (0, ax.jsx)(nF.d, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [Ux],
                  children: Ux.map(((px, gx) => {
                    const Zx = hx.get(px.name);
                    return (0, ax.jsxs)(Bs.f, {
                      playerSocialPreview: px,
                      zIndex: Ux.length - gx,
                      padDefaultFocus: (0, Ms.m)(Ix, px.name, gx),
                      status: Zx && (0, ax.jsx)(ys.b, {
                        gameNameWithVariation: Zx.gameNameWithVariation,
                        isPrivateLobby: Zx.isPrivateLobby
                      }),
                      children: [(0, ax.jsx)(Cs.h, {
                        tooltipInner: (0, ax.jsx)(ax.Fragment, {
                          children: xx("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, ax.jsx)(kx.g, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            cx((0, Ms.i)(dx, gx)), (0, Ws.c)(px.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, ax.jsx)(Fx.b, {
                            name: "check"
                          })
                        })
                      }), (0, ax.jsx)(Cs.h, {
                        tooltipInner: (0, ax.jsx)(ax.Fragment, {
                          children: xx("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, ax.jsx)(kx.j, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            cx((0, Ms.i)(dx, gx)), (0, Ws.c)(px.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, ax.jsx)(Fx.b, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${px.name}_${px.isError}`)
                  }))
                })
              })]
            }), (0, ax.jsx)(ys.j, {})]
          }), (0, ax.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, ax.jsxs)("div", {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, ax.jsx)(Xs.d, {
                label: xx("socialBar:party")
              }), (0, ax.jsx)(Hs.e, {})]
            }), Gs.l && !gx && sx.length > 0 && (0, ax.jsxs)("div", {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, ax.jsx)(Xs.d, {
                label: (0, ax.jsxs)(ax.Fragment, {
                  children: [(0, ax.jsx)(Fx.b, {
                    name: "wifi"
                  }), " ", xx("socialBar:sameNetwork")]
                }),
                meta: sx.length
              }), (0, ax.jsx)(es.e, {
                players: sx,
                friends: Px,
                followsLeader: px
              })]
            }), (0, ax.jsxs)("div", {
              className: "SocialMenuBox SocialMenuFriends",
              children: [lx && (0, ax.jsxs)("div", {
                className: "SocialMenuHiddenLocationWarning",
                children: [(0, ax.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningIcon",
                  children: (0, ax.jsx)(Fx.b, {
                    name: "info-circle"
                  })
                }), (0, ax.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningText",
                  children: xx("socialBar:locationIsHidden")
                })]
              }), (0, ax.jsx)(Xs.d, {
                label: (0, ax.jsxs)(ax.Fragment, {
                  children: [(0, ax.jsx)(Fx.b, {
                    name: ts.d
                  }), " ", xx("socialBar:friends")]
                }),
                meta: (0, ax.jsxs)(ax.Fragment, {
                  children: [Px.length, Px.length >= (0, Vp.c)(wx.getPlayerRanks()) && (0, ax.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: xx("socialBar:limitReached")
                  })]
                })
              }), gx && (0, ax.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, ax.jsx)(Tx.e, {})
              }), !gx && 0 === Px.length && (0, ax.jsx)("div", {
                className: "SocialMenuEmpty",
                children: xx("socialBar:noFriends")
              }), !gx && Px.length > 0 && (0, ax.jsx)("div", {
                className: "PlayerRows",
                children: (0, ax.jsx)(nF.d, {
                  lazyLoadedClassName: "SocialMenuFriendsLazy",
                  observerUpdateDeps: [Px],
                  children: Px.map(((xx, gx) => (0, ax.jsx)(Bs.f, {
                    playerSocialPreview: xx,
                    isFriend: !0,
                    hideFriendBadge: !0,
                    onFriendRemoved: xx => {
                      Yp.e.removeFriendFromState(xx)
                    },
                    zIndex: Px.length - gx,
                    children: (0, ax.jsx)(Bs.c, {
                      friend: xx,
                      followsLeader: px,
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
    var is = gx(4075),
      rs = gx(2851),
      ms = gx(5706),
      Es = gx(5687),
      Rs = gx(37048),
      As = gx(1423),
      xa = gx(4556);

    function pa(xx) {
      let {
        count: px,
        claiming: gx
      } = xx;
      const {
        t: Zx
      } = (0, fx.D)();
      return 0 === px ? null : (0, ax.jsx)(kx.p, {
        className: "SeasonPassClaimAllButton",
        loading: gx,
        onClick: () => {
          ms.e.claimAll().catch((xx => {
            console.error("Failed to claim all season pass rewards", xx)
          }))
        },
        children: Zx("seasonPass:claimAll", {
          count: px
        })
      })
    }

    function ga(xx) {
      let {
        view: px,
        claiming: gx,
        tabs: Zx
      } = xx;
      const {
        t: Px
      } = (0, fx.D)(), {
        userContext: Ux
      } = (0, vx.c)(), {
        config: zx,
        state: kx,
        tier: sx,
        xpIntoTier: wx,
        xpForNextTier: Nx
      } = px, lx = Date.now(), Ix = (0, Es.n)(px, lx), cx = sx >= zx.tierCount, dx = Ix && !cx && Nx > 0, Yx = Nx > 0 && !cx ? Math.min(100, wx / Nx * 100) : 100, qx = (0, Es.f)(px, lx);
      return (0, ax.jsxs)("header", {
        className: bx()("SeasonPassHeader", {
          SeasonPassHeaderWithTabs: null !== Zx
        }),
        children: [(0, ax.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, ax.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, ax.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: Px("seasonPass:titleSeason", {
                season: (0, Ik.H)(Px, kx.seasonId)
              })
            }), (0, ax.jsx)(Cs.e, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, ax.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, ax.jsx)("li", {
                  children: Px("seasonPass:infoEarnXp", {
                    xp: Rs.b
                  })
                }), (0, ax.jsx)("li", {
                  children: Px("seasonPass:infoTiers", {
                    xp: zx.xpPerTier,
                    tiers: zx.tierCount
                  })
                }), (0, ax.jsx)("li", {
                  children: Px("seasonPass:infoTracks")
                }), (0, ax.jsx)("li", {
                  children: Px("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, ax.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, ax.jsx)(Fx.b, {
              name: "hourglass"
            }), " ", Ix ? Px("seasonPass:endsIn", {
              time: (0, xa.d)((px.endsAtMs - lx) / 6e4)
            }) : (0, Ik.b)(px.claimEndsAtMs, Px, lx)]
          })]
        }), (0, ax.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, ax.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, ax.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: Px("seasonPass:tier"),
              "aria-label": `${Px("seasonPass:tier")} ${sx}`,
              children: sx
            }), (0, ax.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": Math.round(Yx),
              children: [(0, ax.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${Yx}%`
                }
              }), (0, ax.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [cx && Px("seasonPass:passComplete"), dx && Px("seasonPass:xpProgress", {
                  xp: wx,
                  xpForNextTier: Nx
                })]
              })]
            }), dx && (0, ax.jsxs)(ax.Fragment, {
              children: [(0, ax.jsx)(Fx.b, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, ax.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: sx + 1
              })]
            })]
          }), (0, ax.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [Ix && !cx && qx && (0, ax.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, ax.jsx)(Fx.b, {
                name: "angles-up"
              }), " ", Px("seasonPass:xpBoostActive", {
                multiplier: qx.multiplier,
                time: (0, xa.d)(Math.ceil((qx.endsAtMs - lx) / 6e4))
              })]
            }), Ix && !cx && !qx && (0, ax.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: Px("seasonPass:playToEarn")
            }), Ux.type === As.d.ANONYMOUS && (0, ax.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: Px("seasonPass:logInToKeep")
            })]
          })]
        }), (0, ax.jsx)(pa, {
          count: px.claimable.length,
          claiming: gx
        }), null !== Zx && (0, ax.jsx)(DU.e, {
          className: "SeasonPassHeaderTabs",
          ariaLabel: Px("seasonPass:title"),
          options: [{
            value: "pass",
            label: Px("seasonPass:passTab")
          }, {
            value: "gifting",
            label: `\ud83c\udf81 ${Px("seasonPass:giftingTab")}`
          }],
          value: Zx.value,
          onChange: Zx.onChange,
          padTabs: "2"
        })]
      })
    }
    var Za = gx(4586),
      Pa = gx(4485),
      Ua = gx(4568),
      ba = gx(37019),
      Fa = gx(734);
    var fa = gx(4595),
      za = gx(4378),
      ka = gx(4415),
      sa = gx(37055),
      aa = gx(4096),
      wa = gx(4098);

    function Na(xx) {
      let {
        reward: px
      } = xx;
      const {
        t: gx
      } = (0, fx.D)(), {
        userContext: Zx
      } = (0, vx.c)(), Px = (0, cx.b)(), Ux = Zx.getOwnedCosmeticPacks(), bx = (0, Ik.s)(px);
      if ("cosmetic" !== px.kind || null === px.pack || !Ux.includes(px.pack) || null === bx) return null;
      const zx = function(xx, px, gx) {
        if (0 === Object.keys(gx.cosmetics).length) return null === gx.emote ? null : (0, aa.o)(xx).includes(gx.emote) ? [] : [
          ["emote", (0, aa.e)(xx, gx.emote)]
        ];
        const Zx = (0, wa.c)(xx.dailyDrop, px);
        return (0, aa.i)(gx.cosmetics, xx.getPlayerCosmetics(), px, ((xx, px) => (0, wa.d)(Zx, xx, px)))
      }(Zx, Ux, bx);
      if (null === zx) return null;
      const sx = 0 === zx.length;
      return (0, ax.jsxs)(kx.g, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: sx,
        onClick: () => {
          (0, sa.c)(Zx, zx), Px()
        },
        children: [sx && (0, ax.jsx)(Fx.b, {
          name: "check"
        }), gx(sx ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }

    function la(xx, px, gx, Zx, Px) {
      const Ux = (0, ax.jsxs)(ax.Fragment, {
        children: [(0, ax.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, ax.jsx)(Za.e, {
            reward: gx
          })
        }), (0, ax.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, ax.jsx)("b", {
            children: xx("seasonPass:skipCardTitle", {
              tier: Zx
            })
          }), (0, ax.jsx)("span", {
            children: xx("seasonPass:skipCardDetail", {
              reward: (0, Ik.l)(gx, xx, px)
            })
          })]
        })]
      });
      return (0, tz.k)(xx("seasonPass:skipTitle"), Ux, Px, "seasonPassSkip")
    }
    async function Ia(xx, px) {
      const gx = await ms.e.skipToTier(xx, px);
      return pp.premiumCurrencyWalletStore.refresh(), null === gx && (0, Gp.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${xx}:${px}`
      }), gx
    }

    function ca(xx, px) {
      (0, fp.usePurchasesAllowed)(), (0, Fp.i)();
      const gx = px && (0, Az.g)(ix.d.id, Date.now());
      return (0, mF.l)() && (!xx || gx)
    }

    function va(xx) {
      let {
        waitingCount: px,
        hasHyperRank: gx,
        accruing: Zx
      } = xx;
      const {
        t: Px
      } = (0, fx.D)(), Ux = ca(gx, Zx), bx = Zx && (0, Az.g)(ix.d.id, Date.now());
      if (!Ux) return null;
      const Fx = () => {
        (0, Jp.d)({
          productId: Jz.k.id,
          start: "ask",
          source: "seasonPassGift"
        })
      };
      return gx ? (0, ax.jsx)("div", {
        className: "SeasonPassHyperUpsell",
        children: (0, ax.jsxs)(kx.w, {
          className: "SeasonPassHyperUpsellButton",
          onClick: Fx,
          children: [Vz.b, " ", Px("homePage:giftHyperRank")]
        })
      }) : (0, ax.jsxs)("div", {
        className: "SeasonPassHyperUpsell",
        children: [px > 0 && (0, ax.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === px ? Px("seasonPass:hyperRewardWaiting") : Px("seasonPass:hyperRewardsWaiting", {
            count: px
          })
        }), (0, ax.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, ax.jsxs)(kx.w, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              da("seasonPass")
            },
            children: [(0, ax.jsx)(iF.c, {}), " ", Px("homePage:getHyperRank")]
          }), px > 0 && (0, ax.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: px
          })]
        }), bx && (0, ax.jsxs)(kx.S, {
          className: "SeasonPassHyperUpsellGift",
          ariaLabel: Px("homePage:giftHyperRank"),
          onClick: Fx,
          children: [Vz.b, (0, ax.jsxs)("span", {
            className: "SeasonPassHyperUpsellGiftText",
            children: [" ", Px("general:gift")]
          })]
        })]
      })
    }

    function da(xx) {
      (0, Az.g)(ix.d.id, Date.now()) ? (0, Jp.d)({
        productId: Jz.k.id,
        start: "me",
        source: xx
      }) : (0, Dp.p)({
        mode: "self",
        source: xx,
        openItem: "superRank"
      })
    }

    function Ya(xx) {
      let {
        reward: px,
        rewardKey: gx,
        tileState: Px,
        claiming: Ux,
        hasHyperRank: bx,
        skipPrice: zx,
        confirmedSkipPrice: sx,
        onClaim: wx,
        closePreview: Nx,
        reopenPreview: lx
      } = xx;
      const {
        t: Ix,
        selectedLanguage: cx
      } = (0, fx.D)(), vx = (0, fp.usePurchasesAllowed)(), [dx, Yx] = (0, Zx.useState)(!1), [qx, hx] = (0, Zx.useState)(null), nx = (0, Zx.useRef)(!1), ox = (0, Zx.useRef)(!0), {
        tier: Lx
      } = gx;
      (0, Zx.useEffect)((() => (ox.current = !0, () => {
        ox.current = !1
      })), []), (0, Zx.useEffect)((() => {
        null === sx || nx.current || (nx.current = !0, Yx(!0), Ia(Lx, sx).then((xx => {
          ox.current ? (Yx(!1), hx(xx)) : null !== xx && Dg.f.showMessage({
            translationKey: xx
          })
        })))
      }), [sx, Lx]);
      return (0, ax.jsxs)(ax.Fragment, {
        children: [(0, ax.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === Px && (0, ax.jsx)(Na, {
            reward: px
          }), "claimable" === Px && (0, ax.jsx)(kx.p, {
            loading: Ux,
            padDefaultFocus: !0,
            onClick: wx,
            children: Ix("seasonPass:claimShort")
          }), (null !== zx || dx) && (0, ax.jsx)(kx.p, {
            className: "SeasonPassRewardPreviewSkip",
            loading: dx,
            padDefaultFocus: !0,
            onClick: () => {
              null !== zx && (async xx => {
                Nx();
                const gx = await la(Ix, cx.code, px, Lx, xx);
                lx(gx ? xx : null)
              })(zx)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${Lx}:${zx}`
            },
            children: (0, ax.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [Ix("seasonPass:skipToTier", {
                tier: Lx
              }), (0, ax.jsx)("span", {
                children: "\xb7"
              }), (0, ax.jsx)(ls.d, {
                amount: null !== zx && void 0 !== zx ? zx : sx
              })]
            })
          }), !bx && vx && (0, ax.jsxs)(kx.w, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              Nx(), da("seasonPassLocked")
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: "cosmetic" === px.kind ? px.id : px.kind
            },
            children: [(0, ax.jsx)(iF.c, {}), " ", Ix("homePage:getHyperRank")]
          })]
        }), null !== qx && (0, ax.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, ax.jsx)(Fx.b, {
            name: "triangle-exclamation"
          }), " ", Ix(qx)]
        })]
      })
    }
    let qa = null;

    function ha(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      na((0, ax.jsx)(Ta, {
        reward: xx,
        rewardKey: px,
        confirmedSkipPrice: gx
      }))
    }

    function na(xx) {
      const px = xp.NotificationProvider.showCustomPopup({
        body: xx
      });
      qa = px, px.getResult().finally((() => {
        qa === px && (qa = null)
      }))
    }

    function oa() {
      var xx;
      null === (xx = qa) || void 0 === xx || xx.tearDownNotification()
    }
    const La = {
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function Ta(xx) {
      var px;
      let {
        reward: gx,
        rewardKey: Px,
        confirmedSkipPrice: Ux
      } = xx;
      const {
        t: zx,
        selectedLanguage: kx
      } = (0, fx.D)(), {
        userContext: sx
      } = (0, vx.c)(), wx = (0, ms.i)("listen"), Nx = "loaded" === wx.status ? wx.view : null, lx = (0, Ik.z)(gx), Ix = (0, Zx.useMemo)((() => null === lx ? (0, Ik.s)(gx) : null), [gx, lx]), {
        tier: cx,
        track: dx
      } = Px, Yx = null !== Nx && cx === Nx.config.tierCount, qx = null !== (px = null === Nx || void 0 === Nx ? void 0 : Nx.tileState(Px)) && void 0 !== px ? px : null, hx = (0, fa.g)((0, Ik.p)(gx));
      return (0, ax.jsxs)("div", {
        className: bx()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${dx}`, {
          SeasonPassRewardPreviewFinal: Yx
        }),
        children: [(0, ax.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, ax.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: zx("seasonPass:previewTier", {
              tier: cx
            })
          }), (0, ax.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === dx ? (0, ax.jsx)(iF.c, {}) : (0, ax.jsx)(Fx.b, {
              name: "star"
            }), zx("hyper" === dx ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), Yx && (0, ax.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: zx("seasonPass:finalReward")
          })]
        }), (0, ax.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: (0, Ik.l)(gx, zx, kx.code)
        }), (0, ax.jsxs)("div", {
          className: bx()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== hx.src
          }),
          style: null !== hx.src ? {
            "--previewGameArt": `url("${hx.src}")`
          } : void 0,
          children: [null !== lx && (0, ax.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, ax.jsx)(za.b, {
              profileEffect: lx,
              name: sx.getPlayerName(),
              cosmetics: sx.getPlayerCosmetics()
            })
          }), null !== Ix && (0, ax.jsx)(Ba, {
            outfit: Ix
          }), null === lx && null === Ix && (0, ax.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, ax.jsx)(Za.e, {
              reward: gx
            })
          })]
        }), null !== Nx && null !== qx && "empty" !== qx && (0, ax.jsxs)(ax.Fragment, {
          children: [(0, ax.jsxs)("div", {
            className: bx()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${qx}`),
            children: [(0, ax.jsx)(Fx.b, {
              name: La[qx]
            }), Ca(zx, Nx, Px, qx)]
          }), (0, ax.jsx)(Ya, {
            reward: gx,
            rewardKey: Px,
            tileState: qx,
            claiming: "loaded" === wx.status && wx.claimingKeys.has((0, Es.o)(Px)),
            hasHyperRank: Nx.state.hasHyperRank,
            skipPrice: (0, Es.n)(Nx) && ("free" === dx || Nx.state.hasHyperRank) ? (0, Ua.j)(Nx.config, Nx.state.xp, cx) : null,
            confirmedSkipPrice: Ux,
            onClaim: () => {
              ms.e.claim(Px)
            },
            closePreview: oa,
            reopenPreview: xx => {
              ha(gx, Px, xx)
            }
          })]
        })]
      })
    }

    function Ca(xx, px, gx, Zx) {
      let {
        tier: Px,
        track: Ux
      } = gx;
      const bx = "hyper" === Ux && !px.state.hasHyperRank;
      switch (Zx) {
        case "claimed":
          return xx("seasonPass:claimed");
        case "claimable":
          return xx("seasonPass:previewClaimable");
        case "needsHyper":
          return xx("seasonPass:previewNeedsHyper");
        default:
          return (0, Es.n)(px) ? xx(bx ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: Px
          }) : xx("seasonPass:seasonOver")
      }
    }

    function Ha(xx) {
      return void 0 !== xx && !((px = xx).endsWith("_none") || px === Fa.f);
      var px
    }

    function Ba(xx) {
      let {
        outfit: px
      } = xx;
      const {
        userContext: gx
      } = (0, vx.c)(), Px = (0, Zx.useRef)(null), {
        previewEmote: Ux,
        playEmote: bx
      } = (0, ka.c)(), Fx = px.emote;
      return (0, ax.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, ax.jsx)(Zx.Suspense, {
          fallback: (0, ax.jsx)(Tx.e, {}),
          children: (0, ax.jsx)(qk.e, {
            ref: Px,
            framing: "showcase",
            forcedCosmetics: px.cosmetics,
            turntableFromYaw: Ha(px.cosmetics.cape) || Ha(px.cosmetics.back) ? ba.d.showcase.yaw : null,
            dk: Ux.id,
            emotePlaySeq: Ux.seq,
            onReady: () => {
              var xx, px;
              null === (xx = Px.current) || void 0 === xx || xx.resetCamera(), null === (px = Px.current) || void 0 === px || px.setAllCosmetics(gx.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== Fx && bx(Fx)
            }
          })
        })
      })
    }

    function ea(xx) {
      let {
        view: px
      } = xx;
      const {
        t: gx,
        selectedLanguage: Px
      } = (0, fx.D)(), {
        config: Ux,
        state: bx
      } = px, Fx = Ux.tierCount, zx = (0, Es.n)(px) ? (0, Ua.j)(Ux, bx.xp, Fx) : null, [sx, wx] = (0, Zx.useState)(null), Nx = (0, Zx.useRef)(!0);
      if ((0, Zx.useEffect)((() => (Nx.current = !0, () => {
          Nx.current = !1
        })), []), null === zx && null === sx) return null;
      return (0, ax.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, ax.jsx)(Cs.h, {
          tooltipInner: (0, ax.jsx)("div", {
            className: "CircleInfoTooltip",
            children: gx(bx.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, ax.jsx)(kx.p, {
            loading: null !== sx,
            onClick: () => {
              null !== zx && null === sx && (async xx => {
                const px = (0, Ua.f)(Ux, {
                  tier: Fx,
                  track: bx.hasHyperRank ? "hyper" : "free"
                });
                if (!await la(gx, Px.code, px, Fx, xx)) return;
                wx(xx);
                const Zx = await Ia(Fx, xx);
                Nx.current && wx(null), null !== Zx && Dg.f.showMessage({
                  translationKey: Zx
                })
              })(zx)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${Fx}:${zx}`
            },
            children: (0, ax.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [gx("seasonPass:unlockAll"), (0, ax.jsx)("span", {
                children: "\xb7"
              }), (0, ax.jsx)(ls.d, {
                amount: null !== zx && void 0 !== zx ? zx : sx
              })]
            })
          })
        })
      })
    }
    var Xa = gx(37058),
      ya = gx(37063);

    function Da(xx) {
      var px, gx;
      let {
        view: Px,
        claimingKeys: Ux,
        hyperWaitingCount: Fx,
        onClaim: zx
      } = xx;
      const {
        t: kx
      } = (0, fx.D)(), sx = (0, Zx.useRef)(null), wx = (0, Zx.useRef)(null);
      (0, vk.d)(wx);
      const {
        config: Nx,
        tier: lx,
        xpIntoTier: Ix,
        xpForNextTier: cx,
        state: dx
      } = Px, Yx = (0, vx.c)().userContext.getOwnedCosmeticPacks(), qx = (0, Es.n)(Px), hx = ca(dx.hasHyperRank, qx), nx = (0, Zx.useRef)(!1), ox = null !== (px = null === (gx = Px.claimable[0]) || void 0 === gx ? void 0 : gx.tier) && void 0 !== px ? px : Math.min(lx + 1, Nx.tierCount), [Lx, Tx] = (0, Zx.useState)(Ja), Cx = (0, Zx.useRef)(!1), Hx = (0, Zx.useRef)(null);
      (0, Zx.useLayoutEffect)((() => {
        const xx = sx.current;
        if (!nx.current) {
          const px = xx.querySelector(`[data-tier="${ox}"]`).getBoundingClientRect(),
            gx = xx.getBoundingClientRect();
          xx.scrollLeft += px.left - gx.left - .3 * xx.clientWidth, xx.scrollTop += px.top - gx.top - .3 * xx.clientHeight, Hx.current = {
            left: xx.scrollLeft,
            top: xx.scrollTop
          }
        }
        if (Cx.current) return;
        const px = function(xx) {
          const px = xx.getBoundingClientRect();
          let gx = 1 / 0,
            Zx = -1 / 0;
          for (const Px of xx.querySelectorAll(".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)")) {
            const xx = Px.getBoundingClientRect();
            if (xx.right > px.left && xx.left < px.right && xx.bottom > px.top && xx.top < px.bottom) {
              const xx = Number(Px.getAttribute("data-tier"));
              gx = Math.min(gx, xx - 1), Zx = Math.max(Zx, xx + 1)
            }
          }
          return {
            from: gx,
            to: Zx
          }
        }(xx);
        Tx((xx => px.from >= xx.from && px.to <= xx.to ? xx : {
          from: Math.min(xx.from, px.from),
          to: Math.max(xx.to, px.to)
        }))
      }), [ox]);
      const Bx = Nx.tierCount;
      (0, ya.e)((() => {
        let xx, px = Math.ceil(Bx / Ka),
          gx = 0;
        return function Zx() {
          if (px--, px <= 0) return Cx.current = !0, void Tx(Qa);
          Tx((xx => Number.isFinite(xx.from) ? {
            from: xx.from - Ka,
            to: xx.to + Ka
          } : Qa)), gx = requestAnimationFrame((() => {
            xx = setTimeout(Zx, 0)
          }))
        }(), () => {
          cancelAnimationFrame(gx), clearTimeout(xx)
        }
      }), [Bx]), (0, Zx.useEffect)((() => {
        const xx = sx.current;

        function px(px) {
          nx.current = !0, Math.abs(px.deltaY) <= Math.abs(px.deltaX) || xx.scrollWidth <= xx.clientWidth || (px.preventDefault(), xx.scrollLeft += px.deltaY)
        }
        return xx.addEventListener("wheel", px, {
          passive: !1
        }), () => {
          xx.removeEventListener("wheel", px)
        }
      }), []);
      const ex = cx > 0 ? Ix / cx : 1;
      return (0, ax.jsxs)("div", {
        className: bx()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !dx.hasHyperRank
        }),
        children: [(0, ax.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, ax.jsxs)("div", {
            className: bx()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !dx.hasHyperRank || hx
            }),
            ref: wx,
            children: [(0, ax.jsx)(Pa.b, {
              track: "hyper",
              name: kx("seasonPass:hyperTrack"),
              locked: !dx.hasHyperRank
            }), (0, ax.jsx)(va, {
              waitingCount: Fx,
              hasHyperRank: dx.hasHyperRank,
              accruing: qx
            })]
          }), (0, ax.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, ax.jsx)(Pa.b, {
              track: "free",
              name: kx("seasonPass:freeTrack")
            })
          })]
        }), (0, ax.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: sx,
          onPointerDown: () => {
            nx.current = !0
          },
          onScroll: xx => {
            const px = Hx.current,
              {
                scrollLeft: gx,
                scrollTop: Zx
              } = xx.currentTarget;
            Cx.current || (null === px || void 0 === px ? void 0 : px.left) === gx && px.top === Zx || (Cx.current = !0, Tx(Qa))
          },
          children: (0, ax.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [Nx.tiers.map((xx => {
              const px = xx.tier,
                gx = function(xx, px, gx) {
                  if (xx <= px) return "reached";
                  return gx && xx === px + 1 ? "earning" : "locked"
                }(px, lx, qx),
                Zx = "earning" === gx,
                bx = px === Nx.tierCount;
              return (0, ax.jsx)(Wa, {
                tierRewards: xx,
                final: bx,
                drawTiles: bx || px >= Lx.from && px <= Lx.to,
                nodeState: gx,
                progress: Zx ? ex : 0,
                freeState: Px.tileState({
                  tier: px,
                  track: "free"
                }),
                hyperState: Px.tileState({
                  tier: px,
                  track: "hyper"
                }),
                freeClaiming: Ux.has((0, Es.o)({
                  tier: px,
                  track: "free"
                })),
                hyperClaiming: Ux.has((0, Es.o)({
                  tier: px,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, Ik.g)(Nx, {
                  tier: px,
                  track: "free"
                }, Yx),
                hyperOwnedSuperGems: (0, Ik.g)(Nx, {
                  tier: px,
                  track: "hyper"
                }, Yx),
                hasHyperRank: dx.hasHyperRank,
                onClaim: zx
              }, px)
            })), (0, ax.jsx)(ea, {
              view: Px
            })]
          })
        })]
      })
    }
    const Ja = {
        from: 1 / 0,
        to: -1 / 0
      },
      Qa = {
        from: -1 / 0,
        to: 1 / 0
      },
      Ka = 3;
    const Wa = (0, Zx.memo)((function(xx) {
      let {
        tierRewards: px,
        final: gx,
        drawTiles: Zx,
        nodeState: Px,
        progress: Ux,
        freeState: Fx,
        hyperState: fx,
        freeClaiming: zx,
        hyperClaiming: kx,
        freeOwnedSuperGems: sx,
        hyperOwnedSuperGems: wx,
        hasHyperRank: Nx,
        onClaim: lx
      } = xx;
      const {
        tier: Ix
      } = px;
      return (0, ax.jsxs)("div", {
        className: bx()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: gx
        }),
        "data-tier": Ix,
        children: [(0, ax.jsx)(Oa, {
          tier: Ix,
          track: "hyper",
          reward: Zx ? px.hyper : null,
          tileState: fx,
          claiming: kx,
          ownedSuperGems: wx,
          hyperMark: ta(Nx, fx),
          final: gx,
          onClaim: lx
        }), (0, ax.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, ax.jsx)("span", {
            className: bx()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
              SeasonPassTrackRoadFilled: "reached" === Px
            }),
            children: "earning" === Px && (0, ax.jsx)("span", {
              className: "SeasonPassTrackRoadProgress",
              style: {
                "--seasonPassRoadProgress": 100 * Ux + "%"
              }
            })
          }), (0, ax.jsx)("span", {
            className: bx()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
              SeasonPassTrackRoadFilled: "reached" === Px
            })
          }), (0, ax.jsx)(Xa.e, {
            tier: Ix,
            state: Px,
            progress: Ux
          })]
        }), (0, ax.jsx)(Oa, {
          tier: Ix,
          track: "free",
          reward: Zx ? px.free : null,
          tileState: Fx,
          claiming: zx,
          ownedSuperGems: sx,
          hyperMark: null,
          final: gx,
          onClaim: lx
        })]
      })
    }));

    function ta(xx, px) {
      return xx ? null : "claimed" === px ? "bolt" : "padlock"
    }

    function Oa(xx) {
      let {
        tier: px,
        track: gx,
        reward: Zx,
        tileState: Px,
        claiming: Ux,
        ownedSuperGems: bx,
        hyperMark: Fx,
        final: zx,
        onClaim: kx
      } = xx;
      const {
        t: sx
      } = (0, fx.D)();
      return Zx ? (0, ax.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${gx}`,
        children: (0, ax.jsx)(Za.h, {
          reward: Zx,
          tileState: Px,
          track: gx,
          size: "large",
          onClaim: () => {
            kx({
              tier: px,
              track: gx
            })
          },
          claiming: Ux,
          hyperMark: Fx,
          ownedSuperGems: bx,
          onPreview: () => {
            ha(Zx, {
              tier: px,
              track: gx
            })
          },
          children: zx && (0, ax.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: sx("seasonPass:finalReward")
          })
        })
      }) : (0, ax.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${gx}`
      })
    }
    var Va = gx(6244),
      Ma = gx(4451);

    function Ga(xx, px) {
      return null === xx ? {
        name: px("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : Sa(xx)
    }

    function Sa(xx) {
      var px;
      return {
        name: null !== (px = Dz.c[xx].displayName) && void 0 !== px ? px : xx,
        previewUrl: (0, Ma.b)(xx)
      }
    }

    function ua(xx) {
      let {
        className: px,
        onBeforeOpen: gx
      } = xx;
      const {
        t: Zx
      } = (0, fx.D)();
      return (0, fp.usePurchasesAllowed)() ? (0, ax.jsxs)(kx.p, {
        className: px,
        onClick: () => {
          null === gx || void 0 === gx || gx(), (0, Dp.p)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, ax.jsx)(Fx.b, {
          name: "gift"
        }), " ", Zx("store:sendGift")]
      }) : null
    }

    function ia(xx, px, gx) {
      let Zx = null;
      return null !== gx && (Zx = gx.unlocked[px] ? 0 : xx.superGems - gx.superGems), {
        pack: xx.pack,
        earnedBy: (0, ax.jsx)(ls.d, {
          amount: xx.superGems
        }),
        toGo: Zx
      }
    }

    function ra(xx, px) {
      na((0, ax.jsx)(ma, {
        prize: xx,
        accruing: px
      }))
    }

    function ma(xx) {
      let {
        prize: {
          pack: px,
          earnedBy: gx,
          toGo: Px
        },
        accruing: Ux
      } = xx;
      const {
        t: zx
      } = (0, fx.D)(), kx = Ga(px, zx), sx = (0, Zx.useMemo)((() => null === px ? null : (0, Ik.h)(px)), [px]), wx = function(xx, px, gx) {
        if (null === px) return null;
        if (0 === px) return xx("seasonPass:giftingUnlocked");
        return gx ? xx("seasonPass:giftingPreviewLocked", {
          superGems: px.toLocaleString()
        }) : xx("seasonPass:seasonOver")
      }(zx, Px, Ux);
      return (0, ax.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, ax.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, ax.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: gx
          }), (0, ax.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, ax.jsx)(Fx.b, {
              name: "gift"
            }), zx("seasonPass:giftingTab")]
          })]
        }), (0, ax.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: kx.name
        }), (0, ax.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== sx && (0, ax.jsx)(Ba, {
            outfit: sx
          }), null === sx && (0, ax.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, ax.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== kx.previewUrl && (0, ax.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: kx.previewUrl,
                alt: "",
                draggable: !1
              }), null === kx.previewUrl && (0, ax.jsx)(Fx.b, {
                name: "crown"
              })]
            })
          })]
        }), null === px && (0, ax.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: zx("seasonPass:giftingUltraCharacterText")
        }), null !== wx && (0, ax.jsxs)("div", {
          className: bx()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === Px
          }),
          children: [(0, ax.jsx)(Fx.b, {
            name: 0 === Px ? "check" : "lock"
          }), wx]
        }), 0 !== Px && Ux && (0, ax.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, ax.jsx)(ua, {
            onBeforeOpen: oa
          })
        })]
      })
    }

    function Ea(xx) {
      let {
        config: px,
        own: gx,
        accruing: Zx
      } = xx;
      const {
        t: Px
      } = (0, fx.D)();
      return (0, ax.jsxs)("aside", {
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, ax.jsxs)("div", {
          children: [(0, ax.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, ax.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: Px("seasonPass:giftingExplainerTitle")
            }), (0, ax.jsx)(Cs.e, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, ax.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, ax.jsx)("li", {
                  children: Px("seasonPass:giftingUltraCharacterText")
                }), (0, ax.jsx)("li", {
                  children: Px("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, ax.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: Px("seasonPass:giftingExplainerText")
          })]
        }), (0, ax.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [px.tiers.map(((xx, px) => (0, ax.jsx)(ja, {
            prize: ia(xx, px, gx),
            accruing: Zx
          }, xx.pack))), (0, ax.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), px.topPacks.map(((xx, Ux) => (0, ax.jsx)(ja, {
            prize: {
              pack: xx,
              earnedBy: Px("seasonPass:giftingTopPlaces", {
                places: px.topPackPlaces
              }),
              toGo: null !== gx && void 0 !== gx && gx.topPacksOwned[Ux] ? 0 : null
            },
            accruing: Zx
          }, xx))), (0, ax.jsx)(ja, {
            prize: {
              pack: null,
              earnedBy: Px("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: Zx
          })]
        }), Zx && (0, ax.jsx)(ua, {
          className: "SeasonGiftingExplainerCta"
        })]
      })
    }

    function ja(xx) {
      let {
        prize: px,
        accruing: gx
      } = xx;
      const {
        t: Zx
      } = (0, fx.D)(), Px = Ga(px.pack, Zx);
      return (0, ax.jsxs)("button", {
        type: "button",
        className: bx()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === px.pack
        }),
        onClick: () => {
          ra(px, gx)
        },
        children: [(0, ax.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== Px.previewUrl && (0, ax.jsx)("img", {
            src: Px.previewUrl,
            alt: "",
            draggable: !1
          }), null === Px.previewUrl && (0, ax.jsx)(Fx.b, {
            name: "crown"
          })]
        }), (0, ax.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: Px.name
        }), (0, ax.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: px.earnedBy
        })]
      })
    }
    var Ra = gx(6250),
      Aa = gx(4566),
      xw = gx(4384);

    function pw(xx) {
      let {
        leaderboard: px,
        config: gx
      } = xx;
      const {
        t: Zx
      } = (0, fx.D)(), Px = (0, Va.d)(px), Ux = (0, Ma.b)(gx.topPacks[0]), {
        userContext: zx
      } = (0, vx.c)(), kx = (0, Ra.h)(gx.tiers, px.own.superGems, zx.playerHasRank("developer")) ? px.own.superGems : null, sx = gx.tiers.length;
      return (0, ax.jsxs)("section", {
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, ax.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: Zx("seasonPass:giftingLeaderboard")
        }), 0 === px.entries.length && (0, ax.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: Zx("seasonPass:giftingEmpty")
        }), px.entries.length > 0 && (0, ax.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: px.entries.map((xx => (0, ax.jsxs)("li", {
            className: bx()("SeasonGiftingRow", {
              SeasonGiftingRowOwn: xx.isOwn,
              SeasonGiftingRowTop: null !== xx.topPlace
            }),
            children: [(0, ax.jsx)("span", {
              className: "SeasonGiftingRank",
              children: xx.rank
            }), (0, ax.jsx)("div", {
              className: "SeasonGiftingPlayer",
              children: (0, ax.jsx)(xw.d, {
                playerSocialPreview: {
                  ...xx.player,
                  location: {
                    status: "offline"
                  }
                },
                showLocation: !1
              })
            }), 1 === xx.topPlace && (0, ax.jsx)("span", {
              className: "SeasonGiftingRowCrown",
              title: Zx("seasonPass:giftingWinsCharacter"),
              "aria-label": Zx("seasonPass:giftingWinsCharacter"),
              role: "img",
              children: (0, ax.jsx)(Fx.b, {
                name: "crown"
              })
            }), null !== xx.topPlace && null !== Ux && (0, ax.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: Ux,
              alt: Zx("seasonPass:giftingWinsCape"),
              title: Zx("seasonPass:giftingWinsCape"),
              draggable: !1
            }), (0, ax.jsx)(gw, {
              superGems: xx.superGems,
              lastTier: sx
            })]
          }, xx.player.name)))
        }), null !== Px && (0, ax.jsxs)("div", {
          className: "SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow",
          children: ["number" === typeof Px && (0, ax.jsxs)(ax.Fragment, {
            children: [(0, ax.jsx)("span", {
              className: "SeasonGiftingRank",
              children: Px.toLocaleString()
            }), (0, ax.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: Zx("seasonPass:giftingYou")
            })]
          }), "unnumbered" === Px && (0, ax.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: Zx("seasonPass:giftingYou")
          }), "unranked" === Px && (0, ax.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: Zx("seasonPass:giftingNotRanked", {
              places: Aa.f.toLocaleString()
            })
          }), (0, ax.jsx)(gw, {
            superGems: kx,
            lastTier: sx
          })]
        })]
      })
    }

    function gw(xx) {
      let {
        superGems: px,
        lastTier: gx
      } = xx;
      const {
        t: Zx
      } = (0, fx.D)();
      return null === px ? (0, ax.jsx)(Cs.e, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: Zx("seasonPass:giftingTotalsHidden", {
          tier: gx
        })
      }) : (0, ax.jsx)(ls.d, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: px
      })
    }

    function Zw(xx) {
      let {
        config: px,
        own: gx,
        accruing: Px
      } = xx;
      const {
        t: Ux
      } = (0, fx.D)(), {
        superGems: zx,
        unlocked: kx
      } = gx, sx = px.tiers[px.tiers.length - 1], wx = kx.every(Boolean), Nx = Math.min((0, Ra.e)(px.tiers, zx), px.tiers.length - 1);
      return (0, ax.jsxs)("section", {
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, ax.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, ax.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: Ux("seasonPass:giftingYourGifts")
          }), wx && Px && (0, ax.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: Ux("seasonPass:giftingAllUnlocked")
          }), !Px && (0, ax.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: Ux("seasonPass:seasonOver")
          })]
        }), (0, ax.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": Ux("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": sx.superGems,
          "aria-valuenow": Math.min(zx, sx.superGems),
          "aria-valuetext": Ux("seasonPass:giftingTotalA11y", {
            superGems: zx.toLocaleString()
          })
        }), (0, ax.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: px.tiers.map(((xx, fx) => {
            const sx = Sa(xx.pack),
              wx = (0, Va.b)(px.tiers, fx, zx);
            return (0, ax.jsxs)(Zx.Fragment, {
              children: [(0, ax.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, ax.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * wx + "%"
                  }
                }), fx === Nx && (0, ax.jsx)("span", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": wx
                  },
                  children: (0, ax.jsx)(ls.d, {
                    amount: zx
                  })
                })]
              }), (0, ax.jsxs)("button", {
                type: "button",
                className: bx()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: kx[fx]
                }),
                onClick: () => {
                  ra(ia(xx, fx, gx), Px)
                },
                children: [(0, ax.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, ax.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: Ux("seasonPass:previewTier", {
                      tier: fx + 1
                    })
                  }), null !== sx.previewUrl && (0, ax.jsx)("img", {
                    src: sx.previewUrl,
                    alt: "",
                    draggable: !1
                  }), kx[fx] && (0, ax.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: Ux("seasonPass:giftingUnlocked"),
                    children: (0, ax.jsx)(Fx.b, {
                      name: "check"
                    })
                  })]
                }), (0, ax.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: sx.name
                }), (0, ax.jsx)(ls.d, {
                  className: "SeasonGiftingRoadAmount",
                  amount: xx.superGems
                })]
              })]
            }, xx.pack)
          }))
        })]
      })
    }
    var Pw = gx(6256);

    function Uw(xx) {
      let {
        seasonId: px,
        config: gx,
        accruing: Zx
      } = xx;
      const {
        t: Px
      } = (0, fx.D)(), {
        state: Ux,
        retry: bx
      } = (0, Pw.b)(px, !0), Fx = (0, vx.c)().userContext.getOwnedCosmeticPacks(), zx = "loaded" === Ux.status ? {
        superGems: Ux.leaderboard.own.superGems,
        unlocked: (0, Va.f)(gx.tiers, Ux.leaderboard.own.superGems, Fx),
        topPacksOwned: gx.topPacks.map((xx => Fx.includes(xx)))
      } : null;
      return (0, ax.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, ax.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === Ux.status && (0, ax.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, ax.jsx)(Tx.e, {})
          }), "error" === Ux.status && (0, ax.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, ax.jsxs)("div", {
              className: "SeasonPassScreenNotice",
              children: [(0, ax.jsx)("p", {
                className: "SeasonPassScreenMessage",
                children: Px("seasonPass:errorLoadGifting")
              }), (0, ax.jsx)(kx.g, {
                className: "SeasonPassScreenRetry",
                onClick: bx,
                children: Px("seasonPass:retry")
              })]
            })
          }), "loaded" === Ux.status && null !== zx && (0, ax.jsxs)(ax.Fragment, {
            children: [(0, ax.jsx)(Zw, {
              config: gx,
              own: zx,
              accruing: Zx
            }), (0, ax.jsx)(pw, {
              leaderboard: Ux.leaderboard,
              config: gx
            })]
          })]
        }), (0, ax.jsx)(Ea, {
          config: gx,
          own: zx,
          accruing: Zx
        })]
      })
    }

    function bw(xx) {
      let {
        show: px
      } = xx;
      return px ? (0, ax.jsx)(Fw, {}) : null
    }

    function Fw() {
      const {
        t: xx
      } = (0, fx.D)(), px = (0, ms.i)();
      (0, Zx.useEffect)((() => oa), []);
      const [gx, Px] = (0, rs.g)((xx => {
        (0, Gp.reportAnalyticsClick)({
          id: "season_pass.open",
          value: xx
        })
      }));
      return (0, ax.jsxs)("div", {
        className: "SeasonPassScreen",
        children: ["loading" === px.status && (0, ax.jsx)(Tx.e, {}), "error" === px.status && (0, ax.jsxs)("div", {
          className: "SeasonPassScreenNotice",
          children: [(0, ax.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: xx("seasonPass:errorLoad")
          }), (0, ax.jsx)(kx.g, {
            className: "SeasonPassScreenRetry",
            onClick: () => {
              ms.e.retry()
            },
            children: xx("seasonPass:retry")
          })]
        }), "noSeason" === px.status && (0, ax.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, ax.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, Ik.c)(xx)
          })
        }), "loaded" === px.status && (0, ax.jsx)(fw, {
          view: px.view,
          claimingKeys: px.claimingKeys,
          tab: gx,
          onTabChange: Px
        })]
      })
    }

    function fw(xx) {
      let {
        view: px,
        claimingKeys: gx,
        tab: Zx,
        onTabChange: Px
      } = xx;
      const {
        t: Ux
      } = (0, fx.D)(), Fx = px.config.gifting, zx = null !== Fx && "gifting" === Zx, kx = px.config.tiers.filter((xx => "needsHyper" === px.tileState({
        tier: xx.tier,
        track: "hyper"
      }))).length, sx = gx.size > 0;
      return (0, ax.jsxs)("div", {
        className: bx()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: zx
        }),
        children: [(0, ax.jsx)(ga, {
          view: px,
          claiming: sx,
          tabs: null !== Fx ? {
            value: Zx,
            onChange: Px
          } : null
        }), zx && (0, ax.jsx)(Uw, {
          seasonId: px.state.seasonId,
          config: Fx,
          accruing: (0, Es.n)(px)
        }, px.state.seasonId), !zx && (0, ax.jsxs)(ax.Fragment, {
          children: [(0, ax.jsx)(Da, {
            view: px,
            claimingKeys: gx,
            hyperWaitingCount: kx,
            onClaim: zw
          }), (0, ax.jsxs)("div", {
            className: "SeasonPassScreenActions",
            children: [(0, ax.jsx)(pa, {
              count: px.claimable.length,
              claiming: sx
            }), (0, ax.jsx)(va, {
              waitingCount: kx,
              hasHyperRank: px.state.hasHyperRank,
              accruing: (0, Es.n)(px)
            })]
          })]
        })]
      })
    }

    function zw(xx) {
      ms.e.claim(xx).catch((xx => {
        console.error("Failed to claim season pass reward", xx)
      }))
    }
    var kw = gx(3758),
      sw = gx(6692);
    var aw = gx(5054),
      ww = gx(37068);
    const Nw = (0, gx(4031).c)() ? {
        Label: (0, Zx.lazy)((() => Promise.all([gx.e(283), gx.e(344), gx.e(282), gx.e(290), gx.e(345), gx.e(343)]).then((() => gx(44984))).then((xx => ({
          default: xx.AchievementsTabLabel
        }))))),
        Shown: (0, Zx.lazy)((() => Promise.all([gx.e(283), gx.e(344), gx.e(282), gx.e(290), gx.e(345), gx.e(343)]).then((() => gx(44984))).then((xx => ({
          default: xx.AchievementsTabShown
        }))))),
        Body: (0, Zx.lazy)((() => Promise.all([gx.e(283), gx.e(344), gx.e(282), gx.e(290), gx.e(345), gx.e(343)]).then((() => gx(44984)))))
      } : null,
      lw = xx => {
        let {
          action: px,
          padAction: gx
        } = xx;
        const {
          isTouchScreen: Zx
        } = (0, Hx.p)(["isTouchScreen"]), Px = (0, oP.w)();
        return Zx && !Px ? null : (0, ax.jsx)(IP.c, {
          className: "EverythingMenuTabKey",
          noaAction: px,
          padHidesKey: !0,
          padMenuShortcut: gx
        })
      },
      Iw = (0, Zx.memo)((function() {
        const {
          t: xx
        } = (0, fx.D)(), {
          gameState: px,
          openEverythingMenuName: gx,
          crosshairGameView: Ux,
          everythingMenuOverLoadingScreen: Fx
        } = (0, Hx.p)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: zx
        } = (0, vx.c)(), sx = (0, Ib.g)(Date.now()), wx = (0, fp.usePurchasesAllowed)(), Nx = (0, Dp.I)(), {
          view: lx
        } = (0, Xg.w)(), Ix = "dot" === Nx || null === Nx && "ready" === (null === lx || void 0 === lx ? void 0 : lx.kind), cx = (xx, px) => (0, ax.jsx)(lw, {
          action: xx,
          padAction: px
        }), [dx, Yx] = (0, Zx.useState)(null), [hx, nx] = (0, Zx.useState)(null), ox = (0, Zx.useRef)(null), Lx = (0, Zx.useRef)(null);
        (0, Zx.useEffect)((() => {
          var xx;
          const px = null === (xx = Lx.current) || void 0 === xx ? void 0 : xx.querySelector(".EverythingMenuTabActive");
          null === px || void 0 === px || px.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [gx]);
        const Tx = {
            ..."inGame" === px ? {} : (0, kx.$)({
              focusOnClick: !1
            }),
            ...ob.e
          },
          Cx = xx => {
            const px = (0, Lb.g)((px => {
              (0, kx.Y)(px.currentTarget), Hx.e.set({
                openEverythingMenuName: xx
              })
            }), "pointerup");
            return {
              ...Tx,
              onPointerDown: xx => {
                Tx.onPointerDown(xx), px.onPointerDown(xx)
              },
              onPointerUp: xx => {
                Tx.onPointerUp(xx), px.onPointerUp(xx)
              },
              onClick: px.onClick
            }
          },
          Bx = Nw && (0, ax.jsx)("div", {
            ...Cx(Ap.q),
            "data-pad-tab": !0,
            "data-pad-selected": gx === Ap.q ? "true" : void 0,
            className: bx()("EverythingMenuTab EverythingMenuTabAchievements", {
              EverythingMenuTabActive: gx === Ap.q
            }),
            children: (0, ax.jsx)(Zx.Suspense, {
              fallback: null,
              children: (0, ax.jsx)(Nw.Label, {})
            })
          }),
          ex = null !== gx;
        (0, Zx.useEffect)((() => {
          gx === Ap.k.CUSTOMISATION ? (0, Gp.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, kw.g)()
          }) : null === gx && Hx.e.get("everythingMenuOverLoadingScreen") && Hx.e.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [gx]);
        const Xx = gx !== Ap.k.COSMETIC_SHOP && !Ux,
          Dx = gx === Ap.k.SHOP;
        async function Jx() {
          await async function() {
            if (!dx) return;
            await dx(), Yx(null)
          }(), Hx.e.set({
            openEverythingMenuName: null
          })
        }
        const Qx = (0, Zx.useRef)(null),
          Kx = (0, Zx.useCallback)((() => null !== Qx.current && (0, os.e)(Qx.current)), []);

        function Wx() {
          Kx() || Jx()
        }(0, Zx.useEffect)((() => (0, Cz.M)(Kx)), [Kx]);
        const tx = (0, Zx.useMemo)((() => "inGame" === px ? {
            text: xx("settingsMenu:exitGame"),
            onClick: () => {
              (0, ns.c)()
            }
          } : (0, yx.isDiscordClient)() ? {
            text: xx("settingsMenu:exitGame"),
            onClick: () => {
              Rp.bloxdSdkManager.discordActivity().then((xx => {
                xx.exit("User exited the game")
              }))
            }
          } : null), [px, xx]),
          Ox = ex && !Ux,
          Vx = "inGame" !== px,
          Mx = Ox && Vx,
          Gx = Vx || gx === Ap.q;
        (0, Zx.useLayoutEffect)((() => {
          if (Mx) return Hx.e.set({
            menuCoversPage: !0
          }), () => {
            Hx.e.set({
              menuCoversPage: !1
            })
          }
        }), [Mx]);
        const Sx = (0, Zx.useRef)(null);
        ! function(xx, px) {
          (0, Zx.useEffect)((() => {
            var gx;
            const Zx = (0, sw.h)();
            if (!px || null === Zx || !(0, sw.d)({
                site: yx.siteUsed,
                isMobileApp: (0, qx.isMobileApp)(),
                isTouchScreen: Hx.e.get("isTouchScreen")
              })) return;
            const Px = null === (gx = xx.current) || void 0 === gx ? void 0 : gx.querySelector(".EverythingMenuBackButton");
            return Px ? Zx(Px) : void 0
          }), [xx, px])
        }(Sx, Ox && !(0, Cz.n)(gx) && "inGame" === px);
        const ux = (0, ax.jsx)("div", {
          className: bx()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== hx
          }),
          onClick: Wx,
          children: (0, ax.jsx)(kx.m, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, ax.jsx)(Tb.b, {
          showing: ex,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: Dx,
          doGameplayStartStopOnShow: "inGame" === px,
          children: (0, ax.jsx)(Hb.e, {
            className: bx()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: Fx
            }),
            show: Ox,
            children: (0, ax.jsx)(Cb.b, {
              close: Wx,
              togglePointerLock: !1,
              closeClassnameList: null !== hx ? fz : void 0,
              closeOnPressBackground: kz,
              children: (0, ax.jsxs)("div", {
                className: "EverythingMenu",
                ref: Sx,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": Gx ? "1" : "0.85"
                },
                children: [!(0, Cz.n)(gx) && (0, ax.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, ax.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [tx && (0, ax.jsx)(kx.e, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: () => {
                        tx.onClick()
                      },
                      children: tx.text
                    }), ex && wx && (0, ax.jsx)("div", {
                      ...Tx,
                      className: "EverythingMenuWallet",
                      title: xx("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, Dp.p)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, ax.jsx)(hs.f, {})
                    })]
                  }), (0, ax.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: Lx,
                    "data-pad-tabs": "1",
                    children: [(0, ax.jsxs)("div", {
                      ...Cx(Ap.k.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": gx === Ap.k.SETTINGS ? "true" : void 0,
                      className: bx()("EverythingMenuTab", {
                        EverythingMenuTabActive: gx === Ap.k.SETTINGS
                      }),
                      children: [xx("general:settings"), cx("OpenSettings", "pause")]
                    }), (0, ax.jsxs)("div", {
                      ...Cx(Ap.k.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": gx === Ap.k.CUSTOMISATION ? "true" : void 0,
                      className: bx()("EverythingMenuTab", {
                        EverythingMenuTabActive: gx === Ap.k.CUSTOMISATION
                      }),
                      children: [xx("general:player"), cx("OpenCharacterCustomization")]
                    }), qx.featureFlags.useSocialFeatures && (0, ax.jsxs)("div", {
                      ...Cx(Ap.k.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": gx === Ap.k.SOCIAL ? "true" : void 0,
                      className: bx()("EverythingMenuTab", {
                        EverythingMenuTabActive: gx === Ap.k.SOCIAL
                      }),
                      ...(0, Gp.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, gx === Ap.k.SOCIAL),
                      children: [xx("socialBar:social"), (0, ax.jsx)(is.b, {})]
                    }), sx && (0, ax.jsx)("div", {
                      ...Cx(Ap.k.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": gx === Ap.k.SEASON_PASS ? "true" : void 0,
                      className: bx()("EverythingMenuTab", {
                        EverythingMenuTabActive: gx === Ap.k.SEASON_PASS
                      }),
                      children: (0, Ik.H)(xx, sx.seasonId)
                    }), Bx && Nw && (0, ax.jsx)(Zx.Suspense, {
                      fallback: Bx,
                      children: (0, ax.jsx)(Nw.Shown, {
                        children: Bx
                      })
                    }), (0, Xg.o)(lx) && (0, ax.jsxs)("div", {
                      ...Cx(Ap.k.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": gx === Ap.k.COSMETIC_SHOP ? "true" : void 0,
                      className: bx()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: gx === Ap.k.COSMETIC_SHOP
                      }),
                      children: [(0, ax.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: xx("store:title")
                      }), "new" === Nx && (0, ax.jsx)(ck, {}), Ix && (0, ax.jsx)("span", {
                        className: "EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === px && (0, ax.jsxs)("div", {
                      ...Cx(Ap.k.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": gx === Ap.k.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: bx()("EverythingMenuTab", {
                        EverythingMenuTabActive: gx === Ap.k.LOBBY_LEADERBOARD
                      }),
                      children: [xx("general:lobby"), cx("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, ax.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: ux
                  })]
                }), (0, Cz.n)(gx) && null === hx && ux, (0, Cz.n)(gx) && null !== hx && (0, Px.createPortal)(ux, hx), (0, ax.jsxs)("div", {
                  ref: Qx,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  children: [(0, ax.jsx)(Nb, {
                    show: gx === Ap.k.SETTINGS,
                    setBeforeResumeCallback: Yx
                  }), (0, ax.jsx)(qb, {
                    show: gx === Ap.k.CUSTOMISATION
                  }), (0, ax.jsx)(Df.Provider, {
                    value: nx,
                    children: (0, ax.jsx)(Zx.Suspense, {
                      fallback: null,
                      children: (0, ax.jsx)(qz, {
                        show: gx === Ap.k.SHOP
                      })
                    })
                  }), (0, ax.jsx)(Xz, {
                    show: gx === Ap.k.LOBBY_LEADERBOARD
                  }), wx && (0, ax.jsx)(qs, {
                    show: gx === Ap.k.COSMETIC_SHOP
                  }), !wx && (0, ax.jsx)(zs, {
                    show: gx === Ap.k.COSMETIC_SHOP
                  }), (0, ax.jsx)(Ss, {
                    show: gx === Ap.k.SOCIAL
                  }), (0, ax.jsx)(bw, {
                    show: gx === Ap.k.SEASON_PASS
                  }), Nw && gx === Ap.q && (0, ax.jsx)(Zx.Suspense, {
                    fallback: null,
                    children: (0, ax.jsx)(Nw.Body, {})
                  })]
                }), (0, ax.jsx)(Zx.Suspense, {
                  fallback: null,
                  children: (0, ax.jsx)(ww.f, {})
                }), !(0, qx.isMobileApp)() && (0, aw.j)() && (0, Bb.e)(zx.getPlayerRanks()) && (0, ax.jsx)(Hb.e, {
                  ref: ox,
                  className: bx()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: Dx
                  }),
                  show: Xx,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, ax.jsx)(Ls.c, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: ox
                    },
                    showing: ex && Xx,
                    verticalAlign: "center",
                    horizontalAlign: Dx ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  37028: (xx, px, gx) => {
    gx.d(px, {
      d: () => Nx,
      e: () => Ix
    });
    gx(37036);
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(1429),
      Fx = gx(1770),
      fx = gx(4161),
      zx = gx(1693),
      kx = gx(3840),
      sx = gx(4477),
      ax = gx(2866),
      wx = gx(1526);

    function Nx(xx) {
      let {
        endsAt: px,
        className: gx,
        children: Zx
      } = xx;
      return (0, wx.jsxs)("span", {
        className: Ux()("NewPlayerDealClock", gx),
        children: [(0, wx.jsx)(zx.b, {
          name: "hourglass"
        }), (0, wx.jsx)(fx.g, {
          toTime: px
        }), Zx]
      })
    }

    function lx(xx) {
      let {
        offered: px,
        needsLogin: gx,
        busy: Zx,
        highlight: Px,
        lit: fx,
        onBuy: zx
      } = xx;
      const {
        t: Nx
      } = (0, bx.D)(), {
        pack: lx
      } = px, Ix = (0, sx.g)(px.package);
      return (0, wx.jsxs)("div", {
        className: Ux()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Px
        }),
        children: [(0, wx.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [fx && (0, wx.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, wx.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, wx.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, wx.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, wx.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, wx.jsx)("img", {
            src: ax.d[px.tier],
            alt: "",
            draggable: !1
          }), (0, wx.jsx)("span", {
            className: "NewPlayerDealTag",
            children: Nx("newPlayerDeal:tag")
          })]
        }), (0, wx.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, wx.jsx)(kx.d, {
            className: "NewPlayerDealPackAmount",
            amount: lx.gems
          }), (0, wx.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Nx("newPlayerDeal:split", {
              usual: lx.usualGems.toLocaleString(),
              bonus: (lx.gems - lx.usualGems).toLocaleString()
            })
          })]
        }), (0, wx.jsx)(Fx.p, {
          className: "NewPlayerDealBuy",
          loading: Zx,
          onClick: zx,
          ariaLabel: Nx("newPlayerDeal:buyLabel", {
            amount: lx.gems.toLocaleString(),
            price: Ix
          }),
          children: Nx(gx ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: Ix
          })
        })]
      })
    }

    function Ix(xx) {
      let {
        view: px,
        needsLogin: gx,
        busy: Px,
        highlight: Fx,
        lit: fx = !1,
        limitBelow: zx = !0,
        onBuy: kx
      } = xx;
      const {
        t: sx
      } = (0, bx.D)();
      return (0, wx.jsxs)("div", {
        className: Ux()("NewPlayerDealPacks", px.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [px.packs.map(((xx, px) => (0, wx.jsxs)(Zx.Fragment, {
          children: [px > 0 && (0, wx.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, wx.jsx)("i", {})
          }), (0, wx.jsx)(lx, {
            offered: xx,
            needsLogin: gx,
            busy: Px,
            highlight: Fx === xx.pack.packageId,
            lit: fx,
            onBuy: () => {
              kx(xx)
            }
          })]
        }, xx.pack.packageId))), zx && (0, wx.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, wx.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: sx("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  37045: (xx, px, gx) => {
    gx.d(px, {
      d: () => hx,
      g: () => ox
    });
    gx(37036);
    var Zx = gx(4244),
      Px = gx(1812),
      Ux = gx(4239),
      bx = gx(4280),
      Fx = gx(4306),
      fx = gx(4259),
      zx = gx(1429),
      kx = gx(1648),
      sx = gx(1369),
      ax = gx(1770),
      wx = gx(1693),
      Nx = gx(3840),
      lx = gx(4191),
      Ix = gx(4137),
      cx = gx(4144),
      vx = gx(4150),
      dx = gx(1526);
    const Yx = new Fx.d(fx.getBillingClient, fx.addPurchaseRecordListener);

    function qx(xx, px) {
      null !== xx && (0, Ix.m)(xx) || ((0, Px.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${px.pack.packageId}`
      }), null !== xx && (0, Ix.q)(xx), hx(px.pack.gems))
    }

    function hx(xx) {
      kx.NotificationProvider.showCustomPopup({
        body: px => (0, dx.jsx)(nx, {
          gems: xx,
          close: px
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function nx(xx) {
      let {
        gems: px,
        close: gx
      } = xx;
      const {
        t: Zx
      } = (0, zx.D)();
      return (0, dx.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, dx.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, dx.jsx)(wx.b, {
            name: "circle-check"
          }), (0, dx.jsx)(Nx.d, {
            amount: px
          }), (0, dx.jsx)("span", {
            children: Zx("newPlayerDeal:added")
          })]
        }), (0, dx.jsx)(ax.p, {
          className: "NewPlayerDealAddedOk",
          onClick: gx,
          children: Zx("general:ok")
        })]
      })
    }

    function ox(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: gx
      } = (0, sx.c)(), Px = (xx, gx) => {
        px(), (0, Ux.d)(xx, gx, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: Fx,
        notice: zx,
        buy: kx
      } = (0, bx.b)(Px), ax = (0, fx.usePageBillingEligible)(gx), wx = (0, cx.m)(), Nx = null === wx ? !ax : wx.guest && !gx.isLoggedIn();
      return {
        purchaseUnderWay: Fx,
        notice: zx,
        needsLogin: Nx,
        buyPack: function(px, Ux) {
          (0, Ix.z)("new_player_deal.buy", (0, vx.b)(px.arm, xx, Ux.pack.packageId)), null === wx ? kx(function(xx) {
            return {
              sku: xx.pack.packageId,
              tier: xx.tier,
              amount: xx.pack.gems,
              bonusPercent: 0,
              package: xx.package
            }
          }(Ux), null, "newPlayerDeal", {
            followPending: !1
          }).then((xx => {
            ! function(xx, px, gx) {
              const Px = (0, Ix.e)(px);
              switch (xx.kind) {
                case "completed":
                  qx(Px, gx);
                  break;
                case "pending":
                case "blocked":
                  Yx.followForPage(xx.intentId, (() => {
                    lx.premiumCurrencyWalletStore.refresh(), qx(Px, gx)
                  }));
                  break;
                case "unknownPackage":
                  (0, Ix.F)(px, null);
                  break;
                case "failed":
                  xx.errorKey === Zx.c.newPlayerDealUnavailable && (0, Ix.F)(px, null)
              }
            }(xx, gx, Ux)
          })) : Nx ? Px(Ux.pack.packageId, null) : qx((0, Ix.e)(gx), Ux)
        }
      }
    }
  },
  36943: (xx, px, gx) => {
    gx.d(px, {
      e: () => sx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(1812),
      bx = gx(1809),
      Fx = gx(2570),
      fx = gx(2357),
      zx = gx(1526);

    function kx(xx) {
      return Array.isArray(xx) ? xx.map((xx => "object" === typeof xx && "style" in xx && xx.style ? {
        ...xx,
        style: {
          ...xx.style,
          colour: void 0,
          color: void 0
        }
      } : xx)) : xx
    }

    function sx(xx) {
      var px, gx;
      let {
        title: Zx,
        buttonText: sx,
        onClick: ax,
        analyticsClick: wx,
        touchPressOn: Nx,
        compact: lx = !1
      } = xx;
      return (0, zx.jsxs)("div", {
        className: Px()("ShopHyperOffer", {
          Compact: lx
        }),
        "data-pad-focusable": !0,
        ...(0, Ux.getAnalyticsClickAttributes)(wx),
        ...Nx ? (0, bx.g)(ax, Nx) : {
          onClick: ax
        },
        children: [(0, zx.jsx)(Fx.c, {
          className: "ShopHyperOfferLogo"
        }), (0, zx.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, zx.jsx)(fx.e, {
            text: null !== (px = kx(Zx)) && void 0 !== px ? px : ""
          })
        }), !lx && void 0 !== sx && (0, zx.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, zx.jsx)(fx.e, {
            text: null !== (gx = kx(sx)) && void 0 !== gx ? gx : ""
          })
        })]
      })
    }
  },
  36814: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ix
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(6216),
      bx = gx(1429),
      Fx = gx(1693),
      fx = gx(1770),
      zx = gx(1834),
      kx = gx(1648),
      sx = gx(4018),
      ax = gx(1526);
    const wx = {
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

    function Nx(xx) {
      let {
        platform: px
      } = xx;
      const gx = "youtube" === px;
      return (0, ax.jsxs)("span", {
        className: Px()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: gx
        }),
        children: [gx && (0, ax.jsx)(sx.e, {
          variant: "white"
        }), !gx && (0, ax.jsx)(Fx.b, {
          name: wx[px].icon,
          kit: "brands"
        })]
      })
    }

    function lx(xx) {
      let {
        platform: px,
        link: gx,
        editable: Zx,
        userContext: Px,
        onLinksUpdated: sx
      } = xx;
      const {
        t: lx
      } = (0, bx.D)(), Ix = wx[px];
      if (!gx && !Zx) return null;

      function cx() {
        var xx;
        if (!Px || !sx) return;
        kx.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Ix.name
            }
          },
          prefixText: Ux.t[px],
          placeholderText: "playBloxd",
          initialValue: null !== (xx = null === gx || void 0 === gx ? void 0 : gx.handle) && void 0 !== xx ? xx : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: gx ? "general:remove" : void 0
        }).getResult().then((async xx => {
          if ("notificationTornDown" !== xx && null !== xx) try {
            "submit" === xx.type ? await zx.e.setSocialLink(Px, px, xx.value) : await zx.e.clearSocialLink(Px, px), sx()
          } catch (gx) {
            console.error("Failed to update social link", gx), kx.NotificationProvider.showAlertPopup({
              title: gx.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (gx) {
        const xx = `@${gx.handle}`;
        return (0, ax.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: Ix.color
          },
          href: gx.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, ax.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, ax.jsx)(Nx, {
              platform: px
            }), (0, ax.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, ax.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: xx
              })
            })]
          }), Zx && (0, ax.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, fx.$)({
              stopPropagation: !0
            }),
            onClick: xx => {
              xx.stopPropagation(), xx.preventDefault(), cx()
            },
            children: (0, ax.jsx)(Fx.b, {
              name: "pen-to-square"
            })
          }), !Zx && (0, ax.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, ax.jsx)(Fx.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, ax.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: Ix.color
        },
        ...(0, fx.$)(),
        onClick: () => {
          cx()
        },
        children: [(0, ax.jsx)(Nx, {
          platform: px
        }), (0, ax.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, ax.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Ix.name
          }), (0, ax.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: lx("homePage:profileSocialLinkAdd")
          })]
        }), (0, ax.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, ax.jsx)(Fx.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Ix(xx) {
      let {
        socialLinks: px,
        editable: gx = !1,
        userContext: Zx,
        onLinksUpdated: Px
      } = xx;
      if (!gx && 0 === px.length) return null;
      const bx = new Map(px.map((xx => [xx.platform, xx]))),
        Fx = gx ? Ux.p : px.map((xx => xx.platform));
      return (0, ax.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, ax.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Fx.map((xx => (0, ax.jsx)(lx, {
            platform: xx,
            link: bx.get(xx),
            editable: gx,
            userContext: Zx,
            onLinksUpdated: Px
          }, xx)))
        })
      })
    }
  },
  36970: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(1526);

    function bx(xx) {
      let {
        owned: px,
        total: gx
      } = xx;
      return gx <= 1 ? null : (0, Ux.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: gx
        }, ((xx, gx) => (0, Ux.jsx)("span", {
          className: Px()("TierPip", {
            Filled: gx < px
          })
        }, gx)))
      })
    }
  },
  37024: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ux
    });
    var Zx = gx(74),
      Px = gx(5493);

    function Ux() {
      const [xx, px] = (0, Zx.useState)(!1);
      return (0, Zx.useLayoutEffect)((() => {
        let xx = !0;
        return (0, Px.g)().then((() => {
          xx && px(!0)
        })), () => {
          xx = !1
        }
      }), []), xx
    }
  },
  37055: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx
    });
    var Zx = gx(2406),
      Px = gx(1834);
    const Ux = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(xx, px) {
        xx !== this.userContext && this.sendHeld(), this.userContext = xx;
        for (const [Zx, Px] of px) this.pending.set(Zx, Px);
        if (null !== this.timer) return;
        const gx = this.lastSentAt + 1100 - Date.now();
        gx <= 0 ? this.send(xx) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), gx), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(xx) {
        const px = Array.from(this.pending, (xx => {
          let [px, gx] = xx;
          return {
            RP: px,
            AP: gx
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), Px.e.updateCosmetics(xx, px).catch((xx => {
          console.error("Failed to update cosmetics", xx)
        }))
      }
    };

    function bx(xx, px) {
      for (const [gx, Zx] of px) xx.setPlayerCosmetics(gx, Zx);
      if (null === Zx.gameBridge.latest("connectedGame").websocketUrl) Ux.save(xx, px);
      else
        for (const [gx, Px] of px) Zx.gameBridge.send("updateMyCosmetic", {
          RP: gx,
          AP: Px
        })
    }
  },
  36884: (xx, px, gx) => {
    gx.d(px, {
      e: () => lx,
      f: () => Nx
    });
    gx(36889);
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(74),
      bx = gx(36880);

    function Fx(xx, px) {
      return Math.max(1, Math.round(xx * px))
    }

    function fx(xx, px) {
      const gx = px * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        Zx = function(xx, px) {
          if (xx.lines) return Fx(xx.lineThickness, px) % 2;
          if (xx.dot) return Fx(xx.dotSize, px) % 2;
          return zx(xx, px) % 2
        }(xx, px),
        Px = kx(xx.lineThickness * gx, Zx),
        Ux = Fx(xx.lineLength, gx),
        bx = Math.round(xx.gap * gx),
        fx = xx.outline > 0 ? Fx(xx.outline, gx) : 0,
        ax = [];
      if (xx.lines && (ax.push({
          x: Px + bx,
          y: 0,
          w: Ux,
          h: Px,
          arm: "right"
        }), ax.push({
          x: -bx - Ux,
          y: 0,
          w: Ux,
          h: Px,
          arm: "left"
        }), ax.push({
          x: 0,
          y: Px + bx,
          w: Px,
          h: Ux,
          arm: "down"
        }), xx.tStyle || ax.push({
          x: 0,
          y: -bx - Ux,
          w: Px,
          h: Ux,
          arm: "up"
        }), 0 === bx && ax.push({
          x: 0,
          y: 0,
          w: Px,
          h: Px
        })), xx.dot) {
        const px = kx(xx.dotSize * gx, Zx),
          Ux = xx.lines && 0 === bx && xx.dotSize > xx.lineThickness ? Math.max(px, Px + 2) : px,
          Fx = (Px - Ux) / 2;
        ax.push({
          x: Fx,
          y: Fx,
          w: Ux,
          h: Ux
        })
      }
      const wx = ax.map((xx => ({
        ...xx,
        x: xx.x - fx,
        y: xx.y - fx,
        w: xx.w + 2 * fx,
        h: xx.h + 2 * fx
      })));
      let Nx = null,
        lx = null;
      if (xx.circle) {
        const px = Fx(xx.circleThickness, gx),
          Ux = function(xx, px) {
            return xx + (xx % 2 === px ? 0 : 1)
          }(zx(xx, gx), Zx),
          bx = (Px - Ux) / 2;
        Nx = sx(bx, Ux, px), fx > 0 && (lx = sx(bx - fx, Ux + 2 * fx, px + 2 * fx))
      }
      return {
        cell: Px,
        fills: ax,
        outlines: fx > 0 ? wx : [],
        ring: Nx,
        ringOutline: lx
      }
    }

    function zx(xx, px) {
      return Math.round(xx.circleRadius * px * 2 + Fx(xx.circleThickness, px))
    }

    function kx(xx, px) {
      return Math.max(2 - px, 2 * Math.round((xx - px) / 2) + px)
    }

    function sx(xx, px, gx) {
      const Zx = 2 * gx >= px - 1;
      return {
        x: xx,
        y: xx,
        size: px,
        border: Math.min(gx, Math.floor(px / 2)),
        filled: Zx
      }
    }
    var ax = gx(1526);
    const wx = 1.4;

    function Nx(xx, px) {
      return xx && px ? `scale(${wx})` : "scale(1)"
    }

    function lx(xx) {
      return "classic" === xx.settings.style ? (0, ax.jsx)(vx, {
        ...xx
      }) : (0, ax.jsx)(Lx, {
        ...xx
      })
    }
    const Ix = .125;

    function cx(xx, px) {
      const gx = {};
      if (xx.color !== bx.d.color && (gx.color = (0, bx.h)(xx.color)), xx.opacity !== bx.d.opacity && (gx.opacity = xx.opacity / 100), xx.outline !== bx.d.outline || xx.outlineColor !== bx.d.outlineColor) {
        const px = xx.outline,
          Zx = (0, bx.h)(xx.outlineColor);
        gx.textShadow = px > 0 ? `-${px}px 0 ${Zx}, 0 ${px}px ${Zx}, ${px}px 0 ${Zx}, 0 -${px}px ${Zx}` : "none"
      }
      if (xx.size !== bx.d.size) {
        const Zx = xx.size / 100;
        gx.fontSize = px ? `calc(max(1.3rem, 18px) * ${Zx})` : `calc(1.3rem * ${Zx})`, gx.marginTop = `-${Ix}em`, gx.transformOrigin = `50% calc(50% + ${Ix}em)`
      }
      return gx
    }

    function vx(xx) {
      let {
        settings: px,
        touch: gx,
        inPreview: Zx,
        inEditor: Ux,
        pressed: bx = !1,
        pressRef: Fx
      } = xx;
      return (0, ax.jsx)("div", {
        className: Px()("Crosshair", {
          Touch: gx,
          CrosshairInPreview: Zx,
          CrosshairInEditor: Ux || Zx
        }),
        ref: Fx,
        style: {
          transform: Nx(bx, px.growOnClick),
          ...cx(px, gx)
        },
        children: "+"
      })
    }

    function dx(xx, px) {
      return xx / px + "px"
    }

    function Yx(xx, px, gx, Zx) {
      return {
        ...nx(xx, px, gx),
        width: dx(xx.w, gx),
        height: dx(xx.h, gx),
        background: Zx
      }
    }

    function qx(xx, px, gx) {
      return {
        left: dx(xx.x, px),
        top: dx(xx.y, px),
        width: dx(xx.size, px),
        height: dx(xx.size, px),
        borderWidth: dx(xx.border, px),
        borderColor: gx,
        background: xx.filled ? gx : void 0
      }
    }
    const hx = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function nx(xx, px, gx) {
      const [Zx, Px] = xx.arm ? hx[xx.arm] : [0, 0], Ux = Math.round(px * gx);
      return {
        left: dx(xx.x + Zx * Ux, gx),
        top: dx(xx.y + Px * Ux, gx)
      }
    }

    function ox(xx) {
      return xx.arm ? {
        "data-arm": xx.arm,
        "data-x": xx.x,
        "data-y": xx.y
      } : {}
    }

    function Lx(xx) {
      let {
        settings: px,
        inPreview: gx,
        inEditor: Zx,
        pressed: Fx = !1,
        spread: zx,
        spreadRef: kx
      } = xx;
      const sx = (0, Ux.useRef)(null),
        {
          box: Nx,
          dpr: lx
        } = function(xx) {
          const [px, gx] = (0, Ux.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Ux.useLayoutEffect)((() => {
            const px = xx.current;
            if (!px) return;
            const Zx = () => {
              const xx = px.getBoundingClientRect(),
                Zx = window.devicePixelRatio || 1;
              gx((px => px.dpr === Zx && px.box.left === xx.left && px.box.top === xx.top && px.box.width === xx.width && px.box.height === xx.height ? px : {
                box: {
                  left: xx.left,
                  top: xx.top,
                  width: xx.width,
                  height: xx.height
                },
                dpr: Zx
              }))
            };
            Zx();
            const Px = new ResizeObserver(Zx);
            return Px.observe(px), window.addEventListener("resize", Zx), window.addEventListener("scroll", Zx, !0), () => {
              Px.disconnect(), window.removeEventListener("resize", Zx), window.removeEventListener("scroll", Zx, !0)
            }
          }), [xx]), px
        }(sx),
        Ix = (0, Ux.useRef)(lx);
      Ix.current = lx;
      const cx = fx(px, lx, Fx && px.growOnClick ? wx : 1),
        vx = function(xx, px, gx) {
          const Zx = Math.round((xx.left + xx.width / 2) * gx - px / 2),
            Px = Math.round((xx.top + xx.height / 2) * gx - px / 2);
          return {
            x: Zx / gx - xx.left,
            y: Px / gx - xx.top
          }
        }(Nx, cx.cell, lx),
        dx = (0, bx.h)(px.color),
        hx = (0, bx.h)(px.outlineColor),
        Lx = (0, Ux.useRef)(0);
      (0, Ux.useLayoutEffect)((() => {
        if (kx) return kx.current = xx => {
          var px;
          Lx.current = xx, null === (px = sx.current) || void 0 === px || px.querySelectorAll("[data-arm]").forEach((px => {
            Object.assign(px.style, nx(function(xx) {
              return {
                x: Number(xx.dataset.x),
                y: Number(xx.dataset.y),
                arm: xx.dataset.arm
              }
            }(px), xx, Ix.current))
          }))
        }, () => {
          kx.current = null
        }
      }), [kx]);
      const Tx = null !== zx && void 0 !== zx ? zx : Lx.current;
      return (0, ax.jsx)("div", {
        ref: sx,
        className: Px()("CrosshairShapes", {
          CrosshairInPreview: gx,
          CrosshairInEditor: Zx || gx,
          CrosshairSpreads: void 0 !== kx
        }),
        children: (0, ax.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: vx.x,
            top: vx.y,
            opacity: px.opacity / 100
          },
          children: (0, ax.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [cx.ringOutline && (0, ax.jsx)("div", {
              className: "CrosshairRing",
              style: qx(cx.ringOutline, lx, hx)
            }), cx.outlines.map(((xx, px) => (0, ax.jsx)("div", {
              className: "CrosshairPart",
              ...ox(xx),
              style: Yx(xx, Tx, lx, hx)
            }, `o${px}`))), cx.ring && (0, ax.jsx)("div", {
              className: "CrosshairRing",
              style: qx(cx.ring, lx, dx)
            }), cx.fills.map(((xx, px) => (0, ax.jsx)("div", {
              className: "CrosshairPart",
              ...ox(xx),
              style: Yx(xx, Tx, lx, dx)
            }, `f${px}`)))]
          })
        })
      })
    }
  },
  36897: (xx, px, gx) => {
    gx.d(px, {
      b: () => kx,
      c: () => Ix,
      g: () => lx
    });
    var Zx = gx(36880);
    const Px = "XH1-",
      Ux = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      bx = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      Fx = ["color", "outlineColor"],
      fx = 1 + 3 * Fx.length + bx.length + 1,
      zx = Math.ceil(8 * fx / Math.log2(62)),
      kx = Px.length + zx;

    function sx(xx) {
      let px = 90;
      for (const gx of xx) px = 31 * px + gx & 255;
      return px
    }
    const ax = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      wx = BigInt(ax.length);

    function Nx(xx, px) {
      let gx = 0n;
      for (const Px of xx) {
        const xx = ax.indexOf(Px);
        if (xx < 0) return null;
        gx = gx * wx + BigInt(xx)
      }
      if (gx >> BigInt(8 * px) !== 0n) return null;
      const Zx = [];
      for (let Px = 0; Px < px; Px++) Zx.unshift(Number(0xffn & gx)), gx >>= 8n;
      return Zx
    }

    function lx(xx) {
      let px = "shapes" === xx.style ? 1 : 0;
      Ux.forEach(((gx, Zx) => {
        xx[gx] && (px |= 1 << Zx + 1)
      }));
      const gx = [px];
      for (const Px of Fx) {
        const px = (0, Zx.g)(Px, xx[Px]);
        gx.push(px >> 16 & 255, px >> 8 & 255, 255 & px)
      }
      for (const Px of bx) {
        const {
          min: px,
          step: Ux
        } = Zx.c[Px];
        gx.push(Math.round(((0, Zx.g)(Px, xx[Px]) - px) / Ux))
      }
      return gx.push(sx(gx)), Px + function(xx, px) {
        let gx = 0n;
        for (const Px of xx) gx = gx << 8n | BigInt(Px);
        let Zx = "";
        for (let Px = 0; Px < px; Px++) Zx = ax[Number(gx % wx)] + Zx, gx /= wx;
        return Zx
      }(gx, zx)
    }

    function Ix(xx) {
      for (const px of xx.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${zx}})`, "gi"))) {
        const xx = cx(Nx(px[1], fx));
        if (xx) return xx
      }
      return null
    }

    function cx(xx) {
      if (!xx || xx.length !== fx || sx(xx.slice(0, -1)) !== xx[xx.length - 1]) return null;
      const px = xx[0],
        gx = {
          ...Zx.d,
          style: 1 & px ? "shapes" : "classic"
        };
      Ux.forEach(((xx, Zx) => {
        gx[xx] = 0 !== (px & 1 << Zx + 1)
      }));
      let Px = 1;
      for (const Zx of Fx) gx[Zx] = xx[Px] << 16 | xx[Px + 1] << 8 | xx[Px + 2], Px += 3;
      for (const Ux of bx) {
        const {
          min: px,
          step: bx
        } = Zx.c[Ux];
        gx[Ux] = (0, Zx.g)(Ux, px + xx[Px] * bx), Px++
      }
      return gx
    }
  },
  36880: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx,
      d: () => Px,
      g: () => Ux,
      h: () => zx,
      l: () => fx,
      o: () => kx,
      r: () => Fx,
      u: () => bx
    });
    const Zx = {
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
      Px = Object.freeze({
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

    function Ux(xx, px) {
      var gx;
      const {
        min: Ux,
        max: bx,
        step: Fx
      } = Zx[xx];
      if (!Number.isFinite(px)) return Px[xx];
      const fx = (null !== (gx = String(Fx).split(".")[1]) && void 0 !== gx ? gx : "").length,
        zx = Number((Math.round(px / Fx) * Fx).toFixed(fx));
      return Math.min(bx, Math.max(Ux, zx))
    }

    function bx(xx, px, gx) {
      const Zx = "number" === typeof gx ? Ux(px, gx) : gx;
      return {
        ...xx,
        [px]: Zx
      }
    }

    function Fx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(Px).every((Zx => gx.includes(Zx) || xx[Zx] === px[Zx]))
    }

    function fx(xx) {
      return Fx(xx, Px)
    }

    function zx(xx) {
      return `#${xx.toString(16).padStart(6,"0")}`
    }

    function kx(xx) {
      const px = /^#?([0-9a-f]{6})$/i.exec(xx.trim());
      return px ? parseInt(px[1], 16) : null
    }
  },
  36900: (xx, px, gx) => {
    gx.d(px, {
      e: () => kx,
      g: () => sx,
      j: () => ax,
      m: () => wx
    });
    var Zx = gx(74),
      Px = gx(47),
      Ux = gx(36897),
      bx = gx(36880);
    const Fx = "crosshairCode";
    let fx = null;
    const zx = new Set;

    function kx() {
      if (null === fx) {
        var xx;
        const px = Px.e.getItem(Fx);
        fx = null !== (xx = "string" === typeof px ? (0, Ux.c)(px) : null) && void 0 !== xx ? xx : bx.d
      }
      return fx
    }

    function sx(xx) {
      fx = xx, (0, bx.l)(xx) ? Px.e.removeItem(Fx) : Px.e.setItem(Fx, (0, Ux.g)(xx));
      for (const px of zx) px()
    }

    function ax(xx) {
      return zx.add(xx), () => {
        zx.delete(xx)
      }
    }

    function wx() {
      const [xx, px] = (0, Zx.useState)(kx);
      return (0, Zx.useEffect)((() => {
        const xx = () => {
          px(kx())
        };
        return xx(), ax(xx)
      }), []), xx
    }
  },
  36974: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px,
      f: () => bx,
      h: () => Ux
    });
    var Zx = gx(74);
    const Px = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(xx) {
        var px;
        return null !== (px = this.inFlight.get(xx)) && void 0 !== px ? px : 0
      }
      setInFlight(xx, px) {
        this.getInFlight(xx) !== px && (this.inFlight.set(xx, px), this.notify())
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      getLanding(xx) {
        var px, gx;
        return null !== (px = null === (gx = this.landings.get(xx)) || void 0 === gx ? void 0 : gx.at(-1)) && void 0 !== px ? px : null
      }
      hasLanding(xx, px) {
        var gx, Zx;
        return null !== (gx = null === (Zx = this.landings.get(xx)) || void 0 === Zx ? void 0 : Zx.includes(px)) && void 0 !== gx && gx
      }
      addLanding(xx, px) {
        var gx;
        const Zx = null !== (gx = this.landings.get(xx)) && void 0 !== gx ? gx : [];
        return this.landings.set(xx, [...Zx, px]), this.notify(), () => {
          this.landings.set(xx, this.landings.get(xx).filter((xx => xx !== px))), this.notify()
        }
      }
      notify() {
        for (const xx of this.listeners) xx()
      }
    };

    function Ux(xx, px) {
      const [gx, Ux] = (0, Zx.useState)((() => Px.getInFlight(xx)));
      return (0, Zx.useLayoutEffect)((() => {
        const px = () => {
          Ux(Px.getInFlight(xx))
        };
        return px(), Px.subscribe(px)
      }), [xx]), Math.max(0, px - gx)
    }

    function bx(xx, px) {
      let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, Zx.useLayoutEffect)((() => {
        if (gx) return Px.addLanding(xx, px.current)
      }), [xx, px, gx])
    }
  },
  36909: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux,
      f: () => bx,
      g: () => fx,
      j: () => zx,
      m: () => Fx
    });
    var Zx = gx(110),
      Px = gx(2176);
    const Ux = ".bloxdreplay",
      bx = "application/octet-stream";

    function Fx() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Ux}`
    }

    function fx() {
      return !(0, Zx.isMobileApp)()
    }

    function zx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fx();
      return (0, Px.d)(new Blob([xx], {
        type: bx
      }), px), px
    }
  },
  37087: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx,
      e: () => Ux
    });
    var Zx = gx(11341);
    let Px = {
      open: async () => {
        throw new Error(Zx.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Ux(xx) {
      Px = xx
    }

    function bx() {
      return Px
    }
  },
  11341: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx,
      f: () => zx,
      j: () => kx,
      m: () => fx
    });
    var Zx = gx(32);
    const Px = 1500,
      Ux = 1e3,
      bx = {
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
      Fx = new Set(Object.values(bx).filter((xx => "Error" === xx.type)).map((xx => xx.text)));

    function fx(xx) {
      return xx instanceof Error && Fx.has(xx.message) ? xx.message : void 0
    }

    function zx(xx) {
      Zx.m.Ak("hideBottomMessage", xx.text)
    }

    function kx(xx) {
      var px;
      const gx = null !== (px = xx.timeoutMs) && void 0 !== px ? px : "Error" === xx.type ? Px : Ux;
      Zx.m.Ak("showBottomMessage", {
        message: xx.text,
        timeoutLength: gx,
        type: xx.type
      })
    }
  },
  36876: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux,
      f: () => Px
    });
    var Zx = gx(24);

    function Px(xx, px) {
      return xx && !px
    }

    function Ux() {
      return Px(Zx.e.get("isTouchScreen"), Zx.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  6692: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      h: () => Ux,
      k: () => Px
    });
    let Zx = null;

    function Px(xx) {
      Zx = xx
    }

    function Ux() {
      return Zx
    }

    function bx(xx) {
      return "bloxd" === xx.site && !xx.isMobileApp && !xx.isTouchScreen
    }
  },
  36980: (xx, px, gx) => {
    gx.d(px, {
      A: () => ax,
      E: () => fx,
      I: () => kx,
      M: () => cx,
      c: () => Ux,
      g: () => Px,
      i: () => Fx,
      k: () => sx,
      m: () => zx,
      q: () => bx,
      s: () => Nx,
      v: () => lx,
      x: () => vx
    });
    var Zx = gx(488);
    const Px = "bedwarsHud:",
      Ux = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function bx(xx) {
      if ("" !== xx) return {
        "--team": (0, Zx.U)(xx),
        "--teamText": (0, Zx.X)(xx)
      }
    }

    function Fx(xx) {
      return `${(0,Zx.S)(xx)} Bed`
    }

    function fx(xx) {
      const px = /^_?(\w+) Bed$/.exec(xx);
      return px ? (0, Zx.N)(px[1]) : null
    }

    function zx(xx, px) {
      return xx(`${Px}team_${px}`)
    }

    function kx(xx, px) {
      return [...xx.filter((xx => {
        let [gx] = xx;
        return gx === px
      })), ...xx.filter((xx => {
        let [gx] = xx;
        return gx !== px
      }))]
    }

    function sx(xx, px) {
      return xx(`${Px}phase_${px}`)
    }

    function ax(xx) {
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
    const wx = new Set(["armour", "damage", "generator"]);

    function Nx(xx, px, gx) {
      return wx.has(px) ? xx(`${Px}upgrade_${px}`, {
        level: (0, Zx.O)(gx)
      }) : xx("alarm" === px && gx >= 2 ? `${Px}upgrade_recallAlarm` : `${Px}upgrade_${px}`)
    }

    function lx(xx) {
      return xx.chest ? null : Ux.map((px => {
        let gx = 0;
        for (const Px of xx.player) {
          var Zx;
          if ((null === Px || void 0 === Px ? void 0 : Px.name) === px) gx += null !== (Zx = Px.amount) && void 0 !== Zx ? Zx : 1
        }
        return gx
      })).join(",")
    }

    function Ix(xx) {
      return xx.split(",").map(Number)
    }

    function cx(xx, px) {
      const gx = null === px ? void 0 : Ix(px);
      return Object.fromEntries(Ux.map(((px, Zx) => {
        var Px;
        const Ux = xx[px],
          bx = null !== (Px = null === Ux || void 0 === Ux ? void 0 : Ux.amount) && void 0 !== Px ? Px : 0,
          Fx = null === Ux || void 0 === Ux ? void 0 : Ux.inventoryAmount;
        return [px, gx && void 0 !== Fx ? Math.max(0, bx + gx[Zx] - Fx) : bx]
      })))
    }

    function vx(xx, px) {
      const gx = Ix(px);
      return Ux.every(((px, Zx) => {
        var Px;
        return (null === (Px = xx[px]) || void 0 === Px ? void 0 : Px.inventoryAmount) === gx[Zx]
      }))
    }
  },
  36844: (xx, px, gx) => {
    function Zx(xx, px) {
      return xx && !px
    }
    gx.d(px, {
      c: () => Zx
    })
  },
  36855: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    var Zx = gx(1551);

    function Px() {
      var xx, px;
      return null !== (xx = null === (px = screen.orientation) || void 0 === px ? void 0 : px.type) && void 0 !== xx ? xx : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Ux = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && Px() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = Px(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, Zx.Jl)(new Error("Game view size held for 60 s"))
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
        let px = !1;
        return () => {
          if (px && this.isHeld()) return null;
          const gx = xx();
          return px ||= null !== gx, gx
        }
      }
      onRelease(xx) {
        return this.resizers.add(xx), () => {
          this.resizers.delete(xx)
        }
      }
    }
  },
  36812: (xx, px, gx) => {
    gx.d(px, {
      d: () => vx,
      h: () => zx,
      i: () => lx,
      m: () => Nx
    });
    var Zx = gx(739),
      Px = gx(1498),
      Ux = gx(1444),
      bx = gx(1376),
      Fx = gx(2149);
    const fx = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function zx(xx) {
      return fx[xx]
    }

    function kx(xx) {
      return (0, Fx.c)(xx) ? "outdated" : xx instanceof Zx.b ? 429 === xx.httpCode ? "busy" : "server" : "offline"
    }

    function sx(xx, px, gx) {
      return (0, bx.postJsonWithMetricsCookiesAndJsonResponse)(`${Ux.clientSideServerUrls.indexUrl}${px}`, gx, {
        retries: 3
      }, xx.getMetricsCookies()).catch((xx => (console.error("Bad response from the server when trying to change name:", px, xx), {
        outcome: "failed",
        failure: kx(xx)
      })))
    }

    function ax(xx) {
      return "outcome" in xx && "failed" === xx.outcome
    }

    function wx(xx) {
      return console.error("Error when trying to get with new name from DB", xx), {
        outcome: "refused",
        message: xx
      }
    }
    async function Nx(xx) {
      const px = await sx(xx, "/index/name/random", {});
      return ax(px) ? px : "err" in px ? wx(px.err) : (xx.setPlayerName(px.name), {
        outcome: "changed",
        name: px.name
      })
    }
    async function lx(xx, px) {
      const gx = await sx(xx, "/index/name/update", {
        name: px
      });
      return ax(gx) ? gx : "err" in gx ? wx(gx.err) : gx.nameExists ? {
        outcome: "taken"
      } : (xx.setPlayerName(px), {
        outcome: "changed",
        name: px
      })
    }

    function Ix(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Zx = 1 === px ? 1 : 10 ** (px - 1),
        Ux = String(Zx + Math.floor(gx() * (10 ** px - Zx)));
      return `${xx.slice(0,Px.h-px)}${Ux}`
    }
    const cx = [1, 2, 3, 4];
    async function vx(xx, px) {
      const gx = await lx(xx, px);
      if ("taken" !== gx.outcome) return gx;
      for (const Zx of cx) {
        const gx = Ix(px, Zx),
          Px = await lx(xx, gx);
        if ("taken" !== Px.outcome) return Px
      }
      return {
        outcome: "taken"
      }
    }
  },
  36863: (xx, px, gx) => {
    gx.d(px, {
      c: () => Fx,
      g: () => fx
    });
    var Zx = gx(24);
    const Px = 24,
      Ux = "farNametags",
      bx = 1e5;

    function Fx() {
      var xx;
      return null === (xx = Zx.e.get("showDistantNametags")) || void 0 === xx || xx
    }

    function fx() {
      var xx;
      return null !== (xx = function() {
        const xx = new URLSearchParams(window.location.search).get(Ux),
          px = null === xx || "" === xx ? NaN : Number(xx);
        return Number.isFinite(px) && px >= 0 ? Math.min(px, bx) : null
      }()) && void 0 !== xx ? xx : Fx() ? 0 : Px
    }
  },
  36871: (xx, px, gx) => {
    gx.d(px, {
      e: () => zx,
      i: () => ax,
      k: () => kx
    });
    var Zx = gx(959),
      Px = gx(110),
      Ux = gx(816),
      bx = gx(1040);
    const Fx = new Set(["mali_bifrost"]);

    function fx() {
      return !1
    }

    function zx() {
      if (bx.e) return;
      const xx = (0, Px.pageOperatingSystem)();
      if ("android" !== xx && "windows" !== xx) return;
      if ("windows" === xx) {
        if ((0, bx.c)("webgl_default")) return;
        return xx => "qualcomm" === (0, Px.normaliseGpuVendor)((0, Ux.c)(xx).vendor)
      }
      const px = (0, Zx.y)();
      return null !== px && Fx.has(px) ? (0, bx.c)("bifrost_webgl2") ? void 0 : xx => (0, Zx.w)((0, Ux.c)(xx).vendor, px) : (0, bx.c)("webgl_default") ? void 0 : fx
    }

    function kx(xx, px) {
      return "override" === xx ? () => !0 : "setting" === xx ? sx : px()
    }

    function sx(xx) {
      const {
        vendor: px,
        architecture: gx
      } = (0, Ux.c)(xx);
      return "powervr_rogue" !== (0, Zx.k)(px, gx) || "powervr_b_d" === (0, Zx.y)()
    }
    async function ax(xx) {
      try {
        const px = kx(xx ? "setting" : "default", zx),
          gx = navigator.gpu;
        if (void 0 === px || px === fx || void 0 === gx) return !1;
        const Zx = await (0, Ux.q)(gx, {
          seed: !1,
          compatibility: px
        });
        return "string" !== typeof Zx && Zx.compatibility && !(0, Ux.k)(Zx.adapter)
      } catch (px) {
        return console.error("WebGPU compatibility-mode adapter request failed.", px), !1
      }
    }
  },
  36989: (xx, px, gx) => {
    gx.d(px, {
      c: () => Px,
      e: () => bx
    });
    const Zx = [{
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

    function Px(xx) {
      let px, gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof xx) {
        if (!Number.isFinite(xx)) return "0";
        if (Math.abs(xx) < 100) {
          const px = xx < 0 ? "-" : "",
            gx = Math.abs(xx);
          return gx >= 10 ? `${px}${gx.toFixed(1).replace(/\.0$/,"")}` : `${px}${gx.toFixed(2).replace(/\.?0+$/,"")}`
        }
        px = BigInt(Math.floor(xx))
      } else px = xx;
      const Px = px < 0n ? -px : px,
        Ux = px < 0n ? "-" : "",
        bx = Px.toString();
      if (bx.length <= gx) return `${Ux}${bx}`;
      const Fx = 3 * Math.floor((bx.length - 1) / 3);
      if (Fx < 3) return `${Ux}${bx}`;
      if (Fx > 3 * Zx.length) {
        const xx = bx[0],
          px = bx.slice(1, 3).replace(/0+$/, "");
        return `${Ux}${px?`${xx}.${px}`:xx}e${bx.length-1}`
      }
      const {
        threshold: fx,
        suffix: zx
      } = Zx[Zx.length - Fx / 3], kx = Px / fx, sx = Number(1000n * (Px % fx) / fx), ax = Number(kx) + sx / 1e3;
      let wx;
      return wx = ax >= 100 ? Math.floor(ax).toString() : ax >= 10 ? ax.toFixed(1).replace(/\.0$/, "") : ax.toFixed(2).replace(/\.?0+$/, ""), `${Ux}${wx}${zx}`
    }
    const Ux = Zx.map((xx => {
      let {
        threshold: px,
        suffix: gx
      } = xx;
      return {
        threshold: Number(px),
        suffix: gx
      }
    })).filter((xx => {
      let {
        threshold: px
      } = xx;
      return Number.isFinite(px)
    }));

    function bx(xx) {
      const px = Math.abs(xx),
        gx = xx < 0 ? "-" : "";
      for (const {
          threshold: Zx,
          suffix: Px
        }
        of Ux)
        if (px >= Zx) {
          const xx = px / Zx;
          if (xx >= 1e3) return `${gx}${px.toExponential(2).replace("e+","e")}`;
          let Ux;
          return Ux = xx >= 100 ? Math.floor(xx).toString() : xx >= 10 ? xx.toFixed(1).replace(/\.0$/, "") : xx.toFixed(2).replace(/\.?0+$/, ""), `${gx}${Ux}${Px}`
        } return `${gx}${px}`
    }
  },
  36930: (xx, px, gx) => {
    gx.d(px, {
      e: () => kx,
      g: () => ax,
      j: () => sx,
      m: () => bx,
      p: () => zx,
      r: () => fx
    });
    var Zx = gx(488);
    const Px = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      Ux = {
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

    function bx(xx) {
      var px;
      return null !== (px = Ux[xx]) && void 0 !== px ? px : {
        translationKey: ""
      }
    }
    const Fx = {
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
      return Px.includes(xx)
    }

    function zx(xx) {
      var px;
      return !0 === (null === xx || void 0 === xx || null === (px = xx.customAttributes) || void 0 === px ? void 0 : px.cannotEnchant)
    }

    function kx(xx, px) {
      const {
        max: gx
      } = Fx[xx].at(-1);
      return px <= gx
    }

    function sx(xx) {
      const px = Math.sin(xx / 80),
        gx = xx => {
          if (xx <= 0) return 0;
          if (xx > 1) return 1;
          let px = 0;
          const gx = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let Zx = 0; Zx < gx.length; Zx++) {
            px += (Zx % 2 === 0 ? 1 : -1) * gx[Zx] * Math.pow(xx, 2 + Zx) / (2 + Zx)
          }
          return 72 * px
        },
        Zx = .3 - .78 * px,
        Px = .5 - .78 * px,
        Ux = .6 - .7 * px,
        bx = .8 - .6 * px;
      let Fx = gx(Zx),
        fx = gx(Px) - Fx,
        zx = gx(Ux) - fx - Fx,
        kx = gx(bx) - zx - fx - Fx;
      Zx < .041 && (fx /= 1 - Fx, zx /= 1 - Fx, kx /= 1 - Fx, Fx = 0), Px < .041 && (Fx /= 1 - fx, zx /= 1 - fx, kx /= 1 - fx, fx = 0), Ux < .041 && (Fx /= 1 - zx, fx /= 1 - zx, kx /= 1 - zx, zx = 0), bx < .041 && (Fx /= 1 - kx, fx /= 1 - kx, zx /= 1 - kx, kx = 0);
      return {
        commonProb: Fx,
        uncommonProb: fx,
        rareProb: zx,
        epicProb: kx,
        legendaryProb: 1 - (kx + zx + fx + Fx)
      }
    }

    function ax(xx, px) {
      const {
        min: gx,
        max: Px
      } = Fx[xx][px], Ux = Zx.d.sampleUniformIntDistribution(gx, Px, "includeMax");
      return {
        ...sx(Ux),
        level: Ux
      }
    }
  },
  37048: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx
    });
    const Zx = 10
  },
  36923: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx,
      d: () => Px,
      e: () => Fx,
      h: () => Ux,
      l: () => bx
    });
    const Zx = 4194304,
      Px = 16777216,
      Ux = 25,
      bx = 4096,
      Fx = 8192
  },
  36916: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ux,
      f: () => fx,
      g: () => Px,
      i: () => Fx,
      k: () => bx,
      n: () => kx,
      o: () => zx,
      p: () => sx
    });
    var Zx = gx(36923);
    const Px = "/v1/part",
      Ux = "/v1/finish",
      bx = "/v1/release",
      Fx = "/v1/relay",
      fx = Zx.b,
      zx = 6e4,
      kx = 15e3;

    function sx(xx) {
      return Math.ceil(xx / 16384 * 1e3)
    }
  },
  36889: () => {},
  37036: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);