export const id = 197;
export const ids = [197, 259];
export const modules = {
  37263: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      EverythingMenu: () => yL
    });
    var tN = eN(77),
      ON = eN(99),
      VN = eN(1354),
      uN = eN.n(VN),
      KN = eN(1709),
      HN = eN(1441),
      FN = eN(2644),
      fN = eN(1797),
      rN = eN(1368),
      dN = eN(1521);

    function LN(NN) {
      return !!NN.iconElement || !!NN.faIcon
    }

    function BN(NN) {
      let {
        items: nN,
        link: eN,
        onClick: tN,
        selectedItemId: ON,
        className: VN,
        padStartsOnTab: BN = !0
      } = NN;
      const {
        t: jN
      } = (0, HN.D)(), TN = (0, rN.n)(), hN = [];
      for (const uN of nN) {
        var RN;
        const NN = hN[hN.length - 1];
        var XN;
        if (NN && NN.title === (null !== (RN = uN.section) && void 0 !== RN ? RN : null)) NN.items.push(uN);
        else hN.push({
          title: null !== (XN = uN.section) && void 0 !== XN ? XN : null,
          items: [uN]
        })
      }
      const YN = TN && nN.every(LN);
      return (0, dN.jsxs)("div", {
        className: uN()("MenuSideBarBody", VN),
        "data-pad-tabs": "2",
        children: [hN.map(((NN, nN) => {
          var eN;
          return (0, dN.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [NN.title && (0, dN.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: jN(NN.title)
            }), NN.items.map((NN => {
              var nN;
              const eN = LN(NN);
              return (0, dN.jsxs)("div", {
                "data-pad-tab": !0,
                "data-pad-selected": ON === NN.id ? "true" : void 0,
                "data-pad-default-focus": BN && ON === NN.id || void 0,
                className: uN()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: ON === NN.id
                }),
                onClick: () => {
                  tN(NN.id)
                },
                children: [eN && (0, dN.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (nN = NN.iconElement) && void 0 !== nN ? nN : (0, dN.jsx)(KN.d, {
                    name: NN.faIcon
                  })
                }), (!TN || !eN) && (0, dN.jsx)("div", {
                  children: jN(NN.title)
                }), NN.redDot && (0, dN.jsx)(FN.c, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, NN.id)
            }))]
          }, null !== (eN = NN.title) && void 0 !== eN ? eN : nN)
        })), eN && (0, dN.jsxs)("div", {
          ...(0, fN.kb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": YN ? jN(eN.title) : void 0,
          title: YN ? jN(eN.title) : void 0,
          onClick: eN.onClick,
          children: [(0, dN.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, dN.jsx)(KN.d, {
              name: eN.faIcon
            })
          }), !YN && (0, dN.jsx)("div", {
            children: jN(eN.title)
          }), !YN && (0, dN.jsx)(KN.d, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var jN = eN(6550);

    function TN(NN) {
      let {
        columnRef: nN,
        shown: eN = !0,
        ...ON
      } = NN;
      const VN = (0, tN.useRef)(null),
        {
          before: HN,
          after: FN
        } = (0, jN.g)(VN, "y");
      return (0, tN.useLayoutEffect)((() => {
        const NN = VN.current,
          nN = NN.querySelector(".ActiveMenuSideBarBodyTab");
        if (!nN || 0 === NN.clientHeight) return;
        const eN = parseFloat(getComputedStyle(NN).scrollPaddingTop) || 0,
          tN = NN.getBoundingClientRect(),
          ON = nN.getBoundingClientRect();
        ON.top < tN.top + eN ? NN.scrollTop -= tN.top + eN - ON.top : ON.bottom > tN.bottom - eN && (NN.scrollTop += ON.bottom - (tN.bottom - eN))
      }), [ON.selectedItemId, eN]), (0, dN.jsxs)("div", {
        ref: nN,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, dN.jsx)("div", {
          ref: VN,
          className: uN()("MenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: HN,
            MenuSidebarScrollMoreBelow: FN
          }),
          children: (0, dN.jsx)(BN, {
            ...ON
          })
        }), FN && (0, dN.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, dN.jsx)(KN.d, {
            name: "angle-down"
          })
        })]
      })
    }
    var hN = eN(3745),
      RN = eN(1373),
      XN = eN(4004),
      YN = eN(4651),
      gN = eN(125),
      JN = eN(2428),
      iN = eN(3914),
      wN = eN(3916),
      ZN = eN(2092),
      bN = eN(1811),
      GN = eN(7421),
      sN = eN(21),
      cN = eN(37270);

    function oN(NN) {
      let {
        setApplySettingsCallback: nN
      } = NN;
      const {
        clientEscMenuOptions: eN
      } = (0, sN.s)(["clientEscMenuOptions"]), [ON, VN] = (0, tN.useState)(!1), [uN, KN] = (0, tN.useState)(!1), [HN, FN] = (0, tN.useState)(6400), [rN, LN] = (0, tN.useState)(3600), [BN, jN] = (0, tN.useState)(!1), [TN, hN] = (0, tN.useState)(!1);

      function RN(NN) {
        const nN = "screenshot" === NN ? KN : VN;
        nN(!0);
        const eN = BN ? "normals" : TN ? "depth" : null;
        cN.devTools.downloadScene(NN, {
          width: HN,
          height: rN,
          colouring: eN
        }).catch((NN => {
          console.error("Couldn't download the scene", NN)
        })).finally((() => {
          nN(!1)
        }))
      }
      return (0, dN.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, dN.jsx)(GN.e, {
          label: "Disable Ambient Occlusion",
          checked: eN.disableAmbientOcclusion,
          onClick: NN => {
            sN.d.setClientEscMenuOptions({
              disableAmbientOcclusion: NN
            }), nN((() => GN.m))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), cN.devTools.supports("ambientLight") && (0, dN.jsx)(GN.i, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: eN.ambientLightIntensity,
          onChange: NN => {
            cN.devTools.setAmbientLightIntensity(NN).then((() => {
              sN.d.setClientEscMenuOptions({
                ambientLightIntensity: NN
              })
            })).catch((NN => {
              console.error("Couldn't set the ambient light", NN)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), cN.devTools.supports("weaponRaycasts") && (0, dN.jsx)(GN.e, {
          label: "Show Weapon Raycasts",
          checked: eN.showWeaponRaycasts,
          onClick: NN => {
            sN.d.setClientEscMenuOptions({
              showWeaponRaycasts: NN
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), cN.devTools.supports("sceneDownload") && (0, dN.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, dN.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, dN.jsx)(GN.e, {
              label: "Apply normal-based coloring",
              checked: BN,
              onClick: NN => {
                jN(NN), NN && hN(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, dN.jsx)(GN.e, {
              label: "Apply depth-based coloring",
              checked: TN,
              onClick: NN => {
                hN(NN), NN && jN(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, dN.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, dN.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, dN.jsx)(ZN.d, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (NN, nN) => {
                  const eN = parseInt(NN) || 6400;
                  FN(eN)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: HN.toString()
              }), (0, dN.jsx)("span", {
                children: "X"
              }), (0, dN.jsx)(ZN.d, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (NN, nN) => {
                  const eN = parseInt(NN) || 3600;
                  LN(eN)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: rN.toString()
              })]
            }), (0, dN.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, dN.jsxs)(fN.f, {
                onClick: () => {
                  RN("screenshot")
                },
                disabled: uN,
                children: [uN && (0, dN.jsx)(bN.c, {}), "Download Screenshot"]
              }), (0, dN.jsxs)(fN.f, {
                onClick: () => {
                  RN("glb")
                },
                disabled: ON,
                children: [ON && (0, dN.jsx)(bN.c, {}), "Download GLB"]
              })]
            })]
          }), (0, dN.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var yN = eN(5236),
      CN = eN(817),
      MN = eN(1375),
      DN = eN(6693),
      pN = eN(37276),
      vN = eN(4506),
      IN = eN(4527),
      SN = eN(1875),
      kN = eN(1496),
      UN = eN(766),
      QN = eN(2602),
      lN = eN(2718),
      xN = eN(1862),
      aN = eN(448),
      PN = eN(717),
      EN = eN(3921),
      mN = eN(2559);
    const WN = "store:retiredRankEnds";

    function zN(NN) {
      let {
        until: nN,
        className: eN
      } = NN;
      const {
        t: tN,
        selectedLanguage: ON
      } = (0, HN.D)(), VN = new Date(nN).toLocaleDateString((0, HN.l)(ON.code, WN), {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      return (0, dN.jsx)("span", {
        className: eN,
        children: tN(WN, {
          date: VN
        })
      })
    }
    var qN = eN(1465),
      AN = eN(730),
      Nn = eN(4406),
      nn = eN(1666),
      en = eN(4334),
      tn = eN(4722);

    function On(NN) {
      let {
        preview: nN
      } = NN;
      const {
        t: eN
      } = (0, HN.D)(), tN = (0, tn.i)(nN, "store:retiredRankRefundText"), ON = nN.premiumCurrency.toLocaleString();
      return (0, dN.jsx)(dN.Fragment, {
        children: eN("store:retiredRankRefundText", {
          time: tN,
          amount: ON,
          superFriendLimit: (0, qN.b)([PN.q.rank]),
          friendLimit: (0, qN.b)([])
        })
      })
    }

    function Vn(NN, nN) {
      nn.NotificationProvider.showAlertPopup({
        title: NN,
        textOpts: nN,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function un(NN, nN, eN) {
      const tN = nN instanceof AN.e ? nN.errorMessageForUser : null;
      null === tN && console.error(`Retired rank refund: ${NN} failed:`, nN), Vn(null !== tN && void 0 !== tN ? tN : eN)
    }

    function Kn(NN) {
      let {
        className: nN
      } = NN;
      const {
        t: eN
      } = (0, HN.D)(), [ON, VN] = (0, tN.useState)(!1);
      return (0, dN.jsx)(fN.h, {
        className: nN,
        loading: ON,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          VN(!0), async function() {
            let NN;
            try {
              NN = await (0, Nn.g)()
            } catch (nN) {
              return void un("loading the preview", nN, "store:rankCheckFailed")
            }
            if (!0 === await nn.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, dN.jsx)(On, {
                  preview: NN
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const NN = await (0, Nn.k)();
              (await MN.userContextManager.getCurrentUserContext()).setRanks(NN.ranks), en.premiumCurrencyWalletStore.refresh(), Vn("store:retiredRankRefunded", {
                title: {
                  amount: NN.premiumCurrency.toLocaleString()
                }
              })
            } catch (nN) {
              un("refunding", nN, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            VN(!1)
          }))
        },
        children: eN("store:retiredRankRefund")
      })
    }
    var Hn = eN(4514),
      Fn = eN(2534),
      fn = eN(4435),
      rn = eN(2542),
      dn = eN(1211),
      Ln = eN(4428);
    const Bn = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function jn(NN, nN) {
      return null !== nN && void 0 !== nN ? nN : fn.p[NN]
    }

    function Tn(NN, nN) {
      let {
        store: eN,
        managementUrl: tN
      } = NN;
      if (!(0, fn.k)(eN)) return null;
      return {
        store: eN,
        url: eN === nN || !(0, rn.b)(nN) ? jn(eN, tN) : null
      }
    }
    async function hn() {
      try {
        return function(NN) {
          const nN = new Map;
          for (const {
              store: eN,
              status: tN,
              autoRenewStatus: ON,
              managementUrl: VN
            }
            of Object.values(NN.subscriptions)) !(0, fn.k)(eN) || (0, fn.m)(tN) || "willNotRenew" === ON || nN.has(eN) || nN.set(eN, jn(eN, VN));
          return Array.from(nN, (NN => {
            let [nN, eN] = NN;
            return {
              store: nN,
              managementUrl: eN
            }
          }))
        }(await (0, dn.k)((0, Ln.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (NN) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", NN), null
      }
    }
    var Rn = eN(4442),
      Xn = eN(145),
      Yn = eN(2707),
      gn = eN(2015),
      Jn = eN(1485),
      wn = eN(4199),
      Zn = eN(4462);

    function bn(NN, nN, eN) {
      const tN = PN.n[(0, PN.l)(PN.n, nN)],
        ON = void 0 === tN ? void 0 : (0, Xn.c)(NN.entitlements, tN.entitlementId);
      return void 0 === ON || null === ON.expiresAt || (0, fn.i)(ON) <= eN ? null : ON.willRenew && null === ON.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(ON.expiresAt, eN)
      } : {
        renews: !1,
        at: (0, fn.i)(ON)
      }
    }
    var Gn = eN(4422);
    const sn = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function cn() {
      (0, Yn.f)({
        titleKey: "payments:logInToManageSubscription"
      })
    }
    async function yn() {
      try {
        var NN;
        const {
          offering: nN
        } = await (0, Ln.getBillingClient)().getOfferings((0, EN.n)(PN.f.id).placementId);
        return null !== (NN = null === nN || void 0 === nN ? void 0 : nN.packages.find(Gn.isPricedPackage)) && void 0 !== NN ? NN : null
      } catch (nN) {
        return console.warn("Billing: loading the rank plan's price failed:", nN), null
      }
    }

    function Cn(NN) {
      const {
        userContext: nN
      } = (0, RN.b)(), {
        superRankInfo: eN
      } = nN, ON = (0, Fn.usePurchasesAllowed)(), VN = (0, aN.fd)(eN), uN = NN && ON && (VN || nN.ranksMayChange), [KN, HN] = (0, tN.useState)(null), [FN, fN] = (0, tN.useState)(!1), [rN, dN] = (0, tN.useState)(!1), [LN, BN] = (0, tN.useState)(null);
      (0, tN.useEffect)((() => {
        if (!uN) return;
        let NN = !1;
        const eN = () => {
          Promise.all([(0, Ln.getBillingClient)().getSubscriptions(), yn()]).then((eN => {
            let [tN, ON] = eN;
            NN || (HN({
              for: nN,
              answer: tN,
              pkg: ON
            }), fN(!1))
          }), (nN => {
            console.error("Billing: loading the player's subscriptions failed:", nN), NN || fN(!0)
          }))
        };
        eN();
        const tN = gn.d.addRefetchListener("billing", eN);
        return () => {
          NN = !0, tN()
        }
      }), [uN, nN]);
      const jN = uN && VN && null !== KN && KN.for === nN ? function(NN, nN, eN, tN) {
        var ON;
        const {
          customerInfo: VN,
          actions: uN
        } = NN, KN = PN.n[(0, PN.l)(PN.n, nN)], HN = void 0 === KN ? void 0 : (0, Xn.c)(VN.entitlements, KN.entitlementId), FN = bn(VN, nN, tN);
        if (void 0 === HN || null === FN) return null;
        const fN = Object.entries(VN.subscriptions).find((NN => {
          let [, nN] = NN;
          return nN.productId === HN.productId && nN.store === HN.store && !(0, fn.m)(nN.status)
        }));
        if (void 0 === fN) return null;
        const [rN, dN] = fN, LN = (0, Fn.getBillingStore)(), BN = (null === eN || void 0 === eN ? void 0 : eN.productId) === dN.productId && dN.store === LN;
        return {
          key: rN,
          tierId: nN,
          info: dN,
          actions: null !== (ON = (0, Xn.c)(uN, rN)) && void 0 !== ON ? ON : sn,
          date: FN,
          pkg: BN ? eN : null,
          storePage: Tn(dN, LN)
        }
      }(KN.answer, eN.tier, KN.pkg, Date.now()) : null;

      function TN() {
        return !(0, Fn.sessionActsForAccount)(nN) && (cn(), !0)
      }

      function hN(NN) {
        NN instanceof Rn.b && "loginRequired" === NN.code ? cn() : BN(function(NN) {
          return NN instanceof Rn.b && "storeUnavailable" === NN.code ? (console.warn("Billing: the store didn't take a subscription change:", NN), "store:subscriptionStoreUnavailable") : NN instanceof Rn.b && "subscriptionActionUnavailable" === NN.code ? (console.warn("Billing: a subscription action billing no longer offers:", NN), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", NN), "store:subscriptionChangeFailed")
        }(NN))
      }
      return {
        subscription: jN,
        loadFailed: uN && VN && FN,
        busy: rN,
        errorKey: LN,
        change: async function(NN, eN) {
          if (null === jN || rN || TN()) return;
          if (void 0 !== eN && !await eN()) return;
          dN(!0), BN(null);
          const tN = (0, Ln.getBillingClient)();
          try {
            const eN = await ("cancel" === NN ? tN.cancelSubscription(jN.key) : tN.resumeSubscription(jN.key));
            HN({
              for: nN,
              answer: eN,
              pkg: jN.pkg
            }), (0, Zn.g)()
          } catch (ON) {
            hN(ON)
          } finally {
            dN(!1)
          }
        },
        openManagePage: async function() {
          if (null === jN || rN || TN()) return;
          const NN = (0, CN.isDiscordClient)() ? null : window.open("", "_blank");
          dN(!0), BN(null);
          try {
            const nN = await (0, Ln.getBillingClient)().subscriptionManagementUrl(jN.key, Jn.f.get().getCurrentLanguageCode());
            null === NN ? await (0, wn.f)(nN) : (NN.opener = null, NN.location.href = nN)
          } catch (nN) {
            null === NN || void 0 === NN || NN.close(), hN(nN)
          } finally {
            dN(!1)
          }
        }
      }
    }
    var Mn = eN(4660);

    function Dn(NN, nN) {
      return new Date(NN).toLocaleDateString(nN, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function pn(NN) {
      var nN;
      let {
        showing: eN,
        className: tN
      } = NN;
      const {
        t: ON,
        selectedLanguage: VN
      } = (0, HN.D)(), {
        subscription: FN,
        loadFailed: rN,
        busy: LN,
        errorKey: BN,
        change: jN,
        openManagePage: TN
      } = Cn(eN);
      if (rN) return (0, dN.jsx)("div", {
        className: uN()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", tN),
        children: ON("store:subscriptionLoadFailed")
      });
      if (null === FN) return null;
      const {
        date: hN,
        info: RN,
        actions: XN,
        pkg: YN,
        storePage: gN
      } = FN, JN = hN.renews ? "store:renewsOn" : "store:endsOn", iN = Dn(hN.at, (0, HN.l)(VN.code, JN)), wN = ON((0, EN.n)(FN.tierId).nameKey), ZN = null !== RN.billingIssueDetectedAt, bN = null === gN ? null : ON("store:manageInStore", {
        store: Bn[gN.store]
      }), GN = null !== (nN = null === gN || void 0 === gN ? void 0 : gN.url) && void 0 !== nN ? nN : null;
      return (0, dN.jsxs)("div", {
        className: uN()("RankSubscriptionManage", tN),
        children: [(0, dN.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [ON(JN, {
            date: iN
          }), hN.renews && null !== YN && (0, Fn.subscriptionsSold)() && (0, dN.jsxs)(dN.Fragment, {
            children: [" \xb7 ", ON("store:pricePerMonth", {
              price: (0, Mn.f)(YN)
            })]
          })]
        }), ZN && (0, dN.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, dN.jsx)(KN.d, {
            name: "triangle-exclamation"
          }), " ", ON("store:paymentFailing", {
            rank: wN
          })]
        }), null !== bN && null === GN && (0, dN.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: bN
        }), (0, dN.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== GN && (0, dN.jsx)(fN.h, {
            onClick: () => {
              (0, wn.f)(GN).catch((() => {}))
            },
            children: bN
          }), XN.manage && (0, dN.jsx)(fN.h, {
            disabled: LN,
            onClick: () => {
              TN()
            },
            children: ON(ZN ? "store:updatePayment" : "payments:manageSubscription")
          }), XN.resume && (0, dN.jsx)(fN.f, {
            loading: LN,
            onClick: () => {
              jN("resume")
            },
            children: ON("store:resumeSubscription")
          }), XN.cancel && (0, dN.jsx)(fN.T, {
            loading: LN,
            onClick: () => {
              jN("cancel", (() => async function(NN, nN, eN) {
                const tN = Date.now() >= NN.info.currentPeriodEnd;
                return !0 === await nn.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: tN ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: nN
                    },
                    subtitle: {
                      rank: nN,
                      date: eN
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              }(FN, wN, Dn(RN.currentPeriodEnd, (0, HN.l)(VN.code, "store:cancelKeepsUntil")))))
            },
            children: ON("store:cancelSubscription")
          })]
        }), null !== BN && (0, dN.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: ON(BN)
        })]
      })
    }
    var vn = eN(2987),
      In = eN(4374),
      Sn = eN(4341);

    function kn(NN) {
      const {
        t: nN,
        selectedLanguage: eN
      } = (0, HN.D)(), {
        userContext: ON
      } = (0, RN.b)(), {
        superRankInfo: VN
      } = ON, uN = (0, Fn.usePurchasesAllowed)(), KN = NN && ((0, aN.fd)(VN) || ON.ranksMayChange) && uN, {
        accountId: FN,
        data: fN
      } = (0, Sn.e)(Zn.e, KN);
      if ((0, tN.useEffect)((() => {
          if (KN) return Zn.e.watchAccount(), gn.d.addRefetchListener("billing", ((NN, nN) => {
            "reconnected" === NN ? Zn.e.refreshAfterReconnect(nN) : Zn.e.refresh()
          }))
        }), [KN]), !KN || !(0, aN.fd)(VN) || null === fN || FN !== ON.whamm) return null;
      const rN = bn(fN, VN.tier, Date.now());
      if (null === rN) return null;
      const dN = rN.renews ? "store:renewsOn" : "store:endsOn",
        LN = (0, HN.c)(eN.code, dN, rN.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        BN = (0, Fn.getBillingStore)(),
        jN = null !== BN && (0, fn.k)(BN) ? function(NN, nN) {
          const eN = Object.values(NN.subscriptions).find((NN => NN.store === nN && !(0, fn.m)(NN.status)));
          return void 0 === eN ? null : jn(nN, eN.managementUrl)
        }(fN, BN) : null;
      return {
        text: nN(dN, {
          date: LN
        }),
        manageUrl: jN
      }
    }
    var Un = eN(4813),
      Qn = eN(4866);

    function xn(NN) {
      let {
        subscribable: nN,
        days: eN,
        price: ON,
        buying: VN,
        onBuyDays: uN
      } = NN;
      const {
        t: KN
      } = (0, HN.D)(), [FN, rN] = (0, tN.useState)(Fn.subscriptionsSold), LN = nN && FN;
      return (0, dN.jsxs)(dN.Fragment, {
        children: [nN && (0, dN.jsx)("div", {
          className: "AccountSettingsSuperRankSubscribe",
          children: (0, dN.jsx)(Qn.e, {
            onOfferedChange: rN,
            source: "accountSettings"
          })
        }), LN && (0, dN.jsx)(Un.d, {
          days: eN,
          price: ON,
          disabled: VN,
          onClick: uN
        }), !LN && (0, dN.jsxs)(fN.m, {
          className: "AccountSettingsSuperRankProlong",
          loading: VN,
          onClick: uN,
          children: [(0, dN.jsx)(EN.h, {}), KN("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: eN,
            price: ON
          })]
        })]
      })
    }
    var an = eN(37283),
      Pn = eN(1842),
      En = eN(5169),
      mn = eN(3955);

    function Wn(NN) {
      let {
        showing: nN
      } = NN;
      const {
        t: eN
      } = (0, HN.D)(), {
        data: tN,
        failed: ON
      } = (0, Sn.e)(En.d, nN);
      return 0 === (null === tN || void 0 === tN ? void 0 : tN.length) || null === tN && !ON ? null : (0, dN.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, dN.jsx)("div", {
          className: "AccountSettingsLabel",
          children: eN("paymentHistory:title")
        }), null === tN && ON && (0, dN.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: eN("paymentHistory:loadFailed")
        }), null !== tN && (0, dN.jsx)("ul", {
          className: "PaymentHistoryList",
          children: tN.map((NN => (0, dN.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, dN.jsx)(mn.c, {
              entry: NN
            }), (0, dN.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, dN.jsx)("div", {
                children: (0, mn.i)(eN, NN)
              }), (0, dN.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(NN.at).toLocaleDateString(), "number" === typeof NN.orderId && ` \xb7 ${eN("paymentHistory:order",{orderId:NN.orderId})}`]
              })]
            })]
          }, (0, En.c)(NN))))
        })]
      })
    }
    var zn = eN(4872),
      qn = eN(1478),
      An = eN(1448),
      Ne = eN(1635),
      ne = eN(435),
      ee = eN(4150);
    const te = {
      appStore: {
        name: Bn.appStore,
        ...ne._b.appStore
      },
      googlePlay: {
        name: Bn.googlePlay,
        ...ne._b.googlePlay
      },
      discord: {
        name: Bn.discord,
        ...ne._b.discord
      }
    };

    function Oe(NN) {
      let {
        warning: nN,
        subscriptions: eN
      } = NN;
      const {
        t: tN
      } = (0, HN.D)();
      return null !== eN && 0 === eN.length ? (0, dN.jsx)(dN.Fragment, {
        children: tN(nN)
      }) : (0, dN.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [tN(nN), null === eN && (0, dN.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: tN("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== eN && (0, dN.jsxs)(dN.Fragment, {
          children: [(0, dN.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: tN("auth:deleteAccountStoreSubscriptions")
          }), (0, dN.jsx)(ee.d, {
            className: "DeleteAccountSubtitleLinks",
            links: eN.map((NN => {
              let {
                store: nN,
                managementUrl: eN
              } = NN;
              return {
                ...te[nN],
                url: eN
              }
            }))
          })]
        })]
      })
    }

    function Ve(NN) {
      let {
        deletion: nN
      } = NN;
      const {
        t: eN,
        selectedLanguage: tN
      } = (0, HN.D)(), ON = NN => null === NN ? "" : (0, HN.c)(tN.code, nN.message, NN, {
        dateStyle: "medium"
      });
      return (0, dN.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [eN(nN.message, {
          date: ON(nN.erasesAt),
          until: ON(nN.keptUntil),
          reviewDate: ON(nN.reviewAt)
        }), (0, dN.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: eN("auth:accountDeletionFooter")
        })]
      })
    }
    var ue = eN(6716);

    function Ke(NN) {
      let {
        showing: nN
      } = NN;
      const {
        userContext: eN,
        isUserContextUpdating: ON
      } = (0, RN.b)(), {
        t: VN
      } = (0, HN.D)(), [uN, KN] = (0, tN.useState)(!1), [FN, rN] = (0, tN.useState)(null), [LN, BN] = (0, tN.useState)(null), jN = (0, tN.useRef)(nN);
      (0, tN.useEffect)((() => (jN.current = nN, () => {
        jN.current = !1
      })), [nN]);
      const TN = ON || uN,
        hN = uN || ON && (null === LN || void 0 === LN ? void 0 : LN.account) === eN.whamm;
      return (0, dN.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, dN.jsxs)(fN.T, {
          onClick: async function() {
            if (!uN) {
              KN(!0);
              try {
                const NN = await async function() {
                  const [NN, nN] = await Promise.all([hn(), Fe(eN)]);
                  if (!jN.current) return qn.c.ok();
                  const tN = (0, kN.b)(eN.getPlayerName(), !gN.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await nn.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: tN
                        }
                      },
                      subtitle: (0, dN.jsx)(Oe, {
                        warning: He(eN.hasLogin(), nN),
                        subscriptions: NN
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: nN ? VN("auth:deleteAccountTypedConfirm", {
                        playerName: tN
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return qn.c.ok();
                  const ON = await (0, MN.postJsonWithMetricsCookiesAndJsonResponse)(`${An.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: sN.d.get("gameState")
                  }, {
                    retries: 3
                  }, eN.getMetricsCookies());
                  if (ON.error) return qn.c.error(ON.error);
                  const {
                    deletion: uN
                  } = ON;
                  await nn.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, dN.jsx)(Ve, {
                      deletion: uN
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, CN.isDiscordClient)() && (await Ne.bloxdSdkManager.discordActivity()).exit("User deleted their account");
                  return ue.c.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), BN({
                    account: eN.whamm
                  }), (0, DN.e)(eN.whamm, {
                    keepStoredGuest: !0
                  }), qn.c.ok()
                }(), nN = NN.isError() ? NN.asError().message : null;
                rN(nN)
              } catch (NN) {
                console.error("Failed to delete account:", NN), rN(VN("auth:genericDeleteAccountError"))
              }
              KN(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: TN,
          children: [hN && (0, dN.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, dN.jsx)(bN.c, {})
          }), VN("auth:deleteAccount")]
        }), FN && (0, dN.jsx)("div", {
          className: "DeleteAccountError",
          children: FN
        })]
      })
    }

    function He(NN, nN) {
      return (0, CN.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : NN ? "auth:deleteAccountLossWarning" : nN ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function Fe(NN) {
      try {
        const {
          accountCreatedAt: nN
        } = await (0, dn.k)(xN.d.getPlayerProfile(NN, {
          lowerCaseName: NN.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== nN && Date.now() - nN >= 7 * aN.j
      } catch (nN) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", nN), !0
      }
    }
    var fe = eN(4959),
      re = eN(6104),
      de = eN(6097);

    function Le(NN) {
      let {
        showing: nN
      } = NN;
      const {
        t: eN
      } = (0, HN.D)(), {
        data: tN,
        failed: ON
      } = (0, Sn.e)(fe.b, nN), VN = null === tN ? null : (0, fe.c)(tN);
      return (0, dN.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, dN.jsx)("div", {
          className: "AccountSettingsLabel",
          children: eN("settingsMenu:blockedAndIgnoredPlayers")
        }), null === VN && !ON && (0, dN.jsx)(bN.c, {}), null === VN && ON && (0, dN.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [eN("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, dN.jsx)(fN.f, {
            className: "SmallTextLight",
            onClick: () => {
              fe.b.refresh()
            },
            children: eN("general:tryAgain")
          })]
        }), 0 === (null === VN || void 0 === VN ? void 0 : VN.length) && (0, dN.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: eN("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== VN && VN.length > 0 && (0, dN.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: VN.map((NN => {
            let {
              name: nN,
              exclusion: tN
            } = NN;
            const ON = de.d[tN];
            return (0, dN.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, dN.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: nN
              }), (0, dN.jsx)(fN.h, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, re.e)(ON, nN, {
                    chatMessage: null
                  })
                },
                children: eN(de.g[ON].text)
              })]
            }, nN)
          }))
        })]
      })
    }
    const Be = (0, tN.memo)((function(NN) {
      var nN, eN;
      let {
        showing: ON,
        inGame: VN
      } = NN;
      const {
        t: FN,
        selectedLanguage: rN
      } = (0, HN.D)(), {
        hideSocialLocationFrom: LN
      } = (0, sN.s)(["hideSocialLocationFrom"]), BN = (0, Fn.usePurchasesAllowed)(), jN = (0, zn.j)();
      (0, Hn.h)();
      const TN = (0, hN.c)(),
        {
          userContext: XN,
          isUserContextUpdating: YN
        } = (0, RN.b)(),
        [JN, iN] = (0, tN.useState)(null !== (nN = XN.getPlayerName()) && void 0 !== nN ? nN : ""),
        [wN, cN] = (0, tN.useState)(null),
        oN = (0, aN.Kc)((0, HN.l)(rN.code, "general:timeLeft"), XN.superRankInfo),
        WN = null === (eN = kn(ON)) || void 0 === eN ? void 0 : eN.text,
        AN = Date.now(),
        Nn = (0, mN.m)(AN),
        nn = (0, EN.u)(AN),
        en = (0, mN.i)(AN),
        tn = (0, EN.n)(Nn.id),
        {
          purchasing: On,
          error: Vn,
          purchase: un
        } = (0, vN.d)(IN.d),
        fn = en && (0, dN.jsxs)(fN.m, {
          className: "AccountSettingsSuperRankProlong",
          onClick: () => {
            (0, In.e)({
              productId: nn.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, dN.jsx)(EN.h, {}), FN(tn.giftKey)]
        }),
        rn = (0, EN.k)(XN.getPlayerRanks(), AN),
        dn = (0, EN.p)(XN.superRankInfo, AN),
        Ln = Nn.id !== PN.q.id || (0, aN.fd)(XN.superRankInfo),
        Bn = Ln && !rn && (0, aN.fd)(XN.superRankInfo) ? XN.superRankInfo : null,
        jn = oN ? FN("general:timeLeft", {
          time: oN
        }) : !(Ln && BN) && WN,
        [Tn, hn] = (0, tN.useState)(!1),
        [Rn, Xn] = (0, tN.useState)(!1),
        Yn = (0, tN.useRef)(null),
        gn = (0, tN.useRef)(null);
      (0, yN.b)(gn, VN);
      const Jn = (0, tN.useRef)(null),
        wn = (0, QN.f)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        Zn = XN !== MN.NULL_USER_CONTEXT && !XN.isLoggedIn(),
        bn = Zn && 0 !== (null === wn || void 0 === wn ? void 0 : wn.length),
        Gn = Zn && !XN.hasLogin(),
        [sn, cn] = (0, tN.useState)([]),
        [yn, Cn] = (0, tN.useState)(!1),
        Mn = XN.playerHasRank("youtuber"),
        Dn = (0, tN.useCallback)((() => xN.d.getPlayerProfile(XN, {
          lowerCaseName: XN.getPlayerName().toLowerCase()
        }).then((NN => {
          cn(NN.socialLinks)
        })).catch((NN => {
          console.error("Failed to refresh social links", NN)
        }))), [XN]);

      function Sn(NN) {
        NN !== JN && ((0, kN.m)(NN) ? (NN = (0, kN.n)(NN), cN(FN("homePage:nameCharacters"))) : cN(null), Yn.current && (Yn.current.value = NN), iN(NN))
      }
      return (0, tN.useEffect)((() => (!0 === ON ? (clearInterval(Jn.current), Jn.current = setInterval(TN, 1e3)) : clearInterval(Jn.current), () => {
        clearInterval(Jn.current)
      })), [ON, TN]), (0, tN.useEffect)((() => {
        var NN;
        iN(null !== (NN = XN.getPlayerName()) && void 0 !== NN ? NN : "")
      }), [XN]), (0, tN.useEffect)((() => {
        if (!ON || !Mn || YN) return;
        let NN = !1;
        return Cn(!0), cn([]), xN.d.getPlayerProfile(XN, {
          lowerCaseName: XN.getPlayerName().toLowerCase()
        }).then((nN => {
          NN || cn(nN.socialLinks)
        })).catch((NN => {
          console.error("Failed to load social links", NN)
        })).finally((() => {
          NN || Cn(!1)
        })), () => {
          NN = !0
        }
      }), [ON, Mn, YN, XN]), (0, dN.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [VN && (0, dN.jsx)("div", {
          className: "AccountSettingsInGameWarning",
          children: FN("settingsMenu:accountSettingsInGameWarning")
        }), (0, dN.jsxs)("div", {
          ref: gn,
          className: uN()("AccountSettingsLockable", {
            AccountSettingsLocked: VN
          }),
          "data-pad-ignore": VN || void 0,
          children: [(0, dN.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [(0, dN.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsNameLabel",
              children: [FN("homePage:discordNamePopupTitle"), (0, dN.jsxs)(SN.LinkPreserveSearch, {
                className: "AccountSettingsViewProfile",
                to: (0, UN.i)({
                  name: XN.getPlayerName()
                }),
                onClick: () => {
                  sN.d.set({
                    openEverythingMenuName: null
                  })
                },
                children: [(0, dN.jsx)(KN.d, {
                  name: "arrow-up-right-from-square"
                }), " ", FN("profileCard:viewProfile")]
              })]
            }), (0, dN.jsxs)("div", {
              className: "EnterAccNameDivWrapper",
              "data-pad-initial-area": !0,
              children: [(0, dN.jsxs)("div", {
                className: "EnterAccNameInputRow",
                children: [gN.featureFlags.canChangeName && (0, dN.jsx)(ZN.d, {
                  className: "EnterName",
                  placeholderText: FN("homePage:enterName"),
                  maxLength: kN.h,
                  defaultValue: JN,
                  onValueChange: NN => {
                    Sn(NN)
                  },
                  forcedText: Tn || !gN.featureFlags.canChangeName ? JN : null,
                  blurOnEnter: !0,
                  domRef: Yn
                }), (0, dN.jsx)(fN.f, {
                  className: "ChooseRandomNameButton",
                  onClick: () => {
                    Sn((0, kN.f)())
                  },
                  children: (0, dN.jsx)(KN.d, {
                    name: "dice",
                    className: "ChooseRandomNameIcon"
                  })
                }), !gN.featureFlags.canChangeName && (0, dN.jsx)("div", {
                  className: "EnterName NoInput",
                  children: (0, kN.b)(JN, !gN.featureFlags.canSeeRealPlayerNames)
                })]
              }), (0, dN.jsx)(fN.f, {
                className: "ChooseNameButton",
                disabled: Tn || JN === XN.getPlayerName(),
                onClick: () => {
                  JN.length < kN.i ? cN(FN("homePage:changeNameMinLengthError", {
                    length: kN.i
                  })) : JN.length > kN.h ? cN(FN("homePage:changeNameMaxLengthError", {
                    length: kN.h
                  })) : (hn(!0), cN(null), (0, pN.i)(XN, JN).then((NN => {
                    hn(!1), "taken" === NN.outcome ? cN(FN("homePage:nameTaken")) : "refused" === NN.outcome ? cN(NN.message) : "failed" === NN.outcome && cN(FN((0, pN.f)(NN.failure)))
                  })))
                },
                children: FN("general:choose")
              })]
            }), wN && (0, dN.jsx)("div", {
              className: "ChooseAccNameError",
              children: wN
            })]
          }), (0, dN.jsx)(GN.e, {
            label: (() => {
              if ((0, qN.m)(LN)) {
                const NN = (0, HN.l)(rN.code, "general:timeLeft"),
                  nN = (0, aN.qb)(NN, Date.now(), LN + qN.k);
                return `${FN("settingsMenu:hideSocialLocation")} (${FN("general:timeLeft",{time:nN})})`
              }
              return FN("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const NN = !(0, qN.m)(LN);
              (0, Pn.reportAnalyticsClick)({
                id: "social.hide_location",
                value: NN ? "on" : "off"
              }), Xn(!0), xN.d.setHideSocialLocation(XN, NN).then((() => {
                sN.d.set({
                  hideSocialLocationFrom: NN ? Date.now() : null
                })
              })).finally((() => {
                Xn(!1)
              }))
            },
            checked: (0, qN.m)(LN),
            disabled: Rn
          }), Mn && (0, dN.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, dN.jsx)("div", {
              className: "AccountSettingsLabel",
              children: FN("settingsMenu:socialLinks")
            }), yn && (0, dN.jsx)(bN.c, {}), !yn && (0, dN.jsx)(an.e, {
              socialLinks: sn,
              editable: !0,
              userContext: XN,
              onLinksUpdated: Dn
            })]
          }), (0, dN.jsxs)("div", {
            className: "SettingBox",
            children: [(0, dN.jsx)("div", {
              className: "AccountSettingsLabel",
              children: FN(bn ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, dN.jsx)(lN.b, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), gN.featureFlags.useLogin && (null !== XN.loggedInInfo || XN.isLoggedIn()) && (0, dN.jsxs)(dN.Fragment, {
              children: [(0, dN.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, dN.jsxs)(fN.T, {
                onClick: () => {
                  (0, DN.e)(XN.whamm)
                },
                analyticsClick: {
                  id: "auth.sign_out",
                  value: XN.type
                },
                className: "AccountSettingsSignedInButton",
                children: [(0, dN.jsx)(KN.d, {
                  name: "right-from-bracket"
                }), FN("auth:signOut")]
              })]
            })]
          }), null !== Bn && (0, dN.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, dN.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, dN.jsx)(EN.d, {
                tierId: Bn.tier
              })
            }), (0, dN.jsx)(pn, {
              showing: ON
            })]
          }), !rn && BN && (0, dN.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, dN.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, dN.jsx)(EN.d, {
                tierId: Nn.id
              })
            }), null !== dn && (0, dN.jsx)(zN, {
              className: "AccountSettingsSuperRankRetired SmallTextBold",
              until: dn
            }), (0, dN.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [(0, dN.jsxs)(fN.m, {
                className: "AccountSettingsSuperRankProlong",
                onClick: () => {
                  (0, vn.m)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, dN.jsx)(EN.h, {}), FN(null !== dn ? "store:upgradeToHyperRank" : tn.getKey)]
              }), null !== dn && (0, dN.jsx)(Kn, {
                className: "AccountSettingsSuperRankProlong"
              }), fn]
            }), (0, dN.jsx)(zn.e, {
              ...jN
            })]
          }), rn && (0, dN.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, dN.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: [(0, dN.jsx)(EN.d, {
                tierId: Nn.id
              }), jn && (0, dN.jsxs)("div", {
                className: "AccountSettingsSuperRankTimeLeft",
                children: ["(", jn, ")"]
              })]
            }), Ln && (0, dN.jsx)(pn, {
              showing: ON
            }), BN && en && (0, dN.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [!(0, aN.fd)(XN.superRankInfo) && (0, dN.jsx)(xn, {
                subscribable: Nn.id === PN.f.id,
                days: nn.product.days,
                price: nn.price,
                buying: On,
                onBuyDays: () => {
                  un(nn.id, "accountSettings")
                }
              }), fn]
            }), Vn && (0, dN.jsx)("div", {
              className: "AccountSettingsSuperRankProlongError SmallTextBold",
              children: FN(Vn)
            }), (0, dN.jsx)(zn.e, {
              ...jN
            })]
          }), (0, dN.jsx)(Wn, {
            showing: ON
          }), gN.featureFlags.useSocialFeatures && (0, dN.jsx)(Le, {
            showing: ON
          }), (0, dN.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, dN.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, dN.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: FN(je(Gn, bn))
              }), (0, CN.isDiscordClient)() && (0, dN.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: FN("auth:discordActivityKickWarning")
              }), (0, dN.jsx)(Ke, {
                showing: ON
              })]
            }), (0, dN.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: FN(Gn ? "auth:deleteGuestAccountSettingsWarning" : "auth:deleteAccountSettingsWarning")
            })]
          })]
        })]
      })
    }));

    function je(NN, nN) {
      return NN ? nN ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountNoLoginButtonTitle" : "auth:deleteAccountButtonTitle"
    }
    var Te = eN(37289),
      he = eN(5573),
      Re = eN(1783),
      Xe = eN(2502),
      Ye = eN(11711),
      ge = eN(37305);

    function Je() {
      const {
        t: NN
      } = (0, HN.D)();
      return (0, Xe.k)("localPlayerAlive") ? (0, dN.jsx)(Ye.b, {
        icon: "camera-alt",
        title: NN("screenshotMode:title"),
        sub: NN("screenshotMode:entrySub"),
        onClick: ge.e
      }) : null
    }
    var ie = eN(37313);
    const we = (0, tN.memo)((function(NN) {
        let {
          inGame: nN
        } = NN;
        const {
          t: eN,
          selectedLanguage: tN
        } = (0, HN.D)(), {
          clientEscMenuOptions: ON,
          showDebugOverlay: VN,
          isTouchScreen: uN
        } = (0, sN.s)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), KN = (0, XN.k)("hideCoordinates");
        let FN = "settingsMenu:showCoordinates",
          fN = "settingsMenu:showChunkCoordinates";

        function rN(NN) {
          const nN = new Intl.DisplayNames([NN], {
            type: "language"
          }).of(NN);
          return nN.charAt(0).toUpperCase() + nN.slice(1)
        }
        return KN && (FN = "settingsMenu:showCoordinatesHidden", fN = "settingsMenu:showChunkCoordinatesHidden"), (0, dN.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [nN && gN.featureFlags.canUseInviteLinks && (0, dN.jsxs)("div", {
            className: "SettingBox",
            children: [(0, dN.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: eN("settingsMenu:inviteLink")
            }), (0, dN.jsx)(Te.f, {})]
          }), (0, dN.jsxs)("div", {
            className: "SettingBox",
            children: [(0, dN.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: eN("settingsMenu:language")
            }), (0, dN.jsx)(he.c, {
              options: Object.entries(HN.j).map((NN => {
                let [nN, eN] = NN;
                return {
                  label: (0, dN.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, dN.jsx)("img", {
                      src: eN.flagImg,
                      alt: "flag"
                    }), (0, dN.jsxs)("span", {
                      children: [rN(nN), " ", (0, dN.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", nN, ")"]
                      })]
                    })]
                  }),
                  value: nN
                }
              })),
              value: tN.code,
              onChange: NN => {
                Jn.f.get().setCurrentLanguage(NN.value)
              }
            })]
          }), nN && uN && (0, ie.e)() && (0, dN.jsx)(Je, {}), !(0, gN.isMobileApp)() && (0, Re.f)() && gN.featureFlags.useForceRotateForceFullscreenOverlay && (0, dN.jsx)(GN.e, {
            label: eN("settingsMenu:disableFullscreenMode"),
            checked: ON.disableFullscreen,
            onClick: NN => {
              sN.d.setClientEscMenuOptions({
                disableFullscreen: NN
              })
            }
          }), (0, dN.jsx)(GN.e, {
            label: eN(FN),
            checked: ON.showCoordinates,
            onClick: NN => {
              sN.d.setClientEscMenuOptions({
                showCoordinates: NN
              })
            },
            disabled: KN
          }), (0, dN.jsx)(GN.e, {
            label: eN(fN),
            checked: ON.showChunkCoordinates,
            onClick: NN => {
              sN.d.setClientEscMenuOptions({
                showChunkCoordinates: NN
              })
            },
            disabled: KN
          }), (0, dN.jsx)(GN.e, {
            label: eN("settingsMenu:showFps"),
            checked: ON.showFPS,
            onClick: NN => {
              sN.d.setClientEscMenuOptions({
                showFPS: NN
              })
            }
          }), (0, dN.jsx)(GN.e, {
            label: eN("settingsMenu:disableBunnyHopping"),
            checked: ON.disableBunnyHopping,
            onClick: NN => {
              sN.d.setClientEscMenuOptions({
                disableBunnyHopping: NN
              })
            }
          }), (0, Ne.u)() && (0, dN.jsx)(GN.e, {
            label: eN("settingsMenu:showChat"),
            checked: ON.showChat,
            onClick: NN => {
              sN.d.setClientEscMenuOptions({
                showChat: NN
              })
            }
          }), (0, dN.jsx)(GN.e, {
            label: eN("settingsMenu:showDebugOverlay"),
            checked: VN,
            onClick: NN => {
              sN.d.set({
                showDebugOverlay: NN
              })
            }
          }), gN.featureFlags.useSocialFeatures && (0, dN.jsx)(GN.e, {
            label: eN("settingsMenu:showFriendOnlineToasts"),
            checked: ON.showFriendOnlineToasts,
            onClick: NN => {
              sN.d.setClientEscMenuOptions({
                showFriendOnlineToasts: NN
              })
            }
          }), (0, dN.jsx)(GN.e, {
            label: eN("settingsMenu:showNewItemIndicator"),
            checked: ON.showNewItemIndicator,
            onClick: NN => {
              sN.d.setClientEscMenuOptions({
                showNewItemIndicator: NN
              })
            }
          }), (0, dN.jsx)(GN.e, {
            label: eN("settingsMenu:showTeamSymbols"),
            checked: ON.showTeamSymbols,
            onClick: NN => {
              sN.d.setClientEscMenuOptions({
                showTeamSymbols: NN
              })
            },
            circleInfoText: eN("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      Ze = (0, tN.memo)((function() {
        const {
          t: NN
        } = (0, HN.D)(), {
          soundVolume: nN,
          musicVolume: eN,
          clientEscMenuOptions: tN
        } = (0, sN.s)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, dN.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, dN.jsx)(GN.i, {
            name: NN("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: eN,
            onChange: NN => {
              sN.d.set({
                musicVolume: Math.round(100 * NN) / 100
              })
            },
            format: NN => NN.toFixed(2)
          }), (0, dN.jsx)(GN.i, {
            name: NN("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: nN,
            onChange: NN => {
              sN.d.set({
                soundVolume: Math.round(100 * NN) / 100
              })
            },
            format: NN => NN.toFixed(2)
          }), (0, dN.jsx)(GN.e, {
            label: NN("settingsMenu:showSoundDirections"),
            checked: tN.showSoundDirections,
            onClick: NN => {
              sN.d.setClientEscMenuOptions({
                showSoundDirections: NN
              })
            },
            circleInfoText: NN("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var be = eN(1177),
      Ge = eN(1791),
      se = eN(2948),
      ce = eN(2938),
      oe = eN(2757);
    const ye = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function Ce() {
      const {
        t: NN
      } = (0, HN.D)(), nN = (0, oe.e)(), {
        mobilePushNotificationsCanAsk: eN
      } = (0, sN.s)(["mobilePushNotificationsCanAsk"]), [ON, VN] = (0, tN.useState)(null), [uN, KN] = (0, tN.useState)(!1), [FN, rN] = (0, tN.useState)(null), [LN, BN] = (0, tN.useState)(!1), jN = (0, tN.useCallback)((() => {
        (0, se.e)().then((NN => {
          nN.current && (VN(NN), KN(!1))
        })).catch((NN => {
          console.error("Failed to load push notification targets:", NN), nN.current && KN(!0)
        }))
      }), [nN]), TN = (0, tN.useCallback)((() => {
        (0, ce.e)().then((NN => {
          nN.current && rN((() => NN))
        }))
      }), [nN]);
      (0, tN.useEffect)((() => {
        jN()
      }), [jN]), (0, tN.useEffect)((() => {
        TN()
      }), [TN, eN]), (0, Ge.e)(se.i, jN);
      const hN = null === ON ? [] : Object.keys(ye).filter((NN => ON[NN] > 0));
      return (0, dN.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, dN.jsx)("div", {
          className: "SliderText",
          children: NN("notificationSettings:pushNotifications")
        }), null === ON && uN && (0, dN.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: NN("notificationSettings:pushTargetsLoadFailed")
        }), null !== ON && 0 === hN.length && (0, dN.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: NN("notificationSettings:pushTargetsNone")
        }), hN.length > 0 && (0, dN.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: hN.map((nN => {
            var eN;
            return (0, dN.jsx)("li", {
              children: NN(ye[nN], {
                count: null !== (eN = null === ON || void 0 === ON ? void 0 : ON[nN]) && void 0 !== eN ? eN : 0
              })
            }, nN)
          }))
        }), null !== FN && (0, dN.jsx)(fN.f, {
          className: "PushNotificationSettingsButton",
          loading: LN,
          onClick: () => {
            BN(!0), FN().catch((NN => {
              console.error("Failed to turn on push notifications:", NN)
            })).finally((() => {
              nN.current && (BN(!1), TN())
            }))
          },
          children: NN("notificationSettings:pushTurnOn")
        })]
      })
    }
    var Me = eN(4247),
      De = eN(2927),
      pe = eN(2017),
      ve = eN(40);
    async function Ie() {
      return "dailyDropReminderAsked_" + (await MN.userContextManager.getCurrentUserContext()).whamm
    }

    function Se(NN) {
      return async function(NN) {
        if (NN.remindersOn || (0, sN.h)(sN.d.get("gameState"))) return null;
        const nN = await Ie();
        if (null !== ve.h.getItem(nN)) return null;
        const [eN, tN] = await Promise.all([(0, ce.e)().catch((NN => (console.error("Couldn't tell whether this device can take push notifications:", NN), null))), ke()]);
        if (null === eN && !tN) return null;
        if (null !== eN && ((0, De.e)() || (0, ce.f)())) return null;
        return {
          askedKey: nN,
          requester: eN
        }
      }(NN).catch((NN => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", NN), null)))
    }

    function ke() {
      return (0, se.e)().then((NN => NN.app + NN.browser + NN.msnPlay > 0), (NN => (console.error("Couldn't tell where push notifications reach this account:", NN), !0)))
    }
    async function Ue(NN) {
      const nN = (0, Me.z)({
          remindersOn: !0
        }),
        eN = null === NN ? Promise.resolve() : NN(),
        [tN, ON] = await Promise.allSettled([nN, eN]);
      "rejected" === tN.status && console.error("Failed to turn on Lucky Skin Block reminders:", tN.reason), "rejected" === ON.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", ON.reason), "rejected" !== tN.status && "rejected" !== ON.status || pe.i.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const Qe = {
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
      le = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function xe(NN) {
      let {
        setting: nN,
        value: eN
      } = NN;
      const {
        t: ON
      } = (0, HN.D)(), VN = (0, oe.e)(), [KN, FN] = (0, tN.useState)(null), [fN, rN] = (0, tN.useState)(!1), [LN, BN] = (0, tN.useState)(null);
      return (0, tN.useEffect)((() => {
        "remindersOn" === nN && (0, ce.e)().then((NN => {
          VN.current && BN((() => NN))
        }), (NN => {
          console.error("Couldn't tell whether this device can take push notifications:", NN)
        }))
      }), [nN, VN]), (0, dN.jsx)(GN.e, {
        className: uN()({
          DailyDropSettingFailed: fN
        }),
        label: ON(le[nN].label),
        checked: null !== KN && void 0 !== KN ? KN : eN,
        note: fN ? ON("dailyDrop:settingFailed") : void 0,
        onClick: NN => {
          null === KN && (FN(NN), rN(!1), NN && null !== LN && LN().catch((NN => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", NN)
          })), (0, Me.w)("daily_drop.setting", `${le[nN].reportAs}_${NN?"on":"off"}`), "remindersOn" === nN && Ie().then((NN => {
            ve.h.setItem(NN, !0)
          }), (NN => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", NN)
          })), (0, Me.z)("hidden" === nN ? {
            hidden: NN
          } : {
            remindersOn: NN
          }).catch((NN => {
            console.error(`Failed to save the Lucky Skin Block's ${nN} setting:`, NN), VN.current && rN(!0)
          })).finally((() => {
            VN.current && FN(null)
          })))
        }
      })
    }
    const ae = (0, tN.memo)((function() {
      const {
        t: NN
      } = (0, HN.D)(), {
        clientEscMenuOptions: nN
      } = (0, sN.s)(["clientEscMenuOptions"]), {
        userContext: eN
      } = (0, RN.b)(), tN = eN.dailyDrop;
      return (0, dN.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [gN.featureFlags.useSocialFeatures && (0, dN.jsx)(GN.h, {
          label: NN("notificationSettings:friendRequests"),
          options: be.b.map((nN => ({
            value: nN,
            label: NN(Qe[nN].label)
          }))),
          value: nN.friendRequestNotifications,
          onChange: NN => {
            sN.d.setClientEscMenuOptions({
              friendRequestNotifications: NN
            })
          },
          circleInfoText: (0, dN.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: be.b.map((nN => (0, dN.jsxs)("div", {
              children: [(0, dN.jsx)("b", {
                children: NN(Qe[nN].label)
              }), ": ", NN(Qe[nN].info)]
            }, nN)))
          })
        }), null !== tN && (0, dN.jsxs)(dN.Fragment, {
          children: [(0, dN.jsx)(xe, {
            setting: "remindersOn",
            value: tN.remindersOn
          }), (0, dN.jsx)(xe, {
            setting: "hidden",
            value: tN.hidden
          })]
        }), (0, dN.jsx)(Ce, {})]
      })
    }));
    var Pe = eN(6462),
      Ee = eN(888),
      me = eN(1010),
      We = eN(1143),
      ze = eN(5300),
      qe = eN(5295),
      Ae = eN(37321),
      Nt = eN(742),
      nt = eN(27),
      et = eN(1224),
      tt = eN(1241),
      Ot = eN(1229);

    function Vt() {
      const {
        t: NN
      } = (0, HN.D)(), {
        clientEscMenuOptions: nN
      } = (0, sN.s)(["clientEscMenuOptions"]), eN = (0, Ot.n)(et.y), ON = (0, tN.useRef)({
        landscape: !1,
        portrait: !1
      });
      ON.current.landscape ||= (0, tt.b)(), ON.current.portrait ||= (0, tt.c)();
      const VN = function(NN, nN, eN) {
        return NN ? nN ? ["portrait", "landscape"] : ["portrait"] : eN ? ["landscape", "portrait"] : ["landscape"]
      }(eN, ON.current.landscape, ON.current.portrait);
      return (0, dN.jsx)(dN.Fragment, {
        children: VN.map((eN => {
          const tN = function(NN) {
              return "portrait" === NN ? "cameraFOVPortrait" : "cameraFOV"
            }(eN),
            ON = "portrait" === eN || VN.length > 1,
            uN = NN("portrait" === eN ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, dN.jsx)(GN.i, {
            name: ON ? `${NN("settingsMenu:fieldOfView")} (${uN})` : NN("settingsMenu:fieldOfView"),
            min: et.i,
            max: et.f,
            step: 1,
            initValue: nN[tN],
            onChange: NN => {
              sN.d.setClientEscMenuOptions("cameraFOVPortrait" === tN ? {
                cameraFOVPortrait: NN
              } : {
                cameraFOV: NN
              })
            }
          }, eN)
        }))
      })
    }
    var ut = eN(1060),
      Kt = eN(2378),
      Ht = eN(6378),
      Ft = eN(6274);
    const ft = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function rt(NN) {
      return ft.has(NN) ? JN.gameBridge.lookup("LJ", null) : null
    }

    function dt(NN) {
      if (!(0, Nt.G)(sN.d.get("clientEscMenuOptions")[NN])) return sN.d.get("clientEscMenuOptions")[NN];
      const nN = rt(NN);
      return null !== nN ? nN[ft.get(NN)] : ve.h.getItem(NN)
    }

    function Lt(NN, nN, eN) {
      return null !== eN && NN >= nN && eN > NN
    }

    function Bt(NN) {
      let nN, eN = null;
      const tN = {
        own(tN) {
          const ON = function(NN, nN) {
            if ((0, Nt.G)(ve.h.getItem(NN))) return null;
            const eN = "vertical" === ft.get(NN) ? 1 : 0;
            return (0, Kt.g)((0, Ht.e)()[eN], nN[eN], (0, Pe.f)(nN)[eN])
          }(NN, tN);
          return void 0 !== nN && ON === nN || (eN = ON), eN
        },
        toSave(NN, eN, ON) {
          const VN = tN.own(ON);
          return nN = Lt(NN, eN, VN) ? VN : NN, nN
        }
      };
      return tN
    }

    function jt(NN, nN, eN) {
      return tN => {
        const ON = nN.own(eN);
        return Lt(tN, NN, ON) ? `\u2066${`${ON}\xa0\u2192\xa0${tN}`}\u2069` : String(tN)
      }
    }

    function Tt(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nN;
      if ("useTouchControls" === NN) return void(0, Ft.e)(nN);
      NN in sN.d.get("clientEscMenuOptions") && sN.d.setClientEscMenuOptions({
        [NN]: nN
      });
      const tN = rt(NN);
      null !== tN && JN.gameBridge.send("setChunkAddDistance", {
        ...tN,
        [ft.get(NN)]: nN
      }), ve.h.setItem(NN, eN)
    }
    var ht = eN(6382),
      Rt = eN(37328);

    function Xt() {
      var NN;
      const {
        t: nN
      } = (0, HN.D)(), {
        clientEscMenuOptions: eN
      } = (0, sN.s)(["clientEscMenuOptions"]), [ON, VN] = (0, tN.useState)(!1), [uN, KN] = (0, tN.useState)(!1), FN = () => {
        VN((0, Rt.v)()), KN((0, ht.i)("pixelScale"))
      };
      let fN;
      if ((0, tN.useEffect)((() => (FN(), (0, Rt.E)(FN))), []), (0, Ge.e)("appManagerUpdated|clientEscMenuOptions", FN), ut.F) {
        fN = eN.pixelSmoothing && (uN || ON) ? (0, dN.jsx)(Yt, {
          on: !uN
        }) : null
      }
      return (0, dN.jsx)(GN.i, {
        name: nN("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (NN = eN.pixelScale) && void 0 !== NN ? NN : 1,
        onChange: NN => {
          const nN = NN !== sN.d.get("clientEscMenuOptions").pixelScale || (0, Rt.t)();
          nN && (0, ht.j)("pixelScale"), sN.d.setClientEscMenuOptions({
            pixelScale: NN
          }), nN && (0, Rt.f)()
        },
        circleInfoText: nN("settingsMenu:pixelScaleInfo"),
        note: ON ? nN("settingsMenu:pixelScaleLowered") : void 0,
        format: NN => `${NN}x`,
        labelAction: fN
      })
    }

    function Yt(NN) {
      let {
        on: nN
      } = NN;
      const {
        t: eN
      } = (0, HN.D)();
      return (0, dN.jsx)(fN.bb, {
        ariaLabel: eN("settingsMenu:pixelScaleAutoLabel"),
        active: nN,
        pressed: nN,
        onClick: () => {
          nN ? (0, ht.j)("pixelScale") : ((0, ht.e)("pixelScale"), sN.d.setClientEscMenuOptions({
            pixelScale: (0, gN.getDeviceDefaultPixelScale)()
          })), (0, Rt.f)()
        },
        children: eN("settingsMenu:pixelScaleAuto")
      })
    }
    var gt = eN(37337),
      Jt = eN(6454),
      it = eN(37339);

    function wt(NN) {
      let {
        hitFreeze: nN,
        hitFreezeFull: eN
      } = NN;
      return nN ? eN ? "full" : "light" : "off"
    }

    function Zt(NN) {
      var nN, ON, VN;
      let {
        minChunkAddDist: KN,
        getValue: FN,
        onChange: fN,
        setApplySettingsCallback: rN
      } = NN;
      const {
        t: LN
      } = (0, HN.D)(), {
        clientEscMenuOptions: BN
      } = (0, sN.s)(["clientEscMenuOptions", "showDistantNametags"]), jN = (0, tN.useRef)(FN("showFog")), TN = (0, tN.useRef)(BN.antiAliasing), hN = (0, tN.useRef)(BN.useWebGpu), [RN, YN] = (0, tN.useState)(null), [JN, iN] = (0, tN.useState)(!1), [wN, ZN] = (0, tN.useState)(!1), [bN, oN] = (0, tN.useState)(!1), [yN, CN] = (0, tN.useState)((() => (0, qe.h)(gN.featureFlags.settings.canUseShaderPacks))), [MN] = (0, tN.useState)((() => sN.d.isWebGpuDefaultOff())), [DN] = (0, tN.useState)(me.k), [pN] = (0, tN.useState)(We.f), [vN] = (0, tN.useState)((() => {
        const NN = ve.h.getItem(ne.nc);
        return "boolean" === typeof NN ? NN : null
      })), IN = !0 === vN, [SN] = (0, tN.useState)((() => sN.d.isWebGpuOnStored()));
      (0, tN.useEffect)((() => {
        let NN = !1;
        return (0, gN.hasUsableWebGpuAdapter)().then((async nN => {
          const eN = IN || SN,
            tN = !nN && ut.F && await (0, it.g)(eN),
            ON = function(NN, nN, eN) {
              return NN ? {
                usable: !0,
                compatibilityOnly: !1,
                onceTicked: !1
              } : nN ? {
                usable: !0,
                compatibilityOnly: !0,
                onceTicked: !1
              } : {
                usable: eN,
                compatibilityOnly: eN,
                onceTicked: eN
              }
            }(nN, tN, !nN && !tN && !eN && ut.F && await (0, it.g)(!0));
          NN || (YN(ON.usable), iN(ON.compatibilityOnly), ZN(ON.onceTicked))
        })), (0, qe.k)(gN.featureFlags.settings.canUseShaderPacks) && (0, ze.e)().then((async nN => {
          const tN = null !== nN && await async function(NN) {
            const [{
              isShaderPackActive: nN
            }, {
              loadPageShaderPackCompiler: tN
            }] = await Promise.all([eN.e(167).then((() => eN(9140))), Promise.all([eN.e(101), eN.e(163)]).then((() => eN(9100)))]);
            return nN(NN, await tN())
          }(nN);
          NN || CN(tN)
        })), () => {
          NN = !0
        }
      }), [IN, SN]);
      const kN = (!(yN && !IN) || !JN) && RN,
        UN = wN ? bN : BN.useWebGpu,
        QN = !wN && hN.current,
        lN = function(NN, nN, eN, tN, ON, VN) {
          return VN ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : (0, Ae.b)(eN, tN) && !0 === nN ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== nN ? "settingsMenu:newWebGpu" : ON ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: NN && !1 !== nN,
            disabled: !0 !== nN
          }
        }(UN, kN, yN, MN, DN, pN),
        xN = (BN.useWebGpu || (0, Ae.b)(yN, MN)) && yN && !0 === kN,
        aN = (0, XN.k)("lightingOverride"),
        PN = !(0, Nt.G)(aN);
      let EN = "settingsMenu:enableLighting";
      PN && (EN = aN ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const mN = NN => {
          var nN, eN, tN;
          const ON = null !== (nN = NN.showFog) && void 0 !== nN ? nN : FN("showFog"),
            VN = null !== (eN = NN.antiAliasing) && void 0 !== eN ? eN : BN.antiAliasing,
            uN = null !== (tN = NN.useWebGpu) && void 0 !== tN ? tN : UN,
            KN = !ut.F && ON !== jN.current || VN !== TN.current || uN !== QN;
          rN(KN ? () => GN.m : null)
        },
        WN = (0, XN.k)("fogChunkDistanceOverride"),
        zN = (0, XN.k)("fogBlockDistanceOverride"),
        qN = !(0, Nt.G)(WN) || !(0, Nt.G)(zN),
        AN = qN ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [Nn, nn] = (0, Pe.f)(KN),
        [en, tn] = (0, Jt.m)(KN),
        On = LN("settingsMenu:chunkLoadDistanceDeviceLimit"),
        Vn = Math.min(null !== (nN = FN("chunkHorizAddDist")) && void 0 !== nN ? nN : KN[0], en),
        [un] = (0, tN.useState)((() => Bt("chunkHorizAddDist"))),
        [Kn] = (0, tN.useState)((() => Bt("chunkVertAddDist"))),
        Hn = !qN && function(NN, nN) {
          return !0 === NN.showFog && NN.fogChunkDistance > nN
        }(BN, Vn);
      return (0, dN.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, dN.jsx)(GN.i, {
          name: LN("settingsMenu:horizontalChunkLoadDistance"),
          min: KN[0],
          max: Nn,
          selectableMax: en,
          cappedNote: On,
          cappedNoteOnPush: !0,
          formatLabel: jt(en, un, KN),
          step: 1,
          initValue: Vn,
          onChange: NN => {
            !0 === FN("showFog") && NN < FN("fogChunkDistance") && fN("fogChunkDistance", NN), fN("chunkHorizAddDist", NN, un.toSave(NN, en, KN)), nt.k.dr("updatedChunkLoadDist")
          },
          circleInfoText: LN("settingsMenu:chunkLoadDistanceInfo")
        }), (0, dN.jsx)(GN.i, {
          name: LN("settingsMenu:verticalChunkLoadDistance"),
          min: KN[1],
          max: nn,
          selectableMax: tn,
          cappedNote: On,
          cappedNoteOnPush: !0,
          formatLabel: jt(tn, Kn, KN),
          step: 1,
          initValue: Math.min(null !== (ON = FN("chunkVertAddDist")) && void 0 !== ON ? ON : KN[1], tn),
          onChange: NN => {
            fN("chunkVertAddDist", NN, Kn.toSave(NN, tn, KN)), nt.k.dr("updatedChunkLoadDist")
          },
          circleInfoText: LN("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, dN.jsx)(GN.e, {
          label: LN("settingsMenu:chunkFadeIn"),
          checked: BN.chunkFadeIn,
          onClick: NN => {
            sN.d.setClientEscMenuOptions({
              chunkFadeIn: NN
            })
          },
          circleInfoText: LN("settingsMenu:chunkFadeInInfo")
        }), cN.devTools.supports("chunkBorders") && (0, dN.jsx)(GN.e, {
          label: LN("settingsMenu:showChunkBorders"),
          checked: BN.showChunkBorders,
          onClick: NN => {
            sN.d.setClientEscMenuOptions({
              showChunkBorders: NN
            })
          },
          circleInfoText: LN("settingsMenu:showChunkBordersInfo")
        }), (0, dN.jsx)(GN.e, {
          label: LN(EN),
          checked: BN.enableLighting,
          onClick: NN => {
            sN.d.setClientEscMenuOptions({
              enableLighting: NN
            })
          },
          disabled: PN
        }), (0, dN.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, dN.jsx)(GN.e, {
            label: LN(AN),
            checked: BN.showFog,
            onClick: NN => {
              mN({
                showFog: NN
              }), sN.d.setClientEscMenuOptions({
                showFog: NN
              })
            },
            disabled: qN,
            className: uN()({
              SettingBoxWarning: Hn
            })
          }), (0, dN.jsx)(GN.i, {
            name: LN("settingsMenu:fogChunkDistance"),
            min: KN[0],
            max: Ee.d.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (VN = BN.fogChunkDistance) && void 0 !== VN ? VN : KN[0],
            onChange: NN => {
              sN.d.setClientEscMenuOptions({
                fogChunkDistance: NN
              }), nt.k.dr("fogChunkDistanceChanged", NN)
            },
            circleInfoText: LN("settingsMenu:fogChunkDistanceInfo"),
            disabled: qN || !1 === FN("showFog"),
            className: uN()({
              SettingBoxWarning: Hn
            })
          }), Hn && (0, dN.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: LN("settingsMenu:fogChunkDistanceInfo")
          })]
        }), !ut.F && (0, dN.jsx)(GN.e, {
          label: LN(xN ? "settingsMenu:disableBlockTextureAtlasUnavailableWithShaderPack" : "settingsMenu:disableBlockTextureAtlas"),
          checked: !xN && BN.disableTexAtlas,
          onClick: NN => {
            sN.d.setClientEscMenuOptions({
              disableTexAtlas: NN
            })
          },
          circleInfoText: LN("settingsMenu:disableBlockTextureAtlasInfo"),
          disabled: xN
        }), (0, dN.jsx)(Vt, {}), (0, dN.jsx)(GN.e, {
          label: LN("settingsMenu:disableViewBobbing"),
          checked: BN.disableBobbing,
          onClick: NN => {
            sN.d.setClientEscMenuOptions({
              disableBobbing: NN
            })
          },
          circleInfoText: LN("settingsMenu:disableViewBobbingInfo")
        }), ut.F && (0, dN.jsx)(GN.h, {
          label: LN("settingsMenu:hitFreeze"),
          options: [{
            value: "off",
            label: LN("general:off")
          }, {
            value: "light",
            label: LN("settingsMenu:hitFreezeLight")
          }, {
            value: "full",
            label: LN("settingsMenu:hitFreezeFull")
          }],
          value: wt(BN),
          onChange: NN => {
            sN.d.setClientEscMenuOptions({
              hitFreeze: "off" !== NN,
              hitFreezeFull: "full" === NN
            })
          },
          circleInfoText: LN("settingsMenu:hitFreezeInfo")
        }), (0, dN.jsx)(GN.e, {
          label: LN("settingsMenu:antiAliasing"),
          checked: BN.antiAliasing,
          onClick: NN => {
            mN({
              antiAliasing: NN
            }), (0, ht.j)("antiAliasing"), sN.d.setClientEscMenuOptions({
              antiAliasing: NN
            })
          },
          circleInfoText: LN("settingsMenu:antiAliasingInfo")
        }), (0, dN.jsx)(Xt, {}), (0, dN.jsx)(GN.e, {
          label: LN("settingsMenu:pixelSmoothing"),
          checked: BN.pixelSmoothing,
          onClick: NN => {
            sN.d.setClientEscMenuOptions({
              pixelSmoothing: NN
            })
          },
          circleInfoText: LN("settingsMenu:pixelSmoothingInfo")
        }), ut.F && (0, dN.jsx)(GN.e, {
          label: LN("settingsMenu:distantNametags"),
          checked: (0, gt.b)(),
          onClick: NN => {
            sN.d.set({
              showDistantNametags: NN
            })
          },
          circleInfoText: LN("settingsMenu:distantNametagsInfo")
        }), (0, dN.jsx)(GN.e, {
          label: LN(lN.translationKey),
          checked: lN.checked,
          onClick: NN => {
            mN({
              useWebGpu: NN
            }), wN ? (oN(NN), sN.d.storeWebGpuTick(NN, vN)) : sN.d.setClientEscMenuOptions({
              useWebGpu: NN
            })
          },
          circleInfoText: LN("settingsMenu:newWebGpuInfo"),
          disabled: lN.disabled
        })]
      })
    }
    var bt = eN(11685),
      Gt = eN(37347),
      st = eN(11692),
      ct = eN(11774),
      ot = eN(37350);
    const yt = {
        color: 16777215,
        name: "white"
      },
      Ct = {
        color: 0,
        name: "black"
      },
      Mt = [yt, {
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
      }, Ct],
      Dt = [Ct, yt];

    function pt(NN) {
      return `${NN} px`
    }

    function vt(NN) {
      return `${NN}%`
    }

    function It(NN) {
      let {
        settings: nN,
        onChange: eN
      } = NN;
      const {
        t: tN
      } = (0, HN.D)(), ON = (NN, tN) => {
        eN((0, ot.s)(nN, NN, tN))
      }, VN = function(NN, eN) {
        let tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pt;
        const {
          min: VN,
          max: uN,
          step: KN
        } = ot.d[NN];
        return (0, dN.jsx)(GN.i, {
          name: eN,
          min: VN,
          max: uN,
          step: KN,
          initValue: nN[NN],
          format: tN,
          onChange: nN => {
            ON(NN, nN)
          }
        }, NN)
      }, uN = (NN, eN, VN) => (0, dN.jsx)(ct.b, {
        label: NN,
        value: (0, ot.h)(nN[eN]),
        swatches: VN.map((NN => {
          let {
            color: nN,
            name: eN
          } = NN;
          return {
            colour: (0, ot.h)(nN),
            label: tN(`crosshairSettings:color_${eN}`)
          }
        })),
        customLabel: tN("crosshairSettings:customColor"),
        onChange: NN => {
          const nN = (0, ot.l)(NN);
          null !== nN && ON(eN, nN)
        }
      }), KN = ["lines", "dot", "circle"].filter((NN => nN[NN])), FN = (NN, eN, tN) => (0, dN.jsx)(GN.e, {
        label: eN,
        checked: nN[NN],
        disabled: 1 === KN.length && KN[0] === NN,
        circleInfoText: tN,
        onClick: nN => {
          ON(NN, nN)
        }
      }, NN), fN = "shapes" === nN.style;
      return (0, dN.jsxs)(dN.Fragment, {
        children: [(0, dN.jsx)(GN.h, {
          label: tN("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: tN("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: tN("crosshairSettings:styleShapes")
          }],
          value: nN.style,
          onChange: NN => {
            ON("style", NN)
          }
        }), uN(tN("crosshairSettings:color"), "color", Mt), VN("opacity", tN("crosshairSettings:opacity"), vt), !fN && VN("size", tN("crosshairSettings:size"), vt), fN && (0, dN.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [FN("lines", tN("crosshairSettings:lines")), nN.lines && VN("lineLength", tN("crosshairSettings:lineLength")), nN.lines && VN("lineThickness", tN("crosshairSettings:lineThickness")), nN.lines && VN("gap", tN("crosshairSettings:gap")), nN.lines && FN("tStyle", tN("crosshairSettings:tStyle"))]
        }), fN && (0, dN.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [FN("dot", tN("crosshairSettings:dot")), nN.dot && VN("dotSize", tN("crosshairSettings:dotSize"))]
        }), fN && (0, dN.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [FN("circle", tN("crosshairSettings:circle")), nN.circle && VN("circleRadius", tN("crosshairSettings:circleRadius")), nN.circle && VN("circleThickness", tN("crosshairSettings:circleThickness"))]
        }), (0, dN.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [VN("outline", tN("crosshairSettings:outline"), (NN => NN > 0 ? pt(NN) : tN("crosshairSettings:off"))), nN.outline > 0 && uN(tN("crosshairSettings:outlineColor"), "outlineColor", Dt)]
        }), FN("growOnClick", tN("crosshairSettings:growOnClick")), fN && FN("forGuns", tN("crosshairSettings:forGuns"), tN("crosshairSettings:forGunsInfo"))]
      })
    }
    var St = eN(1507),
      kt = eN(6801),
      Ut = eN(6914),
      Qt = eN(6952),
      lt = eN(6965);
    const xt = ["sky", "grass", "stone", "sand", "snow", "night"],
      Pt = "4rem";

    function Et(NN) {
      return {
        backgroundImage: `url(${NN})`,
        backgroundSize: `${Pt} ${Pt}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function mt(NN) {
      return {
        ...(() => {
          switch (NN) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return Et(kt);
            case "stone":
              return Et(Ut);
            case "sand":
              return Et(Qt);
            case "snow":
              return Et(lt);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function Wt(NN) {
      return Object.freeze({
        ...ot.e,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...NN
      })
    }
    const zt = [{
        id: "default",
        settings: ot.e
      }, {
        id: "cross",
        settings: Wt({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: Wt({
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
        settings: Wt({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: Wt({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: Wt({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: Wt({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: Wt({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      qt = ["growOnClick", "forGuns"];
    var At = eN(37359);

    function NO(NN) {
      let {
        label: nN,
        selected: eN,
        onClick: tN,
        className: ON,
        style: VN,
        children: KN
      } = NN;
      return (0, dN.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": eN,
        title: nN,
        "aria-label": nN,
        "data-pad-focusable": !0,
        className: uN()("CrosshairBackdropSwatch", ON, {
          Selected: eN
        }),
        style: VN,
        onClick: tN,
        children: KN
      })
    }

    function nO(NN) {
      let {
        backdrop: nN,
        onChange: eN,
        game: tN
      } = NN;
      const {
        t: ON
      } = (0, HN.D)();
      return (0, dN.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": ON("crosshairSettings:background"),
        children: [tN && (0, dN.jsx)(NO, {
          label: ON("crosshairSettings:bg_game"),
          selected: tN.selected,
          onClick: tN.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, dN.jsx)(KN.d, {
            name: "cube"
          })
        }), xt.map((NN => (0, dN.jsx)(NO, {
          label: ON(`crosshairSettings:bg_${NN}`),
          selected: !(null !== tN && void 0 !== tN && tN.selected) && NN === nN,
          style: mt(NN),
          onClick: () => {
            eN(NN)
          }
        }, NN)))]
      })
    }

    function eO(NN) {
      let {
        settings: nN,
        touch: eN,
        backdrop: tN,
        onChange: ON
      } = NN;
      const {
        t: VN
      } = (0, HN.D)(), KN = function(NN) {
        var nN;
        return null !== (nN = zt.find((nN => (0, ot.p)(nN.settings, NN, qt)))) && void 0 !== nN ? nN : null
      }(nN);
      return (0, dN.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": VN("crosshairSettings:presets"),
        children: zt.map((NN => {
          const HN = (null === KN || void 0 === KN ? void 0 : KN.id) === NN.id;
          return (0, dN.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": HN,
            "data-pad-focusable": !0,
            className: uN()("CrosshairPreset", {
              Selected: HN
            }),
            onClick: () => {
              ON(function(NN, nN) {
                return {
                  ...nN.settings,
                  growOnClick: NN.growOnClick,
                  forGuns: NN.forGuns
                }
              }(nN, NN))
            },
            children: [(0, dN.jsx)("div", {
              className: "CrosshairPresetStage",
              style: mt(tN),
              children: (0, dN.jsx)(At.e, {
                settings: NN.settings,
                touch: eN,
                inPreview: !0
              })
            }), (0, dN.jsx)("div", {
              className: "CrosshairPresetName",
              children: VN(`crosshairSettings:preset_${NN.id}`)
            })]
          }, NN.id)
        }))
      })
    }
    var tO = eN(2084);

    function OO(NN, nN) {
      const [eN, ON] = (0, tN.useState)(!1), VN = () => {
        ON(!1)
      }, [uN, KN] = (0, tN.useState)(!1), HN = (0, tN.useRef)({
        growOnClick: NN.growOnClick,
        forGuns: NN.forGuns
      });
      (0, tN.useEffect)((() => {
        const nN = HN.current;
        HN.current = {
          growOnClick: NN.growOnClick,
          forGuns: NN.forGuns
        }, (NN.growOnClick && !nN.growOnClick || NN.forGuns && !nN.forGuns) && KN(!0)
      }), [NN.growOnClick, NN.forGuns]), (0, tN.useEffect)((() => {
        if (!uN) return;
        const NN = setTimeout((() => {
          KN(!1)
        }), 600);
        return () => {
          clearTimeout(NN)
        }
      }), [uN]);
      const FN = eN || uN;
      return {
        view: {
          pressed: FN,
          spread: FN && NN.forGuns && !NN.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: NN => {
            !NN.target.closest(nN) && (0, tO.c)(NN.currentTarget, NN.pointerId) && ON(!0)
          },
          onPointerUp: VN,
          onPointerCancel: VN,
          onLostPointerCapture: VN
        }
      }
    }

    function VO(NN) {
      let {
        settings: nN,
        touch: eN,
        backdrop: tN,
        className: ON,
        children: VN,
        label: KN
      } = NN;
      const HN = OO(nN, ".CrosshairStageControls");
      return (0, dN.jsxs)("div", {
        className: uN()("CrosshairStage", ON),
        style: mt(tN),
        ...HN.handlers,
        children: [(0, dN.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": KN,
          children: (0, dN.jsx)(At.e, {
            settings: nN,
            touch: eN,
            inPreview: !0,
            ...HN.view
          })
        }), VN]
      })
    }
    const uO = "crosshairFullScreen";

    function KO(NN) {
      let {
        settings: nN,
        touch: eN,
        backdrop: VN,
        onBackdrop: FN,
        inGame: rN,
        onChange: LN,
        onClose: BN
      } = NN;
      const {
        t: jN
      } = (0, HN.D)(), TN = (0, tN.useRef)(null);
      (0, St.p)("popup", TN, BN),
      function(NN) {
        const nN = (0, tN.useRef)(NN);
        nN.current = NN, (0, tN.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [uO]: !0
          }, "");
          let NN = !1;
          const eN = () => {
            NN = !0, nN.current()
          };
          return window.addEventListener("popstate", eN), () => {
            var nN;
            window.removeEventListener("popstate", eN), !NN && null !== (nN = window.history.state) && void 0 !== nN && nN[uO] && window.history.back()
          }
        }), [])
      }(BN);
      const hN = (0, tN.useRef)(BN);
      hN.current = BN, (0, tN.useEffect)((() => {
        function NN(NN) {
          "Escape" === NN.key && (NN.stopPropagation(), hN.current())
        }
        return window.addEventListener("keydown", NN, !0), () => {
          window.removeEventListener("keydown", NN, !0)
        }
      }), []);
      const RN = OO(nN, ".CrosshairFullScreenPanel"),
        [XN, YN] = (0, tN.useState)(!0),
        gN = XN && rN;
      (0, tN.useEffect)((() => {
        if (gN) return sN.d.set({
          crosshairGameView: !0
        }), () => {
          sN.d.set({
            crosshairGameView: !1
          })
        }
      }), [gN]);
      const [JN, iN] = (0, tN.useState)(!0);
      return (0, ON.createPortal)((0, dN.jsxs)("div", {
        ref: TN,
        className: "CrosshairFullScreen",
        style: gN ? void 0 : mt(VN),
        ...RN.handlers,
        children: [(0, dN.jsx)(At.e, {
          settings: nN,
          touch: eN,
          inEditor: !0,
          ...RN.view
        }), (0, dN.jsxs)("div", {
          className: uN()("CrosshairFullScreenPanel", {
            Collapsed: !JN
          }),
          children: [(0, dN.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, dN.jsx)(nO, {
              backdrop: VN,
              onChange: NN => {
                YN(!1), FN(NN)
              },
              game: rN ? {
                selected: gN,
                onSelect: () => {
                  YN(!0)
                }
              } : void 0
            }), (0, dN.jsx)(fN.bb, {
              className: "CrosshairPanelToggle",
              ariaLabel: jN(JN ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                iN(!JN)
              },
              children: (0, dN.jsx)(KN.d, {
                name: JN ? "caret-up" : "pen"
              })
            }), (0, dN.jsx)(fN.f, {
              className: "CrosshairFullScreenDone",
              onClick: BN,
              padDefaultFocus: !0,
              children: jN("crosshairSettings:done")
            })]
          }), JN && (0, dN.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, dN.jsx)(eO, {
              settings: nN,
              touch: eN,
              backdrop: VN,
              onChange: LN
            }), (0, dN.jsx)(It, {
              settings: nN,
              onChange: LN
            })]
          })]
        })]
      }), document.body)
    }
    var HO = eN(4990),
      FO = eN(37372);

    function fO(NN) {
      let {
        settings: nN,
        onChange: eN
      } = NN;
      const {
        t: ON
      } = (0, HN.D)(), VN = (0, FO.j)(nN), [FN, rN] = (0, HO.k)(), [LN, BN] = (0, tN.useState)(!1), jN = (0, tN.useRef)(null), [TN, hN] = (0, HO.k)(), [RN, XN] = (0, tN.useState)(!1);
      return (0, dN.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, dN.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, dN.jsxs)(fN.bb, {
            className: uN()("CrosshairCopy", {
              ActiveSecondaryButton: FN
            }),
            onClick: () => {
              (0, HO.i)(VN, {
                useShareSheet: !1,
                onOutcome: NN => {
                  BN("failed" === NN), "copied" === NN && rN()
                }
              })
            },
            children: [(0, dN.jsx)(KN.d, {
              name: FN ? "check" : "copy"
            }), " ", ON(FN ? "general:copied" : "crosshairSettings:copy")]
          }), (0, dN.jsx)(ZN.d, {
            className: "CrosshairPaste",
            domRef: jN,
            ariaLabel: ON("crosshairSettings:paste"),
            placeholderText: ON("crosshairSettings:paste"),
            onValueChange: NN => {
              const nN = (0, FO.f)(NN);
              XN(!nN && NN.trim().length >= FO.d), nN && (eN(nN), jN.current.value = "", hN())
            }
          })]
        }), LN && (0, dN.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: VN,
          "aria-label": ON("crosshairSettings:copy"),
          onFocus: NN => {
            NN.currentTarget.select()
          }
        }), (0, dN.jsxs)("div", {
          "aria-live": "polite",
          children: [RN && (0, dN.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: ON("crosshairSettings:pasteInvalid")
          }), TN && !RN && (0, dN.jsx)("div", {
            className: "CrosshairShareNote",
            children: ON("crosshairSettings:applied")
          })]
        })]
      })
    }
    var rO = eN(37375);
    let dO = "sky";

    function LO(NN) {
      let {
        showing: nN
      } = NN;
      const {
        t: eN
      } = (0, HN.D)(), {
        isTouchScreen: ON,
        gameState: VN,
        clientEscMenuOptions: uN
      } = (0, sN.s)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), FN = (0, rO.l)(), [rN, LN] = (0, tN.useState)(dO), BN = NN => {
        dO = NN, LN(NN)
      }, [jN, TN] = (0, tN.useState)(!1);
      return (0, tN.useEffect)((() => {
        nN || TN(!1)
      }), [nN]), (0, dN.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, dN.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, dN.jsx)(VO, {
            className: "CrosshairPreviewStage",
            settings: FN,
            touch: ON,
            backdrop: rN,
            label: eN("crosshairSettings:preview"),
            children: (0, dN.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, dN.jsx)(nO, {
                backdrop: rN,
                onChange: BN
              }), (0, dN.jsxs)(fN.bb, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  TN(!0)
                },
                children: [(0, dN.jsx)(KN.d, {
                  name: "expand"
                }), " ", eN("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, dN.jsx)("div", {
          className: "SettingBox",
          children: (0, dN.jsx)(eO, {
            settings: FN,
            touch: ON,
            backdrop: rN,
            onChange: rO.h
          })
        }), (0, dN.jsx)(fO, {
          settings: FN,
          onChange: rO.h
        }), ON && (0, dN.jsx)(st.b, {
          note: (0, Gt.i)(ON, uN.touchActionButtons) ? eN("crosshairSettings:touchNote") : void 0
        }), (0, dN.jsx)(It, {
          settings: FN,
          onChange: rO.h
        }), jN && (0, dN.jsx)(KO, {
          settings: FN,
          touch: ON,
          backdrop: rN,
          onBackdrop: BN,
          inGame: "inGame" === VN,
          onChange: rO.h,
          onClose: () => {
            TN(!1)
          }
        })]
      })
    }
    var BO = eN(11689),
      jO = eN(1740),
      TO = eN(7415),
      hO = eN(37384),
      RO = eN(6131),
      XO = eN(2392),
      YO = eN(37391),
      gO = eN(11812),
      JO = eN(1186);
    const iO = (0, tN.memo)((function() {
      const {
        clientEscMenuOptions: NN
      } = (0, sN.s)(["clientEscMenuOptions"]), {
        recording: nN,
        clipping: eN,
        hasClipBuffer: ON
      } = (0, Xe.k)("replayRecorder"), VN = (0, Xe.g)("connectedGame", (NN => NN.replay)), KN = (0, RO.k)(), HN = !1 === (0, XN.k)("canRecordReplays"), FN = !(0, YO.h)();
      (0, tN.useEffect)((() => {
        JN.gameBridge.send("setRecorderPrefs", {
          clipping: NN.enableClipping,
          clipSeconds: NN.clipDurationSeconds
        })
      }), [NN.enableClipping, NN.clipDurationSeconds]);
      const rN = KN || VN,
        LN = !rN && !HN && !FN,
        BN = nN || LN,
        jN = LN,
        TN = jN && eN && !nN;

      function hN() {
        BN && JN.gameBridge.send("toggleRecording", null)
      }
      return (0, dN.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, dN.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dN.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: nN ? (0, dN.jsxs)(dN.Fragment, {
              children: [(0, dN.jsxs)(fN.T, {
                className: "ReplayViewerCategoryButton",
                onClick: hN,
                disabled: !BN,
                children: [(0, dN.jsx)("span", {
                  children: "Stop Recording"
                }), (0, dN.jsx)(XO.b, {
                  noaAction: "recordGame"
                })]
              }), (0, dN.jsx)(hO.e, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, dN.jsxs)(fN.f, {
              className: "ReplayViewerCategoryButton",
              onClick: hN,
              disabled: !BN,
              children: [(0, dN.jsx)("span", {
                children: "Start Recording"
              }), (0, dN.jsx)(XO.b, {
                noaAction: "recordGame"
              })]
            })
          }), FN && (0, dN.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: gO.e.appCantSave.text
          }), HN && !FN && (0, dN.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), rN && !nN && !FN && (0, dN.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, dN.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, dN.jsx)(GN.e, {
            label: "Enable clipping",
            checked: NN.enableClipping,
            disabled: !jN,
            onClick: function(NN) {
              jN && sN.d.setClientEscMenuOptions({
                enableClipping: NN
              })
            },
            className: uN()({
              SettingBoxDisabled: !jN
            })
          }), (0, dN.jsx)(GN.i, {
            name: "Clip duration (seconds)",
            min: JO.i,
            max: JO.e,
            step: JO.c,
            initValue: NN.clipDurationSeconds,
            onChange: function(NN) {
              sN.d.setClientEscMenuOptions({
                clipDurationSeconds: NN
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !jN || !NN.enableClipping
          })]
        }), (0, dN.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dN.jsxs)(fN.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              TN && JN.gameBridge.send("saveClip", null)
            },
            disabled: !TN,
            children: [(0, dN.jsx)("span", {
              children: "Record clip"
            }), (0, dN.jsx)(XO.b, {
              noaAction: "recordClip"
            })]
          }), NN.enableClipping && !ON && jN && !nN && (0, dN.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), nN && (0, dN.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, dN.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dN.jsxs)(fN.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, RO.g)(!0), sN.d.set({
                openEverythingMenuName: null
              })
            },
            disabled: KN,
            children: [(0, dN.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, dN.jsx)(XO.b, {
              noaAction: "replayViewerOpen"
            })]
          }), KN && (0, dN.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, dN.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dN.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, dN.jsx)("iframe", {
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
    var wO = eN(4736);

    function ZO() {
      return Promise.all([eN.e(101), eN.e(163), eN.e(161), eN.e(158)]).then((() => eN(45788))).then((NN => ({
        default: NN.ShaderPackCategory
      })), (NN => (console.error("Failed to load the shader pack settings", NN), {
        default: bO
      })))
    }

    function bO() {
      const {
        t: NN
      } = (0, HN.D)();
      return (0, dN.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: NN("shaderPack:tabLoadFailed")
      })
    }
    var GO = eN(1729),
      sO = eN(880);
    const cO = /party\s*voice/i;
    let oO = !1;

    function yO(NN) {
      return Object.keys(NN).some((NN => NN.startsWith("__reactFiber$")))
    }
    const CO = ".MenuSideBarBody, .MenuSideBarSection";

    function MO(NN) {
      var nN;
      return (null !== (nN = NN.textContent) && void 0 !== nN ? nN : "").replace(/\s+/g, " ").trim()
    }

    function DO(NN) {
      for (const nN of function(NN) {
          const nN = new Set;
          for (const eN of NN.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) nN.add(eN);
          for (const eN of [NN, ...NN.querySelectorAll(CO)])
            for (const NN of eN.children) nN.add(NN);
          return [...nN]
        }(NN))
        if (!yO(nN) || !nN.matches(CO) && cO.test(MO(nN))) return nN;
      return null
    }

    function pO(NN) {
      return NN.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const vO = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function IO(NN) {
      const nN = document.createTreeWalker(NN, NodeFilter.SHOW_TEXT, {
        acceptNode: NN => {
          var nN, eN;
          return vO.has(null !== (nN = null === (eN = NN.parentElement) || void 0 === eN ? void 0 : eN.tagName.toUpperCase()) && void 0 !== nN ? nN : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let VN = nN.nextNode(); null !== VN; VN = nN.nextNode()) {
        var eN;
        const NN = (null !== (eN = VN.textContent) && void 0 !== eN ? eN : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== NN) {
          var tN, ON;
          return (null !== (tN = null === (ON = NN.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === ON ? void 0 : ON[0]) && void 0 !== tN ? tN : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function SO(NN, nN) {
      const eN = pO(nN).slice(0, 40) || "blank";
      return `${(pO(NN.toLowerCase())||"none").slice(0,Math.max(23,sO.Y-1-eN.length))}:${eN}`.slice(0, sO.Y)
    }

    function kO(NN, nN) {
      const eN = 10 ** nN;
      return Math.round(NN * eN) / eN
    }

    function UO(NN, nN) {
      return `${kO(NN,1)}x${kO(nN,1)}`
    }

    function QO(NN, nN, eN, tN) {
      return `${UO(NN,nN)}+${kO(eN,1)}+${kO(tN,1)}`
    }

    function lO() {
      var NN, nN;
      const eN = [`inner ${UO(window.innerWidth,window.innerHeight)}`, `screen ${UO(window.screen.width,window.screen.height)}`],
        tN = window.visualViewport;
      tN && eN.push(`visual ${QO(tN.width,tN.height,tN.offsetLeft,tN.offsetTop)}@${kO(tN.scale,2)}`), eN.push(`dpr ${kO(window.devicePixelRatio,2)}`, "fullscreen " + ((0, Re.k)() ? "yes" : "no"));
      const ON = null === (NN = window.screen.orientation) || void 0 === NN ? void 0 : NN.type;
      ON && eN.push(`orientation ${ON}`);
      const VN = null !== (nN = document.getElementById("wasm-game-canvas")) && void 0 !== nN ? nN : document.getElementById("noa-canvas");
      if (VN) {
        const NN = VN.getBoundingClientRect(),
          nN = "hidden" === getComputedStyle(VN).visibility ? " hidden" : "";
        eN.push(`canvas ${QO(NN.width,NN.height,NN.left,NN.top)}${nN}`)
      } else eN.push("canvas none");
      return eN.join(" ")
    }
    let xO = null;
    const aO = ["bug", "feedback"],
      PO = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      EO = ["idea", "balance", "like", "dislike", "other"],
      mO = {
        bug: PO,
        feedback: EO
      },
      WO = ["minor", "moderate", "urgent"];
    const zO = ["image/png", "image/jpeg", "image/webp"],
      qO = [...zO, "video/mp4", "video/webm"];
    const AO = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      NV = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var nV = eN(37396),
      eV = eN(1459);
    const tV = 1024 * Number.parseInt("32KB", 10),
      OV = ["recentErrors", "deviceLines"];

    function VV(NN) {
      var nN;
      return (new TextEncoder).encode(null !== (nN = JSON.stringify(NN)) && void 0 !== nN ? nN : "").length
    }

    function uV(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var NN, nN;
          const eN = null !== (NN = null === (nN = MN.userContextManager.peekCurrentUserContext()) || void 0 === nN ? void 0 : nN.getMetricsCookies()) && void 0 !== NN ? NN : null;
          return tV - (null === eN ? 4096 : VV(eN) + 512)
        }(),
        eN = NN;
      for (const tN of OV) {
        if (VV(eN) <= nN) break;
        const NN = {
          ...eN.context
        };
        delete NN[tN], eN = {
          ...eN,
          context: NN
        }
      }
      return eN
    }
    var KV = eN(748),
      HV = eN(423),
      FV = eN(1845),
      fV = eN(2103),
      rV = eN(5531),
      dV = eN(1650),
      LV = eN(1087);
    async function BV(NN, nN) {
      let eN;
      const tN = new Promise((NN => {
        eN = setTimeout((() => {
          NN(!1)
        }), nN)
      }));
      try {
        return await Promise.race([NN.then((() => !0)), tN])
      } finally {
        clearTimeout(eN)
      }
    }
    var jV = eN(1079),
      TV = eN(1655),
      hV = eN(2228);
    async function RV(NN) {
      const nN = AO,
        tN = (0, LV.f)(),
        ON = {
          build: "" === tN ? String(KV.b) : `${KV.b}+${tN}`,
          client: ut.q.client,
          site: CN.siteUsed,
          userAgent: navigator.userAgent.slice(0, nN.userAgentLength),
          language: Jn.f.get().getCurrentLanguageCode()
        },
        VN = (0, jV.peekVisitSessionId)();
      null !== VN && (ON.visitSessionId = VN);
      const uN = (0, FV.d)().route.slice(0, nN.routeLength);
      "" !== uN && (ON.route = uN), ON.viewport = function() {
        var NN;
        return null !== (NN = xO) && void 0 !== NN ? NN : lO()
      }().slice(0, nN.stringLength);
      const KN = (0, rV.i)();
      null !== KN && (ON.replayRecordingId = KN);
      const HN = fV.appBridge.appHello;
      if (HN) {
        ON.app = {
          platform: HN.platform
        };
        const NN = [HN.appVersion, "" === HN.build ? "" : `(${HN.build})`].filter(Boolean).join(" ");
        "" !== NN && (ON.app.version = NN.slice(0, nN.stringLength))
      }
      const FN = (0, TV.i)();
      null !== FN.renderBackend && (ON.renderBackend = FN.renderBackend.slice(0, nN.stringLength));
      const fN = (0, dV.b)();
      if (null !== fN.gameNameWithVariation) {
        ON.game = fN.gameNameWithVariation, null !== fN.lobbyName && (ON.lobby = (0, HV.E)(fN.lobbyName) ? String(fN.lobbyName) : "private");
        const NN = function(NN) {
          if (null !== NN) try {
            return new URL(NN).host || void 0
          } catch {
            return
          }
        }(fN.websocketUrl);
        void 0 !== NN && (ON.serverId = NN.slice(0, nN.stringLength)), null !== FN.fps && (ON.fps = Math.round(10 * FN.fps) / 10), null !== FN.pingMs && (ON.pingMs = Math.round(FN.pingMs))
      } else void 0 !== NN && "" !== NN && (ON.game = NN.slice(0, nN.stringLength));
      const rN = function() {
        const NN = AO.recentErrorFieldLength;
        return (0, hV.n)().slice(-AO.recentErrors).map((nN => {
          let {
            atMs: eN,
            kind: tN,
            code: ON,
            message: VN,
            fingerprint: uN
          } = nN;
          const KN = {
            atMs: Math.round(eN),
            kind: tN.slice(0, NN),
            code: ON.slice(0, NN),
            message: VN
          };
          return null !== uN && (KN.fingerprint = uN), KN
        }))
      }();
      rN.length > 0 && (ON.recentErrors = rN);
      const dN = await async function() {
        let NN;
        return await BV((async () => {
          const nN = await eN.e(38).then((() => eN(37156)));
          await BV(nN.clientHintsRead, 300), NN = nN.debugDeviceLines().slice(0, AO.deviceLines).map((NN => NN.slice(0, AO.deviceLineLength)))
        })().catch((NN => {
          console.warn("The player report's device lines didn't load", NN)
        })), 1500), NN
      }();
      return void 0 !== dN && (ON.deviceLines = dN), ON
    }
    var XV = eN(980),
      YV = eN(1596);
    let gV = null,
      JV = !1,
      iV = null,
      wV = 0;
    const ZV = new Set;

    function bV() {
      return !0 === gV && !JV
    }

    function GV() {
      for (const nN of [...ZV]) try {
        nN()
      } catch (NN) {
        console.warn("A player report listener threw", NN)
      }
    }

    function sV() {
      return null !== iV || null !== gV || performance.now() < wV || (iV = (0, YV.i)(XV.B).catch((NN => (console.warn("The player reports flag couldn't be read", NN), null))).then((NN => {
        if (iV = null, null === NN) return void(wV = performance.now() + 6e4);
        const nN = bV();
        gV = NN, bV() !== nN && GV()
      }))), bV()
    }

    function cV(NN) {
      const {
        maxAttachments: nN,
        contentTypes: eN
      } = function(NN) {
        return NN ? {
          maxAttachments: 2,
          contentTypes: zO
        } : {
          maxAttachments: 5,
          contentTypes: qO
        }
      }(NN);
      return {
        maxFiles: nN,
        contentTypes: eN,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function oV() {
      return cV(function() {
        var NN;
        const nN = null === (NN = MN.userContextManager.peekCurrentUserContext()) || void 0 === NN ? void 0 : NN.signedInAccountId();
        return void 0 === nN || null === nN
      }())
    }

    function yV(NN, nN) {
      let {
        kind: eN,
        category: tN,
        severity: ON,
        text: VN,
        files: uN
      } = NN;
      if (!(eN in mO)) return "invalid";
      if (!mO[eN].includes(tN)) return "badCategory";
      if (! function(NN, nN) {
          return void 0 === nN || null === nN ? "bug" !== NN : WO.includes(nN)
        }(eN, ON)) return "badSeverity";
      if (VN.length < nN.minTextLength) return "textTooShort";
      if (VN.length > nN.maxTextLength) return "textTooLong";
      if (uN.length > nN.maxFiles) return "tooManyAttachments";
      for (const KN of uN) {
        if (!nN.contentTypes.includes(KN.type)) return "attachmentTypeNotAllowed";
        if (KN.size < 1) return "invalid";
        if (KN.size > nN.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function CV(NN, nN) {
      const eN = new Set,
        tN = new Set;
      return await Promise.all(NN.map((async NN => {
        const ON = nN[NN.index];
        void 0 === ON || tN.has(NN.index) || (tN.add(NN.index), await async function(NN, nN) {
          try {
            const eN = await fetch(NN.uploadUrl, {
                method: "PUT",
                headers: NN.headers,
                body: nN,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, eV.x)(nV.t + (0, nV.v)(nN.size))
              }),
              tN = eN.ok || 412 === eN.status;
            return tN || console.warn(`A player report attachment's upload was answered ${eN.status}`), tN
          } catch (eN) {
            return console.warn("A player report attachment didn't upload", eN instanceof Error ? eN.name : ""), !1
          }
        }(NN, ON) && eN.add(NN.index))
      }))), nN.flatMap(((NN, nN) => eN.has(nN) ? [] : [nN]))
    }

    function MV(NN) {
      if (!(NN instanceof AN.e)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === NN.httpCode) {
        const nN = NN.responseBody,
          eN = function(NN) {
            return "string" === typeof NN && NV.includes(NN)
          }(null === nN || void 0 === nN ? void 0 : nN.reason) ? nN.reason : "invalid";
        return "disabled" === eN ? (function() {
          const NN = bV();
          JV = !0, NN && GV()
        }(), {
          ok: !1,
          reason: eN
        }) : "rateLimited" === eN ? {
          ok: !1,
          reason: eN
        } : {
          ok: !1,
          reason: "refused",
          refusal: eN
        }
      }
      return 429 === NN.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === NN.httpCode || 400 === NN.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function DV(NN) {
      return (0, MN.postJsonWithMetricsCookiesAndJsonResponse)(`${An.clientSideServerUrls.indexUrl}/index/player-report/submit`, NN, {
        retries: 0
      })
    }
    async function pV(NN) {
      try {
        if (!1 === gV || JV) return {
          ok: !1,
          reason: "disabled"
        };
        const eN = {
            ...NN,
            text: NN.text.trim(),
            files: [...NN.files]
          },
          tN = yV(eN, oV());
        if (null !== tN) return {
          ok: !1,
          reason: "refused",
          refusal: tN
        };
        const ON = eN.files.map((NN => ({
            contentType: NN.type,
            byteLength: NN.size
          }))),
          VN = await RV(eN.game).catch((NN => (console.warn("A player report's context couldn't be read", NN), {}))),
          uN = {
            kind: eN.kind,
            category: eN.category,
            text: eN.text,
            attachments: ON,
            context: VN
          };
        let KN;
        void 0 !== eN.severity && (uN.severity = eN.severity);
        try {
          KN = await async function(NN) {
            const nN = uV(NN);
            try {
              return await DV(nN)
            } catch (eN) {
              const tN = uV(NN, 0);
              if (!(eN instanceof AN.e) || 413 !== eN.httpCode || JSON.stringify(tN) === JSON.stringify(nN)) throw eN;
              return await DV(tN)
            }
          }(uN)
        } catch (nN) {
          return MV(nN)
        }
        const HN = !0 === KN.attachmentsRefused,
          FN = HN ? [] : await CV(Array.isArray(KN.uploads) ? KN.uploads : [], eN.files);
        return {
          ok: !0,
          reportId: String(KN.reportId),
          attachmentsFailed: FN.length,
          attachmentsRefused: HN
        }
      } catch (eN) {
        return console.warn("A player report couldn't be sent", eN instanceof Error ? eN.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var vV = eN(4695);
    const IV = {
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
    let SV = IV,
      kV = null,
      UV = 0;

    function QV() {
      var NN;
      const nN = MN.userContextManager.peekCurrentUserContextOwner();
      return null === nN ? null : null !== (NN = nN.signedInAccountId()) && void 0 !== NN ? NN : "guest"
    }

    function lV(NN, nN) {
      return NN.kind === nN.kind && NN.categories.bug === nN.categories.bug && NN.categories.feedback === nN.categories.feedback && NN.severities.bug === nN.severities.bug && NN.severities.feedback === nN.severities.feedback && NN.text === nN.text && NN.game === nN.game
    }

    function xV() {
      const NN = QV();
      return null !== NN && null !== kV && NN !== kV && PV(), {
        opened: SV,
        owner: null !== NN && void 0 !== NN ? NN : kV,
        confirmedSends: UV
      }
    }

    function aV(NN, nN) {
      SV = function(NN) {
        let {
          categories: nN,
          text: eN,
          game: tN
        } = NN;
        return null === nN.bug && null === nN.feedback && "" === eN && "" === tN
      }(NN) ? IV : NN, kV = null !== nN && void 0 !== nN ? nN : QV()
    }

    function PV() {
      SV = IV, kV = null
    }
    const EV = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      mV = {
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
      WV = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      zV = {
        minor: "feedback:severityMinor",
        moderate: "feedback:severityModerate",
        urgent: "feedback:severityUrgent"
      },
      qV = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      AV = 1048576;

    function Nu(NN) {
      return NN.contentTypes.some((NN => NN.startsWith("video/")))
    }

    function nu(NN) {
      return {
        min: String(NN.minTextLength),
        max: String(NN.maxFiles),
        size: String(Math.floor(NN.maxFileBytes / AV))
      }
    }
    const eu = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function tu(NN, nN) {
      return "attachmentTypeNotAllowed" !== NN || Nu(nN) ? eu[NN] : "feedback:fileTypeImages"
    }
    var Ou = eN(5587);
    const Vu = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function uu(NN) {
      var nN;
      const eN = null === (nN = /\.([a-z0-9]+)$/i.exec(NN.name)) || void 0 === nN ? void 0 : nN[1].toLowerCase(),
        tN = "" === NN.type && void 0 !== eN ? Vu[eN] : void 0;
      return void 0 === tN ? NN : new File([NN], NN.name, {
        type: tN,
        lastModified: NN.lastModified
      })
    }

    function Ku(NN, nN) {
      return NN.contentTypes.some((NN => NN === nN))
    }

    function Hu(NN) {
      let {
        files: nN,
        onChange: eN,
        limits: ON,
        disabled: VN
      } = NN;
      const {
        t: uN
      } = (0, HN.D)(), FN = (0, tN.useRef)(null), [rN, LN] = (0, tN.useState)(null), BN = nu(ON);
      return (0, dN.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, dN.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, dN.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [Nu(ON) && uN("feedback:attachHintClips", BN), !Nu(ON) && uN("feedback:attachHintImages", BN)]
          }), (0, dN.jsx)("input", {
            ref: FN,
            type: "file",
            accept: ON.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: NN => {
              var tN;
              const VN = Array.from(null !== (tN = NN.target.files) && void 0 !== tN ? tN : []);
              NN.target.value = "";
              const uN = function(NN, nN, eN) {
                const tN = [...NN];
                let ON = null;
                for (const VN of nN.map(uu)) {
                  let NN = null;
                  Ku(eN, VN.type) ? 0 === VN.size ? NN = "invalid" : VN.size > eN.maxFileBytes ? NN = "attachmentTooLarge" : tN.length >= eN.maxFiles && (NN = "tooManyAttachments") : NN = "attachmentTypeNotAllowed", null === NN ? tN.push(VN) : ON ??= NN
                }
                return {
                  files: tN,
                  refusal: ON
                }
              }(nN, VN, ON);
              LN(uN.refusal), eN(uN.files)
            }
          }), (0, dN.jsx)(fN.f, {
            className: "PlayerFeedbackAttachButton",
            disabled: VN || nN.length >= ON.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, Ou.h)(FN.current)
            },
            children: uN("feedback:attach")
          })]
        }), nN.length > 0 && (0, dN.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: nN.map(((NN, tN) => {
            return (0, dN.jsxs)("li", {
              className: "PlayerFeedbackFile",
              children: [(0, dN.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: NN.name
              }), (0, dN.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (ON = NN.size, ON >= AV ? `${(ON/AV).toFixed(1)} MB` : `${Math.max(1,Math.round(ON/1024))} KB`)
              }), (0, dN.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": uN("feedback:removeFile", {
                  name: NN.name
                }),
                onClick: () => {
                  LN(null), eN(nN.filter(((NN, nN) => nN !== tN)))
                },
                children: (0, dN.jsx)(KN.d, {
                  name: "xmark"
                })
              })]
            }, `${tN}:${NN.name}`);
            var ON
          }))
        }), null !== rN && (0, dN.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: uN(tu(rN, ON), BN)
        })]
      })
    }

    function Fu(NN, nN) {
      return NN.attachmentsRefused && nN > 0 ? "feedback:sentWithoutAttachments" : NN.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : "feedback:sent"
    }

    function fu(NN) {
      let {
        shown: nN,
        onSent: eN
      } = NN;
      const {
        t: ON
      } = (0, HN.D)(), {
        gameState: VN
      } = (0, sN.s)(["gameState"]), uN = oV(), [KN] = (0, tN.useState)(xV), {
        opened: FN
      } = KN, [rN, LN] = (0, tN.useState)(FN.kind), [BN, jN] = (0, tN.useState)(FN.categories), [TN, hN] = (0, tN.useState)(FN.severities), [RN, XN] = (0, tN.useState)(FN.text), [YN, JN] = (0, tN.useState)(FN.game), [iN, wN] = (0, tN.useState)([]), [bN, GN] = (0, tN.useState)(!1), [cN, oN] = (0, tN.useState)(null), [yN, CN] = (0, tN.useState)(0), MN = (0, tN.useRef)(!0), DN = (0, tN.useRef)(nN);
      DN.current = nN;
      const pN = (0, tN.useRef)(!1),
        vN = (0, tN.useRef)(FN);
      vN.current = {
        kind: rN,
        categories: BN,
        severities: TN,
        text: RN,
        game: YN
      }, (0, tN.useEffect)((() => () => {
        MN.current = !1, pN.current || function(NN, nN) {
          nN.confirmedSends !== UV && lV(NN, nN.opened) || aV(NN, nN.owner)
        }(vN.current, KN)
      }), [KN]);
      const IN = "bug" === rN,
        SN = BN[rN],
        kN = TN[rN],
        UN = RN.trim(),
        QN = UN.length >= uN.minTextLength,
        lN = null !== SN && QN && !bN,
        xN = "inGame" !== VN,
        aN = !(0, gN.isMobileApp)(),
        PN = nu(uN),
        EN = async () => {
          if (null === SN || !lN) return;
          GN(!0), oN(null);
          const NN = YN.trim(),
            nN = {
              kind: rN,
              category: SN,
              ...null === kN ? {} : {
                severity: kN
              },
              text: UN,
              files: iN,
              ...xN && "" !== NN ? {
                game: NN
              } : {}
            },
            tN = vN.current;
          let ON;
          pN.current = !0, aV(tN, KN.owner);
          try {
            ON = await pV(nN)
          } catch (HN) {
            console.warn("The feedback form's report threw", HN), ON = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === ON.ok) return UV++, lV(SV, tN) && PV(), pe.i.showMessage({
            translationKey: Fu(ON, iN.length)
          }), void eN();
          if (!MN.current || !DN.current) {
            const NN = "disabled" === ON.reason ? "feedback:disabled" : function(NN) {
              const nN = QV();
              return lV(SV, NN) && (null === nN || null === kV || nN === kV)
            }(tN) ? "feedback:failedKept" : "feedback:failed";
            pe.i.showMessage({
              translationKey: NN
            })
          }
          if (!MN.current) return;
          const VN = function(NN, nN) {
            switch (NN.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return tu(NN.refusal, nN);
              default:
                return "feedback:failed"
            }
          }(ON, uN);
          pN.current = !1, GN(!1), oN(VN)
        }, mN = IN ? PO.map((NN => ({
          value: NN,
          label: ON(mV[NN])
        }))) : EO.map((NN => ({
          value: NN,
          label: ON(WV[NN])
        })));
      return (0, dN.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, dN.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: bN,
          children: (0, dN.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, dN.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, dN.jsx)(vV.b, {
                className: "PlayerFeedbackKind",
                ariaLabel: ON("feedback:title"),
                options: aO.map((NN => ({
                  value: NN,
                  label: ON(EV[NN])
                }))),
                value: rN,
                onChange: LN
              })
            }), (0, dN.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, dN.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: ON("feedback:type")
              }), (0, dN.jsx)(he.c, {
                options: mN,
                value: null !== SN && void 0 !== SN ? SN : "",
                placeholder: ON("feedback:chooseType"),
                disabled: bN,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: NN => {
                  if (IN && "social" === NN.value) return CN(yN + 1), void
                  function(NN) {
                    "inGame" === NN ? (sN.d.set({
                      openEverythingMenuName: ne.o.LOBBY_LEADERBOARD
                    }), pe.i.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : gN.featureFlags.useSocialFeatures ? (sN.d.set({
                      openEverythingMenuName: ne.o.SOCIAL
                    }), pe.i.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : pe.i.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(VN);
                  jN(IN ? {
                    ...BN,
                    bug: NN.value
                  } : {
                    ...BN,
                    feedback: NN.value
                  })
                }
              }, `${rN}-${yN}`)]
            }), (0, dN.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, dN.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: ON("feedback:howBad")
              }), (0, dN.jsx)(vV.b, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: ON("feedback:howBad"),
                options: WO.map((NN => ({
                  value: NN,
                  label: ON(zV[NN])
                }))),
                value: kN,
                onChange: NN => {
                  hN({
                    ...TN,
                    [rN]: NN
                  })
                }
              })]
            }), xN && (0, dN.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, dN.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: ON("general:game")
              }), (0, dN.jsx)(ZN.d, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: FN.game,
                placeholderText: ON("feedback:gamePlaceholder"),
                ariaLabel: ON("feedback:gamePlaceholder"),
                onValueChange: JN
              })]
            }), (0, dN.jsx)(ZN.d, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: uN.maxTextLength,
              defaultValue: FN.text,
              placeholderText: ON(qV[rN]),
              ariaLabel: ON(qV[rN]),
              onValueChange: XN
            }), (0, dN.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, dN.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!QN && ON("feedback:tooShort", PN), QN && null === SN && ON("feedback:chooseTypeToSend")]
              }), (0, dN.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${RN.length} / ${uN.maxTextLength}`
              })]
            }), aN && (0, dN.jsx)(Hu, {
              files: iN,
              onChange: wN,
              limits: uN,
              disabled: bN
            }), IN && (0, dN.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: ON("feedback:playerReportNote")
            })]
          })
        }), null !== cN && (0, dN.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: ON(cN, PN)
        }), (0, dN.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, dN.jsx)(fN.f, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              EN()
            },
            disabled: !lN,
            loading: bN,
            children: ON("feedback:send")
          })
        })]
      })
    }

    function ru(NN) {
      let {
        showing: nN
      } = NN;
      const [eN, ON] = (0, tN.useState)(0);
      return (0, tN.useEffect)((() => {
        nN && function() {
          try {
            xO = lO()
          } catch (NN) {
            xO = null, console.warn("The player report's viewport wasn't read", NN)
          }
        }()
      }), [nN]), (0, dN.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, dN.jsx)(fu, {
          shown: nN,
          onSent: () => {
            ON((NN => NN + 1))
          }
        }, eN)
      })
    }

    function du() {
      const [NN, nN] = (0, tN.useState)(sV);
      return (0, tN.useEffect)((() => {
        const NN = () => {
          nN(sV())
        };
        return NN(), eN = NN, ZV.add(eN), () => {
          ZV.delete(eN)
        };
        var eN
      }), []), NN
    }
    const Lu = (0, tN.lazy)((() => eN.e(352).then((() => eN(45763))).then((NN => ({
        default: NN.BloxdInformation
      }))))),
      Bu = (0, tN.lazy)(ZO);

    function ju(NN) {
      return NN ? "general" : "account"
    }
    const Tu = new Map,
      hu = (0, tN.memo)((function(NN) {
        let {
          show: nN,
          setBeforeResumeCallback: eN
        } = NN;
        (0, YN.b)();
        const {
          gameState: ON,
          openSettingsCategory: VN
        } = (0, sN.s)(["gameState", "openSettingsCategory"]), {
          userContext: uN
        } = (0, RN.b)(), {
          t: FN
        } = (0, HN.D)(), rN = (0, hN.c)(), LN = du(), BN = (0, XN.k)("minChunkAddDist"), jN = "inGame" === ON, [ZN, bN] = (0, tN.useState)(ju(jN)), [GN, cN] = (0, tN.useState)(null), [yN, MN] = (0, tN.useState)([]), DN = (0, tN.useRef)(function() {
          const NN = new Date,
            nN = 6 * (NN.getMonth() + NN.getDate()) % ne.x.length;
          return [...ne.x, ...ne.x].slice(nN, nN + 6)
        }()), pN = (0, tN.useRef)(null), vN = (0, tN.useRef)(null), IN = (0, Ge.f)(jO.k, (0, jO.e)()), SN = Object.keys(wO.b).filter((NN => {
          switch (NN) {
            case "replayViewer":
              return jN;
            case "developerTools":
              return uN.playerHasRank("developer") || !1;
            case "texturePack":
              return gN.featureFlags.settings.canChangeTexturePack;
            case "cB":
              return gN.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return gN.featureFlags.useSocialFeatures || null !== uN.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== CN.siteUsed;
            case "controller":
              return gN.featureFlags.useControllerSupport && (IN || "controller" === ZN);
            case "feedback":
              return LN;
            default:
              return !0
          }
        }));
        (0, Ge.e)("toggleFullCoordinateOverlay", (() => {
          const NN = dt("showCoordinates") && dt("showChunkCoordinates") && dt("showFPS");
          Tt("showCoordinates", !NN), Tt("showChunkCoordinates", !NN), Tt("showFPS", !NN), rN()
        })), (0, Ge.e)("updatedChunkLoadDist", (() => {
          rN()
        })), (0, tN.useEffect)((() => {
          if (cN(null), null === sN.d.get("openSettingsCategory")) {
            const NN = (0, GO.g)() ? Tu.get(jN) : void 0;
            bN(NN && SN.includes(NN) ? NN : ju(jN))
          }
        }), [nN]), (0, tN.useEffect)((() => {
          if (nN && vN.current) return function(NN) {
            if (oO) return () => {};
            let nN = null,
              eN = null;
            const tN = () => {
                var NN;
                null !== eN && (clearTimeout(eN), eN = null), null === (NN = nN) || void 0 === NN || NN.disconnect(), nN = null
              },
              ON = () => {
                const nN = DO(NN);
                null !== nN && (oO = !0, tN(), (0, Pn.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: SO(window.location.hostname, IO(nN))
                }))
              };
            return eN = setTimeout((() => {
              eN = null, ON(), oO || (nN = new MutationObserver(ON), nN.observe(NN, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), tN
          }(vN.current)
        }), [nN]), (0, tN.useEffect)((() => {
          null !== VN && (bN(VN), Tu.set(jN, VN), sN.d.set({
            openSettingsCategory: null
          }))
        }), [VN, jN]), (0, tN.useLayoutEffect)((() => {
          pN.current && (pN.current.scrollTop = 0)
        }), [ZN, nN]), (0, tN.useEffect)((() => {
          "updateLog" === ZN && (0, wN.c)().then(MN)
        }), [ZN]), (0, tN.useEffect)((() => {
          if ((0, Nt.G)(BN)) return;
          const [NN, nN] = (0, Ht.e)(), [eN, tN] = (0, Pe.f)(BN), ON = (0, Kt.g)(BN[0], NN, eN), VN = (0, Kt.g)(BN[1], nN, tN);
          JN.gameBridge.send("setChunkAddDistance", {
            horizontal: ON,
            vertical: VN
          })
        }), [BN]);
        const kN = (0, tN.useCallback)((async () => {
          GN && (await GN(), cN(null))
        }), [GN]);

        function UN() {
          sN.d.set({
            openEverythingMenuName: null
          })
        }
        return (0, tN.useEffect)((() => {
          eN((() => kN))
        }), [kN, eN]), (0, dN.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: nN ? {} : {
            display: "none"
          },
          children: [(0, dN.jsx)(TN, {
            columnRef: vN,
            shown: nN,
            items: SN.map((NN => {
              const nN = wO.b[NN].icon;
              return {
                id: NN,
                faIcon: "string" === typeof nN ? nN : void 0,
                iconElement: "string" === typeof nN ? void 0 : (0, dN.jsx)(nN, {}),
                title: FN(wO.b[NN].displayName),
                redDot: !1
              }
            })),
            selectedItemId: ZN,
            onClick: NN => {
              !async function(NN) {
                await kN(), bN(NN), Tu.set(jN, NN)
              }(NN)
            }
          }), (0, dN.jsxs)("div", {
            ref: pN,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === ZN && (0, dN.jsx)(Be, {
              showing: nN,
              inGame: jN
            }), "general" === ZN && (0, dN.jsx)(we, {
              inGame: jN
            }), "audio" === ZN && (0, dN.jsx)(Ze, {}), "notifications" === ZN && (0, dN.jsx)(ae, {}), "graphics" === ZN && (0, dN.jsx)(Zt, {
              minChunkAddDist: null !== BN && void 0 !== BN ? BN : [2, 2],
              getValue: dt,
              onChange: Tt,
              setApplySettingsCallback: cN
            }), "controls" === ZN && (0, dN.jsx)(bt.i, {}), "crosshair" === ZN && (0, dN.jsx)(LO, {
              showing: nN
            }), "controller" === ZN && gN.featureFlags.useControllerSupport && (0, dN.jsx)(BO.b, {}), gN.featureFlags.settings.canChangeTexturePack && "texturePack" === ZN && (0, dN.jsx)(TO.b, {
              setApplySettingsCallback: cN
            }), gN.featureFlags.settings.canUseShaderPacks && "cB" === ZN && (0, dN.jsx)(tN.Suspense, {
              fallback: null,
              children: (0, dN.jsx)(Bu, {
                setApplySettingsCallback: cN
              })
            }), "updateLog" === ZN && (0, dN.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, dN.jsx)("div", {
                className: "UpdateLogsContainer",
                children: yN.map(((NN, nN) => (0, dN.jsx)(iN.e, {
                  updateLog: NN,
                  index: nN,
                  close: UN
                }, nN)))
              })
            }), "information" === ZN && (0, dN.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, dN.jsx)(tN.Suspense, {
                fallback: null,
                children: (0, dN.jsx)(Lu, {})
              })
            }), "alternativeDomains" === ZN && (0, dN.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, dN.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: FN("settingsMenu:unblockedDomainsDescription")
              }), (0, dN.jsx)("div", {
                className: "AlternativeDomainsList",
                children: DN.current.map((NN => (0, dN.jsxs)(fN.f, {
                  onClick: () => {
                    window.open(`https://${NN}`)
                  },
                  children: [(0, dN.jsx)(KN.d, {
                    name: "arrow-up-right-from-square"
                  }), " ", NN]
                }, NN)))
              })]
            }), "replayViewer" === ZN && (0, dN.jsx)(iO, {}), "developerTools" === ZN && (0, dN.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, dN.jsx)(oN, {
                setApplySettingsCallback: cN
              })
            }), "feedback" === ZN && (0, dN.jsx)(ru, {
              showing: nN
            }), null !== GN && (0, dN.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, dN.jsx)(fN.f, {
                className: "SettingsMenuRightFooterButton",
                onClick: kN,
                children: FN("general:apply")
              })
            })]
          })]
        })
      }));
    var Ru = eN(4534),
      Xu = eN(3060),
      Yu = eN(6258),
      gu = eN(4906);
    const Ju = (0, tN.lazy)((() => Promise.resolve().then((() => eN(6700))).then((NN => (NN.needGameClientAfterPaint(), (0, Ru.d)((NN => NN.loadCharacterCustomisationUI()), (NN => NN.CharacterCustomisationUI))))))),
      iu = "openCustomisationTab";

    function wu(NN) {
      var nN, eN, ON;
      let {
        show: VN
      } = NN;
      const {
        userContext: uN
      } = (0, RN.b)(), KN = (0, Fn.usePurchasesAllowed)(), HN = (0, tN.useRef)(null);
      var FN, fN;
      uN !== MN.NULL_USER_CONTEXT && (null === (nN = HN.current) || void 0 === nN ? void 0 : nN.whamm) !== uN.whamm && (HN.current = {
        whamm: uN.whamm,
        mountKey: (null !== (FN = null === (fN = HN.current) || void 0 === fN ? void 0 : fN.mountKey) && void 0 !== FN ? FN : -1) + 1
      });
      const [rN, LN] = (0, tN.useState)("characters"), [BN, jN] = (0, tN.useState)({
        tab: "characters",
        seq: 0
      }), hN = NN => {
        jN((nN => ({
          tab: NN,
          seq: nN.seq + 1
        })))
      };
      (0, Ge.e)(iu, hN);
      const XN = null !== (0, gu.g)(),
        YN = uN.getOwnedCosmeticPacks(),
        gN = ne.Vb.filter((NN => "pet" === NN || "aura" === NN || "hands" === NN || "walk" === NN ? XN || (0, Xu.r)(NN).some((nN => nN !== `${NN}_none` && (0, Xu.F)(NN, nN, YN))) : "cape" !== NN && "nameColour" !== NN || ((0, PN.b)(uN.getPlayerRanks()) || KN || "cape" === NN && (0, Xu.r)(NN).some((nN => !(0, Xu.w)(NN, nN) && (0, Xu.F)(NN, nN, YN)))))).join(),
        JN = (0, tN.useMemo)((() => gN.split(",")), [gN]);
      if (!VN) return null;
      const iN = JN.map((NN => ({
        id: NN,
        faIcon: ne.E[NN],
        title: ne.G[NN],
        redDot: !1
      })));
      return (0, dN.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, dN.jsx)(TN, {
          items: iN,
          selectedItemId: rN,
          onClick: NN => {
            hN(NN)
          }
        }), (0, dN.jsx)("div", {
          className: "MenuBody",
          children: (0, dN.jsx)(tN.Suspense, {
            fallback: (0, dN.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, dN.jsx)(bN.c, {})
            }),
            children: (0, dN.jsx)(Ju, {
              sections: JN,
              jump: BN,
              onSectionShown: LN,
              noWebGlFallback: bu
            }, null !== (eN = null === (ON = HN.current) || void 0 === ON ? void 0 : ON.mountKey) && void 0 !== eN ? eN : 0)
          })
        })]
      })
    }

    function Zu() {
      const {
        t: NN
      } = (0, HN.D)();
      return (0, dN.jsx)("div", {
        className: "CharacterCustomisationNoWebGl SmallTextBold",
        children: NN((0, Yu.g)((0, Yu.c)()))
      })
    }
    const bu = (0, dN.jsx)(Zu, {});
    var Gu = eN(1829),
      su = eN(1837),
      cu = eN(37406),
      ou = eN(6488),
      yu = eN(5886),
      Cu = eN(6004),
      Mu = eN(11578),
      Du = eN(37409),
      pu = eN(37419),
      vu = eN(2573),
      Iu = eN(7313);

    function Su(NN) {
      let {
        item: nN,
        size: eN
      } = NN;
      const {
        image: tN,
        schematicId: ON,
        imageColour: VN
      } = nN;
      if (ON) return (0, dN.jsx)("div", {
        className: "ShopSchematic",
        style: eN && {
          width: `${eN.width}rem`,
          height: `${eN.height}rem`
        },
        children: (0, dN.jsx)(Iu.e, {
          game: {
            schematicId: ON
          }
        })
      });
      var uN, HN, FN;
      if ((0, vu.h)(tN)) return eN ? (0, dN.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${eN.width}rem`,
          height: "0",
          minHeight: `${eN.height}rem`
        },
        children: (0, dN.jsx)(vu.e, {
          itemName: tN,
          amount: null !== (uN = nN.amount) && void 0 !== uN ? uN : 0,
          amountFontSize: eN.height / 4 + "rem",
          enchantmentTier: null === (HN = nN.enchant) || void 0 === HN ? void 0 : HN.tier
        })
      }) : (0, dN.jsx)(vu.e, {
        itemName: tN,
        amount: 0,
        enchantmentTier: null === (FN = nN.enchant) || void 0 === FN ? void 0 : FN.tier
      });
      const fN = tN.slice(-4);
      return ".jpg" === fN || ".png" === fN ? (0, dN.jsx)(ku, {
        image: tN,
        width: null === eN || void 0 === eN ? void 0 : eN.width
      }) : (0, dN.jsx)(KN.d, {
        name: tN,
        className: "SelectedItemImage",
        style: {
          color: VN
        }
      })
    }

    function ku(NN) {
      let {
        image: nN,
        width: eN
      } = NN;
      const {
        gameNameWithVariation: tN
      } = (0, Xe.k)("connectedGame"), ON = nN.endsWith(".jpg");
      return (0, dN.jsx)("img", {
        className: uN()({
          ShopPixelImage: !ON
        }),
        style: void 0 === eN ? void 0 : {
          width: `${ON?1.6*eN:eN}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,aN.sc)(tN)}/${nN}`,
        alt: nN,
        draggable: !1
      })
    }
    var Uu = eN(2386),
      Qu = eN(37423),
      lu = eN(1492),
      xu = eN(2082),
      au = eN(11670),
      Pu = eN(4018),
      Eu = eN(4024),
      mu = eN(37431);
    const Wu = [{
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

    function zu(NN) {
      for (const {
          threshold: nN,
          suffix: eN
        }
        of Wu)
        if (NN >= nN) {
          const tN = NN / nN;
          return tN >= 100 ? `${Math.floor(tN)}${eN}` : tN >= 10 ? `${tN.toFixed(1).replace(/\.0$/,"")}${eN}` : `${tN.toFixed(2).replace(/\.?0+$/,"")}${eN}`
        } return String(NN)
    }
    const qu = {
        normal: "0.8em",
        big: "1em"
      },
      Au = (0, tN.memo)((function(NN) {
        let {
          item: nN,
          amount: eN = 0,
          size: tN = "normal",
          tier: ON = null
        } = NN;
        return (0, dN.jsx)("div", {
          className: uN()("SmpSlot", `SmpSlot-${tN}`),
          children: nN && (0, dN.jsx)(vu.e, {
            itemName: nN,
            amount: eN > 1 ? eN : 0,
            amountFontSize: qu[tN],
            enchantmentTier: ON
          })
        })
      }));

    function NK(NN) {
      let {
        amount: nN,
        exact: eN = !1,
        className: tN
      } = NN;
      return (0, dN.jsxs)("span", {
        className: uN()("SmpGold", tN),
        children: [(0, dN.jsx)("span", {
          className: "SmpCoin",
          children: (0, dN.jsx)(vu.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), eN ? nN.toLocaleString("en-US") : zu(nN)]
      })
    }

    function nK(NN) {
      let {
        count: nN = 5,
        grid: eN = !1
      } = NN;
      return (0, dN.jsx)("div", {
        className: eN ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: nN
        }, ((NN, nN) => (0, dN.jsxs)("div", {
          className: uN()(eN ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, dN.jsx)("div", {
            className: uN()("SmpSlot", eN ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, dN.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, dN.jsx)("b", {}), (0, dN.jsx)("small", {})]
          }), (0, dN.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, nN)))
      })
    }

    function eK(NN) {
      let {
        title: nN,
        children: eN
      } = NN;
      return (0, dN.jsxs)("div", {
        className: "SmpEmpty",
        children: [(0, dN.jsx)("b", {
          children: nN
        }), eN && (0, dN.jsx)("small", {
          children: eN
        })]
      })
    }

    function tK(NN) {
      let {
        entry: nN
      } = NN;
      return (0, dN.jsx)(eK, {
        title: (0, dN.jsx)(Uu.b, {
          text: nN.item.customTitle
        }),
        children: (0, dN.jsx)(Uu.b, {
          text: nN.item.description
        })
      })
    }

    function OK(NN) {
      return (0, dN.jsx)(vV.b, {
        ...NN,
        className: uN()("SmpChoice", NN.className),
        reselectable: !0
      })
    }

    function VK() {
      return (0, dN.jsx)("span", {
        className: "SmpLoader",
        children: (0, dN.jsx)(bN.c, {})
      })
    }

    function uK(NN) {
      let {
        value: nN,
        onChange: eN,
        min: ON = 1,
        max: VN,
        step: uN = 1,
        label: KN
      } = NN;
      const HN = (0, tN.useRef)(null),
        FN = (0, tN.useRef)(nN);
      FN.current = nN;
      const [fN, rN] = (0, tN.useState)(null), LN = NN => Math.max(ON, Math.min(VN, Math.floor(NN))), BN = NN => {
        const nN = FN.current,
          tN = "function" === typeof uN ? uN(nN, NN) : uN,
          ON = LN(nN + tN * NN);
        FN.current = ON, eN(ON)
      };
      (0, tN.useEffect)((() => {
        if (null === fN) return;
        let NN;
        const nN = () => {
            rN(null)
          },
          eN = setTimeout((() => {
            NN = setInterval((() => {
              BN(fN);
              const NN = FN.current;
              (fN > 0 ? NN >= VN : NN <= ON) && nN()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", nN), window.addEventListener("pointercancel", nN), window.addEventListener("blur", nN), () => {
          clearTimeout(eN), clearInterval(NN), window.removeEventListener("pointerup", nN), window.removeEventListener("pointercancel", nN), window.removeEventListener("blur", nN)
        }
      }), [fN]), (0, tN.useEffect)((() => {
        const NN = HN.current;
        NN && document.activeElement !== NN && NN.value !== String(nN) && (NN.value = String(nN))
      }), [nN]), (0, tN.useEffect)((() => {
        const NN = HN.current;
        if (!NN) return;
        const nN = () => {
          NN.value = String(FN.current)
        };
        return NN.addEventListener("blur", nN), () => {
          NN.removeEventListener("blur", nN)
        }
      }), []);
      const jN = NN => (0, dN.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${NN>0?"More":"Less"} ${KN}`,
        disabled: NN > 0 ? nN >= VN : nN <= ON,
        onPointerDown: nN => {
          0 === nN.button && (BN(NN), rN(NN))
        },
        onKeyDown: nN => {
          "Enter" !== nN.key && " " !== nN.key || BN(NN)
        },
        onContextMenu: NN => {
          NN.preventDefault()
        },
        children: NN > 0 ? "+" : "\u2212"
      });
      return (0, dN.jsxs)("div", {
        className: "SmpStepper",
        children: [jN(-1), (0, dN.jsx)(ZN.d, {
          className: "SmpStepperInput",
          domRef: HN,
          defaultValue: String(nN),
          ariaLabel: KN,
          type: "text",
          blurOnEnter: !0,
          onValueChange: NN => {
            const nN = NN.replace(/[^\d]/g, "");
            HN.current && nN !== NN && (HN.current.value = nN), "" !== nN && eN(LN(Number(nN)))
          }
        }), jN(1)]
      })
    }

    function KK(NN) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, NN))) - 1))
    }
    var HK = eN(37438),
      FK = eN(772);
    const fK = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    FK.w, aN.qd.length;
    new Map;
    var rK = eN(5750);

    function dK(NN, nN) {
      var eN;
      return nN && (null === (eN = NN[nN]) || void 0 === eN ? void 0 : eN.smp) || null
    }

    function LK(NN, nN) {
      const eN = [];
      for (const ON of (0, mu.t)(NN)) {
        var tN;
        const VN = NN[ON];
        (null === (tN = VN.smp) || void 0 === tN ? void 0 : tN.kind) === nN && eN.push({
          key: ON,
          item: VN,
          meta: VN.smp
        })
      }
      return eN
    }

    function BK(NN, nN) {
      var eN;
      return null !== (eN = LK(NN, nN)[0]) && void 0 !== eN ? eN : null
    }
    const jK = "50% 0% 50% 0%",
      TK = [{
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

    function hK(NN) {
      const nN = NN - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: eN,
          suffix: tN
        }
        of TK)
        if (nN >= eN) return `${Math.floor(nN/eN)}${tN}`;
      return "<1s"
    }

    function RK(NN) {
      const nN = NN.map(Mu.e),
        eN = [];
      return nN.forEach(((NN, tN) => {
        const ON = function(NN) {
            const nN = NN.match(/\d+/);
            return nN ? Number(nN[0]) : 0
          }(NN),
          VN = tN === nN.length - 1;
        (VN || 1 === ON || 10 === ON || 100 === ON) && eN.push({
          label: NN,
          quantity: ON,
          isAll: VN
        })
      })), eN
    }
    let XK = null;

    function YK(NN, nN) {
      const eN = nN.trim().toLowerCase();
      if (!eN) return [];
      const tN = NN => {
          if (NN === eN) return 0;
          if (NN.startsWith(eN)) return 1;
          const nN = NN.indexOf(eN);
          return -1 === nN ? -1 : 2 + nN
        },
        ON = [];
      for (const KN of NN) {
        const NN = [tN(KN.lowerLabel), tN(KN.lowerName)].filter((NN => -1 !== NN));
        NN.length && ON.push({
          item: KN,
          rank: Math.min(...NN)
        })
      }
      if (ON.length > 0) return ON.sort(((NN, nN) => NN.rank - nN.rank)).map((NN => NN.item));
      const VN = [...eN],
        uN = NN => {
          let nN = 0;
          for (const eN of VN) {
            if (nN = NN.indexOf(eN, nN), -1 === nN) return !1;
            nN++
          }
          return !0
        };
      return NN.filter((NN => uN(NN.lowerLabel) || uN(NN.lowerName)))
    }

    function gK(NN, nN) {
      var eN;
      return null !== (eN = null === NN || void 0 === NN ? void 0 : NN[nN]) && void 0 !== eN ? eN : nN
    }

    function JK(NN, nN) {
      const eN = NN.userInput;
      return void 0 !== nN && "dropdown" === (null === eN || void 0 === eN ? void 0 : eN.type) && eN.dropdownOptions.map(Mu.e).includes(nN) ? nN : function(NN) {
        const nN = NN.userInput;
        if ("dropdown" !== (null === nN || void 0 === nN ? void 0 : nN.type) || 0 === nN.dropdownOptions.length) return null;
        const eN = nN.dropdownOptions.map(Mu.e);
        return nN.initialValue && eN.includes(nN.initialValue) ? nN.initialValue : eN[eN.length - 1]
      }(NN)
    }

    function iK(NN) {
      return void 0 === NN ? "" : JSON.stringify(NN)
    }
    const wK = (0, tN.createContext)(null);

    function ZK() {
      return (0, tN.useContext)(wK)
    }
    var bK = eN(5061);
    const GK = (0, tN.memo)((function(NN) {
        let {
          name: nN,
          label: eN,
          onPick: tN
        } = NN;
        return (0, dN.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: eN,
          onClick: () => {
            tN(nN)
          },
          children: [(0, dN.jsx)(Au, {
            item: nN,
            size: "big"
          }), (0, dN.jsx)("span", {
            children: eN
          })]
        })
      })),
      sK = (0, tN.memo)((function(NN) {
        let {
          items: nN,
          query: eN,
          onPick: ON
        } = NN;
        const {
          t: VN
        } = (0, HN.D)(), [uN, KN] = (0, tN.useState)(new Set), FN = (0, tN.useMemo)((() => function(NN) {
          const nN = new Map;
          for (const eN of NN) {
            let NN = nN.get(eN.category);
            NN || (NN = [], nN.set(eN.category, NN)), NN.push(eN)
          }
          return [...fK, "other"].filter((NN => nN.has(NN))).map((NN => ({
            category: NN,
            items: nN.get(NN)
          })))
        }(nN)), [nN]), fN = (0, tN.useMemo)((() => YK(nN, eN).slice(0, 60)), [nN, eN]);
        return eN.trim() ? 0 === fN.length ? (0, dN.jsx)(eK, {
          title: VN("smpShop:noItemsFound", {
            query: eN.trim()
          }),
          children: VN("smpShop:tryShorterName")
        }) : (0, dN.jsx)(bK.d, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: jK,
          observerUpdateDeps: [eN],
          children: fN.map((NN => (0, dN.jsx)(GK, {
            name: NN.name,
            label: NN.label,
            onPick: ON
          }, NN.name)))
        }) : (0, dN.jsx)(dN.Fragment, {
          children: FN.map((NN => {
            let {
              category: nN,
              items: eN
            } = NN;
            const tN = uN.has(nN) || eN.length <= 48,
              HN = tN ? eN : eN.slice(0, 48);
            return (0, dN.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, dN.jsxs)("h4", {
                children: [VN("other" === nN ? "smpShop:otherItems" : `creativeInventory:${nN}`), !tN && (0, dN.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    KN(new Set([...uN, nN]))
                  },
                  children: VN("smpShop:showAll", {
                    count: eN.length
                  })
                })]
              }), (0, dN.jsx)(bK.d, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: jK,
                observerUpdateDeps: [tN],
                children: HN.map((NN => (0, dN.jsx)(GK, {
                  name: NN.name,
                  label: NN.label,
                  onPick: ON
                }, NN.name)))
              })]
            }, nN)
          }))
        })
      }));

    function cK(NN, nN) {
      const {
        searched: eN,
        shown: ON,
        searchFor: VN,
        loading: uN
      } = function(NN, nN) {
        var eN;
        const ON = ZK(),
          [VN, uN] = (0, tN.useState)(void 0),
          KN = (0, tN.useRef)(void 0),
          HN = (0, tN.useRef)(0),
          FN = (0, tN.useRef)(void 0),
          fN = null !== (eN = null === NN || void 0 === NN ? void 0 : NN.meta.item) && void 0 !== eN ? eN : null,
          rN = !!NN && ON.isPending(NN.key);
        (0, tN.useEffect)((() => {
          if (!NN || rN || !nN || void 0 === VN || VN === fN) return;
          const eN = VN === KN.current && ON.gaveUpAt(NN.key) > HN.current && FN.current !== VN;
          (VN !== KN.current || eN) && ON.act(NN.key, null !== VN && void 0 !== VN ? VN : "*", eN) && (eN && (FN.current = VN), KN.current = VN, HN.current = Date.now())
        }), [NN, rN, nN, VN, fN, ON]);
        const dN = (0, tN.useCallback)((NN => {
            KN.current = void 0, FN.current = void 0, uN(NN)
          }), []),
          LN = void 0 !== VN && VN !== fN && (rN || KN.current !== VN);
        return {
          searched: fN,
          shown: LN ? VN : fN,
          searchFor: dN,
          loading: LN || rN || null !== fN && !nN
        }
      }(NN, nN), KN = (0, tN.useMemo)((() => function() {
        var NN;
        let nN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const ON = `${(0,rK.i)()}\x1f${nN.join("\x1e")}\x1f${eN.join("\x1e")}\x1f${JSON.stringify(tN)}`;
        if ((null === (NN = XK) || void 0 === NN ? void 0 : NN.key) === ON) return XK.items;
        const VN = new Set(eN),
          uN = new Set,
          KN = [],
          HN = (NN, nN) => {
            var eN;
            if (!NN || uN.has(NN) || VN.has(NN)) return;
            uN.add(NN);
            const ON = null !== (eN = tN[NN]) && void 0 !== eN ? eN : NN;
            KN.push({
              name: NN,
              label: ON,
              lowerLabel: ON.toLowerCase(),
              lowerName: NN.toLowerCase(),
              category: nN
            })
          };
        for (const fN of (0, HK.creativeItemIds)()) {
          var FN;
          (0, HK.itemIsDisabled)(fN, !0, !0, !1) || (0, HK.showOnlyInCreativeSearch)(fN) || HN((0, rK.h)(fN), null !== (FN = (0, HK.creativeCategoryOf)(fN)) && void 0 !== FN ? FN : "other")
        }
        for (const fN of nN) HN(fN, "other");
        return XK = {
          key: ON,
          items: KN
        }, KN
      }(null === NN || void 0 === NN ? void 0 : NN.meta.extra, null === NN || void 0 === NN ? void 0 : NN.meta.excluded, null === NN || void 0 === NN ? void 0 : NN.meta.names)), [null === NN || void 0 === NN ? void 0 : NN.meta.extra, null === NN || void 0 === NN ? void 0 : NN.meta.excluded, null === NN || void 0 === NN ? void 0 : NN.meta.names]), [HN, FN] = (0, tN.useState)(""), [fN, rN] = (0, tN.useState)(0), [dN, LN] = (0, tN.useState)("recent"), BN = (0, tN.useCallback)((NN => {
        FN(""), rN((NN => NN + 1)), VN(NN)
      }), [VN]), jN = "browse" === dN || "" !== HN.trim();
      return {
        searched: eN,
        shown: ON,
        searchFor: VN,
        loading: uN,
        catalogue: KN,
        names: null === NN || void 0 === NN ? void 0 : NN.meta.names,
        query: HN,
        setQuery: FN,
        searchBoxKey: fN,
        pickItem: BN,
        setView: LN,
        browsing: jN
      }
    }

    function oK(NN) {
      let {
        browser: nN,
        children: eN
      } = NN;
      const {
        t: tN
      } = (0, HN.D)(), ON = ZK();
      return (0, dN.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, dN.jsx)("div", {
          className: "SmpSearch",
          children: (0, dN.jsx)(ZN.d, {
            className: "SmpSearchInput",
            placeholderText: tN("smpShop:searchPlaceholder"),
            defaultValue: nN.query,
            onValueChange: NN => {
              nN.setQuery(NN), nN.searched && NN.trim() && nN.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const NN = YK(nN.catalogue, nN.query)[0];
              NN ? nN.pickItem(NN.name) : nN.query.trim() && ON.notify(tN("smpShop:noItemsFound", {
                query: nN.query.trim()
              }))
            }
          }, nN.searchBoxKey)
        }), eN]
      })
    }

    function yK(NN) {
      let {
        browser: nN,
        recentLabel: eN,
        children: tN
      } = NN;
      const {
        t: ON
      } = (0, HN.D)();
      return (0, dN.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, dN.jsx)(OK, {
          options: [{
            value: "recent",
            label: eN
          }, {
            value: "browse",
            label: ON("smpShop:browseItems")
          }],
          value: nN.browsing ? "browse" : "recent",
          onChange: nN.setView,
          ariaLabel: ON("smpShop:show")
        }), !nN.browsing && tN]
      })
    }

    function CK(NN) {
      let {
        item: nN,
        names: eN,
        summary: tN,
        onBack: ON,
        children: VN
      } = NN;
      const {
        t: uN
      } = (0, HN.D)();
      return (0, dN.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, dN.jsx)(fN.d, {
          className: "SmpBackButton",
          onClick: ON,
          children: uN("general:back")
        }), (0, dN.jsx)(Au, {
          item: nN,
          size: "big"
        }), (0, dN.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, dN.jsx)("b", {
            children: gK(eN, nN)
          }), tN && (0, dN.jsx)("small", {
            children: tN
          })]
        }), VN]
      })
    }

    function MK(NN) {
      let {
        browser: nN,
        className: eN,
        action: tN,
        above: ON,
        list: VN,
        summary: KN,
        recentLabel: HN,
        listControls: FN,
        onBack: fN
      } = NN;
      return (0, dN.jsxs)("div", {
        className: uN()("SmpScreen", eN),
        children: [(0, dN.jsx)(oK, {
          browser: nN,
          children: tN
        }), nN.shown && (0, dN.jsx)(CK, {
          item: nN.shown,
          names: nN.names,
          summary: !nN.loading && KN,
          onBack: () => {
            null === fN || void 0 === fN || fN(), nN.searchFor(null)
          },
          children: FN
        }), ON, nN.shown ? VN : (0, dN.jsxs)(dN.Fragment, {
          children: [(0, dN.jsx)(yK, {
            browser: nN,
            recentLabel: HN,
            children: FN
          }), nN.browsing ? (0, dN.jsx)(sK, {
            items: nN.catalogue,
            query: nN.query,
            onPick: nN.pickItem
          }) : VN]
        })]
      })
    }

    function DK(NN, nN) {
      const eN = NN.map((NN => {
        let {
          meta: nN
        } = NN;
        return nN.pricePerItem
      }));
      return "min" === nN ? Math.min(...eN) : Math.max(...eN)
    }
    var pK = eN(9073);
    const vK = (0, tN.memo)((function(NN) {
      var nN;
      const {
        t: eN
      } = (0, HN.D)(), tN = null === NN.seller, ON = NN.quantity * NN.pricePerItem;
      return (0, dN.jsxs)("div", {
        className: NN.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, dN.jsx)(Au, {
          item: NN.item,
          amount: NN.quantity,
          size: NN.grid ? "big" : "normal",
          tier: NN.tier
        }), (0, dN.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, dN.jsx)("b", {
            children: (0, dN.jsx)(Uu.b, {
              text: null !== (nN = NN.title) && void 0 !== nN ? nN : `${NN.quantity}x ${NN.item}`
            })
          }), (0, dN.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, dN.jsx)("span", {
              children: tN ? eN("smpShop:you") : (0, dN.jsx)(Uu.b, {
                text: [{
                  entityName: NN.seller
                }]
              })
            }), (0, dN.jsx)("span", {
              children: eN("smpShop:timeLeft", {
                time: hK(NN.expiresAt)
              })
            })]
          })]
        }), (0, dN.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, dN.jsx)(NK, {
            amount: NN.pricePerItem
          }), (0, dN.jsx)("small", {
            children: eN("smpShop:each")
          })]
        }), (0, dN.jsx)(fN.f, {
          className: "SmpBuyButton",
          disabled: tN || !NN.canAfford && !NN.busy,
          loading: NN.busy,
          onClick: () => {
            NN.onBuy(NN.itemKey)
          },
          children: tN ? eN("smpShop:yours") : (0, dN.jsx)(NK, {
            amount: ON
          })
        })]
      })
    }));

    function IK(NN) {
      let {
        view: nN,
        onChange: eN
      } = NN;
      const {
        t: tN
      } = (0, HN.D)();
      return (0, dN.jsx)(vV.b, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: tN("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, dN.jsx)(KN.d, {
            name: "list"
          }),
          ariaLabel: tN("smpShop:listView")
        }, {
          value: "grid",
          label: (0, dN.jsx)(KN.d, {
            name: "grid-2"
          }),
          ariaLabel: tN("smpShop:gridView")
        }],
        value: nN,
        onChange: eN
      })
    }

    function SK(NN) {
      let {
        entries: nN,
        view: eN
      } = NN;
      const {
        t: tN
      } = (0, HN.D)(), ON = ZK(), VN = "grid" === eN;
      return (0, dN.jsxs)(dN.Fragment, {
        children: [!VN && (0, dN.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, dN.jsx)("span", {}), (0, dN.jsx)("span", {
            children: tN("smpShop:columnItem")
          }), (0, dN.jsx)("span", {
            children: tN("smpShop:columnPriceEach")
          }), (0, dN.jsx)("span", {
            children: tN("smpShop:columnTotal")
          })]
        }), (0, dN.jsx)(bK.d, {
          lazyLoadedClassName: VN ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: jK,
          observerUpdateDeps: [nN.length],
          children: nN.map((NN => {
            var nN, eN;
            let {
              key: tN,
              item: uN,
              meta: KN
            } = NN;
            const HN = KN.quantity * KN.pricePerItem;
            return (0, dN.jsx)(vK, {
              itemKey: tN,
              item: KN.item,
              title: uN.customTitle,
              quantity: KN.quantity,
              pricePerItem: KN.pricePerItem,
              seller: KN.seller,
              expiresAt: KN.expiresAt,
              tier: null !== (nN = null === (eN = uN.enchant) || void 0 === eN ? void 0 : eN.tier) && void 0 !== nN ? nN : null,
              busy: ON.isPending(tN) || null !== KN.seller && !1 === uN.canBuy,
              canAfford: ON.canAfford(uN, HN),
              grid: VN,
              onBuy: ON.act
            }, tN)
          }))
        }, eN)]
      })
    }
    const kK = [1, 10, 100],
      UK = [1, 10, 100, 999];

    function QK(NN) {
      var nN, eN, ON, VN, FN, rN, LN, BN, jN, TN;
      const {
        t: hN
      } = (0, HN.D)(), RN = ZK(), {
        creator: XN,
        mode: YN
      } = NN, [gN, JN] = (0, tN.useState)(null !== (nN = null === XN || void 0 === XN ? void 0 : XN.meta.item) && void 0 !== nN ? nN : null), [iN, wN] = (0, tN.useState)(1), [bN, GN] = (0, tN.useState)(0), [sN, cN] = (0, tN.useState)(""), [oN, yN] = (0, tN.useState)(0), CN = (0, tN.useRef)(gN), MN = (0, tN.useRef)(!1), [DN, pN] = (0, tN.useState)(!1), vN = null !== (eN = null === XN || void 0 === XN ? void 0 : XN.meta.item) && void 0 !== eN ? eN : null, IN = null !== (ON = null === XN || void 0 === XN ? void 0 : XN.meta.owned) && void 0 !== ON ? ON : 0;
      (0, tN.useEffect)((() => {
        NN.searching || null === vN || vN === CN.current || (CN.current = vN, MN.current = !1, JN(vN), GN(0), wN("list" === YN ? Math.max(1, IN) : 1))
      }), [vN, NN.searching]);
      const SN = !!XN && !!gN && XN.meta.item === gN,
        kN = SN ? XN.meta.owned : null !== (VN = null === (FN = NN.inventory) || void 0 === FN || null === (rN = FN.find((NN => NN.item === gN))) || void 0 === rN ? void 0 : rN.quantity) && void 0 !== VN ? VN : 0,
        UN = "list" === YN ? Math.max(1, kN) : 45954,
        QN = null !== (LN = NN.prices[0]) && void 0 !== LN ? LN : null,
        lN = NN.prices.length ? Math.round(NN.prices.reduce(((NN, nN) => NN + nN), 0) / NN.prices.length) : null,
        xN = null === (BN = NN.inventory) || void 0 === BN || null === (jN = BN.find((NN => NN.item === gN))) || void 0 === jN ? void 0 : jN.sellPrice;
      (0, tN.useEffect)((() => {
        var NN;
        SN && (wN((NN => "list" === YN ? Math.min(Math.max(1, NN), Math.max(1, kN)) : NN)), MN.current || GN(null !== (NN = null !== QN && void 0 !== QN ? QN : lN) && void 0 !== NN ? NN : Math.max(1, null !== xN && void 0 !== xN ? xN : 1)))
      }), [SN, kN, gN, QN, lN]);
      const aN = NN => {
          MN.current = !0, GN(NN)
        },
        PN = nN => {
          var eN, tN, ON;
          CN.current = nN, MN.current = !1, pN(!1), cN(""), yN((NN => NN + 1)), JN(nN), GN(0), wN("list" === YN && null !== (eN = null === (tN = NN.inventory) || void 0 === tN || null === (ON = tN.find((NN => NN.item === nN))) || void 0 === ON ? void 0 : ON.quantity) && void 0 !== eN ? eN : 1), (null === XN || void 0 === XN ? void 0 : XN.meta.item) !== nN && NN.onPickItem(nN)
        },
        EN = iN * bN,
        mN = "list" === YN && null !== XN && void 0 !== XN && XN.meta.fee ? function(NN, nN) {
          const eN = Math.max(0, nN - NN.taxFreeAllowance);
          return Math.ceil(Math.round(eN * NN.rate * 1e6) / 1e6)
        }(XN.meta.fee, EN) : 0,
        WN = !!XN && RN.isPending(XN.key),
        zN = SN && !NN.searching && iN >= 1 && bN >= 1 && ("order" === YN || kN >= iN) && !WN,
        qN = !!gN && !SN && !NN.searching && iN >= 1 && bN >= 1,
        AN = () => {
          zN ? RN.act(XN.key, `${iN}|${bN}`) : qN && (NN.onPickItem(gN), pN(!0))
        };
      (0, tN.useEffect)((() => {
        DN && SN && !NN.searching && (pN(!1), AN())
      }), [DN, SN, NN.searching]);
      const Nn = !!gN && !SN && (NN.searching || DN),
        nn = gN ? gK(NN.names, gN) : "",
        en = (0, tN.useMemo)((() => YK(NN.catalogue, sN).slice(0, 8)), [NN.catalogue, sN]),
        tn = ("list" === YN ? kK.filter((NN => NN < kN)) : UK).map((NN => ({
          value: NN,
          label: String(NN)
        })));
      "list" === YN && kN > 0 && tn.push({
        value: kN,
        label: hN("smpShop:all", {
          count: kN
        })
      });
      const On = [];
      return null !== QN && (QN > 1 && On.push({
        value: QN - 1,
        label: hN("smpShop:undercut", {
          price: zu(QN - 1)
        })
      }), On.push({
        value: QN,
        label: hN("smpShop:lowest", {
          price: zu(QN)
        })
      })), null !== lN && lN !== QN && On.push({
        value: lN,
        label: hN("smpShop:average", {
          price: zu(lN)
        })
      }), (0, dN.jsxs)("div", {
        className: "SmpTradeForm",
        children: [(0, dN.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, dN.jsx)("b", {
            children: hN("list" === YN ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, dN.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": hN("smpShop:close"),
            onClick: NN.onClose,
            children: (0, dN.jsx)(KN.d, {
              name: "xmark"
            })
          })]
        }), "list" === YN && (0, dN.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (TN = NN.inventory) && void 0 !== TN && TN.length ? NN.inventory.map((NN => {
            let {
              item: nN,
              quantity: eN
            } = NN;
            return (0, dN.jsx)("button", {
              type: "button",
              title: nN,
              className: uN()("SmpPickerSlot", {
                SmpPickerSlotOn: nN === gN
              }),
              onClick: () => {
                PN(nN)
              },
              children: (0, dN.jsx)(Au, {
                item: nN,
                amount: eN
              })
            }, nN)
          })) : (0, dN.jsx)("span", {
            className: "SmpMuted",
            children: hN("smpShop:nothingToList")
          })
        }), ("list" === YN || !gN) && (0, dN.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, dN.jsx)(ZN.d, {
            className: "SmpSearchInput",
            placeholderText: hN("list" === YN ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: sN,
            onValueChange: cN,
            blurOnEnter: !0,
            onEnter: () => {
              en[0] && PN(en[0].name)
            }
          }, oN), en.length > 0 && (0, dN.jsx)("div", {
            className: "SmpPicker",
            children: en.map((NN => {
              let {
                name: nN
              } = NN;
              return (0, dN.jsx)("button", {
                type: "button",
                title: nN,
                className: uN()("SmpPickerSlot", {
                  SmpPickerSlotOn: nN === gN
                }),
                onClick: () => {
                  PN(nN)
                },
                children: (0, dN.jsx)(Au, {
                  item: nN
                })
              }, nN)
            }))
          })]
        }), gN && (0, dN.jsxs)(dN.Fragment, {
          children: [(0, dN.jsxs)("div", {
            className: "SmpPickedName",
            children: [nn, Nn && (0, dN.jsx)(VK, {})]
          }), (0, dN.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, dN.jsxs)("div", {
              className: "SmpField",
              children: [(0, dN.jsxs)("span", {
                children: [hN("smpShop:quantity"), "list" === YN && SN && (0, dN.jsx)("small", {
                  children: hN("smpShop:youHave", {
                    count: kN
                  })
                })]
              }), (0, dN.jsx)(uK, {
                value: iN,
                onChange: wN,
                max: UN,
                label: hN("smpShop:quantity")
              }), (0, dN.jsx)(OK, {
                options: tn,
                value: iN,
                onChange: wN,
                ariaLabel: hN("smpShop:quantity")
              })]
            }), (0, dN.jsxs)("div", {
              className: "SmpField",
              children: [(0, dN.jsx)("span", {
                children: hN("smpShop:pricePerItem")
              }), (0, dN.jsx)(uK, {
                value: Math.max(1, bN),
                onChange: aN,
                max: 9999999,
                step: KK,
                label: hN("smpShop:pricePerItem")
              }), (0, dN.jsx)(OK, {
                options: On,
                value: bN,
                onChange: aN,
                ariaLabel: hN("smpShop:pricePerItem")
              })]
            })]
          }), "list" === YN && (0, dN.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, dN.jsxs)("span", {
              children: [hN("smpShop:youGet"), " ", (0, dN.jsx)(NK, {
                amount: Math.max(0, EN - mN),
                exact: !0
              })]
            }), (0, dN.jsx)("small", {
              children: mN > 0 ? hN("smpShop:listingFee", {
                fee: mN.toLocaleString("en-US")
              }) : hN("smpShop:listingRules")
            })]
          }), (0, dN.jsx)(fN.t, {
            className: "SmpSubmit",
            disabled: !zN && !qN && !WN,
            loading: WN || Nn || SN && NN.searching,
            onClick: AN,
            children: "list" === YN ? hN("smpShop:listButton", {
              count: iN,
              item: nn
            }) : (0, dN.jsxs)(dN.Fragment, {
              children: [hN("smpShop:orderButton", {
                count: iN,
                item: nn
              }), " ", bN >= 1 && (0, dN.jsx)(NK, {
                amount: EN
              })]
            })
          })]
        })]
      })
    }

    function lK() {
      var NN;
      const {
        t: nN
      } = (0, HN.D)(), eN = ZK(), ON = null === (NN = eN.shopInfo[eN.categoryKey]) || void 0 === NN ? void 0 : NN.items, VN = BK(ON, "search"), uN = BK(ON, "creator"), KN = LK(ON, "enchantedCreator"), FN = LK(ON, "listing"), rN = BK(ON, "empty"), LN = cK(VN, FN.length > 0 || null !== rN), {
        searched: BN,
        shown: jN,
        loading: TN
      } = LN, [hN, RN] = (0, tN.useState)(!1), [XN, YN] = function() {
        const [NN, nN] = (0, pK.c)("smpMarketView", "list");
        return ["grid" === NN ? "grid" : "list", nN]
      }(), gN = "grid" === XN, JN = (0, tN.useMemo)((() => FN.filter((NN => {
        let {
          meta: nN
        } = NN;
        return null !== nN.seller && nN.item === BN
      })).map((NN => {
        let {
          meta: nN
        } = NN;
        return nN.pricePerItem
      })).sort(((NN, nN) => NN - nN))), [FN, BN]), iN = (0, tN.useMemo)((() => {
        const NN = new Set(LN.catalogue.map((NN => {
          let {
            name: nN
          } = NN;
          return nN
        })));
        return function(NN) {
          for (const nN in NN)
            if ("sell" === NN[nN].smp) return LK(NN[nN].items, "sell").filter((NN => {
              let {
                item: nN
              } = NN;
              return !nN.enchant
            })).map((NN => {
              let {
                meta: nN
              } = NN;
              return {
                item: nN.item,
                quantity: nN.quantity,
                sellPrice: nN.pricePerItem
              }
            }));
          return []
        }(eN.shopInfo).filter((nN => {
          let {
            item: eN
          } = nN;
          return NN.has(eN)
        }))
      }), [eN.shopInfo, LN.catalogue]);
      return (0, dN.jsx)(MK, {
        browser: LN,
        className: "SmpMarketTab",
        recentLabel: nN("smpShop:recentlyListed"),
        action: (0, dN.jsx)(fN.t, {
          className: "SmpSellButton",
          onClick: () => {
            RN((NN => !NN))
          },
          children: nN("smpShop:sell")
        }),
        above: hN && (0, dN.jsxs)(dN.Fragment, {
          children: [(0, dN.jsx)(QK, {
            mode: "list",
            creator: uN,
            inventory: iN,
            catalogue: LN.catalogue,
            names: LN.names,
            searching: TN,
            prices: JN,
            onPickItem: LN.searchFor,
            onClose: () => {
              RN(!1)
            }
          }), KN.length > 0 && (0, dN.jsx)(xK, {
            entries: KN
          })]
        }),
        listControls: (0, dN.jsx)(IK, {
          view: XN,
          onChange: YN
        }),
        summary: jN && (FN.length > 0 ? nN(1 === FN.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: FN.length,
          price: zu(DK(FN, "min"))
        }) : nN("smpShop:noOneSelling", {
          item: gK(LN.names, jN)
        })),
        list: TN ? (0, dN.jsx)(nK, {
          grid: gN
        }) : FN.length > 0 ? (0, dN.jsx)(SK, {
          entries: FN,
          view: XN
        }) : rN ? (0, dN.jsx)(tK, {
          entry: rN
        }) : (0, dN.jsx)(nK, {
          count: 3,
          grid: gN
        })
      })
    }

    function xK(NN) {
      let {
        entries: nN
      } = NN;
      const {
        t: eN
      } = (0, HN.D)(), ON = ZK(), [VN, uN] = (0, tN.useState)({});
      return (0, dN.jsx)("div", {
        className: "SmpList",
        children: nN.map((NN => {
          var nN, tN, KN;
          let {
            key: HN,
            item: FN,
            meta: rN
          } = NN;
          const LN = null !== (nN = VN[HN]) && void 0 !== nN ? nN : 1;
          return (0, dN.jsxs)("div", {
            className: "SmpRow",
            children: [(0, dN.jsx)(Au, {
              item: rN.item,
              amount: rN.quantity,
              tier: null !== (tN = null === (KN = FN.enchant) || void 0 === KN ? void 0 : KN.tier) && void 0 !== tN ? tN : null
            }), (0, dN.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, dN.jsx)("b", {
                children: (0, dN.jsx)(Uu.b, {
                  text: FN.customTitle
                })
              }), (0, dN.jsx)("small", {
                children: eN("smpShop:enchantedListing")
              })]
            }), (0, dN.jsx)(uK, {
              value: LN,
              onChange: NN => {
                uN({
                  ...VN,
                  [HN]: NN
                })
              },
              max: 9999999,
              step: KK,
              label: eN("smpShop:pricePerItem")
            }), (0, dN.jsxs)(fN.t, {
              loading: ON.isPending(HN),
              onClick: () => {
                ON.act(HN, String(LN))
              },
              children: [eN("smpShop:list"), " ", (0, dN.jsx)(NK, {
                amount: LN
              })]
            })]
          }, HN)
        }))
      })
    }
    const aK = (0, tN.memo)((function(NN) {
      let {
        itemKey: nN,
        item: eN,
        quantity: tN,
        pricePerItem: ON,
        tier: VN,
        selected: KN,
        onSelect: HN
      } = NN;
      return (0, dN.jsxs)("button", {
        type: "button",
        className: uN()("SmpInventorySlot", {
          SmpInventorySlotOn: KN
        }),
        title: eN,
        onClick: () => {
          HN(nN)
        },
        children: [(0, dN.jsx)(Au, {
          item: eN,
          amount: tN,
          tier: VN
        }), (0, dN.jsx)(NK, {
          amount: ON
        })]
      })
    }));

    function PK() {
      var NN;
      const {
        t: nN
      } = (0, HN.D)(), eN = ZK(), ON = null === (NN = eN.shopInfo[eN.categoryKey]) || void 0 === NN ? void 0 : NN.items, VN = LK(ON, "sell"), KN = BK(ON, "empty"), [FN, fN] = (0, tN.useState)(null), [rN, LN] = (0, tN.useState)({}), BN = VN.find((NN => {
        let {
          key: nN
        } = NN;
        return nN === FN
      }));
      return 0 === VN.length ? (0, dN.jsx)("div", {
        className: "SmpScreen",
        children: (0, dN.jsx)(eK, {
          title: KN ? (0, dN.jsx)(Uu.b, {
            text: KN.item.customTitle
          }) : nN("smpShop:nothingToSell"),
          children: KN && (0, dN.jsx)(Uu.b, {
            text: KN.item.description
          })
        })
      }) : (0, dN.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, dN.jsx)("div", {
          className: "SmpInventoryGrid",
          children: VN.map((NN => {
            var nN, eN;
            let {
              key: tN,
              item: ON,
              meta: VN
            } = NN;
            return (0, dN.jsx)(aK, {
              itemKey: tN,
              item: VN.item,
              quantity: VN.quantity,
              pricePerItem: VN.pricePerItem,
              tier: null !== (nN = null === (eN = ON.enchant) || void 0 === eN ? void 0 : eN.tier) && void 0 !== nN ? nN : null,
              selected: tN === FN,
              onSelect: fN
            }, tN)
          }))
        }), (0, dN.jsx)("div", {
          className: uN()("SmpSellBar", {
            SmpSellBarIdle: !BN
          }),
          children: BN ? (0, dN.jsx)(EK, {
            entry: BN,
            choice: JK(BN.item, rN[BN.key]),
            onChoose: NN => {
              LN({
                ...rN,
                [BN.key]: NN
              })
            }
          }) : (0, dN.jsx)("span", {
            className: "SmpMuted",
            children: nN("smpShop:tapToSell")
          })
        })]
      })
    }

    function EK(NN) {
      var nN, eN, tN, ON;
      let {
        entry: VN,
        choice: uN,
        onChoose: KN
      } = NN;
      const {
        t: FN
      } = (0, HN.D)(), rN = ZK(), {
        key: LN,
        item: BN,
        meta: jN
      } = VN, TN = RK("dropdown" === (null === (nN = BN.userInput) || void 0 === nN ? void 0 : nN.type) ? BN.userInput.dropdownOptions : []), hN = null === uN ? 0 : -(0, Mu.c)(BN, uN);
      return (0, dN.jsxs)(dN.Fragment, {
        children: [(0, dN.jsx)(Au, {
          item: jN.item,
          amount: jN.quantity,
          tier: null !== (eN = null === (tN = BN.enchant) || void 0 === tN ? void 0 : tN.tier) && void 0 !== eN ? eN : null
        }), (0, dN.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, dN.jsx)("b", {
            children: (0, dN.jsx)(Uu.b, {
              text: null !== (ON = BN.customTitle) && void 0 !== ON ? ON : jN.item
            })
          }), (0, dN.jsx)("small", {
            children: FN("smpShop:sellEach", {
              count: jN.quantity
            })
          })]
        }), (0, dN.jsx)(OK, {
          options: TN.map((NN => {
            let {
              label: nN,
              quantity: eN,
              isAll: tN
            } = NN;
            return {
              value: nN,
              label: tN ? FN("smpShop:all", {
                count: eN
              }) : String(eN)
            }
          })),
          value: uN,
          onChange: KN,
          ariaLabel: FN("smpShop:quantity")
        }), (0, dN.jsxs)(fN.t, {
          loading: rN.isPending(LN),
          disabled: null === uN,
          onClick: () => {
            rN.act(LN, uN)
          },
          children: [FN("smpShop:sellButton"), " ", (0, dN.jsx)(NK, {
            amount: hN
          })]
        })]
      })
    }
    var mK = eN(3753),
      WK = eN(2594),
      zK = eN(2528),
      qK = eN(3748);

    function AK(NN) {
      let {
        count: nN
      } = NN;
      const {
        t: eN
      } = (0, HN.D)(), tN = (0, RN.b)().userContext.getPlayerRanks().includes(PN.f.rank), ON = (0, zK.e)(), VN = tN ? mK.i : mK.e;
      return (0, dN.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [eN(nN > VN ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: nN,
          limit: VN
        }), !tN && ON && (0, dN.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, qK.p)("smpListings", "hyperLimit")
          },
          children: [(0, dN.jsx)(WK.e, {}), " ", eN("smpShop:hyperRankUpTo", {
            count: mK.i
          })]
        })]
      })
    }

    function NH() {
      var NN;
      const {
        t: nN
      } = (0, HN.D)(), eN = ZK(), tN = null === (NN = eN.shopInfo[eN.categoryKey]) || void 0 === NN ? void 0 : NN.items, ON = LK(tN, "collect"), VN = LK(tN, "myListing"), uN = (NN, nN) => eN.isPending(NN) || !1 === nN.canBuy;
      return (0, dN.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, dN.jsx)("h3", {
          className: "SmpSectionTitle",
          children: nN("smpShop:readyToCollect")
        }), ON.length > 0 ? (0, dN.jsx)("div", {
          className: "SmpList",
          children: ON.map((NN => {
            var tN, ON;
            let {
              key: VN,
              item: KN,
              meta: HN
            } = NN;
            return (0, dN.jsxs)("div", {
              className: "SmpRow",
              children: [(0, dN.jsx)(Au, {
                item: "sold" === HN.type ? "Gold Coin" : HN.item,
                amount: "sold" === HN.type ? 0 : HN.quantity,
                tier: null !== (tN = null === (ON = KN.enchant) || void 0 === ON ? void 0 : ON.tier) && void 0 !== tN ? tN : null
              }), (0, dN.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, dN.jsx)("b", {
                  children: (0, dN.jsx)(Uu.b, {
                    text: KN.customTitle
                  })
                }), (0, dN.jsx)("small", {
                  children: (0, dN.jsx)(Uu.b, {
                    text: KN.description
                  })
                })]
              }), (0, dN.jsx)(fN.m, {
                loading: uN(VN, KN),
                onClick: () => {
                  eN.act(VN)
                },
                children: nN("smpShop:collect")
              })]
            }, VN)
          }))
        }) : (0, dN.jsx)(eK, {
          title: nN("smpShop:nothingToCollect"),
          children: nN("smpShop:nothingToCollectHint")
        }), (0, dN.jsx)(AK, {
          count: VN.length
        }), VN.length > 0 ? (0, dN.jsx)("div", {
          className: "SmpList",
          children: VN.map((NN => {
            var tN, ON;
            let {
              key: VN,
              item: KN,
              meta: HN
            } = NN;
            return (0, dN.jsxs)("div", {
              className: "SmpRow",
              children: [(0, dN.jsx)(Au, {
                item: HN.item,
                amount: HN.quantity,
                tier: null !== (tN = null === (ON = KN.enchant) || void 0 === ON ? void 0 : ON.tier) && void 0 !== tN ? tN : null
              }), (0, dN.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, dN.jsx)("b", {
                  children: (0, dN.jsx)(Uu.b, {
                    text: KN.customTitle
                  })
                }), (0, dN.jsx)("small", {
                  children: nN("smpShop:timeLeft", {
                    time: hK(HN.expiresAt)
                  })
                })]
              }), (0, dN.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, dN.jsx)(NK, {
                  amount: HN.pricePerItem
                }), (0, dN.jsx)("small", {
                  children: nN("smpShop:each")
                })]
              }), (0, dN.jsx)(fN.T, {
                loading: uN(VN, KN),
                onClick: () => {
                  eN.act(VN)
                },
                children: nN("smpShop:cancel")
              })]
            }, VN)
          }))
        }) : (0, dN.jsx)(eK, {
          title: nN("smpShop:noActiveListings"),
          children: nN("smpShop:noActiveListingsHint")
        })]
      })
    }

    function nH(NN) {
      let {
        done: nN,
        of: eN
      } = NN;
      return (0, dN.jsx)("span", {
        className: "SmpProgress",
        children: (0, dN.jsx)("i", {
          style: {
            width: `${Math.min(100,nN/Math.max(1,eN)*100)}%`
          }
        })
      })
    }

    function eH(NN) {
      var nN, eN, tN;
      let {
        entry: ON,
        choice: VN,
        onChoose: uN
      } = NN;
      const {
        t: KN
      } = (0, HN.D)(), FN = ZK(), {
        key: rN,
        item: LN,
        meta: BN
      } = ON, jN = "dropdown" === (null === (nN = LN.userInput) || void 0 === nN ? void 0 : nN.type) ? LN.userInput.dropdownOptions : [], TN = !0 === BN.processing, hN = null !== BN.creator && (BN.owned > 0 || TN), RN = hN && BN.owned > 0 ? RK(jN) : [], XN = null === VN ? 0 : null !== (eN = null === (tN = RN.find((NN => NN.label === VN))) || void 0 === tN ? void 0 : tN.quantity) && void 0 !== eN ? eN : 0;
      return (0, dN.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, dN.jsx)(Au, {
          item: BN.item
        }), (0, dN.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, dN.jsx)("b", {
            children: (0, dN.jsx)(Uu.b, {
              text: LN.customTitle
            })
          }), (0, dN.jsxs)("small", {
            children: [(0, dN.jsx)(NK, {
              amount: BN.pricePerItem
            }), " ", KN("smpShop:each"), " \xb7", " ", null === BN.creator ? KN("smpShop:you") : (0, dN.jsx)(Uu.b, {
              text: [{
                entityName: BN.creator
              }]
            })]
          }), (0, dN.jsx)(nH, {
            done: BN.delivered,
            of: BN.wanted
          })]
        }), hN ? (0, dN.jsxs)(dN.Fragment, {
          children: [(0, dN.jsx)(OK, {
            options: RN.map((NN => {
              let {
                label: nN,
                quantity: eN,
                isAll: tN
              } = NN;
              return {
                value: nN,
                label: tN ? KN("smpShop:max", {
                  count: eN
                }) : String(eN)
              }
            })),
            value: VN,
            onChange: uN,
            ariaLabel: KN("smpShop:quantity")
          }), (0, dN.jsxs)(fN.t, {
            loading: FN.isPending(rN) || TN,
            disabled: null === VN,
            onClick: () => {
              FN.act(rN, VN)
            },
            children: [KN("smpShop:deliver"), " ", (0, dN.jsx)(NK, {
              amount: XN * BN.pricePerItem
            })]
          })]
        }) : (0, dN.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === BN.creator ? KN("smpShop:yourOrder") : KN("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function tH() {
      var NN;
      const {
        t: nN
      } = (0, HN.D)(), eN = ZK(), ON = null === (NN = eN.shopInfo[eN.categoryKey]) || void 0 === NN ? void 0 : NN.items, VN = BK(ON, "search"), uN = BK(ON, "creator"), KN = LK(ON, "order"), FN = BK(ON, "empty"), rN = cK(VN, KN.length > 0 || null !== FN), [LN, BN] = (0, tN.useState)(!1), [jN, TN] = (0, tN.useState)({});
      return (0, dN.jsx)(MK, {
        browser: rN,
        recentLabel: nN("smpShop:recentOrders"),
        action: (0, dN.jsx)(fN.t, {
          onClick: () => {
            BN((NN => !NN))
          },
          children: nN("smpShop:createOrder")
        }),
        above: LN && (0, dN.jsx)(QK, {
          mode: "order",
          creator: uN,
          catalogue: rN.catalogue,
          names: rN.names,
          searching: rN.loading,
          prices: [],
          onPickItem: rN.searchFor,
          onClose: () => {
            BN(!1)
          }
        }),
        onBack: () => {
          BN(!1)
        },
        summary: KN.length > 0 && nN(1 === KN.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: KN.length,
          price: zu(DK(KN, "max"))
        }),
        list: rN.loading ? (0, dN.jsx)(nK, {}) : KN.length > 0 ? (0, dN.jsx)(bK.d, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: jK,
          observerUpdateDeps: [KN.length],
          children: KN.map((NN => (0, dN.jsx)(eH, {
            entry: NN,
            choice: JK(NN.item, jN[NN.key]),
            onChoose: nN => {
              TN({
                ...jN,
                [NN.key]: nN
              })
            }
          }, NN.key)))
        }) : FN ? (0, dN.jsx)(tK, {
          entry: FN
        }) : (0, dN.jsx)(nK, {
          count: 3
        })
      })
    }

    function OH() {
      var NN;
      const {
        t: nN
      } = (0, HN.D)(), eN = ZK(), tN = LK(null === (NN = eN.shopInfo[eN.categoryKey]) || void 0 === NN ? void 0 : NN.items, "myOrder");
      return 0 === tN.length ? (0, dN.jsx)("div", {
        className: "SmpScreen",
        children: (0, dN.jsx)(eK, {
          title: nN("smpShop:noOrders"),
          children: nN("smpShop:noOrdersHint")
        })
      }) : (0, dN.jsx)("div", {
        className: "SmpScreen",
        children: (0, dN.jsx)("div", {
          className: "SmpList",
          children: tN.map((NN => {
            let {
              key: tN,
              item: ON,
              meta: VN
            } = NN;
            const uN = eN.isPending(tN) || !1 === ON.canBuy;
            return (0, dN.jsxs)("div", {
              className: "SmpRow",
              children: [(0, dN.jsx)(Au, {
                item: VN.item,
                amount: VN.collectable
              }), (0, dN.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, dN.jsx)("b", {
                  children: (0, dN.jsx)(Uu.b, {
                    text: ON.customTitle
                  })
                }), (0, dN.jsxs)("small", {
                  children: [(0, dN.jsx)(NK, {
                    amount: VN.pricePerItem
                  }), " ", nN("smpShop:each"), VN.collectable > 0 && ` \xb7 ${nN("smpShop:readyCount",{count:VN.collectable})}`]
                }), (0, dN.jsx)(nH, {
                  done: VN.delivered,
                  of: VN.wanted
                })]
              }), VN.collectable > 0 ? (0, dN.jsx)(fN.m, {
                loading: uN,
                onClick: () => {
                  eN.act(tN)
                },
                children: nN("smpShop:collectCount", {
                  count: VN.collectable
                })
              }) : (0, dN.jsx)(fN.T, {
                loading: uN,
                onClick: () => {
                  eN.act(tN)
                },
                children: nN("smpShop:cancel")
              })]
            }, tN)
          }))
        })
      })
    }
    const VH = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      uH = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function KH(NN, nN) {
      let eN = !1;
      const tN = {};
      for (const ON in NN) nN(ON, NN[ON]) ? tN[ON] = NN[ON] : eN = !0;
      return eN ? tN : NN
    }

    function HH(NN) {
      var nN, eN, ON, VN;
      const {
        show: FN,
        shopInfo: fN,
        selectedCategoryKey: rN
      } = NN, {
        t: LN
      } = (0, HN.D)(), BN = null !== rN && void 0 !== rN ? rN : "", jN = dK(fN, BN), TN = null === (nN = fN[BN]) || void 0 === nN ? void 0 : nN.items, hN = null !== jN, [RN, XN] = (0, tN.useState)({}), [YN, gN] = (0, tN.useState)([]), [JN, iN] = (0, tN.useState)(!1), [wN, ZN] = (0, tN.useState)(null), [, bN] = (0, tN.useState)(0), GN = (0, tN.useRef)(0), sN = (0, tN.useRef)({}), cN = (0, tN.useRef)({
        items: TN,
        pending: RN,
        shopInfo: fN,
        active: hN,
        show: FN,
        canAfford: NN.canAfford,
        buy: NN.buy
      });
      cN.current = {
        items: TN,
        pending: RN,
        shopInfo: fN,
        active: hN,
        show: FN,
        canAfford: NN.canAfford,
        buy: NN.buy
      };
      const oN = (0, tN.useCallback)((NN => {
        GN.current++;
        const nN = GN.current;
        gN((eN => [{
          id: nN,
          text: NN
        }, ...eN].slice(0, 8))), ZN(nN)
      }), []);
      (0, tN.useEffect)((() => {
        if (null === wN) return;
        const NN = setTimeout((() => {
          ZN(null)
        }), mu.e);
        return () => {
          clearTimeout(NN)
        }
      }), [wN]), (0, tN.useEffect)((() => {
        const nN = NN.message;
        if (!nN) return;
        const {
          shopInfo: eN,
          active: tN,
          items: ON
        } = cN.current, VN = null !== nN.categoryKey ? null !== dK(eN, nN.categoryKey) : tN;
        (VN || tN) && oN(nN.text), VN && XN((NN => KH(NN, (NN => {
          var nN, eN;
          return !VH.has(null === ON || void 0 === ON || null === (nN = ON[NN]) || void 0 === nN || null === (eN = nN.smp) || void 0 === eN ? void 0 : eN.kind)
        }))))
      }), [NN.message, oN]), (0, tN.useEffect)((() => {
        XN((NN => KH(NN, ((NN, nN) => iK(null === TN || void 0 === TN ? void 0 : TN[NN]) === nN.snapshot))))
      }), [fN, TN]);
      const yN = Object.keys(RN).length > 0;
      (0, tN.useEffect)((() => {
        if (!yN) return;
        const NN = setInterval((() => {
          const {
            pending: NN,
            items: nN,
            show: eN
          } = cN.current;
          if (!eN) return;
          bN((NN => NN + 1));
          const tN = Date.now(),
            ON = Object.keys(NN).filter((eN => tN - NN[eN].at >= 12e3 && iK(null === nN || void 0 === nN ? void 0 : nN[eN]) === NN[eN].snapshot));
          if (0 === ON.length) return;
          const VN = ON.some((eN => {
            var tN, ON;
            return "search" !== (null === nN || void 0 === nN || null === (tN = nN[eN]) || void 0 === tN || null === (ON = tN.smp) || void 0 === ON ? void 0 : ON.kind) || NN[eN].resend
          }));
          for (const uN of ON) sN.current[uN] = tN;
          XN((NN => KH(NN, (NN => !ON.includes(NN))))), VN && oN(LN("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(NN)
        }
      }), [yN]), (0, tN.useEffect)((() => {
        XN({})
      }), [BN]), (0, tN.useEffect)((() => {
        FN || iN(!1)
      }), [FN]);
      const CN = (0, tN.useCallback)((function(NN, nN) {
          let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: tN,
            pending: ON,
            canAfford: VN,
            buy: uN
          } = cN.current, KN = null === tN || void 0 === tN ? void 0 : tN[NN];
          if (!KN || NN in ON || !1 === KN.canBuy) return !1;
          if (!VN(KN, (0, Mu.c)(KN, nN))) return !1;
          uN(NN, KN, nN);
          const HN = {
            snapshot: iK(KN),
            at: Date.now(),
            resend: eN
          };
          return cN.current.pending = {
            ...cN.current.pending,
            [NN]: HN
          }, XN((nN => ({
            ...nN,
            [NN]: HN
          }))), !0
        }), []),
        MN = (0, tN.useMemo)((() => ({
          shopInfo: fN,
          categoryKey: BN,
          canAfford: NN.canAfford,
          isPending: NN => NN in RN,
          gaveUpAt: NN => {
            var nN;
            return null !== (nN = sN.current[NN]) && void 0 !== nN ? nN : 0
          },
          act: CN,
          notify: oN
        })), [fN, BN, NN.canAfford, RN, CN, oN]),
        DN = Math.min(...Object.values(RN).map((NN => NN.at))),
        pN = yN && Date.now() - DN > 1500,
        vN = YN.length > 1,
        IN = null !== (eN = null === (ON = fN[BN]) || void 0 === ON ? void 0 : ON.customTitle) && void 0 !== eN ? eN : BN,
        SN = null === (VN = fN[BN]) || void 0 === VN ? void 0 : VN.description;
      let kN = null;
      return "market" === jN ? kN = (0, dN.jsx)(lK, {}) : "sell" === jN ? kN = (0, dN.jsx)(PK, {}) : "collect" === jN ? kN = (0, dN.jsx)(NH, {}) : "orders" === jN ? kN = (0, dN.jsx)(tH, {}) : "myOrders" === jN && (kN = (0, dN.jsx)(OH, {})), (0, dN.jsx)(wK.Provider, {
        value: MN,
        children: (0, dN.jsx)("div", {
          className: "SmpShopHost",
          hidden: !hN,
          children: (0, dN.jsxs)("div", {
            className: "SmpShop",
            children: [(0, dN.jsx)("header", {
              className: "SmpHeader",
              children: (0, dN.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, dN.jsxs)("h2", {
                  children: [jN && (0, dN.jsx)(KN.d, {
                    name: uH[jN]
                  }), LN(IN)]
                }), SN && (0, dN.jsx)("p", {
                  children: (0, dN.jsx)(Uu.b, {
                    text: SN
                  })
                })]
              })
            }), (0, dN.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: FN && kN
            }), (0, dN.jsxs)("button", {
              type: "button",
              className: uN()("SmpStatus", {
                SmpStatusWaiting: yN,
                SmpStatusFresh: !yN && null !== wN,
                SmpStatusHasHistory: vN
              }),
              "aria-live": "polite",
              "aria-expanded": vN ? JN : void 0,
              onClick: () => {
                vN && iN((NN => !NN))
              },
              children: [yN ? (0, dN.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, dN.jsx)(VK, {}), LN(pN ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : YN[0] ? (0, dN.jsx)("span", {
                className: "SmpStatusText",
                children: (0, dN.jsx)(Uu.b, {
                  text: YN[0].text
                })
              }, YN[0].id) : (0, dN.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: LN("smpShop:ready")
              }), vN && (0, dN.jsx)("small", {
                children: LN("smpShop:recentMessages", {
                  count: YN.length
                })
              })]
            }), JN && vN && (0, dN.jsx)("div", {
              className: "SmpStatusHistory",
              children: YN.map((NN => (0, dN.jsx)("div", {
                children: (0, dN.jsx)(Uu.b, {
                  text: NN.text
                })
              }, NN.id)))
            })]
          })
        })
      })
    }
    var FH = eN(2468),
      fH = eN(37446);
    const rH = "\x1floadout";

    function dH(NN) {
      const nN = [];
      for (const eN in NN) {
        const tN = NN[eN].loadout;
        tN && nN.push({
          categoryKey: eN,
          config: tN
        })
      }
      return nN.sort(((NN, nN) => LH(NN.config) - LH(nN.config)))
    }

    function LH(NN) {
      return "gun" === NN.slot ? 0 : NN.tier
    }

    function BH(NN) {
      const nN = [];
      for (const eN of (0, mu.t)(NN)) NN[eN].loadout ? nN.includes(rH) || nN.push(rH) : nN.push(eN);
      return nN
    }

    function jH(NN, nN) {
      const eN = [];
      for (const tN in NN) {
        const ON = NN[tN].loadout;
        (null === ON || void 0 === ON ? void 0 : ON.kind) === nN && eN.push({
          key: tN,
          item: NN[tN],
          meta: ON
        })
      }
      return eN.sort(((NN, nN) => {
        const eN = hH(NN.meta) - hH(nN.meta);
        return 0 !== eN ? eN : NN.meta.free !== nN.meta.free ? NN.meta.free ? -1 : 1 : NN.key.localeCompare(nN.key)
      }))
    }
    const TH = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function hH(NN) {
      return "gun" === NN.kind ? TH.indexOf(NN.gunClass) : 0
    }
    const RH = ["damage", "fireRate", "accuracy"];

    function XH(NN, nN) {
      var eN, tN, ON;
      const VN = fH.b[NN];
      if (!VN) return null;
      const uN = {
        ...VN,
        ...nN
      };
      return {
        damage: uN.damage * (null !== (eN = uN.shotPelletCount) && void 0 !== eN ? eN : 1),
        fireRate: YH(uN.fireRate, null !== (tN = uN.burstCount) && void 0 !== tN ? tN : 1, null !== (ON = uN.burstDelay) && void 0 !== ON ? ON : 0),
        accuracy: -(uN.altInaccuracyStanding + uN.altInaccuracyFromShot),
        clipSize: uN.clipSize
      }
    }

    function YH(NN, nN, eN) {
      return 6e4 * nN / (6e4 / NN + (nN - 1) * eN)
    }

    function gH(NN, nN, eN, tN) {
      if ("accuracy" !== NN) return eN <= 0 ? 1 : nN / eN;
      const ON = Math.sqrt(-tN) - Math.sqrt(-eN);
      return ON <= 0 ? 1 : 1 - (Math.sqrt(-nN) - Math.sqrt(-eN)) / ON * .94
    }

    function JH(NN) {
      let {
        iconName: nN
      } = NN;
      return JN.gameBridge.lookup("isItemName", nN) ? (0, dN.jsx)(vu.e, {
        itemName: nN,
        amount: 1
      }) : (0, dN.jsx)(KN.d, {
        name: nN,
        className: "2x"
      })
    }

    function iH(NN) {
      let {
        currency: nN,
        className: eN,
        iconRef: tN
      } = NN;
      return (0, dN.jsx)("span", {
        ref: tN,
        className: eN,
        style: {
          color: nN.iconColour
        },
        children: (0, dN.jsx)(JH, {
          iconName: nN.icon
        })
      })
    }
    const wH = {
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

    function ZH(NN) {
      let {
        entry: nN,
        stats: eN,
        bars: tN,
        compared: ON,
        buy: VN,
        canAfford: FN,
        currency: fN
      } = NN;
      const {
        t: rN
      } = (0, HN.D)(), {
        meta: LN
      } = nN;
      return (0, dN.jsxs)("div", {
        className: uN()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: LN.equipped,
          LoadoutCardLocked: !LN.unlocked
        }),
        children: [!LN.unlocked && (0, dN.jsx)(KN.d, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, dN.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, dN.jsx)(vu.e, {
            itemName: LN.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, dN.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, dN.jsx)("b", {
            children: nN.key
          }), (0, dN.jsxs)("small", {
            children: [rN(wH[LN.gunClass]), eN && (0, dN.jsxs)(dN.Fragment, {
              children: [" \xb7 ", rN("loadoutShop:rounds", {
                count: eN.clipSize
              })]
            })]
          })]
        }), eN && tN && (0, dN.jsx)("div", {
          className: "LoadoutStats",
          children: RH.map((NN => {
            const nN = ON ? function(NN, nN) {
              const eN = Math.max(Math.abs(NN), Math.abs(nN), 1);
              return Math.abs(NN - nN) / eN < .05 ? null : NN > nN ? "better" : "worse"
            }(eN[NN], ON[NN]) : null;
            return (0, dN.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, dN.jsx)("span", {
                children: rN(`loadoutShop:${NN}`)
              }), (0, dN.jsx)("div", {
                className: "LoadoutBar",
                children: (0, dN.jsx)("i", {
                  className: uN()({
                    LoadoutBarBetter: "better" === nN,
                    LoadoutBarWorse: "worse" === nN
                  }),
                  style: {
                    width: 100 * tN[NN] + "%"
                  }
                })
              })]
            }, NN)
          }))
        }), (0, dN.jsx)(GH, {
          entry: nN,
          buy: VN,
          canAfford: FN,
          currency: fN
        })]
      })
    }

    function bH(NN) {
      let {
        entry: nN,
        buy: eN,
        canAfford: tN,
        currency: ON
      } = NN;
      const {
        meta: VN
      } = nN;
      return (0, dN.jsxs)("div", {
        className: uN()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: VN.equipped,
          LoadoutCardLocked: !VN.unlocked
        }),
        children: [!VN.unlocked && (0, dN.jsx)(KN.d, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, dN.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, dN.jsx)(KN.d, {
            name: VN.icon
          })
        }), (0, dN.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, dN.jsx)("b", {
            children: nN.key
          }), (0, dN.jsx)("small", {
            children: VN.description
          })]
        }), (0, dN.jsx)(GH, {
          entry: nN,
          buy: eN,
          canAfford: tN,
          currency: ON
        })]
      })
    }

    function GH(NN) {
      let {
        entry: nN,
        buy: eN,
        canAfford: tN,
        currency: ON
      } = NN;
      const {
        t: VN
      } = (0, HN.D)(), {
        meta: FN,
        item: rN
      } = nN, LN = () => {
        eN(nN.key, rN)
      };
      return (0, dN.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [FN.equipped && (0, dN.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, dN.jsx)(KN.d, {
            name: "check"
          }), VN("loadoutShop:equipped")]
        }), FN.unlocked && !FN.equipped && (0, dN.jsxs)(dN.Fragment, {
          children: [(0, dN.jsx)("span", {
            className: "LoadoutCardState",
            children: FN.free ? VN("loadoutShop:free") : VN("loadoutShop:owned")
          }), (0, dN.jsx)(fN.f, {
            className: "LoadoutCardButton",
            disabled: !tN,
            onClick: LN,
            children: VN("loadoutShop:equip")
          })]
        }), !FN.unlocked && (0, dN.jsxs)(dN.Fragment, {
          children: [(0, dN.jsxs)("span", {
            className: uN()("LoadoutPrice", {
              LoadoutPriceShort: !tN
            }),
            children: [ON && (0, dN.jsx)(iH, {
              currency: ON,
              className: "LoadoutPriceIcon"
            }), rN.cost]
          }), (0, dN.jsx)(fN.m, {
            className: "LoadoutCardButton",
            disabled: !tN,
            onClick: LN,
            children: VN("loadoutShop:unlock")
          })]
        })]
      })
    }

    function sH(NN) {
      let {
        shopInfo: nN,
        selectedCategoryKey: eN,
        selectCategory: ON,
        buy: VN,
        canAfford: uN,
        currencyAmounts: KN
      } = NN;
      const {
        t: FN
      } = (0, HN.D)(), fN = dH(nN), {
        loadout: rN,
        items: LN
      } = nN[eN], BN = NN => uN(NN, (0, Mu.c)(NN, null)), jN = {
        buy: (NN, nN) => {
          BN(nN) && VN(NN, nN)
        },
        affordable: BN,
        currencyAmounts: KN
      };
      return (0, dN.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, dN.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, dN.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, dN.jsx)("h2", {
              children: FN("loadoutShop:title")
            }), (0, dN.jsx)("p", {
              children: FN("loadoutShop:subtitle")
            })]
          }), (0, dN.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: fN.map((NN => {
              var VN, uN;
              const {
                config: HN
              } = NN;
              return (0, dN.jsxs)(tN.Fragment, {
                children: ["perk" === HN.slot && (0, dN.jsx)(oH, {
                  points: HN.points,
                  reached: (null !== (VN = null === KN || void 0 === KN || null === (uN = KN[HN.pointsCurrency]) || void 0 === uN ? void 0 : uN.amount) && void 0 !== VN ? VN : 0) >= HN.points
                }), (0, dN.jsx)(yH, {
                  slot: NN,
                  items: nN[NN.categoryKey].items,
                  selected: NN.categoryKey === eN,
                  onClick: () => {
                    ON(NN.categoryKey)
                  }
                })]
              }, NN.categoryKey)
            }))
          }), (0, dN.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === rN || void 0 === rN ? void 0 : rN.slot) && (0, dN.jsx)(MH, {
              items: LN,
              ...jN
            }), "perk" === (null === rN || void 0 === rN ? void 0 : rN.slot) && (0, dN.jsxs)(dN.Fragment, {
              children: [(0, dN.jsx)("p", {
                className: "LoadoutPickerNote",
                children: FN("loadoutShop:tierPicker", {
                  tier: rN.tier,
                  points: rN.points
                })
              }), (0, dN.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: jH(LN, "perk").map((NN => (0, dN.jsx)(bH, {
                  entry: NN,
                  buy: jN.buy,
                  canAfford: BN(NN.item),
                  currency: cH(KN, NN.item)
                }, NN.key)))
              })]
            })]
          })]
        })
      })
    }

    function cH(NN, nN) {
      return nN.currency ? null === NN || void 0 === NN ? void 0 : NN[nN.currency] : void 0
    }

    function oH(NN) {
      let {
        points: nN,
        reached: eN
      } = NN;
      const {
        t: tN
      } = (0, HN.D)();
      return (0, dN.jsxs)("div", {
        className: uN()("LoadoutStep", {
          LoadoutStepReached: eN
        }),
        title: tN("loadoutShop:pointsTooltip", {
          points: nN
        }),
        children: [(0, dN.jsx)(KN.d, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, dN.jsxs)("span", {
          children: [eN && (0, dN.jsx)(KN.d, {
            name: "check"
          }), tN("loadoutShop:points", {
            points: nN
          })]
        })]
      })
    }

    function yH(NN) {
      let {
        slot: nN,
        items: eN,
        selected: tN,
        onClick: ON
      } = NN;
      const {
        t: VN
      } = (0, HN.D)(), {
        config: FN
      } = nN, fN = "gun" === FN.slot ? CH(jH(eN, "gun")) : CH(jH(eN, "perk")), rN = "gun" === FN.slot ? VN("loadoutShop:gun") : VN("loadoutShop:tier", {
        tier: FN.tier
      });
      return (0, dN.jsxs)("button", {
        type: "button",
        className: uN()("LoadoutSlot", {
          LoadoutSlotSelected: tN,
          LoadoutSlotEmpty: !fN
        }),
        "data-pad-tab": !0,
        "data-pad-selected": tN ? "true" : void 0,
        "aria-pressed": tN,
        onClick: ON,
        children: [(0, dN.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === fN || void 0 === fN ? void 0 : fN.meta.kind) && (0, dN.jsx)(vu.e, {
            itemName: fN.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === fN || void 0 === fN ? void 0 : fN.meta.kind) && (0, dN.jsx)(KN.d, {
            name: fN.meta.icon
          }), !fN && (0, dN.jsx)(KN.d, {
            name: "plus"
          })]
        }), (0, dN.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, dN.jsx)("small", {
            children: rN
          }), (0, dN.jsx)("b", {
            children: fN ? fN.key : VN("gun" === FN.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function CH(NN) {
      var nN;
      return null !== (nN = NN.find((NN => NN.meta.equipped))) && void 0 !== nN ? nN : null
    }

    function MH(NN) {
      let {
        items: nN,
        buy: eN,
        affordable: tN,
        currencyAmounts: ON
      } = NN;
      const {
        t: VN
      } = (0, HN.D)(), uN = jH(nN, "gun"), KN = CH(uN), FN = {};
      for (const {
          meta: HN
        }
        of uN) {
        const NN = FH.e.get(`${HN.gun}GunStats`),
          nN = XH(HN.gun, NN);
        nN && (FN[HN.gun] = nN)
      }
      const fN = function(NN) {
          const nN = {},
            eN = {};
          for (const ON of RH) {
            nN[ON] = -1 / 0, eN[ON] = 1 / 0;
            for (const tN in NN) nN[ON] = Math.max(nN[ON], NN[tN][ON]), eN[ON] = Math.min(eN[ON], NN[tN][ON])
          }
          const tN = {};
          for (const ON in NN) {
            tN[ON] = {};
            for (const VN of RH) tN[ON][VN] = Math.max(.06, gH(VN, NN[ON][VN], nN[VN], eN[VN]))
          }
          return tN
        }(FN),
        rN = KN ? FN[KN.meta.gun] : void 0,
        [LN, BN] = VN("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, dN.jsxs)(dN.Fragment, {
        children: [KN && (0, dN.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [LN, (0, dN.jsx)("b", {
            className: "LoadoutGold",
            children: KN.key
          }), BN]
        }), (0, dN.jsx)("div", {
          className: "LoadoutGunGrid",
          children: uN.map((NN => (0, dN.jsx)(ZH, {
            entry: NN,
            stats: FN[NN.meta.gun],
            bars: fN[NN.meta.gun],
            compared: NN.meta.equipped ? void 0 : rN,
            buy: eN,
            canAfford: tN(NN.item),
            currency: cH(ON, NN.item)
          }, NN.key)))
        })]
      })
    }
    var DH = eN(2152);
    const pH = (0, tN.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var vH = eN(5881),
      IH = eN(37449);

    function SH(NN, nN, eN) {
      const tN = NN.filter((NN => NN !== nN));
      return tN.splice(eN, 0, nN), tN
    }

    function kH(NN, nN) {
      return NN.length === nN.length && NN.every(((NN, eN) => NN === nN[eN]))
    }
    var UH = eN(37453);

    function QH(NN) {
      let {
        count: nN,
        max: eN,
        canReset: ON,
        onReset: VN,
        onDone: FN
      } = NN;
      const {
        t: fN
      } = (0, HN.D)(), [rN, LN] = (0, tN.useState)(!1);
      return (0, tN.useEffect)((() => {
        if (!rN) return;
        const NN = window.setTimeout((() => {
          LN(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(NN)
        }
      }), [rN]), (0, dN.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, dN.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: fN("bedwarsShop:editing")
        }), (0, dN.jsxs)("span", {
          className: uN()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: nN >= eN
          }),
          title: fN("bedwarsShop:pinnedCount", {
            pinned: nN,
            max: eN
          }),
          children: [(0, dN.jsx)(KN.d, {
            name: "thumbs-up"
          }), nN, "/", eN]
        }), (0, dN.jsxs)("button", {
          type: "button",
          className: uN()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: rN
          }),
          disabled: !ON,
          "aria-label": fN("bedwarsShop:resetQuickBuy"),
          title: fN("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            rN ? (LN(!1), VN()) : LN(!0)
          },
          children: [(0, dN.jsx)(KN.d, {
            name: "rotate-left"
          }), rN && fN("bedwarsShop:resetConfirm")]
        }), (0, dN.jsxs)("button", {
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: FN,
          children: [(0, dN.jsx)(KN.d, {
            name: "check"
          }), fN("bedwarsShop:done")]
        })]
      })
    }
    var lH = eN(37459);

    function xH(NN) {
      let {
        item: nN,
        state: eN,
        currency: tN
      } = NN;
      const {
        t: ON
      } = (0, HN.D)();
      if ("done" === eN || "lost" === eN) {
        var VN;
        const NN = null === (VN = nN.bedwars) || void 0 === VN ? void 0 : VN.tiers,
          tN = void 0 !== NN && NN.owned >= NN.total;
        return (0, dN.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, dN.jsx)(KN.d, {
            name: "done" === eN ? "check" : "xmark"
          }), tN && ON("bedwarsShop:max"), !tN && nN.buyButtonText && (0, dN.jsx)(Uu.b, {
            text: nN.buyButtonText
          })]
        })
      }
      return (0, dN.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [tN && (0, dN.jsx)(iH, {
          currency: tN,
          className: "BedwarsTilePriceIcon"
        }), (0, dN.jsx)("b", {
          children: (0, Mu.c)(nN, null)
        }), "short" === eN && (0, dN.jsx)(KN.d, {
          name: "lock"
        })]
      })
    }

    function aH(NN) {
      var nN;
      let {
        item: eN
      } = NN;
      return (0, dN.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, dN.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [eN.image && (0, dN.jsx)(Su, {
            item: eN
          }), (null !== (nN = eN.amount) && void 0 !== nN ? nN : 0) > 1 && (0, dN.jsx)("b", {
            className: "BedwarsTileAmount",
            children: eN.amount
          })]
        })
      })
    }

    function PH(NN) {
      var nN, eN, ON, VN, FN;
      let {
        itemKey: fN,
        keyCode: rN,
        touch: LN,
        item: BN,
        state: jN,
        currency: TN,
        waiting: hN,
        actions: RN
      } = NN;
      const {
        t: XN
      } = (0, HN.D)(), YN = (0, tN.useRef)(null), gN = (0, tN.useRef)({
        itemKey: fN,
        state: jN,
        actions: RN
      });
      gN.current = {
        itemKey: fN,
        state: jN,
        actions: RN
      };
      const JN = (0, tN.useRef)(null),
        iN = (0, tN.useRef)(0),
        wN = (0, tN.useRef)(0),
        ZN = (0, tN.useRef)(null),
        bN = (0, tN.useRef)(!1),
        GN = !0 === (null === (nN = BN.bedwars) || void 0 === nN ? void 0 : nN.stackable),
        sN = null === (eN = BN.bedwars) || void 0 === eN ? void 0 : eN.board,
        cN = () => {
          var NN, nN;
          window.clearTimeout(iN.current), window.clearInterval(wN.current), null === (NN = ZN.current) || void 0 === NN || NN.abort(), ZN.current = null, JN.current = null, null === (nN = YN.current) || void 0 === nN || nN.classList.remove("BedwarsTileHolding")
        };
      (0, tN.useEffect)((() => cN), []);
      return (0, dN.jsxs)("button", {
        ref: YN,
        type: "button",
        className: uN()("BedwarsTile", `BedwarsTile-${jN}`),
        "data-key-code": null !== rN && void 0 !== rN ? rN : void 0,
        "aria-disabled": "done" === jN || "lost" === jN || void 0,
        "data-pad-repeat": null !== (ON = (0, au.c)(BN)) && void 0 !== ON ? ON : void 0,
        "data-pad-repeat-wait": hN || void 0,
        onPointerDown: NN => {
          if (NN.button > 0 || (0, xu.r)(NN.nativeEvent)) return;
          cN(), bN.current = !1, JN.current = {
            x: NN.clientX,
            y: NN.clientY
          };
          const nN = "mouse" !== NN.pointerType;
          iN.current = window.setTimeout((() => {
            (NN => {
              const nN = YN.current;
              if (!JN.current || !nN) return;
              const eN = GN && "buy" === gN.current.state;
              if ((eN || NN) && (bN.current = !0, NN && gN.current.actions.showTip(gN.current.itemKey, nN), eN && gN.current.actions.attempt(gN.current.itemKey, nN, !1))) {
                nN.classList.add("BedwarsTileHolding");
                const NN = new AbortController;
                window.addEventListener("pointerdown", cN, {
                  capture: !0,
                  signal: NN.signal
                }), window.addEventListener("blur", cN, {
                  signal: NN.signal
                }), document.addEventListener("visibilitychange", cN, {
                  signal: NN.signal
                }), ZN.current = NN;
                let eN = 0;
                wN.current = window.setInterval((() => {
                  (++eN > 16 || !gN.current.actions.attempt(gN.current.itemKey, nN, !0)) && cN()
                }), 250)
              }
            })(nN)
          }), 380)
        },
        onPointerMove: NN => {
          const nN = JN.current;
          !nN || bN.current || (0, su.c)(nN, NN) || window.clearTimeout(iN.current)
        },
        onPointerUp: cN,
        onPointerCancel: cN,
        onPointerLeave: NN => {
          cN(), "mouse" === NN.pointerType && RN.showTip(null, null)
        },
        onPointerEnter: NN => {
          "mouse" === NN.pointerType && YN.current && RN.showTip(fN, YN.current)
        },
        onContextMenu: NN => {
          NN.preventDefault()
        },
        onClick: NN => {
          const nN = bN.current && NN.detail > 0;
          NN.detail > 0 && (bN.current = !1), nN || YN.current && RN.attempt(fN, YN.current, !1)
        },
        children: [(rN || LN || BN.badge) && (0, dN.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [rN && (0, dN.jsx)(XO.b, {
            keyCode: rN,
            padHidesKey: !0
          }), LN && (0, dN.jsx)("span", {
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: NN => {
              NN.stopPropagation()
            },
            onClick: NN => {
              NN.stopPropagation(), RN.showTip(fN, YN.current)
            },
            children: (0, dN.jsx)(KN.d, {
              name: "circle-info"
            })
          }), BN.badge && (0, dN.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, dN.jsx)(Uu.b, {
              text: BN.badge.text
            })
          })]
        }), (null === (VN = BN.bedwars) || void 0 === VN ? void 0 : VN.tiers) && (0, dN.jsx)(lH.d, {
          owned: BN.bedwars.tiers.owned,
          total: BN.bedwars.tiers.total
        }), (0, dN.jsx)(aH, {
          item: BN
        }), (0, dN.jsxs)("span", {
          className: "BedwarsTileName",
          children: [sN && XN(`bedwarsShop:${sN}`), !sN && (0, dN.jsx)(Uu.b, {
            text: null !== (FN = BN.customTitle) && void 0 !== FN ? FN : fN
          })]
        }), sN && (0, dN.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, dN.jsx)(Uu.b, {
            text: BN.description
          })
        }), (0, dN.jsx)(xH, {
          item: BN,
          state: jN,
          currency: TN
        })]
      })
    }

    function EH(NN) {
      NN.animate([{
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

    function mH(NN) {
      var nN, eN;
      let {
        itemKey: tN,
        item: ON,
        className: VN,
        corner: KN,
        extra: HN,
        bar: FN,
        ...fN
      } = NN;
      return (0, dN.jsxs)("button", {
        type: "button",
        className: uN()("BedwarsTile", "BedwarsEditTile", VN),
        onContextMenu: NN => {
          NN.preventDefault()
        },
        ...fN,
        children: [(0, dN.jsx)("span", {
          className: "BedwarsTileCorner",
          children: KN
        }), HN, (null === (nN = ON.bedwars) || void 0 === nN ? void 0 : nN.tiers) && (0, dN.jsx)(lH.d, {
          owned: ON.bedwars.tiers.owned,
          total: ON.bedwars.tiers.total
        }), (0, dN.jsx)(aH, {
          item: ON
        }), (0, dN.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, dN.jsx)(Uu.b, {
            text: null !== (eN = ON.customTitle) && void 0 !== eN ? eN : tN
          })
        }), FN]
      })
    }

    function WH(NN) {
      let {
        shopInfo: nN,
        categoryKey: eN,
        editable: ON,
        draft: VN,
        setDraft: FN,
        touch: fN,
        tileStateOf: rN,
        currencyOf: LN,
        keyCodes: BN
      } = NN;
      const {
        t: jN
      } = (0, HN.D)(), TN = ON.maxPins, [hN, RN] = (0, tN.useState)(null), XN = null !== hN && VN.includes(hN) ? hN : null, YN = function(NN) {
        const [nN, eN] = (0, tN.useState)(null), ON = (0, tN.useRef)(null), VN = (0, tN.useRef)(null), uN = (0, tN.useRef)(!1), KN = (0, tN.useRef)(NN);
        return KN.current = NN, (0, tN.useEffect)((() => () => {
          var NN;
          null === (NN = VN.current) || void 0 === NN || NN.abort()
        }), []), {
          dragging: nN,
          ghostRef: ON,
          onPointerDown: (NN, nN) => {
            var tN;
            if (uN.current = !1, nN.button > 0 || (0, xu.r)(nN.nativeEvent)) return;
            null === (tN = VN.current) || void 0 === tN || tN.abort();
            const HN = new AbortController;
            VN.current = HN;
            const FN = {
                x: nN.clientX,
                y: nN.clientY
              },
              fN = nN.pointerId;
            let rN = !1;
            window.addEventListener("pointermove", (nN => {
              if (nN.pointerId !== fN || !rN && (0, su.c)(FN, nN)) return;
              rN || (rN = !0, eN({
                pin: NN,
                x: nN.clientX,
                y: nN.clientY
              }));
              const tN = ON.current;
              tN && (tN.style.left = `${nN.clientX}px`, tN.style.top = `${nN.clientY}px`), KN.current(NN, nN.clientX, nN.clientY)
            }), {
              signal: HN.signal
            });
            const dN = NN => {
              NN.pointerId === fN && (HN.abort(), rN && (uN.current = !0, eN(null)))
            };
            window.addEventListener("pointerup", dN, {
              signal: HN.signal
            }), window.addEventListener("pointercancel", dN, {
              signal: HN.signal
            })
          },
          endsDrag: () => {
            const NN = uN.current;
            return uN.current = !1, NN
          }
        }
      }(((NN, nN, eN) => {
        var tN;
        const ON = null === (tN = document.elementFromPoint(nN, eN)) || void 0 === tN ? void 0 : tN.closest("[data-qb-slot]"),
          uN = ON ? Math.min(Number(ON.dataset.qbSlot), VN.length - 1) : -1; - 1 !== uN && VN[uN] !== NN && FN(SH(VN, NN, uN))
      })), gN = nN[eN].items;
      if (eN !== ON.categoryKey) return (0, dN.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, IH.u)(gN).map((NN => {
          var nN;
          const eN = gN[NN],
            tN = null === (nN = eN.bedwars) || void 0 === nN ? void 0 : nN.pin,
            ON = void 0 !== tN && VN.includes(tN);
          return (0, dN.jsx)(mH, {
            itemKey: NN,
            item: eN,
            className: uN()({
              BedwarsEditTilePinned: ON,
              BedwarsEditTileOff: void 0 === tN || !ON && VN.length >= TN
            }),
            "aria-disabled": void 0 === tN || void 0,
            "aria-pressed": ON,
            corner: null,
            bar: (0, dN.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, dN.jsx)(KN.d, {
                name: ON ? "check" : "plus"
              }), jN(ON ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: NN => {
              const nN = void 0 === tN ? null : function(NN, nN, eN) {
                return NN.includes(nN) ? NN.filter((NN => NN !== nN)) : NN.length < eN ? [...NN, nN] : null
              }(VN, tN, TN);
              nN ? FN(nN) : EH(NN.currentTarget)
            }
          }, NN)
        }))
      });
      const JN = function(NN) {
          const nN = new Map;
          for (const {
              categoryKey: tN,
              tab: ON
            }
            of(0, IH.g)(NN)) {
            if (null === ON || "quickBuy" === ON) continue;
            const VN = NN[tN].items;
            for (const NN in VN) {
              var eN;
              const ON = null === (eN = VN[NN].bedwars) || void 0 === eN ? void 0 : eN.pin;
              void 0 === ON || nN.has(ON) || nN.set(ON, {
                categoryKey: tN,
                itemKey: NN
              })
            }
          }
          return nN
        }(nN),
        iN = VN.flatMap((NN => {
          const eN = JN.get(NN);
          return eN ? [{
            pin: NN,
            ...eN,
            item: nN[eN.categoryKey].items[eN.itemKey]
          }] : []
        })),
        wN = function(NN) {
          return (0, IH.u)(NN).filter((nN => {
            var eN;
            return void 0 === (null === (eN = NN[nN].bedwars) || void 0 === eN ? void 0 : eN.pin)
          }))
        }(gN),
        ZN = Math.max(0, TN - iN.length),
        bN = YN.dragging && JN.get(YN.dragging.pin),
        GN = NN => {
          null !== XN && FN(SH(VN, XN, Math.min(NN, VN.length - 1))), RN(null)
        };
      return (0, dN.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [iN.map(((NN, nN) => {
          var eN, tN;
          let {
            pin: ON,
            itemKey: HN,
            item: TN
          } = NN;
          const hN = fN ? null : null !== (eN = BN[nN]) && void 0 !== eN ? eN : null;
          return (0, dN.jsx)(mH, {
            itemKey: HN,
            item: TN,
            className: uN()("BedwarsEditTileMovable", `BedwarsTile-${rN(TN)}`, {
              BedwarsEditTileSelected: XN === ON,
              BedwarsEditTileDragging: (null === (tN = YN.dragging) || void 0 === tN ? void 0 : tN.pin) === ON
            }),
            "data-qb-slot": nN,
            "data-pad-key": `quickBuy-${ON}`,
            "aria-pressed": XN === ON,
            corner: (0, dN.jsxs)(dN.Fragment, {
              children: [hN && (0, dN.jsx)(XO.b, {
                keyCode: hN,
                padHidesKey: !0
              }), fN && (0, dN.jsx)(KN.d, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, dN.jsx)("span", {
              className: "BedwarsEditRemove",
              "aria-label": jN("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: NN => {
                NN.stopPropagation()
              },
              onClick: NN => {
                NN.stopPropagation(), RN(null), FN(VN.filter((NN => NN !== ON)))
              },
              children: (0, dN.jsx)(KN.d, {
                name: "xmark"
              })
            }),
            bar: (0, dN.jsx)(xH, {
              item: TN,
              state: rN(TN),
              currency: LN(TN)
            }),
            onPointerDown: NN => {
              YN.onPointerDown(ON, NN)
            },
            onClick: () => {
              YN.endsDrag() || (null === XN || XN === ON ? RN(XN === ON ? null : ON) : GN(nN))
            }
          }, ON)
        })), wN.map(((NN, nN) => {
          var eN;
          const tN = gN[NN],
            ON = fN ? null : null !== (eN = BN[iN.length + nN]) && void 0 !== eN ? eN : null;
          return (0, dN.jsx)(mH, {
            itemKey: NN,
            item: tN,
            className: uN()("BedwarsEditTileLocked", `BedwarsTile-${rN(tN)}`),
            "data-qb-slot": iN.length + nN,
            title: jN("bedwarsShop:luckyLocked"),
            corner: (0, dN.jsxs)(dN.Fragment, {
              children: [ON && (0, dN.jsx)(XO.b, {
                keyCode: ON,
                padHidesKey: !0
              }), tN.badge && (0, dN.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, dN.jsx)(Uu.b, {
                  text: tN.badge.text
                })
              })]
            }),
            extra: (0, dN.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, dN.jsx)(KN.d, {
                name: "lock"
              })
            }),
            bar: (0, dN.jsx)(xH, {
              item: tN,
              state: rN(tN),
              currency: LN(tN)
            }),
            onClick: NN => {
              null === XN ? EH(NN.currentTarget) : GN(VN.length - 1)
            }
          }, NN)
        })), Array.from({
          length: ZN
        }, ((NN, nN) => (0, dN.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": iN.length + wN.length + nN,
          children: (0, dN.jsx)(KN.d, {
            name: "plus"
          })
        }, nN))), YN.dragging && bN && (0, dN.jsx)("span", {
          ref: YN.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: YN.dragging.x,
            top: YN.dragging.y
          },
          children: (0, dN.jsx)(Su, {
            item: nN[bN.categoryKey].items[bN.itemKey]
          })
        })]
      })
    }
    var zH = eN(2473);
    const qH = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up"
      },
      AH = new Map([
        [zH.h, "shield-halved"],
        [zH.i, "gavel"],
        [zH.m, "hammer"]
      ]);

    function NF(NN) {
      let {
        tabs: nN,
        labels: eN,
        named: tN,
        selectedCategoryKey: ON,
        selectCategory: VN,
        quickBuyDot: fN,
        disabled: rN,
        editKey: LN,
        manageLobby: BN
      } = NN;
      const {
        t: jN
      } = (0, HN.D)();
      return (0, dN.jsxs)("nav", {
        className: uN()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: tN
        }),
        "data-pad-tabs": "2",
        children: [nN.map(((NN, nN) => {
          var HN;
          const {
            categoryKey: LN,
            tab: BN
          } = NN, jN = LN === ON, TN = eN[nN];
          return (0, dN.jsxs)("button", {
            type: "button",
            className: uN()("BedwarsShopTab", {
              BedwarsShopTabSelected: jN
            }),
            "aria-label": tN ? void 0 : TN,
            title: tN ? void 0 : TN,
            "aria-pressed": jN,
            disabled: rN(NN),
            "data-pad-tab": !0,
            "data-pad-selected": jN ? "true" : void 0,
            "data-pad-default-focus": jN && (0, au.g)(LN) || void 0,
            onClick: () => {
              VN(LN)
            },
            children: [(0, dN.jsx)(KN.d, {
              name: null === BN ? null !== (HN = AH.get(LN)) && void 0 !== HN ? HN : "list" : qH[BN]
            }), tN && (0, dN.jsx)("span", {
              className: "BedwarsShopTabName",
              children: TN
            }), "quickBuy" === BN && !jN && fN && (0, dN.jsx)(FN.c, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, LN)
        })), LN && (0, dN.jsx)("button", {
          type: "button",
          className: uN()("BedwarsShopTab", {
            BedwarsShopTabSelected: LN.editing
          }),
          "aria-label": jN(LN.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: jN(LN.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": LN.editing,
          disabled: LN.disabled,
          onClick: LN.toggle,
          children: (0, dN.jsx)(KN.d, {
            name: LN.editing ? "check" : "pen"
          })
        }), BN && (0, dN.jsx)("button", {
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": jN("lobbyManageEntry:manageLobby"),
          title: jN("lobbyManageEntry:manageLobby"),
          onClick: BN,
          "data-pad-destructive": !0,
          children: (0, dN.jsx)(KN.d, {
            name: "users-gear"
          })
        })]
      })
    }

    function nF(NN) {
      var nN;
      const eN = function(NN) {
          var nN;
          const eN = (0, IH.g)(NN).find((NN => {
              let {
                tab: nN
              } = NN;
              return "quickBuy" === nN
            })),
            tN = eN && (null === (nN = NN[eN.categoryKey].bedwars) || void 0 === nN ? void 0 : nN.quickBuy);
          return eN && tN ? {
            categoryKey: eN.categoryKey,
            ...tN
          } : null
        }(NN),
        [ON, VN] = (0, tN.useState)(null),
        uN = (0, tN.useRef)(ON);
      uN.current = ON;
      const KN = null === eN || void 0 === eN ? void 0 : eN.pins,
        HN = (0, tN.useRef)(KN);
      HN.current = KN;
      const [FN, fN] = (0, tN.useState)(null), rN = () => {
        var NN;
        const nN = uN.current;
        if (!nN) return null;
        const eN = null !== (NN = HN.current) && void 0 !== NN ? NN : nN.from;
        return kH(nN.pins, nN.from) || kH(nN.pins, eN) ? null : (JN.gameBridge.send("saveBedwarsQuickBuy", {
          pins: nN.pins
        }), eN)
      }, dN = () => {
        const NN = rN();
        NN && fN(NN), VN(null)
      }, LN = null !== eN;
      (0, tN.useEffect)((() => {
        !LN && uN.current && dN()
      }), [LN]), (0, tN.useEffect)((() => () => {
        rN()
      }), []);
      const BN = null !== FN && void 0 !== KN && kH(KN, FN);
      return FN && !BN && fN(null), {
        editable: eN,
        saving: BN,
        draft: null !== (nN = null === ON || void 0 === ON ? void 0 : ON.pins) && void 0 !== nN ? nN : null,
        setDraft: NN => {
          VN((nN => nN && {
            from: nN.from,
            pins: NN
          }))
        },
        start: () => {
          eN && VN({
            from: eN.pins,
            pins: [...eN.pins]
          })
        },
        finish: dN
      }
    }

    function eF(NN) {
      let {
        scrollerRef: nN
      } = NN;
      const eN = (0, tN.useRef)(null),
        ON = (0, tN.useRef)(null);
      (0, tN.useEffect)((() => {
        const NN = nN.current,
          tN = eN.current,
          VN = ON.current;
        if (!NN || !tN || !VN) return;
        const uN = () => {
          const nN = NN.clientHeight / Math.max(1, NN.scrollHeight);
          tN.classList.toggle("BedwarsShopScrollbarIdle", NN.scrollHeight - NN.clientHeight <= 1);
          const eN = Math.max(28, Math.round(tN.clientHeight * Math.min(1, nN))),
            ON = Math.max(1, NN.scrollHeight - NN.clientHeight);
          VN.style.height = `${eN}px`, VN.style.transform = `translateY(${Math.round((tN.clientHeight-eN)*NN.scrollTop/ON)}px)`
        };
        uN(), NN.addEventListener("scroll", uN, {
          passive: !0
        });
        const KN = new ResizeObserver(uN);
        return KN.observe(NN), NN.firstElementChild && KN.observe(NN.firstElementChild), () => {
          NN.removeEventListener("scroll", uN), KN.disconnect()
        }
      }), [nN]);
      return (0, dN.jsx)("div", {
        ref: eN,
        className: "BedwarsShopScrollbar",
        onPointerDown: NN => {
          const eN = nN.current,
            tN = ON.current;
          if (!eN || !tN || NN.target !== NN.currentTarget) return;
          const VN = NN.clientY < tN.getBoundingClientRect().top;
          eN.scrollBy({
            top: (VN ? -1 : 1) * eN.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, dN.jsx)("div", {
          ref: ON,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: NN => {
            const tN = nN.current,
              VN = eN.current,
              uN = ON.current;
            if (!tN || !VN || !uN) return;
            NN.preventDefault(), NN.stopPropagation(), uN.setPointerCapture(NN.pointerId);
            const KN = NN.clientY,
              HN = tN.scrollTop,
              FN = (tN.scrollHeight - tN.clientHeight) / Math.max(1, VN.clientHeight - uN.offsetHeight),
              fN = NN => {
                tN.scrollTop = HN + (NN.clientY - KN) * FN
              },
              rN = () => {
                uN.removeEventListener("pointermove", fN), uN.removeEventListener("pointerup", rN), uN.removeEventListener("pointercancel", rN)
              };
            uN.addEventListener("pointermove", fN), uN.addEventListener("pointerup", rN), uN.addEventListener("pointercancel", rN)
          }
        })
      })
    }
    var tF = eN(37474),
      OF = eN(37462),
      VF = eN(37468);

    function uF(NN) {
      let {
        currencyAmounts: nN,
        fx: eN,
        onFxEnd: tN
      } = NN;
      return (0, dN.jsx)("div", {
        className: "BedwarsShopWallet",
        children: nN && KF(Object.keys(nN)).map((NN => {
          const ON = nN[NN];
          return ON.hidden ? null : (0, dN.jsx)(HF, {
            currency: NN,
            info: ON,
            fx: eN.filter((nN => nN.currency === NN)),
            onFxEnd: tN
          }, NN)
        }))
      })
    }

    function KF(NN) {
      const nN = NN => {
        const nN = VF.e.indexOf(NN);
        return -1 === nN ? VF.e.length : nN
      };
      return [...NN].sort(((NN, eN) => nN(NN) - nN(eN)))
    }

    function HF(NN) {
      var nN;
      let {
        currency: eN,
        info: ON,
        fx: VN,
        onFxEnd: KN
      } = NN;
      const HN = (0, tN.useRef)(null),
        FN = (0, tN.useRef)(null);
      (0, OF.d)(eN, FN);
      const fN = (0, OF.g)(eN, ON.amount),
        rN = null === (nN = VN.findLast((NN => null === NN.amount))) || void 0 === nN ? void 0 : nN.id;
      return (0, tN.useEffect)((() => {
        var NN;
        void 0 !== rN && (null === (NN = HN.current) || void 0 === NN || NN.animate([{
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
      }), [rN]), (0, dN.jsxs)("span", {
        ref: HN,
        className: uN()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === fN
        }),
        title: eN,
        children: [(0, dN.jsx)(iH, {
          currency: ON,
          className: "BedwarsShopChipIcon",
          iconRef: FN
        }), (0, dN.jsx)("b", {
          children: (0, tF.d)(fN, 4)
        }), VN.map((NN => (0, dN.jsx)("i", {
          className: null === NN.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            KN(NN.id)
          },
          children: null !== NN.amount && `-${NN.amount}`
        }, NN.id)))]
      })
    }
    const FF = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDivShop", "EverythingMenuBody"];
    let fF = !1;

    function rF() {
      return !fF
    }
    const dF = ["upgrades", "luckyUpgrades"],
      LF = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function BF(NN) {
      var nN, eN, ON;
      const {
        shopInfo: VN,
        selectedCategoryKey: KN,
        selectCategory: FN,
        canAfford: fN,
        currencyAmounts: LN,
        awaitingPurchase: BN,
        message: jN,
        renderCategoryRows: TN,
        manageLobby: hN
      } = NN, {
        t: RN
      } = (0, HN.D)(), {
        isTouchScreen: XN
      } = (0, sN.s)(["isTouchScreen"]), YN = !0 === (null === (nN = (0, UH.f)()) || void 0 === nN ? void 0 : nN.goldDot), gN = (0, tN.useContext)(pH), JN = (0, Ot.n)(rN.k) ? IH.b : IH.d, iN = (0, IH.n)(VN, JN), wN = iN > JN.maxRows, ZN = (0, tN.useRef)(null), bN = (0, tN.useRef)(0), [GN, cN] = (0, tN.useState)(null), [oN, yN] = (0, tN.useState)([]), [CN, MN] = (0, tN.useState)([]), DN = nF(VN), pN = DN.draft, vN = (0, IH.g)(VN), IN = (0, tN.useRef)(null), SN = vN.map((NN => {
        var nN;
        let {
          categoryKey: eN,
          tab: tN
        } = NN;
        return RN(null === tN ? null !== (nN = VN[eN].customTitle) && void 0 !== nN ? nN : eN : `bedwarsShop:${tN}`)
      })), kN = function(NN, nN) {
        const [eN, ON] = (0, tN.useState)(""), [VN, uN] = (0, tN.useState)("measureIcons"), KN = (0, tN.useRef)(0);
        return (0, tN.useLayoutEffect)((() => {
          const nN = NN.current,
            eN = null === nN || void 0 === nN ? void 0 : nN.querySelector(".BedwarsShopWallet");
          if (!nN || !eN) return;
          const tN = new ResizeObserver((() => {
            ON(`${nN.offsetWidth}:${eN.offsetWidth}`)
          }));
          return tN.observe(nN), tN.observe(eN), () => {
            tN.disconnect()
          }
        }), [NN]), (0, tN.useLayoutEffect)((() => {
          uN("measureIcons")
        }), [eN, nN]), (0, tN.useLayoutEffect)((() => {
          const nN = NN.current;
          nN && 0 !== nN.offsetWidth && ("measureIcons" === VN ? (KN.current = nN.offsetHeight, uN("measureNames")) : "measureNames" === VN && uN(nN.offsetHeight > KN.current || nN.scrollWidth > nN.clientWidth + 1 ? "icons" : "names"))
        }), [VN, eN, NN]), "names" === VN || "measureNames" === VN
      }(IN, [...SN, hN && "manageLobby", DN.editable && "editQuickBuy", pN && "editing"].join()), UN = null === (eN = vN.find((NN => NN.categoryKey === KN))) || void 0 === eN ? void 0 : eN.tab, QN = null === UN, lN = VN[KN].items, xN = (0, IH.h)(lN), aN = NN => fN(NN, (0, Mu.c)(NN, null)), PN = NN => NN.currency ? null === LN || void 0 === LN ? void 0 : LN[NN.currency] : void 0, EN = (0, tN.useRef)({
        props: NN,
        items: lN,
        selectedTab: UN
      });
      EN.current = {
        props: NN,
        items: lN,
        selectedTab: UN
      }, (0, tN.useEffect)((() => {
        var NN;
        null === (NN = ZN.current) || void 0 === NN || NN.scrollTo({
          top: 0
        }), cN(null)
      }), [KN]), (0, vH.d)((NN => !XN && LF.includes(NN.code) && !NN.ctrlKey && !NN.altKey && !NN.metaKey && !(0, DH.isTypingInInput)()), (NN => {
        var nN, eN;
        (NN.stopPropagation(), NN.repeat) || (null === (nN = ZN.current) || void 0 === nN || null === (eN = nN.querySelector(`.BedwarsTile[data-key-code="${NN.code}"]`)) || void 0 === eN || eN.click())
      }));
      const mN = NN => {
          yN((nN => [...nN, NN]))
        },
        WN = {
          attempt: (NN, nN, eN) => {
            const {
              props: tN,
              items: ON,
              selectedTab: VN
            } = EN.current, uN = ON[NN];
            if (!uN) return !1;
            if (eN && tN.awaitingPurchase) return !0;
            const KN = (0, Mu.c)(uN, null),
              HN = (0, IH.w)(uN, tN.canAfford(uN, KN));
            if ("buy" !== HN) return nN.animate([{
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
            }), "short" === HN && uN.currency && mN({
              id: bN.current++,
              currency: uN.currency,
              amount: null
            }), !1;
            tN.buy(NN, uN), nN.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), uN.currency && KN > 0 && mN({
              id: bN.current++,
              currency: uN.currency,
              amount: KN
            });
            const FN = nN.querySelector(".BedwarsTileArtBox");
            if (FN && VN && !dF.includes(VN)) {
              const NN = FN.getBoundingClientRect(),
                nN = {
                  id: bN.current++,
                  item: uN,
                  left: NN.left,
                  top: NN.top,
                  size: NN.width,
                  drop: window.innerHeight - NN.top
                };
              MN((NN => [...NN, nN]))
            }
            return !0
          },
          showTip: (NN, nN) => {
            if (null === NN || null === nN) return void cN(null);
            const eN = nN.getBoundingClientRect();
            cN({
              itemKey: NN,
              left: eN.left + eN.width / 2,
              top: eN.top,
              bottom: eN.bottom
            })
          }
        },
        zN = (NN, nN, eN) => {
          var tN;
          const ON = lN[nN];
          return (0, dN.jsx)(PH, {
            itemKey: nN,
            keyCode: null !== (tN = LF[eN]) && void 0 !== tN ? tN : null,
            touch: XN,
            item: ON,
            state: (0, IH.w)(ON, aN(ON)),
            currency: PN(ON),
            waiting: BN,
            actions: WN
          }, NN)
        },
        qN = DN.editable,
        AN = qN && {
          editing: null !== pN,
          disabled: DN.saving,
          toggle: () => {
            null === pN ? DN.start() : DN.finish(), FN(qN.categoryKey)
          }
        },
        Nn = GN ? lN[GN.itemKey] : void 0;
      ! function(NN, nN) {
        const eN = (0, tN.useRef)(NN);
        eN.current = NN, (0, tN.useEffect)((() => {
          const NN = () => {
            fF = eN.current, nN(null)
          };
          return window.addEventListener("pointerdown", NN, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", NN, {
              capture: !0
            }), fF = !1
          }
        }), [nN])
      }(void 0 !== Nn, cN);
      const nn = {
        "--bwRows": Math.min(JN.maxRows, iN),
        "--bwCols": JN.columns,
        "--bwRepeat": "250ms"
      };
      return (0, dN.jsxs)("div", {
        className: uN()("BedwarsShopHost", {
          BedwarsShopTouch: XN,
          BedwarsShopScrolls: wN
        }),
        style: nn,
        children: [(0, dN.jsxs)("div", {
          className: uN()("BedwarsShop", {
            BedwarsShopEditing: pN
          }),
          children: [(0, dN.jsx)("div", {
            ref: gN,
            className: "BedwarsShopClose"
          }), (0, dN.jsxs)("header", {
            ref: IN,
            className: "BedwarsShopHead",
            children: [(0, dN.jsx)(NF, {
              tabs: vN,
              labels: SN,
              named: kN,
              selectedCategoryKey: KN,
              selectCategory: FN,
              quickBuyDot: YN,
              disabled: NN => {
                let {
                  categoryKey: nN,
                  tab: eN
                } = NN;
                return null !== pN && ! function(NN, nN) {
                  return "quickBuy" === NN || Object.values(nN).some((NN => {
                    var nN;
                    return void 0 !== (null === (nN = NN.bedwars) || void 0 === nN ? void 0 : nN.pin)
                  }))
                }(eN, VN[nN].items)
              },
              editKey: AN,
              manageLobby: hN
            }), pN && qN && AN && (0, dN.jsx)(QH, {
              count: pN.length,
              max: qN.maxPins,
              canReset: !kH(pN, qN.defaults),
              onReset: () => {
                DN.setDraft([...qN.defaults])
              },
              onDone: AN.toggle
            }), !pN && (0, dN.jsx)(uF, {
              currencyAmounts: LN,
              fx: oN,
              onFxEnd: NN => {
                yN((nN => nN.filter((nN => nN.id !== NN))))
              }
            })]
          }), (0, dN.jsxs)("div", {
            className: "BedwarsShopMain",
            children: [(0, dN.jsx)("div", {
              ref: ZN,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                cN(null)
              },
              children: (0, dN.jsxs)("div", {
                className: "BedwarsShopWellInner",
                children: [QN && (0, dN.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: TN()
                }), xN.length > 0 && (0, dN.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": xN.length
                  },
                  children: xN.map(((NN, nN) => {
                    let {
                      stat: eN,
                      itemKey: tN
                    } = NN;
                    return zN(eN, tN, nN)
                  }))
                }), pN && qN && !QN && (0, dN.jsx)(WH, {
                  shopInfo: VN,
                  categoryKey: KN,
                  editable: qN,
                  draft: pN,
                  setDraft: DN.setDraft,
                  touch: XN,
                  tileStateOf: NN => (0, IH.w)(NN, aN(NN)),
                  currencyOf: PN,
                  keyCodes: LF
                }, KN), !pN && !QN && (0, dN.jsx)("div", {
                  className: "BedwarsShopGrid",
                  children: (0, IH.u)(lN).map(((NN, nN) => zN(NN, NN, xN.length + nN)))
                })]
              })
            }), (0, dN.jsx)(eF, {
              scrollerRef: ZN
            })]
          }), jN]
        }), GN && Nn && (0, dN.jsxs)("div", {
          className: uN()("BedwarsShopTip", {
            BedwarsShopTipBelow: GN.top < 120
          }),
          style: {
            "--bwTipX": `${GN.left}px`,
            top: GN.top < 120 ? GN.bottom : GN.top
          },
          children: [(0, dN.jsx)("b", {
            children: (0, dN.jsx)(Uu.b, {
              text: null !== (ON = Nn.customTitle) && void 0 !== ON ? ON : GN.itemKey
            })
          }), (0, dN.jsx)(Uu.b, {
            text: Nn.description
          })]
        }), CN.map((NN => (0, dN.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: NN.left,
            top: NN.top,
            width: NN.size,
            height: NN.size,
            "--bwDrop": `${NN.drop}px`
          },
          onAnimationEnd: () => {
            MN((nN => nN.filter((nN => nN.id !== NN.id))))
          },
          children: NN.item.image && (0, dN.jsx)(Su, {
            item: NN.item
          })
        }, NN.id)))]
      })
    }

    function jF(NN) {
      let {
        currency: nN,
        info: eN,
        smaller: ON,
        show: VN
      } = NN;
      const KN = (0, tN.useRef)(null);
      (0, OF.d)(nN, KN, VN);
      const HN = (0, OF.g)(nN, eN.amount);
      return (0, dN.jsxs)("div", {
        className: uN()("ShopCurrencyDiv", {
          SmallText: ON
        }),
        children: [(0, dN.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, dN.jsx)("div", {
            ref: KN,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: eN.iconColour
            },
            children: (0, dN.jsx)(JH, {
              iconName: eN.icon
            })
          }), "\xa0", (0, tF.d)(HN, 6)]
        }), void 0 !== eN.subtext && eN.subtext.length > 0 && (0, dN.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, dN.jsx)(Uu.b, {
            text: eN.subtext
          })
        })]
      })
    }
    class TF {
      constructor(NN) {
        this.info = NN
      }
      static fromShopInfo(NN) {
        const nN = {};
        for (const eN in NN) {
          const tN = !0 === NN[eN].redDot && !0 !== NN[eN].forceRemoveRedDot;
          nN[eN] = {
            redDot: tN,
            items: {}
          };
          for (const ON in NN[eN].items) {
            const tN = NN[eN].items[ON],
              VN = !0 === tN.redDot && !0 !== tN.forceRemoveRedDot;
            nN[eN].items[ON] = {
              redDot: VN
            }
          }
        }
        return new TF(nN)
      }
      anyCategoryHasRedDots() {
        for (const NN in this.info)
          if (this.categoryHasRedDot(NN)) return !0;
        return !1
      }
      doesCategoryExist(NN) {
        return !(0, Nt.G)(this.info[NN])
      }
      categoryHasRedDot(NN) {
        return !0 === this.info[NN].redDot
      }
      updateCategoryRedDot(NN, nN) {
        this.info[NN].redDot = nN
      }
      doesItemExist(NN, nN) {
        return this.doesCategoryExist(NN) && !(0, Nt.G)(this.info[NN].items[nN])
      }
      itemHasRedDot(NN, nN) {
        return !0 === this.info[NN].items[nN].redDot
      }
      updateItemRedDot(NN, nN, eN) {
        this.info[NN].items[nN].redDot = eN
      }
      shallowCopy() {
        return new TF(this.info)
      }
    }

    function hF(NN, nN) {
      return `${NN}\x1f${nN}`
    }

    function RF(NN, nN, eN) {
      const tN = TF.fromShopInfo(NN);
      for (const KN in NN) {
        var ON;
        if (eN.doesCategoryExist(KN)) {
          (null === (ON = nN[KN]) || void 0 === ON ? void 0 : ON.redDot) === NN[KN].redDot && tN.updateCategoryRedDot(KN, eN.categoryHasRedDot(KN));
          for (const ON in NN[KN].items) {
            var VN, uN;
            eN.doesItemExist(KN, ON) && ((null === (VN = nN[KN]) || void 0 === VN || null === (uN = VN.items[ON]) || void 0 === uN ? void 0 : uN.redDot) === NN[KN].items[ON].redDot && tN.updateItemRedDot(KN, ON, eN.itemHasRedDot(KN, ON)))
          }
        }
      }
      return tN
    }

    function XF(NN, nN, eN, tN, ON) {
      if (null !== nN && !tN) return nN;
      if (null === eN || !NN[eN] || ON && !tN) {
        const nN = (0, IH.k)(NN);
        return nN.length > 0 ? nN[0] : null
      }
      return eN
    }

    function YF(NN, nN, eN) {
      if ((0, Nt.G)(NN) || 0 === Object.keys(NN).length) return {
        shopInfo: {},
        redDotInfo: TF.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: tN,
        autoSelectCategory: ON
      } = function(NN) {
        const nN = CN.siteUsedData[CN.siteUsed].adConfig.showRewardedAds,
          eN = {};
        let tN = null;
        for (const ON in NN) {
          const VN = NN[ON],
            uN = {};
          let KN = !1;
          for (const NN in VN.items) {
            const eN = VN.items[NN];
            (0, Mu.i)(eN, nN) && (uN[NN] = eN, KN = !0)
          }
          KN && (eN[ON] = {
            ...VN,
            items: uN
          }, !0 === VN.autoSelectCategory && (tN = ON))
        }
        return {
          shopInfo: eN,
          autoSelectCategory: tN
        }
      }(NN);
      return {
        shopInfo: tN,
        redDotInfo: RF(tN, nN.shopInfo, nN.redDotInfo),
        selectedCategoryKey: XF(tN, ON, nN.selectedCategoryKey, eN, (0, IH.l)(tN) && !(0, IH.l)(nN.shopInfo))
      }
    }

    function gF(NN, nN, eN, tN, ON) {
      const VN = {},
        uN = (NN, nN, uN, KN) => {
          var HN, FN;
          const fN = hF(NN, nN),
            rN = null !== (HN = eN[fN]) && void 0 !== HN ? HN : eN[nN];
          if (null !== (FN = KN.userInput) && void 0 !== FN && FN.type) switch (KN.userInput.type) {
            case "dropdown": {
              var dN;
              const NN = !rN || !KN.userInput.dropdownOptions.some((NN => (0, Mu.e)(NN) === rN)),
                nN = KN.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === uN || void 0 === uN || null === (dN = uN.userInput) || void 0 === dN ? void 0 : dN.type) || JSON.stringify(uN.userInput.dropdownOptions) !== JSON.stringify(KN.userInput.dropdownOptions)),
                eN = KN.userInput,
                tN = !(0, Nt.G)(eN.initialValue) && eN.dropdownOptions.some((NN => (0, Mu.e)(NN) === eN.initialValue));
              var LN;
              if (NN || nN)
                if (tN) VN[fN] = null !== (LN = KN.userInput.initialValue) && void 0 !== LN ? LN : null;
                else KN.userInput.dropdownOptions.length > 0 ? VN[fN] = (0, Mu.e)(KN.userInput.dropdownOptions[0]) : VN[fN] = null;
              else VN[fN] = rN;
              return
            }
            case "text":
            case "number":
              var BN, jN, TN;
              if ((null === uN || void 0 === uN ? void 0 : uN.userInput) !== KN.userInput) VN[fN] = null !== (BN = null !== (jN = KN.userInput.initialValue) && void 0 !== jN ? jN : rN) && void 0 !== BN ? BN : "";
              else VN[fN] = null !== (TN = null !== rN && void 0 !== rN ? rN : KN.userInput.initialValue) && void 0 !== TN ? TN : "";
              return;
            case "color":
              var hN, RN, XN;
              if ((null === uN || void 0 === uN ? void 0 : uN.userInput) !== KN.userInput) VN[fN] = null !== (hN = null !== (RN = KN.userInput.initialValue) && void 0 !== RN ? RN : rN) && void 0 !== hN ? hN : "#000000";
              else VN[fN] = null !== (XN = null !== rN && void 0 !== rN ? rN : KN.userInput.initialValue) && void 0 !== XN ? XN : "#000000";
              return;
            case "player": {
              const NN = (0, Mu.f)(tN, ON, KN.userInput);
              return void(rN && NN.includes(rN) ? VN[fN] = rN : VN[fN] = NN.length > 0 ? NN[0] : null)
            }
          }
        };
      for (const HN in NN)
        for (const eN in NN[HN].items) {
          var KN;
          const tN = NN[HN].items[eN];
          uN(HN, eN, null === (KN = nN[HN]) || void 0 === KN ? void 0 : KN.items[eN], tN)
        }
      return VN
    }
    const JF = (0, tN.memo)((function(NN) {
      let {
        show: nN
      } = NN;
      const eN = (0, Xe.g)("players", bF),
        ON = (0, Xe.g)("players", GF),
        VN = (0, Pu.d)(),
        [KN, HN] = (0, tN.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: TF.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        rN = (0, tN.useRef)(""),
        LN = (0, tN.useRef)(null),
        jN = (0, tN.useRef)(0),
        TN = (0, tN.useRef)(void 0),
        hN = (0, tN.useRef)(null),
        RN = (0, tN.useRef)(KN),
        YN = (0, tN.useRef)(null),
        gN = (0, tN.useRef)(!1),
        iN = KN.redDotInfo.anyCategoryHasRedDots(),
        [wN, ZN] = (0, tN.useState)(null),
        bN = (0, tN.useRef)(!1);
      let GN = !1,
        cN = 0,
        oN = 0;
      if (KN.currencyAmounts) {
        for (const NN in KN.currencyAmounts) {
          var yN;
          const nN = KN.currencyAmounts[NN];
          nN.hidden || (cN++, (null === (yN = nN.subtext) || void 0 === yN ? void 0 : yN.length) > 0 && oN++)
        }
        GN = cN + oN > 4
      }(0, tN.useEffect)((() => {
        nt.k.dr("showShopIconRedDot", iN, !0)
      }), [iN]), (0, tN.useEffect)((() => {
        JN.gameBridge.send("setShopOpen", nN), nN || (clearTimeout(TN.current), HN((NN => NN.awaitingPurchase ? {
          ...NN,
          awaitingPurchase: !1
        } : NN)))
      }), [nN]), (0, tN.useEffect)((() => () => {
        JN.gameBridge.send("setShopOpen", !1), clearTimeout(TN.current)
      }), []), (0, tN.useEffect)((() => {
        var NN;
        RN.current = KN, (0, UH.b)((null !== (NN = YN.current) && void 0 !== NN ? NN : KN).shopInfo, KN.currencyAmounts)
      }), [KN]), (0, tN.useEffect)((() => {
        if (null === wN) return;
        return (0, xu.b)("pointerdown", (NN => {
          const nN = NN.target;
          null !== nN && void 0 !== nN && nN.closest(".ShopItem") || ZN(null)
        }))
      }), [wN]);
      const CN = NN => {
          HN((nN => ({
            ...nN,
            ...NN
          })))
        },
        MN = NN => {
          var nN;
          clearTimeout(null === (nN = KN.onBoughtInfo) || void 0 === nN ? void 0 : nN.timeout);
          const eN = setTimeout((() => {
            CN({
              onBoughtInfo: null
            })
          }), mu.e);
          rN.current = NN, CN({
            onBoughtInfo: {
              text: NN,
              timeout: eN,
              categoryKey: LN.current
            }
          })
        },
        DN = NN => {
          const nN = YF(NN, KN, !0);
          return (0 === Object.keys(nN.shopInfo).length || gN.current && !(0, IH.l)(nN.shopInfo)) && sN.d.set({
            openEverythingMenuName: null
          }), {
            ...nN,
            userInputsPerItem: gF(nN.shopInfo, KN.shopInfo, KN.userInputsPerItem, eN, ON)
          }
        },
        pN = () => {
          var NN;
          return null !== (NN = YN.current) && void 0 !== NN ? NN : KN
        },
        vN = NN => {
          const nN = pN(),
            eN = YF(NN, nN, !1);
          YN.current = eN, (0, UH.b)(eN.shopInfo, RN.current.currencyAmounts);
          const tN = eN.redDotInfo.anyCategoryHasRedDots();
          tN !== nN.redDotInfo.anyCategoryHasRedDots() && nt.k.dr("showShopIconRedDot", tN, !0)
        },
        IN = () => {
          const NN = YN.current;
          null !== NN && (YN.current = null, HN((nN => {
            const tN = gF(NN.shopInfo, nN.shopInfo, nN.userInputsPerItem, eN, ON);
            return {
              ...nN,
              ...NN,
              userInputsPerItem: tN
            }
          })))
        },
        SN = (NN, nN, eN) => {
          const tN = KN.selectedCategoryKey,
            ON = hF(tN, NN),
            VN = null !== eN && void 0 !== eN ? eN : KN.userInputsPerItem[ON],
            uN = {
              categoryKey: tN,
              itemKey: NN,
              userInput: VN
            };
          if (LN.current = tN, nN.isRewardedAd) {
            if (Date.now() - jN.current < 5e3) return;
            (0, Ne.ab)((() => {
              var eN, tN, VN;
              console.log("bought rewarded ad");
              const KN = YN.current,
                HN = (null !== KN && void 0 !== KN ? KN : RN.current).shopInfo,
                FN = uN.categoryKey ? null === (eN = HN[uN.categoryKey]) || void 0 === eN ? void 0 : eN.items[NN] : null;
              if (!FN || !FN.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (tN = nN.userInput) || void 0 === tN ? void 0 : tN.type) === (null === FN || void 0 === FN || null === (VN = FN.userInput) || void 0 === VN ? void 0 : VN.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: fN,
                userInputsPerItem: rN
              } = RN.current, dN = QN.current;
              uN.userInput = (null === KN ? rN : gF(KN.shopInfo, fN, rN, dN.playerIds, dN.localPlayerId))[ON], JN.gameBridge.send("buyShopItem", uN), nN.onBoughtMessage && MN(nN.onBoughtMessage)
            })), jN.current = Date.now()
          } else {
            JN.gameBridge.send("buyShopItem", uN), CN({
              awaitingPurchase: !0
            }), clearTimeout(TN.current), TN.current = setTimeout((() => {
              hN.current = null, CN({
                awaitingPurchase: !1
              })
            }), 1e3);
            const NN = (0, Mu.c)(nN, VN);
            if (hN.current = null, !isNaN(NN) && (0, mu.l)(KN.currencyAmounts, nN.currency)) {
              0 !== NN && (hN.current = {
                currency: nN.currency,
                amountBefore: KN.currencyAmounts[nN.currency].amount
              });
              const eN = {
                ...KN.currencyAmounts
              };
              eN[nN.currency].amount -= NN, CN({
                currencyAmounts: eN
              })
            }
            nN.onBoughtMessage && MN(nN.onBoughtMessage)
          }
        },
        kN = (NN, nN) => {
          if (null === nN || !NN.shopInfo[nN]) return NN;
          let eN = NN.redDotInfo;
          return eN.categoryHasRedDot(nN) && (eN.updateCategoryRedDot(nN, !1), eN = eN.shallowCopy()), {
            ...NN,
            selectedCategoryKey: nN,
            redDotInfo: eN
          }
        },
        UN = NN => {
          IN(), HN((nN => kN(nN, NN)))
        };
      (0, Ge.e)(au.k, (() => {
        IN(), HN((NN => {
          const nN = (0, au.o)((0, IH.k)(NN.shopInfo), NN.selectedCategoryKey, (nN => (0, au.j)(NN.shopInfo[nN].items)));
          return nN === NN.selectedCategoryKey ? NN : kN(NN, nN)
        }))
      })), (0, Ge.e)("showShopFromServer", (NN => {
        let {
          toggle: eN,
          Ue: tN
        } = NN;
        const ON = 0 !== Object.keys(pN().shopInfo).length;
        tN && UN(tN), !ON || eN && nN ? sN.d.set({
          openEverythingMenuName: null
        }) : sN.d.set({
          openEverythingMenuName: ne.o.SHOP
        })
      })), (0, Ge.e)(mu.p, (NN => {
        UN(NN), sN.d.set({
          openEverythingMenuName: ne.o.SHOP
        })
      })), (0, Ge.e)("closeShopOnDamaged", (() => {
        nN && sN.d.set({
          openEverythingMenuName: null
        })
      })), (0, Ge.e)("overShopInfo", (NN => {
        MN(NN)
      })), (0, XN.i)("currencyAmounts", (NN => {
        var nN;
        const eN = hN.current;
        eN && (null === NN || void 0 === NN || null === (nN = NN[eN.currency]) || void 0 === nN ? void 0 : nN.amount) === eN.amountBefore ? CN({
          currencyAmounts: NN
        }) : (hN.current = null, CN({
          currencyAmounts: NN,
          awaitingPurchase: !1
        }))
      })), (0, XN.i)("shopInfo", (NN => {
        nN ? CN({
          ...DN(NN),
          awaitingPurchase: !1
        }) : vN(NN)
      })), (0, tN.useLayoutEffect)((() => {
        nN && (gN.current = (0, IH.l)(pN().shopInfo), IN())
      }), [nN]);
      const QN = (0, tN.useRef)({
        playerIds: eN,
        localPlayerId: ON
      });
      (0, tN.useEffect)((() => {
        QN.current.playerIds === eN && QN.current.localPlayerId === ON || (QN.current = {
          playerIds: eN,
          localPlayerId: ON
        }, nN ? HN((NN => {
          const nN = DN(NN.shopInfo);
          return {
            ...NN,
            ...nN
          }
        })) : vN(pN().shopInfo))
      }), [eN, ON]);
      const lN = KN.selectedCategoryKey,
        xN = (0, zK.e)(),
        PN = (NN, nN) => (0, mu.h)(KN.currencyAmounts, NN, nN),
        EN = (NN, nN) => {
          var eN, tN, ON;
          const VN = hF(lN, NN),
            HN = KN.shopInfo[lN].items[NN],
            rN = xN ? HN : function(NN) {
              var nN, eN, tN, ON, VN;
              const uN = NN.ifHyperRankUnsold;
              if (!uN) return NN;
              return {
                ...NN,
                canBuy: null !== (nN = uN.canBuy) && void 0 !== nN ? nN : NN.canBuy,
                buyButtonText: null !== (eN = uN.buyButtonText) && void 0 !== eN ? eN : NN.buyButtonText,
                customTitle: null !== (tN = uN.customTitle) && void 0 !== tN ? tN : NN.customTitle,
                description: null !== (ON = uN.description) && void 0 !== ON ? ON : NN.description,
                hidden: null !== (VN = uN.hidden) && void 0 !== VN ? VN : NN.hidden
              }
            }(HN);
          if (rN.hidden) return null;
          const LN = KN.userInputsPerItem[VN],
            BN = (0, Mu.c)(rN, LN),
            jN = PN(rN, BN),
            TN = rN.enchant,
            hN = TN ? (0, aN.Lb)(null !== (eN = rN.customTitle) && void 0 !== eN ? eN : NN, {
              colour: aN.Cb[TN.tier]
            }) : null !== (tN = rN.customTitle) && void 0 !== tN ? tN : NN,
            RN = nN => {
              const eN = null !== nN && void 0 !== nN ? nN : LN,
                tN = void 0 !== nN ? (0, Mu.c)(rN, nN) : BN;
              PN(rN, tN) && null !== eN && SN(NN, rN, nN);
              let ON = KN.redDotInfo;
              ON.itemHasRedDot(lN, NN) && (ON.updateItemRedDot(lN, NN, !1), ON = ON.shallowCopy()), CN({
                redDotInfo: ON
              })
            };
          return rN.hyperRankOffer && !rN.userInput ? (0, dN.jsx)(Qu.c, {
            title: hN,
            buttonText: rN.buyButtonText,
            onClick: () => {
              RN()
            }
          }, VN) : (0, dN.jsxs)("div", {
            className: uN()("ShopItem", {
              ShopItemNoInput: !rN.userInput,
              ShopItemNoInputCanBuy: !rN.userInput && jN,
              ShopItemNoInputSelected: rN.isSelected,
              ShopItemEnchant: !!TN
            }),
            "data-pad-focusable": !rN.userInput || void 0,
            "data-pad-unavailable": !rN.userInput && !jN || void 0,
            "data-pad-repeat": null !== (ON = (0, au.c)(rN)) && void 0 !== ON ? ON : void 0,
            "data-pad-repeat-wait": KN.awaitingPurchase || void 0,
            onClick: () => {
              if (TN && bN.current) {
                if (wN !== VN) return void ZN(VN);
                ZN(null)
              }
              rN.userInput || RN()
            },
            onPointerDown: NN => {
              TN && (bN.current = (0, pu.r)(NN))
            },
            onPointerEnter: NN => {
              TN && !(0, pu.r)(NN) && ZN(VN)
            },
            onPointerLeave: NN => {
              TN && !(0, pu.r)(NN) && ZN((NN => NN === VN ? null : NN))
            },
            style: {
              zIndex: Object.keys(KN.shopInfo[lN].items).length - nN
            },
            children: [KN.redDotInfo.itemHasRedDot(lN, NN) && (0, dN.jsx)(FN.c, {
              top: "-6px",
              right: "-6px"
            }), rN.badge && (0, dN.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, dN.jsx)("div", {
                className: uN()("ShopBadgeMain", rN.badge.type),
                children: (0, dN.jsx)(Uu.b, {
                  text: rN.badge.text
                })
              })
            }), (0, dN.jsx)("div", {
              className: "ShopItemLeft",
              children: rN.image && (0, dN.jsx)(Su, {
                item: rN,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, dN.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, dN.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, dN.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, dN.jsx)(Uu.b, {
                    text: hN
                  })
                }), (0, dN.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, dN.jsx)(Uu.b, {
                    text: rN.description
                  })
                })]
              }), rN.userInput && (0, dN.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: NN => {
                  NN.stopPropagation()
                },
                children: [(0, dN.jsx)(wF, {
                  item: rN,
                  currInput: LN,
                  updateInput: nN => {
                    ((NN, nN, eN) => {
                      const tN = hF(NN, nN),
                        ON = {
                          ...KN.userInputsPerItem
                        };
                      ON[tN] = eN, CN({
                        userInputsPerItem: ON
                      })
                    })(lN, NN, nN)
                  },
                  onSubmit: NN => {
                    RN(NN)
                  }
                }), ("dropdown" !== rN.userInput.type || !rN.userInput.autoSubmit) && (0, dN.jsx)(fN.f, {
                  className: "ItemCostButton",
                  disabled: !jN && null !== LN,
                  onClick: () => {
                    RN()
                  },
                  children: (0, dN.jsx)(iF, {
                    item: rN,
                    cost: BN,
                    currencyAmounts: KN.currencyAmounts
                  })
                })]
              })]
            }), !rN.userInput && (0, dN.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, dN.jsx)(iF, {
                item: rN,
                cost: BN,
                currencyAmounts: KN.currencyAmounts
              })
            }), TN && wN === VN && (0, dN.jsxs)("div", {
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, dN.jsx)(Uu.b, {
                text: hN
              }), (0, dN.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, dN.jsx)(Uu.b, {
                  text: (0, Du.b)("", TN.enchantments, TN.enchantmentData)
                })
              })]
            })]
          }, VN)
        },
        mN = function(NN) {
          for (const nN in NN)
            if (NN[nN].smp) return !0;
          return !1
        }(KN.shopInfo),
        WN = dK(KN.shopInfo, lN),
        zN = function(NN, nN) {
          var eN;
          return !!nN && !(null === (eN = NN[nN]) || void 0 === eN || !eN.loadout)
        }(KN.shopInfo, lN),
        qN = () => {
          (0, Eu.d)({
            page: (0, Eu.b)(),
            source: "shop"
          })
        },
        AN = (0, IH.l)(KN.shopInfo),
        Nn = AN && nN,
        nn = () => {
          var NN, eN;
          return (0, dN.jsxs)(dN.Fragment, {
            children: [(null === (NN = KN.shopInfo[lN]) || void 0 === NN ? void 0 : NN.description) && (0, dN.jsx)("div", {
              className: "ShopCategoryDescription",
              children: (0, dN.jsx)(Uu.b, {
                text: KN.shopInfo[lN].description
              })
            }), nN && (0, dN.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, mu.t)(null === (eN = KN.shopInfo[lN]) || void 0 === eN ? void 0 : eN.items).map(((NN, nN) => EN(NN, nN)))
            })]
          })
        },
        en = (0, dN.jsx)("div", {
          className: uN()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== KN.onBoughtInfo
          }),
          children: (0, dN.jsx)(Uu.b, {
            text: rN.current
          })
        });
      return (0, dN.jsxs)(yu.c, {
        className: uN()("Menu ShopBody", {
          ShopBodyBedwars: Nn
        }),
        show: nN,
        children: [Nn && KN.shopInfo[lN] && (0, dN.jsx)(BF, {
          shopInfo: KN.shopInfo,
          selectedCategoryKey: lN,
          selectCategory: UN,
          buy: SN,
          canAfford: PN,
          currencyAmounts: KN.currencyAmounts,
          awaitingPurchase: KN.awaitingPurchase,
          message: en,
          renderCategoryRows: nn,
          manageLobby: VN ? qN : null
        }), 0 !== Object.keys(KN.shopInfo).length && !AN && (0, dN.jsxs)(dN.Fragment, {
          children: [(0, dN.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, dN.jsx)(BN, {
              items: BH(KN.shopInfo).map((NN => {
                var nN;
                return NN === rH ? {
                  id: NN,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: NN,
                  title: null !== (nN = KN.shopInfo[NN].customTitle) && void 0 !== nN ? nN : NN,
                  redDot: KN.redDotInfo.categoryHasRedDot(NN)
                }
              })),
              link: VN ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: qN
              } : void 0,
              selectedItemId: zN ? rH : lN,
              onClick: NN => {
                NN !== rH ? UN(NN) : zN || UN(dH(KN.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, au.g)(lN)
            }), (0, dN.jsx)("div", {
              className: "MenuSideBarFooter",
              children: KN.currencyAmounts && Object.keys(KN.currencyAmounts).map((NN => {
                const eN = KN.currencyAmounts[NN];
                return eN.hidden ? null : (0, dN.jsx)(jF, {
                  currency: NN,
                  info: eN,
                  smaller: GN,
                  show: nN
                }, NN)
              }))
            })]
          }), (0, dN.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [mN && (0, dN.jsx)(HH, {
              show: nN,
              shopInfo: KN.shopInfo,
              selectedCategoryKey: lN,
              buy: (NN, nN, eN) => {
                SN(NN, nN, eN)
              },
              canAfford: PN,
              message: KN.onBoughtInfo
            }), zN && nN && (0, dN.jsxs)(dN.Fragment, {
              children: [en, (0, dN.jsx)(sH, {
                shopInfo: KN.shopInfo,
                selectedCategoryKey: lN,
                selectCategory: UN,
                buy: SN,
                canAfford: PN,
                currencyAmounts: KN.currencyAmounts
              })]
            }), null === WN && !zN && (0, dN.jsxs)(dN.Fragment, {
              children: [en, (0, dN.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, dN.jsx)("div", {
                  className: "ShopItemsInner",
                  children: nn()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function iF(NN) {
      let {
        item: nN,
        cost: eN,
        currencyAmounts: tN
      } = NN;
      const ON = !isNaN(eN) && 0 !== eN && (0, mu.l)(tN, nN.currency);
      let VN = null;
      return nN.buyButtonText ? VN = nN.buyButtonText : ON ? (VN = eN, nN.sell && (VN = -1 * eN), VN = VN.toString()) : 0 === eN ? VN = "Free" : nN.isRewardedAd && (VN = "Watch ad"), (0, Nt.G)(VN) || " " === VN ? null : (0, dN.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [ON && (0, dN.jsx)("div", {
          style: {
            color: tN[nN.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, dN.jsx)(JH, {
            iconName: tN[nN.currency].icon
          })
        }), (0, dN.jsx)("div", {
          className: "BuyItemCost",
          children: (0, dN.jsx)(Uu.b, {
            text: VN
          })
        })]
      })
    }

    function wF(NN) {
      let {
        item: nN,
        currInput: eN,
        updateInput: ON,
        onSubmit: VN
      } = NN;
      const {
        t: uN
      } = (0, HN.D)(), KN = (0, tN.useRef)(null);
      if ((0, tN.useEffect)((() => {
          const NN = KN.current;
          NN && NN.value !== eN && document.activeElement !== NN && (NN.value = null !== eN && void 0 !== eN ? eN : "")
        }), [eN]), !nN.userInput) return null;
      let FN = nN.userInput;
      if (gN.featureFlags.sanitizeShopInput && "text" === nN.userInput.type && (FN = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === FN.type || "number" === FN.type) {
        var fN, rN;
        console.assert(void 0 !== eN, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(nN)}`);
        const NN = "text" === FN.type && FN.wordCharsOnly;
        return (0, dN.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, dN.jsx)(ZN.d, {
            className: "ShopItemUserInputText",
            placeholderText: uN(FN.placeholderText),
            defaultValue: eN,
            domRef: KN,
            onValueChange: (nN, eN) => {
              !0 === NN && (nN = (0, HV._)(nN)), KN.current.value = nN, ON(nN)
            },
            onEnter: VN,
            type: FN.type
          }, (null !== (fN = FN.initialValue) && void 0 !== fN ? fN : "") + (null !== (rN = FN.placeholderText) && void 0 !== rN ? rN : ""))
        })
      }
      if ("dropdown" === FN.type) {
        console.assert(void 0 !== eN, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(nN)}`);
        const NN = FN.autoSubmit;
        return (0, dN.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, dN.jsx)(he.c, {
            revealOnOpen: !0,
            options: FN.dropdownOptions.map((NN => (0, Mu.e)(NN))),
            value: eN,
            onChange: nN => {
              let {
                value: eN
              } = nN;
              ON(eN), NN && VN(eN)
            }
          })
        })
      }
      return "player" === FN.type ? (0, dN.jsx)(ZF, {
        userInput: FN,
        currInput: eN,
        updateInput: ON
      }) : "color" === FN.type ? (0, dN.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, dN.jsx)("input", {
          type: "color",
          value: eN,
          onChange: NN => {
            ON(NN.target.value)
          }
        })
      }) : null
    }

    function ZF(NN) {
      let {
        userInput: nN,
        currInput: eN,
        updateInput: tN
      } = NN;
      const ON = (0, Xe.k)("players"),
        VN = (0, Xe.k)("hiddenPlayerNames"),
        uN = (0, Mu.f)(ON.ids, ON.localId, nN);
      return (0, dN.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, dN.jsx)(he.c, {
          revealOnOpen: !0,
          options: uN.map((NN => {
            const {
              name: nN
            } = ON.byId[NN];
            return {
              value: NN,
              label: null === nN ? "" : (0, lu.f)(nN, VN)
            }
          })),
          value: eN,
          onChange: NN => {
            let {
              value: nN
            } = NN;
            tN(nN)
          }
        })
      })
    }

    function bF(NN) {
      let {
        ids: nN
      } = NN;
      return nN
    }

    function GF(NN) {
      let {
        localId: nN
      } = NN;
      return nN
    }
    var sF = eN(2004);
    const cF = (0, eN(1745).i)((NN => NN.PadLobbyShortcuts)),
      oF = (0, tN.lazy)((() => Promise.resolve().then((() => eN(6700))).then((NN => ({
        default: NN.Lobbyleaderboard
      }))))),
      yF = (0, tN.lazy)((() => eN.e(295).then((() => eN(45797))).then((NN => ({
        default: NN.LobbyManageView
      })))));

    function CF(NN) {
      let {
        show: nN
      } = NN;
      return nN ? (0, dN.jsx)(MF, {}) : null
    }

    function MF() {
      const NN = (0, Pu.d)();
      return (0, dN.jsxs)(dN.Fragment, {
        children: [(0, dN.jsx)(cF, {}), (0, dN.jsxs)(tN.Suspense, {
          fallback: (0, dN.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, dN.jsx)(bN.c, {})
          }),
          children: [NN && (0, dN.jsx)(yF, {
            leaderboard: (0, dN.jsx)(oF, {})
          }), !NN && (0, dN.jsx)(oF, {})]
        })]
      })
    }
    eN(4380);
    var DF = eN(1916),
      pF = eN(3927),
      vF = eN(4415),
      IF = eN(1803),
      SF = eN(4502),
      kF = eN(4418),
      UF = eN(4699),
      QF = eN(3084),
      lF = eN(4835),
      xF = eN(3079),
      aF = eN(6710),
      PF = eN(906),
      EF = eN(2883);
    const mF = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var WF = eN(2992),
      zF = eN(4826),
      qF = eN(4850),
      AF = eN(4799),
      Nf = eN(1924),
      nf = eN(6090),
      ef = eN(5554),
      tf = eN(5174);

    function Of(NN) {
      let {
        wearer: nN
      } = NN;
      return (0, dN.jsx)(tf.e, {
        className: "HyperRankShowcase",
        wearer: nN,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var Vf = eN(4778),
      uf = eN(3015);
    const Kf = eN.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function Hf() {
      (0, uf.h)(Kf, {
        lowPriority: !1
      })
    }

    function Ff() {
      const {
        t: NN
      } = (0, HN.D)(), [nN, eN] = (0, tN.useState)("starting"), ON = (0, tN.useRef)(null), VN = (0, oe.e)(), uN = (0, tN.useRef)(null), FN = (0, tN.useCallback)((() => {
        const NN = ON.current;
        null !== NN.error && NN.load();
        const nN = NN.play();
        uN.current = nN, nN.catch((NN => {
          (0, nf.d)("Failed to play Super Rank video", NN), VN.current && uN.current === nN && eN("failed")
        }))
      }), [VN]);
      return (0, tN.useEffect)((() => {
        const NN = ON.current;
        let nN;

        function eN() {
          clearTimeout(nN), nN = setTimeout(FN, 3e3)
        }
        return FN(), NN.addEventListener("ended", eN), () => {
          clearTimeout(nN), NN.removeEventListener("ended", eN)
        }
      }), [FN]), (0, dN.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, dN.jsx)("video", {
          ref: ON,
          src: `${An.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: Kf,
          muted: !0,
          playsInline: !0,
          controls: "playing" === nN,
          onPlaying: () => {
            eN("playing")
          },
          onError: () => {
            eN("failed")
          }
        }), ("failed" === nN || "loading" === nN) && (0, dN.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, dN.jsx)(fN.f, {
            ariaLabel: NN("general:play"),
            loading: "loading" === nN,
            onClick: () => {
              eN("loading"), FN()
            },
            touchPressOn: "pointerup",
            children: (0, dN.jsx)(KN.d, {
              name: "play"
            })
          })
        })]
      })
    }

    function ff(NN) {
      let {
        tierId: nN,
        wearer: eN,
        onBack: tN,
        cta: ON,
        recipient: VN,
        afterCta: KN
      } = NN;
      const {
        t: FN
      } = (0, HN.D)(), rN = "hyper" === (0, EN.n)(nN).look;
      return (0, dN.jsxs)("div", {
        className: uN()("StoreSuperRankDetail", {
          StoreHyperRankDetail: rN
        }),
        children: [(0, dN.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, dN.jsx)(fN.d, {
            className: "StoreDetailBackButton",
            onClick: tN,
            padBack: !0,
            children: FN("general:back")
          }), (0, dN.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, dN.jsx)(EN.d, {
              tierId: nN
            })
          }), VN]
        }), (0, dN.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [rN && (0, dN.jsx)(Of, {
            wearer: eN
          }), !rN && (0, dN.jsx)(Ff, {}), (0, dN.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [rN && (0, dN.jsx)(Vf.d, {}), !rN && (0, dN.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, dN.jsx)(ef.d, {
                tierId: nN
              })
            }), (0, dN.jsxs)("div", {
              className: "StoreTileActions",
              children: [ON, KN]
            })]
          })]
        })]
      })
    }

    function rf() {
      const {
        t: NN
      } = (0, HN.D)();
      return (0, dN.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, dN.jsxs)("li", {
          children: [(0, dN.jsx)(KN.d, {
            name: "check"
          }), (0, dN.jsx)(AF.g, {
            text: NN("store:colourfulNames")
          })]
        }), (0, dN.jsxs)("li", {
          children: [(0, dN.jsx)(KN.d, {
            name: "check"
          }), NN("store:perkCapes")]
        }), (0, dN.jsxs)("li", {
          children: [(0, dN.jsx)(KN.d, {
            name: "check"
          }), NN("store:perkNoAdverts")]
        }), (0, dN.jsxs)("li", {
          children: [(0, dN.jsx)(KN.d, {
            name: "check"
          }), NN("store:perkFriends", {
            count: (0, qN.b)(["super"])
          })]
        })]
      })
    }

    function df(NN, nN) {
      return 1 === nN ? NN("store:oneDayLeft") : NN("store:daysLeft", {
        days: nN
      })
    }

    function Lf(NN) {
      let {
        daysLeft: nN,
        totalDays: eN,
        urgent: tN
      } = NN;
      const {
        t: ON
      } = (0, HN.D)(), VN = eN > 0 ? Math.min(1, Math.max(.03, nN / eN)) : 1;
      return (0, dN.jsxs)("div", {
        className: uN()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: tN
        }),
        children: [(0, dN.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: df(ON, nN)
        }), (0, dN.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, dN.jsx)("i", {
            style: {
              width: 100 * VN + "%"
            }
          })
        })]
      })
    }

    function Bf(NN) {
      var nN;
      let {
        state: eN,
        urgent: ON,
        daysLeft: VN,
        totalDays: KN,
        recipientHasSuperRank: FN,
        busy: fN,
        highlight: rN,
        onOpen: LN,
        onAct: BN,
        onNeedRecipient: jN,
        wearer: TN,
        live: hN,
        portrait: RN
      } = NN;
      const {
        t: XN
      } = (0, HN.D)(), YN = Date.now(), JN = (0, EN.t)(YN), iN = "hyper" === JN.look, wN = iN ? void 0 : Hf, ZN = (0, AF.q)(eN), bN = (0, EN.u)(YN), {
        days: GN
      } = bN.product, sN = XN("store:recipientHasSuperRank", {
        giftDays: GN
      }), cN = null === (nN = kn("subscribed" === eN)) || void 0 === nN ? void 0 : nN.text, oN = iN && !ZN && "subscribed" !== eN && "pending" !== eN && (0, Fn.subscriptionsSold)() && !(0, gN.isMobileApp)(), [yN, CN] = (0, tN.useState)(!0);
      return (0, dN.jsxs)("div", {
        className: uN()("StoreTile StoreSuperRankTile", {
          StoreTileGift: ZN,
          StoreSuperRankTileUrgent: "recharge" === eN && ON,
          StoreSuperRankTileWithChip: FN,
          StoreSuperRankTileGiftReady: "gift" === eN,
          StoreHyperRankTile: iN
        }),
        ...(0, AF.m)(XN(JN.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: wN,
        onFocus: wN,
        onClick: LN,
        children: [iN && (0, dN.jsx)(tf.e, {
          className: "StoreHyperRankTileStage",
          wearer: TN,
          active: hN,
          turnable: !0
        }), !iN && (0, dN.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${JN.artUrl})`
          }
        }), ZN && (0, dN.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, dN.jsxs)("div", {
          className: "StoreTileContent",
          children: [FN && (0, dN.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: sN,
            children: sN
          }), (0, dN.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, dN.jsx)(EN.d, {
              tierId: (0, mN.m)(YN).id
            })
          }), ZN && (0, dN.jsx)("div", {
            className: "StoreTilePitch",
            children: XN("store:giftPitch", {
              days: GN
            })
          }), "recharge" === eN && (0, dN.jsx)(Lf, {
            daysLeft: VN,
            totalDays: KN,
            urgent: ON
          }), cN && (0, dN.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, dN.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: cN
            })
          }), iN && (0, dN.jsx)(Vf.g, {
            portrait: RN
          }), !iN && (0, dN.jsx)(rf, {}), (0, dN.jsxs)("div", {
            className: "StoreTileActions",
            children: [oN && (0, dN.jsx)(Qn.e, {
              onOfferedChange: CN
            }), (0, Nf.f)(bN.product.tierId, YN) && (0, dN.jsx)(AF.k, {
              state: eN,
              item: "superRank",
              price: bN.price,
              busy: fN,
              highlight: rN,
              quiet: oN && yN,
              onAct: BN,
              onNeedRecipient: jN
            }), "needsRecipient" === eN && (0, dN.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: XN("store:pickRecipientFirst")
            }), "recharge" === eN && ON && (0, dN.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === VN ? XN("store:endsInOneDay") : XN("store:endsInDays", {
                days: VN
              })
            })]
          })]
        })]
      })
    }
    var jf = eN(1914),
      Tf = eN(1823),
      hf = eN(4741);

    function Rf() {
      return (0, dN.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var Xf = eN(1817),
      Yf = eN(1918),
      gf = eN(37488),
      Jf = eN(4529);

    function wf(NN) {
      let {
        character: nN,
        drawn: eN,
        onDrawn: ON
      } = NN;
      const VN = (0, tN.useRef)(null),
        KN = (0, gf.b)(nN);
      return (0, dN.jsx)("div", {
        className: uN()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: eN
        }),
        children: (0, dN.jsx)(tN.Suspense, {
          fallback: null,
          children: (0, dN.jsx)(Jf.b, {
            ref: VN,
            framing: "store",
            turntableFromYaw: eN ? KN.yaw : null,
            onReady: () => {
              var NN, eN;
              null === (NN = VN.current) || void 0 === NN || NN.setOrbit(KN), null === (eN = VN.current) || void 0 === eN || eN.setAllCosmetics(Yf.c[nN].cosmetics)
            },
            onDrawn: ON
          })
        })
      })
    }
    var Zf = eN(4614),
      bf = eN(4622),
      Gf = eN(4629),
      sf = eN(4758);
    const of = {
      common: "StoreCharacterCardCommon",
      uncommon: "StoreCharacterCardUncommon",
      rare: "StoreCharacterCardRare",
      epic: "StoreCharacterCardEpic",
      legendary: "StoreCharacterCardLegendary",
      mythic: "StoreCharacterCardMythic",
      ultra: "StoreCharacterCardUltra"
    }, yf = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function Cf(NN) {
      var nN;
      let {
        tile: eN,
        seasonPass: ON,
        canGoLive: VN,
        live: FN,
        busy: fN,
        highlight: rN,
        onLiveStart: LN,
        onLiveEnd: BN,
        onOpen: jN,
        onAct: TN,
        onNeedRecipient: hN
      } = NN;
      const {
        t: RN
      } = (0, HN.D)(), {
        pack: XN,
        state: YN
      } = eN, gN = DF.b[XN], JN = (0, DF.d)(XN), iN = (0, WF.o)(XN), wN = SF.f[iN], ZN = yf.has(iN), {
        tier: bN
      } = gN, GN = (0, Gf.f)(XN), sN = "legendary" === bN || "mythic" === bN || "ultra" === bN, cN = (0, tN.useRef)(null);
      (0, Xf.c)(cN, "epic" === bN || sN || ZN);
      const [oN, yN] = (0, tN.useState)(!1);
      return !FN && oN && yN(!1), (0, dN.jsxs)("div", {
        ref: cN,
        className: uN()("StoreCharacterCard", of [bN], {
          StoreCharacterCardOwned: "owned" === YN || "recipientOwns" === YN,
          StoreCharacterCardGift: (0, AF.q)(YN),
          StoreCharacterCardItem: void 0 === JN
        }),
        onPointerMove: NN => {
          "mouse" !== NN.pointerType || 0 === NN.movementX && 0 === NN.movementY || !VN || FN || void 0 === JN || LN()
        },
        onPointerLeave: BN,
        children: [(0, dN.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: wN && (0, dN.jsx)(wN, {
            simple: !0
          })
        }), sN && (0, dN.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, dN.jsxs)(SN.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, jf.f)({
            kind: "pack",
            pack: XN
          }, Date.now()),
          "data-store-item": XN,
          onClick: NN => {
            (0, Tf.c)(NN) && (NN.preventDefault(), jN())
          },
          children: [(0, dN.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, dN.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, dN.jsx)("div", {
              className: uN()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: oN
              }),
              style: {
                backgroundImage: `url(${(0,WF.w)(XN)})`
              }
            }), FN && void 0 !== JN && (0, dN.jsx)(wf, {
              character: JN,
              drawn: oN,
              onDrawn: () => {
                yN(!0)
              }
            })]
          }), (0, dN.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (nN = gN.displayName) && void 0 !== nN ? nN : XN
          }), (0, dN.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, dN.jsx)(Zf.d, {
              tier: bN
            }), GN && (0, dN.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, dN.jsx)(KN.d, {
                name: "film"
              }), RN("packPerks:badgeAnimated")]
            }), null !== ON && (0, hf.I)(ON, XN) && (0, dN.jsx)("span", {
              className: "StoreTierLabel StoreCharacterInSeasonPass",
              children: RN("store:inBlockPass", {
                emoji: ON.emoji
              })
            })]
          })]
        }), (0, dN.jsx)("div", {
          className: "StoreCharacterScrim"
        }), ZN && (0, dN.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, dN.jsx)(Rf, {})
        }), (0, dN.jsx)(bf.c, {
          pack: XN,
          iconOnly: !0,
          className: uN()({
            PackAnimatedBadgeBelowOwned: "owned" === YN
          })
        }), "owned" === YN && (0, dN.jsx)("span", {
          className: "StoreCharacterOwned",
          title: RN("general:owned"),
          "aria-label": RN("general:owned"),
          children: (0, dN.jsx)(KN.d, {
            name: "check"
          })
        }), (0, dN.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, dN.jsx)(AF.k, {
            state: YN,
            item: XN,
            price: (0, pF.d)(XN),
            busy: fN,
            highlight: rN,
            onAct: TN,
            onNeedRecipient: hN
          })
        })]
      })
    }

    function Mf(NN) {
      let {
        tiles: nN,
        busy: eN,
        highlightItem: ON,
        onOpen: VN,
        onAct: uN,
        onNeedRecipient: KN,
        livePack: HN,
        setLivePack: FN
      } = NN;
      const [fN] = (0, tN.useState)(EF.m), rN = (0, sf.e)();
      return (0, dN.jsx)("div", {
        className: "StoreCharacterGrid",
        children: nN.map((NN => (0, dN.jsx)(Cf, {
          tile: NN,
          seasonPass: rN,
          canGoLive: !fN,
          live: HN === NN.pack,
          busy: eN,
          highlight: ON === NN.pack,
          onLiveStart: () => {
            FN(NN.pack)
          },
          onLiveEnd: () => {
            FN((nN => nN === NN.pack ? null : nN))
          },
          onOpen: () => {
            VN(NN.pack)
          },
          onAct: () => {
            uN(NN.pack)
          },
          onNeedRecipient: KN
        }, NN.pack)))
      })
    }
    var Df = eN(37502);

    function pf(NN) {
      let {
        title: nN
      } = NN;
      return (0, dN.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, dN.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: nN
        })
      })
    }

    function vf(NN) {
      let {
        mountAtOnce: nN,
        children: eN
      } = NN;
      const ON = (0, tN.useRef)(null),
        [VN, uN] = (0, tN.useState)(nN),
        KN = (0, Df.d)();
      return (0, tN.useLayoutEffect)((() => {
        const NN = ON.current;
        NN && NN.getBoundingClientRect().top < NN.parentElement.getBoundingClientRect().bottom && uN(!0)
      }), []), VN || KN ? (0, dN.jsx)(dN.Fragment, {
        children: eN
      }) : (0, dN.jsx)("div", {
        ref: ON
      })
    }

    function If(NN) {
      let {
        layout: nN,
        mountAtOnce: eN,
        bundleGift: ON,
        superRankTotalDays: VN,
        busy: uN,
        highlightItem: KN,
        onOpen: FN,
        onAct: fN,
        onNeedRecipient: rN,
        dailyDropTile: LN,
        dealBanner: BN,
        rankWearer: jN,
        portrait: TN
      } = NN;
      const {
        t: hN
      } = (0, HN.D)(), RN = nN.packs.filter((NN => void 0 === (0, DF.d)(NN.pack) && !(0, DF.h)(NN.pack))), XN = nN.packs.filter((NN => void 0 !== (0, DF.d)(NN.pack))), YN = nN.packs.filter((NN => (0, DF.h)(NN.pack))), [gN, JN] = (0, tN.useState)(null), iN = null === gN;
      return (0, dN.jsxs)(dN.Fragment, {
        children: [(0, dN.jsx)(Mn.b, {
          className: "StoreSuperGems",
          gift: ON,
          highlightSku: KN,
          leadingTile: LN,
          afterLeadingTile: BN
        }), null !== nN.superRank && (0, dN.jsxs)(dN.Fragment, {
          children: [(0, dN.jsx)(pf, {
            title: hN("store:rank")
          }), (0, dN.jsx)(Bf, {
            state: nN.superRank.state,
            urgent: nN.superRank.urgent,
            daysLeft: nN.superRankDaysLeft,
            totalDays: VN,
            recipientHasSuperRank: nN.recipientHasSuperRank,
            wearer: jN,
            live: iN,
            portrait: TN,
            busy: uN,
            highlight: "superRank" === KN,
            onOpen: () => {
              FN("superRank")
            },
            onAct: () => {
              fN("superRank")
            },
            onNeedRecipient: rN
          })]
        }), (0, dN.jsxs)(vf, {
          mountAtOnce: eN,
          children: [RN.length > 0 && (0, dN.jsxs)(dN.Fragment, {
            children: [(0, dN.jsx)(pf, {
              title: hN("store:bundles")
            }), (0, dN.jsx)("div", {
              className: "StorePackGrid",
              children: RN.map((NN => (0, dN.jsx)(AF.d, {
                pack: NN.pack,
                state: NN.state,
                busy: uN,
                onOpen: () => {
                  FN(NN.pack)
                },
                onAct: () => {
                  fN(NN.pack)
                },
                onNeedRecipient: rN
              }, NN.pack)))
            })]
          }), (0, dN.jsxs)(vf, {
            mountAtOnce: eN,
            children: [(0, dN.jsx)(pf, {
              title: hN("store:characters")
            }), (0, dN.jsx)(Mf, {
              tiles: XN,
              busy: uN,
              highlightItem: KN,
              onOpen: FN,
              onAct: fN,
              onNeedRecipient: rN,
              livePack: gN,
              setLivePack: JN
            }), YN.length > 0 && (0, dN.jsxs)(dN.Fragment, {
              children: [(0, dN.jsx)(pf, {
                title: hN("store:premiumItems")
              }), (0, dN.jsx)(Mf, {
                tiles: YN,
                busy: uN,
                highlightItem: KN,
                onOpen: FN,
                onAct: fN,
                onNeedRecipient: rN,
                livePack: gN,
                setLivePack: JN
              })]
            })]
          })]
        })]
      })
    }

    function Sf(NN) {
      let {
        giftName: nN,
        onChooseRecipient: eN
      } = NN;
      const {
        t: tN
      } = (0, HN.D)();
      return nN ? (0, dN.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: tN("store:giftFor", {
          name: nN
        }),
        children: [QF.d, " ", tN("store:giftFor", {
          name: nN
        })]
      }) : (0, dN.jsxs)("div", {
        ...(0, fN.kb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: eN,
        children: [QF.d, " ", tN("store:chooseRecipient")]
      })
    }

    function kf(NN) {
      return (0, mN.e)(Date.now()) ? (0, dN.jsx)(Qf, {
        ...NN
      }) : (0, dN.jsx)(Uf, {
        ...NN
      })
    }

    function Uf(NN) {
      let {
        state: nN,
        wearer: eN,
        mode: tN,
        giftName: ON,
        busy: VN,
        highlight: uN,
        purchaseError: KN,
        onBack: FN,
        onChooseRecipient: fN,
        onAct: rN
      } = NN;
      const {
        t: LN
      } = (0, HN.D)(), BN = kn("gift" !== tN);
      return (0, dN.jsx)(ff, {
        tierId: PN.q.id,
        wearer: eN,
        onBack: FN,
        recipient: "gift" === tN && (0, dN.jsx)(Sf, {
          giftName: ON,
          onChooseRecipient: fN
        }),
        cta: (0, dN.jsx)(AF.k, {
          state: nN,
          item: "superRank",
          price: (0, EN.u)(Date.now()).price,
          busy: VN,
          highlight: uN,
          onAct: rN,
          onNeedRecipient: fN
        }),
        afterCta: (0, dN.jsxs)(dN.Fragment, {
          children: [BN && (0, dN.jsx)("span", {
            className: "StoreTileNote",
            children: BN.text
          }), (null === BN || void 0 === BN ? void 0 : BN.manageUrl) && (0, dN.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: BN.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: NN => {
              (0, wn.e)(NN, BN.manageUrl)
            },
            children: LN("payments:manageSubscription")
          }), KN && (0, dN.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: LN(KN)
          })]
        })
      })
    }

    function Qf(NN) {
      let {
        state: nN,
        daysLeft: eN,
        wearer: ON,
        mode: VN,
        giftName: uN,
        busy: KN,
        highlight: FN,
        purchaseError: fN,
        onBack: rN,
        onChooseRecipient: LN,
        onAct: BN
      } = NN;
      const {
        t: jN
      } = (0, HN.D)(), TN = Date.now(), hN = "gift" !== VN, RN = hN && "subscribed" === nN, XN = hN && !RN && "pending" !== nN && (0, Fn.subscriptionsSold)(), [YN, gN] = (0, tN.useState)(!0);
      return (0, dN.jsx)(ff, {
        tierId: PN.f.id,
        wearer: ON,
        onBack: rN,
        recipient: !hN && (0, dN.jsx)(Sf, {
          giftName: uN,
          onChooseRecipient: LN
        }),
        cta: (0, dN.jsxs)(dN.Fragment, {
          children: ["recharge" === nN && eN > 0 && (0, dN.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: df(jN, eN)
          }), XN && (0, dN.jsx)(Qn.e, {
            onOfferedChange: gN
          }), hN && (0, dN.jsx)(pn, {
            showing: !0
          }), !RN && (0, Nf.f)(PN.f.id, TN) && (0, dN.jsx)(AF.k, {
            state: nN,
            item: "superRank",
            price: (0, EN.u)(TN).price,
            busy: KN,
            highlight: FN,
            quiet: XN && YN,
            onAct: BN,
            onNeedRecipient: LN
          })]
        }),
        afterCta: fN && (0, dN.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: jN(fN)
        })
      })
    }
    var lf = eN(4521);
    var xf = eN(4283);

    function af(NN) {
      let {
        state: nN,
        view: eN,
        claiming: ON,
        onOpen: VN
      } = NN;
      const {
        t: KN
      } = (0, HN.D)(), rN = (0, tN.useRef)(null), LN = "ready" === eN.kind;
      return (0, Xf.c)(rN, LN), (0, dN.jsxs)("div", {
        ref: rN,
        className: uN()("DailyDropTile", {
          DailyDropTileReady: LN
        }),
        children: [LN && (0, dN.jsx)(FN.c, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, dN.jsx)("div", {
          className: "DailyDropTileTitle",
          children: KN("dailyDrop:name")
        }), (0, dN.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, dN.jsx)(xf.b, {
            className: "DailyDropTileBlock"
          }), (0, dN.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, dN.jsx)("span", {
              children: KN("dailyDrop:basicItems")
            }), " ", (0, dN.jsx)("span", {
              children: KN("dailyDrop:collected", {
                count: nN.collected.length,
                total: nN.total
              })
            })]
          })]
        }), "ready" === eN.kind && (0, dN.jsx)(fN.m, {
          className: "DailyDropTileOpen",
          onClick: VN,
          loading: ON,
          children: KN("dailyDrop:open")
        }), "waiting" === eN.kind && (0, dN.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: KN("dailyDrop:nextIn", {
            count: eN.hours
          })
        })]
      })
    }
    var Pf = eN(3064),
      Ef = eN(2725);
    const mf = Math.PI / 180;

    function Wf(NN) {
      return NN / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function zf(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const tN = (NN / (2 * Math.PI / eN) % eN + eN) % eN;
      let ON = null,
        VN = 1 / 0;
      for (let uN = 0; uN < eN; uN++) {
        if (!nN[uN]) continue;
        const NN = Math.abs(uN - tN),
          KN = Math.min(NN, eN - NN);
        KN < VN && (ON = uN, VN = KN)
      }
      return ON
    }

    function qf(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const tN = zf(NN, nN, eN);
      if (null === tN) return NN;
      const ON = Wf(tN, eN) - NN;
      return NN + ON - 2 * Math.PI * Math.round(ON / (2 * Math.PI))
    }
    const Af = 32;

    function Nr(NN) {
      if (0 === NN.width || 0 === NN.height) return !0;
      const nN = document.createElement("canvas");
      nN.width = Af, nN.height = Af;
      const eN = nN.getContext("2d", {
        willReadFrequently: !0
      });
      if (!eN) return !0;
      eN.drawImage(NN, 0, 0, Af, Af);
      const {
        data: tN
      } = eN.getImageData(0, 0, Af, Af);
      for (let ON = 3; ON < tN.length; ON += 4)
        if (tN[ON] > 0) return !1;
      return !0
    }

    function nr(NN) {
      NN.width = 0, NN.height = 0
    }

    function er() {
      return "hidden" === document.visibilityState
    }
    async function tr(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (er() ? new Promise((NN => {
          const nN = () => {
            er() || (document.removeEventListener("visibilitychange", nN), NN())
          };
          document.addEventListener("visibilitychange", nN)
        })) : Promise.resolve());
        const eN = Math.min(nN(), 1e3);
        if (eN <= 0) return null;
        const tN = await NN.captureFrame(eN);
        if (null !== tN || !er()) return null !== tN && Nr(tN) ? (nr(tN), null) : tN
      }
    }
    async function Or(NN, nN) {
      const eN = performance.now();
      let tN = 0,
        ON = er() ? eN : null;
      const VN = () => {
          er() ? ON ??= performance.now() : null !== ON && (tN += performance.now() - ON, ON = null)
        },
        uN = () => {
          const NN = performance.now();
          return 3e3 - (NN - eN - tN - (null === ON ? 0 : NN - ON))
        };
      document.addEventListener("visibilitychange", VN);
      try {
        let eN = await tr(NN);
        for (; null === eN && nN() && uN() > 0;) eN = await tr(NN, uN);
        return eN
      } finally {
        document.removeEventListener("visibilitychange", VN)
      }
    }
    var Vr = eN(3953);

    function ur(NN) {
      let {
        cosmetics: nN
      } = NN;
      return (0, dN.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, dN.jsx)(Vr.e, {
          cosmetics: nN
        })
      })
    }

    function Kr(NN) {
      let {
        worn: nN,
        eO: eN,
        tO: ON,
        prompting: VN,
        className: FN
      } = NN;
      const {
        t: fN
      } = (0, HN.D)(), rN = (0, tN.useRef)(null), [LN, BN] = (0, tN.useState)(null), [jN, TN] = (0, tN.useState)(!1), [hN, RN] = (0, tN.useState)(!1), XN = (0, tN.useRef)([]), YN = (0, tN.useRef)(null), gN = (0, tN.useRef)(0), JN = (0, tN.useRef)(null), iN = (0, tN.useRef)(!0), wN = (0, tN.useCallback)((() => {
        const NN = YN.current,
          nN = XN.current,
          eN = zf(gN.current, nN),
          tN = null === eN ? null : nN[eN],
          ON = null === NN || void 0 === NN ? void 0 : NN.getContext("2d");
        NN && tN && ON && (NN.width === tN.width && NN.height === tN.height || (NN.width = tN.width, NN.height = tN.height), ON.clearRect(0, 0, NN.width, NN.height), ON.drawImage(tN, 0, 0))
      }), []);
      async function ZN(NN, nN) {
        const eN = performance.now(),
          tN = () => rN.current === NN;
        let ON = 0;
        for (const VN of function() {
            let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const nN = [],
              eN = new Set;
            for (let tN = NN / 2; tN >= 1 && Number.isInteger(tN); tN /= 2)
              for (let ON = 0; ON < NN; ON += tN) eN.has(ON) || (eN.add(ON), nN.push(ON));
            for (let tN = 0; tN < NN; tN++) eN.has(tN) || nN.push(tN);
            return nN
          }()) {
          if (!tN()) break;
          NN.turnCamera(Wf(VN));
          const eN = 0 === VN ? await Or(nN, tN) : await tr(nN);
          if (!tN()) {
            null !== eN && nr(eN);
            break
          }
          if (null !== eN) XN.current[VN] = eN, ON++, 0 === VN && BN("stills");
          else if (0 === VN) break
        }
        ON > 0 && console.info(`Lucky Skin Block's Before: ${ON} stills in ${Math.round(performance.now()-eN)} ms`)
      }

      function GN(NN) {
        var nN, eN;
        (null === (nN = JN.current) || void 0 === nN ? void 0 : nN.pointerId) === NN.pointerId && (JN.current = null, iN.current || (gN.current = qf(gN.current, XN.current), wN(), null === (eN = rN.current) || void 0 === eN || eN.turnCamera(gN.current)))
      }(0, tN.useEffect)((() => {
        "stills" === LN && wN()
      }), [LN, wN]), (0, tN.useEffect)((() => () => {
        for (const NN of XN.current) NN && nr(NN);
        XN.current = []
      }), []);
      const sN = VN && !hN,
        cN = sN ? {
          onPointerDown: NN => {
            null === JN.current && (NN.currentTarget.setPointerCapture(NN.pointerId), JN.current = {
              pointerId: NN.pointerId,
              startX: NN.clientX,
              startTurn: gN.current
            })
          },
          onPointerMove: NN => {
            const nN = JN.current;
            var eN;
            null !== nN && nN.pointerId === NN.pointerId && (gN.current = nN.startTurn - (NN.clientX - nN.startX) * mf, wN(), iN.current || null === (eN = rN.current) || void 0 === eN || eN.turnCamera(gN.current))
          },
          onPointerUp: GN,
          onPointerCancel: GN
        } : {};
      return (0, dN.jsxs)("div", {
        className: uN()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: sN
        }, FN),
        children: [(0, dN.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, dN.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            ...cN,
            children: ["stills" === LN && (0, dN.jsx)("canvas", {
              ref: YN,
              className: "DailyDropRevealBeforeStill"
            }), "head" === LN && (0, dN.jsx)(ur, {
              cosmetics: nN
            }), null === LN && (0, dN.jsx)(bN.c, {})]
          }), (0, dN.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: fN("dailyDrop:before")
          })]
        }), (0, dN.jsx)(KN.d, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, dN.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, dN.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            children: [(0, dN.jsx)("div", {
              className: uN()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: jN
              }),
              children: (0, dN.jsx)(tN.Suspense, {
                fallback: null,
                children: (0, dN.jsx)(Jf.b, {
                  onNoWebGl: () => {
                    BN("head"), RN(!0)
                  },
                  ref: rN,
                  onReady: () => {
                    var NN, eN;
                    null === (NN = rN.current) || void 0 === NN || NN.resetCamera(), null === (eN = rN.current) || void 0 === eN || eN.setAllCosmetics(nN)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const NN = rN.current;
                        if (!NN) return;
                        const nN = NN.getDevTools();
                        try {
                          nN && await ZN(NN, nN)
                        } catch (VN) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", VN)
                        } finally {
                          iN.current = !1
                        }
                        if (rN.current !== NN) return;
                        XN.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, Me.w)("daily_drop.before_head", "no_front_still"), BN("head")), null === JN.current && (gN.current = qf(gN.current, XN.current)), NN.turnCamera(gN.current), wN(), NN.updateCosmetic(eN, ON);
                        const tN = new Promise((NN => {
                          setTimeout(NN, 1e4)
                        }));
                        await Promise.race([NN.ensureReadyForCapture(eN), tN]).catch((NN => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", NN)
                        })), rN.current === NN && TN(!0)
                      }()
                    }))
                  }
                })
              })
            }), hN && (FK.L.includes(eN) ? (0, dN.jsx)(ur, {
              cosmetics: {
                ...nN,
                [eN]: ON
              }
            }) : (0, dN.jsx)("img", {
              className: "DailyDropRevealAfterPiece",
              src: `/textures/charSkins/previews/${(0,Pf.n)(eN,ON).previewTex}.png`,
              alt: "",
              draggable: !1
            })), !jN && !hN && (0, dN.jsx)(bN.c, {}), (0, dN.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...cN
            })]
          }), (0, dN.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: fN("dailyDrop:after")
          })]
        })]
      })
    }
    const Hr = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      Fr = {
        opening: 900,
        shrinking: 700
      };

    function fr(NN) {
      let {
        drop: nN,
        onClose: eN
      } = NN;
      const {
        t: ON
      } = (0, HN.D)(), {
        userContext: VN
      } = (0, RN.b)(), {
        state: FN,
        view: rN
      } = (0, Me.D)(), [LN, BN] = (0, tN.useState)("closed"), [jN] = (0, tN.useState)((() => ({
        ...VN.getPlayerCosmetics()
      }))), [TN] = (0, tN.useState)((() => (0, Me.k)(nN, jN))), [hN, XN] = (0, tN.useState)(!1), [YN, gN] = (0, tN.useState)(!1), [JN] = (0, tN.useState)((() => null === FN ? Promise.resolve(null) : Se(FN))), [iN, wN] = (0, tN.useState)(null), ZN = (0, oe.e)(), {
        gameState: bN
      } = (0, sN.s)(["gameState"]);
      async function GN() {
        const NN = await JN;
        ZN.current && (null === NN ? (eN(), async function(NN) {
          let nN = null;
          try {
            const eN = await Ie();
            null === NN || NN.remindersOn || null !== ve.h.getItem(eN) || (nN = eN)
          } catch (tN) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", tN)
          }
          if (null === nN) return void await (0, De.j)("dailyDrop");
          const eN = nN;
          await (0, De.j)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              ve.h.setItem(eN, !0), Ue(null)
            }
          })
        }(FN)) : ((0, De.f)(), wN(NN), BN("remind")))
      }

      function cN(NN) {
        null !== iN && function(NN, nN) {
          ve.h.setItem(NN.askedKey, !0), (0, ce.j)(), (0, Me.w)("daily_drop.remind", nN ? "yes" : "no"), nN && Ue(NN.requester)
        }(iN, NN), eN()
      }(0, tN.useEffect)((() => {
        (0, Me.w)("daily_drop.reveal_step", LN)
      }), [LN]), (0, tN.useEffect)((() => {
        const NN = Fr[LN];
        if (void 0 === NN) return;
        const nN = setTimeout((() => {
          BN(Hr[LN])
        }), NN);
        return () => {
          clearTimeout(nN)
        }
      }), [LN]);
      const oN = ON(`dailyDrop:kind_${TN.eO}`),
        yN = FN && ON("dailyDrop:collected", {
          count: FN.collected.length,
          total: FN.total
        }),
        CN = "revealed" === LN || "shrinking" === LN,
        MN = "equip" !== LN && "remind" !== LN;
      return (0, dN.jsx)(ou.c, {
        className: "DailyDropRevealScreen",
        close: "remind" === LN ? () => {
          cN(!1)
        } : eN,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, dN.jsxs)("div", {
          className: uN()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === LN,
            DailyDropRevealShrinking: "shrinking" === LN,
            DailyDropRevealFiguresShown: "shrinking" === LN || "equip" === LN || "remind" === LN
          }),
          children: [(0, dN.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, dN.jsx)(Kr, {
              className: "DailyDropRevealStageFigures",
              worn: jN,
              eO: TN.eO,
              tO: TN.tO,
              prompting: !MN
            }), ("closed" === LN || "opening" === LN) && (0, dN.jsx)(xf.b, {
              className: "DailyDropRevealBlock",
              open: "opening" === LN
            }), CN && (0, dN.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, dN.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,Pf.n)(TN.eO,TN.tO).previewTex}.png`,
                alt: oN,
                draggable: !1
              })
            })]
          }), MN && (0, dN.jsxs)(dN.Fragment, {
            children: [(0, dN.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, dN.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: CN ? oN : ON("dailyDrop:name")
              }), "closed" === LN && (0, dN.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: ON("dailyDrop:tapToOpen")
              }), "revealed" === LN && (0, dN.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: ON("dailyDrop:tapToContinue")
              })]
            }), (0, dN.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": ON("closed" === LN ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                BN(Hr[LN])
              }
            })]
          }), "equip" === LN && (0, dN.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, dN.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: oN
            }), (0, dN.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: ON("dailyDrop:equipQuestion")
            }), (0, dN.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, dN.jsx)(fN.f, {
                className: "DailyDropRevealButton",
                disabled: hN,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, Me.w)("daily_drop.not_now", nN), GN()
                },
                children: ON("dailyDrop:notNow")
              }), (0, dN.jsx)(fN.f, {
                className: "DailyDropRevealButton",
                loading: hN,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, Me.w)("daily_drop.equip", nN), XN(!0), gN(!1);
                    try {
                      await (0, Me.g)(VN, TN.eO, TN.tO)
                    } catch (NN) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", NN), XN(!1), void gN(!0)
                    }
                    await GN()
                  }()
                },
                children: ON("dailyDrop:equip")
              })]
            }), YN && (0, dN.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: ON("dailyDrop:equipFailed")
            }), !(0, sN.h)(bN) && (0, dN.jsxs)(Ef.c, {
              disabled: hN,
              onClick: () => {
                var NN;
                (0, Me.w)("daily_drop.customise", nN), NN = TN.eO, nt.k.dr(iu, NN), sN.d.set({
                  openEverythingMenuName: ne.o.CUSTOMISATION
                }), eN()
              },
              children: [ON("dailyDrop:customise"), " ", (0, dN.jsx)(KN.d, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), yN && (0, dN.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [yN, "waiting" === (null === rN || void 0 === rN ? void 0 : rN.kind) && ` \xb7 ${ON("dailyDrop:nextInInline",{count:rN.hours})}`]
            })]
          }), "remind" === LN && (0, dN.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, dN.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: ON("dailyDrop:remindTitle")
            }), (0, dN.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: ON("dailyDrop:remindSubtitle")
            }), (0, dN.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, dN.jsx)(fN.f, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  cN(!1)
                },
                children: ON("dailyDrop:remindNo")
              }), (0, dN.jsx)(fN.m, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  cN(!0)
                },
                children: ON("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function rr() {
      const NN = null !== fV.appBridge.appHello && null === (0, Fn.appHelloStore)(),
        [nN, eN] = (0, tN.useState)((() => NN && !0 === (0, YV.e)(XV.E)));
      return (0, tN.useEffect)((() => {
        if (!NN) return;
        let nN = !0;
        return (0, YV.i)(XV.E).then((NN => {
          nN && null !== NN && eN(NN)
        })), () => {
          nN = !1
        }
      }), [NN]), NN && nN
    }

    function dr() {
      const {
        t: NN
      } = (0, HN.D)();
      return rr() ? (0, dN.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: NN("dailyDrop:updateAppToBuy")
      }) : null
    }

    function Lr(NN, nN) {
      const {
        t: eN
      } = (0, HN.D)(), ON = function(NN, nN) {
        const {
          state: eN,
          view: ON
        } = (0, Me.D)(), [VN, uN] = (0, tN.useState)(!1), [KN, HN] = (0, tN.useState)(!1), [FN, fN] = (0, tN.useState)(null), rN = (0, tN.useRef)(null), dN = (0, tN.useRef)(!1), LN = nN && "ready" === (null === ON || void 0 === ON ? void 0 : ON.kind);
        (0, tN.useEffect)((() => {
          NN ? LN && !dN.current && (dN.current = !0, (0, Me.w)("daily_drop.shown", "tile")) : dN.current = !1
        }), [NN, LN]), (0, tN.useEffect)((() => {
          NN || (hN(), HN(!1))
        }), [NN]);
        const BN = NN && null === FN && !(0, Me.t)(ON);
        (0, tN.useEffect)((() => {
          BN && sN.d.set({
            openEverythingMenuName: ne.o.CUSTOMISATION
          })
        }), [BN]);
        const jN = (0, tN.useRef)(!1),
          TN = (0, tN.useRef)(NN);

        function hN() {
          null !== rN.current && (rN.current = null, fN(null))
        }
        return TN.current = NN, {
          state: eN,
          view: ON,
          claiming: VN,
          claimFailed: KN,
          reveal: FN,
          open: async function() {
            if (!jN.current) {
              jN.current = !0, uN(!0), HN(!1);
              try {
                const {
                  state: NN,
                  drop: nN
                } = await (0, Me.d)();
                if (null === NN || null === nN) return;
                if (!TN.current) return;
                (0, Me.w)("daily_drop.open", nN), rN.current = {
                  state: NN,
                  drop: nN
                }, fN(rN.current)
              } catch (NN) {
                console.error("Failed to claim the Lucky Skin Block", NN), TN.current && HN(!0)
              } finally {
                jN.current = !1, uN(!1)
              }
            }
          },
          closeReveal: hN
        }
      }(NN, nN);
      return {
        shown: (0, Me.t)(ON.view) || null !== ON.reveal,
        tile: ON.state && ON.view && (0, dN.jsx)(af, {
          state: ON.state,
          view: ON.view,
          claiming: ON.claiming,
          onOpen: ON.open
        }),
        claimFailed: ON.claimFailed && (0, dN.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: eN("dailyDrop:claimFailed")
        }),
        reveal: ON.reveal && (0, dN.jsx)(fr, {
          drop: ON.reveal.drop,
          onClose: ON.closeReveal
        })
      }
    }

    function Br(NN) {
      let {
        show: nN
      } = NN;
      const eN = Lr(nN, nN);
      return (0, vn.E)(nN && eN.shown, (0, vn.I)(), (NN => {
        (0, Me.w)("daily_drop.store_only_open", NN)
      })), nN && eN.shown ? (0, dN.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [eN.claimFailed, eN.tile && (0, dN.jsxs)("div", {
          className: "StoreDailyDropOnlyTile",
          children: [eN.tile, (0, dN.jsx)(dr, {})]
        }), eN.reveal]
      }) : null
    }
    var jr = eN(4295),
      Tr = eN(4679),
      hr = eN(37506),
      Rr = eN(37514);

    function Xr(NN) {
      let {
        view: nN,
        highlight: eN,
        scrollSignal: ON,
        onScrolledIntoView: VN
      } = NN;
      const {
        t: uN
      } = (0, HN.D)(), {
        purchaseUnderWay: KN,
        notice: FN,
        needsLogin: fN,
        buyPack: rN
      } = (0, Rr.e)("banner");
      (0, jr.W)(nN.arm, "banner");
      const LN = (0, tN.useRef)(null);
      return (0, tN.useEffect)((() => {
        var NN;
        ON > 0 && (null === (NN = LN.current) || void 0 === NN || NN.scrollIntoView({
          block: "nearest"
        }), VN())
      }), [ON]), (0, dN.jsxs)("div", {
        ref: LN,
        className: "NewPlayerDealBanner",
        children: [(0, dN.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, dN.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: uN("newPlayerDeal:title")
          }), (0, dN.jsx)(hr.d, {
            endsAt: nN.endsAt
          })]
        }), (0, dN.jsx)(hr.g, {
          view: nN,
          needsLogin: fN,
          busy: KN,
          highlight: eN,
          onBuy: NN => {
            rN(nN, NN)
          }
        }), (0, dN.jsx)(Tr.h, {
          notice: FN,
          className: "SmallTextBold NewPlayerDealNotice"
        })]
      })
    }
    eN(37508);
    var Yr = eN(3964),
      gr = eN(4297);

    function Jr(NN) {
      let {
        wallet: nN,
        close: eN
      } = NN;
      const {
        t: tN
      } = (0, HN.D)();
      return (0, dN.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, dN.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, dN.jsx)("span", {
            children: tN("newPlayerDeal:giftable")
          }), (0, dN.jsx)(Yr.e, {
            amount: (0, en.getGiftableBalance)(nN)
          }), (0, dN.jsx)("span", {
            children: tN("newPlayerDeal:ungiftable")
          }), (0, dN.jsx)(Yr.e, {
            amount: nN.ungiftable
          })]
        }), (0, dN.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: tN("newPlayerDeal:ungiftableWhy")
        }), (0, dN.jsx)(fN.m, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: eN,
          children: tN("general:ok")
        })]
      })
    }

    function ir(NN) {
      nn.NotificationProvider.showCustomPopup({
        body: nN => (0, dN.jsx)(Jr, {
          wallet: NN,
          close: nN
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const wr = {
      kind: "board"
    };
    let Zr = !1;
    (0, vn.s)(Gn.prefetchBillingOfferings);
    const br = (0, tN.memo)((function(NN) {
      var nN;
      let {
        show: ON
      } = NN;
      const {
        t: VN
      } = (0, HN.D)(), {
        userContext: KN
      } = (0, RN.b)(), FN = (0, Fn.usePurchasesAllowed)(), fN = KN !== MN.NULL_USER_CONTEXT, rN = (0, lF.l)(KN, ON), [LN, BN] = (0, YN.b)(), {
        page: jN,
        urlMode: TN,
        goTo: hN
      } = (0, xF.f)(), XN = function(NN) {
        return "superRank" === NN.kind ? "superRank" : "pack" === NN.kind ? NN.pack : null
      }(jN), {
        openEverythingMenuName: gN,
        gameState: JN
      } = (0, sN.s)(["openEverythingMenuName", "gameState"]), iN = null !== gN, wN = "landingPage" === JN;
      ! function(NN, nN) {
        const [ON] = (0, tN.useState)(EF.m), [VN, uN] = (0, tN.useState)(!1);
        ON && nN && !VN && uN(!0);
        const KN = (0, GO.x)(),
          HN = ON && VN && NN && !KN;
        (0, tN.useEffect)((() => {
          if (!HN) return;
          let NN = null,
            nN = null,
            tN = null;
          const ON = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, Ln.getBillingClient)().purchaseUnderWay,
            VN = () => {
              var eN;
              null === (eN = tN) || void 0 === eN || eN(), tN = null, null !== NN && (clearTimeout(NN), NN = null), null !== nN && (clearTimeout(nN), nN = null)
            },
            uN = () => {
              (0, aF.s)(!1), (0, aF.q)(!1), VN(), NN = setTimeout((() => {
                NN = null, tN = (0, PF.b)((() => {
                  tN = null, ON() ? uN() : ((0, aF.s)(!0), nN = setTimeout((() => {
                    nN = null, tN = (0, PF.b)((() => {
                      tN = null, ON() ? uN() : (0, aF.q)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => eN(6700))).then((NN => {
                    NN.startBackgroundGameSetup()
                  }), (NN => {
                    console.warn("Background game setup: its chunk failed to load", NN)
                  })))
                }))
              }), 2e3)
            };
          for (const eN of mF) window.addEventListener(eN, uN, {
            capture: !0,
            passive: !0
          });
          return uN(), () => {
            for (const NN of mF) window.removeEventListener(NN, uN, {
              capture: !0
            });
            VN(), (0, aF.s)(!1), (0, aF.q)(!1)
          }
        }), [HN])
      }(ON && iN && wN, "pack" === jN.kind), (0, Hn.h)(ON), (0, tN.useEffect)((() => {
        iN && (0, Gn.prefetchBillingOfferings)()
      }), [iN]), (0, tN.useEffect)((() => {
        iN && !ON && wN && (0, WF.y)()
      }), [iN, ON, wN]);
      const [ZN, bN] = (0, tN.useState)(0), [GN, cN] = (0, tN.useState)(null), [oN, yN] = (0, tN.useState)(null), [CN, DN] = (0, tN.useState)(null), [pN, vN] = (0, tN.useState)(null), [SN, kN] = (0, tN.useState)(0), UN = (0, tN.useRef)(null), QN = (0, tN.useRef)(null), lN = (0, tN.useRef)(null), xN = (0, tN.useRef)(null), aN = (0, tN.useRef)(!1), PN = (0, vn.I)(), mN = (0, tN.useRef)(0);

      function WN() {
        bN((NN => NN + 1))
      }(0, tN.useEffect)((() => {
        if (ON) {
          if (Zr = !0, (0, vn.k)(), PN && PN.seq !== mN.current) {
            var NN;
            mN.current = PN.seq, "loginResume" !== PN.source && (0, vn.A)();
            const nN = (0, vn.e)(PN);
            TN || hN(nN), vN(null !== (NN = PN.highlight) && void 0 !== NN ? NN : null);
            const eN = "newPlayerDeal" === PN.source || "loginResume" === PN.source && void 0 !== PN.highlight && (0, jr.h)(KN).includes(PN.highlight);
            kN((NN => eN ? NN + 1 : 0)), yN(null), "gift" === PN.mode && PN.giftRecipientName ? rN.choose(PN.giftRecipientName, "prefilled") : rN.clear(), "gift" !== PN.mode || PN.giftRecipientName || WN()
          }
        } else kN(0)
      }), [ON, PN]), (0, vn.E)(ON, PN, (NN => {
        (0, Pn.reportAnalyticsClick)({
          id: "store.open",
          value: NN
        })
      }));
      const zN = (0, jr.S)(),
        qN = null !== pN && null === zN && null === (0, jr.i)((0, jr.d)(KN)) && (0, jr.h)(KN).includes(pN);
      (0, tN.useEffect)((() => {
        if (!pN) return;
        const NN = setTimeout((() => {
          vN(null)
        }), qN ? 15e3 : 4e3);
        return () => {
          clearTimeout(NN)
        }
      }), [pN, qN]), (0, tN.useLayoutEffect)((() => {
        const NN = UN.current;
        if (!ON || !NN) return lN.current = null, void(xN.current = null);
        var nN;
        if (XN) lN.current = XN, null === (nN = NN.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === nN || nN.focus();
        else if (lN.current) {
          const nN = xN.current;
          null !== nN && (NN.scrollTop = nN);
          const eN = NN.querySelector(`[data-store-item="${lN.current}"]`);
          if (eN) {
            const tN = eN.getBoundingClientRect(),
              ON = NN.getBoundingClientRect();
            eN.focus({
              preventScroll: null !== nN && tN.bottom > ON.top && tN.top < ON.bottom
            })
          }
          lN.current = null
        }
      }), [XN, ON]), (0, tN.useEffect)((() => {
        yN(null)
      }), [rN.query, XN]), (0, tN.useEffect)((() => {
        if (!CN) return;
        const NN = setTimeout((() => {
          DN(null)
        }), 8e3);
        return () => {
          clearTimeout(NN)
        }
      }), [CN]);
      const AN = KN.superRankInfo,
        Nn = KN.getOwnedCosmeticPacks(),
        nn = (0, QF.t)(rN.query),
        tn = (0, QF.g)({
          mode: nn,
          playerKnown: fN,
          superRankInfo: AN,
          soldTierId: (0, EN.u)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: Nn,
          packs: DF.q,
          recipient: rN.recipient
        }),
        On = KN.isLoggedIn();
      (0, tN.useEffect)((() => {
        if (!On || !ON) return;
        const NN = (0, jr.h)(KN),
          nN = (0, vn.A)((nN => !0 !== nN.newPlayerDeal && !NN.includes(nN.item))),
          eN = nN && (0, QF.r)(nN, DF.q);
        nN && eN && ((0, Pn.reportAnalyticsClick)({
          id: "store.login_resume",
          value: nN.item
        }), (0, vn.m)(eN))
      }), [On, ON]);
      const Vn = ON && "gift" === nn,
        un = (0, tN.useRef)(Vn);
      un.current = Vn;
      const Kn = "none" !== rN.recipient.status,
        fn = (0, tN.useRef)(!1);
      (0, tN.useEffect)((() => {
        Vn ? Kn && !fn.current && (fn.current = !0, async function(NN) {
          var nN;
          if ("gift" === (null === (nN = (0, gr.l)()) || void 0 === nN ? void 0 : nN.show)) return void ir(gr.d);
          const eN = await (0, en.getPremiumCurrencyWallet)();
          null !== eN && eN.ungiftable > 0 && NN() && ir(eN)
        }((() => un.current))) : fn.current = !1
      }), [Vn, Kn]);
      const rn = (0, QF.v)({
        superRankDaysLeft: tn.superRankDaysLeft,
        openedThisSession: Zr || ON,
        seenNewItems: (0, vn.i)()
      });
      (0, tN.useEffect)((() => {
        (0, vn.w)(rn)
      }), [rn]);
      const dn = "self" === nn,
        Bn = Lr(ON, ON && dn && "board" === jN.kind);
      if (!ON || !FN) return null;
      const jn = BN > LN && LN <= 700,
        Tn = !jn && BN <= 420,
        hn = "gift" === nn ? (0, QF.n)(rN.recipient) : null,
        Rn = null !== GN,
        Xn = "gift" === nn ? {
          name: hn,
          cosmetics: rN.recipientCosmetics,
          gift: !0
        } : {
          name: fN && KN.getPlayerName() || null,
          cosmetics: KN.getPlayerCosmetics(),
          gift: !1
        };

      function Yn(NN, nN) {
        (0, Pn.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${nN?"gift":"self"}:${NN}`
        }), nN && (rN.recordGift(nN.name, NN), gn(nN))
      }

      function gn(NN) {
        (0, lF.h)({
          name: NN.name,
          cosmetics: NN.cosmetics
        }), hN(wr), DN((nN => {
          var eN;
          return {
            name: NN.name,
            seq: (null !== (eN = null === nN || void 0 === nN ? void 0 : nN.seq) && void 0 !== eN ? eN : 0) + 1
          }
        }))
      }
      async function Jn(NN) {
        var nN, eN;
        if (aN.current) return;
        yN(null), vN(null);
        const tN = "gift" === nn ? {
          name: (0, QF.n)(rN.recipient),
          cosmetics: rN.recipientCosmetics
        } : null;
        if (tN && !tN.name) return void WN();
        const ON = "superRank" === NN ? (0, EN.u)(Date.now()).id : (0, pF.b)(NN),
          VN = (0, vn.h)();
        aN.current = !0;
        const uN = await (0, kF.f)(ON, null !== (nN = null === tN || void 0 === tN ? void 0 : tN.name) && void 0 !== nN ? nN : null, IN.f, VN);
        if (aN.current = !1, !uN) return;
        cN(NN);
        const KN = await en.premiumCurrencyWalletStore.purchase(ON, null !== (eN = null === tN || void 0 === tN ? void 0 : tN.name) && void 0 !== eN ? eN : null, uN, VN);
        if (cN(null), KN) return KN === vF.e.rankTierNotSold && (0, Hn.d)(ON), void yN(KN);
        Yn(NN, tN), tN ? (0, UF.e)(uN) : (0, lf.b)(ON)
      }
      const wn = uN()("Store", {
        StoreGift: "gift" === nn,
        StorePortrait: jn,
        StoreCompact: Tn
      });
      if ("pack" === jN.kind) {
        const NN = jN.pack,
          nN = tn.packs.find((nN => nN.pack === NN)),
          eN = "error" === rN.recipient.status ? rN.recipient.error : null,
          tN = null !== oN && void 0 !== oN ? oN : eN;
        return (0, dN.jsx)("div", {
          ref: UN,
          className: "CosmeticShopContainer",
          children: (0, dN.jsx)(SF.b, {
            pack: NN,
            onBack: () => {
              hN(wr)
            },
            onPurchased: () => {
              Yn(NN, null)
            },
            giftCta: nN && (0, dN.jsx)(AF.k, {
              state: "gift" === nn ? nN.state : "needsRecipient",
              item: NN,
              price: (Zn = NN, "superRank" === Zn ? (0, EN.u)(Date.now()).price : (0, pF.d)(Zn)),
              busy: Rn,
              onAct: () => {
                Jn(NN)
              },
              onNeedRecipient: () => {
                QN.current ? QN.current.focus() : (hN(wr), WN())
              },
              highlight: pN === NN
            }),
            giftNote: tN && VN(tN),
            recipientInput: (0, dN.jsx)(qF.e, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: VN("socialBar:enterPlayerName"),
              giftRecipient: rN,
              inputRef: QN,
              text: rN.query
            }),
            onBuyForYourself: rN.clear,
            ownedPacks: Nn,
            startAsGift: "gift" === nn,
            highlightCta: pN === NN
          }, NN)
        })
      }
      var Zn;
      return "superRank" === jN.kind && null !== tn.superRank ? (0, dN.jsx)("div", {
        ref: UN,
        className: uN()(wn, "StoreDetailView"),
        children: (0, dN.jsx)(kf, {
          state: tn.superRank.state,
          daysLeft: tn.superRankDaysLeft,
          wearer: Xn,
          mode: nn,
          giftName: hn,
          busy: Rn,
          highlight: "superRank" === pN,
          purchaseError: oN,
          onBack: () => {
            hN(wr)
          },
          onChooseRecipient: () => {
            hN(wr), WN()
          },
          onAct: () => {
            Jn("superRank")
          }
        })
      }) : (0, dN.jsxs)("div", {
        ref: UN,
        className: wn,
        onScroll: NN => {
          xN.current = NN.currentTarget.scrollTop
        },
        children: [(0, dN.jsx)("div", {
          className: "StoreTopRow",
          children: (0, dN.jsx)(zF.e, {
            selfName: fN ? KN.getPlayerName() : "",
            giftRecipient: rN,
            suggestionsVersion: null !== (nN = null === CN || void 0 === CN ? void 0 : CN.seq) && void 0 !== nN ? nN : 0,
            pulseSignal: ZN,
            disabled: Rn || !fN
          })
        }), CN && (0, dN.jsxs)("div", {
          className: "StoreNotice StoreNoticeGiftSent",
          onClick: () => {
            DN(null)
          },
          children: [(0, dN.jsx)(IF.c, {
            showSignal: CN.seq
          }), QF.d, " ", VN("store:giftSent", {
            name: CN.name
          })]
        }, CN.seq), !CN && oN && (0, dN.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: VN(oN)
        }), dn && Bn.claimFailed, (0, dN.jsx)(If, {
          layout: tn,
          mountAtOnce: null !== lN.current,
          bundleGift: "gift" === nn ? {
            recipientName: hn,
            lookingUp: "pending" === rN.recipient.status,
            busy: Rn,
            onNeedRecipient: WN,
            onSent: NN => {
              (0, Pn.reportAnalyticsClick)({
                id: "store.purchase_done",
                value: "gift:superGems"
              }), gn({
                name: NN,
                cosmetics: rN.recipientCosmetics
              })
            }
          } : null,
          superRankTotalDays: (0, QF.x)(AN),
          busy: Rn,
          highlightItem: pN,
          onOpen: function(NN) {
            (0, Pn.reportAnalyticsClick)({
              id: "store.item_open",
              value: NN
            }), hN((0, vn.g)(NN))
          },
          onAct: Jn,
          onNeedRecipient: WN,
          dailyDropTile: dn && Bn.tile,
          rankWearer: Xn,
          portrait: jn,
          dealBanner: "self" === nn && null !== zN && (0, dN.jsx)(Xr, {
            view: zN,
            highlight: pN,
            scrollSignal: SN,
            onScrolledIntoView: () => {
              kN(0)
            }
          })
        }), Bn.reveal]
      })
    }));
    var Gr = eN(4327),
      sr = eN(11664),
      cr = eN(11449),
      or = eN(5222),
      yr = eN(2863),
      Cr = eN(1676),
      Mr = eN(4935),
      Dr = eN(5053),
      pr = eN(4940),
      vr = eN(5091),
      Ir = eN(5065),
      Sr = eN(5117),
      kr = eN(4968),
      Ur = eN(3943),
      Qr = eN(2822),
      lr = eN(2919),
      xr = eN(2514),
      ar = eN(5036),
      Pr = eN(5031),
      Er = eN(2969),
      mr = eN(1276);

    function Wr(NN) {
      let {
        show: nN
      } = NN;
      return nN ? (0, dN.jsx)(zr, {}) : null
    }

    function zr() {
      const {
        t: NN
      } = (0, HN.D)(), {
        followsLeader: nN,
        partyInformation: eN
      } = (0, yr.l)(), {
        loading: ON,
        friends: VN,
        requests: FN,
        invites: rN,
        sameNetwork: LN
      } = (0, gn.i)(), {
        userContext: BN
      } = (0, RN.b)(), {
        hideSocialLocationFrom: jN
      } = (0, sN.s)(["hideSocialLocationFrom"]), TN = mr.q && (0, qN.m)(jN), [hN, XN] = (0, tN.useState)(Er.g);
      (0, tN.useEffect)((() => {
        (0, Er.d)()
      }), []);
      const YN = FN.map((NN => NN.name)),
        {
          state: gN,
          recentRequesters: JN
        } = (0, kr.j)(),
        iN = new Map([...("loaded" === gN.status ? gN.recentPlayers : []).map((NN => [NN.preview.name, NN])), ...JN.map((NN => [NN.name, NN]))]);
      return (0, dN.jsx)("div", {
        className: "SocialMenu",
        children: (0, dN.jsxs)("div", {
          className: "SocialMenuInner",
          children: [(0, dN.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, dN.jsxs)("div", {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, dN.jsx)(Ir.d, {
                label: NN("socialBar:addFriend")
              }), (0, dN.jsx)(Pr.c, {
                analyticsValue: "social_menu"
              }), (0, dN.jsx)(ar.d, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), rN.length > 0 && (0, dN.jsxs)("div", {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, dN.jsx)(Ir.d, {
                label: NN("socialBar:invites"),
                meta: rN.length
              }), rN.map((nN => (0, dN.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, dN.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, dN.jsx)(Ur.d, {
                    invite: nN
                  })
                }), (0, dN.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, dN.jsx)(Ur.g, {
                    invite: nN
                  })
                }), (0, dN.jsx)(fN.m, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, Qr.f)(nN)
                  },
                  analyticsClick: (0, Qr.i)(nN, !0, "social_menu"),
                  children: "playRequest" === nN.destination.kind ? NN("general:accept") : NN("general:join")
                }), (0, dN.jsx)(Cr.g, {
                  tooltipInner: (0, dN.jsx)(dN.Fragment, {
                    children: NN("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, dN.jsx)(fN.h, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === hN || void 0 === hN ? void 0 : hN.kind) && hN.inviteId === nN.id,
                    onClick: () => {
                      gn.d.declineInvite(nN.id)
                    },
                    analyticsClick: (0, Qr.i)(nN, !1, "social_menu"),
                    children: (0, dN.jsx)(KN.d, {
                      name: "xmark"
                    })
                  })
                })]
              }, nN.id)))]
            }), (0, dN.jsxs)("div", {
              className: uN()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !ON && 0 === FN.length
              }),
              children: [(0, dN.jsx)(Ir.d, {
                label: (0, dN.jsxs)(dN.Fragment, {
                  children: [(0, dN.jsx)(KN.d, {
                    name: xr.f
                  }), " ", NN("socialBar:requests")]
                }),
                meta: (0, dN.jsxs)(dN.Fragment, {
                  children: [FN.length, FN.length === qN.q && (0, dN.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: NN("socialBar:limitReached")
                  })]
                })
              }), ON && (0, dN.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, dN.jsx)(bN.c, {})
              }), !ON && 0 === FN.length && (0, dN.jsx)("div", {
                className: "SocialMenuEmpty",
                children: NN("socialBar:noFriendRequests")
              }), !ON && FN.length > 0 && (0, dN.jsx)("div", {
                className: "PlayerRows",
                children: (0, dN.jsx)(bK.d, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [FN],
                  children: FN.map(((nN, eN) => {
                    const tN = iN.get(nN.name);
                    return (0, dN.jsxs)(pr.c, {
                      playerSocialPreview: nN,
                      zIndex: FN.length - eN,
                      padDefaultFocus: (0, Er.f)(hN, nN.name, eN),
                      status: tN && (0, dN.jsx)(Sr.d, {
                        gameNameWithVariation: tN.gameNameWithVariation,
                        isPrivateLobby: tN.isPrivateLobby
                      }),
                      children: [(0, dN.jsx)(Cr.g, {
                        tooltipInner: (0, dN.jsx)(dN.Fragment, {
                          children: NN("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, dN.jsx)(fN.f, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            XN((0, Er.e)(YN, eN)), (0, lr.h)(nN.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, dN.jsx)(KN.d, {
                            name: "check"
                          })
                        })
                      }), (0, dN.jsx)(Cr.g, {
                        tooltipInner: (0, dN.jsx)(dN.Fragment, {
                          children: NN("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, dN.jsx)(fN.h, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            XN((0, Er.e)(YN, eN)), (0, lr.h)(nN.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, dN.jsx)(KN.d, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${nN.name}_${nN.isError}`)
                  }))
                })
              })]
            }), (0, dN.jsx)(Sr.i, {})]
          }), (0, dN.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, dN.jsxs)("div", {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, dN.jsx)(Ir.d, {
                label: NN("socialBar:party")
              }), (0, dN.jsx)(Mr.c, {}), (0, dN.jsx)(Dr.e, {
                title: NN("socialBar:inviteFriendsToParty"),
                players: (0, Dr.j)(VN, eN),
                areFriends: !0,
                surface: "party_box",
                shownBeforeMore: 3
              })]
            }), mr.q && !ON && LN.length > 0 && (0, dN.jsxs)("div", {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, dN.jsx)(Ir.d, {
                label: (0, dN.jsxs)(dN.Fragment, {
                  children: [(0, dN.jsx)(KN.d, {
                    name: "wifi"
                  }), " ", NN("socialBar:sameNetwork")]
                }),
                meta: LN.length
              }), (0, dN.jsx)(vr.c, {
                players: LN,
                friends: VN,
                followsLeader: nN
              })]
            }), (0, dN.jsxs)("div", {
              className: "SocialMenuBox SocialMenuFriends",
              children: [TN && (0, dN.jsxs)("div", {
                className: "SocialMenuHiddenLocationWarning",
                children: [(0, dN.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningIcon",
                  children: (0, dN.jsx)(KN.d, {
                    name: "info-circle"
                  })
                }), (0, dN.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningText",
                  children: NN("socialBar:locationIsHidden")
                })]
              }), (0, dN.jsx)(Ir.d, {
                label: (0, dN.jsxs)(dN.Fragment, {
                  children: [(0, dN.jsx)(KN.d, {
                    name: xr.b
                  }), " ", NN("socialBar:friends")]
                }),
                meta: (0, dN.jsxs)(dN.Fragment, {
                  children: [VN.length, VN.length >= (0, qN.b)(BN.getPlayerRanks()) && (0, dN.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: NN("socialBar:limitReached")
                  })]
                })
              }), ON && (0, dN.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, dN.jsx)(bN.c, {})
              }), !ON && 0 === VN.length && (0, dN.jsx)("div", {
                className: "SocialMenuEmpty",
                children: NN("socialBar:noFriends")
              }), !ON && VN.length > 0 && (0, dN.jsx)("div", {
                className: "PlayerRows",
                children: (0, dN.jsx)(bK.d, {
                  lazyLoadedClassName: "SocialMenuFriendsLazy",
                  observerUpdateDeps: [VN],
                  children: VN.map(((NN, eN) => (0, dN.jsx)(pr.c, {
                    playerSocialPreview: NN,
                    isFriend: !0,
                    hideFriendBadge: !0,
                    onFriendRemoved: NN => {
                      gn.d.removeFriendFromState(NN)
                    },
                    zIndex: VN.length - eN,
                    children: (0, dN.jsx)(pr.b, {
                      friend: NN,
                      followsLeader: nN,
                      analyticsSurface: "social_menu"
                    })
                  }, `${NN.name}_${NN.isError}`)))
                })
              })]
            })]
          })]
        })
      })
    }
    var qr = eN(4919),
      Ar = eN(4228),
      Nd = eN(2973),
      nd = eN(4895),
      ed = eN(1929);
    let td = null,
      Od = 0;
    var Vd = eN(37522),
      ud = eN(1425),
      Kd = eN(4750);

    function Hd(NN) {
      let {
        count: nN,
        claiming: eN
      } = NN;
      const {
        t: tN
      } = (0, HN.D)();
      return 0 === nN ? null : (0, dN.jsx)(fN.m, {
        className: "SeasonPassClaimAllButton",
        loading: eN,
        onClick: () => {
          gu.c.claimAll().catch((NN => {
            console.error("Failed to claim all season pass rewards", NN)
          }))
        },
        children: tN("seasonPass:claimAll", {
          count: nN
        })
      })
    }

    function Fd(NN) {
      let {
        view: nN,
        claiming: eN,
        tabs: tN
      } = NN;
      const {
        t: ON
      } = (0, HN.D)(), {
        userContext: VN
      } = (0, RN.b)(), {
        config: FN,
        state: fN,
        tier: rN,
        xpIntoTier: LN,
        xpForNextTier: BN,
        placeholder: jN
      } = nN, TN = Date.now(), hN = (0, nd.t)(nN, TN), XN = rN >= FN.tierCount, YN = !jN && hN && !XN && BN > 0, gN = BN > 0 && !XN ? Math.min(100, LN / BN * 100) : 100, JN = (0, nd.l)(nN, TN);
      return (0, dN.jsxs)("header", {
        className: uN()("SeasonPassHeader", {
          SeasonPassHeaderWithTabs: null !== tN
        }),
        children: [(0, dN.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, dN.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, dN.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: ON("seasonPass:titleSeason", {
                season: (0, hf.G)(ON, fN.seasonId)
              })
            }), (0, dN.jsx)(Cr.c, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, dN.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, dN.jsx)("li", {
                  children: ON("seasonPass:infoEarnXp", {
                    xp: Vd.d
                  })
                }), (0, dN.jsx)("li", {
                  children: ON("seasonPass:infoTiers", {
                    xp: FN.xpPerTier,
                    tiers: FN.tierCount
                  })
                }), (0, dN.jsx)("li", {
                  children: ON("seasonPass:infoTracks")
                }), (0, dN.jsx)("li", {
                  children: ON("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, dN.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, dN.jsx)(KN.d, {
              name: "hourglass"
            }), " ", hN ? ON("seasonPass:endsIn", {
              time: (0, Kd.b)((nN.endsAtMs - TN) / 6e4)
            }) : (0, hf.b)(nN.claimEndsAtMs, ON, TN)]
          })]
        }), (0, dN.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, dN.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, dN.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: ON("seasonPass:tier"),
              "aria-label": jN ? void 0 : `${ON("seasonPass:tier")} ${rN}`,
              children: !jN && rN
            }), (0, dN.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": jN ? void 0 : Math.round(gN),
              "aria-busy": jN,
              children: [(0, dN.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${gN}%`
                }
              }), (0, dN.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!jN && XN && ON("seasonPass:passComplete"), YN && ON("seasonPass:xpProgress", {
                  xp: LN,
                  xpForNextTier: BN
                })]
              })]
            }), YN && (0, dN.jsxs)(dN.Fragment, {
              children: [(0, dN.jsx)(KN.d, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, dN.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: rN + 1
              })]
            })]
          }), (0, dN.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [hN && !XN && JN && (0, dN.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, dN.jsx)(KN.d, {
                name: "angles-up"
              }), " ", ON("seasonPass:xpBoostActive", {
                multiplier: JN.multiplier,
                time: (0, Kd.b)(Math.ceil((JN.endsAtMs - TN) / 6e4))
              })]
            }), hN && !XN && !JN && (0, dN.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: ON("seasonPass:playToEarn")
            }), VN.type === ud.e.ANONYMOUS && (0, dN.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: ON("seasonPass:logInToKeep")
            })]
          })]
        }), (0, dN.jsx)(Hd, {
          count: nN.claimable.length,
          claiming: eN
        }), null !== tN && (0, dN.jsx)(vV.b, {
          className: "SeasonPassHeaderTabs",
          ariaLabel: ON("seasonPass:title"),
          options: [{
            value: "pass",
            label: ON("seasonPass:passTab")
          }, {
            value: "gifting",
            label: `\ud83c\udf81 ${ON("seasonPass:giftingTab")}`
          }],
          value: tN.value,
          onChange: tN.onChange,
          padTabs: "2"
        })]
      })
    }
    var fd = eN(4782),
      rd = eN(4673),
      dd = eN(4771),
      Ld = eN(37495),
      Bd = eN(728);
    var jd = eN(4788),
      Td = eN(4548),
      hd = eN(4597),
      Rd = eN(37524),
      Xd = eN(4252),
      Yd = eN(4256);

    function gd(NN) {
      let {
        reward: nN
      } = NN;
      const {
        t: eN
      } = (0, HN.D)(), {
        userContext: tN
      } = (0, RN.b)(), ON = (0, hN.c)(), VN = tN.getOwnedCosmeticPacks(), uN = (0, hf.u)(nN);
      if ("cosmetic" !== nN.kind || null === nN.pack || !VN.includes(nN.pack) || null === uN) return null;
      const FN = function(NN, nN, eN) {
        if (0 === Object.keys(eN.cosmetics).length) return null === eN.emote ? null : (0, Xd.p)(NN).includes(eN.emote) ? [] : [
          ["emote", (0, Xd.h)(NN, eN.emote)]
        ];
        const tN = (0, Yd.b)(NN.dailyDrop, nN);
        return (0, Xd.l)(eN.cosmetics, NN.getPlayerCosmetics(), nN, ((NN, nN) => (0, Yd.c)(tN, NN, nN)))
      }(tN, VN, uN);
      if (null === FN) return null;
      const rN = 0 === FN.length;
      return (0, dN.jsxs)(fN.f, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: rN,
        onClick: () => {
          (0, Rd.b)(tN, FN), ON()
        },
        children: [rN && (0, dN.jsx)(KN.d, {
          name: "check"
        }), eN(rN ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    eN(4888);

    function Jd(NN, nN, eN, tN, ON) {
      const VN = (0, dN.jsxs)(dN.Fragment, {
        children: [(0, dN.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, dN.jsx)(fd.d, {
            reward: eN
          })
        }), (0, dN.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, dN.jsx)("b", {
            children: NN("seasonPass:skipCardTitle", {
              tier: tN
            })
          }), (0, dN.jsx)("span", {
            children: NN("seasonPass:skipCardDetail", {
              reward: (0, hf.n)(eN, NN, nN)
            })
          })]
        })]
      });
      return (0, kF.h)(NN("seasonPass:skipTitle"), VN, ON, "seasonPassSkip")
    }
    async function wd(NN, nN) {
      const eN = await gu.c.skipToTier(NN, nN);
      return en.premiumCurrencyWalletStore.refresh(), null === eN && (0, Pn.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${NN}:${nN}`
      }), eN
    }
    var Zd = eN(4886);

    function bd(NN, nN) {
      (0, Fn.usePurchasesAllowed)(), (0, Hn.h)();
      const eN = nN && (0, Nf.f)(PN.f.id, Date.now());
      return (0, qK.j)() && (!NN || eN)
    }

    function Gd(NN) {
      let {
        waitingCount: nN,
        hasHyperRank: eN,
        accruing: tN
      } = NN;
      const {
        t: ON
      } = (0, HN.D)(), VN = bd(eN, tN), KN = tN && (0, Nf.f)(PN.f.id, Date.now()), FN = (0, Zd.e)(VN && KN);
      if (!VN) return null;
      const rN = () => {
          (0, In.e)({
            productId: pF.k.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        LN = uN()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: FN
        });
      return eN ? (0, dN.jsxs)("div", {
        className: LN,
        children: [(0, dN.jsxs)(fN.v, {
          className: "SeasonPassHyperUpsellButton",
          onClick: rN,
          children: [QF.d, " ", ON("homePage:giftHyperRank")]
        }), FN && (0, dN.jsx)(Zd.b, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, dN.jsxs)("div", {
        className: LN,
        children: [nN > 0 && (0, dN.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === nN ? ON("seasonPass:hyperRewardWaiting") : ON("seasonPass:hyperRewardsWaiting", {
            count: nN
          })
        }), (0, dN.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, dN.jsxs)(fN.v, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              sd("seasonPass")
            },
            children: [(0, dN.jsx)(WK.e, {}), " ", ON("homePage:getHyperRank")]
          }), nN > 0 && (0, dN.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: nN
          })]
        }), KN && (0, dN.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, dN.jsxs)(fN.bb, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: ON("homePage:giftHyperRank"),
            onClick: rN,
            children: [QF.d, FN ? (0, dN.jsxs)(dN.Fragment, {
              children: [(0, dN.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", ON("homePage:giftHyperRank")]
              }), (0, dN.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", ON("general:gift")]
              })]
            }) : (0, dN.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", ON("general:gift")]
            })]
          }), FN && (0, dN.jsx)(Zd.b, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function sd(NN) {
      (0, Nf.f)(PN.f.id, Date.now()) ? (0, In.e)({
        productId: pF.k.id,
        start: "me",
        source: NN
      }) : (0, vn.m)({
        mode: "self",
        source: NN,
        openItem: "superRank"
      })
    }

    function cd(NN) {
      let {
        reward: nN,
        rewardKey: eN,
        tileState: ON,
        claiming: VN,
        hasHyperRank: uN,
        skipPrice: FN,
        confirmedSkipPrice: rN,
        onClaim: LN,
        closePreview: BN,
        reopenPreview: jN
      } = NN;
      const {
        t: TN,
        selectedLanguage: hN
      } = (0, HN.D)(), RN = (0, Fn.usePurchasesAllowed)(), [XN, YN] = (0, tN.useState)(!1), [gN, JN] = (0, tN.useState)(null), iN = (0, tN.useRef)(!1), wN = (0, tN.useRef)(!0), {
        tier: ZN
      } = eN;
      (0, tN.useEffect)((() => (wN.current = !0, () => {
        wN.current = !1
      })), []), (0, tN.useEffect)((() => {
        null === rN || iN.current || (iN.current = !0, YN(!0), wd(ZN, rN).then((NN => {
          wN.current ? (YN(!1), JN(NN)) : null !== NN && pe.i.showMessage({
            translationKey: NN
          })
        })))
      }), [rN, ZN]);
      return (0, dN.jsxs)(dN.Fragment, {
        children: [(0, dN.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === ON && (0, dN.jsx)(gd, {
            reward: nN
          }), "claimable" === ON && (0, dN.jsx)(fN.m, {
            loading: VN,
            padDefaultFocus: !0,
            onClick: LN,
            children: TN("seasonPass:claimShort")
          }), (null !== FN || XN) && (0, dN.jsx)(fN.m, {
            className: "SeasonPassRewardPreviewSkip",
            loading: XN,
            padDefaultFocus: !0,
            onClick: () => {
              null !== FN && (async NN => {
                BN();
                const eN = await Jd(TN, hN.code, nN, ZN, NN);
                jN(eN ? NN : null)
              })(FN)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${ZN}:${FN}`
            },
            children: (0, dN.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [TN("seasonPass:skipToTier", {
                tier: ZN
              }), (0, dN.jsx)("span", {
                children: "\xb7"
              }), (0, dN.jsx)(Yr.e, {
                amount: null !== FN && void 0 !== FN ? FN : rN
              })]
            })
          }), !uN && RN && (0, dN.jsxs)(fN.v, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              BN(), sd("seasonPassLocked")
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: "cosmetic" === nN.kind ? nN.id : nN.kind
            },
            children: [(0, dN.jsx)(WK.e, {}), " ", TN("homePage:getHyperRank")]
          })]
        }), null !== gN && (0, dN.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, dN.jsx)(KN.d, {
            name: "triangle-exclamation"
          }), " ", TN(gN)]
        })]
      })
    }
    let od = null;

    function yd(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      Cd((0, dN.jsx)(pd, {
        reward: NN,
        rewardKey: nN,
        confirmedSkipPrice: eN
      }))
    }

    function Cd(NN) {
      const nN = nn.NotificationProvider.showCustomPopup({
        body: NN
      });
      od = nN, nN.getResult().finally((() => {
        od === nN && (od = null)
      }))
    }

    function Md() {
      var NN;
      null === (NN = od) || void 0 === NN || NN.tearDownNotification()
    }
    const Dd = {
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function pd(NN) {
      var nN;
      let {
        reward: eN,
        rewardKey: ON,
        confirmedSkipPrice: VN
      } = NN;
      const {
        t: FN,
        selectedLanguage: fN
      } = (0, HN.D)(), {
        userContext: rN
      } = (0, RN.b)(), LN = (0, gu.d)("listen"), BN = "loaded" === LN.status ? LN.view : null, jN = (0, hf.y)(eN), TN = (0, tN.useMemo)((() => null === jN ? (0, hf.u)(eN) : null), [eN, jN]), {
        tier: hN,
        track: XN
      } = ON, YN = null !== BN && hN === BN.config.tierCount, gN = null !== (nN = null === BN || void 0 === BN ? void 0 : BN.tileState(ON)) && void 0 !== nN ? nN : null, JN = (0, jd.g)((0, hf.p)(eN));
      return (0, dN.jsxs)("div", {
        className: uN()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${XN}`, {
          SeasonPassRewardPreviewFinal: YN
        }),
        children: [(0, dN.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, dN.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: FN("seasonPass:previewTier", {
              tier: hN
            })
          }), (0, dN.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === XN ? (0, dN.jsx)(WK.e, {}) : (0, dN.jsx)(KN.d, {
              name: "star"
            }), FN("hyper" === XN ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), YN && (0, dN.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: FN("seasonPass:finalReward")
          })]
        }), (0, dN.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: (0, hf.n)(eN, FN, fN.code)
        }), (0, dN.jsxs)("div", {
          className: uN()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== JN.src
          }),
          style: null !== JN.src ? {
            "--previewGameArt": `url("${JN.src}")`
          } : void 0,
          children: [null !== jN && (0, dN.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, dN.jsx)(Td.b, {
              profileEffect: jN,
              name: rN.getPlayerName(),
              cosmetics: rN.getPlayerCosmetics()
            })
          }), null !== TN && (0, dN.jsx)(Sd, {
            outfit: TN
          }), null === jN && null === TN && (0, dN.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, dN.jsx)(fd.d, {
              reward: eN
            })
          })]
        }), null !== BN && null !== gN && "empty" !== gN && (0, dN.jsxs)(dN.Fragment, {
          children: [(0, dN.jsxs)("div", {
            className: uN()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${gN}`),
            children: [(0, dN.jsx)(KN.d, {
              name: Dd[gN]
            }), vd(FN, BN, ON, gN)]
          }), (0, dN.jsx)(cd, {
            reward: eN,
            rewardKey: ON,
            tileState: gN,
            claiming: "loaded" === LN.status && LN.claimingKeys.has((0, nd.x)(ON)),
            hasHyperRank: BN.state.hasHyperRank,
            skipPrice: (0, nd.t)(BN) && ("free" === XN || BN.state.hasHyperRank) ? (0, dd.l)(BN.config, BN.state.xp, hN) : null,
            confirmedSkipPrice: VN,
            onClaim: () => {
              gu.c.claim(ON)
            },
            closePreview: Md,
            reopenPreview: NN => {
              yd(eN, ON, NN)
            }
          })]
        })]
      })
    }

    function vd(NN, nN, eN, tN) {
      let {
        tier: ON,
        track: VN
      } = eN;
      const uN = "hyper" === VN && !nN.state.hasHyperRank;
      switch (tN) {
        case "claimed":
          return NN("seasonPass:claimed");
        case "claimable":
          return NN("seasonPass:previewClaimable");
        case "needsHyper":
          return NN("seasonPass:previewNeedsHyper");
        default:
          return (0, nd.t)(nN) ? NN(uN ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: ON
          }) : NN("seasonPass:seasonOver")
      }
    }

    function Id(NN) {
      return void 0 !== NN && !((nN = NN).endsWith("_none") || nN === Bd.e);
      var nN
    }

    function Sd(NN) {
      let {
        outfit: nN
      } = NN;
      const {
        userContext: eN
      } = (0, RN.b)(), ON = (0, tN.useRef)(null), {
        previewEmote: VN,
        playEmote: uN
      } = (0, hd.b)(), KN = nN.emote;
      return (0, dN.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, dN.jsx)(tN.Suspense, {
          fallback: (0, dN.jsx)(bN.c, {}),
          children: (0, dN.jsx)(Jf.b, {
            ref: ON,
            framing: "showcase",
            forcedCosmetics: nN.cosmetics,
            turntableFromYaw: Id(nN.cosmetics.cape) || Id(nN.cosmetics.back) ? Ld.e.showcase.yaw : null,
            Nr: VN.id,
            emotePlaySeq: VN.seq,
            onReady: () => {
              var NN, nN;
              null === (NN = ON.current) || void 0 === NN || NN.resetCamera(), null === (nN = ON.current) || void 0 === nN || nN.setAllCosmetics(eN.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== KN && uN(KN)
            }
          })
        })
      })
    }

    function kd(NN) {
      let {
        view: nN
      } = NN;
      const {
        t: eN,
        selectedLanguage: ON
      } = (0, HN.D)(), {
        config: VN,
        state: uN
      } = nN, KN = VN.tierCount, FN = (0, nd.t)(nN) ? (0, dd.l)(VN, uN.xp, KN) : null, [rN, LN] = (0, tN.useState)(null), BN = (0, tN.useRef)(!0);
      if ((0, tN.useEffect)((() => (BN.current = !0, () => {
          BN.current = !1
        })), []), null === FN && null === rN) return null;
      return (0, dN.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, dN.jsx)(Cr.g, {
          tooltipInner: (0, dN.jsx)("div", {
            className: "CircleInfoTooltip",
            children: eN(uN.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, dN.jsx)(fN.m, {
            loading: null !== rN,
            onClick: () => {
              null !== FN && null === rN && (async NN => {
                const nN = (0, dd.h)(VN, {
                  tier: KN,
                  track: uN.hasHyperRank ? "hyper" : "free"
                });
                if (!await Jd(eN, ON.code, nN, KN, NN)) return;
                LN(NN);
                const tN = await wd(KN, NN);
                BN.current && LN(null), null !== tN && pe.i.showMessage({
                  translationKey: tN
                })
              })(FN)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${KN}:${FN}`
            },
            children: (0, dN.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [eN("seasonPass:unlockAll"), (0, dN.jsx)("span", {
                children: "\xb7"
              }), (0, dN.jsx)(Yr.e, {
                amount: null !== FN && void 0 !== FN ? FN : rN
              })]
            })
          })
        })
      })
    }
    var Ud = eN(37533),
      Qd = eN(37535);

    function ld(NN) {
      var nN, eN;
      let {
        view: ON,
        claimingKeys: VN,
        hyperWaitingCount: KN,
        onClaim: FN
      } = NN;
      const {
        t: fN
      } = (0, HN.D)(), rN = (0, tN.useRef)(null), LN = (0, tN.useRef)(null);
      (0, Xf.c)(LN);
      const {
        config: BN,
        tier: jN,
        xpIntoTier: TN,
        xpForNextTier: hN,
        state: XN
      } = ON, YN = (0, RN.b)().userContext.getOwnedCosmeticPacks(), gN = (0, nd.t)(ON), JN = bd(XN.hasHyperRank, gN), iN = (0, tN.useRef)(!1);
      (0, tN.useLayoutEffect)((() => {
        ON.placeholder || (iN.current = !1)
      }), [ON.placeholder]);
      const wN = null !== (nN = null === (eN = ON.claimable[0]) || void 0 === eN ? void 0 : eN.tier) && void 0 !== nN ? nN : Math.min(jN + 1, BN.tierCount),
        [ZN, bN] = (0, tN.useState)(xd),
        GN = (0, tN.useRef)(!1),
        sN = (0, tN.useRef)(null);
      (0, tN.useLayoutEffect)((() => {
        const NN = rN.current;
        if (!iN.current) {
          const nN = NN.querySelector(`[data-tier="${wN}"]`).getBoundingClientRect(),
            eN = NN.getBoundingClientRect();
          NN.scrollLeft += nN.left - eN.left - .3 * NN.clientWidth, NN.scrollTop += nN.top - eN.top - .3 * NN.clientHeight, sN.current = {
            left: NN.scrollLeft,
            top: NN.scrollTop
          }
        }
        if (GN.current) return;
        const nN = function(NN) {
          const nN = NN.getBoundingClientRect();
          let eN = 1 / 0,
            tN = -1 / 0;
          for (const ON of NN.querySelectorAll(".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)")) {
            const NN = ON.getBoundingClientRect();
            if (NN.right > nN.left && NN.left < nN.right && NN.bottom > nN.top && NN.top < nN.bottom) {
              const NN = Number(ON.getAttribute("data-tier"));
              eN = Math.min(eN, NN - 1), tN = Math.max(tN, NN + 1)
            }
          }
          return {
            from: eN,
            to: tN
          }
        }(NN);
        bN((NN => nN.from >= NN.from && nN.to <= NN.to ? NN : {
          from: Math.min(NN.from, nN.from),
          to: Math.max(NN.to, nN.to)
        }))
      }), [wN, ON.placeholder]);
      const cN = BN.tierCount;
      (0, Qd.c)((() => {
        let NN, nN = Math.ceil(cN / Ed),
          eN = 0;
        return function tN() {
          if (nN--, nN <= 0) return GN.current = !0, void bN(Pd);
          bN((NN => Number.isFinite(NN.from) ? {
            from: NN.from - Ed,
            to: NN.to + Ed
          } : Pd)), eN = requestAnimationFrame((() => {
            NN = setTimeout(tN, 0)
          }))
        }(), () => {
          cancelAnimationFrame(eN), clearTimeout(NN)
        }
      }), [cN]), (0, tN.useEffect)((() => {
        const NN = rN.current;

        function nN(nN) {
          iN.current = !0, Math.abs(nN.deltaY) <= Math.abs(nN.deltaX) || NN.scrollWidth <= NN.clientWidth || (nN.preventDefault(), NN.scrollLeft += nN.deltaY)
        }
        return NN.addEventListener("wheel", nN, {
          passive: !1
        }), () => {
          NN.removeEventListener("wheel", nN)
        }
      }), []);
      const oN = hN > 0 ? TN / hN : 1;
      return (0, dN.jsxs)("div", {
        className: uN()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !XN.hasHyperRank
        }),
        children: [(0, dN.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, dN.jsxs)("div", {
            className: uN()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !XN.hasHyperRank || JN
            }),
            ref: LN,
            children: [(0, dN.jsx)(rd.e, {
              track: "hyper",
              name: fN("seasonPass:hyperTrack"),
              locked: !XN.hasHyperRank
            }), (0, dN.jsx)(Gd, {
              waitingCount: KN,
              hasHyperRank: XN.hasHyperRank,
              accruing: gN
            })]
          }), (0, dN.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, dN.jsx)(rd.e, {
              track: "free",
              name: fN("seasonPass:freeTrack")
            })
          })]
        }), (0, dN.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: rN,
          onPointerDown: () => {
            iN.current = !0
          },
          onScroll: NN => {
            const nN = sN.current,
              {
                scrollLeft: eN,
                scrollTop: tN
              } = NN.currentTarget;
            GN.current || (null === nN || void 0 === nN ? void 0 : nN.left) === eN && nN.top === tN || (GN.current = !0, bN(Pd))
          },
          children: (0, dN.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [BN.tiers.map((NN => {
              const nN = NN.tier,
                eN = function(NN, nN, eN) {
                  if (NN <= nN) return "reached";
                  return eN && NN === nN + 1 ? "earning" : "locked"
                }(nN, jN, gN),
                tN = "earning" === eN,
                uN = nN === BN.tierCount;
              return (0, dN.jsx)(md, {
                tierRewards: NN,
                final: uN,
                drawTiles: uN || nN >= ZN.from && nN <= ZN.to,
                nodeState: eN,
                progress: tN ? oN : 0,
                freeState: ON.tileState({
                  tier: nN,
                  track: "free"
                }),
                hyperState: ON.tileState({
                  tier: nN,
                  track: "hyper"
                }),
                freeClaiming: VN.has((0, nd.x)({
                  tier: nN,
                  track: "free"
                })),
                hyperClaiming: VN.has((0, nd.x)({
                  tier: nN,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, hf.h)(BN, {
                  tier: nN,
                  track: "free"
                }, YN),
                hyperOwnedSuperGems: (0, hf.h)(BN, {
                  tier: nN,
                  track: "hyper"
                }, YN),
                hasHyperRank: XN.hasHyperRank,
                onClaim: FN
              }, nN)
            })), !ON.placeholder && (0, dN.jsx)(kd, {
              view: ON
            })]
          })
        })]
      })
    }
    const xd = {
        from: 1 / 0,
        to: -1 / 0
      },
      Pd = {
        from: -1 / 0,
        to: 1 / 0
      },
      Ed = 3;
    const md = (0, tN.memo)((function(NN) {
      let {
        tierRewards: nN,
        final: eN,
        drawTiles: tN,
        nodeState: ON,
        progress: VN,
        freeState: KN,
        hyperState: HN,
        freeClaiming: FN,
        hyperClaiming: fN,
        freeOwnedSuperGems: rN,
        hyperOwnedSuperGems: LN,
        hasHyperRank: BN,
        onClaim: jN
      } = NN;
      const {
        tier: TN
      } = nN;
      return (0, dN.jsxs)("div", {
        className: uN()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: eN
        }),
        "data-tier": TN,
        children: [(0, dN.jsx)(zd, {
          tier: TN,
          track: "hyper",
          reward: tN ? nN.hyper : null,
          tileState: HN,
          claiming: fN,
          ownedSuperGems: LN,
          hyperMark: Wd(BN, HN),
          final: eN,
          onClaim: jN
        }), (0, dN.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, dN.jsx)("span", {
            className: uN()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
              SeasonPassTrackRoadFilled: "reached" === ON
            }),
            children: "earning" === ON && (0, dN.jsx)("span", {
              className: "SeasonPassTrackRoadProgress",
              style: {
                "--seasonPassRoadProgress": 100 * VN + "%"
              }
            })
          }), (0, dN.jsx)("span", {
            className: uN()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
              SeasonPassTrackRoadFilled: "reached" === ON
            })
          }), (0, dN.jsx)(Ud.c, {
            tier: TN,
            state: ON,
            progress: VN
          })]
        }), (0, dN.jsx)(zd, {
          tier: TN,
          track: "free",
          reward: tN ? nN.free : null,
          tileState: KN,
          claiming: FN,
          ownedSuperGems: rN,
          hyperMark: null,
          final: eN,
          onClaim: jN
        })]
      })
    }));

    function Wd(NN, nN) {
      return NN ? null : "claimed" === nN ? "bolt" : "padlock"
    }

    function zd(NN) {
      let {
        tier: nN,
        track: eN,
        reward: tN,
        tileState: ON,
        claiming: VN,
        ownedSuperGems: uN,
        hyperMark: KN,
        final: FN,
        onClaim: fN
      } = NN;
      const {
        t: rN
      } = (0, HN.D)();
      return tN ? (0, dN.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${eN}`,
        children: (0, dN.jsx)(fd.e, {
          reward: tN,
          tileState: ON,
          track: eN,
          size: "large",
          onClaim: () => {
            fN({
              tier: nN,
              track: eN
            })
          },
          claiming: VN,
          hyperMark: KN,
          ownedSuperGems: uN,
          onPreview: () => {
            yd(tN, {
              tier: nN,
              track: eN
            })
          },
          children: FN && (0, dN.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: rN("seasonPass:finalReward")
          })
        })
      }) : (0, dN.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${eN}`
      })
    }
    var qd = eN(6633),
      Ad = eN(4635);

    function NL(NN, nN) {
      return null === NN ? {
        name: nN("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : nL(NN)
    }

    function nL(NN) {
      var nN;
      return {
        name: null !== (nN = DF.b[NN].displayName) && void 0 !== nN ? nN : NN,
        previewUrl: (0, Ad.d)(NN)
      }
    }

    function eL(NN) {
      let {
        className: nN,
        onBeforeOpen: eN
      } = NN;
      const {
        t: tN
      } = (0, HN.D)();
      return (0, Fn.usePurchasesAllowed)() ? (0, dN.jsxs)(fN.m, {
        className: nN,
        onClick: () => {
          null === eN || void 0 === eN || eN(), (0, vn.m)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, dN.jsx)(KN.d, {
          name: "gift"
        }), " ", tN("store:sendGift")]
      }) : null
    }

    function tL(NN, nN, eN) {
      let tN = null;
      return null !== eN && (tN = eN.unlocked[nN] ? 0 : NN.superGems - eN.superGems), {
        pack: NN.pack,
        earnedBy: (0, dN.jsx)(Yr.e, {
          amount: NN.superGems
        }),
        toGo: tN
      }
    }

    function OL(NN, nN) {
      Cd((0, dN.jsx)(VL, {
        prize: NN,
        accruing: nN
      }))
    }

    function VL(NN) {
      let {
        prize: {
          pack: nN,
          earnedBy: eN,
          toGo: ON,
          topPlaces: VN
        },
        accruing: FN
      } = NN;
      const {
        t: fN
      } = (0, HN.D)(), rN = NL(nN, fN), LN = (0, tN.useMemo)((() => null === nN ? null : (0, hf.k)(nN)), [nN]), BN = function(NN, nN, eN) {
        if (null === nN) return null;
        if (0 === nN) return NN("seasonPass:giftingUnlocked");
        return eN ? NN("seasonPass:giftingPreviewLocked", {
          superGems: nN.toLocaleString()
        }) : NN("seasonPass:seasonOver")
      }(fN, ON, FN);
      return (0, dN.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, dN.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, dN.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: eN
          }), (0, dN.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, dN.jsx)(KN.d, {
              name: "gift"
            }), fN("seasonPass:giftingTab")]
          })]
        }), (0, dN.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: rN.name
        }), (0, dN.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== LN && (0, dN.jsx)(Sd, {
            outfit: LN
          }), null === LN && (0, dN.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, dN.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== rN.previewUrl && (0, dN.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: rN.previewUrl,
                alt: "",
                draggable: !1
              }), null === rN.previewUrl && (0, dN.jsx)(KN.d, {
                name: "crown"
              })]
            })
          })]
        }), null === nN && (0, dN.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: fN("seasonPass:giftingUltraCharacterText")
        }), null !== nN && void 0 !== VN && (0, dN.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, dN.jsx)(Zf.d, {
            tier: DF.b[nN].tier
          }), fN("seasonPass:giftingTopPrizeText", {
            places: VN
          })]
        }), null !== BN && (0, dN.jsxs)("div", {
          className: uN()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === ON
          }),
          children: [(0, dN.jsx)(KN.d, {
            name: 0 === ON ? "check" : "lock"
          }), BN]
        }), 0 !== ON && FN && (0, dN.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, dN.jsx)(eL, {
            onBeforeOpen: Md
          })
        })]
      })
    }

    function uL(NN) {
      let {
        config: nN,
        own: eN,
        accruing: tN
      } = NN;
      const {
        t: ON
      } = (0, HN.D)(), VN = (0, Fn.usePurchasesAllowed)(), uN = (0, Zd.e)(tN && VN);
      return (0, dN.jsxs)("aside", {
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, dN.jsxs)("div", {
          children: [(0, dN.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, dN.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: ON("seasonPass:giftingExplainerTitle")
            }), (0, dN.jsx)(Cr.c, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, dN.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, dN.jsx)("li", {
                  children: ON("seasonPass:giftingUltraCharacterText")
                }), (0, dN.jsx)("li", {
                  children: ON("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, dN.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: ON("seasonPass:giftingExplainerText")
          })]
        }), (0, dN.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [nN.tiers.map(((NN, nN) => (0, dN.jsx)(KL, {
            prize: tL(NN, nN, eN),
            accruing: tN
          }, NN.pack))), (0, dN.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), nN.topPacks.map(((NN, nN) => {
            let {
              pack: VN,
              places: uN
            } = NN;
            return (0, dN.jsx)(KL, {
              prize: {
                pack: VN,
                earnedBy: ON("seasonPass:giftingTopPlaces", {
                  places: uN
                }),
                toGo: null !== eN && void 0 !== eN && eN.topPacksOwned[nN] ? 0 : null,
                topPlaces: uN
              },
              accruing: tN
            }, VN)
          })), (0, dN.jsx)(KL, {
            prize: {
              pack: null,
              earnedBy: ON("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: tN
          })]
        }), tN && (0, dN.jsx)(eL, {
          className: "SeasonGiftingExplainerCta"
        }), uN && (0, dN.jsx)(Zd.b, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function KL(NN) {
      let {
        prize: nN,
        accruing: eN
      } = NN;
      const {
        t: tN
      } = (0, HN.D)(), ON = NL(nN.pack, tN);
      return (0, dN.jsxs)("button", {
        type: "button",
        className: uN()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === nN.pack
        }),
        onClick: () => {
          OL(nN, eN)
        },
        children: [(0, dN.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== ON.previewUrl && (0, dN.jsx)("img", {
            src: ON.previewUrl,
            alt: "",
            draggable: !1
          }), null === ON.previewUrl && (0, dN.jsx)(KN.d, {
            name: "crown"
          })]
        }), (0, dN.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: ON.name
        }), (0, dN.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: nN.earnedBy
        })]
      })
    }
    var HL = eN(6640),
      FL = eN(4763),
      fL = eN(4551);

    function rL(NN) {
      let {
        leaderboard: nN,
        config: eN,
        accruing: tN
      } = NN;
      const {
        t: ON
      } = (0, HN.D)(), VN = (0, qd.h)(nN), FN = (0, Ad.d)((0, HL.h)(eN).pack), {
        userContext: fN
      } = (0, RN.b)(), rN = (0, HL.i)(eN.tiers, nN.own.superGems, fN.playerHasRank("developer"), !0 === nN.totalsForAll) ? nN.own.superGems : null, LN = eN.tiers.length;
      return (0, dN.jsxs)("section", {
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, dN.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: ON("seasonPass:giftingLeaderboard")
        }), 0 === nN.entries.length && (0, dN.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: ON("seasonPass:giftingEmpty")
        }), nN.entries.length > 0 && (0, dN.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: nN.entries.map((NN => (0, dN.jsxs)("li", {
            className: uN()("SeasonGiftingRow", {
              SeasonGiftingRowOwn: NN.isOwn,
              SeasonGiftingRowTop: null !== NN.topPlace
            }),
            children: [(0, dN.jsx)("span", {
              className: "SeasonGiftingRank",
              children: NN.rank
            }), (0, dN.jsx)("div", {
              className: "SeasonGiftingPlayer",
              children: (0, dN.jsx)(fL.c, {
                playerSocialPreview: {
                  ...NN.player,
                  location: {
                    status: "offline"
                  }
                },
                showLocation: !1
              })
            }), !0 === nN.totalsForAll && (0, dN.jsx)(LL, {
              topPlace: NN.topPlace,
              config: eN,
              accruing: tN
            }), !0 !== nN.totalsForAll && (0, dN.jsxs)(dN.Fragment, {
              children: [1 === NN.topPlace && (0, dN.jsx)("span", {
                className: "SeasonGiftingRowCrown",
                title: ON("seasonPass:giftingWinsCharacter"),
                "aria-label": ON("seasonPass:giftingWinsCharacter"),
                role: "img",
                children: (0, dN.jsx)(KN.d, {
                  name: "crown"
                })
              }), null !== NN.topPlace && null !== FN && (0, dN.jsx)("img", {
                className: "SeasonGiftingRowCape",
                src: FN,
                alt: ON("seasonPass:giftingWinsCape"),
                title: ON("seasonPass:giftingWinsCape"),
                draggable: !1
              })]
            }), (0, dN.jsx)(BL, {
              superGems: NN.superGems,
              lastTier: LN
            })]
          }, NN.player.name)))
        }), null !== VN && (0, dN.jsxs)("div", {
          className: uN()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === nN.totalsForAll
          }),
          children: ["number" === typeof VN && (0, dN.jsxs)(dN.Fragment, {
            children: [(0, dN.jsx)("span", {
              className: "SeasonGiftingRank",
              children: VN.toLocaleString()
            }), (0, dN.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: ON("seasonPass:giftingYou")
            })]
          }), "unnumbered" === VN && (0, dN.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: ON("seasonPass:giftingYou")
          }), "unranked" === VN && (0, dN.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: ON("seasonPass:giftingNotRanked", {
              places: FL.e.toLocaleString()
            })
          }), (0, dN.jsx)(BL, {
            superGems: rN,
            lastTier: LN
          })]
        })]
      })
    }
    const dL = {
      seasonGifting1GiftBot: "robot"
    };

    function LL(NN) {
      let {
        topPlace: nN,
        config: eN,
        accruing: tN
      } = NN;
      const {
        t: ON
      } = (0, HN.D)(), VN = (0, RN.b)().userContext.getOwnedCosmeticPacks();
      if (null === nN) return null;
      const FN = [];
      1 === nN && FN.push({
        key: "ultra",
        name: ON("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: ON("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const fN = [...eN.topPacks].sort(((NN, nN) => NN.places - nN.places));
      for (const {
          pack: uN,
          places: KN
        }
        of fN)
        if (nN <= KN) {
          var rN;
          const NN = nL(uN);
          FN.push({
            key: uN,
            name: NN.name,
            previewUrl: NN.previewUrl,
            icon: null !== (rN = dL[uN]) && void 0 !== rN ? rN : null,
            prize: {
              pack: uN,
              earnedBy: ON("seasonPass:giftingTopPlaces", {
                places: KN
              }),
              toGo: VN.includes(uN) ? 0 : null,
              topPlaces: KN
            }
          })
        } return (0, dN.jsx)(dN.Fragment, {
        children: FN.map((NN => {
          let {
            key: nN,
            name: eN,
            previewUrl: ON,
            icon: VN,
            prize: HN
          } = NN;
          return (0, dN.jsxs)("button", {
            type: "button",
            className: uN()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === VN
            }),
            title: eN,
            "aria-label": eN,
            onClick: () => {
              OL(HN, tN)
            },
            children: [null !== VN && (0, dN.jsx)(KN.d, {
              name: VN
            }), null === VN && null !== ON && (0, dN.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: ON,
              alt: "",
              draggable: !1
            })]
          }, nN)
        }))
      })
    }

    function BL(NN) {
      let {
        superGems: nN,
        lastTier: eN
      } = NN;
      const {
        t: tN
      } = (0, HN.D)();
      return null === nN ? (0, dN.jsx)(Cr.c, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: tN("seasonPass:giftingTotalsHidden", {
          tier: eN
        })
      }) : (0, dN.jsx)(Yr.e, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: nN
      })
    }

    function jL(NN) {
      var nN, eN;
      let {
        config: ON,
        own: VN,
        accruing: FN
      } = NN;
      const {
        t: fN
      } = (0, HN.D)(), rN = null !== (nN = null === VN || void 0 === VN ? void 0 : VN.superGems) && void 0 !== nN ? nN : 0, LN = null !== (eN = null === VN || void 0 === VN ? void 0 : VN.unlocked) && void 0 !== eN ? eN : [], BN = ON.tiers[ON.tiers.length - 1], jN = null !== VN && LN.every(Boolean), TN = Math.min((0, HL.e)(ON.tiers, rN), ON.tiers.length - 1);
      return (0, dN.jsxs)("section", {
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, dN.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, dN.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: fN("seasonPass:giftingYourGifts")
          }), jN && FN && (0, dN.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: fN("seasonPass:giftingAllUnlocked")
          }), !FN && (0, dN.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: fN("seasonPass:seasonOver")
          })]
        }), null !== VN && (0, dN.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": fN("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": BN.superGems,
          "aria-valuenow": Math.min(rN, BN.superGems),
          "aria-valuetext": fN("seasonPass:giftingTotalA11y", {
            superGems: rN.toLocaleString()
          })
        }), (0, dN.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: ON.tiers.map(((NN, nN) => {
            const eN = nL(NN.pack),
              HN = (0, qd.e)(ON.tiers, nN, rN);
            return (0, dN.jsxs)(tN.Fragment, {
              children: [(0, dN.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, dN.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * HN + "%"
                  }
                }), null !== VN && nN === TN && (0, dN.jsx)("span", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": HN
                  },
                  children: (0, dN.jsx)(Yr.e, {
                    amount: rN
                  })
                })]
              }), (0, dN.jsxs)("button", {
                type: "button",
                className: uN()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: LN[nN]
                }),
                onClick: () => {
                  OL(tL(NN, nN, VN), FN)
                },
                children: [(0, dN.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, dN.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: fN("seasonPass:previewTier", {
                      tier: nN + 1
                    })
                  }), null !== eN.previewUrl && (0, dN.jsx)("img", {
                    src: eN.previewUrl,
                    alt: "",
                    draggable: !1
                  }), LN[nN] && (0, dN.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: fN("seasonPass:giftingUnlocked"),
                    children: (0, dN.jsx)(KN.d, {
                      name: "check"
                    })
                  })]
                }), (0, dN.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: eN.name
                }), (0, dN.jsx)(Yr.e, {
                  className: "SeasonGiftingRoadAmount",
                  amount: NN.superGems
                })]
              })]
            }, NN.pack)
          }))
        })]
      })
    }

    function TL(NN) {
      let {
        message: nN,
        onRetry: eN
      } = NN;
      const {
        t: tN
      } = (0, HN.D)();
      return (0, dN.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, dN.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: nN
        }), (0, dN.jsx)(fN.f, {
          className: "SeasonPassScreenRetry",
          onClick: eN,
          children: tN("seasonPass:retry")
        })]
      })
    }
    var hL = eN(6649);

    function RL(NN) {
      let {
        seasonId: nN,
        config: eN,
        accruing: tN
      } = NN;
      const {
        t: ON
      } = (0, HN.D)(), {
        state: VN,
        retry: uN
      } = (0, hL.e)(nN, !0), KN = (0, RN.b)().userContext.getOwnedCosmeticPacks(), FN = "loaded" === VN.status ? {
        superGems: VN.leaderboard.own.superGems,
        unlocked: (0, qd.i)(eN.tiers, VN.leaderboard.own.superGems, KN),
        topPacksOwned: eN.topPacks.map((NN => {
          let {
            pack: nN
          } = NN;
          return KN.includes(nN)
        }))
      } : null;
      return (0, dN.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, dN.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === VN.status && (0, dN.jsxs)(dN.Fragment, {
            children: [(0, dN.jsx)(jL, {
              config: eN,
              own: null,
              accruing: tN
            }), (0, dN.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, dN.jsx)(bN.c, {})
            })]
          }), "error" === VN.status && (0, dN.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, dN.jsx)(TL, {
              message: ON("seasonPass:errorLoadGifting"),
              onRetry: uN
            })
          }), "loaded" === VN.status && null !== FN && (0, dN.jsxs)(dN.Fragment, {
            children: [(0, dN.jsx)(jL, {
              config: eN,
              own: FN,
              accruing: tN
            }), (0, dN.jsx)(rL, {
              leaderboard: VN.leaderboard,
              config: eN,
              accruing: tN
            })]
          })]
        }), (0, dN.jsx)(uL, {
          config: eN,
          own: FN,
          accruing: tN
        })]
      })
    }

    function XL(NN) {
      let {
        show: nN
      } = NN;
      return nN ? (0, dN.jsx)(YL, {}) : null
    }

    function YL() {
      const {
        t: NN
      } = (0, HN.D)(), nN = (0, gu.d)();
      (0, tN.useEffect)((() => Md), []);
      const [eN, ON] = (0, Nd.f)((NN => {
        (0, Pn.reportAnalyticsClick)({
          id: "season_pass.open",
          value: NN
        })
      })), {
        userContext: VN
      } = (0, RN.b)(), uN = "loaded" === nN.status ? nN.view : "noSeason" === nN.status ? null : function(NN) {
        var nN;
        let eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const tN = (0, sf.A)(eN),
          ON = (0, ed.k)(tN);
        if (null === ON) return null;
        if ((null === (nN = td) || void 0 === nN ? void 0 : nN.config) !== ON || td.state.hasHyperRank !== NN || Od !== (0, sf.f)()) {
          Od = (0, sf.f)();
          const nN = {
            seasonId: ON.seasonId,
            seasonNumber: ON.seasonNumber,
            xp: 0,
            endsInMs: ON.endsAtMs - tN,
            claimEndsInMs: ON.endsAtMs + ON.claimGraceMs - tN,
            hasHyperRank: NN,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          td = {
            ...(0, nd.i)(ON, nN, eN),
            claimable: [],
            placeholder: !0
          }
        }
        return td
      }(VN.getPlayerRanks().includes("hyper"));
      return (0, dN.jsxs)("div", {
        className: "SeasonPassScreen",
        children: [null === uN && "loading" === nN.status && (0, dN.jsx)(bN.c, {}), null === uN && "error" === nN.status && (0, dN.jsx)(gL, {}), "noSeason" === nN.status && (0, dN.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, dN.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, hf.e)(NN)
          })
        }), null !== uN && (0, dN.jsx)(iL, {
          view: uN,
          claimingKeys: "loaded" === nN.status ? nN.claimingKeys : JL,
          loadFailed: "error" === nN.status,
          tab: eN,
          onTabChange: ON
        })]
      })
    }

    function gL() {
      const {
        t: NN
      } = (0, HN.D)();
      return (0, dN.jsx)(TL, {
        message: NN("seasonPass:errorLoad"),
        onRetry: () => {
          gu.c.retry()
        }
      })
    }
    const JL = new Set;

    function iL(NN) {
      let {
        view: nN,
        claimingKeys: eN,
        loadFailed: tN,
        tab: ON,
        onTabChange: VN
      } = NN;
      const KN = nN.config.gifting,
        HN = null !== KN && "gifting" === ON,
        FN = nN.config.tiers.filter((NN => "needsHyper" === nN.tileState({
          tier: NN.tier,
          track: "hyper"
        }))).length,
        fN = eN.size > 0;
      return (0, dN.jsxs)("div", {
        className: uN()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: HN,
          SeasonPassScreenPlaceholder: nN.placeholder
        }),
        children: [(0, dN.jsx)(Fd, {
          view: nN,
          claiming: fN,
          tabs: null !== KN ? {
            value: ON,
            onChange: VN
          } : null
        }), HN && (0, dN.jsx)(RL, {
          seasonId: nN.state.seasonId,
          config: KN,
          accruing: (0, nd.t)(nN)
        }, nN.state.seasonId), !HN && tN && (0, dN.jsx)(gL, {}), !HN && !tN && (0, dN.jsxs)(dN.Fragment, {
          children: [(0, dN.jsx)(ld, {
            view: nN,
            claimingKeys: eN,
            hyperWaitingCount: FN,
            onClaim: wL
          }), (0, dN.jsxs)("div", {
            className: "SeasonPassScreenActions",
            children: [(0, dN.jsx)(Hd, {
              count: nN.claimable.length,
              claiming: fN
            }), (0, dN.jsx)(Gd, {
              waitingCount: FN,
              hasHyperRank: nN.state.hasHyperRank,
              accruing: (0, nd.t)(nN)
            })]
          })]
        })]
      })
    }

    function wL(NN) {
      gu.c.claim(NN).catch((NN => {
        console.error("Failed to claim season pass reward", NN)
      }))
    }
    var ZL = eN(3904),
      bL = eN(37542),
      GL = eN(5466),
      sL = eN(37548);
    const cL = (0, eN(4192).c)() ? {
        Label: (0, tN.lazy)((() => Promise.all([eN.e(287), eN.e(350), eN.e(286), eN.e(297), eN.e(351), eN.e(349)]).then((() => eN(45626))).then((NN => ({
          default: NN.AchievementsTabLabel
        }))))),
        Shown: (0, tN.lazy)((() => Promise.all([eN.e(287), eN.e(350), eN.e(286), eN.e(297), eN.e(351), eN.e(349)]).then((() => eN(45626))).then((NN => ({
          default: NN.AchievementsTabShown
        }))))),
        Body: (0, tN.lazy)((() => Promise.all([eN.e(287), eN.e(350), eN.e(286), eN.e(297), eN.e(351), eN.e(349)]).then((() => eN(45626)))))
      } : null,
      oL = NN => {
        let {
          action: nN,
          padAction: eN
        } = NN;
        const {
          isTouchScreen: tN
        } = (0, sN.s)(["isTouchScreen"]), ON = (0, GO.x)();
        return tN && !ON ? null : (0, dN.jsx)(XO.b, {
          className: "EverythingMenuTabKey",
          noaAction: nN,
          padHidesKey: !0,
          padMenuShortcut: eN
        })
      },
      yL = (0, tN.memo)((function() {
        const {
          t: NN
        } = (0, HN.D)(), {
          gameState: nN,
          openEverythingMenuName: eN,
          crosshairGameView: VN,
          everythingMenuOverLoadingScreen: KN
        } = (0, sN.s)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: FN
        } = (0, RN.b)(), rN = (0, gu.g)(), LN = (0, Fn.usePurchasesAllowed)(), BN = (0, vn.L)(), {
          view: jN
        } = (0, Me.D)(), TN = "dot" === BN || null === BN && "ready" === (null === jN || void 0 === jN ? void 0 : jN.kind), hN = (NN, nN) => (0, dN.jsx)(oL, {
          action: NN,
          padAction: nN
        }), [XN, YN] = (0, tN.useState)(null), [JN, iN] = (0, tN.useState)(null), wN = (0, tN.useRef)(null), ZN = (0, tN.useRef)(null);
        (0, tN.useEffect)((() => {
          var NN;
          const nN = null === (NN = ZN.current) || void 0 === NN ? void 0 : NN.querySelector(".EverythingMenuTabActive");
          null === nN || void 0 === nN || nN.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [eN]);
        const bN = {
            ..."inGame" === nN ? {} : (0, fN.kb)({
              focusOnClick: !1
            }),
            ...Gu.d
          },
          GN = NN => {
            const nN = (0, su.e)((nN => {
              (0, fN.ib)(nN.currentTarget), sN.d.set({
                openEverythingMenuName: NN
              })
            }), "pointerup");
            return {
              ...bN,
              onPointerDown: NN => {
                bN.onPointerDown(NN), nN.onPointerDown(NN)
              },
              onPointerUp: NN => {
                bN.onPointerUp(NN), nN.onPointerUp(NN)
              },
              onClick: nN.onClick
            }
          },
          cN = cL && (0, dN.jsx)("div", {
            ...GN(ne.w),
            "data-pad-tab": !0,
            "data-pad-selected": eN === ne.w ? "true" : void 0,
            className: uN()("EverythingMenuTab EverythingMenuTabAchievements", {
              EverythingMenuTabActive: eN === ne.w
            }),
            children: (0, dN.jsx)(tN.Suspense, {
              fallback: null,
              children: (0, dN.jsx)(cL.Label, {})
            })
          }),
          oN = null !== eN;
        (0, tN.useEffect)((() => {
          eN === ne.o.CUSTOMISATION ? (0, Pn.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, ZL.g)()
          }) : null === eN && sN.d.get("everythingMenuOverLoadingScreen") && sN.d.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [eN]);
        const yN = eN !== ne.o.COSMETIC_SHOP && !VN,
          MN = eN === ne.o.SHOP;
        async function DN() {
          await async function() {
            if (!XN) return;
            await XN(), YN(null)
          }(), sN.d.set({
            openEverythingMenuName: null
          })
        }
        const pN = (0, tN.useRef)(null),
          vN = (0, tN.useCallback)((() => null !== pN.current && (0, cr.e)(pN.current)), []);

        function IN() {
          vN() || DN()
        }(0, tN.useEffect)((() => (0, sF.O)(vN)), [vN]);
        const SN = (0, tN.useMemo)((() => "inGame" === nN ? {
            text: NN("settingsMenu:exitGame"),
            onClick: () => {
              (0, sr.e)()
            }
          } : (0, CN.isDiscordClient)() ? {
            text: NN("settingsMenu:exitGame"),
            onClick: () => {
              Ne.bloxdSdkManager.discordActivity().then((NN => {
                NN.exit("User exited the game")
              }))
            }
          } : null), [nN, NN]),
          kN = oN && !VN,
          UN = "inGame" !== nN,
          QN = kN && UN,
          lN = UN || eN === ne.w;
        (0, tN.useLayoutEffect)((() => {
          if (QN) return sN.d.set({
            menuCoversPage: !0
          }), () => {
            sN.d.set({
              menuCoversPage: !1
            })
          }
        }), [QN]);
        const xN = (0, tN.useRef)(null),
          aN = kN && !(0, sF.n)(eN) && "inGame" === nN;
        (0, bL.e)(xN, aN, ".EverythingMenuBackButton", "leave"), (0, bL.e)(xN, aN, ".EverythingMenuBody", "menu");
        const PN = (0, dN.jsx)("div", {
          className: uN()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== JN
          }),
          onClick: IN,
          children: (0, dN.jsx)(fN.i, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, dN.jsx)(cu.e, {
          showing: oN,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: MN,
          doGameplayStartStopOnShow: "inGame" === nN,
          children: (0, dN.jsx)(yu.c, {
            className: uN()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: KN
            }),
            show: kN,
            children: (0, dN.jsx)(ou.c, {
              close: IN,
              togglePointerLock: !1,
              closeClassnameList: null !== JN ? FF : void 0,
              closeOnPressBackground: rF,
              children: (0, dN.jsxs)("div", {
                className: "EverythingMenu",
                ref: xN,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": lN ? "1" : "0.85"
                },
                children: [!(0, sF.n)(eN) && (0, dN.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, dN.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [SN && (0, dN.jsx)(fN.d, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: SN.onClick,
                      children: SN.text
                    }), (0, dN.jsx)(qr.i, {}), oN && LN && (0, dN.jsx)("div", {
                      ...bN,
                      className: "EverythingMenuWallet",
                      title: NN("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, vn.m)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, dN.jsx)(Gr.d, {})
                    })]
                  }), (0, dN.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: ZN,
                    "data-pad-tabs": "1",
                    children: [(0, dN.jsxs)("div", {
                      ...GN(ne.o.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": eN === ne.o.SETTINGS ? "true" : void 0,
                      className: uN()("EverythingMenuTab", {
                        EverythingMenuTabActive: eN === ne.o.SETTINGS
                      }),
                      children: [NN("general:settings"), hN("OpenSettings", "pause")]
                    }), (0, dN.jsxs)("div", {
                      ...GN(ne.o.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": eN === ne.o.CUSTOMISATION ? "true" : void 0,
                      className: uN()("EverythingMenuTab", {
                        EverythingMenuTabActive: eN === ne.o.CUSTOMISATION
                      }),
                      children: [NN("general:player"), hN("OpenCharacterCustomization")]
                    }), gN.featureFlags.useSocialFeatures && (0, dN.jsxs)("div", {
                      ...GN(ne.o.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": eN === ne.o.SOCIAL ? "true" : void 0,
                      className: uN()("EverythingMenuTab", {
                        EverythingMenuTabActive: eN === ne.o.SOCIAL
                      }),
                      ...(0, Pn.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, eN === ne.o.SOCIAL),
                      children: [NN("socialBar:social"), (0, dN.jsx)(Ar.b, {})]
                    }), rN && (0, dN.jsx)("div", {
                      ...GN(ne.o.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": eN === ne.o.SEASON_PASS ? "true" : void 0,
                      className: uN()("EverythingMenuTab", {
                        EverythingMenuTabActive: eN === ne.o.SEASON_PASS
                      }),
                      children: (0, hf.G)(NN, rN.seasonId)
                    }), cN && cL && (0, dN.jsx)(tN.Suspense, {
                      fallback: cN,
                      children: (0, dN.jsx)(cL.Shown, {
                        children: cN
                      })
                    }), (0, Me.t)(jN) && (0, dN.jsxs)("div", {
                      ...GN(ne.o.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": eN === ne.o.COSMETIC_SHOP ? "true" : void 0,
                      className: uN()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: eN === ne.o.COSMETIC_SHOP
                      }),
                      children: [(0, dN.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: NN("store:title")
                      }), "new" === BN && (0, dN.jsx)(Rf, {}), TN && (0, dN.jsx)("span", {
                        className: "EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === nN && (0, dN.jsxs)("div", {
                      ...GN(ne.o.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": eN === ne.o.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: uN()("EverythingMenuTab", {
                        EverythingMenuTabActive: eN === ne.o.LOBBY_LEADERBOARD
                      }),
                      children: [NN("general:lobby"), hN("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, dN.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: PN
                  })]
                }), (0, sF.n)(eN) && null === JN && PN, (0, sF.n)(eN) && null !== JN && (0, ON.createPortal)(PN, JN), (0, dN.jsxs)("div", {
                  ref: pN,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  children: [(0, dN.jsx)(hu, {
                    show: eN === ne.o.SETTINGS,
                    setBeforeResumeCallback: YN
                  }), (0, dN.jsx)(wu, {
                    show: eN === ne.o.CUSTOMISATION
                  }), (0, dN.jsx)(pH.Provider, {
                    value: iN,
                    children: (0, dN.jsx)(tN.Suspense, {
                      fallback: null,
                      children: (0, dN.jsx)(JF, {
                        show: eN === ne.o.SHOP
                      })
                    })
                  }), (0, dN.jsx)(CF, {
                    show: eN === ne.o.LOBBY_LEADERBOARD
                  }), LN && (0, dN.jsx)(br, {
                    show: eN === ne.o.COSMETIC_SHOP
                  }), !LN && (0, dN.jsx)(Br, {
                    show: eN === ne.o.COSMETIC_SHOP
                  }), (0, dN.jsx)(Wr, {
                    show: eN === ne.o.SOCIAL
                  }), (0, dN.jsx)(XL, {
                    show: eN === ne.o.SEASON_PASS
                  }), cL && eN === ne.w && (0, dN.jsx)(tN.Suspense, {
                    fallback: null,
                    children: (0, dN.jsx)(cL.Body, {})
                  })]
                }), (0, dN.jsx)(tN.Suspense, {
                  fallback: null,
                  children: (0, dN.jsx)(sL.c, {})
                }), !(0, gN.isMobileApp)() && (0, GL.h)() && (0, Cu.f)(FN.getPlayerRanks()) && (0, dN.jsx)(yu.c, {
                  ref: wN,
                  className: uN()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: MN
                  }),
                  show: yN,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, dN.jsx)(or.d, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: wN
                    },
                    showing: oN && yN,
                    verticalAlign: "center",
                    horizontalAlign: MN ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  37506: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => BN,
      g: () => TN
    });
    eN(37508);
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(1441),
      KN = eN(1797),
      HN = eN(4321),
      FN = eN(1709),
      fN = eN(3964),
      rN = eN(4660),
      dN = eN(2992),
      LN = eN(1521);

    function BN(NN) {
      let {
        endsAt: nN,
        className: eN,
        children: tN
      } = NN;
      return (0, LN.jsxs)("span", {
        className: VN()("NewPlayerDealClock", eN),
        children: [(0, LN.jsx)(FN.d, {
          name: "hourglass"
        }), (0, LN.jsx)(HN.d, {
          toTime: nN
        }), tN]
      })
    }

    function jN(NN) {
      let {
        offered: nN,
        needsLogin: eN,
        busy: tN,
        highlight: ON,
        lit: HN,
        onBuy: FN
      } = NN;
      const {
        t: BN
      } = (0, uN.D)(), {
        pack: jN
      } = nN, TN = (0, rN.f)(nN.package);
      return (0, LN.jsxs)("div", {
        className: VN()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: ON
        }),
        children: [(0, LN.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [HN && (0, LN.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, LN.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, LN.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, LN.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, LN.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, LN.jsx)("img", {
            src: dN.e[nN.tier],
            alt: "",
            draggable: !1
          }), (0, LN.jsx)("span", {
            className: "NewPlayerDealTag",
            children: BN("newPlayerDeal:tag")
          })]
        }), (0, LN.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, LN.jsx)(fN.e, {
            className: "NewPlayerDealPackAmount",
            amount: jN.gems
          }), (0, LN.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: BN("newPlayerDeal:split", {
              usual: jN.usualGems.toLocaleString(),
              bonus: (jN.gems - jN.usualGems).toLocaleString()
            })
          })]
        }), (0, LN.jsx)(KN.m, {
          className: "NewPlayerDealBuy",
          loading: tN,
          onClick: FN,
          ariaLabel: BN("newPlayerDeal:buyLabel", {
            amount: jN.gems.toLocaleString(),
            price: TN
          }),
          children: BN(eN ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: TN
          })
        })]
      })
    }

    function TN(NN) {
      let {
        view: nN,
        needsLogin: eN,
        busy: ON,
        highlight: KN,
        lit: HN = !1,
        limitBelow: FN = !0,
        onBuy: fN
      } = NN;
      const {
        t: rN
      } = (0, uN.D)();
      return (0, LN.jsxs)("div", {
        className: VN()("NewPlayerDealPacks", nN.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [nN.packs.map(((NN, nN) => (0, LN.jsxs)(tN.Fragment, {
          children: [nN > 0 && (0, LN.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, LN.jsx)("i", {})
          }), (0, LN.jsx)(jN, {
            offered: NN,
            needsLogin: eN,
            busy: ON,
            highlight: KN === NN.pack.packageId,
            lit: HN,
            onBuy: () => {
              fN(NN)
            }
          })]
        }, NN.pack.packageId))), FN && (0, LN.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, LN.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: rN("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  37514: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => JN,
      e: () => wN
    });
    eN(37508);
    var tN = eN(4415),
      ON = eN(1842),
      VN = eN(4403),
      uN = eN(4450),
      KN = eN(4484),
      HN = eN(4428),
      FN = eN(1441),
      fN = eN(1666),
      rN = eN(1373),
      dN = eN(1797),
      LN = eN(1709),
      BN = eN(3964),
      jN = eN(4334),
      TN = eN(4295),
      hN = eN(4297),
      RN = eN(4305),
      XN = eN(1521);
    const YN = new KN.e(HN.getBillingClient, HN.addPurchaseRecordListener);

    function gN(NN, nN) {
      null !== NN && (0, TN.n)(NN) || ((0, ON.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${nN.pack.packageId}`
      }), null !== NN && (0, TN.s)(NN), JN(nN.pack.gems))
    }

    function JN(NN) {
      fN.NotificationProvider.showCustomPopup({
        body: nN => (0, XN.jsx)(iN, {
          gems: NN,
          close: nN
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function iN(NN) {
      let {
        gems: nN,
        close: eN
      } = NN;
      const {
        t: tN
      } = (0, FN.D)();
      return (0, XN.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, XN.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, XN.jsx)(LN.d, {
            name: "circle-check"
          }), (0, XN.jsx)(BN.e, {
            amount: nN
          }), (0, XN.jsx)("span", {
            children: tN("newPlayerDeal:added")
          })]
        }), (0, XN.jsx)(dN.m, {
          className: "NewPlayerDealAddedOk",
          onClick: eN,
          children: tN("general:ok")
        })]
      })
    }

    function wN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: eN
      } = (0, rN.b)(), ON = (NN, eN) => {
        nN(), (0, VN.c)(NN, eN, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: KN,
        notice: FN,
        buy: fN
      } = (0, uN.c)(ON), dN = (0, HN.usePageBillingEligible)(eN), LN = (0, hN.l)(), BN = null === LN ? !dN : LN.guest && !eN.isLoggedIn();
      return {
        purchaseUnderWay: KN,
        notice: FN,
        needsLogin: BN,
        buyPack: function(nN, VN) {
          (0, TN.D)("new_player_deal.buy", (0, RN.d)(nN.arm, NN, VN.pack.packageId)), null === LN ? fN(function(NN) {
            return {
              sku: NN.pack.packageId,
              tier: NN.tier,
              amount: NN.pack.gems,
              bonusPercent: 0,
              package: NN.package
            }
          }(VN), null, "newPlayerDeal", {
            followPending: !1
          }).then((NN => {
            ! function(NN, nN, eN) {
              const ON = (0, TN.d)(nN);
              switch (NN.kind) {
                case "completed":
                  gN(ON, eN);
                  break;
                case "pending":
                case "blocked":
                  YN.followForPage(NN.intentId, (() => {
                    jN.premiumCurrencyWalletStore.refresh(), gN(ON, eN)
                  }));
                  break;
                case "unknownPackage":
                  (0, TN.M)(nN, null);
                  break;
                case "failed":
                  NN.errorKey === tN.e.newPlayerDealUnavailable && (0, TN.M)(nN, null)
              }
            }(NN, eN, VN)
          })) : BN ? ON(VN.pack.packageId, null) : gN((0, TN.d)(eN), VN)
        }
      }
    }
  },
  37423: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => rN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(1842),
      uN = eN(1837),
      KN = eN(2594),
      HN = eN(2386),
      FN = eN(1521);

    function fN(NN) {
      return Array.isArray(NN) ? NN.map((NN => "object" === typeof NN && "style" in NN && NN.style ? {
        ...NN,
        style: {
          ...NN.style,
          colour: void 0,
          color: void 0
        }
      } : NN)) : NN
    }

    function rN(NN) {
      var nN, eN;
      let {
        title: tN,
        buttonText: rN,
        onClick: dN,
        analyticsClick: LN,
        touchPressOn: BN,
        compact: jN = !1
      } = NN;
      return (0, FN.jsxs)("div", {
        className: ON()("ShopHyperOffer", {
          Compact: jN
        }),
        "data-pad-focusable": !0,
        ...(0, VN.getAnalyticsClickAttributes)(LN),
        ...BN ? (0, uN.e)(dN, BN) : {
          onClick: dN
        },
        children: [(0, FN.jsx)(KN.e, {
          className: "ShopHyperOfferLogo"
        }), (0, FN.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, FN.jsx)(HN.b, {
            text: null !== (nN = fN(tN)) && void 0 !== nN ? nN : ""
          })
        }), !jN && void 0 !== rN && (0, FN.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, FN.jsx)(HN.b, {
            text: null !== (eN = fN(rN)) && void 0 !== eN ? eN : ""
          })
        })]
      })
    }
  },
  37283: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => TN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(6595),
      uN = eN(1441),
      KN = eN(1709),
      HN = eN(1797),
      FN = eN(1862),
      fN = eN(1666),
      rN = eN(4153),
      dN = eN(1521);
    const LN = {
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

    function BN(NN) {
      let {
        platform: nN
      } = NN;
      const eN = "youtube" === nN;
      return (0, dN.jsxs)("span", {
        className: ON()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: eN
        }),
        children: [eN && (0, dN.jsx)(rN.b, {
          variant: "white"
        }), !eN && (0, dN.jsx)(KN.d, {
          name: LN[nN].icon,
          kit: "brands"
        })]
      })
    }

    function jN(NN) {
      let {
        platform: nN,
        link: eN,
        editable: tN,
        userContext: ON,
        onLinksUpdated: rN
      } = NN;
      const {
        t: jN
      } = (0, uN.D)(), TN = LN[nN];
      if (!eN && !tN) return null;

      function hN() {
        var NN;
        if (!ON || !rN) return;
        fN.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: TN.name
            }
          },
          prefixText: VN.u[nN],
          placeholderText: "playBloxd",
          initialValue: null !== (NN = null === eN || void 0 === eN ? void 0 : eN.handle) && void 0 !== NN ? NN : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: eN ? "general:remove" : void 0
        }).getResult().then((async NN => {
          if ("notificationTornDown" !== NN && null !== NN) try {
            "submit" === NN.type ? await FN.d.setSocialLink(ON, nN, NN.value) : await FN.d.clearSocialLink(ON, nN), rN()
          } catch (eN) {
            console.error("Failed to update social link", eN), fN.NotificationProvider.showAlertPopup({
              title: eN.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (eN) {
        const NN = `@${eN.handle}`;
        return (0, dN.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: TN.color
          },
          href: eN.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, dN.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, dN.jsx)(BN, {
              platform: nN
            }), (0, dN.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, dN.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: NN
              })
            })]
          }), tN && (0, dN.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, HN.kb)({
              stopPropagation: !0
            }),
            onClick: NN => {
              NN.stopPropagation(), NN.preventDefault(), hN()
            },
            children: (0, dN.jsx)(KN.d, {
              name: "pen-to-square"
            })
          }), !tN && (0, dN.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, dN.jsx)(KN.d, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, dN.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: TN.color
        },
        ...(0, HN.kb)(),
        onClick: () => {
          hN()
        },
        children: [(0, dN.jsx)(BN, {
          platform: nN
        }), (0, dN.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, dN.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: TN.name
          }), (0, dN.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: jN("homePage:profileSocialLinkAdd")
          })]
        }), (0, dN.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, dN.jsx)(KN.d, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function TN(NN) {
      let {
        socialLinks: nN,
        editable: eN = !1,
        userContext: tN,
        onLinksUpdated: ON
      } = NN;
      if (!eN && 0 === nN.length) return null;
      const uN = new Map(nN.map((NN => [NN.platform, NN]))),
        KN = eN ? VN.s : nN.map((NN => NN.platform));
      return (0, dN.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, dN.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: KN.map((NN => (0, dN.jsx)(jN, {
            platform: NN,
            link: uN.get(NN),
            editable: eN,
            userContext: tN,
            onLinksUpdated: ON
          }, NN)))
        })
      })
    }
  },
  37459: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => uN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(1521);

    function uN(NN) {
      let {
        owned: nN,
        total: eN
      } = NN;
      return eN <= 1 ? null : (0, VN.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: eN
        }, ((NN, eN) => (0, VN.jsx)("span", {
          className: ON()("TierPip", {
            Filled: eN < nN
          })
        }, eN)))
      })
    }
  },
  37502: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN
    });
    var tN = eN(77),
      ON = eN(5911);

    function VN() {
      const [NN, nN] = (0, tN.useState)(!1);
      return (0, tN.useLayoutEffect)((() => {
        let NN = !0;
        return (0, ON.d)().then((() => {
          NN && nN(!0)
        })), () => {
          NN = !1
        }
      }), []), NN
    }
  },
  37524: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN
    });
    var tN = eN(2428),
      ON = eN(1862);
    const VN = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(NN, nN) {
        NN !== this.userContext && this.sendHeld(), this.userContext = NN;
        for (const [tN, ON] of nN) this.pending.set(tN, ON);
        if (null !== this.timer) return;
        const eN = this.lastSentAt + 1100 - Date.now();
        eN <= 0 ? this.send(NN) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), eN), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(NN) {
        const nN = Array.from(this.pending, (NN => {
          let [nN, eN] = NN;
          return {
            eO: nN,
            tO: eN
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), ON.d.updateCosmetics(NN, nN).catch((NN => {
          console.error("Failed to update cosmetics", NN)
        }))
      }
    };

    function uN(NN, nN) {
      for (const [eN, tN] of nN) NN.setPlayerCosmetics(eN, tN);
      if (null === tN.gameBridge.latest("connectedGame").websocketUrl) VN.save(NN, nN);
      else
        for (const [eN, ON] of nN) tN.gameBridge.send("updateMyCosmetic", {
          eO: eN,
          tO: ON
        })
    }
  },
  37359: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => jN,
      g: () => BN
    });
    eN(37365);
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(77),
      uN = eN(37350);

    function KN(NN, nN) {
      return Math.max(1, Math.round(NN * nN))
    }

    function HN(NN, nN) {
      const eN = nN * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        tN = function(NN, nN) {
          if (NN.lines) return KN(NN.lineThickness, nN) % 2;
          if (NN.dot) return KN(NN.dotSize, nN) % 2;
          return FN(NN, nN) % 2
        }(NN, nN),
        ON = fN(NN.lineThickness * eN, tN),
        VN = KN(NN.lineLength, eN),
        uN = Math.round(NN.gap * eN),
        HN = NN.outline > 0 ? KN(NN.outline, eN) : 0,
        dN = [];
      if (NN.lines && (dN.push({
          x: ON + uN,
          y: 0,
          w: VN,
          h: ON,
          arm: "right"
        }), dN.push({
          x: -uN - VN,
          y: 0,
          w: VN,
          h: ON,
          arm: "left"
        }), dN.push({
          x: 0,
          y: ON + uN,
          w: ON,
          h: VN,
          arm: "down"
        }), NN.tStyle || dN.push({
          x: 0,
          y: -uN - VN,
          w: ON,
          h: VN,
          arm: "up"
        }), 0 === uN && dN.push({
          x: 0,
          y: 0,
          w: ON,
          h: ON
        })), NN.dot) {
        const nN = fN(NN.dotSize * eN, tN),
          VN = NN.lines && 0 === uN && NN.dotSize > NN.lineThickness ? Math.max(nN, ON + 2) : nN,
          KN = (ON - VN) / 2;
        dN.push({
          x: KN,
          y: KN,
          w: VN,
          h: VN
        })
      }
      const LN = dN.map((NN => ({
        ...NN,
        x: NN.x - HN,
        y: NN.y - HN,
        w: NN.w + 2 * HN,
        h: NN.h + 2 * HN
      })));
      let BN = null,
        jN = null;
      if (NN.circle) {
        const nN = KN(NN.circleThickness, eN),
          VN = function(NN, nN) {
            return NN + (NN % 2 === nN ? 0 : 1)
          }(FN(NN, eN), tN),
          uN = (ON - VN) / 2;
        BN = rN(uN, VN, nN), HN > 0 && (jN = rN(uN - HN, VN + 2 * HN, nN + 2 * HN))
      }
      return {
        cell: ON,
        fills: dN,
        outlines: HN > 0 ? LN : [],
        ring: BN,
        ringOutline: jN
      }
    }

    function FN(NN, nN) {
      return Math.round(NN.circleRadius * nN * 2 + KN(NN.circleThickness, nN))
    }

    function fN(NN, nN) {
      return Math.max(2 - nN, 2 * Math.round((NN - nN) / 2) + nN)
    }

    function rN(NN, nN, eN) {
      const tN = 2 * eN >= nN - 1;
      return {
        x: NN,
        y: NN,
        size: nN,
        border: Math.min(eN, Math.floor(nN / 2)),
        filled: tN
      }
    }
    var dN = eN(1521);
    const LN = 1.4;

    function BN(NN, nN) {
      return NN && nN ? `scale(${LN})` : "scale(1)"
    }

    function jN(NN) {
      return "classic" === NN.settings.style ? (0, dN.jsx)(RN, {
        ...NN
      }) : (0, dN.jsx)(ZN, {
        ...NN
      })
    }
    const TN = .125;

    function hN(NN, nN) {
      const eN = {};
      if (NN.color !== uN.e.color && (eN.color = (0, uN.h)(NN.color)), NN.opacity !== uN.e.opacity && (eN.opacity = NN.opacity / 100), NN.outline !== uN.e.outline || NN.outlineColor !== uN.e.outlineColor) {
        const nN = NN.outline,
          tN = (0, uN.h)(NN.outlineColor);
        eN.textShadow = nN > 0 ? `-${nN}px 0 ${tN}, 0 ${nN}px ${tN}, ${nN}px 0 ${tN}, 0 -${nN}px ${tN}` : "none"
      }
      if (NN.size !== uN.e.size) {
        const tN = NN.size / 100;
        eN.fontSize = nN ? `calc(max(1.3rem, 18px) * ${tN})` : `calc(1.3rem * ${tN})`, eN.marginTop = `-${TN}em`, eN.transformOrigin = `50% calc(50% + ${TN}em)`
      }
      return eN
    }

    function RN(NN) {
      let {
        settings: nN,
        touch: eN,
        inPreview: tN,
        inEditor: VN,
        pressed: uN = !1,
        pressRef: KN
      } = NN;
      return (0, dN.jsx)("div", {
        className: ON()("Crosshair", {
          Touch: eN,
          CrosshairInPreview: tN,
          CrosshairInEditor: VN || tN
        }),
        ref: KN,
        style: {
          transform: BN(uN, nN.growOnClick),
          ...hN(nN, eN)
        },
        children: "+"
      })
    }

    function XN(NN, nN) {
      return NN / nN + "px"
    }

    function YN(NN, nN, eN, tN) {
      return {
        ...iN(NN, nN, eN),
        width: XN(NN.w, eN),
        height: XN(NN.h, eN),
        background: tN
      }
    }

    function gN(NN, nN, eN) {
      return {
        left: XN(NN.x, nN),
        top: XN(NN.y, nN),
        width: XN(NN.size, nN),
        height: XN(NN.size, nN),
        borderWidth: XN(NN.border, nN),
        borderColor: eN,
        background: NN.filled ? eN : void 0
      }
    }
    const JN = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function iN(NN, nN, eN) {
      const [tN, ON] = NN.arm ? JN[NN.arm] : [0, 0], VN = Math.round(nN * eN);
      return {
        left: XN(NN.x + tN * VN, eN),
        top: XN(NN.y + ON * VN, eN)
      }
    }

    function wN(NN) {
      return NN.arm ? {
        "data-arm": NN.arm,
        "data-x": NN.x,
        "data-y": NN.y
      } : {}
    }

    function ZN(NN) {
      let {
        settings: nN,
        inPreview: eN,
        inEditor: tN,
        pressed: KN = !1,
        spread: FN,
        spreadRef: fN
      } = NN;
      const rN = (0, VN.useRef)(null),
        {
          box: BN,
          dpr: jN
        } = function(NN) {
          const [nN, eN] = (0, VN.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, VN.useLayoutEffect)((() => {
            const nN = NN.current;
            if (!nN) return;
            const tN = () => {
              const NN = nN.getBoundingClientRect(),
                tN = window.devicePixelRatio || 1;
              eN((nN => nN.dpr === tN && nN.box.left === NN.left && nN.box.top === NN.top && nN.box.width === NN.width && nN.box.height === NN.height ? nN : {
                box: {
                  left: NN.left,
                  top: NN.top,
                  width: NN.width,
                  height: NN.height
                },
                dpr: tN
              }))
            };
            tN();
            const ON = new ResizeObserver(tN);
            return ON.observe(nN), window.addEventListener("resize", tN), window.addEventListener("scroll", tN, !0), () => {
              ON.disconnect(), window.removeEventListener("resize", tN), window.removeEventListener("scroll", tN, !0)
            }
          }), [NN]), nN
        }(rN),
        TN = (0, VN.useRef)(jN);
      TN.current = jN;
      const hN = HN(nN, jN, KN && nN.growOnClick ? LN : 1),
        RN = function(NN, nN, eN) {
          const tN = Math.round((NN.left + NN.width / 2) * eN - nN / 2),
            ON = Math.round((NN.top + NN.height / 2) * eN - nN / 2);
          return {
            x: tN / eN - NN.left,
            y: ON / eN - NN.top
          }
        }(BN, hN.cell, jN),
        XN = (0, uN.h)(nN.color),
        JN = (0, uN.h)(nN.outlineColor),
        ZN = (0, VN.useRef)(0);
      (0, VN.useLayoutEffect)((() => {
        if (fN) return fN.current = NN => {
          var nN;
          ZN.current = NN, null === (nN = rN.current) || void 0 === nN || nN.querySelectorAll("[data-arm]").forEach((nN => {
            Object.assign(nN.style, iN(function(NN) {
              return {
                x: Number(NN.dataset.x),
                y: Number(NN.dataset.y),
                arm: NN.dataset.arm
              }
            }(nN), NN, TN.current))
          }))
        }, () => {
          fN.current = null
        }
      }), [fN]);
      const bN = null !== FN && void 0 !== FN ? FN : ZN.current;
      return (0, dN.jsx)("div", {
        ref: rN,
        className: ON()("CrosshairShapes", {
          CrosshairInPreview: eN,
          CrosshairInEditor: tN || eN,
          CrosshairSpreads: void 0 !== fN
        }),
        children: (0, dN.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: RN.x,
            top: RN.y,
            opacity: nN.opacity / 100
          },
          children: (0, dN.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [hN.ringOutline && (0, dN.jsx)("div", {
              className: "CrosshairRing",
              style: gN(hN.ringOutline, jN, JN)
            }), hN.outlines.map(((NN, nN) => (0, dN.jsx)("div", {
              className: "CrosshairPart",
              ...wN(NN),
              style: YN(NN, bN, jN, JN)
            }, `o${nN}`))), hN.ring && (0, dN.jsx)("div", {
              className: "CrosshairRing",
              style: gN(hN.ring, jN, XN)
            }), hN.fills.map(((NN, nN) => (0, dN.jsx)("div", {
              className: "CrosshairPart",
              ...wN(NN),
              style: YN(NN, bN, jN, XN)
            }, `f${nN}`)))]
          })
        })
      })
    }
  },
  37372: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => fN,
      f: () => TN,
      j: () => jN
    });
    var tN = eN(37350);
    const ON = "XH1-",
      VN = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      uN = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      KN = ["color", "outlineColor"],
      HN = 1 + 3 * KN.length + uN.length + 1,
      FN = Math.ceil(8 * HN / Math.log2(62)),
      fN = ON.length + FN;

    function rN(NN) {
      let nN = 90;
      for (const eN of NN) nN = 31 * nN + eN & 255;
      return nN
    }
    const dN = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      LN = BigInt(dN.length);

    function BN(NN, nN) {
      let eN = 0n;
      for (const ON of NN) {
        const NN = dN.indexOf(ON);
        if (NN < 0) return null;
        eN = eN * LN + BigInt(NN)
      }
      if (eN >> BigInt(8 * nN) !== 0n) return null;
      const tN = [];
      for (let ON = 0; ON < nN; ON++) tN.unshift(Number(0xffn & eN)), eN >>= 8n;
      return tN
    }

    function jN(NN) {
      let nN = "shapes" === NN.style ? 1 : 0;
      VN.forEach(((eN, tN) => {
        NN[eN] && (nN |= 1 << tN + 1)
      }));
      const eN = [nN];
      for (const ON of KN) {
        const nN = (0, tN.g)(ON, NN[ON]);
        eN.push(nN >> 16 & 255, nN >> 8 & 255, 255 & nN)
      }
      for (const ON of uN) {
        const {
          min: nN,
          step: VN
        } = tN.d[ON];
        eN.push(Math.round(((0, tN.g)(ON, NN[ON]) - nN) / VN))
      }
      return eN.push(rN(eN)), ON + function(NN, nN) {
        let eN = 0n;
        for (const ON of NN) eN = eN << 8n | BigInt(ON);
        let tN = "";
        for (let ON = 0; ON < nN; ON++) tN = dN[Number(eN % LN)] + tN, eN /= LN;
        return tN
      }(eN, FN)
    }

    function TN(NN) {
      for (const nN of NN.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${FN}})`, "gi"))) {
        const NN = hN(BN(nN[1], HN));
        if (NN) return NN
      }
      return null
    }

    function hN(NN) {
      if (!NN || NN.length !== HN || rN(NN.slice(0, -1)) !== NN[NN.length - 1]) return null;
      const nN = NN[0],
        eN = {
          ...tN.e,
          style: 1 & nN ? "shapes" : "classic"
        };
      VN.forEach(((NN, tN) => {
        eN[NN] = 0 !== (nN & 1 << tN + 1)
      }));
      let ON = 1;
      for (const tN of KN) eN[tN] = NN[ON] << 16 | NN[ON + 1] << 8 | NN[ON + 2], ON += 3;
      for (const VN of uN) {
        const {
          min: nN,
          step: uN
        } = tN.d[VN];
        eN[VN] = (0, tN.g)(VN, nN + NN[ON] * uN), ON++
      }
      return eN
    }
  },
  37350: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN,
      e: () => ON,
      g: () => VN,
      h: () => FN,
      k: () => HN,
      l: () => fN,
      p: () => KN,
      s: () => uN
    });
    const tN = {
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
      ON = Object.freeze({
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

    function VN(NN, nN) {
      var eN;
      const {
        min: VN,
        max: uN,
        step: KN
      } = tN[NN];
      if (!Number.isFinite(nN)) return ON[NN];
      const HN = (null !== (eN = String(KN).split(".")[1]) && void 0 !== eN ? eN : "").length,
        FN = Number((Math.round(nN / KN) * KN).toFixed(HN));
      return Math.min(uN, Math.max(VN, FN))
    }

    function uN(NN, nN, eN) {
      const tN = "number" === typeof eN ? VN(nN, eN) : eN;
      return {
        ...NN,
        [nN]: tN
      }
    }

    function KN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(ON).every((tN => eN.includes(tN) || NN[tN] === nN[tN]))
    }

    function HN(NN) {
      return KN(NN, ON)
    }

    function FN(NN) {
      return `#${NN.toString(16).padStart(6,"0")}`
    }

    function fN(NN) {
      const nN = /^#?([0-9a-f]{6})$/i.exec(NN.trim());
      return nN ? parseInt(nN[1], 16) : null
    }
  },
  37375: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => fN,
      h: () => rN,
      j: () => dN,
      l: () => LN
    });
    var tN = eN(77),
      ON = eN(40),
      VN = eN(37372),
      uN = eN(37350);
    const KN = "crosshairCode";
    let HN = null;
    const FN = new Set;

    function fN() {
      if (null === HN) {
        var NN;
        const nN = ON.h.getItem(KN);
        HN = null !== (NN = "string" === typeof nN ? (0, VN.f)(nN) : null) && void 0 !== NN ? NN : uN.e
      }
      return HN
    }

    function rN(NN) {
      HN = NN, (0, uN.k)(NN) ? ON.h.removeItem(KN) : ON.h.setItem(KN, (0, VN.j)(NN));
      for (const nN of FN) nN()
    }

    function dN(NN) {
      return FN.add(NN), () => {
        FN.delete(NN)
      }
    }

    function LN() {
      const [NN, nN] = (0, tN.useState)(fN);
      return (0, tN.useEffect)((() => {
        const NN = () => {
          nN(fN())
        };
        return NN(), dN(NN)
      }), []), NN
    }
  },
  37462: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON,
      d: () => uN,
      g: () => VN
    });
    var tN = eN(77);
    const ON = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(NN) {
        var nN;
        return null !== (nN = this.inFlight.get(NN)) && void 0 !== nN ? nN : 0
      }
      setInFlight(NN, nN) {
        this.getInFlight(NN) !== nN && (this.inFlight.set(NN, nN), this.notify())
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
      getLanding(NN) {
        var nN, eN;
        return null !== (nN = null === (eN = this.landings.get(NN)) || void 0 === eN ? void 0 : eN.at(-1)) && void 0 !== nN ? nN : null
      }
      hasLanding(NN, nN) {
        var eN, tN;
        return null !== (eN = null === (tN = this.landings.get(NN)) || void 0 === tN ? void 0 : tN.includes(nN)) && void 0 !== eN && eN
      }
      addLanding(NN, nN) {
        var eN;
        const tN = null !== (eN = this.landings.get(NN)) && void 0 !== eN ? eN : [];
        return this.landings.set(NN, [...tN, nN]), this.notify(), () => {
          this.landings.set(NN, this.landings.get(NN).filter((NN => NN !== nN))), this.notify()
        }
      }
      notify() {
        for (const NN of this.listeners) NN()
      }
    };

    function VN(NN, nN) {
      const [eN, VN] = (0, tN.useState)((() => ON.getInFlight(NN)));
      return (0, tN.useLayoutEffect)((() => {
        const nN = () => {
          VN(ON.getInFlight(NN))
        };
        return nN(), ON.subscribe(nN)
      }), [NN]), Math.max(0, nN - eN)
    }

    function uN(NN, nN) {
      let eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, tN.useLayoutEffect)((() => {
        if (eN) return ON.addLanding(NN, nN.current)
      }), [NN, nN, eN])
    }
  },
  37391: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN,
      g: () => uN,
      h: () => HN,
      j: () => FN,
      k: () => KN
    });
    var tN = eN(125),
      ON = eN(2169);
    const VN = ".bloxdreplay",
      uN = "application/octet-stream";

    function KN() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${VN}`
    }

    function HN() {
      return !(0, tN.isMobileApp)()
    }

    function FN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KN();
      return (0, ON.d)(new Blob([NN], {
        type: uN
      }), nN), nN
    }
  },
  37575: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN,
      f: () => VN
    });
    var tN = eN(11812);
    let ON = {
      open: async () => {
        throw new Error(tN.e.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function VN(NN) {
      ON = NN
    }

    function uN() {
      return ON
    }
  },
  11812: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      f: () => FN,
      h: () => fN,
      i: () => HN
    });
    var tN = eN(27);
    const ON = 1500,
      VN = 1e3,
      uN = {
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
      KN = new Set(Object.values(uN).filter((NN => "Error" === NN.type)).map((NN => NN.text)));

    function HN(NN) {
      return NN instanceof Error && KN.has(NN.message) ? NN.message : void 0
    }

    function FN(NN) {
      tN.k.dr("hideBottomMessage", NN.text)
    }

    function fN(NN) {
      var nN;
      const eN = null !== (nN = NN.timeoutMs) && void 0 !== nN ? nN : "Error" === NN.type ? ON : VN;
      tN.k.dr("showBottomMessage", {
        message: NN.text,
        timeoutLength: eN,
        type: NN.type
      })
    }
  },
  37347: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN,
      i: () => ON
    });
    var tN = eN(21);

    function ON(NN, nN) {
      return NN && !nN
    }

    function VN() {
      return ON(tN.d.get("isTouchScreen"), tN.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  37468: (NN, nN, eN) => {
    eN.d(nN, {
      C: () => dN,
      F: () => HN,
      G: () => fN,
      I: () => hN,
      e: () => VN,
      h: () => ON,
      l: () => KN,
      n: () => rN,
      r: () => FN,
      s: () => uN,
      v: () => BN,
      w: () => jN,
      z: () => RN
    });
    var tN = eN(448);
    const ON = "bedwarsHud:",
      VN = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function uN(NN) {
      if ("" !== NN) return {
        "--team": (0, tN.eb)(NN),
        "--teamText": (0, tN.gb)(NN)
      }
    }

    function KN(NN) {
      return `${(0,tN.bb)(NN)} Bed`
    }

    function HN(NN) {
      const nN = /^_?(\w+) Bed$/.exec(NN);
      return nN ? (0, tN.W)(nN[1]) : null
    }

    function FN(NN, nN) {
      return NN(`${ON}team_${nN}`)
    }

    function fN(NN, nN) {
      return [...NN.filter((NN => {
        let [eN] = NN;
        return eN === nN
      })), ...NN.filter((NN => {
        let [eN] = NN;
        return eN !== nN
      }))]
    }

    function rN(NN, nN) {
      return NN(`${ON}phase_${nN}`)
    }

    function dN(NN) {
      switch (NN) {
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
    const LN = new Set(["armour", "damage", "generator"]);

    function BN(NN, nN, eN) {
      return LN.has(nN) ? NN(`${ON}upgrade_${nN}`, {
        level: (0, tN.Z)(eN)
      }) : NN("alarm" === nN && eN >= 2 ? `${ON}upgrade_recallAlarm` : `${ON}upgrade_${nN}`)
    }

    function jN(NN) {
      return NN.chest ? null : VN.map((nN => {
        let eN = 0;
        for (const ON of NN.player) {
          var tN;
          if ((null === ON || void 0 === ON ? void 0 : ON.name) === nN) eN += null !== (tN = ON.amount) && void 0 !== tN ? tN : 1
        }
        return eN
      })).join(",")
    }

    function TN(NN) {
      return NN.split(",").map(Number)
    }

    function hN(NN, nN) {
      const eN = null === nN ? void 0 : TN(nN);
      return Object.fromEntries(VN.map(((nN, tN) => {
        var ON;
        const VN = NN[nN],
          uN = null !== (ON = null === VN || void 0 === VN ? void 0 : VN.amount) && void 0 !== ON ? ON : 0,
          KN = null === VN || void 0 === VN ? void 0 : VN.inventoryAmount;
        return [nN, eN && void 0 !== KN ? Math.max(0, uN + eN[tN] - KN) : uN]
      })))
    }

    function RN(NN, nN) {
      const eN = TN(nN);
      return VN.every(((nN, tN) => {
        var ON;
        return (null === (ON = NN[nN]) || void 0 === ON ? void 0 : ON.inventoryAmount) === eN[tN]
      }))
    }
  },
  37321: (NN, nN, eN) => {
    function tN(NN, nN) {
      return NN && !nN
    }
    eN.d(nN, {
      b: () => tN
    })
  },
  37335: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN
    });
    var tN = eN(1546);

    function ON() {
      var NN, nN;
      return null !== (NN = null === (nN = screen.orientation) || void 0 === nN ? void 0 : nN.type) && void 0 !== NN ? NN : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const VN = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && ON() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = ON(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, tN.Qj)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const NN of this.resizers) NN()
          }
        }), 1e3)
      }
      heldSizer(NN) {
        let nN = !1;
        return () => {
          if (nN && this.isHeld()) return null;
          const eN = NN();
          return nN ||= null !== eN, eN
        }
      }
      onRelease(NN) {
        return this.resizers.add(NN), () => {
          this.resizers.delete(NN)
        }
      }
    }
  },
  37276: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => RN,
      f: () => FN,
      i: () => jN,
      j: () => BN
    });
    var tN = eN(730),
      ON = eN(1496),
      VN = eN(1448),
      uN = eN(1375),
      KN = eN(2146);
    const HN = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function FN(NN) {
      return HN[NN]
    }

    function fN(NN) {
      return (0, KN.d)(NN) ? "outdated" : NN instanceof tN.e ? 429 === NN.httpCode ? "busy" : "server" : "offline"
    }

    function rN(NN, nN, eN) {
      return (0, uN.postJsonWithMetricsCookiesAndJsonResponse)(`${VN.clientSideServerUrls.indexUrl}${nN}`, eN, {
        retries: 3
      }, NN.getMetricsCookies()).catch((NN => (console.error("Bad response from the server when trying to change name:", nN, NN), {
        outcome: "failed",
        failure: fN(NN)
      })))
    }

    function dN(NN) {
      return "outcome" in NN && "failed" === NN.outcome
    }

    function LN(NN) {
      return console.error("Error when trying to get with new name from DB", NN), {
        outcome: "refused",
        message: NN
      }
    }
    async function BN(NN) {
      const nN = await rN(NN, "/index/name/random", {});
      return dN(nN) ? nN : "err" in nN ? LN(nN.err) : (NN.setPlayerName(nN.name), {
        outcome: "changed",
        name: nN.name
      })
    }
    async function jN(NN, nN) {
      const eN = await rN(NN, "/index/name/update", {
        name: nN
      });
      return dN(eN) ? eN : "err" in eN ? LN(eN.err) : eN.nameExists ? {
        outcome: "taken"
      } : (NN.setPlayerName(nN), {
        outcome: "changed",
        name: nN
      })
    }

    function TN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const tN = 1 === nN ? 1 : 10 ** (nN - 1),
        VN = String(tN + Math.floor(eN() * (10 ** nN - tN)));
      return `${NN.slice(0,ON.h-nN)}${VN}`
    }
    const hN = [1, 2, 3, 4];
    async function RN(NN, nN) {
      const eN = await jN(NN, nN);
      if ("taken" !== eN.outcome) return eN;
      for (const tN of hN) {
        const eN = TN(nN, tN),
          ON = await jN(NN, eN);
        if ("taken" !== ON.outcome) return ON
      }
      return {
        outcome: "taken"
      }
    }
  },
  37337: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => KN,
      d: () => HN
    });
    var tN = eN(21);
    const ON = 24,
      VN = "farNametags",
      uN = 1e5;

    function KN() {
      var NN;
      return null === (NN = tN.d.get("showDistantNametags")) || void 0 === NN || NN
    }

    function HN() {
      var NN;
      return null !== (NN = function() {
        const NN = new URLSearchParams(window.location.search).get(VN),
          nN = null === NN || "" === NN ? NaN : Number(NN);
        return Number.isFinite(nN) && nN >= 0 ? Math.min(nN, uN) : null
      }()) && void 0 !== NN ? NN : KN() ? 0 : ON
    }
  },
  37339: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => FN,
      g: () => dN,
      h: () => fN
    });
    var tN = eN(921),
      ON = eN(125),
      VN = eN(804),
      uN = eN(1047);
    const KN = new Set(["mali_bifrost"]);

    function HN() {
      return !1
    }

    function FN() {
      if (uN.e) return;
      const NN = (0, ON.pageOperatingSystem)();
      if ("android" !== NN && "windows" !== NN) return;
      if ("windows" === NN) {
        if ((0, uN.b)("webgl_default")) return;
        return NN => "qualcomm" === (0, ON.normaliseGpuVendor)((0, VN.c)(NN).vendor)
      }
      const nN = (0, tN.q)();
      return null !== nN && KN.has(nN) ? (0, uN.b)("bifrost_webgl2") ? void 0 : NN => (0, tN.p)((0, VN.c)(NN).vendor, nN) : (0, uN.b)("webgl_default") ? void 0 : HN
    }

    function fN(NN, nN) {
      return "override" === NN ? () => !0 : "setting" === NN ? rN : nN()
    }

    function rN(NN) {
      const {
        vendor: nN,
        architecture: eN
      } = (0, VN.c)(NN);
      return "powervr_rogue" !== (0, tN.k)(nN, eN) || "powervr_b_d" === (0, tN.q)()
    }
    async function dN(NN) {
      try {
        const nN = fN(NN ? "setting" : "default", FN),
          eN = navigator.gpu;
        if (void 0 === nN || nN === HN || void 0 === eN) return !1;
        const tN = await (0, VN.m)(eN, {
          seed: !1,
          compatibility: nN
        });
        return "string" !== typeof tN && tN.compatibility && !(0, VN.j)(tN.adapter)
      } catch (nN) {
        return console.error("WebGPU compatibility-mode adapter request failed.", nN), !1
      }
    }
  },
  37474: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      e: () => uN
    });
    const tN = [{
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

    function ON(NN) {
      let nN, eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof NN) {
        if (!Number.isFinite(NN)) return "0";
        if (Math.abs(NN) < 100) {
          const nN = NN < 0 ? "-" : "",
            eN = Math.abs(NN);
          return eN >= 10 ? `${nN}${eN.toFixed(1).replace(/\.0$/,"")}` : `${nN}${eN.toFixed(2).replace(/\.?0+$/,"")}`
        }
        nN = BigInt(Math.floor(NN))
      } else nN = NN;
      const ON = nN < 0n ? -nN : nN,
        VN = nN < 0n ? "-" : "",
        uN = ON.toString();
      if (uN.length <= eN) return `${VN}${uN}`;
      const KN = 3 * Math.floor((uN.length - 1) / 3);
      if (KN < 3) return `${VN}${uN}`;
      if (KN > 3 * tN.length) {
        const NN = uN[0],
          nN = uN.slice(1, 3).replace(/0+$/, "");
        return `${VN}${nN?`${NN}.${nN}`:NN}e${uN.length-1}`
      }
      const {
        threshold: HN,
        suffix: FN
      } = tN[tN.length - KN / 3], fN = ON / HN, rN = Number(1000n * (ON % HN) / HN), dN = Number(fN) + rN / 1e3;
      let LN;
      return LN = dN >= 100 ? Math.floor(dN).toString() : dN >= 10 ? dN.toFixed(1).replace(/\.0$/, "") : dN.toFixed(2).replace(/\.?0+$/, ""), `${VN}${LN}${FN}`
    }
    const VN = tN.map((NN => {
      let {
        threshold: nN,
        suffix: eN
      } = NN;
      return {
        threshold: Number(nN),
        suffix: eN
      }
    })).filter((NN => {
      let {
        threshold: nN
      } = NN;
      return Number.isFinite(nN)
    }));

    function uN(NN) {
      const nN = Math.abs(NN),
        eN = NN < 0 ? "-" : "";
      for (const {
          threshold: tN,
          suffix: ON
        }
        of VN)
        if (nN >= tN) {
          const NN = nN / tN;
          if (NN >= 1e3) return `${eN}${nN.toExponential(2).replace("e+","e")}`;
          let VN;
          return VN = NN >= 100 ? Math.floor(NN).toString() : NN >= 10 ? NN.toFixed(1).replace(/\.0$/, "") : NN.toFixed(2).replace(/\.?0+$/, ""), `${eN}${VN}${ON}`
        } return `${eN}${nN}`
    }
  },
  37414: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => fN,
      h: () => dN,
      i: () => rN,
      k: () => uN,
      l: () => FN,
      p: () => HN
    });
    var tN = eN(448);
    const ON = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      VN = {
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

    function uN(NN) {
      var nN;
      return null !== (nN = VN[NN]) && void 0 !== nN ? nN : {
        translationKey: ""
      }
    }
    const KN = {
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

    function HN(NN) {
      return ON.includes(NN)
    }

    function FN(NN) {
      var nN;
      return !0 === (null === NN || void 0 === NN || null === (nN = NN.customAttributes) || void 0 === nN ? void 0 : nN.cannotEnchant)
    }

    function fN(NN, nN) {
      const {
        max: eN
      } = KN[NN].at(-1);
      return nN <= eN
    }

    function rN(NN) {
      const nN = Math.sin(NN / 80),
        eN = NN => {
          if (NN <= 0) return 0;
          if (NN > 1) return 1;
          let nN = 0;
          const eN = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let tN = 0; tN < eN.length; tN++) {
            nN += (tN % 2 === 0 ? 1 : -1) * eN[tN] * Math.pow(NN, 2 + tN) / (2 + tN)
          }
          return 72 * nN
        },
        tN = .3 - .78 * nN,
        ON = .5 - .78 * nN,
        VN = .6 - .7 * nN,
        uN = .8 - .6 * nN;
      let KN = eN(tN),
        HN = eN(ON) - KN,
        FN = eN(VN) - HN - KN,
        fN = eN(uN) - FN - HN - KN;
      tN < .041 && (HN /= 1 - KN, FN /= 1 - KN, fN /= 1 - KN, KN = 0), ON < .041 && (KN /= 1 - HN, FN /= 1 - HN, fN /= 1 - HN, HN = 0), VN < .041 && (KN /= 1 - FN, HN /= 1 - FN, fN /= 1 - FN, FN = 0), uN < .041 && (KN /= 1 - fN, HN /= 1 - fN, FN /= 1 - fN, fN = 0);
      return {
        commonProb: KN,
        uncommonProb: HN,
        rareProb: FN,
        epicProb: fN,
        legendaryProb: 1 - (fN + FN + HN + KN)
      }
    }

    function dN(NN, nN) {
      const {
        min: eN,
        max: ON
      } = KN[NN][nN], VN = tN.d.sampleUniformIntDistribution(eN, ON, "includeMax");
      return {
        ...rN(VN),
        level: VN
      }
    }
  },
  37522: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN
    });
    const tN = 10
  },
  37403: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN,
      h: () => ON,
      i: () => KN,
      j: () => VN,
      n: () => uN
    });
    const tN = 4194304,
      ON = 16777216,
      VN = 25,
      uN = 4096,
      KN = 8192
  },
  37396: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN,
      e: () => HN,
      h: () => ON,
      j: () => KN,
      m: () => uN,
      q: () => fN,
      t: () => FN,
      v: () => rN
    });
    var tN = eN(37403);
    const ON = "/v1/part",
      VN = "/v1/finish",
      uN = "/v1/release",
      KN = "/v1/relay",
      HN = tN.d,
      FN = 6e4,
      fN = 15e3;

    function rN(NN) {
      return Math.ceil(NN / 16384 * 1e3)
    }
  },
  37365: () => {},
  37508: () => {}
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);