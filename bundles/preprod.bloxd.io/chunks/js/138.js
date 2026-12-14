export const id = 138;
export const ids = [138, 272];
export const modules = {
  37188: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      EverythingMenu: () => iW
    });
    var dT = NT(78),
      yT = NT(93),
      rT = NT(1318),
      xT = NT.n(rT),
      YT = NT(1763),
      GT = NT(1414),
      oT = NT(2703),
      VT = NT(1828),
      hT = NT(1332),
      mT = NT(1513);

    function WT(TT) {
      return !!TT.iconElement || !!TT.faIcon
    }

    function BT(TT) {
      let {
        items: wT,
        link: NT,
        onClick: dT,
        selectedItemId: yT,
        className: rT,
        padStartsOnTab: BT = !0
      } = TT;
      const {
        t: FT
      } = (0, GT.G)(), RT = (0, hT.l)(), ST = [];
      for (const xT of wT) {
        var AT;
        const TT = ST[ST.length - 1];
        var DT;
        if (TT && TT.title === (null !== (AT = xT.section) && void 0 !== AT ? AT : null)) TT.items.push(xT);
        else ST.push({
          title: null !== (DT = xT.section) && void 0 !== DT ? DT : null,
          items: [xT]
        })
      }
      const MT = RT && wT.every(WT);
      return (0, mT.jsxs)("div", {
        className: xT()("MenuSideBarBody", rT),
        "data-pad-tabs": "2",
        children: [ST.map(((TT, wT) => {
          var NT;
          return (0, mT.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [TT.title && (0, mT.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: FT(TT.title)
            }), TT.items.map((TT => {
              var wT;
              const NT = WT(TT);
              return (0, mT.jsxs)("div", {
                "data-pad-tab": !0,
                "data-menu-tab": TT.id,
                "data-pad-selected": yT === TT.id ? "true" : void 0,
                "data-pad-default-focus": BT && yT === TT.id || void 0,
                className: xT()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: yT === TT.id
                }),
                onClick: () => {
                  dT(TT.id)
                },
                children: [NT && (0, mT.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (wT = TT.iconElement) && void 0 !== wT ? wT : (0, mT.jsx)(YT.d, {
                    name: TT.faIcon
                  })
                }), (!RT || !NT) && (0, mT.jsx)("div", {
                  children: FT(TT.title)
                }), TT.redDot && (0, mT.jsx)(oT.d, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, TT.id)
            }))]
          }, null !== (NT = TT.title) && void 0 !== NT ? NT : wT)
        })), NT && (0, mT.jsxs)("div", {
          ...(0, VT.ab)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": MT ? FT(NT.title) : void 0,
          title: MT ? FT(NT.title) : void 0,
          onClick: NT.onClick,
          children: [(0, mT.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, mT.jsx)(YT.d, {
              name: NT.faIcon
            })
          }), !MT && (0, mT.jsx)("div", {
            children: FT(NT.title)
          }), !MT && (0, mT.jsx)(YT.d, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var FT = NT(6542);

    function RT(TT) {
      let {
        columnRef: wT,
        shown: NT = !0,
        ...yT
      } = TT;
      const rT = (0, dT.useRef)(null),
        {
          before: GT,
          after: oT
        } = (0, FT.f)(rT, "y");
      return (0, dT.useLayoutEffect)((() => {
        const TT = rT.current,
          wT = TT.querySelector(".ActiveMenuSideBarBodyTab");
        if (!wT || 0 === TT.clientHeight) return;
        const NT = parseFloat(getComputedStyle(TT).scrollPaddingTop) || 0,
          dT = TT.getBoundingClientRect(),
          yT = wT.getBoundingClientRect();
        yT.top < dT.top + NT ? TT.scrollTop -= dT.top + NT - yT.top : yT.bottom > dT.bottom - NT && (TT.scrollTop += yT.bottom - (dT.bottom - NT))
      }), [yT.selectedItemId, NT]), (0, mT.jsxs)("div", {
        ref: wT,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, mT.jsx)("div", {
          ref: rT,
          className: xT()("MenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: GT,
            MenuSidebarScrollMoreBelow: oT
          }),
          children: (0, mT.jsx)(BT, {
            ...yT
          })
        }), oT && (0, mT.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, mT.jsx)(YT.d, {
            name: "angle-down"
          })
        })]
      })
    }
    var ST = NT(3792),
      AT = NT(1337),
      DT = NT(1173),
      MT = NT(4081),
      uT = NT(4720),
      fT = NT(120),
      kT = NT(2496),
      XT = NT(3978),
      UT = NT(3981),
      lT = NT(2139),
      bT = NT(1842),
      gT = NT(9088),
      eT = NT(26),
      LT = NT(37190),
      ET = NT(4287);

    function iT(TT) {
      let {
        setApplySettingsCallback: wT
      } = TT;
      const {
        clientEscMenuOptions: NT
      } = (0, eT.i)(["clientEscMenuOptions"]), [yT, rT] = (0, dT.useState)(!1), [xT, YT] = (0, dT.useState)(!1), [GT, oT] = (0, dT.useState)(6400), [hT, WT] = (0, dT.useState)(3600), [BT, FT] = (0, dT.useState)(!1), [RT, ST] = (0, dT.useState)(!1);

      function AT(TT) {
        const wT = "screenshot" === TT ? YT : rT;
        wT(!0);
        const NT = BT ? "normals" : RT ? "depth" : null;
        LT.devTools.downloadScene(TT, {
          width: GT,
          height: hT,
          colouring: NT
        }).catch((TT => {
          console.error("Couldn't download the scene", TT)
        })).finally((() => {
          wT(!1)
        }))
      }
      return (0, mT.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, mT.jsxs)("div", {
          className: "SettingBox",
          children: [(0, mT.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, mT.jsx)(VT.f, {
            onClick: ET.e,
            children: "Open Console"
          })]
        }), (0, mT.jsx)(gT.c, {
          label: "Disable Ambient Occlusion",
          checked: NT.disableAmbientOcclusion,
          onClick: TT => {
            eT.b.setClientEscMenuOptions({
              disableAmbientOcclusion: TT
            }), wT((() => gT.j))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), LT.devTools.supports("ambientLight") && (0, mT.jsx)(gT.g, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: NT.ambientLightIntensity,
          onChange: TT => {
            LT.devTools.setAmbientLightIntensity(TT).then((() => {
              eT.b.setClientEscMenuOptions({
                ambientLightIntensity: TT
              })
            })).catch((TT => {
              console.error("Couldn't set the ambient light", TT)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), LT.devTools.supports("weaponRaycasts") && (0, mT.jsx)(gT.c, {
          label: "Show Weapon Raycasts",
          checked: NT.showWeaponRaycasts,
          onClick: TT => {
            eT.b.setClientEscMenuOptions({
              showWeaponRaycasts: TT
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, mT.jsx)(gT.c, {
          label: "Hide Nametags",
          checked: NT.hideNametags,
          onClick: TT => {
            eT.b.setClientEscMenuOptions({
              hideNametags: TT
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), LT.devTools.supports("sceneDownload") && (0, mT.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, mT.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, mT.jsx)(gT.c, {
              label: "Apply normal-based coloring",
              checked: BT,
              onClick: TT => {
                FT(TT), TT && ST(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, mT.jsx)(gT.c, {
              label: "Apply depth-based coloring",
              checked: RT,
              onClick: TT => {
                ST(TT), TT && FT(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, mT.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, mT.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, mT.jsx)(lT.b, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (TT, wT) => {
                  const NT = parseInt(TT) || 6400;
                  oT(NT)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: GT.toString()
              }), (0, mT.jsx)("span", {
                children: "X"
              }), (0, mT.jsx)(lT.b, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (TT, wT) => {
                  const NT = parseInt(TT) || 3600;
                  WT(NT)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: hT.toString()
              })]
            }), (0, mT.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, mT.jsxs)(VT.f, {
                onClick: () => {
                  AT("screenshot")
                },
                disabled: xT,
                children: [xT && (0, mT.jsx)(bT.b, {}), "Download Screenshot"]
              }), (0, mT.jsxs)(VT.f, {
                onClick: () => {
                  AT("glb")
                },
                disabled: yT,
                children: [yT && (0, mT.jsx)(bT.b, {}), "Download GLB"]
              })]
            })]
          }), (0, mT.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var cT = NT(5338),
      KT = NT(792),
      jT = NT(1345),
      PT = NT(6725),
      qT = NT(37205),
      zT = NT(4598),
      sT = NT(4615),
      aT = NT(1891),
      pT = NT(1492),
      nT = NT(753),
      vT = NT(2657),
      JT = NT(2777),
      OT = NT(1876),
      CT = NT(433),
      ZT = NT(695),
      IT = NT(3987),
      tT = NT(2608),
      QT = NT(6289),
      HT = NT(1452),
      Tw = NT(714),
      ww = NT(4459),
      Nw = NT(1720),
      dw = NT(4393),
      yw = NT(4799);

    function rw(TT) {
      let {
        preview: wT
      } = TT;
      const {
        t: NT
      } = (0, GT.G)(), dT = (0, yw.f)(wT, "store:retiredRankRefundText"), yT = wT.premiumCurrency.toLocaleString();
      return (0, mT.jsx)(mT.Fragment, {
        children: NT("store:retiredRankRefundText", {
          time: dT,
          amount: yT,
          superFriendLimit: (0, HT.d)([ZT.r.rank]),
          friendLimit: (0, HT.d)([])
        })
      })
    }

    function xw(TT, wT) {
      Nw.NotificationProvider.showAlertPopup({
        title: TT,
        textOpts: wT,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function Yw(TT, wT, NT) {
      const dT = wT instanceof Tw.e ? wT.errorMessageForUser : null;
      null === dT && console.error(`Retired rank refund: ${TT} failed:`, wT), xw(null !== dT && void 0 !== dT ? dT : NT)
    }

    function Gw(TT) {
      let {
        className: wT
      } = TT;
      const {
        t: NT
      } = (0, GT.G)(), [yT, rT] = (0, dT.useState)(!1);
      return (0, mT.jsx)(VT.j, {
        className: wT,
        loading: yT,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          rT(!0), async function() {
            let TT;
            try {
              TT = await (0, ww.k)()
            } catch (wT) {
              return void Yw("loading the preview", wT, "store:rankCheckFailed")
            }
            if (!0 === await Nw.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, mT.jsx)(rw, {
                  preview: TT
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const TT = await (0, ww.q)();
              (await jT.userContextManager.getCurrentUserContext()).setRanks(TT.ranks), dw.premiumCurrencyWalletStore.refresh(), xw("store:retiredRankRefunded", {
                title: {
                  amount: TT.premiumCurrency.toLocaleString()
                }
              })
            } catch (wT) {
              Yw("refunding", wT, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            rT(!1)
          }))
        },
        children: NT("store:retiredRankRefund")
      })
    }
    var ow = NT(978),
      Vw = NT(4585),
      hw = NT(6274),
      mw = NT(6283);
    var Ww = NT(6159),
      Bw = NT(4603),
      Fw = NT(2581),
      Rw = NT(4487),
      Sw = NT(2589),
      Aw = NT(1118),
      Dw = NT(4482);
    const Mw = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function uw(TT, wT) {
      return null !== wT && void 0 !== wT ? wT : Rw.j[TT]
    }

    function fw(TT, wT) {
      let {
        store: NT,
        managementUrl: dT
      } = TT;
      if (!(0, Rw.h)(NT)) return null;
      return {
        store: NT,
        url: NT === wT || !(0, Sw.d)(wT) ? uw(NT, dT) : null
      }
    }
    async function kw() {
      try {
        return function(TT) {
          const wT = new Map;
          for (const {
              store: NT,
              status: dT,
              autoRenewStatus: yT,
              managementUrl: rT
            }
            of Object.values(TT.subscriptions)) !(0, Rw.h)(NT) || (0, Rw.i)(dT) || "willNotRenew" === yT || wT.has(NT) || wT.set(NT, uw(NT, rT));
          return Array.from(wT, (TT => {
            let [wT, NT] = TT;
            return {
              store: wT,
              managementUrl: NT
            }
          }))
        }(await (0, Aw.m)((0, Dw.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (TT) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", TT), null
      }
    }
    var Xw = NT(4492),
      Uw = NT(147),
      lw = NT(2772),
      bw = NT(2035),
      gw = NT(1475),
      ew = NT(4264),
      Lw = NT(4546);

    function Ew(TT, wT, NT) {
      const dT = ZT.n[(0, ZT.g)(ZT.n, wT)],
        yT = void 0 === dT ? void 0 : (0, Uw.b)(TT.entitlements, dT.entitlementId);
      return void 0 === yT || null === yT.expiresAt || (0, Rw.g)(yT) <= NT ? null : yT.willRenew && null === yT.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(yT.expiresAt, NT)
      } : {
        renews: !1,
        at: (0, Rw.g)(yT)
      }
    }
    var iw = NT(4480);
    const Kw = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function jw() {
      (0, lw.i)({
        titleKey: "payments:logInToManageSubscription"
      })
    }
    async function Pw() {
      try {
        var TT;
        const {
          offering: wT
        } = await (0, Dw.getBillingClient)().getOfferings((0, IT.r)(ZT.c.id).placementId);
        return null !== (TT = null === wT || void 0 === wT ? void 0 : wT.packages.find(iw.isPricedPackage)) && void 0 !== TT ? TT : null
      } catch (wT) {
        return console.warn("Billing: loading the rank plan's price failed:", wT), null
      }
    }

    function qw(TT) {
      const {
        userContext: wT
      } = (0, AT.b)(), {
        superRankInfo: NT
      } = wT, yT = (0, Fw.usePurchasesAllowed)(), rT = (0, CT.Dc)(NT), xT = TT && yT && (rT || wT.ranksMayChange), [YT, GT] = (0, dT.useState)(null), [oT, VT] = (0, dT.useState)(!1), [hT, mT] = (0, dT.useState)(!1), [WT, BT] = (0, dT.useState)(null);
      (0, dT.useEffect)((() => {
        if (!xT) return;
        let TT = !1;
        const NT = () => {
          Promise.all([(0, Dw.getBillingClient)().getSubscriptions(), Pw()]).then((NT => {
            let [dT, yT] = NT;
            TT || (GT({
              for: wT,
              answer: dT,
              pkg: yT
            }), VT(!1))
          }), (wT => {
            console.error("Billing: loading the player's subscriptions failed:", wT), TT || VT(!0)
          }))
        };
        NT();
        const dT = bw.d.addRefetchListener("billing", NT);
        return () => {
          TT = !0, dT()
        }
      }), [xT, wT]);
      const FT = xT && rT && null !== YT && YT.for === wT ? function(TT, wT, NT, dT) {
        var yT;
        const {
          customerInfo: rT,
          actions: xT
        } = TT, YT = ZT.n[(0, ZT.g)(ZT.n, wT)], GT = void 0 === YT ? void 0 : (0, Uw.b)(rT.entitlements, YT.entitlementId), oT = Ew(rT, wT, dT);
        if (void 0 === GT || null === oT) return null;
        const VT = Object.entries(rT.subscriptions).find((TT => {
          let [, wT] = TT;
          return wT.productId === GT.productId && wT.store === GT.store && !(0, Rw.i)(wT.status)
        }));
        if (void 0 === VT) return null;
        const [hT, mT] = VT, WT = (0, Fw.getBillingStore)(), BT = (null === NT || void 0 === NT ? void 0 : NT.productId) === mT.productId && mT.store === WT;
        return {
          key: hT,
          tierId: wT,
          info: mT,
          actions: null !== (yT = (0, Uw.b)(xT, hT)) && void 0 !== yT ? yT : Kw,
          date: oT,
          pkg: BT ? NT : null,
          storePage: fw(mT, WT)
        }
      }(YT.answer, NT.tier, YT.pkg, Date.now()) : null;

      function RT() {
        return !(0, Fw.sessionActsForAccount)(wT) && (jw(), !0)
      }

      function ST(TT) {
        TT instanceof Xw.c && "loginRequired" === TT.code ? jw() : BT(function(TT) {
          return TT instanceof Xw.c && "storeUnavailable" === TT.code ? (console.warn("Billing: the store didn't take a subscription change:", TT), "store:subscriptionStoreUnavailable") : TT instanceof Xw.c && "subscriptionActionUnavailable" === TT.code ? (console.warn("Billing: a subscription action billing no longer offers:", TT), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", TT), "store:subscriptionChangeFailed")
        }(TT))
      }
      return {
        subscription: FT,
        loadFailed: xT && rT && oT,
        busy: hT,
        errorKey: WT,
        change: async function(TT, NT) {
          if (null === FT || hT || RT()) return;
          if (void 0 !== NT && !await NT()) return;
          mT(!0), BT(null);
          const dT = (0, Dw.getBillingClient)();
          try {
            const NT = await ("cancel" === TT ? dT.cancelSubscription(FT.key) : dT.resumeSubscription(FT.key));
            GT({
              for: wT,
              answer: NT,
              pkg: FT.pkg
            }), (0, Lw.h)()
          } catch (yT) {
            ST(yT)
          } finally {
            mT(!1)
          }
        },
        openManagePage: async function() {
          if (null === FT || hT || RT()) return;
          const TT = (0, KT.isDiscordClient)() ? null : window.open("", "_blank");
          mT(!0), BT(null);
          try {
            const wT = await (0, Dw.getBillingClient)().subscriptionManagementUrl(FT.key, gw.f.get().getCurrentLanguageCode());
            null === TT ? await (0, ew.i)(wT) : (TT.opener = null, TT.location.href = wT)
          } catch (wT) {
            null === TT || void 0 === TT || TT.close(), ST(wT)
          } finally {
            mT(!1)
          }
        }
      }
    }
    var zw = NT(4729);

    function sw(TT, wT) {
      return new Date(TT).toLocaleDateString(wT, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function aw(TT) {
      var wT;
      let {
        showing: NT,
        className: dT
      } = TT;
      const {
        t: yT,
        selectedLanguage: rT
      } = (0, GT.G)(), {
        subscription: oT,
        loadFailed: hT,
        busy: WT,
        errorKey: BT,
        change: FT,
        openManagePage: RT
      } = qw(NT);
      if (hT) return (0, mT.jsx)("div", {
        className: xT()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", dT),
        children: yT("store:subscriptionLoadFailed")
      });
      if (null === oT) return null;
      const {
        date: ST,
        info: AT,
        actions: DT,
        pkg: MT,
        storePage: uT
      } = oT, fT = ST.renews ? "store:renewsOn" : "store:endsOn", kT = sw(ST.at, (0, GT.o)(rT.code, fT)), XT = yT((0, IT.r)(oT.tierId).nameKey), UT = null !== AT.billingIssueDetectedAt, lT = null === uT ? null : yT("store:manageInStore", {
        store: Mw[uT.store]
      }), bT = null !== (wT = null === uT || void 0 === uT ? void 0 : uT.url) && void 0 !== wT ? wT : null;
      return (0, mT.jsxs)("div", {
        className: xT()("RankSubscriptionManage", dT),
        children: [(0, mT.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [yT(fT, {
            date: kT
          }), ST.renews && null !== MT && (0, Fw.subscriptionsSold)() && (0, mT.jsxs)(mT.Fragment, {
            children: [" \xb7 ", yT("store:pricePerMonth", {
              price: (0, zw.h)(MT)
            })]
          })]
        }), UT && (0, mT.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, mT.jsx)(YT.d, {
            name: "triangle-exclamation"
          }), " ", yT("store:paymentFailing", {
            rank: XT
          })]
        }), null !== lT && null === bT && (0, mT.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: lT
        }), (0, mT.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== bT && (0, mT.jsx)(VT.j, {
            onClick: () => {
              (0, ew.i)(bT).catch((() => {}))
            },
            children: lT
          }), DT.manage && (0, mT.jsx)(VT.j, {
            disabled: WT,
            onClick: () => {
              RT()
            },
            children: yT(UT ? "store:updatePayment" : "payments:manageSubscription")
          }), DT.resume && (0, mT.jsx)(VT.f, {
            loading: WT,
            onClick: () => {
              FT("resume")
            },
            children: yT("store:resumeSubscription")
          }), DT.cancel && (0, mT.jsx)(VT.Q, {
            loading: WT,
            onClick: () => {
              FT("cancel", (() => async function(TT, wT, NT) {
                const dT = Date.now() >= TT.info.currentPeriodEnd;
                return !0 === await Nw.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: dT ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: wT
                    },
                    subtitle: {
                      rank: wT,
                      date: NT
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              }(oT, XT, sw(AT.currentPeriodEnd, (0, GT.o)(rT.code, "store:cancelKeepsUntil")))))
            },
            children: yT("store:cancelSubscription")
          })]
        }), null !== BT && (0, mT.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: yT(BT)
        })]
      })
    }
    var pw = NT(3040),
      nw = NT(4428),
      vw = NT(4402);

    function Jw(TT) {
      const {
        t: wT,
        selectedLanguage: NT
      } = (0, GT.G)(), {
        userContext: yT
      } = (0, AT.b)(), {
        superRankInfo: rT
      } = yT, xT = (0, Fw.usePurchasesAllowed)(), YT = TT && ((0, CT.Dc)(rT) || yT.ranksMayChange) && xT, {
        accountId: oT,
        data: VT
      } = (0, vw.g)(Lw.d, YT);
      if ((0, dT.useEffect)((() => {
          if (YT) return Lw.d.watchAccount(), bw.d.addRefetchListener("billing", ((TT, wT) => {
            "reconnected" === TT ? Lw.d.refreshAfterReconnect(wT) : Lw.d.refresh()
          }))
        }), [YT]), !YT || !(0, CT.Dc)(rT) || null === VT || oT !== yT.whamm) return null;
      const hT = Ew(VT, rT.tier, Date.now());
      if (null === hT) return null;
      const mT = hT.renews ? "store:renewsOn" : "store:endsOn",
        WT = (0, GT.f)(NT.code, mT, hT.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        BT = (0, Fw.getBillingStore)(),
        FT = null !== BT && (0, Rw.h)(BT) ? function(TT, wT) {
          const NT = Object.values(TT.subscriptions).find((TT => TT.store === wT && !(0, Rw.i)(TT.status)));
          return void 0 === NT ? null : uw(wT, NT.managementUrl)
        }(VT, BT) : null;
      return {
        text: wT(mT, {
          date: WT
        }),
        manageUrl: FT
      }
    }
    var Ow = NT(4883),
      Cw = NT(4935);

    function Zw(TT) {
      let {
        subscribable: wT,
        days: NT,
        price: yT,
        buying: rT,
        onBuyDays: xT
      } = TT;
      const {
        t: YT
      } = (0, GT.G)(), [oT, hT] = (0, dT.useState)(Fw.subscriptionsSold), WT = (0, Ow.g)(wT && oT);
      return (0, mT.jsxs)(mT.Fragment, {
        children: [wT && (0, mT.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, mT.jsx)(Cw.d, {
            onOfferedChange: hT,
            source: "accountSettings"
          })
        }), WT && (0, mT.jsx)(Ow.e, {
          days: NT,
          price: yT,
          disabled: rT,
          onClick: xT
        }), !WT && (0, mT.jsxs)(VT.m, {
          className: "AccountSettingsHyperRankProlong",
          loading: rT,
          onClick: xT,
          children: [(0, mT.jsx)(IT.m, {}), YT("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: NT,
            price: yT
          })]
        })]
      })
    }
    var Iw = NT(1501),
      tw = NT(37209),
      Qw = NT(1860),
      Hw = NT(5260),
      TN = NT(4035);

    function wN(TT) {
      let {
        showing: wT
      } = TT;
      const {
        t: NT
      } = (0, GT.G)(), {
        data: dT,
        failed: yT
      } = (0, vw.g)(Hw.d, wT);
      return 0 === (null === dT || void 0 === dT ? void 0 : dT.length) || null === dT && !yT ? null : (0, mT.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, mT.jsx)("div", {
          className: "AccountSettingsLabel",
          children: NT("paymentHistory:title")
        }), null === dT && yT && (0, mT.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: NT("paymentHistory:loadFailed")
        }), null !== dT && (0, mT.jsx)("ul", {
          className: "PaymentHistoryList",
          children: dT.map((TT => (0, mT.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, mT.jsx)(TN.d, {
              entry: TT
            }), (0, mT.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, mT.jsx)("div", {
                children: (0, TN.j)(NT, TT)
              }), (0, mT.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(TT.at).toLocaleDateString(), "number" === typeof TT.orderId && ` \xb7 ${NT("paymentHistory:order",{orderId:TT.orderId})}`]
              })]
            })]
          }, (0, Hw.c)(TT))))
        })]
      })
    }
    var NN = NT(4940),
      dN = NT(1466),
      yN = NT(1424),
      rN = NT(1693),
      xN = NT(425),
      YN = NT(4226);
    const GN = {
      appStore: {
        name: Mw.appStore,
        ...xN.Vb.appStore
      },
      googlePlay: {
        name: Mw.googlePlay,
        ...xN.Vb.googlePlay
      },
      discord: {
        name: Mw.discord,
        ...xN.Vb.discord
      }
    };

    function oN(TT) {
      let {
        warning: wT,
        subscriptions: NT
      } = TT;
      const {
        t: dT
      } = (0, GT.G)();
      return null !== NT && 0 === NT.length ? (0, mT.jsx)(mT.Fragment, {
        children: dT(wT)
      }) : (0, mT.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [dT(wT), null === NT && (0, mT.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: dT("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== NT && (0, mT.jsxs)(mT.Fragment, {
          children: [(0, mT.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: dT("auth:deleteAccountStoreSubscriptions")
          }), (0, mT.jsx)(YN.b, {
            className: "DeleteAccountSubtitleLinks",
            links: NT.map((TT => {
              let {
                store: wT,
                managementUrl: NT
              } = TT;
              return {
                ...GN[wT],
                url: NT
              }
            }))
          })]
        })]
      })
    }

    function VN(TT) {
      let {
        deletion: wT
      } = TT;
      const {
        t: NT,
        selectedLanguage: dT
      } = (0, GT.G)(), yT = TT => null === TT ? "" : (0, GT.f)(dT.code, wT.message, TT, {
        dateStyle: "medium"
      });
      return (0, mT.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [NT(wT.message, {
          date: yT(wT.erasesAt),
          until: yT(wT.keptUntil),
          reviewDate: yT(wT.reviewAt)
        }), (0, mT.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: NT("auth:accountDeletionFooter")
        })]
      })
    }
    var hN = NT(6759);

    function mN(TT) {
      let {
        showing: wT
      } = TT;
      const {
        userContext: NT,
        isUserContextUpdating: yT
      } = (0, AT.b)(), {
        t: rT
      } = (0, GT.G)(), [xT, YT] = (0, dT.useState)(!1), [oT, hT] = (0, dT.useState)(null), [WT, BT] = (0, dT.useState)(null), FT = (0, dT.useRef)(wT);
      (0, dT.useEffect)((() => (FT.current = wT, () => {
        FT.current = !1
      })), [wT]);
      const RT = yT || xT,
        ST = xT || yT && (null === WT || void 0 === WT ? void 0 : WT.account) === NT.whamm;
      return (0, mT.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, mT.jsxs)(VT.Q, {
          onClick: async function() {
            if (!xT) {
              YT(!0);
              try {
                const TT = await async function() {
                  const [TT, wT] = await Promise.all([kw(), BN(NT)]);
                  if (!FT.current) return dN.c.ok();
                  const dT = (0, pT.e)(NT.getPlayerName(), !fT.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await Nw.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: dT
                        }
                      },
                      subtitle: (0, mT.jsx)(oN, {
                        warning: WN(NT.hasLogin(), wT),
                        subscriptions: TT
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: wT ? rT("auth:deleteAccountTypedConfirm", {
                        playerName: dT
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return dN.c.ok();
                  const yT = await (0, jT.postJsonWithMetricsCookiesAndJsonResponse)(`${yN.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: eT.b.get("gameState")
                  }, {
                    retries: 3
                  }, NT.getMetricsCookies());
                  if (yT.error) return dN.c.error(yT.error);
                  const {
                    deletion: xT
                  } = yT;
                  await Nw.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, mT.jsx)(VN, {
                      deletion: xT
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, KT.isDiscordClient)() && (await rN.bloxdSdkManager.discordActivity()).exit("User deleted their account");
                  return hN.b.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), BT({
                    account: NT.whamm
                  }), (0, PT.d)(NT.whamm, {
                    keepStoredGuest: !0
                  }), dN.c.ok()
                }(), wT = TT.isError() ? TT.asError().message : null;
                hT(wT)
              } catch (TT) {
                console.error("Failed to delete account:", TT), hT(rT("auth:genericDeleteAccountError"))
              }
              YT(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: RT,
          children: [ST && (0, mT.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, mT.jsx)(bT.b, {})
          }), rT("auth:deleteAccount")]
        }), oT && (0, mT.jsx)("div", {
          className: "DeleteAccountError",
          children: oT
        })]
      })
    }

    function WN(TT, wT) {
      return (0, KT.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : TT ? "auth:deleteAccountLossWarning" : wT ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function BN(TT) {
      try {
        const {
          accountCreatedAt: wT
        } = await (0, Aw.m)(OT.e.getPlayerProfile(TT, {
          lowerCaseName: TT.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== wT && Date.now() - wT >= 7 * CT.h
      } catch (wT) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", wT), !0
      }
    }
    var FN = NT(5042),
      RN = NT(6124),
      SN = NT(6119);

    function AN(TT) {
      let {
        showing: wT
      } = TT;
      const {
        t: NT
      } = (0, GT.G)(), {
        data: dT,
        failed: yT
      } = (0, vw.g)(FN.c, wT), rT = null === dT ? null : (0, FN.g)(dT);
      return (0, mT.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, mT.jsx)("div", {
          className: "AccountSettingsLabel",
          children: NT("settingsMenu:blockedAndIgnoredPlayers")
        }), null === rT && !yT && (0, mT.jsx)(bT.b, {}), null === rT && yT && (0, mT.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [NT("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, mT.jsx)(VT.f, {
            className: "SmallTextLight",
            onClick: () => {
              FN.c.refresh()
            },
            children: NT("general:tryAgain")
          })]
        }), 0 === (null === rT || void 0 === rT ? void 0 : rT.length) && (0, mT.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: NT("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== rT && rT.length > 0 && (0, mT.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: rT.map((TT => {
            let {
              name: wT,
              exclusion: dT
            } = TT;
            const yT = SN.e[dT];
            return (0, mT.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, mT.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: wT
              }), (0, mT.jsx)(VT.j, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, RN.g)(yT, wT, {
                    chatMessage: null
                  })
                },
                children: NT(SN.i[yT].text)
              })]
            }, wT)
          }))
        })]
      })
    }
    const DN = (0, dT.memo)((function(TT) {
      var wT, NT;
      let {
        showing: yT,
        inGame: rT
      } = TT;
      const {
        t: oT,
        selectedLanguage: hT
      } = (0, GT.G)(), {
        hideSocialLocationFrom: WT
      } = (0, eT.i)(["hideSocialLocationFrom"]), BT = (0, Fw.usePurchasesAllowed)(), FT = (0, NN.i)();
      (0, Bw.j)();
      const RT = (0, ST.c)(),
        {
          userContext: DT,
          isUserContextUpdating: MT
        } = (0, AT.b)(),
        [uT, kT] = (0, dT.useState)(null !== (wT = DT.getPlayerName()) && void 0 !== wT ? wT : ""),
        [XT, UT] = (0, dT.useState)(null),
        LT = (0, CT.qc)((0, GT.o)(hT.code, "general:timeLeft"), DT.superRankInfo),
        ET = null === (NT = Jw(yT)) || void 0 === NT ? void 0 : NT.text,
        iT = Date.now(),
        Tw = (0, tT.f)(iT),
        ww = (0, IT.y)(iT),
        Nw = (0, tT.d)(iT),
        dw = (0, IT.r)(Tw.id),
        {
          purchasing: yw,
          error: rw,
          purchase: xw
        } = (0, zT.b)(sT.c),
        Yw = Nw && (0, mT.jsxs)(VT.m, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, nw.e)({
              productId: ww.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, mT.jsx)(IT.m, {}), oT(dw.giftKey)]
        }),
        Rw = (0, IT.p)(DT.getPlayerRanks(), iT),
        Sw = (0, IT.t)(DT.superRankInfo, iT),
        Aw = function() {
          var TT;
          return (0, Vw.b)(ow.M, (null !== (TT = (0, mw.g)()) && void 0 !== TT ? TT : hw.h).settingsLine)
        }(),
        Dw = (0, Ww.b)(null !== Sw && void 0 !== Sw ? Sw : iT, "superRankEnds:settingsLine"),
        Mw = Tw.id !== ZT.r.id || (0, CT.Dc)(DT.superRankInfo),
        uw = Mw && !Rw && (0, CT.Dc)(DT.superRankInfo) ? DT.superRankInfo : null,
        fw = LT ? oT("general:timeLeft", {
          time: LT
        }) : !(Mw && BT) && ET,
        [kw, Xw] = (0, dT.useState)(!1),
        [Uw, lw] = (0, dT.useState)(!1),
        bw = (0, dT.useRef)(null),
        gw = (0, dT.useRef)(null);
      (0, cT.d)(gw, rT);
      const ew = (0, dT.useRef)(null),
        Lw = (0, vT.e)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        Ew = DT !== jT.NULL_USER_CONTEXT && !DT.isLoggedIn(),
        iw = Ew && 0 !== (null === Lw || void 0 === Lw ? void 0 : Lw.length),
        Kw = Ew && !DT.hasLogin(),
        [jw, Pw] = (0, dT.useState)([]),
        [qw, zw] = (0, dT.useState)(!1),
        sw = DT.playerHasRank("youtuber"),
        vw = (0, dT.useCallback)((() => OT.e.getPlayerProfile(DT, {
          lowerCaseName: DT.getPlayerName().toLowerCase()
        }).then((TT => {
          Pw(TT.socialLinks)
        })).catch((TT => {
          console.error("Failed to refresh social links", TT)
        }))), [DT]);

      function Ow(TT) {
        TT !== uT && ((0, pT.m)(TT) ? (TT = (0, pT.n)(TT), UT(oT("homePage:nameCharacters"))) : UT(null), bw.current && (bw.current.value = TT), kT(TT))
      }
      return (0, dT.useEffect)((() => (!0 === yT ? (clearInterval(ew.current), ew.current = setInterval(RT, 1e3)) : clearInterval(ew.current), () => {
        clearInterval(ew.current)
      })), [yT, RT]), (0, dT.useEffect)((() => {
        var TT;
        kT(null !== (TT = DT.getPlayerName()) && void 0 !== TT ? TT : "")
      }), [DT]), (0, dT.useEffect)((() => {
        if (!yT || !sw || MT) return;
        let TT = !1;
        return zw(!0), Pw([]), OT.e.getPlayerProfile(DT, {
          lowerCaseName: DT.getPlayerName().toLowerCase()
        }).then((wT => {
          TT || Pw(wT.socialLinks)
        })).catch((TT => {
          console.error("Failed to load social links", TT)
        })).finally((() => {
          TT || zw(!1)
        })), () => {
          TT = !0
        }
      }), [yT, sw, MT, DT]), (0, mT.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [rT && (0, mT.jsx)(Iw.d, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: oT("settingsMenu:accountSettingsInGameWarning")
        }), (0, mT.jsxs)("div", {
          ref: gw,
          className: xT()("AccountSettingsLockable", {
            AccountSettingsLocked: rT
          }),
          "data-pad-ignore": rT || void 0,
          children: [(0, mT.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [(0, mT.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsNameLabel",
              children: [oT("homePage:discordNamePopupTitle"), (0, mT.jsxs)(aT.LinkPreserveSearch, {
                className: "AccountSettingsViewProfile",
                to: (0, nT.h)({
                  name: DT.getPlayerName()
                }),
                onClick: () => {
                  eT.b.set({
                    openEverythingMenuName: null
                  })
                },
                children: [(0, mT.jsx)(YT.d, {
                  name: "arrow-up-right-from-square"
                }), " ", oT("profileCard:viewProfile")]
              })]
            }), (0, mT.jsxs)("div", {
              className: "EnterAccNameDivWrapper",
              "data-pad-initial-area": !0,
              children: [(0, mT.jsxs)("div", {
                className: "EnterAccNameInputRow",
                children: [fT.featureFlags.canChangeName && (0, mT.jsx)(lT.b, {
                  className: "EnterName",
                  placeholderText: oT("homePage:enterName"),
                  maxLength: pT.i,
                  defaultValue: uT,
                  onValueChange: TT => {
                    Ow(TT)
                  },
                  forcedText: kw || !fT.featureFlags.canChangeName ? uT : null,
                  blurOnEnter: !0,
                  domRef: bw
                }), (0, mT.jsx)(VT.f, {
                  className: "ChooseRandomNameButton",
                  onClick: () => {
                    Ow((0, pT.g)())
                  },
                  children: (0, mT.jsx)(YT.d, {
                    name: "dice",
                    className: "ChooseRandomNameIcon"
                  })
                }), !fT.featureFlags.canChangeName && (0, mT.jsx)("div", {
                  className: "EnterName NoInput",
                  children: (0, pT.e)(uT, !fT.featureFlags.canSeeRealPlayerNames)
                })]
              }), (0, mT.jsx)(VT.f, {
                className: "ChooseNameButton",
                disabled: kw || uT === DT.getPlayerName(),
                onClick: () => {
                  uT.length < pT.l ? UT(oT("homePage:changeNameMinLengthError", {
                    length: pT.l
                  })) : uT.length > pT.i ? UT(oT("homePage:changeNameMaxLengthError", {
                    length: pT.i
                  })) : (Xw(!0), UT(null), (0, qT.k)(DT, uT).then((TT => {
                    Xw(!1), "taken" === TT.outcome ? UT(oT("homePage:nameTaken")) : "refused" === TT.outcome ? UT(TT.message) : "failed" === TT.outcome && UT(oT((0, qT.g)(TT.failure)))
                  })))
                },
                children: oT("general:choose")
              })]
            }), XT && (0, mT.jsx)("div", {
              className: "ChooseAccNameError",
              children: XT
            })]
          }), (0, mT.jsx)(gT.c, {
            label: (() => {
              if ((0, HT.n)(WT)) {
                const TT = (0, GT.o)(hT.code, "general:timeLeft"),
                  wT = (0, CT.hb)(TT, Date.now(), WT + HT.l);
                return `${oT("settingsMenu:hideSocialLocation")} (${oT("general:timeLeft",{time:wT})})`
              }
              return oT("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const TT = !(0, HT.n)(WT);
              (0, Qw.reportAnalyticsClick)({
                id: "social.hide_location",
                value: TT ? "on" : "off"
              }), lw(!0), OT.e.setHideSocialLocation(DT, TT).then((() => {
                eT.b.set({
                  hideSocialLocationFrom: TT ? Date.now() : null
                })
              })).finally((() => {
                lw(!1)
              }))
            },
            checked: (0, HT.n)(WT),
            disabled: Uw
          }), sw && (0, mT.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, mT.jsx)("div", {
              className: "AccountSettingsLabel",
              children: oT("settingsMenu:socialLinks")
            }), qw && (0, mT.jsx)(bT.b, {}), !qw && (0, mT.jsx)(tw.d, {
              socialLinks: jw,
              editable: !0,
              userContext: DT,
              onLinksUpdated: vw
            })]
          }), (0, mT.jsxs)("div", {
            className: "SettingBox",
            children: [(0, mT.jsx)("div", {
              className: "AccountSettingsLabel",
              children: oT(iw ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, mT.jsx)(JT.c, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), fT.featureFlags.useLogin && (null !== DT.loggedInInfo || DT.isLoggedIn()) && (0, mT.jsxs)(mT.Fragment, {
              children: [(0, mT.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, mT.jsxs)(VT.Q, {
                onClick: () => {
                  (0, PT.d)(DT.whamm)
                },
                analyticsClick: {
                  id: "auth.sign_out",
                  value: DT.type
                },
                className: "AccountSettingsSignedInButton",
                children: [(0, mT.jsx)(YT.d, {
                  name: "right-from-bracket"
                }), oT("auth:signOut")]
              })]
            })]
          }), null !== uw && (0, mT.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, mT.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, mT.jsx)(IT.i, {
                tierId: uw.tier
              })
            }), (0, mT.jsx)(aw, {
              showing: yT
            })]
          }), !Rw && BT && (0, mT.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, mT.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, mT.jsx)(IT.i, {
                tierId: Tw.id
              })
            }), null !== Sw && (0, mT.jsx)(QT.b, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: Sw,
              timeLeft: Aw ? Dw : void 0
            }), (0, mT.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, mT.jsxs)(VT.m, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, pw.j)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, mT.jsx)(IT.m, {}), oT(null !== Sw ? "store:upgradeToHyperRank" : dw.getKey)]
              }), null !== Sw && (0, mT.jsx)(Gw, {
                className: "AccountSettingsHyperRankProlong"
              }), Yw]
            }), (0, mT.jsx)(NN.c, {
              ...FT
            })]
          }), Rw && (0, mT.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, mT.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, mT.jsx)(IT.i, {
                tierId: Tw.id
              }), fw && (0, mT.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", fw, ")"]
              })]
            }), Mw && (0, mT.jsx)(aw, {
              showing: yT
            }), BT && Nw && (0, mT.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, CT.Dc)(DT.superRankInfo) && (0, mT.jsx)(Zw, {
                subscribable: Tw.id === ZT.c.id,
                days: ww.product.days,
                price: ww.price,
                buying: yw,
                onBuyDays: () => {
                  xw(ww.id, "accountSettings")
                }
              }), Yw]
            }), rw && (0, mT.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: oT(rw)
            }), (0, mT.jsx)(NN.c, {
              ...FT
            })]
          }), (0, mT.jsx)(wN, {
            showing: yT
          }), fT.featureFlags.useSocialFeatures && (0, mT.jsx)(AN, {
            showing: yT
          }), (0, mT.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, mT.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, mT.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: oT(MN(Kw, iw))
              }), (0, KT.isDiscordClient)() && (0, mT.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: oT("auth:discordActivityKickWarning")
              }), (0, mT.jsx)(mN, {
                showing: yT
              })]
            }), (0, mT.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: oT(Kw ? "auth:deleteGuestAccountSettingsWarning" : "auth:deleteAccountSettingsWarning")
            })]
          })]
        })]
      })
    }));

    function MN(TT, wT) {
      return TT ? wT ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountNoLoginButtonTitle" : "auth:deleteAccountButtonTitle"
    }
    var uN = NT(37216),
      fN = NT(5122),
      kN = NT(1820),
      XN = NT(2541),
      UN = NT(11610),
      lN = NT(37228);

    function bN() {
      const {
        t: TT
      } = (0, GT.G)();
      return (0, XN.m)("localPlayerAlive") ? (0, mT.jsx)(UN.d, {
        icon: "camera-alt",
        title: TT("screenshotMode:title"),
        sub: TT("screenshotMode:entrySub"),
        onClick: lN.e
      }) : null
    }
    var gN = NT(37242);
    const eN = [.8, .9, 1, 1.1, 1.25],
      LN = (0, dT.memo)((function(TT) {
        let {
          inGame: wT
        } = TT;
        const {
          t: NT,
          selectedLanguage: dT
        } = (0, GT.G)(), {
          clientEscMenuOptions: yT,
          showDebugOverlay: rT,
          isTouchScreen: xT
        } = (0, eT.i)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), YT = (0, MT.l)("hideCoordinates");
        let oT = "settingsMenu:showCoordinates",
          VT = "settingsMenu:showChunkCoordinates";

        function hT(TT) {
          const wT = new Intl.DisplayNames([TT], {
            type: "language"
          }).of(TT);
          return wT.charAt(0).toUpperCase() + wT.slice(1)
        }
        return YT && (oT = "settingsMenu:showCoordinatesHidden", VT = "settingsMenu:showChunkCoordinatesHidden"), (0, mT.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [wT && fT.featureFlags.canUseInviteLinks && (0, mT.jsxs)("div", {
            className: "SettingBox",
            children: [(0, mT.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: NT("settingsMenu:inviteLink")
            }), (0, mT.jsx)(uN.f, {})]
          }), (0, mT.jsxs)("div", {
            className: "SettingBox",
            children: [(0, mT.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: NT("settingsMenu:language")
            }), (0, mT.jsx)(fN.c, {
              options: Object.entries(GT.k).map((TT => {
                let [wT, NT] = TT;
                return {
                  label: (0, mT.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, mT.jsx)("img", {
                      src: NT.flagImg,
                      alt: "flag"
                    }), (0, mT.jsxs)("span", {
                      children: [hT(wT), " ", (0, mT.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", wT, ")"]
                      })]
                    })]
                  }),
                  value: wT
                }
              })),
              value: dT.code,
              onChange: TT => {
                gw.f.get().setCurrentLanguage(TT.value)
              }
            })]
          }), (0, mT.jsx)(gT.d, {
            label: NT("settingsMenu:uiSize"),
            options: eN.map((TT => ({
              value: String(TT),
              label: `${Math.round(100*TT)}%`
            }))),
            value: String(yT.uiSize),
            onChange: TT => {
              eT.b.setClientEscMenuOptions({
                uiSize: Number(TT)
              })
            },
            circleInfoText: NT("settingsMenu:uiSizeInfo")
          }), wT && xT && (0, gN.b)() && (0, mT.jsx)(bN, {}), !(0, fT.isMobileApp)() && (0, kN.h)() && fT.featureFlags.useForceRotateForceFullscreenOverlay && (0, mT.jsx)(gT.c, {
            label: NT("settingsMenu:disableFullscreenMode"),
            checked: yT.disableFullscreen,
            onClick: TT => {
              eT.b.setClientEscMenuOptions({
                disableFullscreen: TT
              })
            }
          }), (0, mT.jsx)(gT.c, {
            label: NT(oT),
            checked: yT.showCoordinates,
            onClick: TT => {
              eT.b.setClientEscMenuOptions({
                showCoordinates: TT
              })
            },
            disabled: YT
          }), (0, mT.jsx)(gT.c, {
            label: NT(VT),
            checked: yT.showChunkCoordinates,
            onClick: TT => {
              eT.b.setClientEscMenuOptions({
                showChunkCoordinates: TT
              })
            },
            disabled: YT
          }), (0, mT.jsx)(gT.c, {
            label: NT("settingsMenu:showFps"),
            checked: yT.showFPS,
            onClick: TT => {
              eT.b.setClientEscMenuOptions({
                showFPS: TT
              })
            }
          }), (0, mT.jsx)(gT.c, {
            label: NT("settingsMenu:disableBunnyHopping"),
            checked: yT.disableBunnyHopping,
            onClick: TT => {
              eT.b.setClientEscMenuOptions({
                disableBunnyHopping: TT
              })
            }
          }), (0, rN.t)() && (0, mT.jsx)(gT.c, {
            label: NT("settingsMenu:showChat"),
            checked: yT.showChat,
            onClick: TT => {
              eT.b.setClientEscMenuOptions({
                showChat: TT
              })
            }
          }), (0, mT.jsx)(gT.c, {
            label: NT("settingsMenu:showDebugOverlay"),
            checked: rT,
            onClick: TT => {
              eT.b.set({
                showDebugOverlay: TT
              })
            }
          }), fT.featureFlags.useSocialFeatures && (0, mT.jsx)(gT.c, {
            label: NT("settingsMenu:showFriendOnlineToasts"),
            checked: yT.showFriendOnlineToasts,
            onClick: TT => {
              eT.b.setClientEscMenuOptions({
                showFriendOnlineToasts: TT
              })
            }
          }), (0, mT.jsx)(gT.c, {
            label: NT("settingsMenu:showNewItemIndicator"),
            checked: yT.showNewItemIndicator,
            onClick: TT => {
              eT.b.setClientEscMenuOptions({
                showNewItemIndicator: TT
              })
            }
          }), (0, mT.jsx)(gT.c, {
            label: NT("settingsMenu:showTeamSymbols"),
            checked: yT.showTeamSymbols,
            onClick: TT => {
              eT.b.setClientEscMenuOptions({
                showTeamSymbols: TT
              })
            },
            circleInfoText: NT("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      EN = (0, dT.memo)((function() {
        const {
          t: TT
        } = (0, GT.G)(), {
          soundVolume: wT,
          musicVolume: NT,
          clientEscMenuOptions: dT
        } = (0, eT.i)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, mT.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, mT.jsx)(gT.g, {
            name: TT("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: NT,
            onChange: TT => {
              eT.b.set({
                musicVolume: Math.round(100 * TT) / 100
              })
            },
            format: TT => TT.toFixed(2)
          }), (0, mT.jsx)(gT.g, {
            name: TT("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: wT,
            onChange: TT => {
              eT.b.set({
                soundVolume: Math.round(100 * TT) / 100
              })
            },
            format: TT => TT.toFixed(2)
          }), (0, mT.jsx)(gT.c, {
            label: TT("settingsMenu:showSoundDirections"),
            checked: dT.showSoundDirections,
            onClick: TT => {
              eT.b.setClientEscMenuOptions({
                showSoundDirections: TT
              })
            },
            circleInfoText: TT("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var iN = NT(1095),
      cN = NT(1826),
      KN = NT(3003),
      jN = NT(2995),
      PN = NT(2820);
    const qN = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function zN() {
      const {
        t: TT
      } = (0, GT.G)(), wT = (0, PN.c)(), {
        mobilePushNotificationsCanAsk: NT
      } = (0, eT.i)(["mobilePushNotificationsCanAsk"]), [yT, rT] = (0, dT.useState)(null), [xT, YT] = (0, dT.useState)(!1), [oT, hT] = (0, dT.useState)(null), [WT, BT] = (0, dT.useState)(!1), FT = (0, dT.useCallback)((() => {
        (0, KN.d)().then((TT => {
          wT.current && (rT(TT), YT(!1))
        })).catch((TT => {
          console.error("Failed to load push notification targets:", TT), wT.current && YT(!0)
        }))
      }), [wT]), RT = (0, dT.useCallback)((() => {
        (0, jN.f)().then((TT => {
          wT.current && hT((() => TT))
        }))
      }), [wT]);
      (0, dT.useEffect)((() => {
        FT()
      }), [FT]), (0, dT.useEffect)((() => {
        RT()
      }), [RT, NT]), (0, cN.i)(KN.i, FT);
      const ST = null === yT ? [] : Object.keys(qN).filter((TT => yT[TT] > 0));
      return (0, mT.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, mT.jsx)("div", {
          className: "SliderText",
          children: TT("notificationSettings:pushNotifications")
        }), null === yT && xT && (0, mT.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: TT("notificationSettings:pushTargetsLoadFailed")
        }), null !== yT && 0 === ST.length && (0, mT.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: TT("notificationSettings:pushTargetsNone")
        }), ST.length > 0 && (0, mT.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: ST.map((wT => {
            var NT;
            return (0, mT.jsx)("li", {
              children: TT(qN[wT], {
                count: null !== (NT = null === yT || void 0 === yT ? void 0 : yT[wT]) && void 0 !== NT ? NT : 0
              })
            }, wT)
          }))
        }), null !== oT && (0, mT.jsx)(VT.f, {
          className: "PushNotificationSettingsButton",
          loading: WT,
          onClick: () => {
            BT(!0), oT().catch((TT => {
              console.error("Failed to turn on push notifications:", TT)
            })).finally((() => {
              wT.current && (BT(!1), RT())
            }))
          },
          children: TT("notificationSettings:pushTurnOn")
        })]
      })
    }
    var sN = NT(4308),
      aN = NT(2991),
      pN = NT(2051),
      nN = NT(46);
    async function vN() {
      return "dailyDropReminderAsked_" + (await jT.userContextManager.getCurrentUserContext()).whamm
    }

    function JN(TT) {
      return async function(TT) {
        if (TT.remindersOn || (0, eT.d)(eT.b.get("gameState"))) return null;
        const wT = await vN();
        if (null !== nN.i.getItem(wT)) return null;
        const [NT, dT] = await Promise.all([(0, jN.f)().catch((TT => (console.error("Couldn't tell whether this device can take push notifications:", TT), null))), ON()]);
        if (null === NT && !dT) return null;
        if (null !== NT && ((0, aN.e)() || (0, jN.h)())) return null;
        return {
          askedKey: wT,
          requester: NT
        }
      }(TT).catch((TT => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", TT), null)))
    }

    function ON() {
      return (0, KN.d)().then((TT => TT.app + TT.browser + TT.msnPlay > 0), (TT => (console.error("Couldn't tell where push notifications reach this account:", TT), !0)))
    }
    async function CN(TT) {
      const wT = (0, sN.w)({
          remindersOn: !0
        }),
        NT = null === TT ? Promise.resolve() : TT(),
        [dT, yT] = await Promise.allSettled([wT, NT]);
      "rejected" === dT.status && console.error("Failed to turn on Lucky Skin Block reminders:", dT.reason), "rejected" === yT.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", yT.reason), "rejected" !== dT.status && "rejected" !== yT.status || pN.f.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const ZN = {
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
      IN = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function tN(TT) {
      let {
        setting: wT,
        value: NT
      } = TT;
      const {
        t: yT
      } = (0, GT.G)(), rT = (0, PN.c)(), [YT, oT] = (0, dT.useState)(null), [VT, hT] = (0, dT.useState)(!1), [WT, BT] = (0, dT.useState)(null);
      return (0, dT.useEffect)((() => {
        "remindersOn" === wT && (0, jN.f)().then((TT => {
          rT.current && BT((() => TT))
        }), (TT => {
          console.error("Couldn't tell whether this device can take push notifications:", TT)
        }))
      }), [wT, rT]), (0, mT.jsx)(gT.c, {
        className: xT()({
          DailyDropSettingFailed: VT
        }),
        label: yT(IN[wT].label),
        checked: null !== YT && void 0 !== YT ? YT : NT,
        note: VT ? yT("dailyDrop:settingFailed") : void 0,
        onClick: TT => {
          null === YT && (oT(TT), hT(!1), TT && null !== WT && WT().catch((TT => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", TT)
          })), (0, sN.u)("daily_drop.setting", `${IN[wT].reportAs}_${TT?"on":"off"}`), "remindersOn" === wT && vN().then((TT => {
            nN.i.setItem(TT, !0)
          }), (TT => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", TT)
          })), (0, sN.w)("hidden" === wT ? {
            hidden: TT
          } : {
            remindersOn: TT
          }).catch((TT => {
            console.error(`Failed to save the Lucky Skin Block's ${wT} setting:`, TT), rT.current && hT(!0)
          })).finally((() => {
            rT.current && oT(null)
          })))
        }
      })
    }
    const QN = (0, dT.memo)((function() {
      const {
        t: TT
      } = (0, GT.G)(), {
        clientEscMenuOptions: wT
      } = (0, eT.i)(["clientEscMenuOptions"]), {
        userContext: NT
      } = (0, AT.b)(), dT = NT.dailyDrop;
      return (0, mT.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [fT.featureFlags.useSocialFeatures && (0, mT.jsx)(gT.d, {
          label: TT("notificationSettings:friendRequests"),
          options: iN.b.map((wT => ({
            value: wT,
            label: TT(ZN[wT].label)
          }))),
          value: wT.friendRequestNotifications,
          onChange: TT => {
            eT.b.setClientEscMenuOptions({
              friendRequestNotifications: TT
            })
          },
          circleInfoText: (0, mT.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: iN.b.map((wT => (0, mT.jsxs)("div", {
              children: [(0, mT.jsx)("b", {
                children: TT(ZN[wT].label)
              }), ": ", TT(ZN[wT].info)]
            }, wT)))
          })
        }), null !== dT && (0, mT.jsxs)(mT.Fragment, {
          children: [(0, mT.jsx)(tN, {
            setting: "remindersOn",
            value: dT.remindersOn
          }), (0, mT.jsx)(tN, {
            setting: "hidden",
            value: dT.hidden
          })]
        }), (0, mT.jsx)(zN, {})]
      })
    }));
    var HN = NT(37259),
      Td = NT(884),
      wd = NT(997),
      Nd = NT(1045),
      dd = NT(5418),
      yd = NT(5411),
      rd = NT(727),
      xd = NT(32),
      Yd = NT(1125),
      Gd = NT(1145),
      od = NT(1134);

    function Vd() {
      const {
        t: TT
      } = (0, GT.G)(), {
        clientEscMenuOptions: wT
      } = (0, eT.i)(["clientEscMenuOptions"]), NT = (0, od.p)(Yd.n), yT = (0, dT.useRef)({
        landscape: !1,
        portrait: !1
      });
      yT.current.landscape ||= (0, Gd.b)(), yT.current.portrait ||= (0, Gd.f)();
      const rT = function(TT, wT, NT) {
        return TT ? wT ? ["portrait", "landscape"] : ["portrait"] : NT ? ["landscape", "portrait"] : ["landscape"]
      }(NT, yT.current.landscape, yT.current.portrait);
      return (0, mT.jsx)(mT.Fragment, {
        children: rT.map((NT => {
          const dT = function(TT) {
              return "portrait" === TT ? "cameraFOVPortrait" : "cameraFOV"
            }(NT),
            yT = "portrait" === NT || rT.length > 1,
            xT = TT("portrait" === NT ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, mT.jsx)(gT.g, {
            name: yT ? `${TT("settingsMenu:fieldOfView")} (${xT})` : TT("settingsMenu:fieldOfView"),
            min: Yd.l,
            max: Yd.i,
            step: 1,
            initValue: wT[dT],
            onChange: TT => {
              eT.b.setClientEscMenuOptions("cameraFOVPortrait" === dT ? {
                cameraFOVPortrait: TT
              } : {
                cameraFOV: TT
              })
            }
          }, NT)
        }))
      })
    }
    var hd = NT(37251);
    var md = NT(2443),
      Wd = NT(6445),
      Bd = NT(6336);
    const Fd = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function Rd(TT) {
      return Fd.has(TT) ? kT.gameBridge.lookup("Vk", null) : null
    }

    function Sd(TT) {
      if (!(0, rd.s)(eT.b.get("clientEscMenuOptions")[TT])) return eT.b.get("clientEscMenuOptions")[TT];
      const wT = Rd(TT);
      return null !== wT ? wT[Fd.get(TT)] : nN.i.getItem(TT)
    }

    function Ad(TT, wT, NT) {
      return null !== NT && TT >= wT && NT > TT
    }

    function Dd(TT) {
      let wT, NT = null;
      const dT = {
        own(dT) {
          const yT = function(TT, wT) {
            if ((0, rd.s)(nN.i.getItem(TT))) return null;
            const NT = "vertical" === Fd.get(TT) ? 1 : 0;
            return (0, md.g)((0, Wd.f)()[NT], wT[NT], (0, HN.d)(wT)[NT])
          }(TT, dT);
          return void 0 !== wT && yT === wT || (NT = yT), NT
        },
        toSave(TT, NT, yT) {
          const rT = dT.own(yT);
          return wT = Ad(TT, NT, rT) ? rT : TT, wT
        }
      };
      return dT
    }

    function Md(TT, wT, NT) {
      return dT => {
        const yT = wT.own(NT);
        return Ad(dT, TT, yT) ? `\u2066${`${yT}\xa0\u2192\xa0${dT}`}\u2069` : String(dT)
      }
    }

    function ud(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wT;
      if ("useTouchControls" === TT) return void(0, Bd.c)(wT);
      TT in eT.b.get("clientEscMenuOptions") && eT.b.setClientEscMenuOptions({
        [TT]: wT
      });
      const dT = Rd(TT);
      null !== dT && kT.gameBridge.send("setChunkAddDistance", {
        ...dT,
        [Fd.get(TT)]: wT
      }), nN.i.setItem(TT, NT)
    }
    var fd = NT(6450),
      kd = NT(37266);

    function Xd() {
      var TT;
      const {
        t: wT
      } = (0, GT.G)(), {
        clientEscMenuOptions: NT
      } = (0, eT.i)(["clientEscMenuOptions"]), [yT, rT] = (0, dT.useState)(!1), [xT, YT] = (0, dT.useState)(!1), oT = () => {
        rT((0, kd.t)()), YT((0, fd.f)("pixelScale"))
      };
      (0, dT.useEffect)((() => (oT(), (0, kd.B)(oT))), []), (0, cN.i)("appManagerUpdated|clientEscMenuOptions", oT);
      const VT = NT.pixelSmoothing && (xT || yT) ? (0, mT.jsx)(Ud, {
        on: !xT
      }) : null;
      return (0, mT.jsx)(gT.g, {
        name: wT("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (TT = NT.pixelScale) && void 0 !== TT ? TT : 1,
        onChange: TT => {
          const wT = TT !== eT.b.get("clientEscMenuOptions").pixelScale || (0, kd.s)();
          wT && (0, fd.j)("pixelScale"), eT.b.setClientEscMenuOptions({
            pixelScale: TT
          }), wT && (0, kd.e)()
        },
        circleInfoText: wT("settingsMenu:pixelScaleInfo"),
        note: yT ? wT("settingsMenu:pixelScaleLowered") : void 0,
        format: TT => `${TT}x`,
        labelAction: VT
      })
    }

    function Ud(TT) {
      let {
        on: wT
      } = TT;
      const {
        t: NT
      } = (0, GT.G)();
      return (0, mT.jsx)(VT.W, {
        ariaLabel: NT("settingsMenu:pixelScaleAutoLabel"),
        active: wT,
        pressed: wT,
        onClick: () => {
          wT ? (0, fd.j)("pixelScale") : ((0, fd.e)("pixelScale"), eT.b.setClientEscMenuOptions({
            pixelScale: (0, fT.getDeviceDefaultPixelScale)()
          })), (0, kd.e)()
        },
        children: NT("settingsMenu:pixelScaleAuto")
      })
    }
    var ld = NT(37271),
      bd = NT(37279),
      gd = NT(37282);

    function ed(TT) {
      var wT, yT, rT;
      let {
        minChunkAddDist: YT,
        getValue: oT,
        onChange: VT,
        setApplySettingsCallback: hT
      } = TT;
      const {
        t: WT
      } = (0, GT.G)(), {
        clientEscMenuOptions: BT
      } = (0, eT.i)(["clientEscMenuOptions", "showDistantNametags"]), FT = (0, dT.useRef)(BT.antiAliasing), RT = (0, dT.useRef)(BT.useWebGpu), [ST, AT] = (0, dT.useState)(null), [DT, uT] = (0, dT.useState)(!1), [kT, XT] = (0, dT.useState)((() => (0, yd.h)(fT.featureFlags.settings.canUseShaderPacks))), [UT] = (0, dT.useState)((() => eT.b.isWebGpuDefaultOff())), [lT] = (0, dT.useState)(wd.n), [bT] = (0, dT.useState)(Nd.d), [ET] = (0, dT.useState)((() => !0 === nN.i.getItem(xN.hc)));
      (0, dT.useEffect)((() => {
        let TT = !1;
        return (0, fT.hasUsableWebGpuAdapter)().then((async wT => {
          const NT = !wT && await (0, gd.f)();
          TT || (AT(wT || NT), uT(NT))
        })), (0, yd.k)(fT.featureFlags.settings.canUseShaderPacks) && (0, dd.g)().then((async wT => {
          const dT = null !== wT && await async function(TT) {
            const [{
              isShaderPackActive: wT
            }, {
              loadPageShaderPackCompiler: dT
            }] = await Promise.all([NT.e(182).then((() => NT(9068))), Promise.all([NT.e(104), NT.e(175)]).then((() => NT(9037)))]);
            return wT(TT, await dT())
          }(wT);
          TT || XT(dT)
        })), () => {
          TT = !0
        }
      }), []);
      const iT = (!(kT && !ET) || !DT) && ST,
        cT = function(TT, wT, NT, dT, yT, rT) {
          return rT ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : (0, hd.b)(NT, dT) && !0 === wT ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== wT ? "settingsMenu:newWebGpu" : yT ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: TT && !1 !== wT,
            disabled: !0 !== wT
          }
        }(BT.useWebGpu, iT, kT, UT, lT, bT),
        KT = (0, MT.l)("lightingOverride"),
        jT = !(0, rd.s)(KT);
      let PT = "settingsMenu:enableLighting";
      jT && (PT = KT ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const qT = TT => {
          var wT, NT;
          const dT = null !== (wT = TT.antiAliasing) && void 0 !== wT ? wT : BT.antiAliasing,
            yT = null !== (NT = TT.useWebGpu) && void 0 !== NT ? NT : BT.useWebGpu,
            rT = dT !== FT.current || yT !== RT.current;
          hT(rT ? () => gT.j : null)
        },
        zT = (0, MT.l)("fogChunkDistanceOverride"),
        sT = (0, MT.l)("fogBlockDistanceOverride"),
        aT = !(0, rd.s)(zT) || !(0, rd.s)(sT),
        pT = aT ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [nT, vT] = (0, HN.d)(YT),
        [JT, OT] = (0, bd.e)(YT),
        CT = WT("settingsMenu:chunkLoadDistanceDeviceLimit"),
        ZT = Math.min(null !== (wT = oT("chunkHorizAddDist")) && void 0 !== wT ? wT : YT[0], JT),
        [IT] = (0, dT.useState)((() => Dd("chunkHorizAddDist"))),
        [tT] = (0, dT.useState)((() => Dd("chunkVertAddDist"))),
        QT = !aT && function(TT, wT) {
          return !0 === TT.showFog && TT.fogChunkDistance > wT
        }(BT, ZT);
      return (0, mT.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, mT.jsx)(gT.g, {
          name: WT("settingsMenu:horizontalChunkLoadDistance"),
          min: YT[0],
          max: nT,
          selectableMax: JT,
          cappedNote: CT,
          cappedNoteOnPush: !0,
          formatLabel: Md(JT, IT, YT),
          step: 1,
          initValue: ZT,
          onChange: TT => {
            !0 === oT("showFog") && TT < oT("fogChunkDistance") && VT("fogChunkDistance", TT), VT("chunkHorizAddDist", TT, IT.toSave(TT, JT, YT)), xd.h.Xh("updatedChunkLoadDist")
          },
          circleInfoText: WT("settingsMenu:chunkLoadDistanceInfo")
        }), (0, mT.jsx)(gT.g, {
          name: WT("settingsMenu:verticalChunkLoadDistance"),
          min: YT[1],
          max: vT,
          selectableMax: OT,
          cappedNote: CT,
          cappedNoteOnPush: !0,
          formatLabel: Md(OT, tT, YT),
          step: 1,
          initValue: Math.min(null !== (yT = oT("chunkVertAddDist")) && void 0 !== yT ? yT : YT[1], OT),
          onChange: TT => {
            VT("chunkVertAddDist", TT, tT.toSave(TT, OT, YT)), xd.h.Xh("updatedChunkLoadDist")
          },
          circleInfoText: WT("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, mT.jsx)(gT.c, {
          label: WT("settingsMenu:chunkFadeIn"),
          checked: BT.chunkFadeIn,
          onClick: TT => {
            eT.b.setClientEscMenuOptions({
              chunkFadeIn: TT
            })
          },
          circleInfoText: WT("settingsMenu:chunkFadeInInfo")
        }), LT.devTools.supports("chunkBorders") && (0, mT.jsx)(gT.c, {
          label: WT("settingsMenu:showChunkBorders"),
          checked: BT.showChunkBorders,
          onClick: TT => {
            eT.b.setClientEscMenuOptions({
              showChunkBorders: TT
            })
          },
          circleInfoText: WT("settingsMenu:showChunkBordersInfo")
        }), (0, mT.jsx)(gT.c, {
          label: WT(PT),
          checked: BT.enableLighting,
          onClick: TT => {
            eT.b.setClientEscMenuOptions({
              enableLighting: TT
            })
          },
          disabled: jT
        }), (0, mT.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, mT.jsx)(gT.c, {
            label: WT(pT),
            checked: BT.showFog,
            onClick: TT => {
              eT.b.setClientEscMenuOptions({
                showFog: TT
              })
            },
            disabled: aT,
            className: xT()({
              SettingBoxWarning: QT
            })
          }), (0, mT.jsx)(gT.g, {
            name: WT("settingsMenu:fogChunkDistance"),
            min: YT[0],
            max: Td.e.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (rT = BT.fogChunkDistance) && void 0 !== rT ? rT : YT[0],
            onChange: TT => {
              eT.b.setClientEscMenuOptions({
                fogChunkDistance: TT
              }), xd.h.Xh("fogChunkDistanceChanged", TT)
            },
            circleInfoText: WT("settingsMenu:fogChunkDistanceInfo"),
            disabled: aT || !1 === oT("showFog"),
            className: xT()({
              SettingBoxWarning: QT
            })
          }), QT && (0, mT.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: WT("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, mT.jsx)(Vd, {}), (0, mT.jsx)(gT.c, {
          label: WT("settingsMenu:disableViewBobbing"),
          checked: BT.disableBobbing,
          onClick: TT => {
            eT.b.setClientEscMenuOptions({
              disableBobbing: TT
            })
          },
          circleInfoText: WT("settingsMenu:disableViewBobbingInfo")
        }), (0, mT.jsx)(gT.c, {
          label: WT("settingsMenu:antiAliasing"),
          checked: BT.antiAliasing,
          onClick: TT => {
            qT({
              antiAliasing: TT
            }), (0, fd.j)("antiAliasing"), eT.b.setClientEscMenuOptions({
              antiAliasing: TT
            })
          },
          circleInfoText: WT("settingsMenu:antiAliasingInfo")
        }), (0, mT.jsx)(Xd, {}), (0, mT.jsx)(gT.c, {
          label: WT("settingsMenu:pixelSmoothing"),
          checked: BT.pixelSmoothing,
          onClick: TT => {
            eT.b.setClientEscMenuOptions({
              pixelSmoothing: TT
            })
          },
          circleInfoText: WT("settingsMenu:pixelSmoothingInfo")
        }), (0, mT.jsx)(gT.c, {
          label: WT("settingsMenu:distantNametags"),
          checked: (0, ld.e)(),
          onClick: TT => {
            eT.b.set({
              showDistantNametags: TT
            })
          },
          circleInfoText: WT("settingsMenu:distantNametagsInfo")
        }), (0, mT.jsx)(gT.c, {
          label: WT(cT.translationKey),
          checked: cT.checked,
          onClick: TT => {
            qT({
              useWebGpu: TT
            }), eT.b.setWebGpuSettingByToggle(TT)
          },
          circleInfoText: WT("settingsMenu:newWebGpuInfo"),
          disabled: cT.disabled
        })]
      })
    }
    var Ld = NT(11584),
      Ed = NT(37289),
      cd = NT(11592),
      Kd = NT(11671),
      jd = NT(37291);
    const Pd = {
        color: 16777215,
        name: "white"
      },
      qd = {
        color: 0,
        name: "black"
      },
      zd = [Pd, {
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
      }, qd],
      sd = [qd, Pd];

    function pd(TT) {
      return `${TT} px`
    }

    function nd(TT) {
      return `${TT}%`
    }

    function vd(TT) {
      let {
        settings: wT,
        onChange: NT
      } = TT;
      const {
        t: dT
      } = (0, GT.G)(), yT = (TT, dT) => {
        NT((0, jd.o)(wT, TT, dT))
      }, rT = function(TT, NT) {
        let dT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pd;
        const {
          min: rT,
          max: xT,
          step: YT
        } = jd.e[TT];
        return (0, mT.jsx)(gT.g, {
          name: NT,
          min: rT,
          max: xT,
          step: YT,
          initValue: wT[TT],
          format: dT,
          onChange: wT => {
            yT(TT, wT)
          }
        }, TT)
      }, xT = (TT, NT, rT) => (0, mT.jsx)(Kd.e, {
        label: TT,
        value: (0, jd.h)(wT[NT]),
        swatches: rT.map((TT => {
          let {
            color: wT,
            name: NT
          } = TT;
          return {
            colour: (0, jd.h)(wT),
            label: dT(`crosshairSettings:color_${NT}`)
          }
        })),
        customLabel: dT("crosshairSettings:customColor"),
        onChange: TT => {
          const wT = (0, jd.m)(TT);
          null !== wT && yT(NT, wT)
        }
      }), YT = ["lines", "dot", "circle"].filter((TT => wT[TT])), oT = (TT, NT, dT) => (0, mT.jsx)(gT.c, {
        label: NT,
        checked: wT[TT],
        disabled: 1 === YT.length && YT[0] === TT,
        circleInfoText: dT,
        onClick: wT => {
          yT(TT, wT)
        }
      }, TT), VT = "shapes" === wT.style;
      return (0, mT.jsxs)(mT.Fragment, {
        children: [(0, mT.jsx)(gT.d, {
          label: dT("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: dT("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: dT("crosshairSettings:styleShapes")
          }],
          value: wT.style,
          onChange: TT => {
            yT("style", TT)
          }
        }), xT(dT("crosshairSettings:color"), "color", zd), rT("opacity", dT("crosshairSettings:opacity"), nd), !VT && rT("size", dT("crosshairSettings:size"), nd), VT && (0, mT.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [oT("lines", dT("crosshairSettings:lines")), wT.lines && rT("lineLength", dT("crosshairSettings:lineLength")), wT.lines && rT("lineThickness", dT("crosshairSettings:lineThickness")), wT.lines && rT("gap", dT("crosshairSettings:gap")), wT.lines && oT("tStyle", dT("crosshairSettings:tStyle"))]
        }), VT && (0, mT.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [oT("dot", dT("crosshairSettings:dot")), wT.dot && rT("dotSize", dT("crosshairSettings:dotSize"))]
        }), VT && (0, mT.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [oT("circle", dT("crosshairSettings:circle")), wT.circle && rT("circleRadius", dT("crosshairSettings:circleRadius")), wT.circle && rT("circleThickness", dT("crosshairSettings:circleThickness"))]
        }), (0, mT.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [rT("outline", dT("crosshairSettings:outline"), (TT => TT > 0 ? pd(TT) : dT("crosshairSettings:off"))), wT.outline > 0 && xT(dT("crosshairSettings:outlineColor"), "outlineColor", sd)]
        }), oT("growOnClick", dT("crosshairSettings:growOnClick")), VT && oT("forGuns", dT("crosshairSettings:forGuns"), dT("crosshairSettings:forGunsInfo"))]
      })
    }
    var Jd = NT(1520),
      Od = NT(6874),
      Cd = NT(6980),
      Zd = NT(7019),
      Id = NT(7029);
    const td = ["sky", "grass", "stone", "sand", "snow", "night"],
      Qd = "4rem";

    function Hd(TT) {
      return {
        backgroundImage: `url(${TT})`,
        backgroundSize: `${Qd} ${Qd}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function Ty(TT) {
      return {
        ...(() => {
          switch (TT) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return Hd(Od);
            case "stone":
              return Hd(Cd);
            case "sand":
              return Hd(Zd);
            case "snow":
              return Hd(Id);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function wy(TT) {
      return Object.freeze({
        ...jd.f,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...TT
      })
    }
    const Ny = [{
        id: "default",
        settings: jd.f
      }, {
        id: "cross",
        settings: wy({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: wy({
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
        settings: wy({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: wy({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: wy({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: wy({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: wy({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      dy = ["growOnClick", "forGuns"];
    var yy = NT(37299);

    function ry(TT) {
      let {
        label: wT,
        selected: NT,
        onClick: dT,
        className: yT,
        style: rT,
        children: YT
      } = TT;
      return (0, mT.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": NT,
        title: wT,
        "aria-label": wT,
        "data-pad-focusable": !0,
        className: xT()("CrosshairBackdropSwatch", yT, {
          Selected: NT
        }),
        style: rT,
        onClick: dT,
        children: YT
      })
    }

    function xy(TT) {
      let {
        backdrop: wT,
        onChange: NT,
        game: dT
      } = TT;
      const {
        t: yT
      } = (0, GT.G)();
      return (0, mT.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": yT("crosshairSettings:background"),
        children: [dT && (0, mT.jsx)(ry, {
          label: yT("crosshairSettings:bg_game"),
          selected: dT.selected,
          onClick: dT.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, mT.jsx)(YT.d, {
            name: "cube"
          })
        }), td.map((TT => (0, mT.jsx)(ry, {
          label: yT(`crosshairSettings:bg_${TT}`),
          selected: !(null !== dT && void 0 !== dT && dT.selected) && TT === wT,
          style: Ty(TT),
          onClick: () => {
            NT(TT)
          }
        }, TT)))]
      })
    }

    function Yy(TT) {
      let {
        settings: wT,
        touch: NT,
        backdrop: dT,
        onChange: yT
      } = TT;
      const {
        t: rT
      } = (0, GT.G)(), YT = function(TT) {
        var wT;
        return null !== (wT = Ny.find((wT => (0, jd.n)(wT.settings, TT, dy)))) && void 0 !== wT ? wT : null
      }(wT);
      return (0, mT.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": rT("crosshairSettings:presets"),
        children: Ny.map((TT => {
          const GT = (null === YT || void 0 === YT ? void 0 : YT.id) === TT.id;
          return (0, mT.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": GT,
            "data-pad-focusable": !0,
            className: xT()("CrosshairPreset", {
              Selected: GT
            }),
            onClick: () => {
              yT(function(TT, wT) {
                return {
                  ...wT.settings,
                  growOnClick: TT.growOnClick,
                  forGuns: TT.forGuns
                }
              }(wT, TT))
            },
            children: [(0, mT.jsx)("div", {
              className: "CrosshairPresetStage",
              style: Ty(dT),
              children: (0, mT.jsx)(yy.e, {
                settings: TT.settings,
                touch: NT,
                inPreview: !0
              })
            }), (0, mT.jsx)("div", {
              className: "CrosshairPresetName",
              children: rT(`crosshairSettings:preset_${TT.id}`)
            })]
          }, TT.id)
        }))
      })
    }
    var Gy = NT(2124);

    function oy(TT, wT) {
      const [NT, yT] = (0, dT.useState)(!1), rT = () => {
        yT(!1)
      }, [xT, YT] = (0, dT.useState)(!1), GT = (0, dT.useRef)({
        growOnClick: TT.growOnClick,
        forGuns: TT.forGuns
      });
      (0, dT.useEffect)((() => {
        const wT = GT.current;
        GT.current = {
          growOnClick: TT.growOnClick,
          forGuns: TT.forGuns
        }, (TT.growOnClick && !wT.growOnClick || TT.forGuns && !wT.forGuns) && YT(!0)
      }), [TT.growOnClick, TT.forGuns]), (0, dT.useEffect)((() => {
        if (!xT) return;
        const TT = setTimeout((() => {
          YT(!1)
        }), 600);
        return () => {
          clearTimeout(TT)
        }
      }), [xT]);
      const oT = NT || xT;
      return {
        view: {
          pressed: oT,
          spread: oT && TT.forGuns && !TT.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: TT => {
            !TT.target.closest(wT) && (0, Gy.b)(TT.currentTarget, TT.pointerId) && yT(!0)
          },
          onPointerUp: rT,
          onPointerCancel: rT,
          onLostPointerCapture: rT
        }
      }
    }

    function Vy(TT) {
      let {
        settings: wT,
        touch: NT,
        backdrop: dT,
        className: yT,
        children: rT,
        label: YT
      } = TT;
      const GT = oy(wT, ".CrosshairStageControls");
      return (0, mT.jsxs)(Iw.d, {
        level: 2,
        className: xT()("CrosshairStage", yT),
        style: Ty(dT),
        ...GT.handlers,
        children: [(0, mT.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": YT,
          children: (0, mT.jsx)(yy.e, {
            settings: wT,
            touch: NT,
            inPreview: !0,
            ...GT.view
          })
        }), rT]
      })
    }
    const hy = "crosshairFullScreen";

    function my(TT) {
      let {
        settings: wT,
        touch: NT,
        backdrop: rT,
        onBackdrop: oT,
        inGame: hT,
        onChange: WT,
        onClose: BT
      } = TT;
      const {
        t: FT
      } = (0, GT.G)(), RT = (0, dT.useRef)(null);
      (0, Jd.m)("popup", RT, BT),
      function(TT) {
        const wT = (0, dT.useRef)(TT);
        wT.current = TT, (0, dT.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [hy]: !0
          }, "");
          let TT = !1;
          const NT = () => {
            TT = !0, wT.current()
          };
          return window.addEventListener("popstate", NT), () => {
            var wT;
            window.removeEventListener("popstate", NT), !TT && null !== (wT = window.history.state) && void 0 !== wT && wT[hy] && window.history.back()
          }
        }), [])
      }(BT);
      const ST = (0, dT.useRef)(BT);
      ST.current = BT, (0, dT.useEffect)((() => {
        function TT(TT) {
          "Escape" === TT.key && (TT.stopPropagation(), ST.current())
        }
        return window.addEventListener("keydown", TT, !0), () => {
          window.removeEventListener("keydown", TT, !0)
        }
      }), []);
      const AT = oy(wT, ".CrosshairFullScreenPanel"),
        [DT, MT] = (0, dT.useState)(!0),
        uT = DT && hT;
      (0, dT.useEffect)((() => {
        if (uT) return eT.b.set({
          crosshairGameView: !0
        }), () => {
          eT.b.set({
            crosshairGameView: !1
          })
        }
      }), [uT]);
      const [fT, kT] = (0, dT.useState)(!0);
      return (0, yT.createPortal)((0, mT.jsxs)("div", {
        ref: RT,
        className: "CrosshairFullScreen",
        style: uT ? void 0 : Ty(rT),
        ...AT.handlers,
        children: [(0, mT.jsx)(yy.e, {
          settings: wT,
          touch: NT,
          inEditor: !0,
          ...AT.view
        }), (0, mT.jsxs)(Iw.d, {
          level: 2,
          className: xT()("CrosshairFullScreenPanel", {
            Collapsed: !fT
          }),
          children: [(0, mT.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, mT.jsx)(xy, {
              backdrop: rT,
              onChange: TT => {
                MT(!1), oT(TT)
              },
              game: hT ? {
                selected: uT,
                onSelect: () => {
                  MT(!0)
                }
              } : void 0
            }), (0, mT.jsx)(VT.W, {
              className: "CrosshairPanelToggle",
              ariaLabel: FT(fT ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                kT(!fT)
              },
              children: (0, mT.jsx)(YT.d, {
                name: fT ? "caret-up" : "pen"
              })
            }), (0, mT.jsx)(VT.f, {
              className: "CrosshairFullScreenDone",
              onClick: BT,
              padDefaultFocus: !0,
              children: FT("crosshairSettings:done")
            })]
          }), fT && (0, mT.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, mT.jsx)(Yy, {
              settings: wT,
              touch: NT,
              backdrop: rT,
              onChange: WT
            }), (0, mT.jsx)(vd, {
              settings: wT,
              onChange: WT
            })]
          })]
        })]
      }), document.body)
    }
    var Wy = NT(5072),
      By = NT(37312);

    function Fy(TT) {
      let {
        settings: wT,
        onChange: NT
      } = TT;
      const {
        t: yT
      } = (0, GT.G)(), rT = (0, By.h)(wT), [oT, hT] = (0, Wy.i)(), [WT, BT] = (0, dT.useState)(!1), FT = (0, dT.useRef)(null), [RT, ST] = (0, Wy.i)(), [AT, DT] = (0, dT.useState)(!1);
      return (0, mT.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, mT.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, mT.jsxs)(VT.W, {
            className: xT()("CrosshairCopy", {
              ActiveSecondaryButton: oT
            }),
            onClick: () => {
              (0, Wy.h)(rT, {
                useShareSheet: !1,
                onOutcome: TT => {
                  BT("failed" === TT), "copied" === TT && hT()
                }
              })
            },
            children: [(0, mT.jsx)(YT.d, {
              name: oT ? "check" : "copy"
            }), " ", yT(oT ? "general:copied" : "crosshairSettings:copy")]
          }), (0, mT.jsx)(lT.b, {
            className: "CrosshairPaste",
            domRef: FT,
            ariaLabel: yT("crosshairSettings:paste"),
            placeholderText: yT("crosshairSettings:paste"),
            onValueChange: TT => {
              const wT = (0, By.e)(TT);
              DT(!wT && TT.trim().length >= By.d), wT && (NT(wT), FT.current.value = "", ST())
            }
          })]
        }), WT && (0, mT.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: rT,
          "aria-label": yT("crosshairSettings:copy"),
          onFocus: TT => {
            TT.currentTarget.select()
          }
        }), (0, mT.jsxs)("div", {
          "aria-live": "polite",
          children: [AT && (0, mT.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: yT("crosshairSettings:pasteInvalid")
          }), RT && !AT && (0, mT.jsx)("div", {
            className: "CrosshairShareNote",
            children: yT("crosshairSettings:applied")
          })]
        })]
      })
    }
    var Ry = NT(37321);
    let Sy = "sky";

    function Ay(TT) {
      let {
        showing: wT
      } = TT;
      const {
        t: NT
      } = (0, GT.G)(), {
        isTouchScreen: yT,
        gameState: rT,
        clientEscMenuOptions: xT
      } = (0, eT.i)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), oT = (0, Ry.n)(), [hT, WT] = (0, dT.useState)(Sy), BT = TT => {
        Sy = TT, WT(TT)
      }, [FT, RT] = (0, dT.useState)(!1);
      return (0, dT.useEffect)((() => {
        wT || RT(!1)
      }), [wT]), (0, mT.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, mT.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, mT.jsx)(Vy, {
            className: "CrosshairPreviewStage",
            settings: oT,
            touch: yT,
            backdrop: hT,
            label: NT("crosshairSettings:preview"),
            children: (0, mT.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, mT.jsx)(xy, {
                backdrop: hT,
                onChange: BT
              }), (0, mT.jsxs)(VT.W, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  RT(!0)
                },
                children: [(0, mT.jsx)(YT.d, {
                  name: "expand"
                }), " ", NT("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, mT.jsx)("div", {
          className: "SettingBox",
          children: (0, mT.jsx)(Yy, {
            settings: oT,
            touch: yT,
            backdrop: hT,
            onChange: Ry.h
          })
        }), (0, mT.jsx)(Fy, {
          settings: oT,
          onChange: Ry.h
        }), yT && (0, mT.jsx)(cd.e, {
          note: (0, Ed.i)(yT, xT.touchActionButtons) ? NT("crosshairSettings:touchNote") : void 0
        }), (0, mT.jsx)(vd, {
          settings: oT,
          onChange: Ry.h
        }), FT && (0, mT.jsx)(my, {
          settings: oT,
          touch: yT,
          backdrop: hT,
          onBackdrop: BT,
          inGame: "inGame" === rT,
          onChange: Ry.h,
          onClose: () => {
            RT(!1)
          }
        })]
      })
    }
    var Dy = NT(11589),
      My = NT(1787),
      uy = NT(7451),
      fy = NT(37330),
      ky = NT(6150),
      Xy = NT(2454),
      Uy = NT(37336),
      ly = NT(11707),
      by = NT(1097);
    const gy = (0, dT.memo)((function() {
      const {
        clientEscMenuOptions: TT
      } = (0, eT.i)(["clientEscMenuOptions"]), {
        recording: wT,
        clipping: NT,
        hasClipBuffer: yT
      } = (0, XN.m)("replayRecorder"), rT = (0, XN.i)("connectedGame", (TT => TT.replay)), YT = (0, ky.l)(), GT = !1 === (0, MT.l)("canRecordReplays"), oT = !(0, Uy.k)();
      (0, dT.useEffect)((() => {
        kT.gameBridge.send("setRecorderPrefs", {
          clipping: TT.enableClipping,
          clipSeconds: TT.clipDurationSeconds
        })
      }), [TT.enableClipping, TT.clipDurationSeconds]);
      const hT = YT || rT,
        WT = !hT && !GT && !oT,
        BT = wT || WT,
        FT = WT,
        RT = FT && NT && !wT;

      function ST() {
        BT && kT.gameBridge.send("toggleRecording", null)
      }
      return (0, mT.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, mT.jsxs)("div", {
          className: "SettingBox",
          children: [(0, mT.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: wT ? (0, mT.jsxs)(mT.Fragment, {
              children: [(0, mT.jsxs)(VT.Q, {
                className: "ReplayViewerCategoryButton",
                onClick: ST,
                disabled: !BT,
                children: [(0, mT.jsx)("span", {
                  children: "Stop Recording"
                }), (0, mT.jsx)(Xy.b, {
                  noaAction: "recordGame"
                })]
              }), (0, mT.jsx)(fy.c, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, mT.jsxs)(VT.f, {
              className: "ReplayViewerCategoryButton",
              onClick: ST,
              disabled: !BT,
              children: [(0, mT.jsx)("span", {
                children: "Start Recording"
              }), (0, mT.jsx)(Xy.b, {
                noaAction: "recordGame"
              })]
            })
          }), oT && (0, mT.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: ly.e.appCantSave.text
          }), GT && !oT && (0, mT.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), hT && !wT && !oT && (0, mT.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, mT.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, mT.jsx)(gT.c, {
            label: "Enable clipping",
            checked: TT.enableClipping,
            disabled: !FT,
            onClick: function(TT) {
              FT && eT.b.setClientEscMenuOptions({
                enableClipping: TT
              })
            },
            className: xT()({
              SettingBoxDisabled: !FT
            })
          }), (0, mT.jsx)(gT.g, {
            name: "Clip duration (seconds)",
            min: by.g,
            max: by.f,
            step: by.b,
            initValue: TT.clipDurationSeconds,
            onChange: function(TT) {
              eT.b.setClientEscMenuOptions({
                clipDurationSeconds: TT
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !FT || !TT.enableClipping
          })]
        }), (0, mT.jsxs)("div", {
          className: "SettingBox",
          children: [(0, mT.jsxs)(VT.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              RT && kT.gameBridge.send("saveClip", null)
            },
            disabled: !RT,
            children: [(0, mT.jsx)("span", {
              children: "Record clip"
            }), (0, mT.jsx)(Xy.b, {
              noaAction: "recordClip"
            })]
          }), TT.enableClipping && !yT && FT && !wT && (0, mT.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), wT && (0, mT.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, mT.jsxs)("div", {
          className: "SettingBox",
          children: [(0, mT.jsxs)(VT.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, ky.i)(!0), eT.b.set({
                openEverythingMenuName: null
              })
            },
            disabled: YT,
            children: [(0, mT.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, mT.jsx)(Xy.b, {
              noaAction: "replayViewerOpen"
            })]
          }), YT && (0, mT.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, mT.jsxs)("div", {
          className: "SettingBox",
          children: [(0, mT.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, mT.jsx)("iframe", {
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
    var ey = NT(4807);

    function Ly() {
      return Promise.all([NT.e(104), NT.e(174), NT.e(175), NT.e(170)]).then((() => NT(42383))).then((TT => ({
        default: TT.ShaderPackCategory
      })), (TT => (console.error("Failed to load the shader pack settings", TT), {
        default: Ey
      })))
    }

    function Ey() {
      const {
        t: TT
      } = (0, GT.G)();
      return (0, mT.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: TT("shaderPack:tabLoadFailed")
      })
    }
    var iy = NT(1777),
      cy = NT(869);
    const Ky = /party\s*voice/i;
    let jy = !1;

    function Py(TT) {
      return Object.keys(TT).some((TT => TT.startsWith("__reactFiber$")))
    }
    const qy = ".MenuSideBarBody, .MenuSideBarSection";

    function zy(TT) {
      var wT;
      return (null !== (wT = TT.textContent) && void 0 !== wT ? wT : "").replace(/\s+/g, " ").trim()
    }

    function sy(TT) {
      for (const wT of function(TT) {
          const wT = new Set;
          for (const NT of TT.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) wT.add(NT);
          for (const NT of [TT, ...TT.querySelectorAll(qy)])
            for (const TT of NT.children) wT.add(TT);
          return [...wT]
        }(TT))
        if (!Py(wT) || !wT.matches(qy) && Ky.test(zy(wT))) return wT;
      return null
    }

    function ay(TT) {
      return TT.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const py = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function ny(TT) {
      const wT = document.createTreeWalker(TT, NodeFilter.SHOW_TEXT, {
        acceptNode: TT => {
          var wT, NT;
          return py.has(null !== (wT = null === (NT = TT.parentElement) || void 0 === NT ? void 0 : NT.tagName.toUpperCase()) && void 0 !== wT ? wT : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let rT = wT.nextNode(); null !== rT; rT = wT.nextNode()) {
        var NT;
        const TT = (null !== (NT = rT.textContent) && void 0 !== NT ? NT : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== TT) {
          var dT, yT;
          return (null !== (dT = null === (yT = TT.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === yT ? void 0 : yT[0]) && void 0 !== dT ? dT : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function vy(TT, wT) {
      const NT = ay(wT).slice(0, 40) || "blank";
      return `${(ay(TT.toLowerCase())||"none").slice(0,Math.max(23,cy.cb-1-NT.length))}:${NT}`.slice(0, cy.cb)
    }

    function Jy(TT, wT) {
      const NT = 10 ** wT;
      return Math.round(TT * NT) / NT
    }

    function Oy(TT, wT) {
      return `${Jy(TT,1)}x${Jy(wT,1)}`
    }

    function Cy(TT, wT, NT, dT) {
      return `${Oy(TT,wT)}+${Jy(NT,1)}+${Jy(dT,1)}`
    }

    function Zy() {
      var TT, wT;
      const NT = [`inner ${Oy(window.innerWidth,window.innerHeight)}`, `screen ${Oy(window.screen.width,window.screen.height)}`],
        dT = window.visualViewport;
      dT && NT.push(`visual ${Cy(dT.width,dT.height,dT.offsetLeft,dT.offsetTop)}@${Jy(dT.scale,2)}`), NT.push(`dpr ${Jy(window.devicePixelRatio,2)}`, "fullscreen " + ((0, kN.m)() ? "yes" : "no"));
      const yT = null === (TT = window.screen.orientation) || void 0 === TT ? void 0 : TT.type;
      yT && NT.push(`orientation ${yT}`);
      const rT = null !== (wT = document.getElementById("wasm-game-canvas")) && void 0 !== wT ? wT : document.getElementById("noa-canvas");
      if (rT) {
        const TT = rT.getBoundingClientRect(),
          wT = "hidden" === getComputedStyle(rT).visibility ? " hidden" : "";
        NT.push(`canvas ${Cy(TT.width,TT.height,TT.left,TT.top)}${wT}`)
      } else NT.push("canvas none");
      return NT.join(" ")
    }
    let Iy = null;
    const ty = ["bug", "feedback"],
      Qy = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      Hy = ["idea", "balance", "like", "dislike", "other"],
      Tr = {
        bug: Qy,
        feedback: Hy
      },
      wr = ["minor", "moderate", "urgent"];
    const Nr = ["image/png", "image/jpeg", "image/webp"],
      dr = [...Nr, "video/mp4", "video/webm"];
    const yr = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      rr = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var xr = NT(37339),
      Yr = NT(1444);
    const Gr = 1024 * Number.parseInt("32KB", 10),
      or = ["recentErrors", "deviceLines"];

    function Vr(TT) {
      var wT;
      return (new TextEncoder).encode(null !== (wT = JSON.stringify(TT)) && void 0 !== wT ? wT : "").length
    }

    function hr(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var TT, wT;
          const NT = null !== (TT = null === (wT = jT.userContextManager.peekCurrentUserContext()) || void 0 === wT ? void 0 : wT.getMetricsCookies()) && void 0 !== TT ? TT : null;
          return Gr - (null === NT ? 4096 : Vr(NT) + 512)
        }(),
        NT = TT;
      for (const dT of or) {
        if (Vr(NT) <= wT) break;
        const TT = {
          ...NT.context
        };
        delete TT[dT], NT = {
          ...NT,
          context: TT
        }
      }
      return NT
    }
    var mr = NT(732),
      Wr = NT(414),
      Br = NT(1863),
      Fr = NT(2164),
      Rr = NT(5623),
      Sr = NT(2341),
      Ar = NT(1706),
      Dr = NT(1218);
    async function Mr(TT, wT) {
      let NT;
      const dT = new Promise((TT => {
        NT = setTimeout((() => {
          TT(!1)
        }), wT)
      }));
      try {
        return await Promise.race([TT.then((() => !0)), dT])
      } finally {
        clearTimeout(NT)
      }
    }
    var ur = NT(1205),
      fr = NT(1711),
      kr = NT(2305);
    async function Xr(TT) {
      const wT = yr,
        dT = (0, Dr.f)(),
        yT = {
          build: "" === dT ? String(mr.c) : `${mr.c}+${dT}`,
          client: Sr.r.client,
          site: KT.siteUsed,
          userAgent: navigator.userAgent.slice(0, wT.userAgentLength),
          language: gw.f.get().getCurrentLanguageCode()
        },
        rT = (0, ur.peekVisitSessionId)();
      null !== rT && (yT.visitSessionId = rT);
      const xT = (0, Br.e)().route.slice(0, wT.routeLength);
      "" !== xT && (yT.route = xT), yT.viewport = function() {
        var TT;
        return null !== (TT = Iy) && void 0 !== TT ? TT : Zy()
      }().slice(0, wT.stringLength);
      const YT = (0, Rr.f)();
      null !== YT && (yT.replayRecordingId = YT);
      const GT = Fr.appBridge.appHello;
      if (GT) {
        yT.app = {
          platform: GT.platform
        };
        const TT = [GT.appVersion, "" === GT.build ? "" : `(${GT.build})`].filter(Boolean).join(" ");
        "" !== TT && (yT.app.version = TT.slice(0, wT.stringLength))
      }
      const oT = (0, fr.n)();
      null !== oT.renderBackend && (yT.renderBackend = oT.renderBackend.slice(0, wT.stringLength));
      const VT = (0, Ar.e)();
      if (null !== VT.gameNameWithVariation) {
        yT.game = VT.gameNameWithVariation, null !== VT.lobbyName && (yT.lobby = (0, Wr.z)(VT.lobbyName) ? String(VT.lobbyName) : "private");
        const TT = function(TT) {
          if (null !== TT) try {
            return new URL(TT).host || void 0
          } catch {
            return
          }
        }(VT.websocketUrl);
        void 0 !== TT && (yT.serverId = TT.slice(0, wT.stringLength)), null !== oT.fps && (yT.fps = Math.round(10 * oT.fps) / 10), null !== oT.pingMs && (yT.pingMs = Math.round(oT.pingMs))
      } else void 0 !== TT && "" !== TT && (yT.game = TT.slice(0, wT.stringLength));
      const hT = function() {
        const TT = yr.recentErrorFieldLength;
        return (0, kr.m)().slice(-yr.recentErrors).map((wT => {
          let {
            atMs: NT,
            kind: dT,
            code: yT,
            message: rT,
            fingerprint: xT
          } = wT;
          const YT = {
            atMs: Math.round(NT),
            kind: dT.slice(0, TT),
            code: yT.slice(0, TT),
            message: rT
          };
          return null !== xT && (YT.fingerprint = xT), YT
        }))
      }();
      hT.length > 0 && (yT.recentErrors = hT);
      const mT = await async function() {
        let TT;
        return await Mr((async () => {
          const wT = await NT.e(39).then((() => NT(9131)));
          await Mr(wT.clientHintsRead, 300), TT = wT.debugDeviceLines().slice(0, yr.deviceLines).map((TT => TT.slice(0, yr.deviceLineLength)))
        })().catch((TT => {
          console.warn("The player report's device lines didn't load", TT)
        })), 1500), TT
      }();
      return void 0 !== mT && (yT.deviceLines = mT), yT
    }
    var Ur = NT(1661);
    let lr = null,
      br = !1,
      gr = null,
      er = 0;
    const Lr = new Set;

    function Er() {
      return !0 === lr && !br
    }

    function ir() {
      for (const wT of [...Lr]) try {
        wT()
      } catch (TT) {
        console.warn("A player report listener threw", TT)
      }
    }

    function cr() {
      return null !== gr || null !== lr || performance.now() < er || (gr = (0, Ur.p)(ow.D).catch((TT => (console.warn("The player reports flag couldn't be read", TT), null))).then((TT => {
        if (gr = null, null === TT) return void(er = performance.now() + 6e4);
        const wT = Er();
        lr = TT, Er() !== wT && ir()
      }))), Er()
    }

    function Kr(TT) {
      const {
        maxAttachments: wT,
        contentTypes: NT
      } = function(TT) {
        return TT ? {
          maxAttachments: 2,
          contentTypes: Nr
        } : {
          maxAttachments: 5,
          contentTypes: dr
        }
      }(TT);
      return {
        maxFiles: wT,
        contentTypes: NT,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function jr() {
      return Kr(function() {
        var TT;
        const wT = null === (TT = jT.userContextManager.peekCurrentUserContext()) || void 0 === TT ? void 0 : TT.signedInAccountId();
        return void 0 === wT || null === wT
      }())
    }

    function Pr(TT, wT) {
      let {
        kind: NT,
        category: dT,
        severity: yT,
        text: rT,
        files: xT
      } = TT;
      if (!(NT in Tr)) return "invalid";
      if (!Tr[NT].includes(dT)) return "badCategory";
      if (! function(TT, wT) {
          return void 0 === wT || null === wT ? "bug" !== TT : wr.includes(wT)
        }(NT, yT)) return "badSeverity";
      if (rT.length < wT.minTextLength) return "textTooShort";
      if (rT.length > wT.maxTextLength) return "textTooLong";
      if (xT.length > wT.maxFiles) return "tooManyAttachments";
      for (const YT of xT) {
        if (!wT.contentTypes.includes(YT.type)) return "attachmentTypeNotAllowed";
        if (YT.size < 1) return "invalid";
        if (YT.size > wT.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function qr(TT, wT) {
      const NT = new Set,
        dT = new Set;
      return await Promise.all(TT.map((async TT => {
        const yT = wT[TT.index];
        void 0 === yT || dT.has(TT.index) || (dT.add(TT.index), await async function(TT, wT) {
          try {
            const NT = await fetch(TT.uploadUrl, {
                method: "PUT",
                headers: TT.headers,
                body: wT,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, Yr.t)(xr.r + (0, xr.t)(wT.size))
              }),
              dT = NT.ok || 412 === NT.status;
            return dT || console.warn(`A player report attachment's upload was answered ${NT.status}`), dT
          } catch (NT) {
            return console.warn("A player report attachment didn't upload", NT instanceof Error ? NT.name : ""), !1
          }
        }(TT, yT) && NT.add(TT.index))
      }))), wT.flatMap(((TT, wT) => NT.has(wT) ? [] : [wT]))
    }

    function zr(TT) {
      if (!(TT instanceof Tw.e)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === TT.httpCode) {
        const wT = TT.responseBody,
          NT = function(TT) {
            return "string" === typeof TT && rr.includes(TT)
          }(null === wT || void 0 === wT ? void 0 : wT.reason) ? wT.reason : "invalid";
        return "disabled" === NT ? (function() {
          const TT = Er();
          br = !0, TT && ir()
        }(), {
          ok: !1,
          reason: NT
        }) : "rateLimited" === NT ? {
          ok: !1,
          reason: NT
        } : {
          ok: !1,
          reason: "refused",
          refusal: NT
        }
      }
      return 429 === TT.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === TT.httpCode || 400 === TT.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function sr(TT) {
      return (0, jT.postJsonWithMetricsCookiesAndJsonResponse)(`${yN.clientSideServerUrls.indexUrl}/index/player-report/submit`, TT, {
        retries: 0
      })
    }
    async function ar(TT) {
      try {
        if (!1 === lr || br) return {
          ok: !1,
          reason: "disabled"
        };
        const NT = {
            ...TT,
            text: TT.text.trim(),
            files: [...TT.files]
          },
          dT = Pr(NT, jr());
        if (null !== dT) return {
          ok: !1,
          reason: "refused",
          refusal: dT
        };
        const yT = NT.files.map((TT => ({
            contentType: TT.type,
            byteLength: TT.size
          }))),
          rT = await Xr(NT.game).catch((TT => (console.warn("A player report's context couldn't be read", TT), {}))),
          xT = {
            kind: NT.kind,
            category: NT.category,
            text: NT.text,
            attachments: yT,
            context: rT
          };
        let YT;
        void 0 !== NT.severity && (xT.severity = NT.severity);
        try {
          YT = await async function(TT) {
            const wT = hr(TT);
            try {
              return await sr(wT)
            } catch (NT) {
              const dT = hr(TT, 0);
              if (!(NT instanceof Tw.e) || 413 !== NT.httpCode || JSON.stringify(dT) === JSON.stringify(wT)) throw NT;
              return await sr(dT)
            }
          }(xT)
        } catch (wT) {
          return zr(wT)
        }
        const GT = !0 === YT.attachmentsRefused,
          oT = GT ? [] : await qr(Array.isArray(YT.uploads) ? YT.uploads : [], NT.files);
        return {
          ok: !0,
          reportId: String(YT.reportId),
          attachmentsFailed: oT.length,
          attachmentsRefused: GT
        }
      } catch (NT) {
        return console.warn("A player report couldn't be sent", NT instanceof Error ? NT.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var pr = NT(4767);
    const nr = {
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
    let vr = nr,
      Jr = null,
      Or = 0;

    function Cr() {
      var TT;
      const wT = jT.userContextManager.peekCurrentUserContextOwner();
      return null === wT ? null : null !== (TT = wT.signedInAccountId()) && void 0 !== TT ? TT : "guest"
    }

    function Zr(TT, wT) {
      return TT.kind === wT.kind && TT.categories.bug === wT.categories.bug && TT.categories.feedback === wT.categories.feedback && TT.severities.bug === wT.severities.bug && TT.severities.feedback === wT.severities.feedback && TT.text === wT.text && TT.game === wT.game
    }

    function Ir() {
      const TT = Cr();
      return null !== TT && null !== Jr && TT !== Jr && Qr(), {
        opened: vr,
        owner: null !== TT && void 0 !== TT ? TT : Jr,
        confirmedSends: Or
      }
    }

    function tr(TT, wT) {
      vr = function(TT) {
        let {
          categories: wT,
          text: NT,
          game: dT
        } = TT;
        return null === wT.bug && null === wT.feedback && "" === NT && "" === dT
      }(TT) ? nr : TT, Jr = null !== wT && void 0 !== wT ? wT : Cr()
    }

    function Qr() {
      vr = nr, Jr = null
    }
    const Hr = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      Tx = {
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
      wx = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      Nx = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      dx = {
        bug: {
          minor: "feedback:severityMinor",
          moderate: "feedback:severityModerate",
          urgent: "feedback:severityUrgent"
        },
        feedback: {
          minor: "feedback:importanceLow",
          moderate: "feedback:importanceMedium",
          urgent: "feedback:importanceHigh"
        }
      },
      yx = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      rx = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      xx = 1048576;

    function Yx(TT) {
      return TT.contentTypes.some((TT => TT.startsWith("video/")))
    }

    function Gx(TT) {
      return {
        min: String(TT.minTextLength),
        max: String(TT.maxFiles),
        size: String(Math.floor(TT.maxFileBytes / xx))
      }
    }
    const ox = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function Vx(TT, wT) {
      return "attachmentTypeNotAllowed" !== TT || Yx(wT) ? ox[TT] : "feedback:fileTypeImages"
    }
    var hx = NT(5658);
    const mx = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function Wx(TT) {
      var wT;
      const NT = null === (wT = /\.([a-z0-9]+)$/i.exec(TT.name)) || void 0 === wT ? void 0 : wT[1].toLowerCase(),
        dT = "" === TT.type && void 0 !== NT ? mx[NT] : void 0;
      return void 0 === dT ? TT : new File([TT], TT.name, {
        type: dT,
        lastModified: TT.lastModified
      })
    }

    function Bx(TT, wT) {
      return TT.contentTypes.some((TT => TT === wT))
    }

    function Fx(TT) {
      let {
        files: wT,
        onChange: NT,
        limits: yT,
        disabled: rT
      } = TT;
      const {
        t: xT
      } = (0, GT.G)(), oT = (0, dT.useRef)(null), [hT, WT] = (0, dT.useState)(null), BT = Gx(yT);
      return (0, mT.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, mT.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, mT.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [Yx(yT) && xT("feedback:attachHintClips", BT), !Yx(yT) && xT("feedback:attachHintImages", BT)]
          }), (0, mT.jsx)("input", {
            ref: oT,
            type: "file",
            accept: yT.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: TT => {
              var dT;
              const rT = Array.from(null !== (dT = TT.target.files) && void 0 !== dT ? dT : []);
              TT.target.value = "";
              const xT = function(TT, wT, NT) {
                const dT = [...TT];
                let yT = null;
                for (const rT of wT.map(Wx)) {
                  let TT = null;
                  Bx(NT, rT.type) ? 0 === rT.size ? TT = "invalid" : rT.size > NT.maxFileBytes ? TT = "attachmentTooLarge" : dT.length >= NT.maxFiles && (TT = "tooManyAttachments") : TT = "attachmentTypeNotAllowed", null === TT ? dT.push(rT) : yT ??= TT
                }
                return {
                  files: dT,
                  refusal: yT
                }
              }(wT, rT, yT);
              WT(xT.refusal), NT(xT.files)
            }
          }), (0, mT.jsx)(VT.f, {
            className: "PlayerFeedbackAttachButton",
            disabled: rT || wT.length >= yT.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, hx.f)(oT.current)
            },
            children: xT("feedback:attach")
          })]
        }), wT.length > 0 && (0, mT.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: wT.map(((TT, dT) => {
            return (0, mT.jsxs)(Iw.d, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, mT.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: TT.name
              }), (0, mT.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (yT = TT.size, yT >= xx ? `${(yT/xx).toFixed(1)} MB` : `${Math.max(1,Math.round(yT/1024))} KB`)
              }), (0, mT.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": xT("feedback:removeFile", {
                  name: TT.name
                }),
                onClick: () => {
                  WT(null), NT(wT.filter(((TT, wT) => wT !== dT)))
                },
                children: (0, mT.jsx)(YT.d, {
                  name: "xmark"
                })
              })]
            }, `${dT}:${TT.name}`);
            var yT
          }))
        }), null !== hT && (0, mT.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: xT(Vx(hT, yT), BT)
        })]
      })
    }

    function Rx(TT, wT, NT) {
      return TT.attachmentsRefused && wT > 0 ? "feedback:sentWithoutAttachments" : TT.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : rx[NT]
    }

    function Sx(TT) {
      let {
        shown: wT,
        onSent: NT
      } = TT;
      const {
        t: yT
      } = (0, GT.G)(), {
        gameState: rT
      } = (0, eT.i)(["gameState"]), xT = jr(), [YT] = (0, dT.useState)(Ir), {
        opened: oT
      } = YT, [hT, WT] = (0, dT.useState)(oT.kind), [BT, FT] = (0, dT.useState)(oT.categories), [RT, ST] = (0, dT.useState)(oT.severities), [AT, DT] = (0, dT.useState)(oT.text), [MT, uT] = (0, dT.useState)(oT.game), [kT, XT] = (0, dT.useState)([]), [UT, bT] = (0, dT.useState)(!1), [gT, LT] = (0, dT.useState)(null), [ET, iT] = (0, dT.useState)(0), cT = (0, dT.useRef)(!0), KT = (0, dT.useRef)(wT);
      KT.current = wT;
      const jT = (0, dT.useRef)(!1),
        PT = (0, dT.useRef)(oT);
      PT.current = {
        kind: hT,
        categories: BT,
        severities: RT,
        text: AT,
        game: MT
      }, (0, dT.useEffect)((() => () => {
        cT.current = !1, jT.current || function(TT, wT) {
          wT.confirmedSends !== Or && Zr(TT, wT.opened) || tr(TT, wT.owner)
        }(PT.current, YT)
      }), [YT]);
      const qT = "bug" === hT,
        zT = BT[hT],
        sT = RT[hT],
        aT = AT.trim(),
        pT = aT.length >= xT.minTextLength,
        nT = null !== zT && pT && !UT,
        vT = "inGame" !== rT,
        JT = !(0, fT.isMobileApp)(),
        OT = Gx(xT),
        CT = async () => {
          if (null === zT || !nT) return;
          bT(!0), LT(null);
          const TT = MT.trim(),
            wT = {
              kind: hT,
              category: zT,
              ...null === sT ? {} : {
                severity: sT
              },
              text: aT,
              files: kT,
              ...vT && "" !== TT ? {
                game: TT
              } : {}
            },
            dT = PT.current;
          let yT;
          jT.current = !0, tr(dT, YT.owner);
          try {
            yT = await ar(wT)
          } catch (GT) {
            console.warn("The feedback form's report threw", GT), yT = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === yT.ok) return Or++, Zr(vr, dT) && Qr(), pN.f.showMessage({
            translationKey: Rx(yT, kT.length, hT)
          }), void NT();
          if (!cT.current || !KT.current) {
            const TT = "disabled" === yT.reason ? "feedback:disabled" : function(TT) {
              const wT = Cr();
              return Zr(vr, TT) && (null === wT || null === Jr || wT === Jr)
            }(dT) ? "feedback:failedKept" : "feedback:failed";
            pN.f.showMessage({
              translationKey: TT
            })
          }
          if (!cT.current) return;
          const rT = function(TT, wT) {
            switch (TT.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return Vx(TT.refusal, wT);
              default:
                return "feedback:failed"
            }
          }(yT, xT);
          jT.current = !1, bT(!1), LT(rT)
        }, ZT = qT ? Qy.map((TT => ({
          value: TT,
          label: yT(Tx[TT])
        }))) : Hy.map((TT => ({
          value: TT,
          label: yT(wx[TT])
        })));
      return (0, mT.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, mT.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: UT,
          children: (0, mT.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, mT.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, mT.jsx)(pr.e, {
                className: "PlayerFeedbackKind",
                ariaLabel: yT("feedback:title"),
                options: ty.map((TT => ({
                  value: TT,
                  label: yT(Hr[TT])
                }))),
                value: hT,
                onChange: WT
              })
            }), (0, mT.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, mT.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: yT("feedback:type")
              }), (0, mT.jsx)(fN.c, {
                options: ZT,
                value: null !== zT && void 0 !== zT ? zT : "",
                placeholder: yT("feedback:chooseType"),
                disabled: UT,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: TT => {
                  if (qT && "social" === TT.value) return iT(ET + 1), void
                  function(TT) {
                    "inGame" === TT ? (eT.b.set({
                      openEverythingMenuName: xN.i.LOBBY_LEADERBOARD
                    }), pN.f.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : fT.featureFlags.useSocialFeatures ? (eT.b.set({
                      openEverythingMenuName: xN.i.SOCIAL
                    }), pN.f.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : pN.f.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(rT);
                  FT(qT ? {
                    ...BT,
                    bug: TT.value
                  } : {
                    ...BT,
                    feedback: TT.value
                  })
                }
              }, `${hT}-${ET}`)]
            }), (0, mT.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, mT.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: yT(Nx[hT])
              }), (0, mT.jsx)(pr.e, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: yT(Nx[hT]),
                options: wr.map((TT => ({
                  value: TT,
                  label: yT(dx[hT][TT])
                }))),
                value: sT,
                onChange: TT => {
                  ST({
                    ...RT,
                    [hT]: TT
                  })
                }
              })]
            }), vT && (0, mT.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, mT.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: yT("general:game")
              }), (0, mT.jsx)(lT.b, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: oT.game,
                placeholderText: yT("feedback:gamePlaceholder"),
                ariaLabel: yT("feedback:gamePlaceholder"),
                onValueChange: uT
              })]
            }), (0, mT.jsx)(lT.b, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: xT.maxTextLength,
              defaultValue: oT.text,
              placeholderText: yT(yx[hT]),
              ariaLabel: yT(yx[hT]),
              onValueChange: DT
            }), (0, mT.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, mT.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!pT && yT("feedback:tooShort", OT), pT && null === zT && yT("feedback:chooseTypeToSend")]
              }), (0, mT.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${AT.length} / ${xT.maxTextLength}`
              })]
            }), JT && (0, mT.jsx)(Fx, {
              files: kT,
              onChange: XT,
              limits: xT,
              disabled: UT
            }), qT && (0, mT.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: yT("feedback:playerReportNote")
            })]
          })
        }), null !== gT && (0, mT.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: yT(gT, OT)
        }), (0, mT.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, mT.jsx)(VT.f, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              CT()
            },
            disabled: !nT,
            loading: UT,
            children: yT("feedback:send")
          })
        })]
      })
    }

    function Ax(TT) {
      let {
        showing: wT
      } = TT;
      const [NT, yT] = (0, dT.useState)(0);
      return (0, dT.useEffect)((() => {
        wT && function() {
          try {
            Iy = Zy()
          } catch (TT) {
            Iy = null, console.warn("The player report's viewport wasn't read", TT)
          }
        }()
      }), [wT]), (0, mT.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, mT.jsx)(Sx, {
          shown: wT,
          onSent: () => {
            yT((TT => TT + 1))
          }
        }, NT)
      })
    }

    function Dx() {
      const [TT, wT] = (0, dT.useState)(cr);
      return (0, dT.useEffect)((() => {
        const TT = () => {
          wT(cr())
        };
        return TT(), NT = TT, Lr.add(NT), () => {
          Lr.delete(NT)
        };
        var NT
      }), []), TT
    }
    const Mx = (0, dT.lazy)((() => NT.e(329).then((() => NT(42373))).then((TT => ({
        default: TT.BloxdInformation
      }))))),
      ux = (0, dT.lazy)(Ly);

    function fx(TT) {
      return TT ? "general" : "account"
    }
    const kx = new Map,
      Xx = (0, dT.memo)((function(TT) {
        let {
          show: wT,
          setBeforeResumeCallback: NT
        } = TT;
        (0, uT.e)();
        const {
          gameState: yT,
          openSettingsCategory: rT
        } = (0, eT.i)(["gameState", "openSettingsCategory"]), {
          userContext: xT
        } = (0, AT.b)(), {
          t: oT
        } = (0, GT.G)(), hT = (0, ST.c)(), WT = Dx(), BT = (0, MT.l)("minChunkAddDist"), FT = "inGame" === yT, [lT, bT] = (0, dT.useState)(fx(FT)), [gT, LT] = (0, dT.useState)(null), [ET, cT] = (0, dT.useState)([]), jT = (0, dT.useRef)(function() {
          const TT = new Date,
            wT = 6 * (TT.getMonth() + TT.getDate()) % xN.r.length;
          return [...xN.r, ...xN.r].slice(wT, wT + 6)
        }()), PT = (0, dT.useRef)(null), qT = (0, dT.useRef)(null), zT = (0, cN.j)(My.h, (0, My.d)()), sT = Object.keys(ey.e).filter((TT => {
          switch (TT) {
            case "replayViewer":
              return FT;
            case "developerTools":
              return (0, DT.f)(xT);
            case "texturePack":
              return fT.featureFlags.settings.canChangeTexturePack;
            case "zm":
              return fT.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return fT.featureFlags.useSocialFeatures || null !== xT.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== KT.siteUsed;
            case "controller":
              return fT.featureFlags.useControllerSupport && (zT || "controller" === lT);
            case "feedback":
              return WT;
            default:
              return !0
          }
        }));
        (0, cN.i)("toggleFullCoordinateOverlay", (() => {
          const TT = Sd("showCoordinates") && Sd("showChunkCoordinates") && Sd("showFPS");
          ud("showCoordinates", !TT), ud("showChunkCoordinates", !TT), ud("showFPS", !TT), hT()
        })), (0, cN.i)("updatedChunkLoadDist", (() => {
          hT()
        })), (0, dT.useEffect)((() => {
          if (LT(null), null === eT.b.get("openSettingsCategory")) {
            const TT = (0, iy.j)() ? kx.get(FT) : void 0;
            bT(TT && sT.includes(TT) ? TT : fx(FT))
          }
        }), [wT]), (0, dT.useEffect)((() => {
          if (wT && qT.current) return function(TT) {
            if (jy) return () => {};
            let wT = null,
              NT = null;
            const dT = () => {
                var TT;
                null !== NT && (clearTimeout(NT), NT = null), null === (TT = wT) || void 0 === TT || TT.disconnect(), wT = null
              },
              yT = () => {
                const wT = sy(TT);
                null !== wT && (jy = !0, dT(), (0, Qw.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: vy(window.location.hostname, ny(wT))
                }))
              };
            return NT = setTimeout((() => {
              NT = null, yT(), jy || (wT = new MutationObserver(yT), wT.observe(TT, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), dT
          }(qT.current)
        }), [wT]), (0, dT.useEffect)((() => {
          null !== rT && (bT(rT), kx.set(FT, rT), eT.b.set({
            openSettingsCategory: null
          }))
        }), [rT, FT]), (0, dT.useLayoutEffect)((() => {
          PT.current && (PT.current.scrollTop = 0)
        }), [lT, wT]), (0, dT.useEffect)((() => {
          "updateLog" === lT && (0, UT.b)().then(cT)
        }), [lT]), (0, dT.useEffect)((() => {
          if ((0, rd.s)(BT)) return;
          const [TT, wT] = (0, Wd.f)(), [NT, dT] = (0, HN.d)(BT), yT = (0, md.g)(BT[0], TT, NT), rT = (0, md.g)(BT[1], wT, dT);
          kT.gameBridge.send("setChunkAddDistance", {
            horizontal: yT,
            vertical: rT
          })
        }), [BT]);
        const aT = (0, dT.useCallback)((async () => {
          gT && (await gT(), LT(null))
        }), [gT]);

        function pT() {
          eT.b.set({
            openEverythingMenuName: null
          })
        }
        return (0, dT.useEffect)((() => {
          NT((() => aT))
        }), [aT, NT]), (0, mT.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: wT ? {} : {
            display: "none"
          },
          children: [(0, mT.jsx)(RT, {
            columnRef: qT,
            shown: wT,
            items: sT.map((TT => {
              const wT = ey.e[TT].icon;
              return {
                id: TT,
                faIcon: "string" === typeof wT ? wT : void 0,
                iconElement: "string" === typeof wT ? void 0 : (0, mT.jsx)(wT, {}),
                title: oT(ey.e[TT].displayName),
                redDot: !1
              }
            })),
            selectedItemId: lT,
            onClick: TT => {
              !async function(TT) {
                await aT(), bT(TT), kx.set(FT, TT)
              }(TT)
            }
          }), (0, mT.jsxs)("div", {
            ref: PT,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === lT && (0, mT.jsx)(DN, {
              showing: wT,
              inGame: FT
            }), "general" === lT && (0, mT.jsx)(LN, {
              inGame: FT
            }), "audio" === lT && (0, mT.jsx)(EN, {}), "notifications" === lT && (0, mT.jsx)(QN, {}), "graphics" === lT && (0, mT.jsx)(ed, {
              minChunkAddDist: null !== BT && void 0 !== BT ? BT : [2, 2],
              getValue: Sd,
              onChange: ud,
              setApplySettingsCallback: LT
            }), "controls" === lT && (0, mT.jsx)(Ld.g, {}), "crosshair" === lT && (0, mT.jsx)(Ay, {
              showing: wT
            }), "controller" === lT && fT.featureFlags.useControllerSupport && (0, mT.jsx)(Dy.b, {}), fT.featureFlags.settings.canChangeTexturePack && "texturePack" === lT && (0, mT.jsx)(uy.e, {}), fT.featureFlags.settings.canUseShaderPacks && "zm" === lT && (0, mT.jsx)(dT.Suspense, {
              fallback: null,
              children: (0, mT.jsx)(ux, {
                setApplySettingsCallback: LT
              })
            }), "updateLog" === lT && (0, mT.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, mT.jsx)("div", {
                className: "UpdateLogsContainer",
                children: ET.map(((TT, wT) => (0, mT.jsx)(XT.d, {
                  updateLog: TT,
                  index: wT,
                  close: pT
                }, wT)))
              })
            }), "information" === lT && (0, mT.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, mT.jsx)(dT.Suspense, {
                fallback: null,
                children: (0, mT.jsx)(Mx, {})
              })
            }), "alternativeDomains" === lT && (0, mT.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, mT.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: oT("settingsMenu:unblockedDomainsDescription")
              }), (0, mT.jsx)("div", {
                className: "AlternativeDomainsList",
                children: jT.current.map((TT => (0, mT.jsxs)(VT.f, {
                  onClick: () => {
                    window.open(`https://${TT}`)
                  },
                  children: [(0, mT.jsx)(YT.d, {
                    name: "arrow-up-right-from-square"
                  }), " ", TT]
                }, TT)))
              })]
            }), "replayViewer" === lT && (0, mT.jsx)(gy, {}), "developerTools" === lT && (0, mT.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, mT.jsx)(iT, {
                setApplySettingsCallback: LT
              })
            }), "feedback" === lT && (0, mT.jsx)(Ax, {
              showing: wT
            }), null !== gT && (0, mT.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, mT.jsx)(VT.f, {
                className: "SettingsMenuRightFooterButton",
                onClick: aT,
                children: oT("general:apply")
              })
            })]
          })]
        })
      }));
    var Ux = NT(4626),
      lx = NT(3122),
      bx = NT(4994);
    const gx = (0, dT.lazy)((() => (0, Ux.d)((TT => TT.loadCharacterCustomisationUI()), (TT => TT.CharacterCustomisationUI)))),
      ex = "openCustomisationTab";

    function Lx(TT) {
      var wT, NT, yT;
      let {
        show: rT
      } = TT;
      const {
        userContext: xT
      } = (0, AT.b)(), YT = (0, Fw.usePurchasesAllowed)(), GT = (0, dT.useRef)(null);
      var oT, VT;
      xT !== jT.NULL_USER_CONTEXT && (null === (wT = GT.current) || void 0 === wT ? void 0 : wT.whamm) !== xT.whamm && (GT.current = {
        whamm: xT.whamm,
        mountKey: (null !== (oT = null === (VT = GT.current) || void 0 === VT ? void 0 : VT.mountKey) && void 0 !== oT ? oT : -1) + 1
      });
      const [hT, WT] = (0, dT.useState)("characters"), [BT, FT] = (0, dT.useState)({
        tab: "characters",
        seq: 0
      }), ST = TT => {
        FT((wT => ({
          tab: TT,
          seq: wT.seq + 1
        })))
      };
      (0, cN.i)(ex, ST);
      const DT = null !== (0, bx.g)(),
        MT = xT.getOwnedCosmeticPacks(),
        uT = xN.Mb.filter((TT => "pet" === TT || "aura" === TT || "hands" === TT || "walk" === TT ? DT || (0, lx.p)(TT).some((wT => wT !== `${TT}_none` && (0, lx.H)(TT, wT, MT))) : "cape" !== TT && "nameColour" !== TT || ((0, ZT.b)(xT.getPlayerRanks()) || YT || "cape" === TT && (0, lx.p)(TT).some((wT => !(0, lx.u)(TT, wT) && (0, lx.H)(TT, wT, MT)))))).join(),
        fT = (0, dT.useMemo)((() => uT.split(",")), [uT]);
      if (!rT) return null;
      const kT = fT.map((TT => ({
        id: TT,
        faIcon: xN.B[TT],
        title: xN.D[TT],
        redDot: !1
      })));
      return (0, mT.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, mT.jsx)(RT, {
          items: kT,
          selectedItemId: hT,
          onClick: TT => {
            ST(TT)
          }
        }), (0, mT.jsx)("div", {
          className: "MenuBody",
          children: (0, mT.jsx)(dT.Suspense, {
            fallback: (0, mT.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, mT.jsx)(bT.b, {})
            }),
            children: (0, mT.jsx)(gx, {
              sections: fT,
              jump: BT,
              onSectionShown: WT
            }, null !== (NT = null === (yT = GT.current) || void 0 === yT ? void 0 : yT.mountKey) && void 0 !== NT ? NT : 0)
          })
        })]
      })
    }
    var Ex = NT(1505),
      ix = NT(1852),
      cx = NT(37346),
      Kx = NT(6490),
      jx = NT(5943),
      Px = NT(6024),
      qx = NT(11462),
      zx = NT(37348),
      sx = NT(37359),
      ax = NT(2628),
      px = NT(7349);

    function nx(TT) {
      let {
        item: wT,
        size: NT
      } = TT;
      const {
        image: dT,
        schematicId: yT,
        imageColour: rT
      } = wT;
      if (yT) return (0, mT.jsx)("div", {
        className: "ShopSchematic",
        style: NT && {
          width: `${NT.width}rem`,
          height: `${NT.height}rem`
        },
        children: (0, mT.jsx)(px.e, {
          game: {
            schematicId: yT
          }
        })
      });
      var xT, GT, oT;
      if ((0, ax.d)(dT)) return NT ? (0, mT.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${NT.width}rem`,
          height: "0",
          minHeight: `${NT.height}rem`
        },
        children: (0, mT.jsx)(ax.b, {
          itemName: dT,
          amount: null !== (xT = wT.amount) && void 0 !== xT ? xT : 0,
          amountFontSize: NT.height / 4 + "rem",
          enchantmentTier: null === (GT = wT.enchant) || void 0 === GT ? void 0 : GT.tier
        })
      }) : (0, mT.jsx)(ax.b, {
        itemName: dT,
        amount: 0,
        enchantmentTier: null === (oT = wT.enchant) || void 0 === oT ? void 0 : oT.tier
      });
      const VT = dT.slice(-4);
      return ".jpg" === VT || ".png" === VT ? (0, mT.jsx)(vx, {
        image: dT,
        width: null === NT || void 0 === NT ? void 0 : NT.width
      }) : (0, mT.jsx)(YT.d, {
        name: dT,
        className: "SelectedItemImage",
        style: {
          color: rT
        }
      })
    }

    function vx(TT) {
      let {
        image: wT,
        width: NT
      } = TT;
      const {
        gameNameWithVariation: dT
      } = (0, XN.m)("connectedGame"), yT = wT.endsWith(".jpg");
      return (0, mT.jsx)("img", {
        className: xT()({
          ShopPixelImage: !yT
        }),
        style: void 0 === NT ? void 0 : {
          width: `${yT?1.6*NT:NT}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,CT._b)(dT)}/${wT}`,
        alt: wT,
        draggable: !1
      })
    }
    var Jx = NT(2445),
      Ox = NT(37362),
      Cx = NT(1487),
      Zx = NT(2117),
      Ix = NT(11570),
      tx = NT(4090),
      Qx = NT(4097),
      Hx = NT(37365);
    const TY = [{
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

    function wY(TT) {
      for (const {
          threshold: wT,
          suffix: NT
        }
        of TY)
        if (TT >= wT) {
          const dT = TT / wT;
          return dT >= 100 ? `${Math.floor(dT)}${NT}` : dT >= 10 ? `${dT.toFixed(1).replace(/\.0$/,"")}${NT}` : `${dT.toFixed(2).replace(/\.?0+$/,"")}${NT}`
        } return String(TT)
    }
    const NY = {
        normal: "0.8em",
        big: "1em"
      },
      dY = (0, dT.memo)((function(TT) {
        let {
          item: wT,
          amount: NT = 0,
          size: dT = "normal",
          tier: yT = null
        } = TT;
        return (0, mT.jsx)("div", {
          className: xT()("SmpSlot", `SmpSlot-${dT}`),
          children: wT && (0, mT.jsx)(ax.b, {
            itemName: wT,
            amount: NT > 1 ? NT : 0,
            amountFontSize: NY[dT],
            enchantmentTier: yT
          })
        })
      }));

    function yY(TT) {
      let {
        enchant: wT
      } = TT;
      const NT = wT ? (0, zx.j)(wT.enchantments) : [];
      return 0 === NT.length ? null : (0, mT.jsx)("small", {
        className: "SmpEnchantments",
        children: NT.map((TT => {
          let [NT, dT] = TT;
          return (0, mT.jsxs)("span", {
            children: [(0, mT.jsx)(Jx.d, {
              text: [{
                icon: (0, zx.f)(NT, null === wT || void 0 === wT ? void 0 : wT.enchantmentData)
              }]
            }), (0, zx.i)(NT, dT)]
          }, NT)
        }))
      })
    }

    function rY(TT) {
      let {
        amount: wT,
        exact: NT = !1,
        className: dT
      } = TT;
      return (0, mT.jsxs)("span", {
        className: xT()("SmpGold", dT),
        children: [(0, mT.jsx)("span", {
          className: "SmpCoin",
          children: (0, mT.jsx)(ax.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), NT ? wT.toLocaleString("en-US") : wY(wT)]
      })
    }

    function xY(TT) {
      let {
        count: wT = 5,
        grid: NT = !1
      } = TT;
      return (0, mT.jsx)("div", {
        className: NT ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: wT
        }, ((TT, wT) => (0, mT.jsxs)("div", {
          className: xT()(NT ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, mT.jsx)("div", {
            className: xT()("SmpSlot", NT ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, mT.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, mT.jsx)("b", {}), (0, mT.jsx)("small", {})]
          }), (0, mT.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, wT)))
      })
    }

    function YY(TT) {
      let {
        title: wT,
        children: NT
      } = TT;
      return (0, mT.jsxs)(Iw.d, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, mT.jsx)("b", {
          children: wT
        }), NT && (0, mT.jsx)("small", {
          children: NT
        })]
      })
    }

    function GY(TT) {
      let {
        entry: wT
      } = TT;
      return (0, mT.jsx)(YY, {
        title: (0, mT.jsx)(Jx.d, {
          text: wT.item.customTitle
        }),
        children: (0, mT.jsx)(Jx.d, {
          text: wT.item.description
        })
      })
    }

    function oY(TT) {
      return (0, mT.jsx)(pr.e, {
        ...TT,
        className: xT()("SmpChoice", TT.className),
        reselectable: !0
      })
    }

    function VY() {
      return (0, mT.jsx)("span", {
        className: "SmpLoader",
        children: (0, mT.jsx)(bT.b, {})
      })
    }

    function hY(TT) {
      let {
        value: wT,
        onChange: NT,
        min: yT = 1,
        max: rT,
        step: xT = 1,
        label: YT
      } = TT;
      const GT = (0, dT.useRef)(null),
        oT = (0, dT.useRef)(wT);
      oT.current = wT;
      const [VT, hT] = (0, dT.useState)(null), WT = TT => Math.max(yT, Math.min(rT, Math.floor(TT))), BT = TT => {
        const wT = oT.current,
          dT = "function" === typeof xT ? xT(wT, TT) : xT,
          yT = WT(wT + dT * TT);
        oT.current = yT, NT(yT)
      };
      (0, dT.useEffect)((() => {
        if (null === VT) return;
        let TT;
        const wT = () => {
            hT(null)
          },
          NT = setTimeout((() => {
            TT = setInterval((() => {
              BT(VT);
              const TT = oT.current;
              (VT > 0 ? TT >= rT : TT <= yT) && wT()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", wT), window.addEventListener("pointercancel", wT), window.addEventListener("blur", wT), () => {
          clearTimeout(NT), clearInterval(TT), window.removeEventListener("pointerup", wT), window.removeEventListener("pointercancel", wT), window.removeEventListener("blur", wT)
        }
      }), [VT]), (0, dT.useEffect)((() => {
        const TT = GT.current;
        TT && document.activeElement !== TT && TT.value !== String(wT) && (TT.value = String(wT))
      }), [wT]), (0, dT.useEffect)((() => {
        const TT = GT.current;
        if (!TT) return;
        const wT = () => {
          TT.value = String(oT.current)
        };
        return TT.addEventListener("blur", wT), () => {
          TT.removeEventListener("blur", wT)
        }
      }), []);
      const FT = TT => (0, mT.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${TT>0?"More":"Less"} ${YT}`,
        disabled: TT > 0 ? wT >= rT : wT <= yT,
        onPointerDown: wT => {
          0 === wT.button && (BT(TT), hT(TT))
        },
        onKeyDown: wT => {
          "Enter" !== wT.key && " " !== wT.key || BT(TT)
        },
        onContextMenu: TT => {
          TT.preventDefault()
        },
        children: TT > 0 ? "+" : "\u2212"
      });
      return (0, mT.jsxs)("div", {
        className: "SmpStepper",
        children: [FT(-1), (0, mT.jsx)(lT.b, {
          className: "SmpStepperInput",
          domRef: GT,
          defaultValue: String(wT),
          ariaLabel: YT,
          type: "text",
          blurOnEnter: !0,
          onValueChange: TT => {
            const wT = TT.replace(/[^\d]/g, "");
            GT.current && wT !== TT && (GT.current.value = wT), "" !== wT && NT(WT(Number(wT)))
          }
        }), FT(1)]
      })
    }

    function mY(TT) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, TT))) - 1))
    }
    var WY = NT(37370),
      BY = NT(757);
    const FY = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    BY.x, CT.Ic.length;
    new Map;
    var RY = NT(5825);

    function SY(TT, wT) {
      var NT;
      return wT && (null === (NT = TT[wT]) || void 0 === NT ? void 0 : NT.smp) || null
    }

    function AY(TT, wT) {
      const NT = [];
      for (const yT of (0, Hx.m)(TT)) {
        var dT;
        const rT = TT[yT];
        (null === (dT = rT.smp) || void 0 === dT ? void 0 : dT.kind) === wT && NT.push({
          key: yT,
          item: rT,
          meta: rT.smp
        })
      }
      return NT
    }

    function DY(TT, wT) {
      var NT;
      return null !== (NT = AY(TT, wT)[0]) && void 0 !== NT ? NT : null
    }
    const MY = "50% 0% 50% 0%",
      uY = [{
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

    function fY(TT) {
      const wT = TT - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: NT,
          suffix: dT
        }
        of uY)
        if (wT >= NT) return `${Math.floor(wT/NT)}${dT}`;
      return "<1s"
    }

    function kY(TT) {
      const wT = TT.map(qx.h),
        NT = [];
      return wT.forEach(((TT, dT) => {
        const yT = function(TT) {
            const wT = TT.match(/\d+/);
            return wT ? Number(wT[0]) : 0
          }(TT),
          rT = dT === wT.length - 1;
        (rT || 1 === yT || 10 === yT || 100 === yT) && NT.push({
          label: TT,
          quantity: yT,
          isAll: rT
        })
      })), NT
    }
    let XY = null;

    function UY(TT, wT) {
      const NT = wT.trim().toLowerCase();
      if (!NT) return [];
      const dT = TT => {
          if (TT === NT) return 0;
          if (TT.startsWith(NT)) return 1;
          const wT = TT.indexOf(NT);
          return -1 === wT ? -1 : 2 + wT
        },
        yT = [];
      for (const YT of TT) {
        const TT = [dT(YT.lowerLabel), dT(YT.lowerName)].filter((TT => -1 !== TT));
        TT.length && yT.push({
          item: YT,
          rank: Math.min(...TT)
        })
      }
      if (yT.length > 0) return yT.sort(((TT, wT) => TT.rank - wT.rank)).map((TT => TT.item));
      const rT = [...NT],
        xT = TT => {
          let wT = 0;
          for (const NT of rT) {
            if (wT = TT.indexOf(NT, wT), -1 === wT) return !1;
            wT++
          }
          return !0
        };
      return TT.filter((TT => xT(TT.lowerLabel) || xT(TT.lowerName)))
    }

    function lY(TT, wT) {
      var NT;
      return null !== (NT = null === TT || void 0 === TT ? void 0 : TT[wT]) && void 0 !== NT ? NT : wT
    }

    function bY(TT, wT) {
      const NT = TT.userInput;
      return void 0 !== wT && "dropdown" === (null === NT || void 0 === NT ? void 0 : NT.type) && NT.dropdownOptions.map(qx.h).includes(wT) ? wT : function(TT) {
        const wT = TT.userInput;
        if ("dropdown" !== (null === wT || void 0 === wT ? void 0 : wT.type) || 0 === wT.dropdownOptions.length) return null;
        const NT = wT.dropdownOptions.map(qx.h);
        return wT.initialValue && NT.includes(wT.initialValue) ? wT.initialValue : NT[NT.length - 1]
      }(TT)
    }

    function gY(TT) {
      return void 0 === TT ? "" : JSON.stringify(TT)
    }
    const eY = (0, dT.createContext)(null);

    function LY() {
      return (0, dT.useContext)(eY)
    }
    var EY = NT(5162);
    const iY = (0, dT.memo)((function(TT) {
        let {
          name: wT,
          label: NT,
          onPick: dT
        } = TT;
        return (0, mT.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: NT,
          onClick: () => {
            dT(wT)
          },
          children: [(0, mT.jsx)(dY, {
            item: wT,
            size: "big"
          }), (0, mT.jsx)("span", {
            children: NT
          })]
        })
      })),
      cY = (0, dT.memo)((function(TT) {
        let {
          items: wT,
          query: NT,
          onPick: yT
        } = TT;
        const {
          t: rT
        } = (0, GT.G)(), [xT, YT] = (0, dT.useState)(new Set), oT = (0, dT.useMemo)((() => function(TT) {
          const wT = new Map;
          for (const NT of TT) {
            let TT = wT.get(NT.category);
            TT || (TT = [], wT.set(NT.category, TT)), TT.push(NT)
          }
          return [...FY, "other"].filter((TT => wT.has(TT))).map((TT => ({
            category: TT,
            items: wT.get(TT)
          })))
        }(wT)), [wT]), VT = (0, dT.useMemo)((() => UY(wT, NT).slice(0, 60)), [wT, NT]);
        return NT.trim() ? 0 === VT.length ? (0, mT.jsx)(YY, {
          title: rT("smpShop:noItemsFound", {
            query: NT.trim()
          }),
          children: rT("smpShop:tryShorterName")
        }) : (0, mT.jsx)(EY.d, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: MY,
          observerUpdateDeps: [NT],
          children: VT.map((TT => (0, mT.jsx)(iY, {
            name: TT.name,
            label: TT.label,
            onPick: yT
          }, TT.name)))
        }) : (0, mT.jsx)(mT.Fragment, {
          children: oT.map((TT => {
            let {
              category: wT,
              items: NT
            } = TT;
            const dT = xT.has(wT) || NT.length <= 48,
              GT = dT ? NT : NT.slice(0, 48);
            return (0, mT.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, mT.jsxs)("h4", {
                children: [rT("other" === wT ? "smpShop:otherItems" : `creativeInventory:${wT}`), !dT && (0, mT.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    YT(new Set([...xT, wT]))
                  },
                  children: rT("smpShop:showAll", {
                    count: NT.length
                  })
                })]
              }), (0, mT.jsx)(EY.d, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: MY,
                observerUpdateDeps: [dT],
                children: GT.map((TT => (0, mT.jsx)(iY, {
                  name: TT.name,
                  label: TT.label,
                  onPick: yT
                }, TT.name)))
              })]
            }, wT)
          }))
        })
      }));

    function KY(TT, wT) {
      const {
        searched: NT,
        shown: yT,
        searchFor: rT,
        loading: xT
      } = function(TT, wT) {
        var NT;
        const yT = LY(),
          [rT, xT] = (0, dT.useState)(void 0),
          YT = (0, dT.useRef)(void 0),
          GT = (0, dT.useRef)(0),
          oT = (0, dT.useRef)(void 0),
          VT = null !== (NT = null === TT || void 0 === TT ? void 0 : TT.meta.item) && void 0 !== NT ? NT : null,
          hT = !!TT && yT.isPending(TT.key);
        (0, dT.useEffect)((() => {
          if (!TT || hT || !wT || void 0 === rT || rT === VT) return;
          const NT = rT === YT.current && yT.gaveUpAt(TT.key) > GT.current && oT.current !== rT;
          (rT !== YT.current || NT) && yT.act(TT.key, null !== rT && void 0 !== rT ? rT : "*", NT) && (NT && (oT.current = rT), YT.current = rT, GT.current = Date.now())
        }), [TT, hT, wT, rT, VT, yT]);
        const mT = (0, dT.useCallback)((TT => {
            YT.current = void 0, oT.current = void 0, xT(TT)
          }), []),
          WT = void 0 !== rT && rT !== VT && (hT || YT.current !== rT);
        return {
          searched: VT,
          shown: WT ? rT : VT,
          searchFor: mT,
          loading: WT || hT || null !== VT && !wT
        }
      }(TT, wT), YT = (0, dT.useMemo)((() => function() {
        var TT;
        let wT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          dT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const yT = `${(0,RY.g)()}\x1f${wT.join("\x1e")}\x1f${NT.join("\x1e")}\x1f${JSON.stringify(dT)}`;
        if ((null === (TT = XY) || void 0 === TT ? void 0 : TT.key) === yT) return XY.items;
        const rT = new Set(NT),
          xT = new Set,
          YT = [],
          GT = (TT, wT) => {
            var NT;
            if (!TT || xT.has(TT) || rT.has(TT)) return;
            xT.add(TT);
            const yT = null !== (NT = dT[TT]) && void 0 !== NT ? NT : TT;
            YT.push({
              name: TT,
              label: yT,
              lowerLabel: yT.toLowerCase(),
              lowerName: TT.toLowerCase(),
              category: wT
            })
          };
        for (const VT of (0, WY.creativeItemIds)()) {
          var oT;
          (0, WY.itemIsDisabled)(VT, !0, !0, !1) || (0, WY.showOnlyInCreativeSearch)(VT) || GT((0, RY.f)(VT), null !== (oT = (0, WY.creativeCategoryOf)(VT)) && void 0 !== oT ? oT : "other")
        }
        for (const VT of wT) GT(VT, "other");
        return XY = {
          key: yT,
          items: YT
        }, YT
      }(null === TT || void 0 === TT ? void 0 : TT.meta.extra, null === TT || void 0 === TT ? void 0 : TT.meta.excluded, null === TT || void 0 === TT ? void 0 : TT.meta.names)), [null === TT || void 0 === TT ? void 0 : TT.meta.extra, null === TT || void 0 === TT ? void 0 : TT.meta.excluded, null === TT || void 0 === TT ? void 0 : TT.meta.names]), [GT, oT] = (0, dT.useState)(""), [VT, hT] = (0, dT.useState)(0), [mT, WT] = (0, dT.useState)("recent"), BT = (0, dT.useCallback)((TT => {
        oT(""), hT((TT => TT + 1)), rT(TT)
      }), [rT]), FT = "browse" === mT || "" !== GT.trim();
      return {
        searched: NT,
        shown: yT,
        searchFor: rT,
        loading: xT,
        catalogue: YT,
        names: null === TT || void 0 === TT ? void 0 : TT.meta.names,
        query: GT,
        setQuery: oT,
        searchBoxKey: VT,
        pickItem: BT,
        setView: WT,
        browsing: FT
      }
    }

    function jY(TT) {
      let {
        browser: wT,
        children: NT
      } = TT;
      const {
        t: dT
      } = (0, GT.G)(), yT = LY();
      return (0, mT.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, mT.jsx)("div", {
          className: "SmpSearch",
          children: (0, mT.jsx)(lT.b, {
            className: "SmpSearchInput",
            placeholderText: dT("smpShop:searchPlaceholder"),
            defaultValue: wT.query,
            onValueChange: TT => {
              wT.setQuery(TT), wT.searched && TT.trim() && wT.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const TT = UY(wT.catalogue, wT.query)[0];
              TT ? wT.pickItem(TT.name) : wT.query.trim() && yT.notify(dT("smpShop:noItemsFound", {
                query: wT.query.trim()
              }))
            }
          }, wT.searchBoxKey)
        }), NT]
      })
    }

    function PY(TT) {
      let {
        browser: wT,
        recentLabel: NT,
        children: dT
      } = TT;
      const {
        t: yT
      } = (0, GT.G)();
      return (0, mT.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, mT.jsx)(oY, {
          options: [{
            value: "recent",
            label: NT
          }, {
            value: "browse",
            label: yT("smpShop:browseItems")
          }],
          value: wT.browsing ? "browse" : "recent",
          onChange: wT.setView,
          ariaLabel: yT("smpShop:show")
        }), !wT.browsing && dT]
      })
    }

    function qY(TT) {
      let {
        item: wT,
        names: NT,
        summary: dT,
        onBack: yT,
        children: rT
      } = TT;
      const {
        t: xT
      } = (0, GT.G)();
      return (0, mT.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, mT.jsx)(VT.e, {
          className: "SmpBackButton",
          onClick: yT,
          children: xT("general:back")
        }), (0, mT.jsx)(dY, {
          item: wT,
          size: "big"
        }), (0, mT.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, mT.jsx)("b", {
            children: lY(NT, wT)
          }), dT && (0, mT.jsx)("small", {
            children: dT
          })]
        }), rT]
      })
    }

    function zY(TT) {
      let {
        browser: wT,
        className: NT,
        action: dT,
        above: yT,
        list: rT,
        summary: YT,
        recentLabel: GT,
        listControls: oT,
        onBack: VT
      } = TT;
      return (0, mT.jsxs)("div", {
        className: xT()("SmpScreen", NT),
        children: [(0, mT.jsx)(jY, {
          browser: wT,
          children: dT
        }), wT.shown && (0, mT.jsx)(qY, {
          item: wT.shown,
          names: wT.names,
          summary: !wT.loading && YT,
          onBack: () => {
            null === VT || void 0 === VT || VT(), wT.searchFor(null)
          },
          children: oT
        }), yT, wT.shown ? rT : (0, mT.jsxs)(mT.Fragment, {
          children: [(0, mT.jsx)(PY, {
            browser: wT,
            recentLabel: GT,
            children: oT
          }), wT.browsing ? (0, mT.jsx)(cY, {
            items: wT.catalogue,
            query: wT.query,
            onPick: wT.pickItem
          }) : rT]
        })]
      })
    }

    function sY(TT, wT) {
      const NT = TT.map((TT => {
        let {
          meta: wT
        } = TT;
        return wT.pricePerItem
      }));
      return "min" === wT ? Math.min(...NT) : Math.max(...NT)
    }
    var aY = NT(8997);
    const pY = (0, dT.memo)((function(TT) {
      var wT, NT, dT;
      const {
        t: yT
      } = (0, GT.G)(), rT = null === TT.seller, xT = TT.quantity * TT.pricePerItem;
      return (0, mT.jsxs)("div", {
        className: TT.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, mT.jsx)(dY, {
          item: TT.item,
          amount: TT.quantity,
          size: TT.grid ? "big" : "normal",
          tier: null !== (wT = null === (NT = TT.enchant) || void 0 === NT ? void 0 : NT.tier) && void 0 !== wT ? wT : null
        }), (0, mT.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, mT.jsx)("b", {
            children: (0, mT.jsx)(Jx.d, {
              text: null !== (dT = TT.title) && void 0 !== dT ? dT : `${TT.quantity}x ${TT.item}`
            })
          }), (0, mT.jsx)(yY, {
            enchant: TT.enchant
          }), (0, mT.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, mT.jsx)("span", {
              children: rT ? yT("smpShop:you") : (0, mT.jsx)(Jx.d, {
                text: [{
                  entityName: TT.seller
                }]
              })
            }), (0, mT.jsx)("span", {
              children: yT("smpShop:timeLeft", {
                time: fY(TT.expiresAt)
              })
            })]
          })]
        }), (0, mT.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, mT.jsx)(rY, {
            amount: TT.pricePerItem
          }), (0, mT.jsx)("small", {
            children: yT("smpShop:each")
          })]
        }), (0, mT.jsx)(VT.f, {
          className: "SmpBuyButton",
          disabled: rT || !TT.canAfford && !TT.busy,
          loading: TT.busy,
          onClick: () => {
            TT.onBuy(TT.itemKey)
          },
          children: rT ? yT("smpShop:yours") : (0, mT.jsx)(rY, {
            amount: xT
          })
        })]
      })
    }));

    function nY(TT) {
      let {
        view: wT,
        onChange: NT
      } = TT;
      const {
        t: dT
      } = (0, GT.G)();
      return (0, mT.jsx)(pr.e, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: dT("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, mT.jsx)(YT.d, {
            name: "list"
          }),
          ariaLabel: dT("smpShop:listView")
        }, {
          value: "grid",
          label: (0, mT.jsx)(YT.d, {
            name: "grid-2"
          }),
          ariaLabel: dT("smpShop:gridView")
        }],
        value: wT,
        onChange: NT
      })
    }

    function vY(TT) {
      let {
        entries: wT,
        view: NT
      } = TT;
      const {
        t: dT
      } = (0, GT.G)(), yT = LY(), rT = "grid" === NT;
      return (0, mT.jsxs)(mT.Fragment, {
        children: [!rT && (0, mT.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, mT.jsx)("span", {}), (0, mT.jsx)("span", {
            children: dT("smpShop:columnItem")
          }), (0, mT.jsx)("span", {
            children: dT("smpShop:columnPriceEach")
          }), (0, mT.jsx)("span", {
            children: dT("smpShop:columnTotal")
          })]
        }), (0, mT.jsx)(EY.d, {
          lazyLoadedClassName: rT ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: MY,
          observerUpdateDeps: [wT.length],
          children: wT.map((TT => {
            let {
              key: wT,
              item: NT,
              meta: dT
            } = TT;
            const xT = dT.quantity * dT.pricePerItem;
            return (0, mT.jsx)(pY, {
              itemKey: wT,
              item: dT.item,
              title: NT.customTitle,
              quantity: dT.quantity,
              pricePerItem: dT.pricePerItem,
              seller: dT.seller,
              expiresAt: dT.expiresAt,
              enchant: NT.enchant,
              busy: yT.isPending(wT) || null !== dT.seller && !1 === NT.canBuy,
              canAfford: yT.canAfford(NT, xT),
              grid: rT,
              onBuy: yT.act
            }, wT)
          }))
        }, NT)]
      })
    }
    const JY = [1, 10, 100],
      OY = [1, 10, 100, 999];

    function CY(TT) {
      var wT, NT, yT, rT, oT, hT, WT, BT, FT, RT;
      const {
        t: ST
      } = (0, GT.G)(), AT = LY(), {
        creator: DT,
        mode: MT
      } = TT, [uT, fT] = (0, dT.useState)(null !== (wT = null === DT || void 0 === DT ? void 0 : DT.meta.item) && void 0 !== wT ? wT : null), [kT, XT] = (0, dT.useState)(1), [UT, bT] = (0, dT.useState)(0), [gT, eT] = (0, dT.useState)(""), [LT, ET] = (0, dT.useState)(0), iT = (0, dT.useRef)(uT), cT = (0, dT.useRef)(!1), [KT, jT] = (0, dT.useState)(!1), PT = null !== (NT = null === DT || void 0 === DT ? void 0 : DT.meta.item) && void 0 !== NT ? NT : null, qT = null !== (yT = null === DT || void 0 === DT ? void 0 : DT.meta.owned) && void 0 !== yT ? yT : 0;
      (0, dT.useEffect)((() => {
        TT.searching || null === PT || PT === iT.current || (iT.current = PT, cT.current = !1, fT(PT), bT(0), XT("list" === MT ? Math.max(1, qT) : 1))
      }), [PT, TT.searching]);
      const zT = !!DT && !!uT && DT.meta.item === uT,
        sT = zT ? DT.meta.owned : null !== (rT = null === (oT = TT.inventory) || void 0 === oT || null === (hT = oT.find((TT => TT.item === uT))) || void 0 === hT ? void 0 : hT.quantity) && void 0 !== rT ? rT : 0,
        aT = "list" === MT ? Math.max(1, sT) : 45954,
        pT = null !== (WT = TT.prices[0]) && void 0 !== WT ? WT : null,
        nT = TT.prices.length ? Math.round(TT.prices.reduce(((TT, wT) => TT + wT), 0) / TT.prices.length) : null,
        vT = null === (BT = TT.inventory) || void 0 === BT || null === (FT = BT.find((TT => TT.item === uT))) || void 0 === FT ? void 0 : FT.sellPrice;
      (0, dT.useEffect)((() => {
        var TT;
        zT && (XT((TT => "list" === MT ? Math.min(Math.max(1, TT), Math.max(1, sT)) : TT)), cT.current || bT(null !== (TT = null !== pT && void 0 !== pT ? pT : nT) && void 0 !== TT ? TT : Math.max(1, null !== vT && void 0 !== vT ? vT : 1)))
      }), [zT, sT, uT, pT, nT]);
      const JT = TT => {
          cT.current = !0, bT(TT)
        },
        OT = wT => {
          var NT, dT, yT;
          iT.current = wT, cT.current = !1, jT(!1), eT(""), ET((TT => TT + 1)), fT(wT), bT(0), XT("list" === MT && null !== (NT = null === (dT = TT.inventory) || void 0 === dT || null === (yT = dT.find((TT => TT.item === wT))) || void 0 === yT ? void 0 : yT.quantity) && void 0 !== NT ? NT : 1), (null === DT || void 0 === DT ? void 0 : DT.meta.item) !== wT && TT.onPickItem(wT)
        },
        CT = kT * UT,
        ZT = "list" === MT && null !== DT && void 0 !== DT && DT.meta.fee ? function(TT, wT) {
          const NT = Math.max(0, wT - TT.taxFreeAllowance);
          return Math.ceil(Math.round(NT * TT.rate * 1e6) / 1e6)
        }(DT.meta.fee, CT) : 0,
        IT = !!DT && AT.isPending(DT.key),
        tT = zT && !TT.searching && kT >= 1 && UT >= 1 && ("order" === MT || sT >= kT) && !IT,
        QT = !!uT && !zT && !TT.searching && kT >= 1 && UT >= 1,
        HT = () => {
          tT ? AT.act(DT.key, `${kT}|${UT}`) : QT && (TT.onPickItem(uT), jT(!0))
        };
      (0, dT.useEffect)((() => {
        KT && zT && !TT.searching && (jT(!1), HT())
      }), [KT, zT, TT.searching]);
      const Tw = !!uT && !zT && (TT.searching || KT),
        ww = uT ? lY(TT.names, uT) : "",
        Nw = (0, dT.useMemo)((() => UY(TT.catalogue, gT).slice(0, 8)), [TT.catalogue, gT]),
        dw = ("list" === MT ? JY.filter((TT => TT < sT)) : OY).map((TT => ({
          value: TT,
          label: String(TT)
        })));
      "list" === MT && sT > 0 && dw.push({
        value: sT,
        label: ST("smpShop:all", {
          count: sT
        })
      });
      const yw = [];
      return null !== pT && (pT > 1 && yw.push({
        value: pT - 1,
        label: ST("smpShop:undercut", {
          price: wY(pT - 1)
        })
      }), yw.push({
        value: pT,
        label: ST("smpShop:lowest", {
          price: wY(pT)
        })
      })), null !== nT && nT !== pT && yw.push({
        value: nT,
        label: ST("smpShop:average", {
          price: wY(nT)
        })
      }), (0, mT.jsxs)(Iw.d, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, mT.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, mT.jsx)("b", {
            children: ST("list" === MT ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, mT.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": ST("smpShop:close"),
            onClick: TT.onClose,
            children: (0, mT.jsx)(YT.d, {
              name: "xmark"
            })
          })]
        }), "list" === MT && (0, mT.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (RT = TT.inventory) && void 0 !== RT && RT.length ? TT.inventory.map((TT => {
            let {
              item: wT,
              quantity: NT
            } = TT;
            return (0, mT.jsx)("button", {
              type: "button",
              title: wT,
              className: xT()("SmpPickerSlot", {
                SmpPickerSlotOn: wT === uT
              }),
              onClick: () => {
                OT(wT)
              },
              children: (0, mT.jsx)(dY, {
                item: wT,
                amount: NT
              })
            }, wT)
          })) : (0, mT.jsx)("span", {
            className: "SmpMuted",
            children: ST("smpShop:nothingToList")
          })
        }), ("list" === MT || !uT) && (0, mT.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, mT.jsx)(lT.b, {
            className: "SmpSearchInput",
            placeholderText: ST("list" === MT ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: gT,
            onValueChange: eT,
            blurOnEnter: !0,
            onEnter: () => {
              Nw[0] && OT(Nw[0].name)
            }
          }, LT), Nw.length > 0 && (0, mT.jsx)("div", {
            className: "SmpPicker",
            children: Nw.map((TT => {
              let {
                name: wT
              } = TT;
              return (0, mT.jsx)("button", {
                type: "button",
                title: wT,
                className: xT()("SmpPickerSlot", {
                  SmpPickerSlotOn: wT === uT
                }),
                onClick: () => {
                  OT(wT)
                },
                children: (0, mT.jsx)(dY, {
                  item: wT
                })
              }, wT)
            }))
          })]
        }), uT && (0, mT.jsxs)(mT.Fragment, {
          children: [(0, mT.jsxs)("div", {
            className: "SmpPickedName",
            children: [ww, Tw && (0, mT.jsx)(VY, {})]
          }), (0, mT.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, mT.jsxs)("div", {
              className: "SmpField",
              children: [(0, mT.jsxs)("span", {
                children: [ST("smpShop:quantity"), "list" === MT && zT && (0, mT.jsx)("small", {
                  children: ST("smpShop:youHave", {
                    count: sT
                  })
                })]
              }), (0, mT.jsx)(hY, {
                value: kT,
                onChange: XT,
                max: aT,
                label: ST("smpShop:quantity")
              }), (0, mT.jsx)(oY, {
                options: dw,
                value: kT,
                onChange: XT,
                ariaLabel: ST("smpShop:quantity")
              })]
            }), (0, mT.jsxs)("div", {
              className: "SmpField",
              children: [(0, mT.jsx)("span", {
                children: ST("smpShop:pricePerItem")
              }), (0, mT.jsx)(hY, {
                value: Math.max(1, UT),
                onChange: JT,
                max: 9999999,
                step: mY,
                label: ST("smpShop:pricePerItem")
              }), (0, mT.jsx)(oY, {
                options: yw,
                value: UT,
                onChange: JT,
                ariaLabel: ST("smpShop:pricePerItem")
              })]
            })]
          }), "list" === MT && (0, mT.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, mT.jsxs)("span", {
              children: [ST("smpShop:youGet"), " ", (0, mT.jsx)(rY, {
                amount: Math.max(0, CT - ZT),
                exact: !0
              })]
            }), (0, mT.jsx)("small", {
              children: ZT > 0 ? ST("smpShop:listingFee", {
                fee: ZT.toLocaleString("en-US")
              }) : ST("smpShop:listingRules")
            })]
          }), (0, mT.jsx)(VT.r, {
            className: "SmpSubmit",
            disabled: !tT && !QT && !IT,
            loading: IT || Tw || zT && TT.searching,
            onClick: HT,
            children: "list" === MT ? ST("smpShop:listButton", {
              count: kT,
              item: ww
            }) : (0, mT.jsxs)(mT.Fragment, {
              children: [ST("smpShop:orderButton", {
                count: kT,
                item: ww
              }), " ", UT >= 1 && (0, mT.jsx)(rY, {
                amount: CT
              })]
            })
          })]
        })]
      })
    }

    function ZY() {
      var TT;
      const {
        t: wT
      } = (0, GT.G)(), NT = LY(), yT = null === (TT = NT.shopInfo[NT.categoryKey]) || void 0 === TT ? void 0 : TT.items, rT = DY(yT, "search"), xT = DY(yT, "creator"), YT = AY(yT, "enchantedCreator"), oT = AY(yT, "listing"), hT = DY(yT, "empty"), WT = KY(rT, oT.length > 0 || null !== hT), {
        searched: BT,
        shown: FT,
        loading: RT
      } = WT, [ST, AT] = (0, dT.useState)(!1), [DT, MT] = function() {
        const [TT, wT] = (0, aY.c)("smpMarketView", "list");
        return ["grid" === TT ? "grid" : "list", wT]
      }(), uT = "grid" === DT, fT = (0, dT.useMemo)((() => oT.filter((TT => {
        let {
          meta: wT
        } = TT;
        return null !== wT.seller && wT.item === BT
      })).map((TT => {
        let {
          meta: wT
        } = TT;
        return wT.pricePerItem
      })).sort(((TT, wT) => TT - wT))), [oT, BT]), kT = (0, dT.useMemo)((() => {
        const TT = new Set(WT.catalogue.map((TT => {
          let {
            name: wT
          } = TT;
          return wT
        })));
        return function(TT) {
          for (const wT in TT)
            if ("sell" === TT[wT].smp) return AY(TT[wT].items, "sell").filter((TT => {
              let {
                item: wT
              } = TT;
              return !wT.enchant
            })).map((TT => {
              let {
                meta: wT
              } = TT;
              return {
                item: wT.item,
                quantity: wT.quantity,
                sellPrice: wT.pricePerItem
              }
            }));
          return []
        }(NT.shopInfo).filter((wT => {
          let {
            item: NT
          } = wT;
          return TT.has(NT)
        }))
      }), [NT.shopInfo, WT.catalogue]);
      return (0, mT.jsx)(zY, {
        browser: WT,
        className: "SmpMarketTab",
        recentLabel: wT("smpShop:recentlyListed"),
        action: (0, mT.jsx)(VT.r, {
          className: "SmpSellButton",
          onClick: () => {
            AT((TT => !TT))
          },
          children: wT("smpShop:sell")
        }),
        above: ST && (0, mT.jsxs)(mT.Fragment, {
          children: [(0, mT.jsx)(CY, {
            mode: "list",
            creator: xT,
            inventory: kT,
            catalogue: WT.catalogue,
            names: WT.names,
            searching: RT,
            prices: fT,
            onPickItem: WT.searchFor,
            onClose: () => {
              AT(!1)
            }
          }), YT.length > 0 && (0, mT.jsx)(IY, {
            entries: YT
          })]
        }),
        listControls: (0, mT.jsx)(nY, {
          view: DT,
          onChange: MT
        }),
        summary: FT && (oT.length > 0 ? wT(1 === oT.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: oT.length,
          price: wY(sY(oT, "min"))
        }) : wT("smpShop:noOneSelling", {
          item: lY(WT.names, FT)
        })),
        list: RT ? (0, mT.jsx)(xY, {
          grid: uT
        }) : oT.length > 0 ? (0, mT.jsx)(vY, {
          entries: oT,
          view: DT
        }) : hT ? (0, mT.jsx)(GY, {
          entry: hT
        }) : (0, mT.jsx)(xY, {
          count: 3,
          grid: uT
        })
      })
    }

    function IY(TT) {
      let {
        entries: wT
      } = TT;
      const {
        t: NT
      } = (0, GT.G)(), yT = LY(), [rT, xT] = (0, dT.useState)({});
      return (0, mT.jsx)("div", {
        className: "SmpList",
        children: wT.map((TT => {
          var wT, dT, YT;
          let {
            key: GT,
            item: oT,
            meta: hT
          } = TT;
          const WT = null !== (wT = rT[GT]) && void 0 !== wT ? wT : 1;
          return (0, mT.jsxs)("div", {
            className: "SmpRow",
            children: [(0, mT.jsx)(dY, {
              item: hT.item,
              amount: hT.quantity,
              tier: null !== (dT = null === (YT = oT.enchant) || void 0 === YT ? void 0 : YT.tier) && void 0 !== dT ? dT : null
            }), (0, mT.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, mT.jsx)("b", {
                children: (0, mT.jsx)(Jx.d, {
                  text: oT.customTitle
                })
              }), (0, mT.jsx)(yY, {
                enchant: oT.enchant
              })]
            }), (0, mT.jsx)(hY, {
              value: WT,
              onChange: TT => {
                xT({
                  ...rT,
                  [GT]: TT
                })
              },
              max: 9999999,
              step: mY,
              label: NT("smpShop:pricePerItem")
            }), (0, mT.jsxs)(VT.r, {
              loading: yT.isPending(GT),
              onClick: () => {
                yT.act(GT, String(WT))
              },
              children: [NT("smpShop:list"), " ", (0, mT.jsx)(rY, {
                amount: WT
              })]
            })]
          }, GT)
        }))
      })
    }
    const tY = (0, dT.memo)((function(TT) {
      let {
        itemKey: wT,
        item: NT,
        quantity: dT,
        pricePerItem: yT,
        tier: rT,
        selected: YT,
        onSelect: GT
      } = TT;
      return (0, mT.jsxs)("button", {
        type: "button",
        className: xT()("SmpInventorySlot", {
          SmpInventorySlotOn: YT
        }),
        title: NT,
        onClick: () => {
          GT(wT)
        },
        children: [(0, mT.jsx)(dY, {
          item: NT,
          amount: dT,
          tier: rT
        }), (0, mT.jsx)(rY, {
          amount: yT
        })]
      })
    }));

    function QY() {
      var TT;
      const {
        t: wT
      } = (0, GT.G)(), NT = LY(), yT = null === (TT = NT.shopInfo[NT.categoryKey]) || void 0 === TT ? void 0 : TT.items, rT = AY(yT, "sell"), YT = DY(yT, "empty"), [oT, VT] = (0, dT.useState)(null), [hT, WT] = (0, dT.useState)({}), BT = rT.find((TT => {
        let {
          key: wT
        } = TT;
        return wT === oT
      }));
      return 0 === rT.length ? (0, mT.jsx)("div", {
        className: "SmpScreen",
        children: (0, mT.jsx)(YY, {
          title: YT ? (0, mT.jsx)(Jx.d, {
            text: YT.item.customTitle
          }) : wT("smpShop:nothingToSell"),
          children: YT && (0, mT.jsx)(Jx.d, {
            text: YT.item.description
          })
        })
      }) : (0, mT.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, mT.jsx)("div", {
          className: "SmpInventoryGrid",
          children: rT.map((TT => {
            var wT, NT;
            let {
              key: dT,
              item: yT,
              meta: rT
            } = TT;
            return (0, mT.jsx)(tY, {
              itemKey: dT,
              item: rT.item,
              quantity: rT.quantity,
              pricePerItem: rT.pricePerItem,
              tier: null !== (wT = null === (NT = yT.enchant) || void 0 === NT ? void 0 : NT.tier) && void 0 !== wT ? wT : null,
              selected: dT === oT,
              onSelect: VT
            }, dT)
          }))
        }), (0, mT.jsx)(Iw.d, {
          level: 3,
          surface: "panel",
          className: xT()("SmpSellBar", {
            SmpSellBarIdle: !BT
          }),
          children: BT ? (0, mT.jsx)(HY, {
            entry: BT,
            choice: bY(BT.item, hT[BT.key]),
            onChoose: TT => {
              WT({
                ...hT,
                [BT.key]: TT
              })
            }
          }) : (0, mT.jsx)("span", {
            className: "SmpMuted",
            children: wT("smpShop:tapToSell")
          })
        })]
      })
    }

    function HY(TT) {
      var wT, NT, dT, yT;
      let {
        entry: rT,
        choice: xT,
        onChoose: YT
      } = TT;
      const {
        t: oT
      } = (0, GT.G)(), hT = LY(), {
        key: WT,
        item: BT,
        meta: FT
      } = rT, RT = kY("dropdown" === (null === (wT = BT.userInput) || void 0 === wT ? void 0 : wT.type) ? BT.userInput.dropdownOptions : []), ST = null === xT ? 0 : -(0, qx.d)(BT, xT);
      return (0, mT.jsxs)(mT.Fragment, {
        children: [(0, mT.jsx)(dY, {
          item: FT.item,
          amount: FT.quantity,
          tier: null !== (NT = null === (dT = BT.enchant) || void 0 === dT ? void 0 : dT.tier) && void 0 !== NT ? NT : null
        }), (0, mT.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, mT.jsx)("b", {
            children: (0, mT.jsx)(Jx.d, {
              text: null !== (yT = BT.customTitle) && void 0 !== yT ? yT : FT.item
            })
          }), (0, mT.jsx)(yY, {
            enchant: BT.enchant
          }), (0, mT.jsx)("small", {
            children: oT("smpShop:sellEach", {
              count: FT.quantity
            })
          })]
        }), (0, mT.jsx)(oY, {
          options: RT.map((TT => {
            let {
              label: wT,
              quantity: NT,
              isAll: dT
            } = TT;
            return {
              value: wT,
              label: dT ? oT("smpShop:all", {
                count: NT
              }) : String(NT)
            }
          })),
          value: xT,
          onChange: YT,
          ariaLabel: oT("smpShop:quantity")
        }), (0, mT.jsxs)(VT.r, {
          loading: hT.isPending(WT),
          disabled: null === xT,
          onClick: () => {
            hT.act(WT, xT)
          },
          children: [oT("smpShop:sellButton"), " ", (0, mT.jsx)(rY, {
            amount: ST
          })]
        })]
      })
    }
    var TG = NT(3808),
      wG = NT(2646),
      NG = NT(2573),
      dG = NT(3799);

    function yG(TT) {
      let {
        count: wT
      } = TT;
      const {
        t: NT
      } = (0, GT.G)(), dT = (0, AT.b)().userContext.getPlayerRanks().includes(ZT.c.rank), yT = (0, NG.e)(), rT = dT ? TG.n : TG.h;
      return (0, mT.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [NT(wT > rT ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: wT,
          limit: rT
        }), !dT && yT && (0, mT.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, dG.s)("smpListings", "hyperLimit")
          },
          children: [(0, mT.jsx)(wG.c, {}), " ", NT("smpShop:hyperRankUpTo", {
            count: TG.n
          })]
        })]
      })
    }

    function rG() {
      var TT;
      const {
        t: wT
      } = (0, GT.G)(), NT = LY(), dT = null === (TT = NT.shopInfo[NT.categoryKey]) || void 0 === TT ? void 0 : TT.items, yT = AY(dT, "collect"), rT = AY(dT, "myListing"), xT = (TT, wT) => NT.isPending(TT) || !1 === wT.canBuy;
      return (0, mT.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, mT.jsx)("h3", {
          className: "SmpSectionTitle",
          children: wT("smpShop:readyToCollect")
        }), yT.length > 0 ? (0, mT.jsx)("div", {
          className: "SmpList",
          children: yT.map((TT => {
            var dT, yT;
            let {
              key: rT,
              item: YT,
              meta: GT
            } = TT;
            return (0, mT.jsxs)("div", {
              className: "SmpRow",
              children: [(0, mT.jsx)(dY, {
                item: "sold" === GT.type ? "Gold Coin" : GT.item,
                amount: "sold" === GT.type ? 0 : GT.quantity,
                tier: null !== (dT = null === (yT = YT.enchant) || void 0 === yT ? void 0 : yT.tier) && void 0 !== dT ? dT : null
              }), (0, mT.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, mT.jsx)("b", {
                  children: (0, mT.jsx)(Jx.d, {
                    text: YT.customTitle
                  })
                }), (0, mT.jsx)(yY, {
                  enchant: YT.enchant
                }), (0, mT.jsx)("small", {
                  children: (0, mT.jsx)(Jx.d, {
                    text: YT.description
                  })
                })]
              }), (0, mT.jsx)(VT.m, {
                loading: xT(rT, YT),
                onClick: () => {
                  NT.act(rT)
                },
                children: wT("smpShop:collect")
              })]
            }, rT)
          }))
        }) : (0, mT.jsx)(YY, {
          title: wT("smpShop:nothingToCollect"),
          children: wT("smpShop:nothingToCollectHint")
        }), (0, mT.jsx)(yG, {
          count: rT.length
        }), rT.length > 0 ? (0, mT.jsx)("div", {
          className: "SmpList",
          children: rT.map((TT => {
            var dT, yT;
            let {
              key: rT,
              item: YT,
              meta: GT
            } = TT;
            return (0, mT.jsxs)("div", {
              className: "SmpRow",
              children: [(0, mT.jsx)(dY, {
                item: GT.item,
                amount: GT.quantity,
                tier: null !== (dT = null === (yT = YT.enchant) || void 0 === yT ? void 0 : yT.tier) && void 0 !== dT ? dT : null
              }), (0, mT.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, mT.jsx)("b", {
                  children: (0, mT.jsx)(Jx.d, {
                    text: YT.customTitle
                  })
                }), (0, mT.jsx)(yY, {
                  enchant: YT.enchant
                }), (0, mT.jsx)("small", {
                  children: wT("smpShop:timeLeft", {
                    time: fY(GT.expiresAt)
                  })
                })]
              }), (0, mT.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, mT.jsx)(rY, {
                  amount: GT.pricePerItem
                }), (0, mT.jsx)("small", {
                  children: wT("smpShop:each")
                })]
              }), (0, mT.jsx)(VT.Q, {
                loading: xT(rT, YT),
                onClick: () => {
                  NT.act(rT)
                },
                children: wT("smpShop:cancel")
              })]
            }, rT)
          }))
        }) : (0, mT.jsx)(YY, {
          title: wT("smpShop:noActiveListings"),
          children: wT("smpShop:noActiveListingsHint")
        })]
      })
    }

    function xG(TT) {
      let {
        done: wT,
        of: NT
      } = TT;
      return (0, mT.jsx)("span", {
        className: "SmpProgress",
        children: (0, mT.jsx)("i", {
          style: {
            width: `${Math.min(100,wT/Math.max(1,NT)*100)}%`
          }
        })
      })
    }

    function YG(TT) {
      var wT, NT, dT;
      let {
        entry: yT,
        choice: rT,
        onChoose: xT
      } = TT;
      const {
        t: YT
      } = (0, GT.G)(), oT = LY(), {
        key: hT,
        item: WT,
        meta: BT
      } = yT, FT = "dropdown" === (null === (wT = WT.userInput) || void 0 === wT ? void 0 : wT.type) ? WT.userInput.dropdownOptions : [], RT = !0 === BT.processing, ST = null !== BT.creator && (BT.owned > 0 || RT), AT = ST && BT.owned > 0 ? kY(FT) : [], DT = null === rT ? 0 : null !== (NT = null === (dT = AT.find((TT => TT.label === rT))) || void 0 === dT ? void 0 : dT.quantity) && void 0 !== NT ? NT : 0;
      return (0, mT.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, mT.jsx)(dY, {
          item: BT.item
        }), (0, mT.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, mT.jsx)("b", {
            children: (0, mT.jsx)(Jx.d, {
              text: WT.customTitle
            })
          }), (0, mT.jsxs)("small", {
            children: [(0, mT.jsx)(rY, {
              amount: BT.pricePerItem
            }), " ", YT("smpShop:each"), " \xb7", " ", null === BT.creator ? YT("smpShop:you") : (0, mT.jsx)(Jx.d, {
              text: [{
                entityName: BT.creator
              }]
            })]
          }), (0, mT.jsx)(xG, {
            done: BT.delivered,
            of: BT.wanted
          })]
        }), ST ? (0, mT.jsxs)(mT.Fragment, {
          children: [(0, mT.jsx)(oY, {
            options: AT.map((TT => {
              let {
                label: wT,
                quantity: NT,
                isAll: dT
              } = TT;
              return {
                value: wT,
                label: dT ? YT("smpShop:max", {
                  count: NT
                }) : String(NT)
              }
            })),
            value: rT,
            onChange: xT,
            ariaLabel: YT("smpShop:quantity")
          }), (0, mT.jsxs)(VT.r, {
            loading: oT.isPending(hT) || RT,
            disabled: null === rT,
            onClick: () => {
              oT.act(hT, rT)
            },
            children: [YT("smpShop:deliver"), " ", (0, mT.jsx)(rY, {
              amount: DT * BT.pricePerItem
            })]
          })]
        }) : (0, mT.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === BT.creator ? YT("smpShop:yourOrder") : YT("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function GG() {
      var TT;
      const {
        t: wT
      } = (0, GT.G)(), NT = LY(), yT = null === (TT = NT.shopInfo[NT.categoryKey]) || void 0 === TT ? void 0 : TT.items, rT = DY(yT, "search"), xT = DY(yT, "creator"), YT = AY(yT, "order"), oT = DY(yT, "empty"), hT = KY(rT, YT.length > 0 || null !== oT), [WT, BT] = (0, dT.useState)(!1), [FT, RT] = (0, dT.useState)({});
      return (0, mT.jsx)(zY, {
        browser: hT,
        recentLabel: wT("smpShop:recentOrders"),
        action: (0, mT.jsx)(VT.r, {
          onClick: () => {
            BT((TT => !TT))
          },
          children: wT("smpShop:createOrder")
        }),
        above: WT && (0, mT.jsx)(CY, {
          mode: "order",
          creator: xT,
          catalogue: hT.catalogue,
          names: hT.names,
          searching: hT.loading,
          prices: [],
          onPickItem: hT.searchFor,
          onClose: () => {
            BT(!1)
          }
        }),
        onBack: () => {
          BT(!1)
        },
        summary: YT.length > 0 && wT(1 === YT.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: YT.length,
          price: wY(sY(YT, "max"))
        }),
        list: hT.loading ? (0, mT.jsx)(xY, {}) : YT.length > 0 ? (0, mT.jsx)(EY.d, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: MY,
          observerUpdateDeps: [YT.length],
          children: YT.map((TT => (0, mT.jsx)(YG, {
            entry: TT,
            choice: bY(TT.item, FT[TT.key]),
            onChoose: wT => {
              RT({
                ...FT,
                [TT.key]: wT
              })
            }
          }, TT.key)))
        }) : oT ? (0, mT.jsx)(GY, {
          entry: oT
        }) : (0, mT.jsx)(xY, {
          count: 3
        })
      })
    }

    function oG() {
      var TT;
      const {
        t: wT
      } = (0, GT.G)(), NT = LY(), dT = AY(null === (TT = NT.shopInfo[NT.categoryKey]) || void 0 === TT ? void 0 : TT.items, "myOrder");
      return 0 === dT.length ? (0, mT.jsx)("div", {
        className: "SmpScreen",
        children: (0, mT.jsx)(YY, {
          title: wT("smpShop:noOrders"),
          children: wT("smpShop:noOrdersHint")
        })
      }) : (0, mT.jsx)("div", {
        className: "SmpScreen",
        children: (0, mT.jsx)("div", {
          className: "SmpList",
          children: dT.map((TT => {
            let {
              key: dT,
              item: yT,
              meta: rT
            } = TT;
            const xT = NT.isPending(dT) || !1 === yT.canBuy;
            return (0, mT.jsxs)("div", {
              className: "SmpRow",
              children: [(0, mT.jsx)(dY, {
                item: rT.item,
                amount: rT.collectable
              }), (0, mT.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, mT.jsx)("b", {
                  children: (0, mT.jsx)(Jx.d, {
                    text: yT.customTitle
                  })
                }), (0, mT.jsxs)("small", {
                  children: [(0, mT.jsx)(rY, {
                    amount: rT.pricePerItem
                  }), " ", wT("smpShop:each"), rT.collectable > 0 && ` \xb7 ${wT("smpShop:readyCount",{count:rT.collectable})}`]
                }), (0, mT.jsx)(xG, {
                  done: rT.delivered,
                  of: rT.wanted
                })]
              }), rT.collectable > 0 ? (0, mT.jsx)(VT.m, {
                loading: xT,
                onClick: () => {
                  NT.act(dT)
                },
                children: wT("smpShop:collectCount", {
                  count: rT.collectable
                })
              }) : (0, mT.jsx)(VT.Q, {
                loading: xT,
                onClick: () => {
                  NT.act(dT)
                },
                children: wT("smpShop:cancel")
              })]
            }, dT)
          }))
        })
      })
    }
    const VG = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      hG = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function mG(TT, wT) {
      let NT = !1;
      const dT = {};
      for (const yT in TT) wT(yT, TT[yT]) ? dT[yT] = TT[yT] : NT = !0;
      return NT ? dT : TT
    }

    function WG(TT) {
      var wT, NT, yT, rT;
      const {
        show: oT,
        shopInfo: VT,
        selectedCategoryKey: hT
      } = TT, {
        t: WT
      } = (0, GT.G)(), BT = null !== hT && void 0 !== hT ? hT : "", FT = SY(VT, BT), RT = null === (wT = VT[BT]) || void 0 === wT ? void 0 : wT.items, ST = null !== FT, [AT, DT] = (0, dT.useState)({}), [MT, uT] = (0, dT.useState)([]), [fT, kT] = (0, dT.useState)(!1), [XT, UT] = (0, dT.useState)(null), [, lT] = (0, dT.useState)(0), bT = (0, dT.useRef)(0), gT = (0, dT.useRef)({}), eT = (0, dT.useRef)({
        items: RT,
        pending: AT,
        shopInfo: VT,
        active: ST,
        show: oT,
        canAfford: TT.canAfford,
        buy: TT.buy
      });
      eT.current = {
        items: RT,
        pending: AT,
        shopInfo: VT,
        active: ST,
        show: oT,
        canAfford: TT.canAfford,
        buy: TT.buy
      };
      const LT = (0, dT.useCallback)((TT => {
        bT.current++;
        const wT = bT.current;
        uT((NT => [{
          id: wT,
          text: TT
        }, ...NT].slice(0, 8))), UT(wT)
      }), []);
      (0, dT.useEffect)((() => {
        if (null === XT) return;
        const TT = setTimeout((() => {
          UT(null)
        }), Hx.c);
        return () => {
          clearTimeout(TT)
        }
      }), [XT]), (0, dT.useEffect)((() => {
        const wT = TT.message;
        if (!wT) return;
        const {
          shopInfo: NT,
          active: dT,
          items: yT
        } = eT.current, rT = null !== wT.categoryKey ? null !== SY(NT, wT.categoryKey) : dT;
        (rT || dT) && LT(wT.text), rT && DT((TT => mG(TT, (TT => {
          var wT, NT;
          return !VG.has(null === yT || void 0 === yT || null === (wT = yT[TT]) || void 0 === wT || null === (NT = wT.smp) || void 0 === NT ? void 0 : NT.kind)
        }))))
      }), [TT.message, LT]), (0, dT.useEffect)((() => {
        DT((TT => mG(TT, ((TT, wT) => gY(null === RT || void 0 === RT ? void 0 : RT[TT]) === wT.snapshot))))
      }), [VT, RT]);
      const ET = Object.keys(AT).length > 0;
      (0, dT.useEffect)((() => {
        if (!ET) return;
        const TT = setInterval((() => {
          const {
            pending: TT,
            items: wT,
            show: NT
          } = eT.current;
          if (!NT) return;
          lT((TT => TT + 1));
          const dT = Date.now(),
            yT = Object.keys(TT).filter((NT => dT - TT[NT].at >= 12e3 && gY(null === wT || void 0 === wT ? void 0 : wT[NT]) === TT[NT].snapshot));
          if (0 === yT.length) return;
          const rT = yT.some((NT => {
            var dT, yT;
            return "search" !== (null === wT || void 0 === wT || null === (dT = wT[NT]) || void 0 === dT || null === (yT = dT.smp) || void 0 === yT ? void 0 : yT.kind) || TT[NT].resend
          }));
          for (const xT of yT) gT.current[xT] = dT;
          DT((TT => mG(TT, (TT => !yT.includes(TT))))), rT && LT(WT("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(TT)
        }
      }), [ET]), (0, dT.useEffect)((() => {
        DT({})
      }), [BT]), (0, dT.useEffect)((() => {
        oT || kT(!1)
      }), [oT]);
      const iT = (0, dT.useCallback)((function(TT, wT) {
          let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: dT,
            pending: yT,
            canAfford: rT,
            buy: xT
          } = eT.current, YT = null === dT || void 0 === dT ? void 0 : dT[TT];
          if (!YT || TT in yT || !1 === YT.canBuy) return !1;
          if (!rT(YT, (0, qx.d)(YT, wT))) return !1;
          xT(TT, YT, wT);
          const GT = {
            snapshot: gY(YT),
            at: Date.now(),
            resend: NT
          };
          return eT.current.pending = {
            ...eT.current.pending,
            [TT]: GT
          }, DT((wT => ({
            ...wT,
            [TT]: GT
          }))), !0
        }), []),
        cT = (0, dT.useMemo)((() => ({
          shopInfo: VT,
          categoryKey: BT,
          canAfford: TT.canAfford,
          isPending: TT => TT in AT,
          gaveUpAt: TT => {
            var wT;
            return null !== (wT = gT.current[TT]) && void 0 !== wT ? wT : 0
          },
          act: iT,
          notify: LT
        })), [VT, BT, TT.canAfford, AT, iT, LT]),
        KT = Math.min(...Object.values(AT).map((TT => TT.at))),
        jT = ET && Date.now() - KT > 1500,
        PT = MT.length > 1,
        qT = null !== (NT = null === (yT = VT[BT]) || void 0 === yT ? void 0 : yT.customTitle) && void 0 !== NT ? NT : BT,
        zT = null === (rT = VT[BT]) || void 0 === rT ? void 0 : rT.description;
      let sT = null;
      return "market" === FT ? sT = (0, mT.jsx)(ZY, {}) : "sell" === FT ? sT = (0, mT.jsx)(QY, {}) : "collect" === FT ? sT = (0, mT.jsx)(rG, {}) : "orders" === FT ? sT = (0, mT.jsx)(GG, {}) : "myOrders" === FT && (sT = (0, mT.jsx)(oG, {})), (0, mT.jsx)(eY.Provider, {
        value: cT,
        children: (0, mT.jsx)("div", {
          className: "SmpShopHost",
          hidden: !ST,
          children: (0, mT.jsxs)("div", {
            className: "SmpShop",
            children: [(0, mT.jsx)("header", {
              className: "SmpHeader",
              children: (0, mT.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, mT.jsxs)("h2", {
                  children: [FT && (0, mT.jsx)(YT.d, {
                    name: hG[FT]
                  }), WT(qT)]
                }), zT && (0, mT.jsx)("p", {
                  children: (0, mT.jsx)(Jx.d, {
                    text: zT
                  })
                })]
              })
            }), (0, mT.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: oT && sT
            }), (0, mT.jsxs)("button", {
              type: "button",
              className: xT()("SmpStatus", {
                SmpStatusWaiting: ET,
                SmpStatusFresh: !ET && null !== XT,
                SmpStatusHasHistory: PT
              }),
              "aria-live": "polite",
              "aria-expanded": PT ? fT : void 0,
              onClick: () => {
                PT && kT((TT => !TT))
              },
              children: [ET ? (0, mT.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, mT.jsx)(VY, {}), WT(jT ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : MT[0] ? (0, mT.jsx)("span", {
                className: "SmpStatusText",
                children: (0, mT.jsx)(Jx.d, {
                  text: MT[0].text
                })
              }, MT[0].id) : (0, mT.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: WT("smpShop:ready")
              }), PT && (0, mT.jsx)("small", {
                children: WT("smpShop:recentMessages", {
                  count: MT.length
                })
              })]
            }), fT && PT && (0, mT.jsx)(Iw.d, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: MT.map((TT => (0, mT.jsx)("div", {
                children: (0, mT.jsx)(Jx.d, {
                  text: TT.text
                })
              }, TT.id)))
            })]
          })
        })
      })
    }
    var BG = NT(2517),
      FG = NT(37374);
    const RG = "\x1floadout";

    function SG(TT) {
      const wT = [];
      for (const NT in TT) {
        const dT = TT[NT].loadout;
        dT && wT.push({
          categoryKey: NT,
          config: dT
        })
      }
      return wT.sort(((TT, wT) => AG(TT.config) - AG(wT.config)))
    }

    function AG(TT) {
      return "gun" === TT.slot ? 0 : TT.tier
    }

    function DG(TT) {
      const wT = [];
      for (const NT of (0, Hx.m)(TT)) TT[NT].loadout ? wT.includes(RG) || wT.push(RG) : wT.push(NT);
      return wT
    }

    function MG(TT, wT) {
      const NT = [];
      for (const dT in TT) {
        const yT = TT[dT].loadout;
        (null === yT || void 0 === yT ? void 0 : yT.kind) === wT && NT.push({
          key: dT,
          item: TT[dT],
          meta: yT
        })
      }
      return NT.sort(((TT, wT) => {
        const NT = fG(TT.meta) - fG(wT.meta);
        return 0 !== NT ? NT : TT.meta.free !== wT.meta.free ? TT.meta.free ? -1 : 1 : TT.key.localeCompare(wT.key)
      }))
    }
    const uG = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function fG(TT) {
      return "gun" === TT.kind ? uG.indexOf(TT.gunClass) : 0
    }
    const kG = ["damage", "fireRate", "accuracy"];

    function XG(TT, wT) {
      var NT, dT, yT;
      const rT = FG.e[TT];
      if (!rT) return null;
      const xT = {
        ...rT,
        ...wT
      };
      return {
        damage: xT.damage * (null !== (NT = xT.shotPelletCount) && void 0 !== NT ? NT : 1),
        fireRate: UG(xT.fireRate, null !== (dT = xT.burstCount) && void 0 !== dT ? dT : 1, null !== (yT = xT.burstDelay) && void 0 !== yT ? yT : 0),
        accuracy: -(xT.altInaccuracyStanding + xT.altInaccuracyFromShot),
        clipSize: xT.clipSize
      }
    }

    function UG(TT, wT, NT) {
      return 6e4 * wT / (6e4 / TT + (wT - 1) * NT)
    }

    function lG(TT, wT, NT, dT) {
      if ("accuracy" !== TT) return NT <= 0 ? 1 : wT / NT;
      const yT = Math.sqrt(-dT) - Math.sqrt(-NT);
      return yT <= 0 ? 1 : 1 - (Math.sqrt(-wT) - Math.sqrt(-NT)) / yT * .94
    }

    function bG(TT) {
      let {
        iconName: wT
      } = TT;
      return kT.gameBridge.lookup("isItemName", wT) ? (0, mT.jsx)(ax.b, {
        itemName: wT,
        amount: 1
      }) : (0, mT.jsx)(YT.d, {
        name: wT,
        className: "2x"
      })
    }

    function gG(TT) {
      let {
        currency: wT,
        className: NT,
        iconRef: dT
      } = TT;
      return (0, mT.jsx)("span", {
        ref: dT,
        className: NT,
        style: {
          color: wT.iconColour
        },
        children: (0, mT.jsx)(bG, {
          iconName: wT.icon
        })
      })
    }
    const eG = {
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

    function LG(TT) {
      let {
        entry: wT,
        stats: NT,
        bars: dT,
        compared: yT,
        buy: rT,
        canAfford: oT,
        currency: VT
      } = TT;
      const {
        t: hT
      } = (0, GT.G)(), {
        meta: WT
      } = wT;
      return (0, mT.jsxs)("div", {
        className: xT()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: WT.equipped,
          LoadoutCardLocked: !WT.unlocked
        }),
        children: [!WT.unlocked && (0, mT.jsx)(YT.d, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, mT.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, mT.jsx)(ax.b, {
            itemName: WT.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, mT.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, mT.jsx)("b", {
            children: wT.key
          }), (0, mT.jsxs)("small", {
            children: [hT(eG[WT.gunClass]), NT && (0, mT.jsxs)(mT.Fragment, {
              children: [" \xb7 ", hT("loadoutShop:rounds", {
                count: NT.clipSize
              })]
            })]
          })]
        }), NT && dT && (0, mT.jsx)("div", {
          className: "LoadoutStats",
          children: kG.map((TT => {
            const wT = yT ? function(TT, wT) {
              const NT = Math.max(Math.abs(TT), Math.abs(wT), 1);
              return Math.abs(TT - wT) / NT < .05 ? null : TT > wT ? "better" : "worse"
            }(NT[TT], yT[TT]) : null;
            return (0, mT.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, mT.jsx)("span", {
                children: hT(`loadoutShop:${TT}`)
              }), (0, mT.jsx)("div", {
                className: "LoadoutBar",
                children: (0, mT.jsx)("i", {
                  className: xT()({
                    LoadoutBarBetter: "better" === wT,
                    LoadoutBarWorse: "worse" === wT
                  }),
                  style: {
                    width: 100 * dT[TT] + "%"
                  }
                })
              })]
            }, TT)
          }))
        }), (0, mT.jsx)(iG, {
          entry: wT,
          buy: rT,
          canAfford: oT,
          currency: VT
        })]
      })
    }

    function EG(TT) {
      let {
        entry: wT,
        buy: NT,
        canAfford: dT,
        currency: yT
      } = TT;
      const {
        meta: rT
      } = wT;
      return (0, mT.jsxs)("div", {
        className: xT()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: rT.equipped,
          LoadoutCardLocked: !rT.unlocked
        }),
        children: [!rT.unlocked && (0, mT.jsx)(YT.d, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, mT.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, mT.jsx)(YT.d, {
            name: rT.icon
          })
        }), (0, mT.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, mT.jsx)("b", {
            children: wT.key
          }), (0, mT.jsx)("small", {
            children: rT.description
          })]
        }), (0, mT.jsx)(iG, {
          entry: wT,
          buy: NT,
          canAfford: dT,
          currency: yT
        })]
      })
    }

    function iG(TT) {
      let {
        entry: wT,
        buy: NT,
        canAfford: dT,
        currency: yT
      } = TT;
      const {
        t: rT
      } = (0, GT.G)(), {
        meta: oT,
        item: hT
      } = wT, WT = () => {
        NT(wT.key, hT)
      };
      return (0, mT.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [oT.equipped && (0, mT.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, mT.jsx)(YT.d, {
            name: "check"
          }), rT("loadoutShop:equipped")]
        }), oT.unlocked && !oT.equipped && (0, mT.jsxs)(mT.Fragment, {
          children: [(0, mT.jsx)("span", {
            className: "LoadoutCardState",
            children: oT.free ? rT("loadoutShop:free") : rT("loadoutShop:owned")
          }), (0, mT.jsx)(VT.f, {
            className: "LoadoutCardButton",
            disabled: !dT,
            onClick: WT,
            children: rT("loadoutShop:equip")
          })]
        }), !oT.unlocked && (0, mT.jsxs)(mT.Fragment, {
          children: [(0, mT.jsxs)("span", {
            className: xT()("LoadoutPrice", {
              LoadoutPriceShort: !dT
            }),
            children: [yT && (0, mT.jsx)(gG, {
              currency: yT,
              className: "LoadoutPriceIcon"
            }), hT.cost]
          }), (0, mT.jsx)(VT.m, {
            className: "LoadoutCardButton",
            disabled: !dT,
            onClick: WT,
            children: rT("loadoutShop:unlock")
          })]
        })]
      })
    }

    function cG(TT) {
      let {
        shopInfo: wT,
        selectedCategoryKey: NT,
        selectCategory: yT,
        buy: rT,
        canAfford: xT,
        currencyAmounts: YT
      } = TT;
      const {
        t: oT
      } = (0, GT.G)(), VT = SG(wT), {
        loadout: hT,
        items: WT
      } = wT[NT], BT = TT => xT(TT, (0, qx.d)(TT, null)), FT = {
        buy: (TT, wT) => {
          BT(wT) && rT(TT, wT)
        },
        affordable: BT,
        currencyAmounts: YT
      };
      return (0, mT.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, mT.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, mT.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, mT.jsx)("h2", {
              children: oT("loadoutShop:title")
            }), (0, mT.jsx)("p", {
              children: oT("loadoutShop:subtitle")
            })]
          }), (0, mT.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: VT.map((TT => {
              var rT, xT;
              const {
                config: GT
              } = TT;
              return (0, mT.jsxs)(dT.Fragment, {
                children: ["perk" === GT.slot && (0, mT.jsx)(jG, {
                  points: GT.points,
                  reached: (null !== (rT = null === YT || void 0 === YT || null === (xT = YT[GT.pointsCurrency]) || void 0 === xT ? void 0 : xT.amount) && void 0 !== rT ? rT : 0) >= GT.points
                }), (0, mT.jsx)(PG, {
                  slot: TT,
                  items: wT[TT.categoryKey].items,
                  selected: TT.categoryKey === NT,
                  onClick: () => {
                    yT(TT.categoryKey)
                  }
                })]
              }, TT.categoryKey)
            }))
          }), (0, mT.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === hT || void 0 === hT ? void 0 : hT.slot) && (0, mT.jsx)(zG, {
              items: WT,
              ...FT
            }), "perk" === (null === hT || void 0 === hT ? void 0 : hT.slot) && (0, mT.jsxs)(mT.Fragment, {
              children: [(0, mT.jsx)("p", {
                className: "LoadoutPickerNote",
                children: oT("loadoutShop:tierPicker", {
                  tier: hT.tier,
                  points: hT.points
                })
              }), (0, mT.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: MG(WT, "perk").map((TT => (0, mT.jsx)(EG, {
                  entry: TT,
                  buy: FT.buy,
                  canAfford: BT(TT.item),
                  currency: KG(YT, TT.item)
                }, TT.key)))
              })]
            })]
          })]
        })
      })
    }

    function KG(TT, wT) {
      return wT.currency ? null === TT || void 0 === TT ? void 0 : TT[wT.currency] : void 0
    }

    function jG(TT) {
      let {
        points: wT,
        reached: NT
      } = TT;
      const {
        t: dT
      } = (0, GT.G)();
      return (0, mT.jsxs)("div", {
        className: xT()("LoadoutStep", {
          LoadoutStepReached: NT
        }),
        title: dT("loadoutShop:pointsTooltip", {
          points: wT
        }),
        children: [(0, mT.jsx)(YT.d, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, mT.jsxs)("span", {
          children: [NT && (0, mT.jsx)(YT.d, {
            name: "check"
          }), dT("loadoutShop:points", {
            points: wT
          })]
        })]
      })
    }

    function PG(TT) {
      let {
        slot: wT,
        items: NT,
        selected: dT,
        onClick: yT
      } = TT;
      const {
        t: rT
      } = (0, GT.G)(), {
        config: oT
      } = wT, VT = "gun" === oT.slot ? qG(MG(NT, "gun")) : qG(MG(NT, "perk")), hT = "gun" === oT.slot ? rT("loadoutShop:gun") : rT("loadoutShop:tier", {
        tier: oT.tier
      });
      return (0, mT.jsxs)("button", {
        type: "button",
        className: xT()("LoadoutSlot", {
          LoadoutSlotSelected: dT,
          LoadoutSlotEmpty: !VT
        }),
        "data-pad-tab": !0,
        "data-pad-selected": dT ? "true" : void 0,
        "aria-pressed": dT,
        onClick: yT,
        children: [(0, mT.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === VT || void 0 === VT ? void 0 : VT.meta.kind) && (0, mT.jsx)(ax.b, {
            itemName: VT.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === VT || void 0 === VT ? void 0 : VT.meta.kind) && (0, mT.jsx)(YT.d, {
            name: VT.meta.icon
          }), !VT && (0, mT.jsx)(YT.d, {
            name: "plus"
          })]
        }), (0, mT.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, mT.jsx)("small", {
            children: hT
          }), (0, mT.jsx)("b", {
            children: VT ? VT.key : rT("gun" === oT.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function qG(TT) {
      var wT;
      return null !== (wT = TT.find((TT => TT.meta.equipped))) && void 0 !== wT ? wT : null
    }

    function zG(TT) {
      let {
        items: wT,
        buy: NT,
        affordable: dT,
        currencyAmounts: yT
      } = TT;
      const {
        t: rT
      } = (0, GT.G)(), xT = MG(wT, "gun"), YT = qG(xT), oT = {};
      for (const {
          meta: GT
        }
        of xT) {
        const TT = BG.b.get(`${GT.gun}GunStats`),
          wT = XG(GT.gun, TT);
        wT && (oT[GT.gun] = wT)
      }
      const VT = function(TT) {
          const wT = {},
            NT = {};
          for (const yT of kG) {
            wT[yT] = -1 / 0, NT[yT] = 1 / 0;
            for (const dT in TT) wT[yT] = Math.max(wT[yT], TT[dT][yT]), NT[yT] = Math.min(NT[yT], TT[dT][yT])
          }
          const dT = {};
          for (const yT in TT) {
            dT[yT] = {};
            for (const rT of kG) dT[yT][rT] = Math.max(.06, lG(rT, TT[yT][rT], wT[rT], NT[rT]))
          }
          return dT
        }(oT),
        hT = YT ? oT[YT.meta.gun] : void 0,
        [WT, BT] = rT("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, mT.jsxs)(mT.Fragment, {
        children: [YT && (0, mT.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [WT, (0, mT.jsx)("b", {
            className: "LoadoutGold",
            children: YT.key
          }), BT]
        }), (0, mT.jsx)("div", {
          className: "LoadoutGunGrid",
          children: xT.map((TT => (0, mT.jsx)(LG, {
            entry: TT,
            stats: oT[TT.meta.gun],
            bars: VT[TT.meta.gun],
            compared: TT.meta.equipped ? void 0 : hT,
            buy: NT,
            canAfford: dT(TT.item),
            currency: KG(yT, TT.item)
          }, TT.key)))
        })]
      })
    }
    var sG = NT(2230);
    const aG = (0, dT.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var pG = NT(5940),
      nG = NT(37377);

    function vG(TT, wT, NT) {
      const dT = TT.filter((TT => TT !== wT));
      return dT.splice(NT, 0, wT), dT
    }

    function JG(TT, wT) {
      return TT.length === wT.length && TT.every(((TT, NT) => TT === wT[NT]))
    }
    var OG = NT(37384);

    function CG(TT) {
      let {
        count: wT,
        max: NT,
        canReset: yT,
        onReset: rT,
        onDone: oT
      } = TT;
      const {
        t: VT
      } = (0, GT.G)(), [hT, WT] = (0, dT.useState)(!1);
      return (0, dT.useEffect)((() => {
        if (!hT) return;
        const TT = window.setTimeout((() => {
          WT(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(TT)
        }
      }), [hT]), (0, mT.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, mT.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: VT("bedwarsShop:editing")
        }), (0, mT.jsxs)(Iw.d, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: xT()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: wT >= NT
          }),
          title: VT("bedwarsShop:pinnedCount", {
            pinned: wT,
            max: NT
          }),
          children: [(0, mT.jsx)(YT.d, {
            name: "thumbs-up"
          }), wT, "/", NT]
        }), (0, mT.jsxs)(Iw.d, {
          level: 2,
          surface: "raised",
          as: "button",
          type: "button",
          className: xT()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: hT
          }),
          disabled: !yT,
          "aria-label": VT("bedwarsShop:resetQuickBuy"),
          title: VT("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            hT ? (WT(!1), rT()) : WT(!0)
          },
          children: [(0, mT.jsx)(YT.d, {
            name: "rotate-left"
          }), hT && VT("bedwarsShop:resetConfirm")]
        }), (0, mT.jsxs)(Iw.d, {
          level: 2,
          surface: "raised",
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: oT,
          children: [(0, mT.jsx)(YT.d, {
            name: "check"
          }), VT("bedwarsShop:done")]
        })]
      })
    }
    var ZG = NT(37393);

    function IG(TT) {
      let {
        item: wT,
        state: NT,
        currency: dT
      } = TT;
      const {
        t: yT
      } = (0, GT.G)();
      if ("done" === NT || "lost" === NT) {
        var rT;
        const TT = null === (rT = wT.bedwars) || void 0 === rT ? void 0 : rT.tiers,
          dT = void 0 !== TT && TT.owned >= TT.total;
        return (0, mT.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, mT.jsx)(YT.d, {
            name: "done" === NT ? "check" : "xmark"
          }), dT && yT("bedwarsShop:max"), !dT && wT.buyButtonText && (0, mT.jsx)(Jx.d, {
            text: wT.buyButtonText
          })]
        })
      }
      return (0, mT.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [dT && (0, mT.jsx)(gG, {
          currency: dT,
          className: "BedwarsTilePriceIcon"
        }), (0, mT.jsx)("b", {
          children: (0, qx.d)(wT, null)
        }), "short" === NT && (0, mT.jsx)(YT.d, {
          name: "lock"
        })]
      })
    }

    function tG(TT) {
      let {
        paid: wT,
        price: NT
      } = TT;
      return (0, mT.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, mT.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * wT / NT + "%"
          }
        }), (0, mT.jsxs)("b", {
          children: [wT, "/", NT]
        })]
      })
    }

    function QG(TT) {
      var wT;
      let {
        item: NT
      } = TT;
      return (0, mT.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, mT.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [NT.image && (0, mT.jsx)(nx, {
            item: NT
          }), (null !== (wT = NT.amount) && void 0 !== wT ? wT : 0) > 1 && (0, mT.jsx)("b", {
            className: "BedwarsTileAmount",
            children: NT.amount
          })]
        })
      })
    }

    function HG(TT) {
      var wT, NT, yT, rT, oT, VT;
      let {
        itemKey: hT,
        keyCode: WT,
        touch: BT,
        item: FT,
        state: RT,
        currency: ST,
        waiting: AT,
        actions: DT
      } = TT;
      const {
        t: MT
      } = (0, GT.G)(), uT = (0, dT.useRef)(null), fT = (0, dT.useRef)({
        itemKey: hT,
        state: RT,
        actions: DT
      });
      fT.current = {
        itemKey: hT,
        state: RT,
        actions: DT
      };
      const kT = (0, dT.useRef)(null),
        XT = (0, dT.useRef)(0),
        UT = (0, dT.useRef)(0),
        lT = (0, dT.useRef)(null),
        bT = (0, dT.useRef)(!1),
        gT = !0 === (null === (wT = FT.bedwars) || void 0 === wT ? void 0 : wT.stackable),
        eT = null === (NT = FT.bedwars) || void 0 === NT ? void 0 : NT.board,
        LT = () => {
          var TT, wT;
          window.clearTimeout(XT.current), window.clearInterval(UT.current), null === (TT = lT.current) || void 0 === TT || TT.abort(), lT.current = null, kT.current = null, null === (wT = uT.current) || void 0 === wT || wT.classList.remove("BedwarsTileHolding")
        };
      (0, dT.useEffect)((() => LT), []);
      return (0, mT.jsxs)("button", {
        ref: uT,
        type: "button",
        className: xT()("BedwarsTile", `BedwarsTile-${RT}`),
        "data-key-code": null !== WT && void 0 !== WT ? WT : void 0,
        "aria-disabled": "done" === RT || "lost" === RT || void 0,
        "data-pad-repeat": null !== (yT = (0, Ix.d)(FT)) && void 0 !== yT ? yT : void 0,
        "data-pad-repeat-wait": AT || void 0,
        onPointerDown: TT => {
          if (TT.button > 0 || (0, Zx.q)(TT.nativeEvent)) return;
          LT(), bT.current = !1, kT.current = {
            x: TT.clientX,
            y: TT.clientY
          };
          const wT = "mouse" !== TT.pointerType;
          XT.current = window.setTimeout((() => {
            (TT => {
              const wT = uT.current;
              if (!kT.current || !wT) return;
              const NT = gT && "buy" === fT.current.state;
              if ((NT || TT) && (bT.current = !0, TT && fT.current.actions.showTip(fT.current.itemKey, wT), NT && fT.current.actions.attempt(fT.current.itemKey, wT, !1))) {
                wT.classList.add("BedwarsTileHolding");
                const TT = new AbortController;
                window.addEventListener("pointerdown", LT, {
                  capture: !0,
                  signal: TT.signal
                }), window.addEventListener("blur", LT, {
                  signal: TT.signal
                }), document.addEventListener("visibilitychange", LT, {
                  signal: TT.signal
                }), lT.current = TT;
                let NT = 0;
                UT.current = window.setInterval((() => {
                  (++NT > 16 || !fT.current.actions.attempt(fT.current.itemKey, wT, !0)) && LT()
                }), 250)
              }
            })(wT)
          }), 380)
        },
        onPointerMove: TT => {
          const wT = kT.current;
          !wT || bT.current || (0, ix.e)(wT, TT) || window.clearTimeout(XT.current)
        },
        onPointerUp: LT,
        onPointerCancel: LT,
        onPointerLeave: TT => {
          LT(), "mouse" === TT.pointerType && DT.showTip(null, null)
        },
        onPointerEnter: TT => {
          "mouse" === TT.pointerType && uT.current && DT.showTip(hT, uT.current)
        },
        onContextMenu: TT => {
          TT.preventDefault()
        },
        onClick: TT => {
          const wT = bT.current && TT.detail > 0;
          TT.detail > 0 && (bT.current = !1), wT || uT.current && DT.attempt(hT, uT.current, !1)
        },
        children: [(WT || BT || FT.badge) && (0, mT.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [WT && (0, mT.jsx)(Xy.b, {
            keyCode: WT,
            padHidesKey: !0
          }), BT && (0, mT.jsx)(Iw.d, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: TT => {
              TT.stopPropagation()
            },
            onClick: TT => {
              TT.stopPropagation(), DT.showTip(hT, uT.current)
            },
            children: (0, mT.jsx)(YT.d, {
              name: "circle-info"
            })
          }), FT.badge && (0, mT.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, mT.jsx)(Jx.d, {
              text: FT.badge.text
            })
          })]
        }), (null === (rT = FT.bedwars) || void 0 === rT ? void 0 : rT.tiers) && (0, mT.jsx)(ZG.b, {
          owned: FT.bedwars.tiers.owned,
          total: FT.bedwars.tiers.total
        }), (0, mT.jsx)(QG, {
          item: FT
        }), (0, mT.jsxs)("span", {
          className: "BedwarsTileName",
          children: [eT && MT(`bedwarsShop:${eT}`), !eT && (0, mT.jsx)(Jx.d, {
            text: null !== (oT = FT.customTitle) && void 0 !== oT ? oT : hT
          })]
        }), eT && (0, mT.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, mT.jsx)(Jx.d, {
            text: FT.description
          })
        }), (null === (VT = FT.bedwars) || void 0 === VT ? void 0 : VT.chipIn) && (0, mT.jsx)(tG, {
          paid: FT.bedwars.chipIn.paid,
          price: FT.bedwars.chipIn.price
        }), (0, mT.jsx)(IG, {
          item: FT,
          state: RT,
          currency: ST
        })]
      })
    }

    function To(TT) {
      TT.animate([{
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

    function wo(TT) {
      var wT, NT;
      let {
        itemKey: dT,
        item: yT,
        className: rT,
        corner: YT,
        extra: GT,
        bar: oT,
        ...VT
      } = TT;
      return (0, mT.jsxs)("button", {
        type: "button",
        className: xT()("BedwarsTile", "BedwarsEditTile", rT),
        onContextMenu: TT => {
          TT.preventDefault()
        },
        ...VT,
        children: [(0, mT.jsx)("span", {
          className: "BedwarsTileCorner",
          children: YT
        }), GT, (null === (wT = yT.bedwars) || void 0 === wT ? void 0 : wT.tiers) && (0, mT.jsx)(ZG.b, {
          owned: yT.bedwars.tiers.owned,
          total: yT.bedwars.tiers.total
        }), (0, mT.jsx)(QG, {
          item: yT
        }), (0, mT.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, mT.jsx)(Jx.d, {
            text: null !== (NT = yT.customTitle) && void 0 !== NT ? NT : dT
          })
        }), oT]
      })
    }

    function No(TT) {
      let {
        shopInfo: wT,
        categoryKey: NT,
        editable: yT,
        draft: rT,
        setDraft: oT,
        touch: VT,
        tileStateOf: hT,
        currencyOf: WT,
        keyCodes: BT
      } = TT;
      const {
        t: FT
      } = (0, GT.G)(), RT = yT.maxPins, [ST, AT] = (0, dT.useState)(null), DT = null !== ST && rT.includes(ST) ? ST : null, MT = function(TT) {
        const [wT, NT] = (0, dT.useState)(null), yT = (0, dT.useRef)(null), rT = (0, dT.useRef)(null), xT = (0, dT.useRef)(!1), YT = (0, dT.useRef)(TT);
        return YT.current = TT, (0, dT.useEffect)((() => () => {
          var TT;
          null === (TT = rT.current) || void 0 === TT || TT.abort()
        }), []), {
          dragging: wT,
          ghostRef: yT,
          onPointerDown: (TT, wT) => {
            var dT;
            if (xT.current = !1, wT.button > 0 || (0, Zx.q)(wT.nativeEvent)) return;
            null === (dT = rT.current) || void 0 === dT || dT.abort();
            const GT = new AbortController;
            rT.current = GT;
            const oT = {
                x: wT.clientX,
                y: wT.clientY
              },
              VT = wT.pointerId;
            let hT = !1;
            window.addEventListener("pointermove", (wT => {
              if (wT.pointerId !== VT || !hT && (0, ix.e)(oT, wT)) return;
              hT || (hT = !0, NT({
                pin: TT,
                x: wT.clientX,
                y: wT.clientY
              }));
              const dT = yT.current;
              dT && (dT.style.left = `${wT.clientX}px`, dT.style.top = `${wT.clientY}px`), YT.current(TT, wT.clientX, wT.clientY)
            }), {
              signal: GT.signal
            });
            const mT = TT => {
              TT.pointerId === VT && (GT.abort(), hT && (xT.current = !0, NT(null)))
            };
            window.addEventListener("pointerup", mT, {
              signal: GT.signal
            }), window.addEventListener("pointercancel", mT, {
              signal: GT.signal
            })
          },
          endsDrag: () => {
            const TT = xT.current;
            return xT.current = !1, TT
          }
        }
      }(((TT, wT, NT) => {
        var dT;
        const yT = null === (dT = document.elementFromPoint(wT, NT)) || void 0 === dT ? void 0 : dT.closest("[data-qb-slot]"),
          xT = yT ? Math.min(Number(yT.dataset.qbSlot), rT.length - 1) : -1; - 1 !== xT && rT[xT] !== TT && oT(vG(rT, TT, xT))
      })), uT = wT[NT].items;
      if (NT !== yT.categoryKey) return (0, mT.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, nG.L)(uT).map((TT => {
          var wT;
          const NT = uT[TT],
            dT = null === (wT = NT.bedwars) || void 0 === wT ? void 0 : wT.pin,
            yT = void 0 !== dT && rT.includes(dT);
          return (0, mT.jsx)(wo, {
            itemKey: TT,
            item: NT,
            className: xT()({
              BedwarsEditTilePinned: yT,
              BedwarsEditTileOff: void 0 === dT || !yT && rT.length >= RT
            }),
            "aria-disabled": void 0 === dT || void 0,
            "aria-pressed": yT,
            corner: null,
            bar: (0, mT.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, mT.jsx)(YT.d, {
                name: yT ? "check" : "plus"
              }), FT(yT ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: TT => {
              const wT = void 0 === dT ? null : function(TT, wT, NT) {
                return TT.includes(wT) ? TT.filter((TT => TT !== wT)) : TT.length < NT ? [...TT, wT] : null
              }(rT, dT, RT);
              wT ? oT(wT) : To(TT.currentTarget)
            }
          }, TT)
        }))
      });
      const fT = function(TT) {
          const wT = new Map;
          for (const {
              categoryKey: dT,
              tab: yT
            }
            of(0, nG.k)(TT)) {
            if (null === yT || "quickBuy" === yT) continue;
            const rT = TT[dT].items;
            for (const TT in rT) {
              var NT;
              const yT = null === (NT = rT[TT].bedwars) || void 0 === NT ? void 0 : NT.pin;
              void 0 === yT || wT.has(yT) || wT.set(yT, {
                categoryKey: dT,
                itemKey: TT
              })
            }
          }
          return wT
        }(wT),
        kT = rT.flatMap((TT => {
          const NT = fT.get(TT);
          return NT ? [{
            pin: TT,
            ...NT,
            item: wT[NT.categoryKey].items[NT.itemKey]
          }] : []
        })),
        XT = function(TT) {
          return (0, nG.L)(TT).filter((wT => {
            var NT;
            return void 0 === (null === (NT = TT[wT].bedwars) || void 0 === NT ? void 0 : NT.pin)
          }))
        }(uT),
        UT = Math.max(0, RT - kT.length),
        lT = MT.dragging && fT.get(MT.dragging.pin),
        bT = TT => {
          null !== DT && oT(vG(rT, DT, Math.min(TT, rT.length - 1))), AT(null)
        };
      return (0, mT.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [kT.map(((TT, wT) => {
          var NT, dT;
          let {
            pin: yT,
            itemKey: GT,
            item: RT
          } = TT;
          const ST = VT ? null : null !== (NT = BT[wT]) && void 0 !== NT ? NT : null;
          return (0, mT.jsx)(wo, {
            itemKey: GT,
            item: RT,
            className: xT()("BedwarsEditTileMovable", `BedwarsTile-${hT(RT)}`, {
              BedwarsEditTileSelected: DT === yT,
              BedwarsEditTileDragging: (null === (dT = MT.dragging) || void 0 === dT ? void 0 : dT.pin) === yT
            }),
            "data-qb-slot": wT,
            "data-pad-key": `quickBuy-${yT}`,
            "aria-pressed": DT === yT,
            corner: (0, mT.jsxs)(mT.Fragment, {
              children: [ST && (0, mT.jsx)(Xy.b, {
                keyCode: ST,
                padHidesKey: !0
              }), VT && (0, mT.jsx)(YT.d, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, mT.jsx)(Iw.d, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "aria-label": FT("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: TT => {
                TT.stopPropagation()
              },
              onClick: TT => {
                TT.stopPropagation(), AT(null), oT(rT.filter((TT => TT !== yT)))
              },
              children: (0, mT.jsx)(YT.d, {
                name: "xmark"
              })
            }),
            bar: (0, mT.jsx)(IG, {
              item: RT,
              state: hT(RT),
              currency: WT(RT)
            }),
            onPointerDown: TT => {
              MT.onPointerDown(yT, TT)
            },
            onClick: () => {
              MT.endsDrag() || (null === DT || DT === yT ? AT(DT === yT ? null : yT) : bT(wT))
            }
          }, yT)
        })), XT.map(((TT, wT) => {
          var NT;
          const dT = uT[TT],
            yT = VT ? null : null !== (NT = BT[kT.length + wT]) && void 0 !== NT ? NT : null;
          return (0, mT.jsx)(wo, {
            itemKey: TT,
            item: dT,
            className: xT()("BedwarsEditTileLocked", `BedwarsTile-${hT(dT)}`),
            "data-qb-slot": kT.length + wT,
            title: FT("bedwarsShop:luckyLocked"),
            corner: (0, mT.jsxs)(mT.Fragment, {
              children: [yT && (0, mT.jsx)(Xy.b, {
                keyCode: yT,
                padHidesKey: !0
              }), dT.badge && (0, mT.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, mT.jsx)(Jx.d, {
                  text: dT.badge.text
                })
              })]
            }),
            extra: (0, mT.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, mT.jsx)(YT.d, {
                name: "lock"
              })
            }),
            bar: (0, mT.jsx)(IG, {
              item: dT,
              state: hT(dT),
              currency: WT(dT)
            }),
            onClick: TT => {
              null === DT ? To(TT.currentTarget) : bT(rT.length - 1)
            }
          }, TT)
        })), Array.from({
          length: UT
        }, ((TT, wT) => (0, mT.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": kT.length + XT.length + wT,
          children: (0, mT.jsx)(YT.d, {
            name: "plus"
          })
        }, wT))), MT.dragging && lT && (0, mT.jsx)("span", {
          ref: MT.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: MT.dragging.x,
            top: MT.dragging.y
          },
          children: (0, mT.jsx)(nx, {
            item: wT[lT.categoryKey].items[lT.itemKey]
          })
        })]
      })
    }
    var yo = NT(2524);
    const ro = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up",
        luckyBlocks: "cube",
        recycle: "recycle"
      },
      xo = new Map([
        [yo.j, "shield-halved"],
        [yo.n, "gavel"],
        [yo.r, "hammer"]
      ]);

    function Yo(TT) {
      let {
        tabs: wT,
        labels: NT,
        named: dT,
        selectedCategoryKey: yT,
        selectCategory: rT,
        traderDot: VT,
        disabled: hT,
        editKey: WT,
        manageLobby: BT
      } = TT;
      const {
        t: FT
      } = (0, GT.G)();
      return (0, mT.jsxs)("nav", {
        className: xT()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: dT
        }),
        "data-pad-tabs": "2",
        children: [wT.map(((TT, wT) => {
          var GT;
          const {
            categoryKey: WT,
            tab: BT
          } = TT, FT = WT === yT, RT = NT[wT];
          return (0, mT.jsxs)(Iw.d, {
            level: 2,
            surface: "raised",
            as: "button",
            type: "button",
            className: xT()("BedwarsShopTab", {
              BedwarsShopTabSelected: FT
            }),
            "aria-label": dT ? void 0 : RT,
            title: dT ? void 0 : RT,
            "aria-pressed": FT,
            disabled: hT(TT),
            "data-pad-tab": !0,
            "data-pad-selected": FT ? "true" : void 0,
            "data-pad-default-focus": FT && (0, Ix.f)(WT) || void 0,
            onClick: () => {
              rT(WT)
            },
            children: [(0, mT.jsx)(YT.d, {
              name: null === BT ? null !== (GT = xo.get(WT)) && void 0 !== GT ? GT : "list" : ro[BT]
            }), dT && (0, mT.jsx)("span", {
              className: "BedwarsShopTabName",
              children: RT
            }), (0, nG.B)(BT) && !FT && VT && (0, mT.jsx)(oT.d, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, WT)
        })), WT && (0, mT.jsx)(Iw.d, {
          level: 2,
          surface: "raised",
          as: "button",
          type: "button",
          className: xT()("BedwarsShopTab", {
            BedwarsShopTabSelected: WT.editing
          }),
          "aria-label": FT(WT.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: FT(WT.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": WT.editing,
          disabled: WT.disabled,
          onClick: WT.toggle,
          children: (0, mT.jsx)(YT.d, {
            name: WT.editing ? "check" : "pen"
          })
        }), BT && (0, mT.jsx)(Iw.d, {
          level: 2,
          surface: "raised",
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": FT("lobbyManageEntry:manageLobby"),
          title: FT("lobbyManageEntry:manageLobby"),
          onClick: BT,
          "data-pad-destructive": !0,
          children: (0, mT.jsx)(YT.d, {
            name: "users-gear"
          })
        })]
      })
    }

    function Go(TT) {
      var wT;
      const NT = function(TT) {
          var wT;
          const NT = (0, nG.k)(TT).find((TT => {
              let {
                tab: wT
              } = TT;
              return "quickBuy" === wT
            })),
            dT = NT && (null === (wT = TT[NT.categoryKey].bedwars) || void 0 === wT ? void 0 : wT.quickBuy);
          return NT && dT ? {
            categoryKey: NT.categoryKey,
            ...dT
          } : null
        }(TT),
        [yT, rT] = (0, dT.useState)(null),
        xT = (0, dT.useRef)(yT);
      xT.current = yT;
      const YT = null === NT || void 0 === NT ? void 0 : NT.pins,
        GT = (0, dT.useRef)(YT);
      GT.current = YT;
      const [oT, VT] = (0, dT.useState)(null), hT = () => {
        var TT;
        const wT = xT.current;
        if (!wT) return null;
        const NT = null !== (TT = GT.current) && void 0 !== TT ? TT : wT.from;
        return JG(wT.pins, wT.from) || JG(wT.pins, NT) ? null : (kT.gameBridge.send("saveBedwarsQuickBuy", {
          pins: wT.pins
        }), NT)
      }, mT = () => {
        const TT = hT();
        TT && VT(TT), rT(null)
      }, WT = null !== NT;
      (0, dT.useEffect)((() => {
        !WT && xT.current && mT()
      }), [WT]), (0, dT.useEffect)((() => () => {
        hT()
      }), []);
      const BT = null !== oT && void 0 !== YT && JG(YT, oT);
      return oT && !BT && VT(null), {
        editable: NT,
        saving: BT,
        draft: null !== (wT = null === yT || void 0 === yT ? void 0 : yT.pins) && void 0 !== wT ? wT : null,
        setDraft: TT => {
          rT((wT => wT && {
            from: wT.from,
            pins: TT
          }))
        },
        start: () => {
          NT && rT({
            from: NT.pins,
            pins: [...NT.pins]
          })
        },
        finish: mT
      }
    }

    function oo(TT) {
      let {
        scrollerRef: wT
      } = TT;
      const NT = (0, dT.useRef)(null),
        yT = (0, dT.useRef)(null);
      (0, dT.useEffect)((() => {
        const TT = wT.current,
          dT = NT.current,
          rT = yT.current;
        if (!TT || !dT || !rT) return;
        const xT = () => {
          const wT = TT.clientHeight / Math.max(1, TT.scrollHeight);
          dT.classList.toggle("BedwarsShopScrollbarIdle", TT.scrollHeight - TT.clientHeight <= 1);
          const NT = Math.max(28, Math.round(dT.clientHeight * Math.min(1, wT))),
            yT = Math.max(1, TT.scrollHeight - TT.clientHeight);
          rT.style.height = `${NT}px`, rT.style.transform = `translateY(${Math.round((dT.clientHeight-NT)*TT.scrollTop/yT)}px)`
        };
        xT(), TT.addEventListener("scroll", xT, {
          passive: !0
        });
        const YT = new ResizeObserver(xT);
        return YT.observe(TT), TT.firstElementChild && YT.observe(TT.firstElementChild), () => {
          TT.removeEventListener("scroll", xT), YT.disconnect()
        }
      }), [wT]);
      return (0, mT.jsx)("div", {
        ref: NT,
        className: "BedwarsShopScrollbar",
        onPointerDown: TT => {
          const NT = wT.current,
            dT = yT.current;
          if (!NT || !dT || TT.target !== TT.currentTarget) return;
          const rT = TT.clientY < dT.getBoundingClientRect().top;
          NT.scrollBy({
            top: (rT ? -1 : 1) * NT.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, mT.jsx)(Iw.d, {
          level: 2,
          surface: "control",
          ref: yT,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: TT => {
            const dT = wT.current,
              rT = NT.current,
              xT = yT.current;
            if (!dT || !rT || !xT) return;
            TT.preventDefault(), TT.stopPropagation(), xT.setPointerCapture(TT.pointerId);
            const YT = TT.clientY,
              GT = dT.scrollTop,
              oT = (dT.scrollHeight - dT.clientHeight) / Math.max(1, rT.clientHeight - xT.offsetHeight),
              VT = TT => {
                dT.scrollTop = GT + (TT.clientY - YT) * oT
              },
              hT = () => {
                xT.removeEventListener("pointermove", VT), xT.removeEventListener("pointerup", hT), xT.removeEventListener("pointercancel", hT)
              };
            xT.addEventListener("pointermove", VT), xT.addEventListener("pointerup", hT), xT.addEventListener("pointercancel", hT)
          }
        })
      })
    }
    var Vo = NT(37398),
      ho = NT(4404),
      mo = NT(37395);

    function Wo(TT) {
      let {
        currencyAmounts: wT,
        fx: NT,
        onFxEnd: dT
      } = TT;
      return (0, mT.jsx)("div", {
        className: "BedwarsShopWallet",
        children: wT && Bo(Object.keys(wT)).map((TT => {
          const yT = wT[TT];
          return yT.hidden ? null : (0, mT.jsx)(Fo, {
            currency: TT,
            info: yT,
            fx: NT.filter((wT => wT.currency === TT)),
            onFxEnd: dT
          }, TT)
        }))
      })
    }

    function Bo(TT) {
      const wT = TT => {
        const wT = mo.d.indexOf(TT);
        return -1 === wT ? mo.d.length : wT
      };
      return [...TT].sort(((TT, NT) => wT(TT) - wT(NT)))
    }

    function Fo(TT) {
      var wT;
      let {
        currency: NT,
        info: yT,
        fx: rT,
        onFxEnd: YT
      } = TT;
      const GT = (0, dT.useRef)(null),
        oT = (0, dT.useRef)(null);
      (0, ho.i)(NT, oT);
      const VT = (0, ho.l)(NT, yT.amount),
        hT = null === (wT = rT.findLast((TT => null === TT.amount))) || void 0 === wT ? void 0 : wT.id;
      return (0, dT.useEffect)((() => {
        var TT;
        void 0 !== hT && (null === (TT = GT.current) || void 0 === TT || TT.animate([{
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
      }), [hT]), (0, mT.jsxs)(Iw.d, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: GT,
        className: xT()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === VT
        }),
        title: NT,
        children: [(0, mT.jsx)(gG, {
          currency: yT,
          className: "BedwarsShopChipIcon",
          iconRef: oT
        }), (0, mT.jsx)("b", {
          children: (0, Vo.d)(VT, 4)
        }), rT.map((TT => (0, mT.jsx)("i", {
          className: null === TT.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            YT(TT.id)
          },
          children: null !== TT.amount && `-${TT.amount}`
        }, TT.id)))]
      })
    }
    const Ro = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDivShop", "EverythingMenuBody"];
    let So = !1;

    function Ao() {
      return !So
    }
    const Do = ["upgrades", "luckyUpgrades"],
      Mo = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function uo(TT) {
      var wT, NT, yT;
      const {
        shopInfo: rT,
        selectedCategoryKey: YT,
        selectCategory: oT,
        canAfford: VT,
        currencyAmounts: hT,
        awaitingPurchase: WT,
        message: BT,
        renderCategoryRows: FT,
        manageLobby: RT
      } = TT, {
        t: ST
      } = (0, GT.G)(), {
        isTouchScreen: AT
      } = (0, eT.i)(["isTouchScreen"]), DT = !0 === (null === (wT = (0, OG.e)()) || void 0 === wT ? void 0 : wT.goldDot), MT = (0, dT.useContext)(aG), uT = (0, od.p)(nG.i), fT = (0, nG.e)(rT, uT), {
        rows: kT,
        scrolls: XT
      } = (0, nG.F)(rT, fT), UT = (0, dT.useRef)(null), lT = (0, dT.useRef)(0), [bT, gT] = (0, dT.useState)(null), [LT, ET] = (0, dT.useState)([]), [iT, cT] = (0, dT.useState)([]), KT = Go(rT), jT = KT.draft, PT = (0, nG.k)(rT), qT = (0, dT.useRef)(null), zT = PT.map((TT => {
        var wT;
        let {
          categoryKey: NT,
          tab: dT
        } = TT;
        return ST(null === dT ? null !== (wT = rT[NT].customTitle) && void 0 !== wT ? wT : NT : `bedwarsShop:${dT}`)
      })), sT = function(TT, wT) {
        const [NT, yT] = (0, dT.useState)(""), [rT, xT] = (0, dT.useState)("measureIcons"), YT = (0, dT.useRef)(0);
        return (0, dT.useLayoutEffect)((() => {
          const wT = TT.current,
            NT = null === wT || void 0 === wT ? void 0 : wT.querySelector(".BedwarsShopWallet");
          if (!wT || !NT) return;
          const dT = new ResizeObserver((() => {
            yT(`${wT.offsetWidth}:${NT.offsetWidth}`)
          }));
          return dT.observe(wT), dT.observe(NT), () => {
            dT.disconnect()
          }
        }), [TT]), (0, dT.useLayoutEffect)((() => {
          xT("measureIcons")
        }), [NT, wT]), (0, dT.useLayoutEffect)((() => {
          const wT = TT.current;
          wT && 0 !== wT.offsetWidth && ("measureIcons" === rT ? (YT.current = wT.offsetHeight, xT("measureNames")) : "measureNames" === rT && xT(wT.offsetHeight > YT.current || wT.scrollWidth > wT.clientWidth + 1 ? "icons" : "names"))
        }), [rT, NT, TT]), "names" === rT || "measureNames" === rT
      }(qT, [...zT, RT && "manageLobby", KT.editable && "editQuickBuy", jT && "editing"].join()), aT = null === (NT = PT.find((TT => TT.categoryKey === YT))) || void 0 === NT ? void 0 : NT.tab, pT = (0, nG.y)(null !== aT && void 0 !== aT ? aT : null), nT = rT[YT].items, vT = (0, nG.o)(nT), JT = (0, nG.L)(nT), OT = (0, nG.O)(rT, YT, uT), CT = TT => VT(TT, (0, qx.d)(TT, null)), ZT = TT => TT.currency ? null === hT || void 0 === hT ? void 0 : hT[TT.currency] : void 0, IT = (0, dT.useRef)({
        props: TT,
        items: nT,
        selectedTab: aT
      });
      IT.current = {
        props: TT,
        items: nT,
        selectedTab: aT
      }, (0, dT.useEffect)((() => {
        var TT;
        null === (TT = UT.current) || void 0 === TT || TT.scrollTo({
          top: 0
        }), gT(null)
      }), [YT]), (0, pG.e)((TT => !AT && Mo.includes(TT.code) && !TT.ctrlKey && !TT.altKey && !TT.metaKey && !(0, sG.isTypingInInput)()), (TT => {
        var wT, NT;
        (TT.stopPropagation(), TT.repeat) || (null === (wT = UT.current) || void 0 === wT || null === (NT = wT.querySelector(`.BedwarsTile[data-key-code="${TT.code}"]`)) || void 0 === NT || NT.click())
      }));
      const tT = TT => {
          ET((wT => [...wT, TT]))
        },
        QT = {
          attempt: (TT, wT, NT) => {
            const {
              props: dT,
              items: yT,
              selectedTab: rT
            } = IT.current, xT = yT[TT];
            if (!xT) return !1;
            if (NT && dT.awaitingPurchase) return !0;
            const YT = (0, qx.d)(xT, null),
              GT = (0, nG.N)(xT, dT.canAfford(xT, YT));
            if ("buy" !== GT) return wT.animate([{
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
            }), "short" === GT && xT.currency && tT({
              id: lT.current++,
              currency: xT.currency,
              amount: null
            }), !1;
            dT.buy(TT, xT), wT.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), xT.currency && YT > 0 && tT({
              id: lT.current++,
              currency: xT.currency,
              amount: YT
            });
            const oT = wT.querySelector(".BedwarsTileArtBox");
            if (oT && rT && !Do.includes(rT)) {
              const TT = oT.getBoundingClientRect(),
                wT = {
                  id: lT.current++,
                  item: xT,
                  left: TT.left,
                  top: TT.top,
                  size: TT.width,
                  drop: window.innerHeight - TT.top
                };
              cT((TT => [...TT, wT]))
            }
            return !0
          },
          showTip: (TT, wT) => {
            if (null === TT || null === wT) return void gT(null);
            const NT = wT.getBoundingClientRect();
            gT({
              itemKey: TT,
              left: NT.left + NT.width / 2,
              top: NT.top,
              bottom: NT.bottom
            })
          }
        },
        HT = (TT, wT, NT) => {
          var dT;
          const yT = nT[wT];
          return (0, mT.jsx)(HG, {
            itemKey: wT,
            keyCode: null !== (dT = Mo[NT]) && void 0 !== dT ? dT : null,
            touch: AT,
            item: yT,
            state: (0, nG.N)(yT, CT(yT)),
            currency: ZT(yT),
            waiting: WT,
            actions: QT
          }, TT)
        },
        Tw = KT.editable,
        ww = Tw && {
          editing: null !== jT,
          disabled: KT.saving,
          toggle: () => {
            null === jT ? KT.start() : KT.finish(), oT(Tw.categoryKey)
          }
        },
        Nw = bT ? nT[bT.itemKey] : void 0;
      ! function(TT, wT) {
        const NT = (0, dT.useRef)(TT);
        NT.current = TT, (0, dT.useEffect)((() => {
          const TT = () => {
            So = NT.current, wT(null)
          };
          return window.addEventListener("pointerdown", TT, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", TT, {
              capture: !0
            }), So = !1
          }
        }), [wT])
      }(void 0 !== Nw, gT);
      const dw = {
        "--bwRows": kT,
        "--bwCols": fT.columns,
        "--bwTileMinW": `${fT.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, mT.jsxs)("div", {
        className: xT()("BedwarsShopHost", {
          BedwarsShopTouch: AT,
          BedwarsShopScrolls: XT,
          BedwarsShopFullTiles: fT.fullTiles
        }),
        style: dw,
        children: [(0, mT.jsxs)(Iw.d, {
          level: 3,
          surface: "panel",
          className: xT()("BedwarsShop", {
            BedwarsShopEditing: jT
          }),
          children: [(0, mT.jsx)("div", {
            ref: MT,
            className: "BedwarsShopClose"
          }), (0, mT.jsxs)("header", {
            ref: qT,
            className: "BedwarsShopHead",
            children: [(0, mT.jsx)(Yo, {
              tabs: PT,
              labels: zT,
              named: sT,
              selectedCategoryKey: YT,
              selectCategory: oT,
              traderDot: DT,
              disabled: TT => {
                let {
                  categoryKey: wT,
                  tab: NT
                } = TT;
                return null !== jT && ! function(TT, wT) {
                  return "quickBuy" === TT || Object.values(wT).some((TT => {
                    var wT;
                    return void 0 !== (null === (wT = TT.bedwars) || void 0 === wT ? void 0 : wT.pin)
                  }))
                }(NT, rT[wT].items)
              },
              editKey: ww,
              manageLobby: RT
            }), jT && Tw && ww && (0, mT.jsx)(CG, {
              count: jT.length,
              max: Tw.maxPins,
              canReset: !JG(jT, Tw.defaults),
              onReset: () => {
                KT.setDraft([...Tw.defaults])
              },
              onDone: ww.toggle
            }), !jT && (0, mT.jsx)(Wo, {
              currencyAmounts: hT,
              fx: LT,
              onFxEnd: TT => {
                ET((wT => wT.filter((wT => wT.id !== TT))))
              }
            })]
          }), (0, mT.jsxs)(Iw.d, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            children: [(0, mT.jsx)("div", {
              ref: UT,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                gT(null)
              },
              children: (0, mT.jsxs)("div", {
                className: xT()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, nG.t)(nT)
                }),
                children: [pT && (0, mT.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: FT()
                }), vT.length > 0 && (0, mT.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": vT.length
                  },
                  children: vT.map(((TT, wT) => {
                    let {
                      stat: NT,
                      itemKey: dT
                    } = TT;
                    return HT(NT, dT, wT)
                  }))
                }), jT && Tw && !pT && (0, mT.jsx)(No, {
                  shopInfo: rT,
                  categoryKey: YT,
                  editable: Tw,
                  draft: jT,
                  setDraft: KT.setDraft,
                  touch: AT,
                  tileStateOf: TT => (0, nG.N)(TT, CT(TT)),
                  currencyOf: ZT,
                  keyCodes: Mo
                }, YT), !jT && !pT && (0, mT.jsx)("div", {
                  className: xT()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== OT
                  }),
                  style: null === OT ? void 0 : {
                    "--bwGridRows": OT
                  },
                  children: JT.map(((TT, wT) => HT(TT, TT, vT.length + wT)))
                })]
              })
            }), (0, mT.jsx)(oo, {
              scrollerRef: UT
            })]
          }), BT]
        }), bT && Nw && (0, mT.jsxs)(Iw.d, {
          level: 3,
          surface: "page",
          className: xT()("BedwarsShopTip", {
            BedwarsShopTipBelow: bT.top < 120
          }),
          style: {
            "--bwTipX": `${bT.left}px`,
            top: bT.top < 120 ? bT.bottom : bT.top
          },
          children: [(0, mT.jsx)("b", {
            children: (0, mT.jsx)(Jx.d, {
              text: null !== (yT = Nw.customTitle) && void 0 !== yT ? yT : bT.itemKey
            })
          }), (0, mT.jsx)(Jx.d, {
            text: Nw.description
          })]
        }), iT.map((TT => (0, mT.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: TT.left,
            top: TT.top,
            width: TT.size,
            height: TT.size,
            "--bwDrop": `${TT.drop}px`
          },
          onAnimationEnd: () => {
            cT((wT => wT.filter((wT => wT.id !== TT.id))))
          },
          children: TT.item.image && (0, mT.jsx)(nx, {
            item: TT.item
          })
        }, TT.id)))]
      })
    }

    function fo(TT) {
      let {
        currency: wT,
        info: NT,
        smaller: yT,
        show: rT
      } = TT;
      const YT = (0, dT.useRef)(null);
      (0, ho.i)(wT, YT, rT);
      const GT = (0, ho.l)(wT, NT.amount);
      return (0, mT.jsxs)("div", {
        className: xT()("ShopCurrencyDiv", {
          SmallText: yT
        }),
        children: [(0, mT.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, mT.jsx)("div", {
            ref: YT,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: NT.iconColour
            },
            children: (0, mT.jsx)(bG, {
              iconName: NT.icon
            })
          }), "\xa0", (0, Vo.d)(GT, 6)]
        }), void 0 !== NT.subtext && NT.subtext.length > 0 && (0, mT.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, mT.jsx)(Jx.d, {
            text: NT.subtext
          })
        })]
      })
    }
    class ko {
      constructor(TT) {
        this.info = TT
      }
      static fromShopInfo(TT) {
        const wT = {};
        for (const NT in TT) {
          const dT = !0 === TT[NT].redDot && !0 !== TT[NT].forceRemoveRedDot;
          wT[NT] = {
            redDot: dT,
            items: {}
          };
          for (const yT in TT[NT].items) {
            const dT = TT[NT].items[yT],
              rT = !0 === dT.redDot && !0 !== dT.forceRemoveRedDot;
            wT[NT].items[yT] = {
              redDot: rT
            }
          }
        }
        return new ko(wT)
      }
      anyCategoryHasRedDots() {
        for (const TT in this.info)
          if (this.categoryHasRedDot(TT)) return !0;
        return !1
      }
      doesCategoryExist(TT) {
        return !(0, rd.s)(this.info[TT])
      }
      categoryHasRedDot(TT) {
        return !0 === this.info[TT].redDot
      }
      updateCategoryRedDot(TT, wT) {
        this.info[TT].redDot = wT
      }
      doesItemExist(TT, wT) {
        return this.doesCategoryExist(TT) && !(0, rd.s)(this.info[TT].items[wT])
      }
      itemHasRedDot(TT, wT) {
        return !0 === this.info[TT].items[wT].redDot
      }
      updateItemRedDot(TT, wT, NT) {
        this.info[TT].items[wT].redDot = NT
      }
      shallowCopy() {
        return new ko(this.info)
      }
    }

    function Xo(TT, wT) {
      return `${TT}\x1f${wT}`
    }

    function Uo(TT, wT, NT) {
      const dT = ko.fromShopInfo(TT);
      for (const YT in TT) {
        var yT;
        if (NT.doesCategoryExist(YT)) {
          (null === (yT = wT[YT]) || void 0 === yT ? void 0 : yT.redDot) === TT[YT].redDot && dT.updateCategoryRedDot(YT, NT.categoryHasRedDot(YT));
          for (const yT in TT[YT].items) {
            var rT, xT;
            NT.doesItemExist(YT, yT) && ((null === (rT = wT[YT]) || void 0 === rT || null === (xT = rT.items[yT]) || void 0 === xT ? void 0 : xT.redDot) === TT[YT].items[yT].redDot && dT.updateItemRedDot(YT, yT, NT.itemHasRedDot(YT, yT)))
          }
        }
      }
      return dT
    }

    function bo(TT, wT, NT, dT, yT) {
      if (null !== wT && !dT) return wT;
      if (null === NT || !TT[NT] || yT && !dT) {
        const wT = (0, nG.s)(TT);
        return wT.length > 0 ? wT[0] : null
      }
      return NT
    }

    function go(TT, wT, NT) {
      if ((0, rd.s)(TT) || 0 === Object.keys(TT).length) return {
        shopInfo: {},
        redDotInfo: ko.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: dT,
        autoSelectCategory: yT
      } = function(TT) {
        const wT = KT.siteUsedData[KT.siteUsed].adConfig.showRewardedAds,
          NT = {};
        let dT = null;
        for (const yT in TT) {
          const rT = TT[yT],
            xT = {};
          let YT = !1;
          for (const TT in rT.items) {
            const NT = rT.items[TT];
            (0, qx.m)(NT, wT) && (xT[TT] = NT, YT = !0)
          }
          YT && (NT[yT] = {
            ...rT,
            items: xT
          }, !0 === rT.autoSelectCategory && (dT = yT))
        }
        return {
          shopInfo: NT,
          autoSelectCategory: dT
        }
      }(TT);
      return {
        shopInfo: dT,
        redDotInfo: Uo(dT, wT.shopInfo, wT.redDotInfo),
        selectedCategoryKey: bo(dT, yT, wT.selectedCategoryKey, NT, (0, nG.x)(dT) && !(0, nG.x)(wT.shopInfo))
      }
    }

    function eo(TT, wT, NT, dT, yT) {
      const rT = {},
        xT = (TT, wT, xT, YT) => {
          var GT, oT;
          const VT = Xo(TT, wT),
            hT = null !== (GT = NT[VT]) && void 0 !== GT ? GT : NT[wT];
          if (null !== (oT = YT.userInput) && void 0 !== oT && oT.type) switch (YT.userInput.type) {
            case "dropdown": {
              var mT;
              const TT = !hT || !YT.userInput.dropdownOptions.some((TT => (0, qx.h)(TT) === hT)),
                wT = YT.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === xT || void 0 === xT || null === (mT = xT.userInput) || void 0 === mT ? void 0 : mT.type) || JSON.stringify(xT.userInput.dropdownOptions) !== JSON.stringify(YT.userInput.dropdownOptions)),
                NT = YT.userInput,
                dT = !(0, rd.s)(NT.initialValue) && NT.dropdownOptions.some((TT => (0, qx.h)(TT) === NT.initialValue));
              var WT;
              if (TT || wT)
                if (dT) rT[VT] = null !== (WT = YT.userInput.initialValue) && void 0 !== WT ? WT : null;
                else YT.userInput.dropdownOptions.length > 0 ? rT[VT] = (0, qx.h)(YT.userInput.dropdownOptions[0]) : rT[VT] = null;
              else rT[VT] = hT;
              return
            }
            case "text":
            case "number":
              var BT, FT, RT;
              if ((null === xT || void 0 === xT ? void 0 : xT.userInput) !== YT.userInput) rT[VT] = null !== (BT = null !== (FT = YT.userInput.initialValue) && void 0 !== FT ? FT : hT) && void 0 !== BT ? BT : "";
              else rT[VT] = null !== (RT = null !== hT && void 0 !== hT ? hT : YT.userInput.initialValue) && void 0 !== RT ? RT : "";
              return;
            case "color":
              var ST, AT, DT;
              if ((null === xT || void 0 === xT ? void 0 : xT.userInput) !== YT.userInput) rT[VT] = null !== (ST = null !== (AT = YT.userInput.initialValue) && void 0 !== AT ? AT : hT) && void 0 !== ST ? ST : "#000000";
              else rT[VT] = null !== (DT = null !== hT && void 0 !== hT ? hT : YT.userInput.initialValue) && void 0 !== DT ? DT : "#000000";
              return;
            case "player": {
              const TT = (0, qx.i)(dT, yT, YT.userInput);
              return void(hT && TT.includes(hT) ? rT[VT] = hT : rT[VT] = TT.length > 0 ? TT[0] : null)
            }
          }
        };
      for (const GT in TT)
        for (const NT in TT[GT].items) {
          var YT;
          const dT = TT[GT].items[NT];
          xT(GT, NT, null === (YT = wT[GT]) || void 0 === YT ? void 0 : YT.items[NT], dT)
        }
      return rT
    }
    const Lo = (0, dT.memo)((function(TT) {
      let {
        show: wT
      } = TT;
      const NT = (0, XN.i)("players", Ko),
        yT = (0, XN.i)("players", jo),
        rT = (0, tx.e)(),
        [YT, GT] = (0, dT.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: ko.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        hT = (0, dT.useRef)(""),
        WT = (0, dT.useRef)(null),
        FT = (0, dT.useRef)(0),
        RT = (0, dT.useRef)(void 0),
        ST = (0, dT.useRef)(null),
        AT = (0, dT.useRef)(YT),
        DT = (0, dT.useRef)(null),
        uT = (0, dT.useRef)(!1),
        fT = YT.redDotInfo.anyCategoryHasRedDots(),
        [XT, UT] = (0, dT.useState)(null),
        lT = (0, dT.useRef)(!1);
      let bT = !1,
        gT = 0,
        LT = 0;
      if (YT.currencyAmounts) {
        for (const TT in YT.currencyAmounts) {
          var ET;
          const wT = YT.currencyAmounts[TT];
          wT.hidden || (gT++, (null === (ET = wT.subtext) || void 0 === ET ? void 0 : ET.length) > 0 && LT++)
        }
        bT = gT + LT > 4
      }(0, dT.useEffect)((() => {
        xd.h.Xh("showShopIconRedDot", fT, !0)
      }), [fT]), (0, dT.useEffect)((() => {
        kT.gameBridge.send("setShopOpen", wT), wT || (clearTimeout(RT.current), GT((TT => TT.awaitingPurchase ? {
          ...TT,
          awaitingPurchase: !1
        } : TT)))
      }), [wT]), (0, dT.useEffect)((() => () => {
        kT.gameBridge.send("setShopOpen", !1), clearTimeout(RT.current)
      }), []), (0, dT.useEffect)((() => {
        var TT;
        AT.current = YT, (0, OG.b)((null !== (TT = DT.current) && void 0 !== TT ? TT : YT).shopInfo, YT.currencyAmounts)
      }), [YT]), (0, dT.useEffect)((() => {
        if (null === XT) return;
        return (0, Zx.c)("pointerdown", (TT => {
          const wT = TT.target;
          null !== wT && void 0 !== wT && wT.closest(".ShopItem") || UT(null)
        }))
      }), [XT]);
      const iT = TT => {
          GT((wT => ({
            ...wT,
            ...TT
          })))
        },
        cT = TT => {
          var wT;
          clearTimeout(null === (wT = YT.onBoughtInfo) || void 0 === wT ? void 0 : wT.timeout);
          const NT = setTimeout((() => {
            iT({
              onBoughtInfo: null
            })
          }), Hx.c);
          hT.current = TT, iT({
            onBoughtInfo: {
              text: TT,
              timeout: NT,
              categoryKey: WT.current
            }
          })
        },
        KT = TT => {
          const wT = go(TT, YT, !0);
          return (0 === Object.keys(wT.shopInfo).length || uT.current && !(0, nG.x)(wT.shopInfo)) && eT.b.set({
            openEverythingMenuName: null
          }), {
            ...wT,
            userInputsPerItem: eo(wT.shopInfo, YT.shopInfo, YT.userInputsPerItem, NT, yT)
          }
        },
        jT = () => {
          var TT;
          return null !== (TT = DT.current) && void 0 !== TT ? TT : YT
        },
        PT = TT => {
          const wT = jT(),
            NT = go(TT, wT, !1);
          DT.current = NT, (0, OG.b)(NT.shopInfo, AT.current.currencyAmounts);
          const dT = NT.redDotInfo.anyCategoryHasRedDots();
          dT !== wT.redDotInfo.anyCategoryHasRedDots() && xd.h.Xh("showShopIconRedDot", dT, !0)
        },
        qT = () => {
          const TT = DT.current;
          null !== TT && (DT.current = null, GT((wT => {
            const dT = eo(TT.shopInfo, wT.shopInfo, wT.userInputsPerItem, NT, yT);
            return {
              ...wT,
              ...TT,
              userInputsPerItem: dT
            }
          })))
        },
        zT = (TT, wT, NT) => {
          const dT = YT.selectedCategoryKey,
            yT = Xo(dT, TT),
            rT = null !== NT && void 0 !== NT ? NT : YT.userInputsPerItem[yT],
            xT = {
              categoryKey: dT,
              itemKey: TT,
              userInput: rT
            };
          if (WT.current = dT, wT.isRewardedAd) {
            if (Date.now() - FT.current < 5e3) return;
            (0, rN.mb)((() => {
              var NT, dT, rT;
              console.log("bought rewarded ad");
              const YT = DT.current,
                GT = (null !== YT && void 0 !== YT ? YT : AT.current).shopInfo,
                oT = xT.categoryKey ? null === (NT = GT[xT.categoryKey]) || void 0 === NT ? void 0 : NT.items[TT] : null;
              if (!oT || !oT.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (dT = wT.userInput) || void 0 === dT ? void 0 : dT.type) === (null === oT || void 0 === oT || null === (rT = oT.userInput) || void 0 === rT ? void 0 : rT.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: VT,
                userInputsPerItem: hT
              } = AT.current, mT = pT.current;
              xT.userInput = (null === YT ? hT : eo(YT.shopInfo, VT, hT, mT.playerIds, mT.localPlayerId))[yT], kT.gameBridge.send("buyShopItem", xT), wT.onBoughtMessage && cT(wT.onBoughtMessage)
            })), FT.current = Date.now()
          } else {
            kT.gameBridge.send("buyShopItem", xT), iT({
              awaitingPurchase: !0
            }), clearTimeout(RT.current), RT.current = setTimeout((() => {
              ST.current = null, iT({
                awaitingPurchase: !1
              })
            }), 1e3);
            const TT = (0, qx.d)(wT, rT);
            if (ST.current = null, !isNaN(TT) && (0, Hx.h)(YT.currencyAmounts, wT.currency)) {
              0 !== TT && (ST.current = {
                currency: wT.currency,
                amountBefore: YT.currencyAmounts[wT.currency].amount
              });
              const NT = {
                ...YT.currencyAmounts
              };
              NT[wT.currency].amount -= TT, iT({
                currencyAmounts: NT
              })
            }
            wT.onBoughtMessage && cT(wT.onBoughtMessage)
          }
        },
        sT = (TT, wT) => {
          if (null === wT || !TT.shopInfo[wT]) return TT;
          let NT = TT.redDotInfo;
          return NT.categoryHasRedDot(wT) && (NT.updateCategoryRedDot(wT, !1), NT = NT.shallowCopy()), {
            ...TT,
            selectedCategoryKey: wT,
            redDotInfo: NT
          }
        },
        aT = TT => {
          qT(), GT((wT => sT(wT, TT)))
        };
      (0, cN.i)(Ix.k, (() => {
        qT(), GT((TT => {
          const wT = (0, Ix.n)((0, nG.s)(TT.shopInfo), TT.selectedCategoryKey, (wT => (0, Ix.h)(TT.shopInfo[wT].items)));
          return wT === TT.selectedCategoryKey ? TT : sT(TT, wT)
        }))
      })), (0, cN.i)("showShopFromServer", (TT => {
        let {
          toggle: NT,
          gT: dT
        } = TT;
        const yT = 0 !== Object.keys(jT().shopInfo).length;
        dT && aT(dT), !yT || NT && wT ? eT.b.set({
          openEverythingMenuName: null
        }) : eT.b.set({
          openEverythingMenuName: xN.i.SHOP
        })
      })), (0, cN.i)(Hx.k, (TT => {
        aT(TT), eT.b.set({
          openEverythingMenuName: xN.i.SHOP
        })
      })), (0, cN.i)("closeShopOnDamaged", (() => {
        wT && eT.b.set({
          openEverythingMenuName: null
        })
      })), (0, cN.i)("overShopInfo", (TT => {
        cT(TT)
      })), (0, MT.h)("currencyAmounts", (TT => {
        var wT;
        const NT = ST.current;
        NT && (null === TT || void 0 === TT || null === (wT = TT[NT.currency]) || void 0 === wT ? void 0 : wT.amount) === NT.amountBefore ? iT({
          currencyAmounts: TT
        }) : (ST.current = null, iT({
          currencyAmounts: TT,
          awaitingPurchase: !1
        }))
      })), (0, MT.h)("shopInfo", (TT => {
        wT ? iT({
          ...KT(TT),
          awaitingPurchase: !1
        }) : PT(TT)
      })), (0, dT.useLayoutEffect)((() => {
        wT && (uT.current = (0, nG.x)(jT().shopInfo), qT())
      }), [wT]);
      const pT = (0, dT.useRef)({
        playerIds: NT,
        localPlayerId: yT
      });
      (0, dT.useEffect)((() => {
        pT.current.playerIds === NT && pT.current.localPlayerId === yT || (pT.current = {
          playerIds: NT,
          localPlayerId: yT
        }, wT ? GT((TT => {
          const wT = KT(TT.shopInfo);
          return {
            ...TT,
            ...wT
          }
        })) : PT(jT().shopInfo))
      }), [NT, yT]);
      const nT = YT.selectedCategoryKey,
        vT = (0, NG.e)(),
        JT = (TT, wT) => (0, Hx.g)(YT.currencyAmounts, TT, wT),
        OT = (TT, wT) => {
          var NT, dT, yT;
          const rT = Xo(nT, TT),
            GT = YT.shopInfo[nT].items[TT],
            hT = vT ? GT : function(TT) {
              var wT, NT, dT, yT, rT;
              const xT = TT.ifHyperRankUnsold;
              if (!xT) return TT;
              return {
                ...TT,
                canBuy: null !== (wT = xT.canBuy) && void 0 !== wT ? wT : TT.canBuy,
                buyButtonText: null !== (NT = xT.buyButtonText) && void 0 !== NT ? NT : TT.buyButtonText,
                customTitle: null !== (dT = xT.customTitle) && void 0 !== dT ? dT : TT.customTitle,
                description: null !== (yT = xT.description) && void 0 !== yT ? yT : TT.description,
                hidden: null !== (rT = xT.hidden) && void 0 !== rT ? rT : TT.hidden
              }
            }(GT);
          if (hT.hidden) return null;
          const WT = YT.userInputsPerItem[rT],
            BT = (0, qx.d)(hT, WT),
            FT = JT(hT, BT),
            RT = hT.enchant,
            ST = RT ? (0, CT.Db)(null !== (NT = hT.customTitle) && void 0 !== NT ? NT : TT, {
              colour: CT.xb[RT.tier]
            }) : null !== (dT = hT.customTitle) && void 0 !== dT ? dT : TT,
            AT = wT => {
              const NT = null !== wT && void 0 !== wT ? wT : WT,
                dT = void 0 !== wT ? (0, qx.d)(hT, wT) : BT;
              JT(hT, dT) && null !== NT && zT(TT, hT, wT);
              let yT = YT.redDotInfo;
              yT.itemHasRedDot(nT, TT) && (yT.updateItemRedDot(nT, TT, !1), yT = yT.shallowCopy()), iT({
                redDotInfo: yT
              })
            };
          return hT.hyperRankOffer && !hT.userInput ? (0, mT.jsx)(Ox.c, {
            title: ST,
            buttonText: hT.buyButtonText,
            onClick: () => {
              AT()
            }
          }, rT) : (0, mT.jsxs)(Iw.d, {
            level: 3,
            size: "medium",
            interactive: !hT.userInput && FT,
            className: xT()("ShopItem", {
              ShopItemNoInput: !hT.userInput,
              ShopItemNoInputCanBuy: !hT.userInput && FT,
              ShopItemNoInputSelected: hT.isSelected,
              ShopItemEnchant: !!RT
            }),
            "data-pad-focusable": !hT.userInput || void 0,
            "data-pad-unavailable": !hT.userInput && !FT || void 0,
            "data-pad-repeat": null !== (yT = (0, Ix.d)(hT)) && void 0 !== yT ? yT : void 0,
            "data-pad-repeat-wait": YT.awaitingPurchase || void 0,
            onClick: () => {
              if (RT && lT.current) {
                if (XT !== rT) return void UT(rT);
                UT(null)
              }
              hT.userInput || AT()
            },
            onPointerDown: TT => {
              RT && (lT.current = (0, sx.q)(TT))
            },
            onPointerEnter: TT => {
              RT && !(0, sx.q)(TT) && UT(rT)
            },
            onPointerLeave: TT => {
              RT && !(0, sx.q)(TT) && UT((TT => TT === rT ? null : TT))
            },
            style: {
              zIndex: Object.keys(YT.shopInfo[nT].items).length - wT
            },
            children: [YT.redDotInfo.itemHasRedDot(nT, TT) && (0, mT.jsx)(oT.d, {
              top: "-6px",
              right: "-6px"
            }), hT.badge && (0, mT.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, mT.jsx)("div", {
                className: xT()("ShopBadgeMain", hT.badge.type),
                children: (0, mT.jsx)(Jx.d, {
                  text: hT.badge.text
                })
              })
            }), (0, mT.jsx)("div", {
              className: "ShopItemLeft",
              children: hT.image && (0, mT.jsx)(nx, {
                item: hT,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, mT.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, mT.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, mT.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, mT.jsx)(Jx.d, {
                    text: ST
                  })
                }), (0, mT.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, mT.jsx)(Jx.d, {
                    text: hT.description
                  })
                })]
              }), hT.userInput && (0, mT.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: TT => {
                  TT.stopPropagation()
                },
                children: [(0, mT.jsx)(io, {
                  item: hT,
                  currInput: WT,
                  updateInput: wT => {
                    ((TT, wT, NT) => {
                      const dT = Xo(TT, wT),
                        yT = {
                          ...YT.userInputsPerItem
                        };
                      yT[dT] = NT, iT({
                        userInputsPerItem: yT
                      })
                    })(nT, TT, wT)
                  },
                  onSubmit: TT => {
                    AT(TT)
                  }
                }), ("dropdown" !== hT.userInput.type || !hT.userInput.autoSubmit) && (0, mT.jsx)(VT.f, {
                  className: "ItemCostButton",
                  disabled: !FT && null !== WT,
                  onClick: () => {
                    AT()
                  },
                  children: (0, mT.jsx)(Eo, {
                    item: hT,
                    cost: BT,
                    currencyAmounts: YT.currencyAmounts
                  })
                })]
              })]
            }), !hT.userInput && (0, mT.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, mT.jsx)(Eo, {
                item: hT,
                cost: BT,
                currencyAmounts: YT.currencyAmounts
              })
            }), RT && XT === rT && (0, mT.jsxs)(Iw.d, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, mT.jsx)(Jx.d, {
                text: ST
              }), (0, mT.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, mT.jsx)(Jx.d, {
                  text: (0, zx.b)("", RT.enchantments, RT.enchantmentData)
                })
              })]
            })]
          }, rT)
        },
        ZT = function(TT) {
          for (const wT in TT)
            if (TT[wT].smp) return !0;
          return !1
        }(YT.shopInfo),
        IT = SY(YT.shopInfo, nT),
        tT = function(TT, wT) {
          var NT;
          return !!wT && !(null === (NT = TT[wT]) || void 0 === NT || !NT.loadout)
        }(YT.shopInfo, nT),
        QT = () => {
          (0, Qx.g)({
            page: (0, Qx.d)(),
            source: "shop"
          })
        },
        HT = (0, nG.x)(YT.shopInfo),
        Tw = HT && wT,
        ww = () => {
          var TT, NT;
          return (0, mT.jsxs)(mT.Fragment, {
            children: [(null === (TT = YT.shopInfo[nT]) || void 0 === TT ? void 0 : TT.description) && (0, mT.jsx)(Iw.d, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, mT.jsx)(Jx.d, {
                text: YT.shopInfo[nT].description
              })
            }), wT && (0, mT.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, Hx.m)(null === (NT = YT.shopInfo[nT]) || void 0 === NT ? void 0 : NT.items).map(((TT, wT) => OT(TT, wT)))
            })]
          })
        },
        Nw = (0, mT.jsx)("div", {
          className: xT()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== YT.onBoughtInfo
          }),
          children: (0, mT.jsx)(Jx.d, {
            text: hT.current
          })
        });
      return (0, mT.jsxs)(jx.e, {
        className: xT()("Menu ShopBody", {
          ShopBodyBedwars: Tw
        }),
        show: wT,
        children: [Tw && YT.shopInfo[nT] && (0, mT.jsx)(uo, {
          shopInfo: YT.shopInfo,
          selectedCategoryKey: nT,
          selectCategory: aT,
          buy: zT,
          canAfford: JT,
          currencyAmounts: YT.currencyAmounts,
          awaitingPurchase: YT.awaitingPurchase,
          message: Nw,
          renderCategoryRows: ww,
          manageLobby: rT ? QT : null
        }), 0 !== Object.keys(YT.shopInfo).length && !HT && (0, mT.jsxs)(mT.Fragment, {
          children: [(0, mT.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, mT.jsx)(BT, {
              items: DG(YT.shopInfo).map((TT => {
                var wT;
                return TT === RG ? {
                  id: TT,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: TT,
                  title: null !== (wT = YT.shopInfo[TT].customTitle) && void 0 !== wT ? wT : TT,
                  redDot: YT.redDotInfo.categoryHasRedDot(TT)
                }
              })),
              link: rT ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: QT
              } : void 0,
              selectedItemId: tT ? RG : nT,
              onClick: TT => {
                TT !== RG ? aT(TT) : tT || aT(SG(YT.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, Ix.f)(nT)
            }), (0, mT.jsx)("div", {
              className: "MenuSideBarFooter",
              children: YT.currencyAmounts && Object.keys(YT.currencyAmounts).map((TT => {
                const NT = YT.currencyAmounts[TT];
                return NT.hidden ? null : (0, mT.jsx)(fo, {
                  currency: TT,
                  info: NT,
                  smaller: bT,
                  show: wT
                }, TT)
              }))
            })]
          }), (0, mT.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [ZT && (0, mT.jsx)(WG, {
              show: wT,
              shopInfo: YT.shopInfo,
              selectedCategoryKey: nT,
              buy: (TT, wT, NT) => {
                zT(TT, wT, NT)
              },
              canAfford: JT,
              message: YT.onBoughtInfo
            }), tT && wT && (0, mT.jsxs)(mT.Fragment, {
              children: [Nw, (0, mT.jsx)(cG, {
                shopInfo: YT.shopInfo,
                selectedCategoryKey: nT,
                selectCategory: aT,
                buy: zT,
                canAfford: JT,
                currencyAmounts: YT.currencyAmounts
              })]
            }), null === IT && !tT && (0, mT.jsxs)(mT.Fragment, {
              children: [Nw, (0, mT.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, mT.jsx)("div", {
                  className: "ShopItemsInner",
                  children: ww()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function Eo(TT) {
      let {
        item: wT,
        cost: NT,
        currencyAmounts: dT
      } = TT;
      const yT = !isNaN(NT) && 0 !== NT && (0, Hx.h)(dT, wT.currency);
      let rT = null;
      return wT.buyButtonText ? rT = wT.buyButtonText : yT ? (rT = NT, wT.sell && (rT = -1 * NT), rT = rT.toString()) : 0 === NT ? rT = "Free" : wT.isRewardedAd && (rT = "Watch ad"), (0, rd.s)(rT) || " " === rT ? null : (0, mT.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [yT && (0, mT.jsx)("div", {
          style: {
            color: dT[wT.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, mT.jsx)(bG, {
            iconName: dT[wT.currency].icon
          })
        }), (0, mT.jsx)("div", {
          className: "BuyItemCost",
          children: (0, mT.jsx)(Jx.d, {
            text: rT
          })
        })]
      })
    }

    function io(TT) {
      let {
        item: wT,
        currInput: NT,
        updateInput: yT,
        onSubmit: rT
      } = TT;
      const {
        t: xT
      } = (0, GT.G)(), YT = (0, dT.useRef)(null);
      if ((0, dT.useEffect)((() => {
          const TT = YT.current;
          TT && TT.value !== NT && document.activeElement !== TT && (TT.value = null !== NT && void 0 !== NT ? NT : "")
        }), [NT]), !wT.userInput) return null;
      let oT = wT.userInput;
      if (fT.featureFlags.sanitizeShopInput && "text" === wT.userInput.type && (oT = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === oT.type || "number" === oT.type) {
        var VT, hT;
        console.assert(void 0 !== NT, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(wT)}`);
        const TT = "text" === oT.type && oT.wordCharsOnly;
        return (0, mT.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, mT.jsx)(lT.b, {
            className: "ShopItemUserInputText",
            placeholderText: xT(oT.placeholderText),
            defaultValue: NT,
            domRef: YT,
            onValueChange: (wT, NT) => {
              !0 === TT && (wT = (0, Wr._)(wT)), YT.current.value = wT, yT(wT)
            },
            onEnter: rT,
            type: oT.type
          }, (null !== (VT = oT.initialValue) && void 0 !== VT ? VT : "") + (null !== (hT = oT.placeholderText) && void 0 !== hT ? hT : ""))
        })
      }
      if ("dropdown" === oT.type) {
        console.assert(void 0 !== NT, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(wT)}`);
        const TT = oT.autoSubmit;
        return (0, mT.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, mT.jsx)(fN.c, {
            revealOnOpen: !0,
            options: oT.dropdownOptions.map((TT => (0, qx.h)(TT))),
            value: NT,
            onChange: wT => {
              let {
                value: NT
              } = wT;
              yT(NT), TT && rT(NT)
            }
          })
        })
      }
      return "player" === oT.type ? (0, mT.jsx)(co, {
        userInput: oT,
        currInput: NT,
        updateInput: yT
      }) : "color" === oT.type ? (0, mT.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, mT.jsx)("input", {
          type: "color",
          value: NT,
          onChange: TT => {
            yT(TT.target.value)
          }
        })
      }) : null
    }

    function co(TT) {
      let {
        userInput: wT,
        currInput: NT,
        updateInput: dT
      } = TT;
      const yT = (0, XN.m)("players"),
        rT = (0, XN.m)("hiddenPlayerNames"),
        xT = (0, qx.i)(yT.ids, yT.localId, wT);
      return (0, mT.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, mT.jsx)(fN.c, {
          revealOnOpen: !0,
          options: xT.map((TT => {
            const {
              name: wT
            } = yT.byId[TT];
            return {
              value: TT,
              label: null === wT ? "" : (0, Cx.f)(wT, rT)
            }
          })),
          value: NT,
          onChange: TT => {
            let {
              value: wT
            } = TT;
            dT(wT)
          }
        })
      })
    }

    function Ko(TT) {
      let {
        ids: wT
      } = TT;
      return wT
    }

    function jo(TT) {
      let {
        localId: wT
      } = TT;
      return wT
    }
    var Po = NT(2026);
    const qo = (0, NT(1793).f)((TT => TT.PadLobbyShortcuts)),
      zo = (0, dT.lazy)((() => Promise.resolve().then((() => NT(6734))).then((TT => TT.inGameUiLoaded().then((() => ({
        default: TT.Lobbyleaderboard
      }))))))),
      so = (0, dT.lazy)((() => Promise.all([NT.e(305), NT.e(331)]).then((() => NT(42390))).then((TT => ({
        default: TT.LobbyManageView
      })))));

    function ao(TT) {
      let {
        show: wT
      } = TT;
      return wT ? (0, mT.jsx)(po, {}) : null
    }

    function po() {
      const TT = (0, tx.e)();
      return (0, mT.jsxs)(mT.Fragment, {
        children: [(0, mT.jsx)(qo, {}), (0, mT.jsxs)(dT.Suspense, {
          fallback: (0, mT.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, mT.jsx)(bT.b, {})
          }),
          children: [TT && (0, mT.jsx)(so, {
            leaderboard: (0, mT.jsx)(zo, {})
          }), !TT && (0, mT.jsx)(zo, {})]
        })]
      })
    }
    NT(4431);
    var no = NT(1938),
      vo = NT(3995),
      Jo = NT(4466),
      Oo = NT(1834),
      Co = NT(4594),
      Zo = NT(4474),
      Io = NT(4775),
      to = NT(3146),
      Qo = NT(4903),
      Ho = NT(3143),
      TV = NT(6744),
      wV = NT(904),
      NV = NT(2957);
    const dV = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var yV = NT(3049),
      rV = NT(4895),
      xV = NT(4916),
      YV = NT(4874),
      GV = NT(1947),
      oV = NT(6107),
      VV = NT(5642),
      hV = NT(5270);

    function mV(TT) {
      let {
        wearer: wT
      } = TT;
      return (0, mT.jsx)(hV.e, {
        className: "HyperRankShowcase",
        wearer: wT,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var WV = NT(4858),
      BV = NT(3073);
    const FV = NT.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function RV() {
      (0, BV.g)(FV, {
        lowPriority: !1
      })
    }

    function SV() {
      const {
        t: TT
      } = (0, GT.G)(), [wT, NT] = (0, dT.useState)("starting"), yT = (0, dT.useRef)(null), rT = (0, PN.c)(), xT = (0, dT.useRef)(null), oT = (0, dT.useCallback)((() => {
        const TT = yT.current;
        null !== TT.error && TT.load();
        const wT = TT.play();
        xT.current = wT, wT.catch((TT => {
          (0, oV.b)("Failed to play Super Rank video", TT), rT.current && xT.current === wT && NT("failed")
        }))
      }), [rT]);
      return (0, dT.useEffect)((() => {
        const TT = yT.current;
        let wT;

        function NT() {
          clearTimeout(wT), wT = setTimeout(oT, 3e3)
        }
        return oT(), TT.addEventListener("ended", NT), () => {
          clearTimeout(wT), TT.removeEventListener("ended", NT)
        }
      }), [oT]), (0, mT.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, mT.jsx)("video", {
          ref: yT,
          src: `${yN.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: FV,
          muted: !0,
          playsInline: !0,
          controls: "playing" === wT,
          onPlaying: () => {
            NT("playing")
          },
          onError: () => {
            NT("failed")
          }
        }), ("failed" === wT || "loading" === wT) && (0, mT.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, mT.jsx)(VT.f, {
            ariaLabel: TT("general:play"),
            loading: "loading" === wT,
            onClick: () => {
              NT("loading"), oT()
            },
            touchPressOn: "pointerup",
            children: (0, mT.jsx)(YT.d, {
              name: "play"
            })
          })
        })]
      })
    }

    function AV(TT) {
      let {
        tierId: wT,
        wearer: NT,
        onBack: dT,
        cta: yT,
        recipient: rT,
        afterCta: YT
      } = TT;
      const {
        t: oT
      } = (0, GT.G)(), hT = "hyper" === (0, IT.r)(wT).look;
      return (0, mT.jsxs)("div", {
        className: xT()("StoreSuperRankDetail", {
          StoreHyperRankDetail: hT
        }),
        children: [(0, mT.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, mT.jsx)(VT.e, {
            className: "StoreDetailBackButton",
            onClick: dT,
            padBack: !0,
            showPress: !0,
            children: oT("general:back")
          }), (0, mT.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, mT.jsx)(IT.i, {
              tierId: wT
            })
          }), rT]
        }), (0, mT.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [hT && (0, mT.jsx)(mV, {
            wearer: NT
          }), !hT && (0, mT.jsx)(SV, {}), (0, mT.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [hT && (0, mT.jsx)(WV.b, {}), !hT && (0, mT.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, mT.jsx)(VV.b, {
                tierId: wT
              })
            }), (0, mT.jsxs)("div", {
              className: "StoreTileActions",
              children: [yT, YT]
            })]
          })]
        })]
      })
    }
    const DV = (0, dT.createContext)(!1);

    function MV() {
      const {
        t: TT
      } = (0, GT.G)();
      return (0, mT.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, mT.jsxs)("li", {
          children: [(0, mT.jsx)(YT.d, {
            name: "check"
          }), (0, mT.jsx)(YV.f, {
            text: TT("store:colourfulNames")
          })]
        }), (0, mT.jsxs)("li", {
          children: [(0, mT.jsx)(YT.d, {
            name: "check"
          }), TT("store:perkCapes")]
        }), (0, mT.jsxs)("li", {
          children: [(0, mT.jsx)(YT.d, {
            name: "check"
          }), TT("store:perkNoAdverts")]
        }), (0, mT.jsxs)("li", {
          children: [(0, mT.jsx)(YT.d, {
            name: "check"
          }), TT("store:perkFriends", {
            count: (0, HT.d)(["super"])
          })]
        })]
      })
    }

    function uV(TT, wT) {
      return 1 === wT ? TT("store:oneDayLeft") : TT("store:daysLeft", {
        days: wT
      })
    }

    function fV(TT) {
      let {
        daysLeft: wT,
        totalDays: NT,
        urgent: dT
      } = TT;
      const {
        t: yT
      } = (0, GT.G)(), rT = NT > 0 ? Math.min(1, Math.max(.03, wT / NT)) : 1;
      return (0, mT.jsxs)("div", {
        className: xT()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: dT
        }),
        children: [(0, mT.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: uV(yT, wT)
        }), (0, mT.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, mT.jsx)("i", {
            style: {
              width: 100 * rT + "%"
            }
          })
        })]
      })
    }

    function kV(TT) {
      var wT;
      let {
        state: NT,
        urgent: yT,
        daysLeft: rT,
        totalDays: YT,
        recipientHasSuperRank: oT,
        busy: VT,
        highlight: hT,
        onOpen: WT,
        onAct: BT,
        onNeedRecipient: FT,
        wearer: RT,
        live: ST,
        portrait: AT,
        half: DT = !1
      } = TT;
      const {
        t: MT
      } = (0, GT.G)(), uT = Date.now(), fT = (0, IT.w)(uT), kT = "hyper" === fT.look, XT = kT ? void 0 : RV, UT = (0, YV.p)(NT), lT = (0, IT.y)(uT), {
        days: bT
      } = lT.product, gT = MT("store:recipientHasSuperRank", {
        giftDays: bT
      }), eT = null === (wT = Jw("subscribed" === NT)) || void 0 === wT ? void 0 : wT.text, LT = kT && !UT && "subscribed" !== NT && "pending" !== NT && (0, Fw.subscriptionsSold)(), [ET, iT] = (0, dT.useState)(!0), cT = (0, dT.useContext)(DV);
      return (0, mT.jsxs)(Iw.d, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: xT()("StoreTile StoreSuperRankTile", {
          StoreTileGift: UT,
          StoreSuperRankTileUrgent: "recharge" === NT && yT,
          StoreSuperRankTileWithChip: oT,
          StoreSuperRankTileGiftReady: "gift" === NT,
          StoreHyperRankTile: kT,
          StoreHyperRankTileHalf: DT
        }),
        ...(0, YV.l)(MT(fT.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: XT,
        onFocus: XT,
        onClick: WT,
        children: [kT && (0, mT.jsx)(hV.e, {
          className: "StoreHyperRankTileStage",
          wearer: RT,
          active: ST && !cT,
          turnable: !0
        }), !kT && (0, mT.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${fT.artUrl})`
          }
        }), UT && (0, mT.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, mT.jsxs)("div", {
          className: "StoreTileContent",
          children: [oT && (0, mT.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: gT,
            children: gT
          }), (0, mT.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, mT.jsx)(IT.i, {
              tierId: (0, tT.f)(uT).id
            })
          }), UT && (0, mT.jsx)("div", {
            className: "StoreTilePitch",
            children: MT("store:giftPitch", {
              days: bT
            })
          }), "recharge" === NT && (0, mT.jsx)(fV, {
            daysLeft: rT,
            totalDays: YT,
            urgent: yT
          }), eT && (0, mT.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, mT.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: eT
            })
          }), kT && (0, mT.jsx)(WV.c, {
            portrait: AT,
            summary: DT
          }), !kT && (0, mT.jsx)(MV, {}), (0, mT.jsxs)("div", {
            className: "StoreTileActions",
            children: [LT && (0, mT.jsx)(Cw.d, {
              onOfferedChange: iT
            }), (0, GV.e)(lT.product.tierId, uT) && (0, mT.jsx)(YV.j, {
              state: NT,
              item: "superRank",
              price: lT.price,
              busy: VT,
              highlight: hT,
              quiet: LT && ET,
              onAct: BT,
              onNeedRecipient: FT
            }), "needsRecipient" === NT && (0, mT.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: MT("store:pickRecipientFirst")
            }), "recharge" === NT && yT && (0, mT.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === rT ? MT("store:endsInOneDay") : MT("store:endsInDays", {
                days: rT
              })
            })]
          })]
        })]
      })
    }
    var XV = NT(1935),
      UV = NT(1848),
      lV = NT(4814);

    function bV() {
      return (0, mT.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var gV = NT(1844),
      eV = NT(1944),
      LV = NT(37413),
      EV = NT(4619);

    function iV(TT) {
      let {
        character: wT,
        drawn: NT,
        onDrawn: yT
      } = TT;
      const rT = (0, dT.useRef)(null);
      if ((0, dT.useContext)(DV)) return null;
      const YT = (0, LV.c)(wT);
      return (0, mT.jsx)("div", {
        className: xT()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: NT
        }),
        children: (0, mT.jsx)(dT.Suspense, {
          fallback: null,
          children: (0, mT.jsx)(EV.d, {
            ref: rT,
            framing: "store",
            turntableFromYaw: NT ? YT.yaw : null,
            onReady: () => {
              var TT, NT;
              null === (TT = rT.current) || void 0 === TT || TT.setOrbit(YT), null === (NT = rT.current) || void 0 === NT || NT.setAllCosmetics(eV.c[wT].cosmetics)
            },
            onDrawn: yT
          })
        })
      })
    }
    var cV = NT(4696),
      KV = NT(4702),
      jV = NT(4704),
      PV = NT(4835);
    const qV = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      zV = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function sV(TT) {
      var wT;
      let {
        tile: NT,
        seasonPass: yT,
        canGoLive: rT,
        live: oT,
        busy: VT,
        highlight: hT,
        onLiveStart: WT,
        onLiveEnd: BT,
        onOpen: FT,
        onAct: RT,
        onNeedRecipient: ST
      } = TT;
      const {
        t: AT
      } = (0, GT.G)(), {
        pack: DT,
        state: MT
      } = NT, uT = no.b[DT], fT = (0, no.c)(DT), kT = (0, yV.k)(DT), XT = Co.h[kT], UT = zV.has(kT), {
        tier: lT
      } = uT, bT = (0, jV.f)(DT), gT = "legendary" === lT || "mythic" === lT || "ultra" === lT, eT = (0, dT.useRef)(null);
      (0, gV.e)(eT, "epic" === lT || gT || UT);
      const [LT, ET] = (0, dT.useState)(!1);
      return !oT && LT && ET(!1), (0, mT.jsxs)(Iw.d, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: eT,
        className: xT()("StoreCharacterCard", qV[lT], {
          StoreCharacterCardOwned: "owned" === MT || "recipientOwns" === MT,
          StoreCharacterCardGift: (0, YV.p)(MT),
          StoreCharacterCardItem: void 0 === fT
        }),
        onPointerMove: TT => {
          "mouse" !== TT.pointerType || 0 === TT.movementX && 0 === TT.movementY || !rT || oT || void 0 === fT || WT()
        },
        onPointerLeave: BT,
        children: [(0, mT.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: XT && (0, mT.jsx)(XT, {
            simple: !0
          })
        }), gT && (0, mT.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, mT.jsxs)(aT.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, XV.h)({
            kind: "pack",
            pack: DT
          }, Date.now()),
          "data-store-item": DT,
          onClick: TT => {
            (0, UV.b)(TT) && (TT.preventDefault(), FT())
          },
          children: [(0, mT.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, mT.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, mT.jsx)("div", {
              className: xT()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: LT
              }),
              style: {
                backgroundImage: `url(${(0,yV.o)(DT)})`
              }
            }), oT && void 0 !== fT && (0, mT.jsx)(iV, {
              character: fT,
              drawn: LT,
              onDrawn: () => {
                ET(!0)
              }
            })]
          }), (0, mT.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (wT = uT.displayName) && void 0 !== wT ? wT : DT
          }), (0, mT.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, mT.jsx)(cV.d, {
              tier: lT
            }), bT && (0, mT.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, mT.jsx)(YT.d, {
                name: "film"
              }), AT("packPerks:badgeAnimated")]
            }), null !== yT && (0, lV.P)(yT, DT) && (0, mT.jsx)("span", {
              className: "StoreTierLabel StoreCharacterInSeasonPass",
              children: AT("store:inBlockPass", {
                emoji: yT.emoji
              })
            })]
          })]
        }), (0, mT.jsx)("div", {
          className: "StoreCharacterScrim"
        }), UT && (0, mT.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, mT.jsx)(bV, {})
        }), (0, mT.jsx)(KV.c, {
          pack: DT,
          iconOnly: !0,
          className: xT()({
            PackAnimatedBadgeBelowOwned: "owned" === MT
          })
        }), "owned" === MT && (0, mT.jsx)("span", {
          className: "StoreCharacterOwned",
          title: AT("general:owned"),
          "aria-label": AT("general:owned"),
          children: (0, mT.jsx)(YT.d, {
            name: "check"
          })
        }), (0, mT.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, mT.jsx)(YV.j, {
            state: MT,
            item: DT,
            price: (0, vo.c)(DT),
            busy: VT,
            highlight: hT,
            onAct: RT,
            onNeedRecipient: ST
          })
        })]
      })
    }

    function aV(TT) {
      let {
        tiles: wT,
        busy: NT,
        highlightItem: yT,
        onOpen: rT,
        onAct: xT,
        onNeedRecipient: YT,
        livePack: GT,
        setLivePack: oT
      } = TT;
      const [VT] = (0, dT.useState)(NV.l), hT = (0, PV.e)();
      return (0, mT.jsx)("div", {
        className: "StoreCharacterGrid",
        children: wT.map((TT => (0, mT.jsx)(sV, {
          tile: TT,
          seasonPass: hT,
          canGoLive: !VT,
          live: GT === TT.pack,
          busy: NT,
          highlight: yT === TT.pack,
          onLiveStart: () => {
            oT(TT.pack)
          },
          onLiveEnd: () => {
            oT((wT => wT === TT.pack ? null : wT))
          },
          onOpen: () => {
            rT(TT.pack)
          },
          onAct: () => {
            xT(TT.pack)
          },
          onNeedRecipient: YT
        }, TT.pack)))
      })
    }
    const pV = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      nV = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var vV = NT(926);
    const JV = new URLSearchParams(window.location.search).has("storeFeatured"),
      OV = JV || "featured" === vV.c.store_featured_v1;
    var CV = NT(37438);

    function ZV(TT) {
      let {
        title: wT
      } = TT;
      return (0, mT.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, mT.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: wT
        })
      })
    }

    function IV(TT) {
      let {
        mountAtOnce: wT,
        children: NT
      } = TT;
      const yT = (0, dT.useRef)(null),
        [rT, xT] = (0, dT.useState)(wT),
        YT = (0, CV.d)();
      return (0, dT.useLayoutEffect)((() => {
        const TT = yT.current;
        TT && TT.getBoundingClientRect().top < TT.parentElement.getBoundingClientRect().bottom && xT(!0)
      }), []), rT || YT ? (0, mT.jsx)(mT.Fragment, {
        children: NT
      }) : (0, mT.jsx)("div", {
        ref: yT
      })
    }

    function tV(TT) {
      const [wT, NT] = (0, dT.useState)(null), [yT, rT] = (0, dT.useState)(TT.hidden);
      return yT !== TT.hidden && (rT(TT.hidden), TT.hidden || NT(null)), (0, mT.jsx)(DV.Provider, {
        value: TT.hidden,
        children: (0, mT.jsx)(QV, {
          ...TT,
          livePack: wT,
          setLivePack: NT
        })
      })
    }
    const QV = (0, dT.memo)(HV, ((TT, wT) => wT.hidden));

    function HV(TT) {
      let {
        layout: wT,
        livePack: NT,
        setLivePack: yT,
        mountAtOnce: rT,
        bundleGift: YT,
        superRankTotalDays: oT,
        busy: VT,
        highlightItem: hT,
        onOpen: WT,
        onAct: BT,
        onNeedRecipient: FT,
        dailyDropTile: RT,
        dealBanner: ST,
        rankWearer: AT,
        portrait: DT
      } = TT;
      const {
        t: MT
      } = (0, GT.G)(), uT = wT.packs.filter((TT => void 0 === (0, no.c)(TT.pack) && !(0, no.j)(TT.pack))), fT = wT.packs.filter((TT => void 0 !== (0, no.c)(TT.pack))), kT = wT.packs.filter((TT => (0, no.j)(TT.pack))), {
        featured: XT,
        rest: UT
      } = OV ? function(TT, wT) {
        const NT = new Map(TT.map((TT => [TT.pack, TT]))),
          dT = TT => TT.flatMap((TT => {
            const wT = NT.get(TT);
            return wT ? [wT] : []
          })),
          yT = dT(pV),
          rT = wT ? yT.slice(0, yT.length - yT.length % 2) : yT,
          xT = new Set([...pV, ...nV]),
          YT = TT.filter((TT => !xT.has(TT.pack)));
        return {
          featured: rT,
          rest: [...yT.slice(rT.length), ...dT(nV), ...YT]
        }
      }(fT, DT) : {
        featured: [],
        rest: fT
      }, lT = XT.length > 0, bT = lT && null !== wT.superRank && "hyper" === (0, IT.w)(Date.now()).look;
      (0, dT.useEffect)((() => {
        !JV && (0, vV.h)("store_featured_v1") && (0, vV.j)("store_featured_v1")
      }), []);
      const gT = null === NT,
        eT = null !== wT.superRank && (0, mT.jsx)(kV, {
          state: wT.superRank.state,
          urgent: wT.superRank.urgent,
          daysLeft: wT.superRankDaysLeft,
          totalDays: oT,
          recipientHasSuperRank: wT.recipientHasSuperRank,
          wearer: AT,
          live: gT,
          portrait: DT,
          half: bT,
          busy: VT,
          highlight: "superRank" === hT,
          onOpen: () => {
            WT("superRank")
          },
          onAct: () => {
            BT("superRank")
          },
          onNeedRecipient: FT
        });
      return (0, mT.jsxs)(mT.Fragment, {
        children: [(0, mT.jsx)(zw.d, {
          className: "StoreSuperGems",
          gift: YT,
          highlightSku: hT,
          leadingTile: RT,
          afterLeadingTile: ST
        }), eT && !bT && (0, mT.jsxs)(mT.Fragment, {
          children: [(0, mT.jsx)(ZV, {
            title: MT("store:rank")
          }), eT]
        }), lT && (0, mT.jsxs)(mT.Fragment, {
          children: [(0, mT.jsx)(ZV, {
            title: MT("store:featured")
          }), (0, mT.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, mT.jsxs)("div", {
              className: xT()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: bT
              }),
              style: {
                "--featuredCount": XT.length
              },
              children: [bT && eT, (0, mT.jsx)(aV, {
                tiles: XT,
                busy: VT,
                highlightItem: hT,
                onOpen: WT,
                onAct: BT,
                onNeedRecipient: FT,
                livePack: NT,
                setLivePack: yT
              })]
            })
          })]
        }), (0, mT.jsxs)(IV, {
          mountAtOnce: rT,
          children: [uT.length > 0 && (0, mT.jsxs)(mT.Fragment, {
            children: [(0, mT.jsx)(ZV, {
              title: MT("store:bundles")
            }), (0, mT.jsx)("div", {
              className: "StorePackGrid",
              children: uT.map((TT => (0, mT.jsx)(YV.c, {
                pack: TT.pack,
                state: TT.state,
                busy: VT,
                onOpen: () => {
                  WT(TT.pack)
                },
                onAct: () => {
                  BT(TT.pack)
                },
                onNeedRecipient: FT
              }, TT.pack)))
            })]
          }), (0, mT.jsxs)(IV, {
            mountAtOnce: rT,
            children: [(0, mT.jsx)(ZV, {
              title: MT("store:characters")
            }), (0, mT.jsx)(aV, {
              tiles: UT,
              busy: VT,
              highlightItem: hT,
              onOpen: WT,
              onAct: BT,
              onNeedRecipient: FT,
              livePack: NT,
              setLivePack: yT
            }), kT.length > 0 && (0, mT.jsxs)(mT.Fragment, {
              children: [(0, mT.jsx)(ZV, {
                title: MT("store:premiumItems")
              }), (0, mT.jsx)(aV, {
                tiles: kT,
                busy: VT,
                highlightItem: hT,
                onOpen: WT,
                onAct: BT,
                onNeedRecipient: FT,
                livePack: NT,
                setLivePack: yT
              })]
            })]
          })]
        })]
      })
    }

    function Th(TT) {
      let {
        giftName: wT,
        onChooseRecipient: NT
      } = TT;
      const {
        t: dT
      } = (0, GT.G)();
      return wT ? (0, mT.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: dT("store:giftFor", {
          name: wT
        }),
        children: [to.c, " ", dT("store:giftFor", {
          name: wT
        })]
      }) : (0, mT.jsxs)("div", {
        ...(0, VT.ab)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: NT,
        children: [to.c, " ", dT("store:chooseRecipient")]
      })
    }

    function wh(TT) {
      return (0, tT.c)(Date.now()) ? (0, mT.jsx)(dh, {
        ...TT
      }) : (0, mT.jsx)(Nh, {
        ...TT
      })
    }

    function Nh(TT) {
      let {
        state: wT,
        wearer: NT,
        mode: dT,
        giftName: yT,
        busy: rT,
        highlight: xT,
        purchaseError: YT,
        onBack: oT,
        onChooseRecipient: VT,
        onAct: hT
      } = TT;
      const {
        t: WT
      } = (0, GT.G)(), BT = Jw("gift" !== dT);
      return (0, mT.jsx)(AV, {
        tierId: ZT.r.id,
        wearer: NT,
        onBack: oT,
        recipient: "gift" === dT && (0, mT.jsx)(Th, {
          giftName: yT,
          onChooseRecipient: VT
        }),
        cta: (0, mT.jsx)(YV.j, {
          state: wT,
          item: "superRank",
          price: (0, IT.y)(Date.now()).price,
          busy: rT,
          highlight: xT,
          onAct: hT,
          onNeedRecipient: VT
        }),
        afterCta: (0, mT.jsxs)(mT.Fragment, {
          children: [BT && (0, mT.jsx)("span", {
            className: "StoreTileNote",
            children: BT.text
          }), (null === BT || void 0 === BT ? void 0 : BT.manageUrl) && (0, mT.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: BT.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: TT => {
              (0, ew.f)(TT, BT.manageUrl)
            },
            children: WT("payments:manageSubscription")
          }), YT && (0, mT.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: WT(YT)
          })]
        })
      })
    }

    function dh(TT) {
      let {
        state: wT,
        daysLeft: NT,
        wearer: yT,
        mode: rT,
        giftName: xT,
        busy: YT,
        highlight: oT,
        purchaseError: VT,
        onBack: hT,
        onChooseRecipient: WT,
        onAct: BT
      } = TT;
      const {
        t: FT
      } = (0, GT.G)(), RT = Date.now(), ST = "gift" !== rT, AT = ST && "subscribed" === wT, DT = ST && !AT && "pending" !== wT && (0, Fw.subscriptionsSold)(), [MT, uT] = (0, dT.useState)(!0);
      return (0, mT.jsx)(AV, {
        tierId: ZT.c.id,
        wearer: yT,
        onBack: hT,
        recipient: !ST && (0, mT.jsx)(Th, {
          giftName: xT,
          onChooseRecipient: WT
        }),
        cta: (0, mT.jsxs)(mT.Fragment, {
          children: ["recharge" === wT && NT > 0 && (0, mT.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: uV(FT, NT)
          }), DT && (0, mT.jsx)(Cw.d, {
            onOfferedChange: uT
          }), ST && (0, mT.jsx)(aw, {
            showing: !0
          }), !AT && (0, GV.e)(ZT.c.id, RT) && (0, mT.jsx)(YV.j, {
            state: wT,
            item: "superRank",
            price: (0, IT.y)(RT).price,
            busy: YT,
            highlight: oT,
            quiet: DT && MT,
            onAct: BT,
            onNeedRecipient: WT
          })]
        }),
        afterCta: VT && (0, mT.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: FT(VT)
        })
      })
    }
    var yh = NT(4611);
    var rh = NT(4342);

    function xh(TT) {
      let {
        state: wT,
        view: NT,
        claiming: yT,
        onOpen: rT
      } = TT;
      const {
        t: YT
      } = (0, GT.G)(), hT = (0, dT.useRef)(null), WT = "ready" === NT.kind;
      return (0, gV.e)(hT, WT), (0, mT.jsxs)(Iw.d, {
        level: 3,
        ref: hT,
        className: xT()("DailyDropTile", {
          DailyDropTileReady: WT
        }),
        children: [WT && (0, mT.jsx)(oT.d, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, mT.jsx)("div", {
          className: "DailyDropTileTitle",
          children: YT("dailyDrop:name")
        }), (0, mT.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, mT.jsx)(rh.c, {
            className: "DailyDropTileBlock"
          }), (0, mT.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, mT.jsx)("span", {
              children: YT("dailyDrop:basicItems")
            }), " ", (0, mT.jsx)("span", {
              children: YT("dailyDrop:collected", {
                count: wT.collected.length,
                total: wT.total
              })
            })]
          })]
        }), "ready" === NT.kind && (0, mT.jsx)(VT.m, {
          className: "DailyDropTileOpen",
          onClick: rT,
          loading: yT,
          children: YT("dailyDrop:open")
        }), "waiting" === NT.kind && (0, mT.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: YT("dailyDrop:nextIn", {
            count: NT.hours
          })
        })]
      })
    }
    var Yh = NT(3126),
      Gh = NT(2779);
    const oh = Math.PI / 180;

    function Vh(TT) {
      return TT / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function hh(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const dT = (TT / (2 * Math.PI / NT) % NT + NT) % NT;
      let yT = null,
        rT = 1 / 0;
      for (let xT = 0; xT < NT; xT++) {
        if (!wT[xT]) continue;
        const TT = Math.abs(xT - dT),
          YT = Math.min(TT, NT - TT);
        YT < rT && (yT = xT, rT = YT)
      }
      return yT
    }

    function mh(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const dT = hh(TT, wT, NT);
      if (null === dT) return TT;
      const yT = Vh(dT, NT) - TT;
      return TT + yT - 2 * Math.PI * Math.round(yT / (2 * Math.PI))
    }
    const Wh = 32;

    function Bh(TT) {
      if (0 === TT.width || 0 === TT.height) return !0;
      const wT = document.createElement("canvas");
      wT.width = Wh, wT.height = Wh;
      const NT = wT.getContext("2d", {
        willReadFrequently: !0
      });
      if (!NT) return !0;
      NT.drawImage(TT, 0, 0, Wh, Wh);
      const {
        data: dT
      } = NT.getImageData(0, 0, Wh, Wh);
      for (let yT = 3; yT < dT.length; yT += 4)
        if (dT[yT] > 0) return !1;
      return !0
    }

    function Fh(TT) {
      TT.width = 0, TT.height = 0
    }

    function Rh() {
      return "hidden" === document.visibilityState
    }
    async function Sh(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (Rh() ? new Promise((TT => {
          const wT = () => {
            Rh() || (document.removeEventListener("visibilitychange", wT), TT())
          };
          document.addEventListener("visibilitychange", wT)
        })) : Promise.resolve());
        const NT = Math.min(wT(), 1e3);
        if (NT <= 0) return null;
        const dT = await TT.captureFrame(NT);
        if (null !== dT || !Rh()) return null !== dT && Bh(dT) ? (Fh(dT), null) : dT
      }
    }
    async function Ah(TT, wT) {
      const NT = performance.now();
      let dT = 0,
        yT = Rh() ? NT : null;
      const rT = () => {
          Rh() ? yT ??= performance.now() : null !== yT && (dT += performance.now() - yT, yT = null)
        },
        xT = () => {
          const TT = performance.now();
          return 3e3 - (TT - NT - dT - (null === yT ? 0 : TT - yT))
        };
      document.addEventListener("visibilitychange", rT);
      try {
        let NT = await Sh(TT);
        for (; null === NT && wT() && xT() > 0;) NT = await Sh(TT, xT);
        return NT
      } finally {
        document.removeEventListener("visibilitychange", rT)
      }
    }
    var Dh = NT(4026);

    function Mh(TT) {
      let {
        cosmetics: wT
      } = TT;
      return (0, mT.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, mT.jsx)(Dh.d, {
          cosmetics: wT
        })
      })
    }

    function uh(TT) {
      let {
        worn: wT,
        uN: NT,
        fN: yT,
        prompting: rT,
        className: oT
      } = TT;
      const {
        t: VT
      } = (0, GT.G)(), hT = (0, dT.useRef)(null), [WT, BT] = (0, dT.useState)(null), [FT, RT] = (0, dT.useState)(!1), ST = (0, dT.useRef)([]), AT = (0, dT.useRef)(null), DT = (0, dT.useRef)(0), MT = (0, dT.useRef)(null), uT = (0, dT.useRef)(!0), fT = (0, dT.useCallback)((() => {
        const TT = AT.current,
          wT = ST.current,
          NT = hh(DT.current, wT),
          dT = null === NT ? null : wT[NT],
          yT = null === TT || void 0 === TT ? void 0 : TT.getContext("2d");
        TT && dT && yT && (TT.width === dT.width && TT.height === dT.height || (TT.width = dT.width, TT.height = dT.height), yT.clearRect(0, 0, TT.width, TT.height), yT.drawImage(dT, 0, 0))
      }), []);
      async function kT(TT, wT) {
        const NT = performance.now(),
          dT = () => hT.current === TT;
        let yT = 0;
        for (const rT of function() {
            let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const wT = [],
              NT = new Set;
            for (let dT = TT / 2; dT >= 1 && Number.isInteger(dT); dT /= 2)
              for (let yT = 0; yT < TT; yT += dT) NT.has(yT) || (NT.add(yT), wT.push(yT));
            for (let dT = 0; dT < TT; dT++) NT.has(dT) || wT.push(dT);
            return wT
          }()) {
          if (!dT()) break;
          TT.turnCamera(Vh(rT));
          const NT = 0 === rT ? await Ah(wT, dT) : await Sh(wT);
          if (!dT()) {
            null !== NT && Fh(NT);
            break
          }
          if (null !== NT) ST.current[rT] = NT, yT++, 0 === rT && BT("stills");
          else if (0 === rT) break
        }
        yT > 0 && console.info(`Lucky Skin Block's Before: ${yT} stills in ${Math.round(performance.now()-NT)} ms`)
      }

      function XT(TT) {
        var wT, NT;
        (null === (wT = MT.current) || void 0 === wT ? void 0 : wT.pointerId) === TT.pointerId && (MT.current = null, uT.current || (DT.current = mh(DT.current, ST.current), fT(), null === (NT = hT.current) || void 0 === NT || NT.turnCamera(DT.current)))
      }(0, dT.useEffect)((() => {
        "stills" === WT && fT()
      }), [WT, fT]), (0, dT.useEffect)((() => () => {
        for (const TT of ST.current) TT && Fh(TT);
        ST.current = []
      }), []);
      const UT = rT,
        lT = UT ? {
          onPointerDown: TT => {
            null === MT.current && (TT.currentTarget.setPointerCapture(TT.pointerId), MT.current = {
              pointerId: TT.pointerId,
              startX: TT.clientX,
              startTurn: DT.current
            })
          },
          onPointerMove: TT => {
            const wT = MT.current;
            var NT;
            null !== wT && wT.pointerId === TT.pointerId && (DT.current = wT.startTurn - (TT.clientX - wT.startX) * oh, fT(), uT.current || null === (NT = hT.current) || void 0 === NT || NT.turnCamera(DT.current))
          },
          onPointerUp: XT,
          onPointerCancel: XT
        } : {};
      return (0, mT.jsxs)("div", {
        className: xT()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: UT
        }, oT),
        children: [(0, mT.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, mT.jsxs)(Iw.d, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...lT,
            children: ["stills" === WT && (0, mT.jsx)("canvas", {
              ref: AT,
              className: "DailyDropRevealBeforeStill"
            }), "head" === WT && (0, mT.jsx)(Mh, {
              cosmetics: wT
            }), null === WT && (0, mT.jsx)(bT.b, {})]
          }), (0, mT.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: VT("dailyDrop:before")
          })]
        }), (0, mT.jsx)(YT.d, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, mT.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, mT.jsxs)(Iw.d, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, mT.jsx)("div", {
              className: xT()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: FT
              }),
              children: (0, mT.jsx)(dT.Suspense, {
                fallback: null,
                children: (0, mT.jsx)(EV.d, {
                  ref: hT,
                  onReady: () => {
                    var TT, NT;
                    null === (TT = hT.current) || void 0 === TT || TT.resetCamera(), null === (NT = hT.current) || void 0 === NT || NT.setAllCosmetics(wT)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const TT = hT.current;
                        if (!TT) return;
                        const wT = TT.getDevTools();
                        try {
                          wT && await kT(TT, wT)
                        } catch (rT) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", rT)
                        } finally {
                          uT.current = !1
                        }
                        if (hT.current !== TT) return;
                        ST.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, sN.u)("daily_drop.before_head", "no_front_still"), BT("head")), null === MT.current && (DT.current = mh(DT.current, ST.current)), TT.turnCamera(DT.current), fT(), TT.updateCosmetic(NT, yT);
                        const dT = new Promise((TT => {
                          setTimeout(TT, 1e4)
                        }));
                        await Promise.race([TT.ensureReadyForCapture(NT), dT]).catch((TT => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", TT)
                        })), hT.current === TT && RT(!0)
                      }()
                    }))
                  }
                })
              })
            }), !FT && (0, mT.jsx)(bT.b, {}), (0, mT.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...lT
            })]
          }), (0, mT.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: VT("dailyDrop:after")
          })]
        })]
      })
    }
    const fh = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      kh = {
        opening: 900,
        shrinking: 700
      };

    function Xh(TT) {
      let {
        drop: wT,
        onClose: NT
      } = TT;
      const {
        t: yT
      } = (0, GT.G)(), {
        userContext: rT
      } = (0, AT.b)(), {
        state: oT,
        view: hT
      } = (0, sN.y)(), [WT, BT] = (0, dT.useState)("closed"), [FT] = (0, dT.useState)((() => ({
        ...rT.getPlayerCosmetics()
      }))), [RT] = (0, dT.useState)((() => (0, sN.l)(wT, FT))), [ST, DT] = (0, dT.useState)(!1), [MT, uT] = (0, dT.useState)(!1), [fT] = (0, dT.useState)((() => null === oT ? Promise.resolve(null) : JN(oT))), [kT, XT] = (0, dT.useState)(null), UT = (0, PN.c)(), {
        gameState: lT
      } = (0, eT.i)(["gameState"]);
      async function bT() {
        const TT = await fT;
        UT.current && (null === TT ? (NT(), async function(TT) {
          let wT = null;
          try {
            const NT = await vN();
            null === TT || TT.remindersOn || null !== nN.i.getItem(NT) || (wT = NT)
          } catch (dT) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", dT)
          }
          if (null === wT) return void await (0, aN.j)("dailyDrop");
          const NT = wT;
          await (0, aN.j)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              nN.i.setItem(NT, !0), CN(null)
            }
          })
        }(oT)) : ((0, aN.h)(), XT(TT), BT("remind")))
      }

      function gT(TT) {
        null !== kT && function(TT, wT) {
          nN.i.setItem(TT.askedKey, !0), (0, jN.i)(), (0, sN.u)("daily_drop.remind", wT ? "yes" : "no"), wT && CN(TT.requester)
        }(kT, TT), NT()
      }(0, dT.useEffect)((() => {
        (0, sN.u)("daily_drop.reveal_step", WT)
      }), [WT]), (0, dT.useEffect)((() => {
        const TT = kh[WT];
        if (void 0 === TT) return;
        const wT = setTimeout((() => {
          BT(fh[WT])
        }), TT);
        return () => {
          clearTimeout(wT)
        }
      }), [WT]);
      const LT = yT(`dailyDrop:kind_${RT.uN}`),
        ET = oT && yT("dailyDrop:collected", {
          count: oT.collected.length,
          total: oT.total
        }),
        iT = "revealed" === WT || "shrinking" === WT,
        cT = "equip" !== WT && "remind" !== WT;
      return (0, mT.jsx)(Kx.e, {
        className: "DailyDropRevealScreen",
        close: "remind" === WT ? () => {
          gT(!1)
        } : NT,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, mT.jsxs)(Iw.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: xT()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === WT,
            DailyDropRevealShrinking: "shrinking" === WT,
            DailyDropRevealFiguresShown: "shrinking" === WT || "equip" === WT || "remind" === WT
          }),
          children: [(0, mT.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, mT.jsx)(uh, {
              className: "DailyDropRevealStageFigures",
              worn: FT,
              uN: RT.uN,
              fN: RT.fN,
              prompting: !cT
            }), ("closed" === WT || "opening" === WT) && (0, mT.jsx)(rh.c, {
              className: "DailyDropRevealBlock",
              open: "opening" === WT
            }), iT && (0, mT.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, mT.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,Yh.h)(RT.uN,RT.fN).previewTex}.png`,
                alt: LT,
                draggable: !1
              })
            })]
          }), cT && (0, mT.jsxs)(mT.Fragment, {
            children: [(0, mT.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, mT.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: iT ? LT : yT("dailyDrop:name")
              }), "closed" === WT && (0, mT.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: yT("dailyDrop:tapToOpen")
              }), "revealed" === WT && (0, mT.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: yT("dailyDrop:tapToContinue")
              })]
            }), (0, mT.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": yT("closed" === WT ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                BT(fh[WT])
              }
            })]
          }), "equip" === WT && (0, mT.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, mT.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: LT
            }), (0, mT.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: yT("dailyDrop:equipQuestion")
            }), (0, mT.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, mT.jsx)(VT.f, {
                className: "DailyDropRevealButton",
                disabled: ST,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, sN.u)("daily_drop.not_now", wT), bT()
                },
                children: yT("dailyDrop:notNow")
              }), (0, mT.jsx)(VT.f, {
                className: "DailyDropRevealButton",
                loading: ST,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, sN.u)("daily_drop.equip", wT), DT(!0), uT(!1);
                    try {
                      await (0, sN.i)(rT, RT.uN, RT.fN)
                    } catch (TT) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", TT), DT(!1), void uT(!0)
                    }
                    await bT()
                  }()
                },
                children: yT("dailyDrop:equip")
              })]
            }), MT && (0, mT.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: yT("dailyDrop:equipFailed")
            }), !(0, eT.d)(lT) && (0, mT.jsxs)(Gh.b, {
              disabled: ST,
              onClick: () => {
                var TT;
                (0, sN.u)("daily_drop.customise", wT), TT = RT.uN, xd.h.Xh(ex, TT), eT.b.set({
                  openEverythingMenuName: xN.i.CUSTOMISATION
                }), NT()
              },
              children: [yT("dailyDrop:customise"), " ", (0, mT.jsx)(YT.d, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), ET && (0, mT.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [ET, "waiting" === (null === hT || void 0 === hT ? void 0 : hT.kind) && ` \xb7 ${yT("dailyDrop:nextInInline",{count:hT.hours})}`]
            })]
          }), "remind" === WT && (0, mT.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, mT.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: yT("dailyDrop:remindTitle")
            }), (0, mT.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: yT("dailyDrop:remindSubtitle")
            }), (0, mT.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, mT.jsx)(VT.f, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  gT(!1)
                },
                children: yT("dailyDrop:remindNo")
              }), (0, mT.jsx)(VT.m, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  gT(!0)
                },
                children: yT("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function Uh() {
      return (0, Vw.b)(ow.G, null !== Fr.appBridge.appHello && null === (0, Fw.appHelloStore)())
    }

    function lh() {
      const {
        t: TT
      } = (0, GT.G)();
      return Uh() ? (0, mT.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: TT("dailyDrop:updateAppToBuy")
      }) : null
    }

    function bh(TT, wT) {
      const {
        t: NT
      } = (0, GT.G)(), yT = function(TT, wT) {
        const {
          state: NT,
          view: yT
        } = (0, sN.y)(), [rT, xT] = (0, dT.useState)(!1), [YT, GT] = (0, dT.useState)(!1), [oT, VT] = (0, dT.useState)(null), hT = (0, dT.useRef)(null), mT = (0, dT.useRef)(!1), WT = wT && "ready" === (null === yT || void 0 === yT ? void 0 : yT.kind);
        (0, dT.useEffect)((() => {
          TT ? WT && !mT.current && (mT.current = !0, (0, sN.u)("daily_drop.shown", "tile")) : mT.current = !1
        }), [TT, WT]), (0, dT.useEffect)((() => {
          TT || (ST(), GT(!1))
        }), [TT]);
        const BT = TT && null === oT && !(0, sN.s)(yT);
        (0, dT.useEffect)((() => {
          BT && eT.b.set({
            openEverythingMenuName: xN.i.CUSTOMISATION
          })
        }), [BT]);
        const FT = (0, dT.useRef)(!1),
          RT = (0, dT.useRef)(TT);

        function ST() {
          null !== hT.current && (hT.current = null, VT(null))
        }
        return RT.current = TT, {
          state: NT,
          view: yT,
          claiming: rT,
          claimFailed: YT,
          reveal: oT,
          open: async function() {
            if (!FT.current) {
              FT.current = !0, xT(!0), GT(!1);
              try {
                const {
                  state: TT,
                  drop: wT
                } = await (0, sN.e)();
                if (null === TT || null === wT) return;
                if (!RT.current) return;
                (0, sN.u)("daily_drop.open", wT), hT.current = {
                  state: TT,
                  drop: wT
                }, VT(hT.current)
              } catch (TT) {
                console.error("Failed to claim the Lucky Skin Block", TT), RT.current && GT(!0)
              } finally {
                FT.current = !1, xT(!1)
              }
            }
          },
          closeReveal: ST
        }
      }(TT, wT);
      return {
        shown: (0, sN.s)(yT.view) || null !== yT.reveal,
        tile: yT.state && yT.view && (0, mT.jsx)(xh, {
          state: yT.state,
          view: yT.view,
          claiming: yT.claiming,
          onOpen: yT.open
        }),
        claimFailed: yT.claimFailed && (0, mT.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: NT("dailyDrop:claimFailed")
        }),
        reveal: yT.reveal && (0, mT.jsx)(Xh, {
          drop: yT.reveal.drop,
          onClose: yT.closeReveal
        })
      }
    }

    function gh(TT) {
      let {
        show: wT
      } = TT;
      const NT = bh(wT, wT);
      return (0, pw.A)(wT && NT.shown, (0, pw.B)(), (TT => {
        (0, sN.u)("daily_drop.store_only_open", TT)
      })), wT && NT.shown ? (0, mT.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [NT.claimFailed, NT.tile && (0, mT.jsxs)("div", {
          className: "StoreDailyDropOnlyTile",
          children: [NT.tile, (0, mT.jsx)(lh, {})]
        }), NT.reveal]
      }) : null
    }
    var eh = NT(4356),
      Lh = NT(4752),
      Eh = NT(37444),
      ih = NT(37459);

    function ch(TT) {
      let {
        view: wT,
        highlight: NT,
        scrollSignal: yT,
        onScrolledIntoView: rT
      } = TT;
      const {
        t: xT
      } = (0, GT.G)(), {
        purchaseUnderWay: YT,
        notice: oT,
        needsLogin: VT,
        buyPack: hT
      } = (0, ih.d)("banner");
      (0, eh.U)(wT.arm, "banner");
      const WT = (0, dT.useRef)(null);
      return (0, dT.useEffect)((() => {
        var TT;
        yT > 0 && (null === (TT = WT.current) || void 0 === TT || TT.scrollIntoView({
          block: "nearest"
        }), rT())
      }), [yT]), (0, mT.jsxs)(Iw.d, {
        level: 3,
        size: "medium",
        ref: WT,
        className: "NewPlayerDealBanner",
        children: [(0, mT.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, mT.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: xT("newPlayerDeal:title")
          }), (0, mT.jsx)(Eh.e, {
            endsAt: wT.endsAt
          })]
        }), (0, mT.jsx)(Eh.f, {
          view: wT,
          needsLogin: VT,
          busy: YT,
          highlight: NT,
          onBuy: TT => {
            hT(wT, TT)
          }
        }), (0, mT.jsx)(Lh.h, {
          notice: oT,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
    NT(37451);
    var Kh = NT(4044),
      jh = NT(4364);

    function Ph(TT) {
      let {
        wallet: wT,
        close: NT
      } = TT;
      const {
        t: dT
      } = (0, GT.G)();
      return (0, mT.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, mT.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, mT.jsx)("span", {
            children: dT("newPlayerDeal:giftable")
          }), (0, mT.jsx)(Kh.d, {
            amount: (0, dw.getGiftableBalance)(wT)
          }), (0, mT.jsx)("span", {
            children: dT("newPlayerDeal:ungiftable")
          }), (0, mT.jsx)(Kh.d, {
            amount: wT.ungiftable
          })]
        }), (0, mT.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: dT("newPlayerDeal:ungiftableWhy")
        }), (0, mT.jsx)(VT.m, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: NT,
          children: dT("general:ok")
        })]
      })
    }

    function qh(TT) {
      Nw.NotificationProvider.showCustomPopup({
        body: wT => (0, mT.jsx)(Ph, {
          wallet: TT,
          close: wT
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const zh = {
        kind: "board"
      },
      sh = {
        display: "none"
      };
    let ah = !1;
    (0, pw.s)(iw.prefetchBillingOfferings);
    const ph = (0, dT.memo)((function(TT) {
      var wT;
      let {
        show: yT
      } = TT;
      const {
        t: rT
      } = (0, GT.G)(), {
        userContext: YT
      } = (0, AT.b)(), oT = (0, Fw.usePurchasesAllowed)(), VT = YT !== jT.NULL_USER_CONTEXT, hT = (0, Qo.i)(YT, yT), [WT, BT] = (0, uT.e)(), {
        page: FT,
        urlMode: RT,
        goTo: ST
      } = (0, Ho.h)(), DT = function(TT) {
        return "superRank" === TT.kind ? "superRank" : "pack" === TT.kind ? TT.pack : null
      }(FT), {
        openEverythingMenuName: MT,
        gameState: fT
      } = (0, eT.i)(["openEverythingMenuName", "gameState"]), kT = null !== MT, XT = "landingPage" === fT;
      ! function(TT, wT) {
        const [yT] = (0, dT.useState)(NV.l), [rT, xT] = (0, dT.useState)(!1);
        yT && wT && !rT && xT(!0);
        const YT = (0, iy.y)(),
          GT = yT && rT && TT && !YT;
        (0, dT.useEffect)((() => {
          if (!GT) return;
          let TT = null,
            wT = null,
            dT = null;
          const yT = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, Dw.getBillingClient)().purchaseUnderWay,
            rT = () => {
              var NT;
              null === (NT = dT) || void 0 === NT || NT(), dT = null, null !== TT && (clearTimeout(TT), TT = null), null !== wT && (clearTimeout(wT), wT = null)
            },
            xT = () => {
              (0, TV.m)(!1), (0, TV.i)(!1), rT(), TT = setTimeout((() => {
                TT = null, dT = (0, wV.e)((() => {
                  dT = null, yT() ? xT() : ((0, TV.m)(!0), wT = setTimeout((() => {
                    wT = null, dT = (0, wV.e)((() => {
                      dT = null, yT() ? xT() : (0, TV.i)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => NT(6734))).then((TT => {
                    TT.startBackgroundGameSetup()
                  }), (TT => {
                    console.warn("Background game setup: its chunk failed to load", TT)
                  })))
                }))
              }), 2e3)
            };
          for (const NT of dV) window.addEventListener(NT, xT, {
            capture: !0,
            passive: !0
          });
          return xT(), () => {
            for (const TT of dV) window.removeEventListener(TT, xT, {
              capture: !0
            });
            rT(), (0, TV.m)(!1), (0, TV.i)(!1)
          }
        }), [GT])
      }(yT && kT && XT, "pack" === FT.kind), (0, Bw.j)(yT), (0, dT.useEffect)((() => {
        kT && (0, iw.prefetchBillingOfferings)()
      }), [kT]), (0, dT.useEffect)((() => {
        kT && !yT && XT && (0, yV.p)()
      }), [kT, yT, XT]);
      const [UT, lT] = (0, dT.useState)(0), [bT, gT] = (0, dT.useState)(null), [LT, ET] = (0, dT.useState)(null), [iT, cT] = (0, dT.useState)(null), [KT, PT] = (0, dT.useState)(null), [qT, zT] = (0, dT.useState)(0), aT = (0, dT.useRef)(null), pT = (0, dT.useRef)(null), [nT, vT] = (0, dT.useState)(!1), JT = (0, dT.useRef)(null), OT = (0, dT.useRef)(null), CT = (0, dT.useRef)(null), ZT = (0, dT.useRef)(!1), tT = (0, pw.B)(), QT = (0, dT.useRef)(0);

      function HT() {
        lT((TT => TT + 1))
      }(0, dT.useEffect)((() => {
        if (yT) {
          if (ah = !0, (0, pw.i)(), tT && tT.seq !== QT.current) {
            var TT;
            QT.current = tT.seq, "loginResume" !== tT.source && (0, pw.x)();
            const wT = (0, pw.c)(tT);
            RT || ST(wT), PT(null !== (TT = tT.highlight) && void 0 !== TT ? TT : null);
            const NT = "newPlayerDeal" === tT.source || "loginResume" === tT.source && void 0 !== tT.highlight && (0, eh.f)(YT).includes(tT.highlight);
            zT((TT => NT ? TT + 1 : 0)), ET(null), "gift" === tT.mode && tT.giftRecipientName ? hT.choose(tT.giftRecipientName, "prefilled") : hT.clear(), "gift" !== tT.mode || tT.giftRecipientName || HT()
          }
        } else zT(0)
      }), [yT, tT]), (0, pw.A)(yT, tT, (TT => {
        (0, Qw.reportAnalyticsClick)({
          id: "store.open",
          value: TT
        })
      }));
      const Tw = (0, eh.R)(),
        ww = null !== KT && null === Tw && null === (0, eh.i)((0, eh.b)(YT)) && (0, eh.f)(YT).includes(KT);
      (0, dT.useEffect)((() => {
        if (!KT) return;
        const TT = setTimeout((() => {
          PT(null)
        }), ww ? 15e3 : 4e3);
        return () => {
          clearTimeout(TT)
        }
      }), [KT, ww]), (0, dT.useLayoutEffect)((() => {
        if (!yT) return OT.current = null, void(CT.current = null);
        var TT, wT;
        if (DT) return OT.current = DT, void(null === (TT = pT.current) || void 0 === TT || null === (wT = TT.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === wT || wT.focus());
        const NT = aT.current;
        if (NT && OT.current) {
          const TT = CT.current;
          null !== TT && (NT.scrollTop = TT);
          const wT = NT.querySelector(`[data-store-item="${OT.current}"]`);
          if (wT) {
            const dT = wT.getBoundingClientRect(),
              yT = NT.getBoundingClientRect();
            wT.focus({
              preventScroll: null !== TT && dT.bottom > yT.top && dT.top < yT.bottom
            })
          }
          OT.current = null
        }
      }), [DT, yT]), (0, dT.useEffect)((() => {
        ET(null)
      }), [hT.query, DT]), (0, dT.useEffect)((() => {
        if (!iT) return;
        const TT = setTimeout((() => {
          cT(null)
        }), 8e3);
        return () => {
          clearTimeout(TT)
        }
      }), [iT]);
      const Nw = YT.superRankInfo,
        yw = YT.getOwnedCosmeticPacks(),
        rw = (0, to.q)(hT.query),
        xw = (0, to.e)({
          mode: rw,
          playerKnown: VT,
          superRankInfo: Nw,
          soldTierId: (0, IT.y)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: yw,
          packs: no.v,
          recipient: hT.recipient
        }),
        Yw = YT.isLoggedIn();
      (0, dT.useEffect)((() => {
        if (!Yw || !yT) return;
        const TT = (0, eh.f)(YT),
          wT = (0, pw.x)((wT => !0 !== wT.newPlayerDeal && !TT.includes(wT.item))),
          NT = wT && (0, to.m)(wT, no.v);
        wT && NT && ((0, Qw.reportAnalyticsClick)({
          id: "store.login_resume",
          value: wT.item
        }), (0, pw.j)(NT))
      }), [Yw, yT]);
      const Gw = yT && "gift" === rw,
        ow = (0, dT.useRef)(Gw);
      ow.current = Gw;
      const Vw = "none" !== hT.recipient.status,
        hw = (0, dT.useRef)(!1);
      (0, dT.useEffect)((() => {
        Gw ? Vw && !hw.current && (hw.current = !0, async function(TT) {
          var wT;
          if ("gift" === (null === (wT = (0, jh.o)()) || void 0 === wT ? void 0 : wT.show)) return void qh(jh.e);
          const NT = await (0, dw.getPremiumCurrencyWallet)();
          null !== NT && NT.ungiftable > 0 && TT() && qh(NT)
        }((() => ow.current))) : hw.current = !1
      }), [Gw, Vw]);
      const mw = (0, to.u)({
        superRankDaysLeft: xw.superRankDaysLeft,
        openedThisSession: ah || yT,
        seenNewItems: (0, pw.h)()
      });
      (0, dT.useEffect)((() => {
        (0, pw.w)(mw)
      }), [mw]);
      const Ww = "self" === rw,
        Rw = bh(yT, yT && Ww && "board" === FT.kind);
      if (!yT || !oT) return nT && vT(!1), null;
      const Sw = BT > WT && WT <= 700,
        Aw = !Sw && BT <= 420,
        Mw = "gift" === rw ? (0, to.j)(hT.recipient) : null,
        uw = null !== bT,
        fw = "gift" === rw ? {
          name: Mw,
          cosmetics: hT.recipientCosmetics,
          gift: !0
        } : {
          name: VT && YT.getPlayerName() || null,
          cosmetics: YT.getPlayerCosmetics(),
          gift: !1
        };

      function kw(TT, wT) {
        (0, Qw.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${wT?"gift":"self"}:${TT}`
        }), wT && (hT.recordGift(wT.name, TT), Xw(wT))
      }

      function Xw(TT) {
        (0, Qo.f)({
          name: TT.name,
          cosmetics: TT.cosmetics
        }), ST(zh), cT((wT => {
          var NT;
          return {
            name: TT.name,
            seq: (null !== (NT = null === wT || void 0 === wT ? void 0 : wT.seq) && void 0 !== NT ? NT : 0) + 1
          }
        }))
      }
      async function Uw(TT) {
        var wT, NT;
        if (ZT.current) return;
        ET(null), PT(null);
        const dT = "gift" === rw ? {
          name: (0, to.j)(hT.recipient),
          cosmetics: hT.recipientCosmetics
        } : null;
        if (dT && !dT.name) return void HT();
        const yT = "superRank" === TT ? (0, IT.y)(Date.now()).id : (0, vo.b)(TT),
          rT = (0, pw.f)();
        ZT.current = !0;
        const xT = await (0, Zo.f)(yT, null !== (wT = null === dT || void 0 === dT ? void 0 : dT.name) && void 0 !== wT ? wT : null, sT.d, rT);
        if (ZT.current = !1, !xT) return;
        gT(TT);
        const YT = await dw.premiumCurrencyWalletStore.purchase(yT, null !== (NT = null === dT || void 0 === dT ? void 0 : dT.name) && void 0 !== NT ? NT : null, xT, rT);
        if (gT(null), YT) return YT === Jo.d.rankTierNotSold && (0, Bw.e)(yT), void ET(YT);
        kw(TT, dT), dT ? (0, Io.i)(xT) : (0, yh.e)(yT)
      }
      const lw = xT()("Store", {
        StoreGift: "gift" === rw,
        StorePortrait: Sw,
        StoreCompact: Aw
      });
      let bw = null;
      if ("pack" === FT.kind) {
        const TT = FT.pack,
          wT = xw.packs.find((wT => wT.pack === TT)),
          NT = "error" === hT.recipient.status ? hT.recipient.error : null,
          dT = null !== LT && void 0 !== LT ? LT : NT;
        bw = (0, mT.jsx)("div", {
          ref: pT,
          className: "CosmeticShopContainer",
          children: (0, mT.jsx)(Co.d, {
            pack: TT,
            onBack: () => {
              ST(zh)
            },
            onPurchased: () => {
              kw(TT, null)
            },
            giftCta: wT && (0, mT.jsx)(YV.j, {
              state: "gift" === rw ? wT.state : "needsRecipient",
              item: TT,
              price: (gw = TT, "superRank" === gw ? (0, IT.y)(Date.now()).price : (0, vo.c)(gw)),
              busy: uw,
              onAct: () => {
                Uw(TT)
              },
              onNeedRecipient: () => {
                JT.current ? JT.current.focus() : (ST(zh), HT())
              },
              highlight: KT === TT
            }),
            giftNote: dT && rT(dT),
            recipientInput: (0, mT.jsx)(xV.d, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: rT("socialBar:enterPlayerName"),
              giftRecipient: hT,
              inputRef: JT,
              text: hT.query
            }),
            onBuyForYourself: hT.clear,
            ownedPacks: yw,
            startAsGift: "gift" === rw,
            highlightCta: KT === TT
          }, TT)
        })
      }
      var gw;
      "superRank" === FT.kind && null !== xw.superRank && (bw = (0, mT.jsx)("div", {
        ref: pT,
        className: xT()(lw, "StoreDetailView"),
        children: (0, mT.jsx)(wh, {
          state: xw.superRank.state,
          daysLeft: xw.superRankDaysLeft,
          wearer: fw,
          mode: rw,
          giftName: Mw,
          busy: uw,
          highlight: "superRank" === KT,
          purchaseError: LT,
          onBack: () => {
            ST(zh)
          },
          onChooseRecipient: () => {
            ST(zh), HT()
          },
          onAct: () => {
            Uw("superRank")
          }
        })
      }));
      const ew = null === bw;
      return ew && !nT && vT(!0), ew || nT ? (0, mT.jsxs)(mT.Fragment, {
        children: [bw, (0, mT.jsxs)("div", {
          ref: aT,
          className: lw,
          style: ew ? void 0 : sh,
          onScroll: TT => {
            ew && (CT.current = TT.currentTarget.scrollTop)
          },
          children: [(0, mT.jsx)("div", {
            className: "StoreTopRow",
            children: (0, mT.jsx)(rV.b, {
              selfName: VT ? YT.getPlayerName() : "",
              giftRecipient: hT,
              suggestionsVersion: null !== (wT = null === iT || void 0 === iT ? void 0 : iT.seq) && void 0 !== wT ? wT : 0,
              pulseSignal: ew ? UT : 0,
              disabled: uw || !VT
            })
          }), iT && (0, mT.jsxs)(Iw.d, {
            level: 3,
            className: "StoreNotice StoreNoticeGiftSent",
            onClick: () => {
              cT(null)
            },
            children: [(0, mT.jsx)(Oo.e, {
              showSignal: iT.seq
            }), to.c, " ", rT("store:giftSent", {
              name: iT.name
            })]
          }, iT.seq), !iT && LT && (0, mT.jsx)("div", {
            className: "StoreNotice StoreNoticeError",
            children: rT(LT)
          }), Ww && Rw.claimFailed, (0, mT.jsx)(tV, {
            layout: xw,
            hidden: !ew,
            mountAtOnce: null !== OT.current,
            bundleGift: "gift" === rw ? {
              recipientName: Mw,
              lookingUp: "pending" === hT.recipient.status,
              busy: uw,
              onNeedRecipient: HT,
              onSent: TT => {
                (0, Qw.reportAnalyticsClick)({
                  id: "store.purchase_done",
                  value: "gift:superGems"
                }), Xw({
                  name: TT,
                  cosmetics: hT.recipientCosmetics
                })
              }
            } : null,
            superRankTotalDays: (0, to.x)(Nw),
            busy: uw,
            highlightItem: KT,
            onOpen: function(TT) {
              (0, Qw.reportAnalyticsClick)({
                id: "store.item_open",
                value: TT
              }), ST((0, pw.d)(TT))
            },
            onAct: Uw,
            onNeedRecipient: HT,
            dailyDropTile: Ww && Rw.tile,
            rankWearer: fw,
            portrait: Sw,
            dealBanner: "self" === rw && null !== Tw && (0, mT.jsx)(ch, {
              view: Tw,
              highlight: KT,
              scrollSignal: qT,
              onScrolledIntoView: () => {
                zT(0)
              }
            })
          }), Rw.reveal]
        })]
      }) : bw
    }));
    var nh = NT(4389),
      vh = NT(11561),
      Jh = NT(11335),
      Oh = NT(5325),
      Ch = NT(2940),
      Zh = NT(1734),
      Ih = NT(5025),
      th = NT(5158),
      Qh = NT(5032),
      Hh = NT(5186),
      Tm = NT(5169),
      wm = NT(5211),
      Nm = NT(5044),
      dm = NT(4014),
      ym = NT(2890),
      rm = NT(2980),
      xm = NT(2555),
      Ym = NT(5138),
      Gm = NT(5132),
      om = NT(3024),
      Vm = NT(1257),
      hm = NT(5256),
      mm = NT(1143);

    function Wm(TT) {
      let {
        friends: wT,
        loading: NT,
        followsLeader: dT,
        showHiddenLocationWarning: yT
      } = TT;
      const {
        t: rT
      } = (0, GT.G)(), {
        userContext: xT
      } = (0, AT.b)();
      return (0, mT.jsxs)(hm.e, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [yT && (0, mT.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, mT.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, mT.jsx)(YT.d, {
              name: "info-circle"
            })
          }), (0, mT.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: rT("socialBar:locationIsHidden")
          })]
        }), (0, mT.jsx)(Tm.e, {
          label: (0, mT.jsxs)(mT.Fragment, {
            children: [(0, mT.jsx)(YT.d, {
              name: xm.e
            }), " ", rT("socialBar:friends")]
          }),
          meta: (0, mT.jsxs)(mT.Fragment, {
            children: [wT.length, wT.length >= (0, HT.d)(xT.getPlayerRanks()) && (0, mT.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: rT("socialBar:limitReached")
            })]
          })
        }), NT && (0, mT.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, mT.jsx)(bT.b, {})
        }), !NT && 0 === wT.length && (0, mT.jsx)("div", {
          className: "SocialMenuEmpty",
          children: rT("socialBar:noFriends")
        }), !NT && wT.length > 0 && (0, mT.jsx)("div", {
          className: "PlayerRows",
          children: (0, mT.jsx)(EY.d, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [wT],
            children: wT.map(((TT, NT) => (0, mT.jsx)(Qh.g, {
              playerSocialPreview: TT,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: TT => {
                bw.d.removeFriendFromState(TT)
              },
              zIndex: wT.length - NT,
              children: (0, mT.jsx)(Qh.d, {
                friend: TT,
                followsLeader: dT,
                analyticsSurface: "social_menu"
              })
            }, `${TT.name}_${TT.isError}`)))
          })
        })]
      })
    }

    function Bm(TT) {
      let {
        show: wT
      } = TT;
      return wT ? (0, mT.jsx)(Fm, {}) : null
    }

    function Fm() {
      const {
        t: TT
      } = (0, GT.G)(), {
        followsLeader: wT,
        partyInformation: NT
      } = (0, Ch.k)(), {
        loading: yT,
        friends: rT,
        requests: oT,
        invites: WT,
        sameNetwork: BT
      } = (0, bw.i)(), {
        hideSocialLocationFrom: FT
      } = (0, eT.i)(["hideSocialLocationFrom"]), RT = Vm.n && (0, HT.n)(FT), [ST, AT] = (0, dT.useState)(om.g);
      (0, dT.useEffect)((() => {
        (0, om.c)()
      }), []);
      const DT = oT.map((TT => TT.name)),
        {
          state: MT,
          recentRequesters: uT
        } = (0, Nm.l)(),
        fT = new Map([...("loaded" === MT.status ? MT.recentPlayers : []).map((TT => [TT.preview.name, TT])), ...uT.map((TT => [TT.name, TT]))]),
        kT = (0, mm.d)("(min-width: 600px) and (orientation: landscape)") && (0, hT.i)(),
        XT = (0, mT.jsxs)(mT.Fragment, {
          children: [(0, mT.jsxs)(hm.e, {
            className: "SocialMenuBox SocialMenuParty",
            children: [(0, mT.jsx)(Tm.e, {
              label: TT("socialBar:party")
            }), (0, mT.jsx)(Ih.b, {}), (0, mT.jsx)(th.e, {
              title: TT("socialBar:inviteFriendsToParty"),
              players: (0, th.j)(rT, NT),
              areFriends: !0,
              surface: "party_box",
              shownBeforeMore: 3
            })]
          }), Vm.n && !yT && BT.length > 0 && (0, mT.jsxs)(hm.e, {
            className: "SocialMenuBox SocialMenuSameNetwork",
            children: [(0, mT.jsx)(Tm.e, {
              label: (0, mT.jsxs)(mT.Fragment, {
                children: [(0, mT.jsx)(YT.d, {
                  name: "wifi"
                }), " ", TT("socialBar:sameNetwork")]
              }),
              meta: BT.length
            }), (0, mT.jsx)(Hh.e, {
              players: BT,
              friends: rT,
              followsLeader: wT
            })]
          })]
        }),
        UT = (0, mT.jsx)(Wm, {
          friends: rT,
          loading: yT,
          followsLeader: wT,
          showHiddenLocationWarning: RT
        });
      return (0, mT.jsx)("div", {
        className: "SocialMenu",
        children: (0, mT.jsxs)("div", {
          className: xT()("SocialMenuInner", {
            SocialMenuFriendsOwnColumn: kT
          }),
          children: [kT && (0, mT.jsx)("div", {
            className: "SocialMenuColumn",
            children: UT
          }), (0, mT.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [kT && XT, (0, mT.jsxs)(hm.e, {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, mT.jsx)(Tm.e, {
                label: TT("socialBar:addFriend")
              }), (0, mT.jsx)(Gm.e, {
                analyticsValue: "social_menu"
              }), (0, mT.jsx)(Ym.e, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), WT.length > 0 && (0, mT.jsxs)(hm.e, {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, mT.jsx)(Tm.e, {
                label: TT("socialBar:invites"),
                meta: WT.length
              }), WT.map((wT => (0, mT.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, mT.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, mT.jsx)(dm.d, {
                    invite: wT
                  })
                }), (0, mT.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, mT.jsx)(dm.g, {
                    invite: wT
                  })
                }), (0, mT.jsx)(VT.m, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, ym.e)(wT)
                  },
                  analyticsClick: (0, ym.g)(wT, !0, "social_menu"),
                  children: "playRequest" === wT.destination.kind ? TT("general:accept") : TT("general:join")
                }), (0, mT.jsx)(Zh.e, {
                  tooltipInner: (0, mT.jsx)(mT.Fragment, {
                    children: TT("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, mT.jsx)(VT.j, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === ST || void 0 === ST ? void 0 : ST.kind) && ST.inviteId === wT.id,
                    onClick: () => {
                      bw.d.declineInvite(wT.id)
                    },
                    analyticsClick: (0, ym.g)(wT, !1, "social_menu"),
                    children: (0, mT.jsx)(YT.d, {
                      name: "xmark"
                    })
                  })
                })]
              }, wT.id)))]
            }), (0, mT.jsxs)(hm.e, {
              className: xT()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !yT && 0 === oT.length
              }),
              children: [(0, mT.jsx)(Tm.e, {
                label: (0, mT.jsxs)(mT.Fragment, {
                  children: [(0, mT.jsx)(YT.d, {
                    name: xm.g
                  }), " ", TT("socialBar:requests")]
                }),
                meta: (0, mT.jsxs)(mT.Fragment, {
                  children: [oT.length, oT.length === HT.r && (0, mT.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: TT("socialBar:limitReached")
                  })]
                })
              }), yT && (0, mT.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, mT.jsx)(bT.b, {})
              }), !yT && 0 === oT.length && (0, mT.jsx)("div", {
                className: "SocialMenuEmpty",
                children: TT("socialBar:noFriendRequests")
              }), !yT && oT.length > 0 && (0, mT.jsx)("div", {
                className: "PlayerRows",
                children: (0, mT.jsx)(EY.d, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [oT],
                  children: oT.map(((wT, NT) => {
                    const dT = fT.get(wT.name);
                    return (0, mT.jsxs)(Qh.g, {
                      playerSocialPreview: wT,
                      zIndex: oT.length - NT,
                      padDefaultFocus: (0, om.f)(ST, wT.name, NT),
                      status: dT && (0, mT.jsx)(wm.b, {
                        gameNameWithVariation: dT.gameNameWithVariation,
                        isPrivateLobby: dT.isPrivateLobby
                      }),
                      children: [(0, mT.jsx)(Zh.e, {
                        tooltipInner: (0, mT.jsx)(mT.Fragment, {
                          children: TT("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, mT.jsx)(VT.f, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            AT((0, om.e)(DT, NT)), (0, rm.e)(wT.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, mT.jsx)(YT.d, {
                            name: "check"
                          })
                        })
                      }), (0, mT.jsx)(Zh.e, {
                        tooltipInner: (0, mT.jsx)(mT.Fragment, {
                          children: TT("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, mT.jsx)(VT.j, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            AT((0, om.e)(DT, NT)), (0, rm.e)(wT.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, mT.jsx)(YT.d, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${wT.name}_${wT.isError}`)
                  }))
                })
              })]
            }), (0, mT.jsx)(wm.h, {})]
          }), !kT && (0, mT.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [XT, UT]
          })]
        })
      })
    }
    var Rm = NT(5009),
      Sm = NT(4298),
      Am = NT(4848),
      Dm = NT(3031),
      Mm = NT(4979),
      um = NT(1955);
    let fm = null,
      km = 0;
    var Xm = NT(37467),
      Um = NT(1180),
      lm = NT(4820);

    function bm(TT) {
      let {
        count: wT,
        claiming: NT
      } = TT;
      const {
        t: dT
      } = (0, GT.G)();
      return 0 === wT ? null : (0, mT.jsx)(VT.m, {
        className: "SeasonPassClaimAllButton",
        loading: NT,
        onClick: () => {
          bx.b.claimAll().catch((TT => {
            console.error("Failed to claim all season pass rewards", TT)
          }))
        },
        children: dT("seasonPass:claimAll", {
          count: wT
        })
      })
    }

    function gm(TT) {
      let {
        view: wT,
        claiming: NT,
        tabs: dT
      } = TT;
      const {
        t: yT
      } = (0, GT.G)(), {
        userContext: rT
      } = (0, AT.b)(), {
        config: oT,
        state: VT,
        tier: hT,
        xpIntoTier: WT,
        xpForNextTier: BT,
        placeholder: FT
      } = wT, RT = Date.now(), ST = (0, Mm.p)(wT, RT), DT = hT >= oT.tierCount, MT = !FT && ST && !DT && BT > 0, uT = BT > 0 && !DT ? Math.min(100, WT / BT * 100) : 100, fT = (0, Mm.i)(wT, RT);
      return (0, mT.jsxs)("header", {
        className: xT()("SeasonPassHeader", {
          SeasonPassHeaderWithTabs: null !== dT
        }),
        children: [(0, mT.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, mT.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, mT.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: yT("seasonPass:titleSeason", {
                season: (0, lV.M)(yT, VT.seasonId)
              })
            }), (0, mT.jsx)(Zh.b, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, mT.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, mT.jsx)("li", {
                  children: yT("seasonPass:infoEarnXp", {
                    xp: Xm.d
                  })
                }), (0, mT.jsx)("li", {
                  children: yT("seasonPass:infoTiers", {
                    xp: oT.xpPerTier,
                    tiers: oT.tierCount
                  })
                }), (0, mT.jsx)("li", {
                  children: yT("seasonPass:infoTracks")
                }), (0, mT.jsx)("li", {
                  children: yT("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, mT.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, mT.jsx)(YT.d, {
              name: "hourglass"
            }), " ", ST ? yT("seasonPass:endsIn", {
              time: (0, lm.b)((wT.endsAtMs - RT) / 6e4)
            }) : (0, lV.d)(wT.claimEndsAtMs, yT, RT)]
          })]
        }), (0, mT.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, mT.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, mT.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: yT("seasonPass:tier"),
              "aria-label": FT ? void 0 : `${yT("seasonPass:tier")} ${hT}`,
              children: !FT && hT
            }), (0, mT.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": FT ? void 0 : Math.round(uT),
              "aria-busy": FT,
              children: [(0, mT.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${uT}%`
                }
              }), (0, mT.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!FT && DT && yT("seasonPass:passComplete"), MT && yT("seasonPass:xpProgress", {
                  xp: WT,
                  xpForNextTier: BT
                })]
              })]
            }), MT && (0, mT.jsxs)(mT.Fragment, {
              children: [(0, mT.jsx)(YT.d, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, mT.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: hT + 1
              })]
            })]
          }), (0, mT.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [ST && !DT && fT && (0, mT.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, mT.jsx)(YT.d, {
                name: "angles-up"
              }), " ", yT("seasonPass:xpBoostActive", {
                multiplier: fT.multiplier,
                time: (0, lm.b)(Math.ceil((fT.endsAtMs - RT) / 6e4))
              })]
            }), ST && !DT && !fT && (0, mT.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: yT("seasonPass:playToEarn")
            }), rT.type === Um.d.ANONYMOUS && (0, mT.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: yT("seasonPass:logInToKeep")
            })]
          })]
        }), (0, mT.jsx)(bm, {
          count: wT.claimable.length,
          claiming: NT
        }), null !== dT && (0, mT.jsx)(pr.e, {
          className: "SeasonPassHeaderTabs",
          ariaLabel: yT("seasonPass:title"),
          options: [{
            value: "pass",
            label: yT("seasonPass:passTab")
          }, {
            value: "gifting",
            label: `\ud83c\udf81 ${yT("seasonPass:giftingTab")}`
          }],
          value: dT.value,
          onChange: dT.onChange,
          padTabs: "2"
        })]
      })
    }
    var em = NT(4861),
      Lm = NT(4743),
      Em = NT(37470),
      im = NT(37487),
      cm = NT(37479);

    function Km(TT) {
      let {
        view: wT
      } = TT;
      const {
        t: NT,
        selectedLanguage: yT
      } = (0, GT.G)(), {
        config: rT,
        state: xT
      } = wT, YT = rT.tierCount, oT = (0, Mm.p)(wT) ? (0, Am.g)(rT, xT.xp, YT) : null, [hT, WT] = (0, dT.useState)(null), BT = (0, dT.useRef)(!0);
      if ((0, dT.useEffect)((() => (BT.current = !0, () => {
          BT.current = !1
        })), []), null === oT && null === hT) return null;
      return (0, mT.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, mT.jsx)(Zh.e, {
          tooltipInner: (0, mT.jsx)("div", {
            className: "CircleInfoTooltip",
            children: NT(xT.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, mT.jsx)(VT.m, {
            loading: null !== hT,
            onClick: () => {
              null !== oT && null === hT && (async TT => {
                const wT = (0, Am.f)(rT, {
                  tier: YT,
                  track: xT.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, cm.d)(NT, yT.code, wT, YT, TT)) return;
                WT(TT);
                const dT = await (0, cm.e)(YT, TT);
                BT.current && WT(null), null !== dT && pN.f.showMessage({
                  translationKey: dT
                })
              })(oT)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${YT}:${oT}`
            },
            children: (0, mT.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [NT("seasonPass:unlockAll"), (0, mT.jsx)("span", {
                children: "\xb7"
              }), (0, mT.jsx)(Kh.d, {
                amount: null !== oT && void 0 !== oT ? oT : hT
              })]
            })
          })
        })
      })
    }
    var jm = NT(37493),
      Pm = NT(6662);
    const qm = {
      display: "none"
    };

    function zm(TT) {
      const [wT, NT] = (0, dT.useState)({
        show: TT,
        key: 0,
        hiddenKeys: []
      });
      wT.show !== TT && NT(TT ? {
        ...wT,
        show: TT
      } : {
        show: TT,
        key: wT.key + 1,
        hiddenKeys: [...wT.hiddenKeys, wT.key]
      });
      const yT = wT.hiddenKeys.length > 0;
      return (0, dT.useEffect)((() => {
        if (yT) return (0, wV.e)((() => {
          NT((TT => ({
            ...TT,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: 2e3
        })
      }), [yT]), TT ? {
        keys: [...wT.hiddenKeys, wT.key],
        shownKey: wT.key
      } : {
        keys: wT.hiddenKeys,
        shownKey: null
      }
    }
    const sm = {
        left: 1,
        right: 1
      },
      am = {
        left: 0,
        right: 0
      };

    function pm(TT) {
      var wT, NT;
      let {
        view: yT,
        claimingKeys: rT,
        hyperWaitingCount: YT,
        onClaim: oT,
        hidden: VT = !1
      } = TT;
      const {
        t: hT
      } = (0, GT.G)(), WT = (0, dT.useRef)(null), BT = (0, dT.useRef)(null);
      (0, gV.e)(BT);
      const {
        config: FT,
        tier: RT,
        xpIntoTier: ST,
        xpForNextTier: DT,
        state: MT
      } = yT, uT = (0, AT.b)().userContext.getOwnedCosmeticPacks(), fT = (0, Mm.p)(yT), kT = (0, im.f)(MT.hasHyperRank, fT), XT = (0, dT.useRef)(!1);
      (0, dT.useLayoutEffect)((() => {
        yT.placeholder || (XT.current = !1)
      }), [yT.placeholder]);
      const UT = null !== (wT = null === (NT = yT.claimable[0]) || void 0 === NT ? void 0 : NT.tier) && void 0 !== wT ? wT : Math.min(RT + 1, FT.tierCount),
        {
          drawn: lT,
          allDrawn: bT,
          show: gT,
          showAll: eT
        } = (0, Pm.i)(FT.tierCount, nm, VT),
        LT = (0, dT.useRef)(null);
      (0, dT.useLayoutEffect)((() => {
        const TT = WT.current;
        if (!XT.current) {
          const wT = TT.querySelector(`[data-tier="${UT}"]`).getBoundingClientRect(),
            NT = TT.getBoundingClientRect();
          TT.scrollLeft += wT.left - NT.left - .3 * TT.clientWidth, TT.scrollTop += wT.top - NT.top - .3 * TT.clientHeight, LT.current = {
            left: TT.scrollLeft,
            top: TT.scrollTop
          }
        }
        bT || gT((0, Pm.c)(TT, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [UT, yT.placeholder]), (0, dT.useLayoutEffect)((() => {
        if (bT) return;
        const TT = WT.current;
        return (0, Pm.g)(TT, (() => {
          gT((0, Pm.c)(TT, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [bT, gT]), (0, dT.useEffect)((() => {
        const TT = WT.current;

        function wT(wT) {
          XT.current = !0, Math.abs(wT.deltaY) <= Math.abs(wT.deltaX) || TT.scrollWidth <= TT.clientWidth || (wT.preventDefault(), TT.scrollLeft += wT.deltaY)
        }
        return TT.addEventListener("wheel", wT, {
          passive: !1
        }), () => {
          TT.removeEventListener("wheel", wT)
        }
      }), []);
      const ET = DT > 0 ? ST / DT : 1;
      return (0, mT.jsxs)("div", {
        className: xT()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !MT.hasHyperRank
        }),
        style: VT ? qm : void 0,
        children: [(0, mT.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, mT.jsxs)("div", {
            className: xT()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !MT.hasHyperRank || kT
            }),
            ref: BT,
            children: [(0, mT.jsx)(Lm.b, {
              track: "hyper",
              name: hT("seasonPass:hyperTrack"),
              locked: !MT.hasHyperRank
            }), (0, mT.jsx)(im.d, {
              waitingCount: YT,
              hasHyperRank: MT.hasHyperRank,
              accruing: fT
            })]
          }), (0, mT.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, mT.jsx)(Lm.b, {
              track: "free",
              name: hT("seasonPass:freeTrack")
            })
          })]
        }), (0, mT.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: WT,
          onPointerDown: () => {
            XT.current = !0
          },
          onScroll: TT => {
            const wT = LT.current,
              {
                scrollLeft: NT,
                scrollTop: dT
              } = TT.currentTarget;
            bT || (null === wT || void 0 === wT ? void 0 : wT.left) === NT && wT.top === dT || eT()
          },
          children: (0, mT.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [FT.tiers.map((TT => {
              const wT = TT.tier,
                NT = function(TT, wT, NT) {
                  if (TT <= wT) return "reached";
                  return NT && TT === wT + 1 ? "earning" : "locked"
                }(wT, RT, fT),
                dT = "earning" === NT,
                xT = wT === FT.tierCount,
                YT = function(TT, wT, NT, dT, yT) {
                  const rT = Math.max(0, Math.min(1, yT));
                  if (TT < wT) return sm;
                  const xT = dT && wT < NT;
                  return TT === wT ? xT ? {
                    left: 1,
                    right: Math.min(1, 2 * rT)
                  } : sm : xT && TT === wT + 1 ? {
                    left: 0 === wT ? rT : Math.max(0, 2 * rT - 1),
                    right: 0
                  } : am
                }(wT, RT, FT.tierCount, fT, ET);
              return (0, mT.jsx)(Jm, {
                tierRewards: TT,
                final: xT,
                drawTiles: xT || wT >= lT.from && wT <= lT.to,
                nodeState: NT,
                roadFillLeft: YT.left,
                roadFillRight: YT.right,
                progress: dT ? ET : 0,
                freeState: yT.tileState({
                  tier: wT,
                  track: "free"
                }),
                hyperState: yT.tileState({
                  tier: wT,
                  track: "hyper"
                }),
                freeClaiming: rT.has((0, Mm.u)({
                  tier: wT,
                  track: "free"
                })),
                hyperClaiming: rT.has((0, Mm.u)({
                  tier: wT,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, lV.g)(FT, {
                  tier: wT,
                  track: "free"
                }, uT),
                hyperOwnedSuperGems: (0, lV.g)(FT, {
                  tier: wT,
                  track: "hyper"
                }, uT),
                hasHyperRank: MT.hasHyperRank,
                onClaim: oT
              }, wT)
            })), !yT.placeholder && (0, mT.jsx)(Km, {
              view: yT
            })]
          })
        })]
      })
    }
    const nm = 2;
    const Jm = (0, dT.memo)((function(TT) {
      let {
        tierRewards: wT,
        final: NT,
        drawTiles: dT,
        nodeState: yT,
        roadFillLeft: rT,
        roadFillRight: YT,
        progress: GT,
        freeState: oT,
        hyperState: VT,
        freeClaiming: hT,
        hyperClaiming: WT,
        freeOwnedSuperGems: BT,
        hyperOwnedSuperGems: FT,
        hasHyperRank: RT,
        onClaim: ST
      } = TT;
      const {
        tier: AT
      } = wT;
      return (0, mT.jsxs)("div", {
        className: xT()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: NT
        }),
        "data-tier": AT,
        children: [(0, mT.jsx)(Zm, {
          tier: AT,
          track: "hyper",
          reward: dT ? wT.hyper : null,
          tileState: VT,
          claiming: WT,
          ownedSuperGems: FT,
          hyperMark: Cm(RT, VT),
          final: NT,
          onClaim: ST
        }), (0, mT.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, mT.jsx)(Om, {
            side: "left",
            fill: rT
          }), (0, mT.jsx)(Om, {
            side: "right",
            fill: YT
          }), (0, mT.jsx)(jm.e, {
            tier: AT,
            state: yT,
            progress: GT
          })]
        }), (0, mT.jsx)(Zm, {
          tier: AT,
          track: "free",
          reward: dT ? wT.free : null,
          tileState: oT,
          claiming: hT,
          ownedSuperGems: BT,
          hyperMark: null,
          final: NT,
          onClaim: ST
        })]
      })
    }));

    function Om(TT) {
      let {
        side: wT,
        fill: NT
      } = TT;
      return (0, mT.jsx)("span", {
        className: xT()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === wT,
          SeasonPassTrackRoadRight: "right" === wT,
          SeasonPassTrackRoadFilled: NT >= 1
        }),
        children: NT > 0 && NT < 1 && (0, mT.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": NT
          }
        })
      })
    }

    function Cm(TT, wT) {
      return TT ? null : "claimed" === wT ? "bolt" : "padlock"
    }

    function Zm(TT) {
      let {
        tier: wT,
        track: NT,
        reward: dT,
        tileState: yT,
        claiming: rT,
        ownedSuperGems: xT,
        hyperMark: YT,
        final: oT,
        onClaim: VT
      } = TT;
      const {
        t: hT
      } = (0, GT.G)();
      return dT ? (0, mT.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${NT}`,
        children: (0, mT.jsx)(em.h, {
          reward: dT,
          tileState: yT,
          track: NT,
          size: "large",
          onClaim: () => {
            VT({
              tier: wT,
              track: NT
            })
          },
          claiming: rT,
          hyperMark: YT,
          ownedSuperGems: xT,
          onPreview: () => {
            (0, Em.m)(dT, {
              tier: wT,
              track: NT
            })
          },
          children: oT && (0, mT.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: hT("seasonPass:finalReward")
          })
        })
      }) : (0, mT.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${NT}`
      })
    }
    var Im = NT(4991),
      tm = (NT(37498), NT(6626)),
      Qm = NT(4709);

    function Hm(TT, wT) {
      return null === TT ? {
        name: wT("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : TW(TT)
    }

    function TW(TT) {
      var wT;
      return {
        name: null !== (wT = no.b[TT].displayName) && void 0 !== wT ? wT : TT,
        previewUrl: (0, Qm.d)(TT)
      }
    }
    var wW = NT(1535);

    function NW(TT) {
      let {
        className: wT,
        onBeforeOpen: NT
      } = TT;
      const {
        t: dT
      } = (0, GT.G)();
      return (0, Fw.usePurchasesAllowed)() ? (0, mT.jsxs)(VT.m, {
        className: wT,
        onClick: () => {
          null === NT || void 0 === NT || NT(), (0, pw.j)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, mT.jsx)(YT.d, {
          name: "gift"
        }), " ", dT("store:sendGift")]
      }) : null
    }

    function dW(TT, wT, NT) {
      let dT = null;
      return null !== NT && (dT = NT.unlocked[wT] ? 0 : TT.superGems - NT.superGems), {
        pack: TT.pack,
        earnedBy: (0, mT.jsx)(Kh.d, {
          amount: TT.superGems
        }),
        toGo: dT
      }
    }

    function yW(TT, wT) {
      (0, Em.j)((0, mT.jsx)(rW, {
        prize: TT,
        accruing: wT
      }))
    }

    function rW(TT) {
      let {
        prize: {
          pack: wT,
          earnedBy: NT,
          toGo: yT,
          topPlaces: rT
        },
        accruing: oT
      } = TT;
      const {
        t: VT
      } = (0, GT.G)(), hT = Hm(wT, VT), WT = (0, dT.useMemo)((() => null === wT ? null : (0, lV.k)(wT)), [wT]), BT = function(TT, wT, NT) {
        if (null === wT) return null;
        if (0 === wT) return TT("seasonPass:giftingUnlocked");
        return NT ? TT("seasonPass:giftingPreviewLocked", {
          superGems: wT.toLocaleString()
        }) : TT("seasonPass:seasonOver")
      }(VT, yT, oT);
      return (0, mT.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, mT.jsx)(wW.b, {
          children: hT.name
        }), (0, mT.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, mT.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: NT
          }), (0, mT.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, mT.jsx)(YT.d, {
              name: "gift"
            }), VT("seasonPass:giftingTab")]
          })]
        }), (0, mT.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== WT && (0, mT.jsx)(Em.c, {
            outfit: WT
          }), null === WT && (0, mT.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, mT.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== hT.previewUrl && (0, mT.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: hT.previewUrl,
                alt: "",
                draggable: !1
              }), null === hT.previewUrl && (0, mT.jsx)(YT.d, {
                name: "crown"
              })]
            })
          })]
        }), null === wT && (0, mT.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: VT("seasonPass:giftingUltraCharacterText")
        }), null !== wT && void 0 !== rT && (0, mT.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, mT.jsx)(cV.d, {
            tier: no.b[wT].tier
          }), VT("seasonPass:giftingTopPrizeText", {
            places: rT
          })]
        }), null !== BT && (0, mT.jsxs)("div", {
          className: xT()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === yT
          }),
          children: [(0, mT.jsx)(YT.d, {
            name: 0 === yT ? "check" : "lock"
          }), BT]
        }), 0 !== yT && oT && (0, mT.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, mT.jsx)(NW, {
            onBeforeOpen: Em.f
          })
        })]
      })
    }
    var xW = NT(4961);

    function YW(TT) {
      let {
        config: wT,
        own: NT,
        accruing: dT
      } = TT;
      const {
        t: yT
      } = (0, GT.G)(), rT = (0, Fw.usePurchasesAllowed)(), xT = (0, xW.f)(dT && rT);
      return (0, mT.jsxs)(Iw.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, mT.jsxs)("div", {
          children: [(0, mT.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, mT.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: yT("seasonPass:giftingExplainerTitle")
            }), (0, mT.jsx)(Zh.b, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, mT.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, mT.jsx)("li", {
                  children: yT("seasonPass:giftingUltraCharacterText")
                }), (0, mT.jsx)("li", {
                  children: yT("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, mT.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: yT("seasonPass:giftingExplainerText")
          })]
        }), (0, mT.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [wT.tiers.map(((TT, wT) => (0, mT.jsx)(GW, {
            prize: dW(TT, wT, NT),
            accruing: dT
          }, TT.pack))), (0, mT.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), wT.topPacks.map(((TT, wT) => {
            let {
              pack: rT,
              places: xT
            } = TT;
            return (0, mT.jsx)(GW, {
              prize: {
                pack: rT,
                earnedBy: yT("seasonPass:giftingTopPlaces", {
                  places: xT
                }),
                toGo: null !== NT && void 0 !== NT && NT.topPacksOwned[wT] ? 0 : null,
                topPlaces: xT
              },
              accruing: dT
            }, rT)
          })), (0, mT.jsx)(GW, {
            prize: {
              pack: null,
              earnedBy: yT("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: dT
          })]
        }), dT && (0, mT.jsx)(NW, {
          className: "SeasonGiftingExplainerCta"
        }), xT && (0, mT.jsx)(xW.c, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function GW(TT) {
      let {
        prize: wT,
        accruing: NT
      } = TT;
      const {
        t: dT
      } = (0, GT.G)(), yT = Hm(wT.pack, dT);
      return (0, mT.jsxs)("button", {
        type: "button",
        className: xT()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === wT.pack
        }),
        onClick: () => {
          yW(wT, NT)
        },
        children: [(0, mT.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== yT.previewUrl && (0, mT.jsx)("img", {
            src: yT.previewUrl,
            alt: "",
            draggable: !1
          }), null === yT.previewUrl && (0, mT.jsx)(YT.d, {
            name: "crown"
          })]
        }), (0, mT.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: yT.name
        }), (0, mT.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: wT.earnedBy
        })]
      })
    }
    NT(37504);
    var oW = NT(6635),
      VW = NT(4842),
      hW = NT(4643);

    function mW(TT) {
      var wT, NT;
      let {
        leaderboard: dT,
        config: yT,
        accruing: rT
      } = TT;
      const {
        t: oT
      } = (0, GT.G)(), VT = (0, tm.e)(dT), hT = (0, Qm.d)((0, oW.f)(yT).pack), {
        userContext: WT
      } = (0, AT.b)(), BT = (0, oW.g)(yT.tiers, dT.own.superGems, WT.playerHasRank("developer"), !0 === dT.totalsForAll) ? dT.own.superGems : null, FT = yT.tiers.length, RT = void 0 !== dT.around && dT.around.length > 0 ? dT.around : null, ST = null !== RT && RT[0].rank > (null !== (wT = null === (NT = dT.entries.at(-1)) || void 0 === NT ? void 0 : NT.rank) && void 0 !== wT ? wT : 0) + 1;
      return (0, mT.jsxs)(Iw.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, mT.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: oT("seasonPass:giftingLeaderboard")
        }), 0 === dT.entries.length && (0, mT.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: oT("seasonPass:giftingEmpty")
        }), dT.entries.length > 0 && (0, mT.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: dT.entries.map((TT => (0, mT.jsx)(WW, {
            entry: TT,
            totalsForAll: !0 === dT.totalsForAll,
            config: yT,
            accruing: rT,
            topPackUrl: hT,
            lastTier: FT
          }, TT.player.name)))
        }), null !== RT && (0, mT.jsxs)("div", {
          className: xT()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === dT.totalsForAll
          }),
          children: [ST && (0, mT.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, mT.jsx)(YT.d, {
              name: "ellipsis"
            })
          }), (0, mT.jsx)("ol", {
            className: xT()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !ST
            }),
            role: "list",
            children: RT.map((TT => (0, mT.jsx)(WW, {
              entry: TT,
              totalsForAll: !0 === dT.totalsForAll,
              config: yT,
              accruing: rT,
              topPackUrl: hT,
              lastTier: FT
            }, TT.player.name)))
          })]
        }), null === RT && null !== VT && (0, mT.jsxs)("div", {
          className: xT()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === dT.totalsForAll
          }),
          children: ["number" === typeof VT && (0, mT.jsxs)(mT.Fragment, {
            children: [(0, mT.jsx)("span", {
              className: "SeasonGiftingRank",
              children: VT.toLocaleString()
            }), (0, mT.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: oT("seasonPass:giftingYou")
            })]
          }), "unnumbered" === VT && (0, mT.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: oT("seasonPass:giftingYou")
          }), "unranked" === VT && (0, mT.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: oT("seasonPass:giftingNotRanked", {
              places: VW.f.toLocaleString()
            })
          }), (0, mT.jsx)(RW, {
            superGems: BT,
            lastTier: FT
          })]
        })]
      })
    }

    function WW(TT) {
      let {
        entry: wT,
        totalsForAll: NT,
        config: dT,
        accruing: yT,
        topPackUrl: rT,
        lastTier: oT
      } = TT;
      const {
        t: VT
      } = (0, GT.G)();
      return (0, mT.jsxs)("li", {
        className: xT()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: wT.isOwn,
          SeasonGiftingRowTop: null !== wT.topPlace
        }),
        children: [(0, mT.jsx)("span", {
          className: "SeasonGiftingRank",
          children: wT.rank.toLocaleString()
        }), (0, mT.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, mT.jsx)(hW.i, {
            playerSocialPreview: {
              ...wT.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), NT && (0, mT.jsx)(FW, {
          topPlace: wT.topPlace,
          config: dT,
          accruing: yT
        }), !NT && (0, mT.jsxs)(mT.Fragment, {
          children: [1 === wT.topPlace && (0, mT.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: VT("seasonPass:giftingWinsCharacter"),
            "aria-label": VT("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, mT.jsx)(YT.d, {
              name: "crown"
            })
          }), null !== wT.topPlace && null !== rT && (0, mT.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: rT,
            alt: VT("seasonPass:giftingWinsCape"),
            title: VT("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, mT.jsx)(RW, {
          superGems: wT.superGems,
          lastTier: oT
        })]
      })
    }
    const BW = {
      seasonGifting1GiftBot: "robot"
    };

    function FW(TT) {
      let {
        topPlace: wT,
        config: NT,
        accruing: dT
      } = TT;
      const {
        t: yT
      } = (0, GT.G)(), rT = (0, AT.b)().userContext.getOwnedCosmeticPacks();
      if (null === wT) return null;
      const oT = [];
      1 === wT && oT.push({
        key: "ultra",
        name: yT("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: yT("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const VT = [...NT.topPacks].sort(((TT, wT) => TT.places - wT.places));
      for (const {
          pack: xT,
          places: YT
        }
        of VT)
        if (wT <= YT) {
          var hT;
          const TT = TW(xT);
          oT.push({
            key: xT,
            name: TT.name,
            previewUrl: TT.previewUrl,
            icon: null !== (hT = BW[xT]) && void 0 !== hT ? hT : null,
            prize: {
              pack: xT,
              earnedBy: yT("seasonPass:giftingTopPlaces", {
                places: YT
              }),
              toGo: rT.includes(xT) ? 0 : null,
              topPlaces: YT
            }
          })
        } return (0, mT.jsx)(mT.Fragment, {
        children: oT.map((TT => {
          let {
            key: wT,
            name: NT,
            previewUrl: yT,
            icon: rT,
            prize: GT
          } = TT;
          return (0, mT.jsxs)("button", {
            type: "button",
            className: xT()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === rT
            }),
            title: NT,
            "aria-label": NT,
            onClick: () => {
              yW(GT, dT)
            },
            children: [null !== rT && (0, mT.jsx)(YT.d, {
              name: rT
            }), null === rT && null !== yT && (0, mT.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: yT,
              alt: "",
              draggable: !1
            })]
          }, wT)
        }))
      })
    }

    function RW(TT) {
      let {
        superGems: wT,
        lastTier: NT
      } = TT;
      const {
        t: dT
      } = (0, GT.G)();
      return null === wT ? (0, mT.jsx)(Zh.b, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: dT("seasonPass:giftingTotalsHidden", {
          tier: NT
        })
      }) : (0, mT.jsx)(Kh.d, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: wT
      })
    }

    function SW(TT) {
      var wT, NT;
      let {
        config: yT,
        own: rT,
        accruing: oT
      } = TT;
      const {
        t: VT
      } = (0, GT.G)(), hT = null !== (wT = null === rT || void 0 === rT ? void 0 : rT.superGems) && void 0 !== wT ? wT : 0, WT = null !== (NT = null === rT || void 0 === rT ? void 0 : rT.unlocked) && void 0 !== NT ? NT : [], BT = yT.tiers[yT.tiers.length - 1], FT = null !== rT && WT.every(Boolean), RT = Math.min((0, oW.b)(yT.tiers, hT), yT.tiers.length - 1);
      return (0, mT.jsxs)(Iw.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, mT.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, mT.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: VT("seasonPass:giftingYourGifts")
          }), FT && oT && (0, mT.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: VT("seasonPass:giftingAllUnlocked")
          }), !oT && (0, mT.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: VT("seasonPass:seasonOver")
          })]
        }), null !== rT && (0, mT.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": VT("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": BT.superGems,
          "aria-valuenow": Math.min(hT, BT.superGems),
          "aria-valuetext": VT("seasonPass:giftingTotalA11y", {
            superGems: hT.toLocaleString()
          })
        }), (0, mT.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: yT.tiers.map(((TT, wT) => {
            const NT = TW(TT.pack),
              GT = (0, tm.d)(yT.tiers, wT, hT);
            return (0, mT.jsxs)(dT.Fragment, {
              children: [(0, mT.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, mT.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * GT + "%"
                  }
                }), null !== rT && wT === RT && (0, mT.jsx)(Iw.d, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": GT
                  },
                  children: (0, mT.jsx)(Kh.d, {
                    amount: hT
                  })
                })]
              }), (0, mT.jsxs)("button", {
                type: "button",
                className: xT()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: WT[wT]
                }),
                onClick: () => {
                  yW(dW(TT, wT, rT), oT)
                },
                children: [(0, mT.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, mT.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: VT("seasonPass:previewTier", {
                      tier: wT + 1
                    })
                  }), null !== NT.previewUrl && (0, mT.jsx)("img", {
                    src: NT.previewUrl,
                    alt: "",
                    draggable: !1
                  }), WT[wT] && (0, mT.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: VT("seasonPass:giftingUnlocked"),
                    children: (0, mT.jsx)(YT.d, {
                      name: "check"
                    })
                  })]
                }), (0, mT.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: NT.name
                }), (0, mT.jsx)(Kh.d, {
                  className: "SeasonGiftingRoadAmount",
                  amount: TT.superGems
                })]
              })]
            }, TT.pack)
          }))
        })]
      })
    }

    function AW(TT) {
      let {
        message: wT,
        onRetry: NT
      } = TT;
      const {
        t: dT
      } = (0, GT.G)();
      return (0, mT.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, mT.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: wT
        }), (0, mT.jsx)(VT.f, {
          className: "SeasonPassScreenRetry",
          onClick: NT,
          children: dT("seasonPass:retry")
        })]
      })
    }
    var DW = NT(6644);

    function MW(TT) {
      let {
        seasonId: wT,
        config: NT,
        accruing: dT
      } = TT;
      const {
        t: yT
      } = (0, GT.G)(), {
        state: rT,
        retry: xT
      } = (0, DW.b)(wT, !0), YT = (0, AT.b)().userContext.getOwnedCosmeticPacks(), oT = "loaded" === rT.status ? {
        superGems: rT.leaderboard.own.superGems,
        unlocked: (0, tm.f)(NT.tiers, rT.leaderboard.own.superGems, YT),
        topPacksOwned: NT.topPacks.map((TT => {
          let {
            pack: wT
          } = TT;
          return YT.includes(wT)
        }))
      } : null;
      return (0, mT.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, mT.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === rT.status && (0, mT.jsxs)(mT.Fragment, {
            children: [(0, mT.jsx)(SW, {
              config: NT,
              own: null,
              accruing: dT
            }), (0, mT.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, mT.jsx)(bT.b, {})
            })]
          }), "error" === rT.status && (0, mT.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, mT.jsx)(AW, {
              message: yT("seasonPass:errorLoadGifting"),
              onRetry: xT
            })
          }), "loaded" === rT.status && null !== oT && (0, mT.jsxs)(mT.Fragment, {
            children: [(0, mT.jsx)(SW, {
              config: NT,
              own: oT,
              accruing: dT
            }), (0, mT.jsx)(mW, {
              leaderboard: rT.leaderboard,
              config: NT,
              accruing: dT
            })]
          })]
        }), (0, mT.jsx)(YW, {
          config: NT,
          own: oT,
          accruing: dT
        })]
      })
    }

    function uW(TT) {
      let {
        show: wT
      } = TT;
      const {
        keys: NT,
        shownKey: dT
      } = zm(wT);
      return (0, mT.jsx)(mT.Fragment, {
        children: NT.map((TT => (0, mT.jsx)(fW, {
          show: TT === dT
        }, TT)))
      })
    }

    function fW(TT) {
      let {
        show: wT
      } = TT;
      const {
        t: NT
      } = (0, GT.G)(), yT = (0, bx.d)();
      (0, dT.useEffect)((() => wT ? Em.f : void 0), [wT]);
      const [rT, xT] = (0, Dm.g)((TT => {
        (0, Qw.reportAnalyticsClick)({
          id: "season_pass.open",
          value: TT
        })
      })), {
        userContext: YT
      } = (0, AT.b)(), oT = "loaded" === yT.status ? yT.view : "noSeason" === yT.status ? null : function(TT) {
        var wT;
        let NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const dT = (0, PV.u)(NT),
          yT = (0, um.j)(dT);
        if (null === yT) return null;
        if ((null === (wT = fm) || void 0 === wT ? void 0 : wT.config) !== yT || fm.state.hasHyperRank !== TT || km !== (0, PV.g)()) {
          km = (0, PV.g)();
          const wT = {
            seasonId: yT.seasonId,
            seasonNumber: yT.seasonNumber,
            xp: 0,
            endsInMs: yT.endsAtMs - dT,
            claimEndsInMs: yT.endsAtMs + yT.claimGraceMs - dT,
            hasHyperRank: TT,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          fm = {
            ...(0, Mm.f)(yT, wT, NT),
            claimable: [],
            placeholder: !0
          }
        }
        return fm
      }(YT.getPlayerRanks().includes("hyper"));
      return (0, mT.jsxs)("div", {
        className: "SeasonPassScreen",
        style: wT ? void 0 : qm,
        children: [null === oT && "loading" === yT.status && (0, mT.jsx)(bT.b, {}), null === oT && "error" === yT.status && (0, mT.jsx)(kW, {}), "noSeason" === yT.status && (0, mT.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, mT.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, lV.e)(NT)
          })
        }), null !== oT && (0, mT.jsx)(UW, {
          show: wT,
          view: oT,
          claimingKeys: "loaded" === yT.status ? yT.claimingKeys : XW,
          loadFailed: "error" === yT.status,
          tab: rT,
          onTabChange: xT
        })]
      })
    }

    function kW() {
      const {
        t: TT
      } = (0, GT.G)();
      return (0, mT.jsx)(AW, {
        message: TT("seasonPass:errorLoad"),
        onRetry: () => {
          bx.b.retry()
        }
      })
    }
    const XW = new Set;

    function UW(TT) {
      let {
        show: wT,
        view: NT,
        claimingKeys: yT,
        loadFailed: rT,
        tab: YT,
        onTabChange: GT
      } = TT;
      const oT = NT.config.gifting,
        VT = null !== oT && "gifting" === YT,
        hT = NT.config.tiers.filter((TT => "needsHyper" === NT.tileState({
          tier: TT.tier,
          track: "hyper"
        }))).length,
        WT = yT.size > 0,
        BT = (0, Im.v)(),
        FT = (0, dT.useRef)({
          view: NT,
          itemsEnabled: BT
        });
      FT.current = {
        view: NT,
        itemsEnabled: BT
      };
      const RT = (0, dT.useCallback)((TT => {
          const {
            view: wT,
            itemsEnabled: NT
          } = FT.current, dT = (0, Am.f)(wT.config, TT);
          null !== dT && (0, Mm.s)(dT, wT, NT) ? (0, Em.m)(dT, TT) : function(TT) {
            bx.b.claim(TT).catch((TT => {
              console.error("Failed to claim season pass reward", TT)
            }))
          }(TT)
        }), []),
        {
          keys: ST,
          shownKey: AT
        } = zm(!VT && !rT);
      return (0, mT.jsxs)("div", {
        className: xT()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: VT,
          SeasonPassScreenPlaceholder: NT.placeholder
        }),
        children: [(0, mT.jsx)(gm, {
          view: NT,
          claiming: WT,
          tabs: null !== oT ? {
            value: YT,
            onChange: GT
          } : null
        }), VT && (0, mT.jsx)(MW, {
          seasonId: NT.state.seasonId,
          config: oT,
          accruing: (0, Mm.p)(NT)
        }, NT.state.seasonId), !VT && rT && (0, mT.jsx)(kW, {}), ST.map((TT => {
          const rT = !wT || TT !== AT;
          return (0, mT.jsxs)(dT.Fragment, {
            children: [(0, mT.jsx)(pm, {
              view: NT,
              claimingKeys: yT,
              hyperWaitingCount: hT,
              onClaim: RT,
              hidden: rT
            }), (0, mT.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: rT ? qm : void 0,
              children: [(0, mT.jsx)(bm, {
                count: NT.claimable.length,
                claiming: WT
              }), (0, mT.jsx)(im.d, {
                waitingCount: hT,
                hasHyperRank: NT.state.hasHyperRank,
                accruing: (0, Mm.p)(NT)
              })]
            })]
          }, TT)
        }))]
      })
    }
    var lW = NT(3966),
      bW = NT(37512),
      gW = NT(5558),
      eW = NT(37516);
    const LW = (0, NT(4262).c)() ? {
        Label: (0, dT.lazy)((() => Promise.all([NT.e(296), NT.e(327), NT.e(295), NT.e(307), NT.e(328), NT.e(326)]).then((() => NT(42240))).then((TT => ({
          default: TT.AchievementsTabLabel
        }))))),
        Shown: (0, dT.lazy)((() => Promise.all([NT.e(296), NT.e(327), NT.e(295), NT.e(307), NT.e(328), NT.e(326)]).then((() => NT(42240))).then((TT => ({
          default: TT.AchievementsTabShown
        }))))),
        Body: (0, dT.lazy)((() => Promise.all([NT.e(296), NT.e(327), NT.e(295), NT.e(307), NT.e(328), NT.e(326)]).then((() => NT(42240)))))
      } : null,
      EW = TT => {
        let {
          action: wT,
          padAction: NT
        } = TT;
        const {
          isTouchScreen: dT
        } = (0, eT.i)(["isTouchScreen"]), yT = (0, iy.y)();
        return dT && !yT ? null : (0, mT.jsx)(Xy.b, {
          className: "EverythingMenuTabKey",
          noaAction: wT,
          padHidesKey: !0,
          padMenuShortcut: NT
        })
      },
      iW = (0, dT.memo)((function() {
        const {
          t: TT
        } = (0, GT.G)(), {
          gameState: wT,
          openEverythingMenuName: NT,
          crosshairGameView: rT,
          everythingMenuOverLoadingScreen: YT
        } = (0, eT.i)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: oT
        } = (0, AT.b)(), hT = (0, bx.g)(), WT = (0, Fw.usePurchasesAllowed)(), BT = (0, pw.D)(), {
          view: FT
        } = (0, sN.y)(), RT = "dot" === BT || null === BT && "ready" === (null === FT || void 0 === FT ? void 0 : FT.kind), ST = (TT, wT) => (0, mT.jsx)(EW, {
          action: TT,
          padAction: wT
        }), [DT, MT] = (0, dT.useState)(null), [uT, kT] = (0, dT.useState)(null), XT = (0, dT.useRef)(null), UT = (0, dT.useRef)(null);
        (0, dT.useEffect)((() => {
          var TT;
          const wT = null === (TT = UT.current) || void 0 === TT ? void 0 : TT.querySelector(".EverythingMenuTabActive");
          null === wT || void 0 === wT || wT.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [NT]);
        const lT = {
            ..."inGame" === wT ? {} : (0, VT.ab)({
              focusOnClick: !1
            }),
            ...Ex.g
          },
          bT = TT => {
            const wT = (0, ix.h)((wT => {
              (0, VT._)(wT.currentTarget), eT.b.set({
                openEverythingMenuName: TT
              })
            }), "pointerup");
            return {
              ...lT,
              onPointerDown: TT => {
                lT.onPointerDown(TT), wT.onPointerDown(TT)
              },
              onPointerUp: TT => {
                lT.onPointerUp(TT), wT.onPointerUp(TT)
              },
              onClick: wT.onClick
            }
          },
          gT = LW && (0, mT.jsx)("div", {
            ...bT(xN.q),
            "data-pad-tab": !0,
            "data-pad-selected": NT === xN.q ? "true" : void 0,
            className: xT()("EverythingMenuTab EverythingMenuTabAchievements", {
              EverythingMenuTabActive: NT === xN.q
            }),
            children: (0, mT.jsx)(dT.Suspense, {
              fallback: null,
              children: (0, mT.jsx)(LW.Label, {})
            })
          }),
          LT = null !== NT;
        (0, dT.useEffect)((() => {
          NT === xN.i.CUSTOMISATION ? (0, Qw.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, lW.e)()
          }) : null === NT && eT.b.get("everythingMenuOverLoadingScreen") && eT.b.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [NT]);
        const ET = NT !== xN.i.COSMETIC_SHOP && !rT,
          iT = NT === xN.i.SHOP;
        async function cT() {
          await async function() {
            if (!DT) return;
            await DT(), MT(null)
          }(), eT.b.set({
            openEverythingMenuName: null
          })
        }
        const jT = (0, dT.useRef)(null),
          PT = (0, dT.useCallback)((() => null !== jT.current && (0, Jh.e)(jT.current)), []);

        function qT() {
          PT() || cT()
        }(0, dT.useEffect)((() => (0, Po.d)(PT)), [PT]);
        const zT = (0, dT.useMemo)((() => "inGame" === wT ? {
            text: TT("settingsMenu:exitGame"),
            onClick: () => {
              (0, vh.e)()
            }
          } : (0, KT.isDiscordClient)() ? {
            text: TT("settingsMenu:exitGame"),
            onClick: () => {
              rN.bloxdSdkManager.discordActivity().then((TT => {
                TT.exit("User exited the game")
              }))
            }
          } : null), [wT, TT]),
          sT = LT && !rT,
          aT = "inGame" !== wT,
          pT = sT && aT,
          nT = aT || NT === xN.q;
        (0, dT.useLayoutEffect)((() => {
          if (pT) return eT.b.set({
            menuCoversPage: !0
          }), () => {
            eT.b.set({
              menuCoversPage: !1
            })
          }
        }), [pT]);
        const vT = (0, dT.useRef)(null),
          JT = sT && !(0, Po.p)(NT) && "inGame" === wT;
        (0, bW.g)(vT, JT, ".EverythingMenuBackButton", "leave"), (0, bW.g)(vT, JT, ".EverythingMenuBody", "menu");
        const OT = (0, mT.jsx)("div", {
          className: xT()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== uT
          }),
          onClick: qT,
          children: (0, mT.jsx)(VT.k, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, mT.jsx)(cx.e, {
          showing: LT,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: iT,
          doGameplayStartStopOnShow: "inGame" === wT,
          children: (0, mT.jsx)(jx.e, {
            className: xT()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: YT
            }),
            show: sT,
            children: (0, mT.jsx)(Kx.e, {
              close: qT,
              togglePointerLock: !1,
              closeClassnameList: null !== uT ? Ro : void 0,
              closeOnPressBackground: Ao,
              children: (0, mT.jsxs)("div", {
                className: "EverythingMenu",
                ref: vT,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": nT ? "1" : "0.85"
                },
                children: [!(0, Po.p)(NT) && (0, mT.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, mT.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [zT && (0, mT.jsx)(VT.e, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: zT.onClick,
                      children: zT.text
                    }), (0, mT.jsx)(Rm.f, {}), LT && WT && (0, mT.jsx)("div", {
                      ...lT,
                      className: "EverythingMenuWallet",
                      title: TT("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, pw.j)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, mT.jsx)(nh.h, {})
                    })]
                  }), (0, mT.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: UT,
                    "data-pad-tabs": "1",
                    children: [(0, mT.jsxs)("div", {
                      ...bT(xN.i.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": NT === xN.i.SETTINGS ? "true" : void 0,
                      className: xT()("EverythingMenuTab EverythingMenuTabSettings", {
                        EverythingMenuTabActive: NT === xN.i.SETTINGS
                      }),
                      children: [TT("general:settings"), ST("OpenSettings", "pause")]
                    }), (0, mT.jsxs)("div", {
                      ...bT(xN.i.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": NT === xN.i.CUSTOMISATION ? "true" : void 0,
                      className: xT()("EverythingMenuTab", {
                        EverythingMenuTabActive: NT === xN.i.CUSTOMISATION
                      }),
                      children: [TT("general:player"), ST("OpenCharacterCustomization")]
                    }), fT.featureFlags.useSocialFeatures && (0, mT.jsxs)("div", {
                      ...bT(xN.i.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": NT === xN.i.SOCIAL ? "true" : void 0,
                      className: xT()("EverythingMenuTab", {
                        EverythingMenuTabActive: NT === xN.i.SOCIAL
                      }),
                      ...(0, Qw.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, NT === xN.i.SOCIAL),
                      children: [TT("socialBar:social"), (0, mT.jsx)(Sm.e, {})]
                    }), hT && (0, mT.jsx)("div", {
                      ...bT(xN.i.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": NT === xN.i.SEASON_PASS ? "true" : void 0,
                      className: xT()("EverythingMenuTab", {
                        EverythingMenuTabActive: NT === xN.i.SEASON_PASS
                      }),
                      children: (0, lV.M)(TT, hT.seasonId)
                    }), gT && LW && (0, mT.jsx)(dT.Suspense, {
                      fallback: gT,
                      children: (0, mT.jsx)(LW.Shown, {
                        children: gT
                      })
                    }), (0, sN.s)(FT) && (0, mT.jsxs)("div", {
                      ...bT(xN.i.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": NT === xN.i.COSMETIC_SHOP ? "true" : void 0,
                      className: xT()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: NT === xN.i.COSMETIC_SHOP
                      }),
                      children: [(0, mT.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: TT("store:title")
                      }), "new" === BT && (0, mT.jsx)(bV, {}), RT && (0, mT.jsx)("span", {
                        className: "EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === wT && (0, mT.jsxs)("div", {
                      ...bT(xN.i.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": NT === xN.i.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: xT()("EverythingMenuTab", {
                        EverythingMenuTabActive: NT === xN.i.LOBBY_LEADERBOARD
                      }),
                      children: [TT("general:lobby"), ST("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, mT.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: OT
                  })]
                }), (0, Po.p)(NT) && null === uT && OT, (0, Po.p)(NT) && null !== uT && (0, yT.createPortal)(OT, uT), (0, mT.jsxs)("div", {
                  ref: jT,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  children: [(0, mT.jsx)(Xx, {
                    show: NT === xN.i.SETTINGS,
                    setBeforeResumeCallback: MT
                  }), (0, mT.jsx)(Lx, {
                    show: NT === xN.i.CUSTOMISATION
                  }), (0, mT.jsx)(aG.Provider, {
                    value: kT,
                    children: (0, mT.jsx)(dT.Suspense, {
                      fallback: null,
                      children: (0, mT.jsx)(Lo, {
                        show: NT === xN.i.SHOP
                      })
                    })
                  }), (0, mT.jsx)(ao, {
                    show: NT === xN.i.LOBBY_LEADERBOARD
                  }), WT && (0, mT.jsx)(ph, {
                    show: NT === xN.i.COSMETIC_SHOP
                  }), !WT && (0, mT.jsx)(gh, {
                    show: NT === xN.i.COSMETIC_SHOP
                  }), (0, mT.jsx)(Bm, {
                    show: NT === xN.i.SOCIAL
                  }), (0, mT.jsx)(uW, {
                    show: NT === xN.i.SEASON_PASS
                  }), LW && NT === xN.q && (0, mT.jsx)(dT.Suspense, {
                    fallback: null,
                    children: (0, mT.jsx)(LW.Body, {})
                  })]
                }), (0, mT.jsx)(dT.Suspense, {
                  fallback: null,
                  children: (0, mT.jsx)(eW.h, {})
                }), !(0, fT.isMobileApp)() && (0, gW.n)() && (0, Px.i)(oT.getPlayerRanks()) && (0, mT.jsx)(jx.e, {
                  ref: XT,
                  className: xT()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: iT
                  }),
                  show: ET,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, mT.jsx)(Oh.c, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: XT
                    },
                    showing: LT && ET,
                    verticalAlign: "center",
                    horizontalAlign: iT ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  37444: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => FT,
      f: () => ST
    });
    NT(37451);
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(1414),
      YT = NT(1501),
      GT = NT(1828),
      oT = NT(4381),
      VT = NT(1763),
      hT = NT(4044),
      mT = NT(4729),
      WT = NT(3049),
      BT = NT(1513);

    function FT(TT) {
      let {
        endsAt: wT,
        className: NT,
        children: dT
      } = TT;
      return (0, BT.jsxs)(YT.d, {
        level: 2,
        as: "span",
        className: rT()("NewPlayerDealClock", NT),
        children: [(0, BT.jsx)(VT.d, {
          name: "hourglass"
        }), (0, BT.jsx)(oT.d, {
          toTime: wT
        }), dT]
      })
    }

    function RT(TT) {
      let {
        offered: wT,
        needsLogin: NT,
        busy: dT,
        highlight: yT,
        lit: oT,
        onBuy: VT
      } = TT;
      const {
        t: FT
      } = (0, xT.G)(), {
        pack: RT
      } = wT, ST = (0, mT.h)(wT.package), AT = FT("newPlayerDeal:split", {
        usual: RT.usualGems.toLocaleString(),
        bonus: (RT.gems - RT.usualGems).toLocaleString()
      });
      return (0, BT.jsxs)(YT.d, {
        level: 2,
        className: rT()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: yT
        }),
        children: [(0, BT.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [oT && (0, BT.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, BT.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, BT.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, BT.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, BT.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, BT.jsx)("img", {
            src: WT.d[wT.tier],
            alt: "",
            draggable: !1
          }), (0, BT.jsx)(YT.d, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: FT("newPlayerDeal:tag")
          })]
        }), (0, BT.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, BT.jsx)(hT.d, {
            className: "NewPlayerDealPackAmount",
            amount: RT.gems
          }), oT && (0, BT.jsx)(YT.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: AT
          }), !oT && (0, BT.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: AT
          })]
        }), (0, BT.jsx)(GT.m, {
          className: "NewPlayerDealBuy",
          loading: dT,
          onClick: VT,
          ariaLabel: FT("newPlayerDeal:buyLabel", {
            amount: RT.gems.toLocaleString(),
            price: ST
          }),
          children: FT(NT ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: ST
          })
        })]
      })
    }

    function ST(TT) {
      let {
        view: wT,
        needsLogin: NT,
        busy: yT,
        highlight: GT,
        lit: oT = !1,
        limitBelow: VT = !0,
        onBuy: hT
      } = TT;
      const {
        t: mT
      } = (0, xT.G)();
      return (0, BT.jsxs)("div", {
        className: rT()("NewPlayerDealPacks", wT.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [wT.packs.map(((TT, wT) => (0, BT.jsxs)(dT.Fragment, {
          children: [wT > 0 && (0, BT.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, BT.jsx)("i", {})
          }), (0, BT.jsx)(RT, {
            offered: TT,
            needsLogin: NT,
            busy: yT,
            highlight: GT === TT.pack.packageId,
            lit: oT,
            onBuy: () => {
              hT(TT)
            }
          })]
        }, TT.pack.packageId))), VT && (0, BT.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, BT.jsx)(YT.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: mT("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  37459: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => kT,
      d: () => UT
    });
    NT(37451);
    var dT = NT(4466),
      yT = NT(1860),
      rT = NT(4452),
      xT = NT(4498),
      YT = NT(4541),
      GT = NT(4482),
      oT = NT(1414),
      VT = NT(1720),
      hT = NT(1337),
      mT = NT(1828),
      WT = NT(1763),
      BT = NT(4044),
      FT = NT(4393),
      RT = NT(4516),
      ST = NT(4356),
      AT = NT(4364),
      DT = NT(4367),
      MT = NT(1513);
    const uT = new YT.b(GT.getBillingClient, GT.addPurchaseRecordListener);

    function fT(TT, wT) {
      return (null === TT || !(0, ST.n)(TT)) && ((0, yT.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${wT.pack.packageId}`
      }), null !== TT && (0, ST.u)(TT), (0, RT.u)() || kT(wT.pack.gems), !0)
    }

    function kT(TT) {
      VT.NotificationProvider.showCustomPopup({
        body: wT => (0, MT.jsx)(XT, {
          gems: TT,
          close: wT
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function XT(TT) {
      let {
        gems: wT,
        close: NT
      } = TT;
      const {
        t: dT
      } = (0, oT.G)();
      return (0, MT.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, MT.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, MT.jsx)(WT.d, {
            name: "circle-check"
          }), (0, MT.jsx)(BT.d, {
            amount: wT
          }), (0, MT.jsx)("span", {
            children: dT("newPlayerDeal:added")
          })]
        }), (0, MT.jsx)(mT.m, {
          className: "NewPlayerDealAddedOk",
          onClick: NT,
          children: dT("general:ok")
        })]
      })
    }

    function UT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: NT
      } = (0, hT.b)(), yT = (TT, NT) => {
        wT(), (0, rT.d)(TT, NT, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: YT,
        notice: oT,
        buy: VT
      } = (0, xT.d)(yT), mT = (0, GT.usePageBillingEligible)(NT), WT = (0, AT.o)(), BT = null === WT ? !mT : WT.guest && !NT.isLoggedIn();
      return {
        purchaseUnderWay: YT,
        notice: oT,
        needsLogin: BT,
        buyPack: function(wT, rT) {
          (0, ST.D)("new_player_deal.buy", (0, DT.d)(wT.arm, TT, rT.pack.packageId)), null === WT ? VT(function(TT) {
            return {
              sku: TT.pack.packageId,
              tier: TT.tier,
              amount: TT.pack.gems,
              bonusPercent: 0,
              package: TT.package
            }
          }(rT), null, "newPlayerDeal", {
            followPending: !1
          }).then((TT => {
            ! function(TT, wT, NT) {
              const yT = (0, ST.b)(wT);
              switch (TT.kind) {
                case "completed":
                  fT(yT, NT);
                  break;
                case "pending":
                case "blocked":
                  uT.followForPage(TT.intentId, (() => {
                    FT.premiumCurrencyWalletStore.refresh(), fT(yT, NT)
                  }));
                  break;
                case "unknownPackage":
                  (0, ST.N)(wT, null);
                  break;
                case "failed":
                  TT.errorKey === dT.d.newPlayerDealUnavailable && (0, ST.N)(wT, null)
              }
            }(TT, NT, rT)
          })) : BT ? yT(rT.pack.packageId, null) : fT((0, ST.b)(NT), rT) && (0, RT.u)() && (0, RT.E)({
            amount: rT.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: rT.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  7349: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => mT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(1763),
      xT = NT(1842),
      YT = NT(4863),
      GT = NT(792),
      oT = NT(4825),
      VT = NT(6070),
      hT = NT(1513);

    function mT(TT) {
      let {
        game: wT
      } = TT;
      const NT = (0, GT.is99NightsCrazyGamesBundle)() ? "large" : "small",
        dT = (0, oT.e)(wT, NT),
        mT = (0, YT.f)(dT),
        WT = void 0 !== mT.blurhash;
      return (0, hT.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [mT.isLoading && !WT && (0, hT.jsx)(xT.b, {
          loaderType: "Secondary"
        }), !mT.failed && (null !== mT.src || WT) && (0, hT.jsx)("div", {
          className: yT()("SchematicImage", VT.h, {
            SchematicImageFadeIn: mT.fadeIn && !WT
          }),
          style: (0, VT.e)(mT),
          children: (0, hT.jsx)(VT.c, {
            image: mT
          })
        }), mT.failed && (0, hT.jsx)("div", {
          className: "SchematicImageError",
          children: (0, hT.jsx)(rT.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7459: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => RT
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(7414),
      YT = NT(1842),
      GT = NT(1414),
      oT = NT(5705),
      VT = NT(5839),
      hT = NT(1763),
      mT = NT(5707),
      WT = NT(7462),
      BT = NT(7465),
      FT = NT(1513);

    function RT(TT) {
      let {
        folderName: wT,
        onTexturePackUpdated: yT,
        disabled: RT = !1,
        maxFileSizeMb: ST,
        packOwner: AT
      } = TT;
      const {
        t: DT
      } = (0, GT.G)(), [MT, uT] = (0, dT.useState)(!1), [fT, kT] = (0, dT.useState)(null), [XT, UT] = (0, dT.useState)(null), lT = (0, dT.useRef)(null);
      async function bT(TT) {
        uT(!0);
        try {
          const wT = await (0, oT.p)(TT);
          if ("customGame" === AT && (0, VT.m)(wT)) return void kT(DT(VT.d));
          if (void 0 !== ST) {
            const TT = JSON.stringify(wT).length / 1048576;
            if (TT > ST) return void kT(DT("customTexturePack:packTooBig", {
              size: TT.toFixed(1),
              max: ST
            }))
          }
          kT(null), UT(null), yT(wT), lT.current = wT,
            function(TT, wT) {
              const dT = TT.modelOverrides;
              dT && Promise.all([NT.e(280), NT.e(279)]).then((() => NT(37620))).then((NT => {
                let {
                  packDisplayName: yT,
                  refusedPackModels: rT,
                  packModelSummary: xT
                } = NT;
                const YT = yT(TT.metaData);
                wT(xT(YT, rT(YT, dT, !1)))
              })).catch((TT => {
                console.error("Checking the texture pack's models failed:", TT)
              }))
            }(wT, (TT => {
              lT.current === wT && UT(TT)
            }))
        } catch (wT) {
          if (wT instanceof mT.e) {
            const TT = "customTexturePack:invalidPack" !== wT.translationKey || (0, BT.e)() ? wT.translationKey : "customTexturePack:invalidPackZip";
            kT((0, WT.l)(DT, TT, wT.params))
          } else console.error("Couldn't read the texture pack", wT), kT(DT("customTexturePack:errorTitle"))
        } finally {
          uT(!1)
        }
      }
      const {
        getRootProps: gT,
        getInputProps: eT,
        isDragActive: LT,
        open: ET
      } = (0, xT.b)({
        onDrop: bT,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: RT
      });
      return (0, FT.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, FT.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [DT("settingsMenu:customTextureWarning"), ".", (0, FT.jsx)("br", {}), DT("settingsMenu:viewDocumentation"), ":", " ", (0, FT.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), fT && (0, FT.jsxs)("div", {
          className: "CustomTextureError",
          children: [DT("general:error"), ": ", fT]
        }), XT && (0, FT.jsx)("div", {
          className: "CustomTextureError",
          children: XT
        }), (0, FT.jsxs)("div", {
          ...gT({
            className: rT()("CustomTextureFolderUpload", {
              ActiveDrag: LT,
              Disabled: RT
            })
          }),
          children: [(0, FT.jsx)("input", {
            ...eT({
              webkitdirectory: "true"
            })
          }), MT && (0, FT.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, FT.jsx)(YT.b, {})
          }), !MT && !LT && wT && (0, FT.jsxs)(FT.Fragment, {
            children: [(0, FT.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, FT.jsx)(hT.d, {
                name: "folder-image"
              })
            }), (0, FT.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: wT
            })]
          }), !MT && (LT || !wT) && (0, FT.jsxs)(FT.Fragment, {
            children: [(0, FT.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, FT.jsx)(hT.d, {
                name: "up-from-bracket"
              })
            }), (0, FT.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: DT((0, BT.e)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !MT && (0, FT.jsx)(BT.b, {
            disabled: RT,
            openFolderPicker: ET,
            onFiles: TT => {
              bT(TT)
            }
          })]
        })]
      })
    }
  },
  7465: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => VT,
      e: () => oT
    });
    var dT = NT(78),
      yT = NT(1828),
      rT = NT(1414),
      xT = NT(120),
      YT = NT(5658),
      GT = NT(1513);

    function oT() {
      return !(0, xT.isMobile)()
    }

    function VT(TT) {
      let {
        disabled: wT,
        openFolderPicker: NT,
        onFiles: xT
      } = TT;
      const {
        t: VT
      } = (0, rT.G)(), hT = (0, dT.useRef)(null);
      return (0, GT.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, GT.jsx)("input", {
          ref: hT,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(TT) {
            const wT = Array.from(TT.target.files);
            TT.target.value = "", xT(wT)
          }
        }), oT() && (0, GT.jsx)(yT.f, {
          disabled: wT,
          onClick: NT,
          children: VT("general:chooseFolder")
        }), (0, GT.jsx)(yT.f, {
          disabled: wT,
          onClick: () => {
            (0, YT.f)(hT.current)
          },
          children: VT("general:chooseZip")
        })]
      })
    }
  },
  7451: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => FT,
      f: () => RT
    });
    var dT = NT(5705),
      yT = NT(2859),
      rT = NT(78),
      xT = NT(1318),
      YT = NT.n(xT),
      GT = NT(1501),
      oT = NT(1842),
      VT = NT(5698),
      hT = NT(1720),
      mT = NT(7459),
      WT = NT(7471),
      BT = NT(1513);

    function FT() {
      var TT;
      const [, wT] = (0, rT.useReducer)((TT => TT + 1), 0);

      function NT(TT) {
        VT.d.setFromJson(TT, "player");
        const NT = VT.d.saveTexturePack(),
          dT = VT.d.toJson();
        NT.then((TT => {
          TT && (0, WT.b)(dT)
        })), wT()
      }
      async function xT(TT) {
        if (VT.d.getId() !== TT.metaData.id) {
          if (VT.d.getId() === yT.m.CUSTOM && VT.d.getFromFolderName()) {
            const TT = hT.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await TT.getResult()) return
          }
          NT(TT)
        }
      }
      const YT = dT.e,
        GT = [YT, ...Object.values(yT.m).filter((TT => TT !== YT))];
      return (0, BT.jsx)(BT.Fragment, {
        children: (0, BT.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, BT.jsx)("div", {
            className: "TexturePackList",
            children: GT.map((TT => (0, BT.jsx)(RT, {
              id: TT,
              isSelected: TT === VT.d.getId(),
              setSelected: xT
            }, TT)))
          }), VT.d.getId() === yT.m.CUSTOM && (0, BT.jsx)(mT.c, {
            folderName: null !== (TT = VT.d.getFromFolderName()) && void 0 !== TT ? TT : null,
            onTexturePackUpdated: function(TT) {
              NT(TT)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function RT(TT) {
      let {
        id: wT,
        isSelected: NT,
        setSelected: xT,
        disabled: VT = !1
      } = TT;
      const [hT, mT] = (0, rT.useState)(!0), [WT, FT] = (0, rT.useState)(""), [RT, ST] = (0, rT.useState)(""), [AT, DT] = (0, rT.useState)(""), MT = (0, rT.useRef)({});
      return (0, rT.useEffect)((() => {
        (0, dT.o)(wT).then((TT => {
          var wT;
          TT && (MT.current = TT, mT(!1), FT(MT.current.metaData.name), ST(MT.current.metaData.author), DT(null !== (wT = MT.current.metaData.previewImage) && void 0 !== wT ? wT : ""))
        })).catch((TT => {
          console.warn(`Failed to fetch texture pack ${wT}`, TT)
        }))
      }), [wT]), (0, BT.jsxs)(GT.d, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": VT || void 0,
        className: YT()("TexturePack", {
          Selected: NT,
          Custom: wT === yT.m.CUSTOM,
          Disabled: VT
        }),
        onClick: () => {
          hT || VT || xT(MT.current)
        },
        children: [(0, BT.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: AT ? `url(${AT})` : void 0
          }
        }), hT && (0, BT.jsx)("div", {
          className: "TexturePackName",
          children: (0, BT.jsx)(oT.b, {})
        }), !hT && WT && (0, BT.jsx)("div", {
          className: "TexturePackName",
          children: WT
        }), !hT && RT && (0, BT.jsx)("div", {
          className: "TexturePackAuthor",
          children: RT
        })]
      })
    }
  },
  7462: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT,
      i: () => xT,
      l: () => rT
    });
    var dT = NT(5405);
    const yT = [TT => TT.strict ? "strict" : "nonStrict", TT => TT.program];

    function rT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const dT = {};
      for (const yT in NT) dT[yT] = `\0${yT}\0`;
      return TT(wT, dT).replace(/\0(\w+)\0/g, ((TT, wT) => NT[wT]))
    }

    function xT(TT) {
      return null === TT.file ? null : TT.line > 0 ? `${TT.file}:${TT.line}` : TT.file
    }

    function YT(TT) {
      const wT = new Map(TT.map((TT => [GT(TT).join("."), TT])));
      if (0 === wT.size) return [];
      const NT = VT([...wT.values()]);
      return 0 === NT[0].length ? [] : NT
    }

    function GT(TT) {
      return yT.map((wT => wT(TT)))
    }
    const oT = yT.map((TT => new Set(dT.f.map(TT)).size));

    function VT(TT) {
      const wT = yT.map((wT => new Set(TT.map(wT)))),
        NT = wT.reduce(((TT, wT) => TT * wT.size), 1),
        dT = wT.every(((TT, wT) => 1 === TT.size || TT.size === oT[wT]));
      if (NT === TT.length && dT) return [yT.filter(((TT, NT) => 1 === wT[NT].size)).map((wT => wT(TT[0])))];
      let rT = null;
      for (let xT = 0; xT < yT.length; xT++) {
        if (1 === wT[xT].size) continue;
        const NT = hT(TT, yT[xT]).flatMap(VT);
        (null === rT || NT.length < rT.length) && (rT = NT)
      }
      return rT
    }

    function hT(TT, wT) {
      const NT = new Map;
      for (const yT of TT) {
        var dT;
        const TT = wT(yT);
        NT.set(TT, [...null !== (dT = NT.get(TT)) && void 0 !== dT ? dT : [], yT])
      }
      return [...NT.values()]
    }
  },
  37362: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => mT
    });
    var dT = NT(1501),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(1860),
      YT = NT(1852),
      GT = NT(2646),
      oT = NT(2445),
      VT = NT(1513);

    function hT(TT) {
      return Array.isArray(TT) ? TT.map((TT => "object" === typeof TT && "style" in TT && TT.style ? {
        ...TT,
        style: {
          ...TT.style,
          colour: void 0,
          color: void 0
        }
      } : TT)) : TT
    }

    function mT(TT) {
      var wT, NT;
      let {
        title: yT,
        buttonText: mT,
        onClick: WT,
        analyticsClick: BT,
        touchPressOn: FT,
        compact: RT = !1
      } = TT;
      return (0, VT.jsxs)(dT.d, {
        level: 2,
        className: rT()("ShopHyperOffer", {
          Compact: RT
        }),
        "data-pad-focusable": !0,
        ...(0, xT.getAnalyticsClickAttributes)(BT),
        ...FT ? (0, YT.h)(WT, FT) : {
          onClick: WT
        },
        children: [(0, VT.jsx)(GT.c, {
          className: "ShopHyperOfferLogo"
        }), (0, VT.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, VT.jsx)(oT.d, {
            text: null !== (wT = hT(yT)) && void 0 !== wT ? wT : ""
          })
        }), !RT && void 0 !== mT && (0, VT.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, VT.jsx)(oT.d, {
            text: null !== (NT = hT(mT)) && void 0 !== NT ? NT : ""
          })
        })]
      })
    }
  },
  37209: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => ST
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(6593),
      xT = NT(1414),
      YT = NT(1763),
      GT = NT(1828),
      oT = NT(1876),
      VT = NT(1720),
      hT = NT(4228),
      mT = NT(1501),
      WT = NT(1513);
    const BT = {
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

    function FT(TT) {
      let {
        platform: wT
      } = TT;
      const NT = "youtube" === wT;
      return (0, WT.jsxs)("span", {
        className: yT()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: NT
        }),
        children: [NT && (0, WT.jsx)(hT.e, {
          variant: "white"
        }), !NT && (0, WT.jsx)(YT.d, {
          name: BT[wT].icon,
          kit: "brands"
        })]
      })
    }

    function RT(TT) {
      let {
        platform: wT,
        link: NT,
        editable: dT,
        userContext: yT,
        onLinksUpdated: hT
      } = TT;
      const {
        t: RT
      } = (0, xT.G)(), ST = BT[wT];
      if (!NT && !dT) return null;

      function AT() {
        var TT;
        if (!yT || !hT) return;
        VT.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: ST.name
            }
          },
          prefixText: rT.w[wT],
          placeholderText: "playBloxd",
          initialValue: null !== (TT = null === NT || void 0 === NT ? void 0 : NT.handle) && void 0 !== TT ? TT : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: NT ? "general:remove" : void 0
        }).getResult().then((async TT => {
          if ("notificationTornDown" !== TT && null !== TT) try {
            "submit" === TT.type ? await oT.e.setSocialLink(yT, wT, TT.value) : await oT.e.clearSocialLink(yT, wT), hT()
          } catch (NT) {
            console.error("Failed to update social link", NT), VT.NotificationProvider.showAlertPopup({
              title: NT.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (NT) {
        const TT = `@${NT.handle}`;
        return (0, WT.jsxs)(mT.d, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": ST.color
          },
          href: NT.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, WT.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, WT.jsx)(FT, {
              platform: wT
            }), (0, WT.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, WT.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: TT
              })
            })]
          }), dT && (0, WT.jsx)(mT.d, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, GT.ab)({
              stopPropagation: !0
            }),
            onClick: TT => {
              TT.stopPropagation(), TT.preventDefault(), AT()
            },
            children: (0, WT.jsx)(YT.d, {
              name: "pen-to-square"
            })
          }), !dT && (0, WT.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, WT.jsx)(YT.d, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, WT.jsxs)(mT.d, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": ST.color
        },
        ...(0, GT.ab)(),
        onClick: () => {
          AT()
        },
        children: [(0, WT.jsx)(FT, {
          platform: wT
        }), (0, WT.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, WT.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: ST.name
          }), (0, WT.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: RT("homePage:profileSocialLinkAdd")
          })]
        }), (0, WT.jsx)(mT.d, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, WT.jsx)(YT.d, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function ST(TT) {
      let {
        socialLinks: wT,
        editable: NT = !1,
        userContext: dT,
        onLinksUpdated: yT
      } = TT;
      if (!NT && 0 === wT.length) return null;
      const xT = new Map(wT.map((TT => [TT.platform, TT]))),
        YT = NT ? rT.s : wT.map((TT => TT.platform));
      return (0, WT.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, WT.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: YT.map((TT => (0, WT.jsx)(RT, {
            platform: TT,
            link: xT.get(TT),
            editable: NT,
            userContext: dT,
            onLinksUpdated: yT
          }, TT)))
        })
      })
    }
  },
  37393: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(1513);

    function xT(TT) {
      let {
        owned: wT,
        total: NT
      } = TT;
      return NT <= 1 ? null : (0, rT.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: NT
        }, ((TT, NT) => (0, rT.jsx)("span", {
          className: yT()("TierPip", {
            Filled: NT < wT
          })
        }, NT)))
      })
    }
  },
  37438: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => rT
    });
    var dT = NT(78),
      yT = NT(5962);

    function rT() {
      const [TT, wT] = (0, dT.useState)(!1);
      return (0, dT.useLayoutEffect)((() => {
        let TT = !0;
        return (0, yT.h)().then((() => {
          TT && wT(!0)
        })), () => {
          TT = !1
        }
      }), []), TT
    }
  },
  37299: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => FT,
      i: () => BT
    });
    NT(37305);
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(78),
      xT = NT(37291);

    function YT(TT, wT) {
      return Math.max(1, Math.round(TT * wT))
    }

    function GT(TT, wT) {
      const NT = wT * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        dT = function(TT, wT) {
          if (TT.lines) return YT(TT.lineThickness, wT) % 2;
          if (TT.dot) return YT(TT.dotSize, wT) % 2;
          return oT(TT, wT) % 2
        }(TT, wT),
        yT = VT(TT.lineThickness * NT, dT),
        rT = YT(TT.lineLength, NT),
        xT = Math.round(TT.gap * NT),
        GT = TT.outline > 0 ? YT(TT.outline, NT) : 0,
        mT = [];
      if (TT.lines && (mT.push({
          x: yT + xT,
          y: 0,
          w: rT,
          h: yT,
          arm: "right"
        }), mT.push({
          x: -xT - rT,
          y: 0,
          w: rT,
          h: yT,
          arm: "left"
        }), mT.push({
          x: 0,
          y: yT + xT,
          w: yT,
          h: rT,
          arm: "down"
        }), TT.tStyle || mT.push({
          x: 0,
          y: -xT - rT,
          w: yT,
          h: rT,
          arm: "up"
        }), 0 === xT && mT.push({
          x: 0,
          y: 0,
          w: yT,
          h: yT
        })), TT.dot) {
        const wT = VT(TT.dotSize * NT, dT),
          rT = TT.lines && 0 === xT && TT.dotSize > TT.lineThickness ? Math.max(wT, yT + 2) : wT,
          YT = (yT - rT) / 2;
        mT.push({
          x: YT,
          y: YT,
          w: rT,
          h: rT
        })
      }
      const WT = mT.map((TT => ({
        ...TT,
        x: TT.x - GT,
        y: TT.y - GT,
        w: TT.w + 2 * GT,
        h: TT.h + 2 * GT
      })));
      let BT = null,
        FT = null;
      if (TT.circle) {
        const wT = YT(TT.circleThickness, NT),
          rT = function(TT, wT) {
            return TT + (TT % 2 === wT ? 0 : 1)
          }(oT(TT, NT), dT),
          xT = (yT - rT) / 2;
        BT = hT(xT, rT, wT), GT > 0 && (FT = hT(xT - GT, rT + 2 * GT, wT + 2 * GT))
      }
      return {
        cell: yT,
        fills: mT,
        outlines: GT > 0 ? WT : [],
        ring: BT,
        ringOutline: FT
      }
    }

    function oT(TT, wT) {
      return Math.round(TT.circleRadius * wT * 2 + YT(TT.circleThickness, wT))
    }

    function VT(TT, wT) {
      return Math.max(2 - wT, 2 * Math.round((TT - wT) / 2) + wT)
    }

    function hT(TT, wT, NT) {
      const dT = 2 * NT >= wT - 1;
      return {
        x: TT,
        y: TT,
        size: wT,
        border: Math.min(NT, Math.floor(wT / 2)),
        filled: dT
      }
    }
    var mT = NT(1513);
    const WT = 1.4;

    function BT(TT, wT) {
      return TT && wT ? `scale(${WT})` : "scale(1)"
    }

    function FT(TT) {
      return "classic" === TT.settings.style ? (0, mT.jsx)(AT, {
        ...TT
      }) : (0, mT.jsx)(UT, {
        ...TT
      })
    }
    const RT = .125;

    function ST(TT, wT) {
      const NT = {};
      if (TT.color !== xT.f.color && (NT.color = (0, xT.h)(TT.color)), TT.opacity !== xT.f.opacity && (NT.opacity = TT.opacity / 100), TT.outline !== xT.f.outline || TT.outlineColor !== xT.f.outlineColor) {
        const wT = TT.outline,
          dT = (0, xT.h)(TT.outlineColor);
        NT.textShadow = wT > 0 ? `-${wT}px 0 ${dT}, 0 ${wT}px ${dT}, ${wT}px 0 ${dT}, 0 -${wT}px ${dT}` : "none"
      }
      if (TT.size !== xT.f.size) {
        const dT = TT.size / 100;
        NT.fontSize = wT ? `calc(max(1.3rem, 18px) * ${dT})` : `calc(1.3rem * ${dT})`, NT.marginTop = `-${RT}em`, NT.transformOrigin = `50% calc(50% + ${RT}em)`
      }
      return NT
    }

    function AT(TT) {
      let {
        settings: wT,
        touch: NT,
        inPreview: dT,
        inEditor: rT,
        pressed: xT = !1,
        pressRef: YT
      } = TT;
      return (0, mT.jsx)("div", {
        className: yT()("Crosshair", {
          Touch: NT,
          CrosshairInPreview: dT,
          CrosshairInEditor: rT || dT
        }),
        ref: YT,
        style: {
          transform: BT(xT, wT.growOnClick),
          ...ST(wT, NT)
        },
        children: "+"
      })
    }

    function DT(TT, wT) {
      return TT / wT + "px"
    }

    function MT(TT, wT, NT, dT) {
      return {
        ...kT(TT, wT, NT),
        width: DT(TT.w, NT),
        height: DT(TT.h, NT),
        background: dT
      }
    }

    function uT(TT, wT, NT) {
      return {
        left: DT(TT.x, wT),
        top: DT(TT.y, wT),
        width: DT(TT.size, wT),
        height: DT(TT.size, wT),
        borderWidth: DT(TT.border, wT),
        borderColor: NT,
        background: TT.filled ? NT : void 0
      }
    }
    const fT = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function kT(TT, wT, NT) {
      const [dT, yT] = TT.arm ? fT[TT.arm] : [0, 0], rT = Math.round(wT * NT);
      return {
        left: DT(TT.x + dT * rT, NT),
        top: DT(TT.y + yT * rT, NT)
      }
    }

    function XT(TT) {
      return TT.arm ? {
        "data-arm": TT.arm,
        "data-x": TT.x,
        "data-y": TT.y
      } : {}
    }

    function UT(TT) {
      let {
        settings: wT,
        inPreview: NT,
        inEditor: dT,
        pressed: YT = !1,
        spread: oT,
        spreadRef: VT
      } = TT;
      const hT = (0, rT.useRef)(null),
        {
          box: BT,
          dpr: FT
        } = function(TT) {
          const [wT, NT] = (0, rT.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, rT.useLayoutEffect)((() => {
            const wT = TT.current;
            if (!wT) return;
            const dT = () => {
              const TT = wT.getBoundingClientRect(),
                dT = window.devicePixelRatio || 1;
              NT((wT => wT.dpr === dT && wT.box.left === TT.left && wT.box.top === TT.top && wT.box.width === TT.width && wT.box.height === TT.height ? wT : {
                box: {
                  left: TT.left,
                  top: TT.top,
                  width: TT.width,
                  height: TT.height
                },
                dpr: dT
              }))
            };
            dT();
            const yT = new ResizeObserver(dT);
            return yT.observe(wT), window.addEventListener("resize", dT), window.addEventListener("scroll", dT, !0), () => {
              yT.disconnect(), window.removeEventListener("resize", dT), window.removeEventListener("scroll", dT, !0)
            }
          }), [TT]), wT
        }(hT),
        RT = (0, rT.useRef)(FT);
      RT.current = FT;
      const ST = GT(wT, FT, YT && wT.growOnClick ? WT : 1),
        AT = function(TT, wT, NT) {
          const dT = Math.round((TT.left + TT.width / 2) * NT - wT / 2),
            yT = Math.round((TT.top + TT.height / 2) * NT - wT / 2);
          return {
            x: dT / NT - TT.left,
            y: yT / NT - TT.top
          }
        }(BT, ST.cell, FT),
        DT = (0, xT.h)(wT.color),
        fT = (0, xT.h)(wT.outlineColor),
        UT = (0, rT.useRef)(0);
      (0, rT.useLayoutEffect)((() => {
        if (VT) return VT.current = TT => {
          var wT;
          UT.current = TT, null === (wT = hT.current) || void 0 === wT || wT.querySelectorAll("[data-arm]").forEach((wT => {
            Object.assign(wT.style, kT(function(TT) {
              return {
                x: Number(TT.dataset.x),
                y: Number(TT.dataset.y),
                arm: TT.dataset.arm
              }
            }(wT), TT, RT.current))
          }))
        }, () => {
          VT.current = null
        }
      }), [VT]);
      const lT = null !== oT && void 0 !== oT ? oT : UT.current;
      return (0, mT.jsx)("div", {
        ref: hT,
        className: yT()("CrosshairShapes", {
          CrosshairInPreview: NT,
          CrosshairInEditor: dT || NT,
          CrosshairSpreads: void 0 !== VT
        }),
        children: (0, mT.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: AT.x,
            top: AT.y,
            opacity: wT.opacity / 100
          },
          children: (0, mT.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [ST.ringOutline && (0, mT.jsx)("div", {
              className: "CrosshairRing",
              style: uT(ST.ringOutline, FT, fT)
            }), ST.outlines.map(((TT, wT) => (0, mT.jsx)("div", {
              className: "CrosshairPart",
              ...XT(TT),
              style: MT(TT, lT, FT, fT)
            }, `o${wT}`))), ST.ring && (0, mT.jsx)("div", {
              className: "CrosshairRing",
              style: uT(ST.ring, FT, DT)
            }), ST.fills.map(((TT, wT) => (0, mT.jsx)("div", {
              className: "CrosshairPart",
              ...XT(TT),
              style: MT(TT, lT, FT, DT)
            }, `f${wT}`)))]
          })
        })
      })
    }
  },
  37312: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => VT,
      e: () => RT,
      h: () => FT
    });
    var dT = NT(37291);
    const yT = "XH1-",
      rT = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      xT = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      YT = ["color", "outlineColor"],
      GT = 1 + 3 * YT.length + xT.length + 1,
      oT = Math.ceil(8 * GT / Math.log2(62)),
      VT = yT.length + oT;

    function hT(TT) {
      let wT = 90;
      for (const NT of TT) wT = 31 * wT + NT & 255;
      return wT
    }
    const mT = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      WT = BigInt(mT.length);

    function BT(TT, wT) {
      let NT = 0n;
      for (const yT of TT) {
        const TT = mT.indexOf(yT);
        if (TT < 0) return null;
        NT = NT * WT + BigInt(TT)
      }
      if (NT >> BigInt(8 * wT) !== 0n) return null;
      const dT = [];
      for (let yT = 0; yT < wT; yT++) dT.unshift(Number(0xffn & NT)), NT >>= 8n;
      return dT
    }

    function FT(TT) {
      let wT = "shapes" === TT.style ? 1 : 0;
      rT.forEach(((NT, dT) => {
        TT[NT] && (wT |= 1 << dT + 1)
      }));
      const NT = [wT];
      for (const yT of YT) {
        const wT = (0, dT.g)(yT, TT[yT]);
        NT.push(wT >> 16 & 255, wT >> 8 & 255, 255 & wT)
      }
      for (const yT of xT) {
        const {
          min: wT,
          step: rT
        } = dT.e[yT];
        NT.push(Math.round(((0, dT.g)(yT, TT[yT]) - wT) / rT))
      }
      return NT.push(hT(NT)), yT + function(TT, wT) {
        let NT = 0n;
        for (const yT of TT) NT = NT << 8n | BigInt(yT);
        let dT = "";
        for (let yT = 0; yT < wT; yT++) dT = mT[Number(NT % WT)] + dT, NT /= WT;
        return dT
      }(NT, oT)
    }

    function RT(TT) {
      for (const wT of TT.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${oT}})`, "gi"))) {
        const TT = ST(BT(wT[1], GT));
        if (TT) return TT
      }
      return null
    }

    function ST(TT) {
      if (!TT || TT.length !== GT || hT(TT.slice(0, -1)) !== TT[TT.length - 1]) return null;
      const wT = TT[0],
        NT = {
          ...dT.f,
          style: 1 & wT ? "shapes" : "classic"
        };
      rT.forEach(((TT, dT) => {
        NT[TT] = 0 !== (wT & 1 << dT + 1)
      }));
      let yT = 1;
      for (const dT of YT) NT[dT] = TT[yT] << 16 | TT[yT + 1] << 8 | TT[yT + 2], yT += 3;
      for (const rT of xT) {
        const {
          min: wT,
          step: xT
        } = dT.e[rT];
        NT[rT] = (0, dT.g)(rT, wT + TT[yT] * xT), yT++
      }
      return NT
    }
  },
  37291: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => dT,
      f: () => yT,
      g: () => rT,
      h: () => oT,
      k: () => GT,
      m: () => VT,
      n: () => YT,
      o: () => xT
    });
    const dT = {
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
      yT = Object.freeze({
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

    function rT(TT, wT) {
      var NT;
      const {
        min: rT,
        max: xT,
        step: YT
      } = dT[TT];
      if (!Number.isFinite(wT)) return yT[TT];
      const GT = (null !== (NT = String(YT).split(".")[1]) && void 0 !== NT ? NT : "").length,
        oT = Number((Math.round(wT / YT) * YT).toFixed(GT));
      return Math.min(xT, Math.max(rT, oT))
    }

    function xT(TT, wT, NT) {
      const dT = "number" === typeof NT ? rT(wT, NT) : NT;
      return {
        ...TT,
        [wT]: dT
      }
    }

    function YT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(yT).every((dT => NT.includes(dT) || TT[dT] === wT[dT]))
    }

    function GT(TT) {
      return YT(TT, yT)
    }

    function oT(TT) {
      return `#${TT.toString(16).padStart(6,"0")}`
    }

    function VT(TT) {
      const wT = /^#?([0-9a-f]{6})$/i.exec(TT.trim());
      return wT ? parseInt(wT[1], 16) : null
    }
  },
  37321: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => VT,
      h: () => hT,
      k: () => mT,
      n: () => WT
    });
    var dT = NT(78),
      yT = NT(46),
      rT = NT(37312),
      xT = NT(37291);
    const YT = "crosshairCode";
    let GT = null;
    const oT = new Set;

    function VT() {
      if (null === GT) {
        var TT;
        const wT = yT.i.getItem(YT);
        GT = null !== (TT = "string" === typeof wT ? (0, rT.e)(wT) : null) && void 0 !== TT ? TT : xT.f
      }
      return GT
    }

    function hT(TT) {
      GT = TT, (0, xT.k)(TT) ? yT.i.removeItem(YT) : yT.i.setItem(YT, (0, rT.h)(TT));
      for (const wT of oT) wT()
    }

    function mT(TT) {
      return oT.add(TT), () => {
        oT.delete(TT)
      }
    }

    function WT() {
      const [TT, wT] = (0, dT.useState)(VT);
      return (0, dT.useEffect)((() => {
        const TT = () => {
          wT(VT())
        };
        return TT(), mT(TT)
      }), []), TT
    }
  },
  37336: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      h: () => xT,
      k: () => GT,
      o: () => oT,
      q: () => YT
    });
    var dT = NT(120),
      yT = NT(2242);
    const rT = ".bloxdreplay",
      xT = "application/octet-stream";

    function YT() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${rT}`
    }

    function GT() {
      return !(0, dT.isMobileApp)()
    }

    function oT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YT();
      return (0, yT.d)(new Blob([TT], {
        type: xT
      }), wT), wT
    }
  },
  37548: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT,
      g: () => rT
    });
    var dT = NT(11707);
    let yT = {
      open: async () => {
        throw new Error(dT.e.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function rT(TT) {
      yT = TT
    }

    function xT() {
      return yT
    }
  },
  11707: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => xT,
      h: () => oT,
      i: () => VT,
      j: () => GT
    });
    var dT = NT(32);
    const yT = 1500,
      rT = 1e3,
      xT = {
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
      YT = new Set(Object.values(xT).filter((TT => "Error" === TT.type)).map((TT => TT.text)));

    function GT(TT) {
      return TT instanceof Error && YT.has(TT.message) ? TT.message : void 0
    }

    function oT(TT) {
      dT.h.Xh("hideBottomMessage", TT.text)
    }

    function VT(TT) {
      var wT;
      const NT = null !== (wT = TT.timeoutMs) && void 0 !== wT ? wT : "Error" === TT.type ? yT : rT;
      dT.h.Xh("showBottomMessage", {
        message: TT.text,
        timeoutLength: NT,
        type: TT.type
      })
    }
  },
  37289: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      i: () => yT
    });
    var dT = NT(26);

    function yT(TT, wT) {
      return TT && !wT
    }

    function rT() {
      return yT(dT.b.get("isTouchScreen"), dT.b.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  37395: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => WT,
      B: () => mT,
      E: () => GT,
      I: () => VT,
      K: () => AT,
      d: () => rT,
      h: () => yT,
      k: () => YT,
      l: () => hT,
      m: () => oT,
      p: () => xT,
      r: () => FT,
      u: () => RT,
      x: () => DT
    });
    var dT = NT(433);
    const yT = "bedwarsHud:",
      rT = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function xT(TT) {
      if ("" !== TT) return {
        "--team": (0, dT.W)(TT),
        "--teamText": (0, dT.Z)(TT)
      }
    }

    function YT(TT) {
      return `${(0,dT.S)(TT)} Bed`
    }

    function GT(TT) {
      const wT = /^_?(\w+) Bed$/.exec(TT);
      return wT ? (0, dT.J)(wT[1]) : null
    }

    function oT(TT, wT) {
      return TT(`${yT}team_${wT}`)
    }

    function VT(TT, wT) {
      return [...TT.filter((TT => {
        let [NT] = TT;
        return NT === wT
      })), ...TT.filter((TT => {
        let [NT] = TT;
        return NT !== wT
      }))]
    }

    function hT(TT, wT) {
      return TT(`${yT}phase_${wT}`)
    }

    function mT(TT) {
      switch (TT) {
        case "moonstone2":
        case "moonstone3":
          return "Moonstone";
        case "diamond2":
        case "diamond3":
          return "Diamond";
        case "centreGensRare":
          return "Rare Lucky Block";
        case "outerGensSuper":
          return "Super Lucky Block";
        case "bedsGone":
          return "Red Bed";
        case "unfortifyBeds":
        case "slowerRespawns":
          return null
      }
    }

    function WT(TT) {
      return "slowerRespawns" === TT ? "hourglass" : "shield-halved"
    }
    const BT = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function FT(TT, wT, NT) {
      return BT.has(wT) ? TT(`${yT}upgrade_${wT}`, {
        level: (0, dT.L)(NT)
      }) : TT("alarm" === wT && NT >= 2 ? `${yT}upgrade_recallAlarm` : `${yT}upgrade_${wT}`)
    }

    function RT(TT) {
      return TT.chest ? null : rT.map((wT => {
        let NT = 0;
        for (const yT of TT.player) {
          var dT;
          if ((null === yT || void 0 === yT ? void 0 : yT.name) === wT) NT += null !== (dT = yT.amount) && void 0 !== dT ? dT : 1
        }
        return NT
      })).join(",")
    }

    function ST(TT) {
      return TT.split(",").map(Number)
    }

    function AT(TT, wT) {
      const NT = null === wT ? void 0 : ST(wT);
      return Object.fromEntries(rT.map(((wT, dT) => {
        var yT;
        const rT = TT[wT],
          xT = null !== (yT = null === rT || void 0 === rT ? void 0 : rT.amount) && void 0 !== yT ? yT : 0,
          YT = null === rT || void 0 === rT ? void 0 : rT.inventoryAmount;
        return [wT, NT && void 0 !== YT ? Math.max(0, xT + NT[dT] - YT) : xT]
      })))
    }

    function DT(TT, wT) {
      const NT = ST(wT);
      return rT.every(((wT, dT) => {
        var yT;
        return (null === (yT = TT[wT]) || void 0 === yT ? void 0 : yT.inventoryAmount) === NT[dT]
      }))
    }
  },
  37251: (TT, wT, NT) => {
    function dT(TT, wT) {
      return TT && !wT
    }
    NT.d(wT, {
      b: () => dT
    })
  },
  37205: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => AT,
      g: () => oT,
      k: () => FT,
      o: () => BT
    });
    var dT = NT(714),
      yT = NT(1492),
      rT = NT(1424),
      xT = NT(1345),
      YT = NT(2221);
    const GT = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function oT(TT) {
      return GT[TT]
    }

    function VT(TT) {
      return (0, YT.b)(TT) ? "outdated" : TT instanceof dT.e ? 429 === TT.httpCode ? "busy" : "server" : "offline"
    }

    function hT(TT, wT, NT) {
      return (0, xT.postJsonWithMetricsCookiesAndJsonResponse)(`${rT.clientSideServerUrls.indexUrl}${wT}`, NT, {
        retries: 3
      }, TT.getMetricsCookies()).catch((TT => (console.error("Bad response from the server when trying to change name:", wT, TT), {
        outcome: "failed",
        failure: VT(TT)
      })))
    }

    function mT(TT) {
      return "outcome" in TT && "failed" === TT.outcome
    }

    function WT(TT) {
      return console.error("Error when trying to get with new name from DB", TT), {
        outcome: "refused",
        message: TT
      }
    }
    async function BT(TT) {
      const wT = await hT(TT, "/index/name/random", {});
      return mT(wT) ? wT : "err" in wT ? WT(wT.err) : (TT.setPlayerName(wT.name), {
        outcome: "changed",
        name: wT.name
      })
    }
    async function FT(TT, wT) {
      const NT = await hT(TT, "/index/name/update", {
        name: wT
      });
      return mT(NT) ? NT : "err" in NT ? WT(NT.err) : NT.nameExists ? {
        outcome: "taken"
      } : (TT.setPlayerName(wT), {
        outcome: "changed",
        name: wT
      })
    }

    function RT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const dT = 1 === wT ? 1 : 10 ** (wT - 1),
        rT = String(dT + Math.floor(NT() * (10 ** wT - dT)));
      return `${TT.slice(0,yT.i-wT)}${rT}`
    }
    const ST = [1, 2, 3, 4];
    async function AT(TT, wT) {
      const NT = await FT(TT, wT);
      if ("taken" !== NT.outcome) return NT;
      for (const dT of ST) {
        const NT = RT(wT, dT),
          yT = await FT(TT, NT);
        if ("taken" !== yT.outcome) return yT
      }
      return {
        outcome: "taken"
      }
    }
  },
  37279: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT,
      f: () => rT,
      j: () => xT
    });
    var dT = NT(37259);
    let yT = null;

    function rT(TT) {
      yT = null === TT ? null : {
        ...TT
      }
    }

    function xT(TT) {
      return null === yT ? TT : {
        horizontal: Math.min(TT.horizontal, yT.horizontal),
        vertical: Math.min(TT.vertical, yT.vertical)
      }
    }

    function YT(TT) {
      const [wT, NT] = (0, dT.d)(TT);
      return null === yT ? [wT, NT] : [Math.max(TT[0], Math.min(wT, yT.horizontal)), Math.max(TT[1], Math.min(NT, yT.vertical))]
    }
  },
  37271: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT,
      i: () => GT
    });
    var dT = NT(26);
    const yT = 24,
      rT = "farNametags",
      xT = 1e5;

    function YT() {
      var TT;
      return null === (TT = dT.b.get("showDistantNametags")) || void 0 === TT || TT
    }

    function GT() {
      var TT;
      return null !== (TT = function() {
        const TT = new URLSearchParams(window.location.search).get(rT),
          wT = null === TT || "" === TT ? NaN : Number(TT);
        return Number.isFinite(wT) && wT >= 0 ? Math.min(wT, xT) : null
      }()) && void 0 !== TT ? TT : YT() ? 0 : yT
    }
  },
  7473: (TT, wT, NT) => {
    function dT(TT, wT) {
      return xT(TT, wT)
    }

    function yT(TT, wT) {
      return xT(rT(TT), rT(wT))
    }

    function rT(TT) {
      var wT, NT, dT, yT, rT;
      return {
        textureOverrides: null !== (wT = TT.textureOverrides) && void 0 !== wT ? wT : {},
        modelOverrides: null !== (NT = TT.modelOverrides) && void 0 !== NT ? NT : {},
        skyBoxes: null !== (dT = TT.skyBoxes) && void 0 !== dT ? dT : {},
        customCss: null !== (yT = TT.customCss) && void 0 !== yT ? yT : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (rT = TT.animations) && void 0 !== rT ? rT : {}
      }
    }

    function xT(TT, wT) {
      if (TT === wT) return !0;
      if ("object" !== typeof TT || "object" !== typeof wT || null === TT || null === wT || Array.isArray(TT) !== Array.isArray(wT)) return !1;
      const NT = TT,
        dT = wT,
        yT = Object.keys(NT);
      return yT.length === Object.keys(dT).length && yT.every((TT => Object.prototype.hasOwnProperty.call(dT, TT) && xT(NT[TT], dT[TT])))
    }
    NT.d(wT, {
      d: () => yT,
      g: () => dT
    })
  },
  7471: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT,
      e: () => YT
    });
    var dT = NT(2859),
      yT = NT(7473);
    let rT = null;

    function xT(TT) {
      rT = {
        pack: TT.metaData.id === dT.d ? null : TT
      }
    }

    function YT(TT) {
      return !(null === rT || !(0, yT.g)(rT.pack, TT)) && (rT = null, !0)
    }
  },
  37282: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => GT,
      f: () => VT,
      j: () => oT
    });
    var dT = NT(918),
      yT = NT(120),
      rT = NT(779),
      xT = NT(1031);
    const YT = new Set;

    function GT() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : YT;
      if (xT.f) return;
      const wT = (0, yT.pageOperatingSystem)();
      if ("android" !== wT && "windows" !== wT) return;
      if ("windows" === wT) {
        if ((0, xT.d)("webgl_default")) return;
        return TT => "qualcomm" === (0, yT.normaliseGpuVendor)((0, rT.e)(TT).vendor)
      }
      const NT = (0, dT.m)();
      return null !== NT && TT.has(NT) ? TT => (0, dT.l)((0, rT.e)(TT).vendor, NT) : void 0
    }

    function oT(TT, wT) {
      return "override" === TT ? () => !0 : wT()
    }
    async function VT() {
      try {
        const TT = GT(),
          wT = navigator.gpu;
        if (void 0 === TT || void 0 === wT) return !1;
        const NT = await (0, rT.q)(wT, {
          seed: !1,
          compatibility: TT
        });
        return "string" !== typeof NT && NT.compatibility && !(0, rT.k)(NT.adapter)
      } catch (TT) {
        return console.error("WebGPU compatibility-mode adapter request failed.", TT), !1
      }
    }
  },
  37398: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => yT,
      f: () => xT
    });
    const dT = [{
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

    function yT(TT) {
      let wT, NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof TT) {
        if (!Number.isFinite(TT)) return "0";
        if (Math.abs(TT) < 100) {
          const wT = TT < 0 ? "-" : "",
            NT = Math.abs(TT);
          return NT >= 10 ? `${wT}${NT.toFixed(1).replace(/\.0$/,"")}` : `${wT}${NT.toFixed(2).replace(/\.?0+$/,"")}`
        }
        wT = BigInt(Math.floor(TT))
      } else wT = TT;
      const yT = wT < 0n ? -wT : wT,
        rT = wT < 0n ? "-" : "",
        xT = yT.toString();
      if (xT.length <= NT) return `${rT}${xT}`;
      const YT = 3 * Math.floor((xT.length - 1) / 3);
      if (YT < 3) return `${rT}${xT}`;
      if (YT > 3 * dT.length) {
        const TT = xT[0],
          wT = xT.slice(1, 3).replace(/0+$/, "");
        return `${rT}${wT?`${TT}.${wT}`:TT}e${xT.length-1}`
      }
      const {
        threshold: GT,
        suffix: oT
      } = dT[dT.length - YT / 3], VT = yT / GT, hT = Number(1000n * (yT % GT) / GT), mT = Number(VT) + hT / 1e3;
      let WT;
      return WT = mT >= 100 ? Math.floor(mT).toString() : mT >= 10 ? mT.toFixed(1).replace(/\.0$/, "") : mT.toFixed(2).replace(/\.?0+$/, ""), `${rT}${WT}${oT}`
    }
    const rT = dT.map((TT => {
      let {
        threshold: wT,
        suffix: NT
      } = TT;
      return {
        threshold: Number(wT),
        suffix: NT
      }
    })).filter((TT => {
      let {
        threshold: wT
      } = TT;
      return Number.isFinite(wT)
    }));

    function xT(TT) {
      const wT = Math.abs(TT),
        NT = TT < 0 ? "-" : "";
      for (const {
          threshold: dT,
          suffix: yT
        }
        of rT)
        if (wT >= dT) {
          const TT = wT / dT;
          if (TT >= 1e3) return `${NT}${wT.toExponential(2).replace("e+","e")}`;
          let rT;
          return rT = TT >= 100 ? Math.floor(TT).toString() : TT >= 10 ? TT.toFixed(1).replace(/\.0$/, "") : TT.toFixed(2).replace(/\.?0+$/, ""), `${NT}${rT}${yT}`
        } return `${NT}${wT}`
    }
  },
  37259: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => yT
    });
    var dT = NT(884);

    function yT(TT) {
      return [Math.max(dT.e.maxChunkHorizAddDistance, TT[0]), Math.max(dT.e.maxChunkVertAddDistance, TT[1])]
    }
  },
  37355: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => hT,
      h: () => xT,
      i: () => oT,
      j: () => GT
    });
    var dT = NT(433);
    const yT = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      rT = {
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

    function xT(TT) {
      var wT;
      return null !== (wT = rT[TT]) && void 0 !== wT ? wT : {
        translationKey: ""
      }
    }
    const YT = {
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

    function GT(TT) {
      return yT.includes(TT)
    }

    function oT(TT) {
      var wT;
      return !0 === (null === TT || void 0 === TT || null === (wT = TT.customAttributes) || void 0 === wT ? void 0 : wT.cannotEnchant)
    }

    function VT(TT) {
      const wT = Math.sin(TT / 80),
        NT = TT => {
          if (TT <= 0) return 0;
          if (TT > 1) return 1;
          let wT = 0;
          const NT = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let dT = 0; dT < NT.length; dT++) {
            wT += (dT % 2 === 0 ? 1 : -1) * NT[dT] * Math.pow(TT, 2 + dT) / (2 + dT)
          }
          return 72 * wT
        },
        dT = .3 - .78 * wT,
        yT = .5 - .78 * wT,
        rT = .6 - .7 * wT,
        xT = .8 - .6 * wT;
      let YT = NT(dT),
        GT = NT(yT) - YT,
        oT = NT(rT) - GT - YT,
        VT = NT(xT) - oT - GT - YT;
      dT < .041 && (GT /= 1 - YT, oT /= 1 - YT, VT /= 1 - YT, YT = 0), yT < .041 && (YT /= 1 - GT, oT /= 1 - GT, VT /= 1 - GT, GT = 0), rT < .041 && (YT /= 1 - oT, GT /= 1 - oT, VT /= 1 - oT, oT = 0), xT < .041 && (YT /= 1 - VT, GT /= 1 - VT, oT /= 1 - VT, VT = 0);
      return {
        commonProb: YT,
        uncommonProb: GT,
        rareProb: oT,
        epicProb: VT,
        legendaryProb: 1 - (VT + oT + GT + YT)
      }
    }

    function hT(TT, wT) {
      const {
        min: NT,
        max: yT
      } = YT[TT][wT], rT = dT.d.sampleUniformIntDistribution(NT, yT, "includeMax");
      return {
        ...VT(rT),
        level: rT
      }
    }
  },
  37467: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => dT
    });
    const dT = 10
  },
  37344: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => dT,
      c: () => yT,
      g: () => YT,
      h: () => rT,
      j: () => xT
    });
    const dT = 4194304,
      yT = 16777216,
      rT = 25,
      xT = 4096,
      YT = 8192
  },
  37339: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => rT,
      d: () => GT,
      g: () => yT,
      k: () => YT,
      o: () => xT,
      q: () => VT,
      r: () => oT,
      t: () => hT
    });
    var dT = NT(37344);
    const yT = "/v1/part",
      rT = "/v1/finish",
      xT = "/v1/release",
      YT = "/v1/relay",
      GT = dT.b,
      oT = 6e4,
      VT = 15e3;

    function hT(TT) {
      return Math.ceil(TT / 16384 * 1e3)
    }
  },
  37305: () => {},
  37451: () => {}
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);