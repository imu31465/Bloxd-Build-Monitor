export const id = 102;
export const ids = [102, 254];
export const modules = {
  36932: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      EverythingMenu: () => nv
    });
    var AP = RP(71),
      fP = RP(93),
      sP = RP(1337),
      SP = RP.n(sP),
      GP = RP(1706),
      lP = RP(1442),
      wP = RP(2623),
      IP = RP(1784),
      gP = RP(1348),
      jP = RP(1536);

    function vP(PP) {
      return !!PP.iconElement || !!PP.faIcon
    }

    function yP(PP) {
      let {
        items: JP,
        link: RP,
        onClick: AP,
        selectedItemId: fP,
        className: sP,
        padStartsOnTab: yP = !0
      } = PP;
      const {
        t: zP
      } = (0, lP.A)(), pP = (0, gP.o)(), xP = [];
      for (const SP of JP) {
        var LP;
        const PP = xP[xP.length - 1];
        var HP;
        if (PP && PP.title === (null !== (LP = SP.section) && void 0 !== LP ? LP : null)) PP.items.push(SP);
        else xP.push({
          title: null !== (HP = SP.section) && void 0 !== HP ? HP : null,
          items: [SP]
        })
      }
      const ZP = pP && JP.every(vP);
      return (0, jP.jsxs)("div", {
        className: SP()("MenuSideBarBody", sP),
        "data-pad-tabs": "2",
        children: [xP.map(((PP, JP) => {
          var RP;
          return (0, jP.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [PP.title && (0, jP.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: zP(PP.title)
            }), PP.items.map((PP => {
              var JP;
              const RP = vP(PP);
              return (0, jP.jsxs)("div", {
                "data-pad-tab": !0,
                "data-pad-selected": fP === PP.id ? "true" : void 0,
                "data-pad-default-focus": yP && fP === PP.id || void 0,
                className: SP()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: fP === PP.id
                }),
                onClick: () => {
                  AP(PP.id)
                },
                children: [RP && (0, jP.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (JP = PP.iconElement) && void 0 !== JP ? JP : (0, jP.jsx)(GP.b, {
                    name: PP.faIcon
                  })
                }), (!pP || !RP) && (0, jP.jsx)("div", {
                  children: zP(PP.title)
                }), PP.redDot && (0, jP.jsx)(wP.d, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, PP.id)
            }))]
          }, null !== (RP = PP.title) && void 0 !== RP ? RP : JP)
        })), RP && (0, jP.jsxs)("div", {
          ...(0, IP.X)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": ZP ? zP(RP.title) : void 0,
          title: ZP ? zP(RP.title) : void 0,
          onClick: RP.onClick,
          children: [(0, jP.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, jP.jsx)(GP.b, {
              name: RP.faIcon
            })
          }), !ZP && (0, jP.jsx)("div", {
            children: zP(RP.title)
          }), !ZP && (0, jP.jsx)(GP.b, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var zP = RP(6228);

    function pP(PP) {
      let {
        columnRef: JP,
        shown: RP = !0,
        ...fP
      } = PP;
      const sP = (0, AP.useRef)(null),
        {
          before: lP,
          after: wP
        } = (0, zP.g)(sP, "y");
      return (0, AP.useLayoutEffect)((() => {
        const PP = sP.current,
          JP = PP.querySelector(".ActiveMenuSideBarBodyTab");
        if (!JP || 0 === PP.clientHeight) return;
        const RP = parseFloat(getComputedStyle(PP).scrollPaddingTop) || 0,
          AP = PP.getBoundingClientRect(),
          fP = JP.getBoundingClientRect();
        fP.top < AP.top + RP ? PP.scrollTop -= AP.top + RP - fP.top : fP.bottom > AP.bottom - RP && (PP.scrollTop += fP.bottom - (AP.bottom - RP))
      }), [fP.selectedItemId, RP]), (0, jP.jsxs)("div", {
        ref: JP,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, jP.jsx)("div", {
          ref: sP,
          className: SP()("MenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: lP,
            MenuSidebarScrollMoreBelow: wP
          }),
          children: (0, jP.jsx)(yP, {
            ...fP
          })
        }), wP && (0, jP.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, jP.jsx)(GP.b, {
            name: "angle-down"
          })
        })]
      })
    }
    var xP = RP(3609),
      LP = RP(1357),
      HP = RP(3867),
      ZP = RP(4486),
      nP = RP(115),
      DP = RP(2404),
      TP = RP(3775),
      hP = RP(3777),
      aP = RP(2078),
      YP = RP(1797),
      iP = RP(7075),
      WP = RP(16),
      mP = RP(36940);

    function OP(PP) {
      let {
        setApplySettingsCallback: JP
      } = PP;
      const {
        clientEscMenuOptions: RP
      } = (0, WP.q)(["clientEscMenuOptions"]), [fP, sP] = (0, AP.useState)(!1), [SP, GP] = (0, AP.useState)(!1), [lP, wP] = (0, AP.useState)(6400), [gP, vP] = (0, AP.useState)(3600), [yP, zP] = (0, AP.useState)(!1), [pP, xP] = (0, AP.useState)(!1);

      function LP(PP) {
        const JP = "screenshot" === PP ? GP : sP;
        JP(!0);
        const RP = yP ? "normals" : pP ? "depth" : null;
        mP.devTools.downloadScene(PP, {
          width: lP,
          height: gP,
          colouring: RP
        }).catch((PP => {
          console.error("Couldn't download the scene", PP)
        })).finally((() => {
          JP(!1)
        }))
      }
      return (0, jP.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, jP.jsx)(iP.c, {
          label: "Disable Ambient Occlusion",
          checked: RP.disableAmbientOcclusion,
          onClick: PP => {
            WP.e.setClientEscMenuOptions({
              disableAmbientOcclusion: PP
            }), JP((() => iP.i))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), mP.devTools.supports("ambientLight") && (0, jP.jsx)(iP.h, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: RP.ambientLightIntensity,
          onChange: PP => {
            mP.devTools.setAmbientLightIntensity(PP).then((() => {
              WP.e.setClientEscMenuOptions({
                ambientLightIntensity: PP
              })
            })).catch((PP => {
              console.error("Couldn't set the ambient light", PP)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), mP.devTools.supports("weaponRaycasts") && (0, jP.jsx)(iP.c, {
          label: "Show Weapon Raycasts",
          checked: RP.showWeaponRaycasts,
          onClick: PP => {
            WP.e.setClientEscMenuOptions({
              showWeaponRaycasts: PP
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), mP.devTools.supports("sceneDownload") && (0, jP.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, jP.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, jP.jsx)(iP.c, {
              label: "Apply normal-based coloring",
              checked: yP,
              onClick: PP => {
                zP(PP), PP && xP(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, jP.jsx)(iP.c, {
              label: "Apply depth-based coloring",
              checked: pP,
              onClick: PP => {
                xP(PP), PP && zP(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, jP.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, jP.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, jP.jsx)(aP.b, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (PP, JP) => {
                  const RP = parseInt(PP) || 6400;
                  wP(RP)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: lP.toString()
              }), (0, jP.jsx)("span", {
                children: "X"
              }), (0, jP.jsx)(aP.b, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (PP, JP) => {
                  const RP = parseInt(PP) || 3600;
                  vP(RP)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: gP.toString()
              })]
            }), (0, jP.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, jP.jsxs)(IP.c, {
                onClick: () => {
                  LP("screenshot")
                },
                disabled: SP,
                children: [SP && (0, jP.jsx)(YP.b, {}), "Download Screenshot"]
              }), (0, jP.jsxs)(IP.c, {
                onClick: () => {
                  LP("glb")
                },
                disabled: fP,
                children: [fP && (0, jP.jsx)(YP.b, {}), "Download GLB"]
              })]
            })]
          }), (0, jP.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var rP = RP(11286),
      XP = RP(832),
      oP = RP(1364),
      NP = RP(6345),
      cP = RP(36954),
      FP = RP(4372),
      kP = RP(4391),
      qP = RP(1857),
      eP = RP(1509),
      dP = RP(792),
      KP = RP(2580),
      BP = RP(2706),
      QP = RP(1843),
      CP = RP(457),
      MP = RP(741),
      UP = RP(3779),
      tP = RP(2522);
    const bP = "store:retiredRankEnds";

    function VP(PP) {
      let {
        until: JP,
        className: RP
      } = PP;
      const {
        t: AP,
        selectedLanguage: fP
      } = (0, lP.A)(), sP = new Date(JP).toLocaleDateString((0, lP.o)(fP.code, bP), {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      return (0, jP.jsx)("span", {
        className: RP,
        children: AP(bP, {
          date: sP
        })
      })
    }
    var EP = RP(756),
      uP = RP(4271),
      PJ = RP(1658),
      JJ = RP(4214),
      RJ = RP(4584);

    function AJ(PP) {
      let {
        preview: JP
      } = PP;
      const {
        t: RP
      } = (0, lP.A)(), AP = (0, RJ.i)(JP, "store:retiredRankRefundText");
      return (0, jP.jsx)(jP.Fragment, {
        children: RP("store:retiredRankRefundText", {
          time: AP,
          amount: JP.premiumCurrency.toLocaleString()
        })
      })
    }

    function fJ(PP, JP) {
      PJ.NotificationProvider.showAlertPopup({
        title: PP,
        textOpts: JP,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function sJ(PP, JP, RP) {
      const AP = JP instanceof EP.d ? JP.errorMessageForUser : null;
      null === AP && console.error(`Retired rank refund: ${PP} failed:`, JP), fJ(null !== AP && void 0 !== AP ? AP : RP)
    }

    function SJ(PP) {
      let {
        className: JP
      } = PP;
      const {
        t: RP
      } = (0, lP.A)(), [fP, sP] = (0, AP.useState)(!1);
      return (0, jP.jsx)(IP.f, {
        className: JP,
        loading: fP,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          sP(!0), async function() {
            let PP;
            try {
              PP = await (0, uP.f)()
            } catch (JP) {
              return void sJ("loading the preview", JP, "store:rankCheckFailed")
            }
            if (!0 === await PJ.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, jP.jsx)(AJ, {
                  preview: PP
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const PP = await (0, uP.l)();
              (await oP.userContextManager.getCurrentUserContext()).setRanks(PP.ranks), JJ.premiumCurrencyWalletStore.refresh(), fJ("store:retiredRankRefunded", {
                title: {
                  amount: PP.premiumCurrency.toLocaleString()
                }
              })
            } catch (JP) {
              sJ("refunding", JP, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            sP(!1)
          }))
        },
        children: RP("store:retiredRankRefund")
      })
    }
    var GJ = RP(4381),
      lJ = RP(2492),
      wJ = RP(4303),
      IJ = RP(2506),
      gJ = RP(1205),
      jJ = RP(4293);
    const vJ = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function yJ(PP, JP) {
      return null !== JP && void 0 !== JP ? JP : wJ.h[PP]
    }

    function zJ(PP, JP) {
      let {
        store: RP,
        managementUrl: AP
      } = PP;
      if (!(0, wJ.d)(RP)) return null;
      return {
        store: RP,
        url: RP === JP || !(0, IJ.e)(JP) ? yJ(RP, AP) : null
      }
    }
    async function pJ() {
      try {
        return function(PP) {
          const JP = new Map;
          for (const {
              store: RP,
              status: AP,
              autoRenewStatus: fP,
              managementUrl: sP
            }
            of Object.values(PP.subscriptions)) !(0, wJ.d)(RP) || (0, wJ.g)(AP) || "willNotRenew" === fP || JP.has(RP) || JP.set(RP, yJ(RP, sP));
          return Array.from(JP, (PP => {
            let [JP, RP] = PP;
            return {
              store: JP,
              managementUrl: RP
            }
          }))
        }(await (0, gJ.k)((0, jJ.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (PP) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", PP), null
      }
    }
    var xJ = RP(4307),
      LJ = RP(151),
      HJ = RP(2691),
      ZJ = RP(1998),
      nJ = RP(1486),
      DJ = RP(4077),
      TJ = RP(4327);

    function hJ(PP, JP, RP) {
      const AP = MP.n[(0, MP.j)(MP.n, JP)],
        fP = void 0 === AP ? void 0 : (0, LJ.b)(PP.entitlements, AP.entitlementId);
      return void 0 === fP || null === fP.expiresAt || (0, wJ.c)(fP) <= RP ? null : fP.willRenew && null === fP.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(fP.expiresAt, RP)
      } : {
        renews: !1,
        at: (0, wJ.c)(fP)
      }
    }
    var aJ = RP(4287);
    const YJ = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function iJ() {
      (0, HJ.d)({
        titleKey: "payments:logInToManageSubscription"
      })
    }
    async function WJ() {
      try {
        var PP;
        const {
          offering: JP
        } = await (0, jJ.getBillingClient)().getOfferings((0, UP.l)(MP.e.id).placementId);
        return null !== (PP = null === JP || void 0 === JP ? void 0 : JP.packages.find(aJ.isPricedPackage)) && void 0 !== PP ? PP : null
      } catch (JP) {
        return console.warn("Billing: loading the rank plan's price failed:", JP), null
      }
    }

    function mJ(PP) {
      const {
        userContext: JP
      } = (0, LP.e)(), {
        superRankInfo: RP
      } = JP, fP = (0, lJ.usePurchasesAllowed)(), sP = (0, CP.$c)(RP), SP = PP && fP && (sP || JP.ranksMayChange), [GP, lP] = (0, AP.useState)(null), [wP, IP] = (0, AP.useState)(!1), [gP, jP] = (0, AP.useState)(!1), [vP, yP] = (0, AP.useState)(null);
      (0, AP.useEffect)((() => {
        if (!SP) return;
        let PP = !1;
        const RP = () => {
          Promise.all([(0, jJ.getBillingClient)().getSubscriptions(), WJ()]).then((RP => {
            let [AP, fP] = RP;
            PP || (lP({
              for: JP,
              answer: AP,
              pkg: fP
            }), IP(!1))
          }), (JP => {
            console.error("Billing: loading the player's subscriptions failed:", JP), PP || IP(!0)
          }))
        };
        RP();
        const AP = ZJ.d.addRefetchListener("billing", RP);
        return () => {
          PP = !0, AP()
        }
      }), [SP, JP]);
      const zP = SP && sP && null !== GP && GP.for === JP ? function(PP, JP, RP, AP) {
        var fP;
        const {
          customerInfo: sP,
          actions: SP
        } = PP, GP = MP.n[(0, MP.j)(MP.n, JP)], lP = void 0 === GP ? void 0 : (0, LJ.b)(sP.entitlements, GP.entitlementId), wP = hJ(sP, JP, AP);
        if (void 0 === lP || null === wP) return null;
        const IP = Object.entries(sP.subscriptions).find((PP => {
          let [, JP] = PP;
          return JP.productId === lP.productId && JP.store === lP.store && !(0, wJ.g)(JP.status)
        }));
        if (void 0 === IP) return null;
        const [gP, jP] = IP, vP = (0, lJ.getBillingStore)(), yP = (null === RP || void 0 === RP ? void 0 : RP.productId) === jP.productId && jP.store === vP;
        return {
          key: gP,
          tierId: JP,
          info: jP,
          actions: null !== (fP = (0, LJ.b)(SP, gP)) && void 0 !== fP ? fP : YJ,
          date: wP,
          pkg: yP ? RP : null,
          storePage: zJ(jP, vP)
        }
      }(GP.answer, RP.tier, GP.pkg, Date.now()) : null;

      function pP() {
        return !(0, lJ.sessionActsForAccount)(JP) && (iJ(), !0)
      }

      function xP(PP) {
        PP instanceof xJ.c && "loginRequired" === PP.code ? iJ() : yP(function(PP) {
          return PP instanceof xJ.c && "storeUnavailable" === PP.code ? (console.warn("Billing: the store didn't take a subscription change:", PP), "store:subscriptionStoreUnavailable") : PP instanceof xJ.c && "subscriptionActionUnavailable" === PP.code ? (console.warn("Billing: a subscription action billing no longer offers:", PP), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", PP), "store:subscriptionChangeFailed")
        }(PP))
      }
      return {
        subscription: zP,
        loadFailed: SP && sP && wP,
        busy: gP,
        errorKey: vP,
        change: async function(PP, RP) {
          if (null === zP || gP || pP()) return;
          if (void 0 !== RP && !await RP()) return;
          jP(!0), yP(null);
          const AP = (0, jJ.getBillingClient)();
          try {
            const RP = await ("cancel" === PP ? AP.cancelSubscription(zP.key) : AP.resumeSubscription(zP.key));
            lP({
              for: JP,
              answer: RP,
              pkg: zP.pkg
            }), (0, TJ.i)()
          } catch (fP) {
            xP(fP)
          } finally {
            jP(!1)
          }
        },
        openManagePage: async function() {
          if (null === zP || gP || pP()) return;
          const PP = (0, XP.isDiscordClient)() ? null : window.open("", "_blank");
          jP(!0), yP(null);
          try {
            const JP = await (0, jJ.getBillingClient)().subscriptionManagementUrl(zP.key, nJ.g.get().getCurrentLanguageCode());
            null === PP ? await (0, DJ.k)(JP) : (PP.opener = null, PP.location.href = JP)
          } catch (JP) {
            null === PP || void 0 === PP || PP.close(), xP(JP)
          } finally {
            jP(!1)
          }
        }
      }
    }
    var OJ = RP(4502);

    function rJ(PP, JP) {
      return new Date(PP).toLocaleDateString(JP, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function XJ(PP) {
      var JP;
      let {
        showing: RP,
        className: AP
      } = PP;
      const {
        t: fP,
        selectedLanguage: sP
      } = (0, lP.A)(), {
        subscription: wP,
        loadFailed: gP,
        busy: vP,
        errorKey: yP,
        change: zP,
        openManagePage: pP
      } = mJ(RP);
      if (gP) return (0, jP.jsx)("div", {
        className: SP()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", AP),
        children: fP("store:subscriptionLoadFailed")
      });
      if (null === wP) return null;
      const {
        date: xP,
        info: LP,
        actions: HP,
        pkg: ZP,
        storePage: nP
      } = wP, DP = xP.renews ? "store:renewsOn" : "store:endsOn", TP = rJ(xP.at, (0, lP.o)(sP.code, DP)), hP = fP((0, UP.l)(wP.tierId).nameKey), aP = null !== LP.billingIssueDetectedAt, YP = null === nP ? null : fP("store:manageInStore", {
        store: vJ[nP.store]
      }), iP = null !== (JP = null === nP || void 0 === nP ? void 0 : nP.url) && void 0 !== JP ? JP : null;
      return (0, jP.jsxs)("div", {
        className: SP()("RankSubscriptionManage", AP),
        children: [(0, jP.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [fP(DP, {
            date: TP
          }), xP.renews && null !== ZP && (0, lJ.subscriptionsSold)() && (0, jP.jsxs)(jP.Fragment, {
            children: [" \xb7 ", fP("store:pricePerMonth", {
              price: (0, OJ.c)(ZP)
            })]
          })]
        }), aP && (0, jP.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, jP.jsx)(GP.b, {
            name: "triangle-exclamation"
          }), " ", fP("store:paymentFailing", {
            rank: hP
          })]
        }), null !== YP && null === iP && (0, jP.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: YP
        }), (0, jP.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== iP && (0, jP.jsx)(IP.f, {
            onClick: () => {
              (0, DJ.k)(iP).catch((() => {}))
            },
            children: YP
          }), HP.manage && (0, jP.jsx)(IP.f, {
            disabled: vP,
            onClick: () => {
              pP()
            },
            children: fP(aP ? "store:updatePayment" : "payments:manageSubscription")
          }), HP.resume && (0, jP.jsx)(IP.c, {
            loading: vP,
            onClick: () => {
              zP("resume")
            },
            children: fP("store:resumeSubscription")
          }), HP.cancel && (0, jP.jsx)(IP.J, {
            loading: vP,
            onClick: () => {
              zP("cancel", (() => async function(PP, JP, RP) {
                const AP = Date.now() >= PP.info.currentPeriodEnd;
                return !0 === await PJ.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: AP ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: JP
                    },
                    subtitle: {
                      rank: JP,
                      date: RP
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              }(wP, hP, rJ(LP.currentPeriodEnd, (0, lP.o)(sP.code, "store:cancelKeepsUntil")))))
            },
            children: fP("store:cancelSubscription")
          })]
        }), null !== yP && (0, jP.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: fP(yP)
        })]
      })
    }
    var oJ = RP(2869),
      NJ = RP(4246),
      cJ = RP(4219);

    function FJ(PP) {
      const {
        t: JP,
        selectedLanguage: RP
      } = (0, lP.A)(), {
        userContext: fP
      } = (0, LP.e)(), {
        superRankInfo: sP
      } = fP, SP = (0, lJ.usePurchasesAllowed)(), GP = PP && ((0, CP.$c)(sP) || fP.ranksMayChange) && SP, {
        accountId: wP,
        data: IP
      } = (0, cJ.j)(TJ.e, GP);
      if ((0, AP.useEffect)((() => {
          if (GP) return TJ.e.watchAccount(), ZJ.d.addRefetchListener("billing", ((PP, JP) => {
            "reconnected" === PP ? TJ.e.refreshAfterReconnect(JP) : TJ.e.refresh()
          }))
        }), [GP]), !GP || !(0, CP.$c)(sP) || null === IP || wP !== fP.whamm) return null;
      const gP = hJ(IP, sP.tier, Date.now());
      if (null === gP) return null;
      const jP = gP.renews ? "store:renewsOn" : "store:endsOn",
        vP = (0, lP.d)(RP.code, jP, gP.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        yP = (0, lJ.getBillingStore)(),
        zP = null !== yP && (0, wJ.d)(yP) ? function(PP, JP) {
          const RP = Object.values(PP.subscriptions).find((PP => PP.store === JP && !(0, wJ.g)(PP.status)));
          return void 0 === RP ? null : yJ(JP, RP.managementUrl)
        }(IP, yP) : null;
      return {
        text: JP(jP, {
          date: vP
        }),
        manageUrl: zP
      }
    }
    var kJ = RP(4664),
      qJ = RP(4693);

    function eJ(PP) {
      let {
        subscribable: JP,
        days: RP,
        price: fP,
        buying: sP,
        onBuyDays: SP
      } = PP;
      const {
        t: GP
      } = (0, lP.A)(), [wP, gP] = (0, AP.useState)(lJ.subscriptionsSold), vP = JP && wP;
      return (0, jP.jsxs)(jP.Fragment, {
        children: [JP && (0, jP.jsx)("div", {
          className: "AccountSettingsSuperRankSubscribe",
          children: (0, jP.jsx)(qJ.e, {
            onOfferedChange: gP,
            source: "accountSettings"
          })
        }), vP && (0, jP.jsx)(kJ.b, {
          days: RP,
          price: fP,
          disabled: sP,
          onClick: SP
        }), !vP && (0, jP.jsxs)(IP.j, {
          className: "AccountSettingsSuperRankProlong",
          loading: sP,
          onClick: SP,
          children: [(0, jP.jsx)(UP.f, {}), GP("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: RP,
            price: fP
          })]
        })]
      })
    }
    var dJ = RP(1477),
      KJ = RP(36960),
      BJ = RP(1826),
      QJ = RP(4873),
      CJ = RP(3821);

    function MJ(PP) {
      let {
        showing: JP
      } = PP;
      const {
        t: RP
      } = (0, lP.A)(), {
        data: AP,
        failed: fP
      } = (0, cJ.j)(QJ.i, JP);
      return 0 === (null === AP || void 0 === AP ? void 0 : AP.length) || null === AP && !fP ? null : (0, jP.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, jP.jsx)("div", {
          className: "AccountSettingsLabel",
          children: RP("paymentHistory:title")
        }), null === AP && fP && (0, jP.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: RP("paymentHistory:loadFailed")
        }), null !== AP && (0, jP.jsx)("ul", {
          className: "PaymentHistoryList",
          children: AP.map((PP => (0, jP.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, jP.jsx)(CJ.e, {
              entry: PP
            }), (0, jP.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, jP.jsx)("div", {
                children: (0, CJ.l)(RP, PP)
              }), (0, jP.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(PP.at).toLocaleDateString(), "number" === typeof PP.orderId && ` \xb7 ${RP("paymentHistory:order",{orderId:PP.orderId})}`]
              })]
            })]
          }, (0, QJ.e)(PP))))
        })]
      })
    }
    var UJ = RP(4700),
      tJ = RP(1481),
      bJ = RP(1453),
      VJ = RP(1630),
      EJ = RP(445),
      uJ = RP(4029);
    const PR = {
      appStore: {
        name: vJ.appStore,
        ...EJ.ec.appStore
      },
      googlePlay: {
        name: vJ.googlePlay,
        ...EJ.ec.googlePlay
      },
      discord: {
        name: vJ.discord,
        ...EJ.ec.discord
      }
    };

    function JR(PP) {
      let {
        warning: JP,
        subscriptions: RP
      } = PP;
      const {
        t: AP
      } = (0, lP.A)();
      return null !== RP && 0 === RP.length ? (0, jP.jsx)(jP.Fragment, {
        children: AP(JP)
      }) : (0, jP.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [AP(JP), null === RP && (0, jP.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: AP("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== RP && (0, jP.jsxs)(jP.Fragment, {
          children: [(0, jP.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: AP("auth:deleteAccountStoreSubscriptions")
          }), (0, jP.jsx)(uJ.e, {
            className: "DeleteAccountSubtitleLinks",
            links: RP.map((PP => {
              let {
                store: JP,
                managementUrl: RP
              } = PP;
              return {
                ...PR[JP],
                url: RP
              }
            }))
          })]
        })]
      })
    }

    function RR(PP) {
      let {
        deletion: JP
      } = PP;
      const {
        t: RP,
        selectedLanguage: AP
      } = (0, lP.A)(), fP = PP => null === PP ? "" : (0, lP.d)(AP.code, JP.message, PP, {
        dateStyle: "medium"
      });
      return (0, jP.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [RP(JP.message, {
          date: fP(JP.erasesAt),
          until: fP(JP.keptUntil),
          reviewDate: fP(JP.reviewAt)
        }), (0, jP.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: RP("auth:accountDeletionFooter")
        })]
      })
    }
    var AR = RP(6364);

    function fR(PP) {
      let {
        showing: JP
      } = PP;
      const {
        userContext: RP,
        isUserContextUpdating: fP
      } = (0, LP.e)(), {
        t: sP
      } = (0, lP.A)(), [SP, GP] = (0, AP.useState)(!1), [wP, gP] = (0, AP.useState)(null), [vP, yP] = (0, AP.useState)(null), zP = (0, AP.useRef)(JP);
      (0, AP.useEffect)((() => (zP.current = JP, () => {
        zP.current = !1
      })), [JP]);
      const pP = fP || SP,
        xP = SP || fP && (null === vP || void 0 === vP ? void 0 : vP.account) === RP.whamm;
      return (0, jP.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, jP.jsxs)(IP.J, {
          onClick: async function() {
            if (!SP) {
              GP(!0);
              try {
                const PP = await async function() {
                  const [PP, JP] = await Promise.all([pJ(), SR(RP)]);
                  if (!zP.current) return tJ.e.ok();
                  const AP = (0, eP.c)(RP.getPlayerName(), !nP.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await PJ.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: AP
                        }
                      },
                      subtitle: (0, jP.jsx)(JR, {
                        warning: sR(RP.hasLogin(), JP),
                        subscriptions: PP
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: JP ? sP("auth:deleteAccountTypedConfirm", {
                        playerName: AP
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return tJ.e.ok();
                  const fP = await (0, oP.postJsonWithMetricsCookiesAndJsonResponse)(`${bJ.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: WP.e.get("gameState")
                  }, {
                    retries: 3
                  }, RP.getMetricsCookies());
                  if (fP.error) return tJ.e.error(fP.error);
                  const {
                    deletion: SP
                  } = fP;
                  await PJ.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, jP.jsx)(RR, {
                      deletion: SP
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, XP.isDiscordClient)() && (await VJ.bloxdSdkManager.discordActivity()).exit("User deleted their account");
                  return AR.d.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), yP({
                    account: RP.whamm
                  }), (0, NP.c)(RP.whamm, {
                    keepStoredGuest: !0
                  }), tJ.e.ok()
                }(), JP = PP.isError() ? PP.asError().message : null;
                gP(JP)
              } catch (PP) {
                console.error("Failed to delete account:", PP), gP(sP("auth:genericDeleteAccountError"))
              }
              GP(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: pP,
          children: [xP && (0, jP.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, jP.jsx)(YP.b, {})
          }), sP("auth:deleteAccount")]
        }), wP && (0, jP.jsx)("div", {
          className: "DeleteAccountError",
          children: wP
        })]
      })
    }

    function sR(PP, JP) {
      return (0, XP.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : PP ? "auth:deleteAccountLossWarning" : JP ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function SR(PP) {
      try {
        const {
          accountCreatedAt: JP
        } = await (0, gJ.k)(QP.e.getPlayerProfile(PP, {
          lowerCaseName: PP.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== JP && Date.now() - JP >= 7 * CP.g
      } catch (JP) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", JP), !0
      }
    }
    var GR = RP(5762),
      lR = RP(5778),
      wR = RP(5774);

    function IR(PP) {
      let {
        showing: JP
      } = PP;
      const {
        t: RP
      } = (0, lP.A)(), {
        data: AP,
        failed: fP
      } = (0, cJ.j)(GR.d, JP), sP = null === AP ? null : (0, GR.g)(AP);
      return (0, jP.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, jP.jsx)("div", {
          className: "AccountSettingsLabel",
          children: RP("settingsMenu:blockedAndIgnoredPlayers")
        }), null === sP && !fP && (0, jP.jsx)(YP.b, {}), null === sP && fP && (0, jP.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [RP("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, jP.jsx)(IP.c, {
            className: "SmallTextLight",
            onClick: () => {
              GR.d.refresh()
            },
            children: RP("general:tryAgain")
          })]
        }), 0 === (null === sP || void 0 === sP ? void 0 : sP.length) && (0, jP.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: RP("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== sP && sP.length > 0 && (0, jP.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: sP.map((PP => {
            let {
              name: JP,
              exclusion: AP
            } = PP;
            const fP = wR.f[AP];
            return (0, jP.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, jP.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: JP
              }), (0, jP.jsx)(IP.f, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, lR.e)(fP, JP, {
                    chatMessage: null
                  })
                },
                children: RP(wR.g[fP].text)
              })]
            }, JP)
          }))
        })]
      })
    }
    const gR = (0, AP.memo)((function(PP) {
      var JP, RP;
      let {
        showing: fP,
        inGame: sP
      } = PP;
      const {
        t: wP,
        selectedLanguage: gP
      } = (0, lP.A)(), {
        hideSocialLocationFrom: vP
      } = (0, WP.q)(["hideSocialLocationFrom"]), yP = (0, lJ.usePurchasesAllowed)(), zP = (0, UJ.j)();
      (0, GJ.i)();
      const pP = (0, xP.c)(),
        {
          userContext: HP,
          isUserContextUpdating: ZP
        } = (0, LP.e)(),
        [DP, TP] = (0, AP.useState)(null !== (JP = HP.getPlayerName()) && void 0 !== JP ? JP : ""),
        [hP, mP] = (0, AP.useState)(null),
        OP = (0, CP.Ec)((0, lP.o)(gP.code, "general:timeLeft"), HP.superRankInfo),
        bP = null === (RP = FJ(fP)) || void 0 === RP ? void 0 : RP.text,
        EP = Date.now(),
        uP = (0, tP.j)(EP),
        PJ = (0, UP.s)(EP),
        JJ = (0, tP.f)(EP),
        RJ = (0, UP.l)(uP.id),
        {
          purchasing: AJ,
          error: fJ,
          purchase: sJ
        } = (0, FP.e)(kP.b),
        wJ = JJ && (0, jP.jsxs)(IP.j, {
          className: "AccountSettingsSuperRankProlong",
          onClick: () => {
            (0, NJ.b)({
              productId: PJ.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, jP.jsx)(UP.f, {}), wP(RJ.giftKey)]
        }),
        IJ = (0, UP.i)(HP.getPlayerRanks(), EP),
        gJ = (0, UP.o)(HP.superRankInfo, EP),
        jJ = uP.id !== MP.r.id || (0, CP.$c)(HP.superRankInfo),
        vJ = jJ && !IJ && (0, CP.$c)(HP.superRankInfo) ? HP.superRankInfo : null,
        yJ = OP ? wP("general:timeLeft", {
          time: OP
        }) : !(jJ && yP) && bP,
        [zJ, pJ] = (0, AP.useState)(!1),
        [xJ, LJ] = (0, AP.useState)(!1),
        HJ = (0, AP.useRef)(null),
        ZJ = (0, AP.useRef)(null);
      (0, rP.c)(ZJ, sP);
      const nJ = (0, AP.useRef)(null),
        DJ = (0, KP.i)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        TJ = HP !== oP.NULL_USER_CONTEXT && !HP.isLoggedIn(),
        hJ = TJ && 0 !== (null === DJ || void 0 === DJ ? void 0 : DJ.length),
        aJ = TJ && !HP.hasLogin(),
        [YJ, iJ] = (0, AP.useState)([]),
        [WJ, mJ] = (0, AP.useState)(!1),
        OJ = HP.playerHasRank("youtuber"),
        rJ = (0, AP.useCallback)((() => QP.e.getPlayerProfile(HP, {
          lowerCaseName: HP.getPlayerName().toLowerCase()
        }).then((PP => {
          iJ(PP.socialLinks)
        })).catch((PP => {
          console.error("Failed to refresh social links", PP)
        }))), [HP]);

      function cJ(PP) {
        PP !== DP && ((0, eP.p)(PP) ? (PP = (0, eP.s)(PP), mP(wP("homePage:nameCharacters"))) : mP(null), HJ.current && (HJ.current.value = PP), TP(PP))
      }
      return (0, AP.useEffect)((() => (!0 === fP ? (clearInterval(nJ.current), nJ.current = setInterval(pP, 1e3)) : clearInterval(nJ.current), () => {
        clearInterval(nJ.current)
      })), [fP, pP]), (0, AP.useEffect)((() => {
        var PP;
        TP(null !== (PP = HP.getPlayerName()) && void 0 !== PP ? PP : "")
      }), [HP]), (0, AP.useEffect)((() => {
        if (!fP || !OJ || ZP) return;
        let PP = !1;
        return mJ(!0), iJ([]), QP.e.getPlayerProfile(HP, {
          lowerCaseName: HP.getPlayerName().toLowerCase()
        }).then((JP => {
          PP || iJ(JP.socialLinks)
        })).catch((PP => {
          console.error("Failed to load social links", PP)
        })).finally((() => {
          PP || mJ(!1)
        })), () => {
          PP = !0
        }
      }), [fP, OJ, ZP, HP]), (0, jP.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [sP && (0, jP.jsx)("div", {
          className: "AccountSettingsInGameWarning",
          children: wP("settingsMenu:accountSettingsInGameWarning")
        }), (0, jP.jsxs)("div", {
          ref: ZJ,
          className: SP()("AccountSettingsLockable", {
            AccountSettingsLocked: sP
          }),
          "data-pad-ignore": sP || void 0,
          children: [(0, jP.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [(0, jP.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsNameLabel",
              children: [wP("homePage:discordNamePopupTitle"), (0, jP.jsxs)(qP.LinkPreserveSearch, {
                className: "AccountSettingsViewProfile",
                to: (0, dP.g)({
                  name: HP.getPlayerName()
                }),
                onClick: () => {
                  WP.e.set({
                    openEverythingMenuName: null
                  })
                },
                children: [(0, jP.jsx)(GP.b, {
                  name: "arrow-up-right-from-square"
                }), " ", wP("profileCard:viewProfile")]
              })]
            }), (0, jP.jsxs)("div", {
              className: "EnterAccNameDivWrapper",
              "data-pad-initial-area": !0,
              children: [(0, jP.jsxs)("div", {
                className: "EnterAccNameInputRow",
                children: [nP.featureFlags.canChangeName && (0, jP.jsx)(aP.b, {
                  className: "EnterName",
                  placeholderText: wP("homePage:enterName"),
                  maxLength: eP.j,
                  defaultValue: DP,
                  onValueChange: PP => {
                    cJ(PP)
                  },
                  forcedText: zJ || !nP.featureFlags.canChangeName ? DP : null,
                  blurOnEnter: !0,
                  domRef: HJ
                }), (0, jP.jsx)(IP.c, {
                  className: "ChooseRandomNameButton",
                  onClick: () => {
                    cJ((0, eP.g)())
                  },
                  children: (0, jP.jsx)(GP.b, {
                    name: "dice",
                    className: "ChooseRandomNameIcon"
                  })
                }), !nP.featureFlags.canChangeName && (0, jP.jsx)("div", {
                  className: "EnterName NoInput",
                  children: (0, eP.c)(DP, !nP.featureFlags.canSeeRealPlayerNames)
                })]
              }), (0, jP.jsx)(IP.c, {
                className: "ChooseNameButton",
                disabled: zJ || DP === HP.getPlayerName(),
                onClick: () => {
                  DP.length < eP.m ? mP(wP("homePage:changeNameMinLengthError", {
                    length: eP.m
                  })) : DP.length > eP.j ? mP(wP("homePage:changeNameMaxLengthError", {
                    length: eP.j
                  })) : (pJ(!0), mP(null), (0, cP.k)(HP, DP).then((PP => {
                    pJ(!1), "taken" === PP.outcome ? mP(wP("homePage:nameTaken")) : "refused" === PP.outcome ? mP(PP.message) : "failed" === PP.outcome && mP(wP((0, cP.g)(PP.failure)))
                  })))
                },
                children: wP("general:choose")
              })]
            }), hP && (0, jP.jsx)("div", {
              className: "ChooseAccNameError",
              children: hP
            })]
          }), (0, jP.jsx)(iP.c, {
            label: (() => {
              if ((0, dJ.l)(vP)) {
                const PP = (0, lP.o)(gP.code, "general:timeLeft"),
                  JP = (0, CP.kb)(PP, Date.now(), vP + dJ.i);
                return `${wP("settingsMenu:hideSocialLocation")} (${wP("general:timeLeft",{time:JP})})`
              }
              return wP("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const PP = !(0, dJ.l)(vP);
              (0, BJ.reportAnalyticsClick)({
                id: "social.hide_location",
                value: PP ? "on" : "off"
              }), LJ(!0), QP.e.setHideSocialLocation(HP, PP).then((() => {
                WP.e.set({
                  hideSocialLocationFrom: PP ? Date.now() : null
                })
              })).finally((() => {
                LJ(!1)
              }))
            },
            checked: (0, dJ.l)(vP),
            disabled: xJ
          }), OJ && (0, jP.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, jP.jsx)("div", {
              className: "AccountSettingsLabel",
              children: wP("settingsMenu:socialLinks")
            }), WJ && (0, jP.jsx)(YP.b, {}), !WJ && (0, jP.jsx)(KJ.b, {
              socialLinks: YJ,
              editable: !0,
              userContext: HP,
              onLinksUpdated: rJ
            })]
          }), (0, jP.jsxs)("div", {
            className: "SettingBox",
            children: [(0, jP.jsx)("div", {
              className: "AccountSettingsLabel",
              children: wP(hJ ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, jP.jsx)(BP.e, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), nP.featureFlags.useLogin && (null !== HP.loggedInInfo || HP.isLoggedIn()) && (0, jP.jsxs)(jP.Fragment, {
              children: [(0, jP.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, jP.jsxs)(IP.J, {
                onClick: () => {
                  (0, NP.c)(HP.whamm)
                },
                analyticsClick: {
                  id: "auth.sign_out",
                  value: HP.type
                },
                className: "AccountSettingsSignedInButton",
                children: [(0, jP.jsx)(GP.b, {
                  name: "right-from-bracket"
                }), wP("auth:signOut")]
              })]
            })]
          }), null !== vJ && (0, jP.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, jP.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, jP.jsx)(UP.e, {
                tierId: vJ.tier
              })
            }), (0, jP.jsx)(XJ, {
              showing: fP
            })]
          }), !IJ && yP && (0, jP.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, jP.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, jP.jsx)(UP.e, {
                tierId: uP.id
              })
            }), null !== gJ && (0, jP.jsx)(VP, {
              className: "AccountSettingsSuperRankRetired SmallTextBold",
              until: gJ
            }), (0, jP.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [(0, jP.jsxs)(IP.j, {
                className: "AccountSettingsSuperRankProlong",
                onClick: () => {
                  (0, oJ.o)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, jP.jsx)(UP.f, {}), wP(null !== gJ ? "store:upgradeToHyperRank" : RJ.getKey)]
              }), null !== gJ && (0, jP.jsx)(SJ, {
                className: "AccountSettingsSuperRankProlong"
              }), wJ]
            }), (0, jP.jsx)(UJ.e, {
              ...zP
            })]
          }), IJ && (0, jP.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, jP.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: [(0, jP.jsx)(UP.e, {
                tierId: uP.id
              }), yJ && (0, jP.jsxs)("div", {
                className: "AccountSettingsSuperRankTimeLeft",
                children: ["(", yJ, ")"]
              })]
            }), jJ && (0, jP.jsx)(XJ, {
              showing: fP
            }), yP && JJ && (0, jP.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [!(0, CP.$c)(HP.superRankInfo) && (0, jP.jsx)(eJ, {
                subscribable: uP.id === MP.e.id,
                days: PJ.product.days,
                price: PJ.price,
                buying: AJ,
                onBuyDays: () => {
                  sJ(PJ.id, "accountSettings")
                }
              }), wJ]
            }), fJ && (0, jP.jsx)("div", {
              className: "AccountSettingsSuperRankProlongError SmallTextBold",
              children: wP(fJ)
            }), (0, jP.jsx)(UJ.e, {
              ...zP
            })]
          }), (0, jP.jsx)(MJ, {
            showing: fP
          }), nP.featureFlags.useSocialFeatures && (0, jP.jsx)(IR, {
            showing: fP
          }), (0, jP.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, jP.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, jP.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: wP(jR(aJ, hJ))
              }), (0, XP.isDiscordClient)() && (0, jP.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: wP("auth:discordActivityKickWarning")
              }), (0, jP.jsx)(fR, {
                showing: fP
              })]
            }), (0, jP.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: wP(aJ ? "auth:deleteGuestAccountSettingsWarning" : "auth:deleteAccountSettingsWarning")
            })]
          })]
        })]
      })
    }));

    function jR(PP, JP) {
      return PP ? JP ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountNoLoginButtonTitle" : "auth:deleteAccountButtonTitle"
    }
    var vR = RP(36965),
      yR = RP(5275),
      zR = RP(1771),
      pR = RP(2460),
      xR = RP(11242),
      LR = RP(36978);

    function HR() {
      const {
        t: PP
      } = (0, lP.A)();
      return (0, pR.l)("localPlayerAlive") ? (0, jP.jsx)(xR.d, {
        icon: "camera-alt",
        title: PP("screenshotMode:title"),
        sub: PP("screenshotMode:entrySub"),
        onClick: LR.e
      }) : null
    }
    var ZR = RP(36992);
    const nR = (0, AP.memo)((function(PP) {
        let {
          inGame: JP
        } = PP;
        const {
          t: RP,
          selectedLanguage: AP
        } = (0, lP.A)(), {
          clientEscMenuOptions: fP,
          showDebugOverlay: sP,
          isTouchScreen: SP
        } = (0, WP.q)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), GP = (0, HP.j)("hideCoordinates");
        let wP = "settingsMenu:showCoordinates",
          IP = "settingsMenu:showChunkCoordinates";

        function gP(PP) {
          const JP = new Intl.DisplayNames([PP], {
            type: "language"
          }).of(PP);
          return JP.charAt(0).toUpperCase() + JP.slice(1)
        }
        return GP && (wP = "settingsMenu:showCoordinatesHidden", IP = "settingsMenu:showChunkCoordinatesHidden"), (0, jP.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [JP && nP.featureFlags.canUseInviteLinks && (0, jP.jsxs)("div", {
            className: "SettingBox",
            children: [(0, jP.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: RP("settingsMenu:inviteLink")
            }), (0, jP.jsx)(vR.f, {})]
          }), (0, jP.jsxs)("div", {
            className: "SettingBox",
            children: [(0, jP.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: RP("settingsMenu:language")
            }), (0, jP.jsx)(yR.c, {
              options: Object.entries(lP.i).map((PP => {
                let [JP, RP] = PP;
                return {
                  label: (0, jP.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, jP.jsx)("img", {
                      src: RP.flagImg,
                      alt: "flag"
                    }), (0, jP.jsxs)("span", {
                      children: [gP(JP), " ", (0, jP.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", JP, ")"]
                      })]
                    })]
                  }),
                  value: JP
                }
              })),
              value: AP.code,
              onChange: PP => {
                nJ.g.get().setCurrentLanguage(PP.value)
              }
            })]
          }), JP && SP && (0, ZR.b)() && (0, jP.jsx)(HR, {}), !(0, nP.isMobileApp)() && (0, zR.e)() && nP.featureFlags.useForceRotateForceFullscreenOverlay && (0, jP.jsx)(iP.c, {
            label: RP("settingsMenu:disableFullscreenMode"),
            checked: fP.disableFullscreen,
            onClick: PP => {
              WP.e.setClientEscMenuOptions({
                disableFullscreen: PP
              })
            }
          }), (0, jP.jsx)(iP.c, {
            label: RP(wP),
            checked: fP.showCoordinates,
            onClick: PP => {
              WP.e.setClientEscMenuOptions({
                showCoordinates: PP
              })
            },
            disabled: GP
          }), (0, jP.jsx)(iP.c, {
            label: RP(IP),
            checked: fP.showChunkCoordinates,
            onClick: PP => {
              WP.e.setClientEscMenuOptions({
                showChunkCoordinates: PP
              })
            },
            disabled: GP
          }), (0, jP.jsx)(iP.c, {
            label: RP("settingsMenu:showFps"),
            checked: fP.showFPS,
            onClick: PP => {
              WP.e.setClientEscMenuOptions({
                showFPS: PP
              })
            }
          }), (0, jP.jsx)(iP.c, {
            label: RP("settingsMenu:disableBunnyHopping"),
            checked: fP.disableBunnyHopping,
            onClick: PP => {
              WP.e.setClientEscMenuOptions({
                disableBunnyHopping: PP
              })
            }
          }), (0, VJ.l)() && (0, jP.jsx)(iP.c, {
            label: RP("settingsMenu:showChat"),
            checked: fP.showChat,
            onClick: PP => {
              WP.e.setClientEscMenuOptions({
                showChat: PP
              })
            }
          }), (0, jP.jsx)(iP.c, {
            label: RP("settingsMenu:showDebugOverlay"),
            checked: sP,
            onClick: PP => {
              WP.e.set({
                showDebugOverlay: PP
              })
            }
          }), nP.featureFlags.useSocialFeatures && (0, jP.jsx)(iP.c, {
            label: RP("settingsMenu:showFriendOnlineToasts"),
            checked: fP.showFriendOnlineToasts,
            onClick: PP => {
              WP.e.setClientEscMenuOptions({
                showFriendOnlineToasts: PP
              })
            }
          }), (0, jP.jsx)(iP.c, {
            label: RP("settingsMenu:showNewItemIndicator"),
            checked: fP.showNewItemIndicator,
            onClick: PP => {
              WP.e.setClientEscMenuOptions({
                showNewItemIndicator: PP
              })
            }
          }), (0, jP.jsx)(iP.c, {
            label: RP("settingsMenu:showTeamSymbols"),
            checked: fP.showTeamSymbols,
            onClick: PP => {
              WP.e.setClientEscMenuOptions({
                showTeamSymbols: PP
              })
            },
            circleInfoText: RP("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      DR = (0, AP.memo)((function() {
        const {
          t: PP
        } = (0, lP.A)(), {
          soundVolume: JP,
          musicVolume: RP,
          clientEscMenuOptions: AP
        } = (0, WP.q)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, jP.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, jP.jsx)(iP.h, {
            name: PP("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: RP,
            onChange: PP => {
              WP.e.set({
                musicVolume: Math.round(100 * PP) / 100
              })
            },
            format: PP => PP.toFixed(2)
          }), (0, jP.jsx)(iP.h, {
            name: PP("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: JP,
            onChange: PP => {
              WP.e.set({
                soundVolume: Math.round(100 * PP) / 100
              })
            },
            format: PP => PP.toFixed(2)
          }), (0, jP.jsx)(iP.c, {
            label: PP("settingsMenu:showSoundDirections"),
            checked: AP.showSoundDirections,
            onClick: PP => {
              WP.e.setClientEscMenuOptions({
                showSoundDirections: PP
              })
            },
            circleInfoText: PP("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var TR = RP(1181),
      hR = RP(1781),
      aR = RP(2842),
      YR = RP(2832),
      iR = RP(2753);
    const WR = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function mR() {
      const {
        t: PP
      } = (0, lP.A)(), JP = (0, iR.d)(), {
        mobilePushNotificationsCanAsk: RP
      } = (0, WP.q)(["mobilePushNotificationsCanAsk"]), [fP, sP] = (0, AP.useState)(null), [SP, GP] = (0, AP.useState)(!1), [wP, gP] = (0, AP.useState)(null), [vP, yP] = (0, AP.useState)(!1), zP = (0, AP.useCallback)((() => {
        (0, aR.d)().then((PP => {
          JP.current && (sP(PP), GP(!1))
        })).catch((PP => {
          console.error("Failed to load push notification targets:", PP), JP.current && GP(!0)
        }))
      }), [JP]), pP = (0, AP.useCallback)((() => {
        (0, YR.e)().then((PP => {
          JP.current && gP((() => PP))
        }))
      }), [JP]);
      (0, AP.useEffect)((() => {
        zP()
      }), [zP]), (0, AP.useEffect)((() => {
        pP()
      }), [pP, RP]), (0, hR.h)(aR.i, zP);
      const xP = null === fP ? [] : Object.keys(WR).filter((PP => fP[PP] > 0));
      return (0, jP.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, jP.jsx)("div", {
          className: "SliderText",
          children: PP("notificationSettings:pushNotifications")
        }), null === fP && SP && (0, jP.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: PP("notificationSettings:pushTargetsLoadFailed")
        }), null !== fP && 0 === xP.length && (0, jP.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: PP("notificationSettings:pushTargetsNone")
        }), xP.length > 0 && (0, jP.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: xP.map((JP => {
            var RP;
            return (0, jP.jsx)("li", {
              children: PP(WR[JP], {
                count: null !== (RP = null === fP || void 0 === fP ? void 0 : fP[JP]) && void 0 !== RP ? RP : 0
              })
            }, JP)
          }))
        }), null !== wP && (0, jP.jsx)(IP.c, {
          className: "PushNotificationSettingsButton",
          loading: vP,
          onClick: () => {
            yP(!0), wP().catch((PP => {
              console.error("Failed to turn on push notifications:", PP)
            })).finally((() => {
              JP.current && (yP(!1), pP())
            }))
          },
          children: PP("notificationSettings:pushTurnOn")
        })]
      })
    }
    var OR = RP(4118),
      rR = RP(2819),
      XR = RP(2e3),
      oR = RP(36);
    async function NR() {
      return "dailyDropReminderAsked_" + (await oP.userContextManager.getCurrentUserContext()).whamm
    }

    function cR(PP) {
      return async function(PP) {
        if (PP.remindersOn || (0, WP.i)(WP.e.get("gameState"))) return null;
        const JP = await NR();
        if (null !== oR.h.getItem(JP)) return null;
        const [RP, AP] = await Promise.all([(0, YR.e)().catch((PP => (console.error("Couldn't tell whether this device can take push notifications:", PP), null))), FR()]);
        if (null === RP && !AP) return null;
        if (null !== RP && ((0, rR.c)() || (0, YR.i)())) return null;
        return {
          askedKey: JP,
          requester: RP
        }
      }(PP).catch((PP => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", PP), null)))
    }

    function FR() {
      return (0, aR.d)().then((PP => PP.app + PP.browser + PP.msnPlay > 0), (PP => (console.error("Couldn't tell where push notifications reach this account:", PP), !0)))
    }
    async function kR(PP) {
      const JP = (0, OR.y)({
          remindersOn: !0
        }),
        RP = null === PP ? Promise.resolve() : PP(),
        [AP, fP] = await Promise.allSettled([JP, RP]);
      "rejected" === AP.status && console.error("Failed to turn on Lucky Skin Block reminders:", AP.reason), "rejected" === fP.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", fP.reason), "rejected" !== AP.status && "rejected" !== fP.status || XR.i.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const qR = {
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
      eR = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function dR(PP) {
      let {
        setting: JP,
        value: RP
      } = PP;
      const {
        t: fP
      } = (0, lP.A)(), sP = (0, iR.d)(), [GP, wP] = (0, AP.useState)(null), [IP, gP] = (0, AP.useState)(!1), [vP, yP] = (0, AP.useState)(null);
      return (0, AP.useEffect)((() => {
        "remindersOn" === JP && (0, YR.e)().then((PP => {
          sP.current && yP((() => PP))
        }), (PP => {
          console.error("Couldn't tell whether this device can take push notifications:", PP)
        }))
      }), [JP, sP]), (0, jP.jsx)(iP.c, {
        className: SP()({
          DailyDropSettingFailed: IP
        }),
        label: fP(eR[JP].label),
        checked: null !== GP && void 0 !== GP ? GP : RP,
        note: IP ? fP("dailyDrop:settingFailed") : void 0,
        onClick: PP => {
          null === GP && (wP(PP), gP(!1), PP && null !== vP && vP().catch((PP => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", PP)
          })), (0, OR.x)("daily_drop.setting", `${eR[JP].reportAs}_${PP?"on":"off"}`), "remindersOn" === JP && NR().then((PP => {
            oR.h.setItem(PP, !0)
          }), (PP => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", PP)
          })), (0, OR.y)("hidden" === JP ? {
            hidden: PP
          } : {
            remindersOn: PP
          }).catch((PP => {
            console.error(`Failed to save the Lucky Skin Block's ${JP} setting:`, PP), sP.current && gP(!0)
          })).finally((() => {
            sP.current && wP(null)
          })))
        }
      })
    }
    const KR = (0, AP.memo)((function() {
      const {
        t: PP
      } = (0, lP.A)(), {
        clientEscMenuOptions: JP
      } = (0, WP.q)(["clientEscMenuOptions"]), {
        userContext: RP
      } = (0, LP.e)(), AP = RP.dailyDrop;
      return (0, jP.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [nP.featureFlags.useSocialFeatures && (0, jP.jsx)(iP.d, {
          label: PP("notificationSettings:friendRequests"),
          options: TR.b.map((JP => ({
            value: JP,
            label: PP(qR[JP].label)
          }))),
          value: JP.friendRequestNotifications,
          onChange: PP => {
            WP.e.setClientEscMenuOptions({
              friendRequestNotifications: PP
            })
          },
          circleInfoText: (0, jP.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: TR.b.map((JP => (0, jP.jsxs)("div", {
              children: [(0, jP.jsx)("b", {
                children: PP(qR[JP].label)
              }), ": ", PP(qR[JP].info)]
            }, JP)))
          })
        }), null !== AP && (0, jP.jsxs)(jP.Fragment, {
          children: [(0, jP.jsx)(dR, {
            setting: "remindersOn",
            value: AP.remindersOn
          }), (0, jP.jsx)(dR, {
            setting: "hidden",
            value: AP.hidden
          })]
        }), (0, jP.jsx)(mR, {})]
      })
    }));
    var BR = RP(6143),
      QR = RP(898),
      CR = RP(1029),
      MR = RP(1147),
      UR = RP(5023),
      tR = RP(5014),
      bR = RP(37001),
      VR = RP(766),
      ER = RP(23),
      uR = RP(1214),
      PA = RP(1229),
      JA = RP(1219);

    function RA() {
      const {
        t: PP
      } = (0, lP.A)(), {
        clientEscMenuOptions: JP
      } = (0, WP.q)(["clientEscMenuOptions"]), RP = (0, JA.n)(uR.B), fP = (0, AP.useRef)({
        landscape: !1,
        portrait: !1
      });
      fP.current.landscape ||= (0, PA.c)(), fP.current.portrait ||= (0, PA.f)();
      const sP = function(PP, JP, RP) {
        return PP ? JP ? ["portrait", "landscape"] : ["portrait"] : RP ? ["landscape", "portrait"] : ["landscape"]
      }(RP, fP.current.landscape, fP.current.portrait);
      return (0, jP.jsx)(jP.Fragment, {
        children: sP.map((RP => {
          const AP = function(PP) {
              return "portrait" === PP ? "cameraFOVPortrait" : "cameraFOV"
            }(RP),
            fP = "portrait" === RP || sP.length > 1,
            SP = PP("portrait" === RP ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, jP.jsx)(iP.h, {
            name: fP ? `${PP("settingsMenu:fieldOfView")} (${SP})` : PP("settingsMenu:fieldOfView"),
            min: uR.k,
            max: uR.g,
            step: 1,
            initValue: JP[AP],
            onChange: PP => {
              WP.e.setClientEscMenuOptions("cameraFOVPortrait" === AP ? {
                cameraFOVPortrait: PP
              } : {
                cameraFOV: PP
              })
            }
          }, RP)
        }))
      })
    }
    var AA = RP(1054),
      fA = RP(2356),
      sA = RP(6054),
      SA = RP(5941);
    const GA = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function lA(PP) {
      return GA.has(PP) ? DP.gameBridge.lookup("wZ", null) : null
    }

    function wA(PP) {
      if (!(0, VR.J)(WP.e.get("clientEscMenuOptions")[PP])) return WP.e.get("clientEscMenuOptions")[PP];
      const JP = lA(PP);
      return null !== JP ? JP[GA.get(PP)] : oR.h.getItem(PP)
    }

    function IA(PP, JP, RP) {
      return null !== RP && PP >= JP && RP > PP
    }

    function gA(PP) {
      let JP, RP = null;
      const AP = {
        own(AP) {
          const fP = function(PP, JP) {
            if ((0, VR.J)(oR.h.getItem(PP))) return null;
            const RP = "vertical" === GA.get(PP) ? 1 : 0;
            return (0, fA.e)((0, sA.f)()[RP], JP[RP], (0, BR.g)(JP)[RP])
          }(PP, AP);
          return void 0 !== JP && fP === JP || (RP = fP), RP
        },
        toSave(PP, RP, fP) {
          const sP = AP.own(fP);
          return JP = IA(PP, RP, sP) ? sP : PP, JP
        }
      };
      return AP
    }

    function jA(PP, JP, RP) {
      return AP => {
        const fP = JP.own(RP);
        return IA(AP, PP, fP) ? `\u2066${`${fP}\xa0\u2192\xa0${AP}`}\u2069` : String(AP)
      }
    }

    function vA(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JP;
      if ("useTouchControls" === PP) return void(0, SA.c)(JP);
      PP in WP.e.get("clientEscMenuOptions") && WP.e.setClientEscMenuOptions({
        [PP]: JP
      });
      const AP = lA(PP);
      null !== AP && DP.gameBridge.send("setChunkAddDistance", {
        ...AP,
        [GA.get(PP)]: JP
      }), oR.h.setItem(PP, RP)
    }
    var yA = RP(6056),
      zA = RP(37009);

    function pA() {
      var PP;
      const {
        t: JP
      } = (0, lP.A)(), {
        clientEscMenuOptions: RP
      } = (0, WP.q)(["clientEscMenuOptions"]), [fP, sP] = (0, AP.useState)(!1), [SP, GP] = (0, AP.useState)(!1), wP = () => {
        sP((0, zA.s)()), GP((0, yA.g)("pixelScale"))
      };
      let IP;
      if ((0, AP.useEffect)((() => (wP(), (0, zA.z)(wP))), []), (0, hR.h)("appManagerUpdated|clientEscMenuOptions", wP), AA.B) {
        IP = RP.pixelSmoothing && (SP || fP) ? (0, jP.jsx)(xA, {
          on: !SP
        }) : null
      }
      return (0, jP.jsx)(iP.h, {
        name: JP("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (PP = RP.pixelScale) && void 0 !== PP ? PP : 1,
        onChange: PP => {
          const JP = PP !== WP.e.get("clientEscMenuOptions").pixelScale || (0, zA.r)();
          JP && (0, yA.h)("pixelScale"), WP.e.setClientEscMenuOptions({
            pixelScale: PP
          }), JP && (0, zA.d)()
        },
        circleInfoText: JP("settingsMenu:pixelScaleInfo"),
        note: fP ? JP("settingsMenu:pixelScaleLowered") : void 0,
        format: PP => `${PP}x`,
        labelAction: IP
      })
    }

    function xA(PP) {
      let {
        on: JP
      } = PP;
      const {
        t: RP
      } = (0, lP.A)();
      return (0, jP.jsx)(IP.O, {
        ariaLabel: RP("settingsMenu:pixelScaleAutoLabel"),
        active: JP,
        pressed: JP,
        onClick: () => {
          JP ? (0, yA.h)("pixelScale") : ((0, yA.c)("pixelScale"), WP.e.setClientEscMenuOptions({
            pixelScale: (0, nP.getDeviceDefaultPixelScale)()
          })), (0, zA.d)()
        },
        children: RP("settingsMenu:pixelScaleAuto")
      })
    }
    var LA = RP(37026),
      HA = RP(6134),
      ZA = RP(37030);

    function nA(PP) {
      let {
        hitFreeze: JP,
        hitFreezeFull: RP
      } = PP;
      return JP ? RP ? "full" : "light" : "off"
    }

    function DA(PP) {
      var JP, fP, sP;
      let {
        minChunkAddDist: GP,
        getValue: wP,
        onChange: IP,
        setApplySettingsCallback: gP
      } = PP;
      const {
        t: vP
      } = (0, lP.A)(), {
        clientEscMenuOptions: yP
      } = (0, WP.q)(["clientEscMenuOptions", "showDistantNametags"]), zP = (0, AP.useRef)(wP("showFog")), pP = (0, AP.useRef)(yP.antiAliasing), xP = (0, AP.useRef)(yP.useWebGpu), [LP, ZP] = (0, AP.useState)(null), [DP, TP] = (0, AP.useState)(!1), [hP, aP] = (0, AP.useState)(!1), [YP, OP] = (0, AP.useState)(!1), [rP, XP] = (0, AP.useState)((() => (0, tR.c)(nP.featureFlags.settings.canUseShaderPacks))), [oP] = (0, AP.useState)((() => WP.e.isWebGpuDefaultOff())), [NP] = (0, AP.useState)(CR.m), [cP] = (0, AP.useState)(MR.f), [FP] = (0, AP.useState)((() => {
        const PP = oR.h.getItem(EJ.sc);
        return "boolean" === typeof PP ? PP : null
      })), kP = !0 === FP, [qP] = (0, AP.useState)((() => WP.e.isWebGpuOnStored()));
      (0, AP.useEffect)((() => {
        let PP = !1;
        return (0, nP.hasUsableWebGpuAdapter)().then((async JP => {
          const RP = kP || qP,
            AP = !JP && AA.B && await (0, ZA.h)(RP),
            fP = function(PP, JP, RP) {
              return PP ? {
                usable: !0,
                compatibilityOnly: !1,
                onceTicked: !1
              } : JP ? {
                usable: !0,
                compatibilityOnly: !0,
                onceTicked: !1
              } : {
                usable: RP,
                compatibilityOnly: RP,
                onceTicked: RP
              }
            }(JP, AP, !JP && !AP && !RP && AA.B && await (0, ZA.h)(!0));
          PP || (ZP(fP.usable), TP(fP.compatibilityOnly), aP(fP.onceTicked))
        })), (0, tR.i)(nP.featureFlags.settings.canUseShaderPacks) && (0, UR.c)().then((async JP => {
          const AP = null !== JP && await async function(PP) {
            const [{
              isShaderPackActive: JP
            }, {
              loadPageShaderPackCompiler: AP
            }] = await Promise.all([RP.e(168).then((() => RP(8754))), Promise.all([RP.e(101), RP.e(164)]).then((() => RP(8718)))]);
            return JP(PP, await AP())
          }(JP);
          PP || XP(AP)
        })), () => {
          PP = !0
        }
      }), [kP, qP]);
      const eP = (!(rP && !kP) || !DP) && LP,
        dP = hP ? YP : yP.useWebGpu,
        KP = !hP && xP.current,
        BP = function(PP, JP, RP, AP, fP, sP) {
          return sP ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : (0, bR.d)(RP, AP) && !0 === JP ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== JP ? "settingsMenu:newWebGpu" : fP ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: PP && !1 !== JP,
            disabled: !0 !== JP
          }
        }(dP, eP, rP, oP, NP, cP),
        QP = (yP.useWebGpu || (0, bR.d)(rP, oP)) && rP && !0 === eP,
        CP = (0, HP.j)("lightingOverride"),
        MP = !(0, VR.J)(CP);
      let UP = "settingsMenu:enableLighting";
      MP && (UP = CP ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const tP = PP => {
          var JP, RP, AP;
          const fP = null !== (JP = PP.showFog) && void 0 !== JP ? JP : wP("showFog"),
            sP = null !== (RP = PP.antiAliasing) && void 0 !== RP ? RP : yP.antiAliasing,
            SP = null !== (AP = PP.useWebGpu) && void 0 !== AP ? AP : dP,
            GP = !AA.B && fP !== zP.current || sP !== pP.current || SP !== KP;
          gP(GP ? () => iP.i : null)
        },
        bP = (0, HP.j)("fogChunkDistanceOverride"),
        VP = (0, HP.j)("fogBlockDistanceOverride"),
        EP = !(0, VR.J)(bP) || !(0, VR.J)(VP),
        uP = EP ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [PJ, JJ] = (0, BR.g)(GP),
        [RJ, AJ] = (0, HA.i)(GP),
        fJ = vP("settingsMenu:chunkLoadDistanceDeviceLimit"),
        sJ = Math.min(null !== (JP = wP("chunkHorizAddDist")) && void 0 !== JP ? JP : GP[0], RJ),
        [SJ] = (0, AP.useState)((() => gA("chunkHorizAddDist"))),
        [GJ] = (0, AP.useState)((() => gA("chunkVertAddDist"))),
        lJ = !EP && function(PP, JP) {
          return !0 === PP.showFog && PP.fogChunkDistance > JP
        }(yP, sJ);
      return (0, jP.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, jP.jsx)(iP.h, {
          name: vP("settingsMenu:horizontalChunkLoadDistance"),
          min: GP[0],
          max: PJ,
          selectableMax: RJ,
          cappedNote: fJ,
          cappedNoteOnPush: !0,
          formatLabel: jA(RJ, SJ, GP),
          step: 1,
          initValue: sJ,
          onChange: PP => {
            !0 === wP("showFog") && PP < wP("fogChunkDistance") && IP("fogChunkDistance", PP), IP("chunkHorizAddDist", PP, SJ.toSave(PP, RJ, GP)), ER.m.lg("updatedChunkLoadDist")
          },
          circleInfoText: vP("settingsMenu:chunkLoadDistanceInfo")
        }), (0, jP.jsx)(iP.h, {
          name: vP("settingsMenu:verticalChunkLoadDistance"),
          min: GP[1],
          max: JJ,
          selectableMax: AJ,
          cappedNote: fJ,
          cappedNoteOnPush: !0,
          formatLabel: jA(AJ, GJ, GP),
          step: 1,
          initValue: Math.min(null !== (fP = wP("chunkVertAddDist")) && void 0 !== fP ? fP : GP[1], AJ),
          onChange: PP => {
            IP("chunkVertAddDist", PP, GJ.toSave(PP, AJ, GP)), ER.m.lg("updatedChunkLoadDist")
          },
          circleInfoText: vP("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, jP.jsx)(iP.c, {
          label: vP("settingsMenu:chunkFadeIn"),
          checked: yP.chunkFadeIn,
          onClick: PP => {
            WP.e.setClientEscMenuOptions({
              chunkFadeIn: PP
            })
          },
          circleInfoText: vP("settingsMenu:chunkFadeInInfo")
        }), mP.devTools.supports("chunkBorders") && (0, jP.jsx)(iP.c, {
          label: vP("settingsMenu:showChunkBorders"),
          checked: yP.showChunkBorders,
          onClick: PP => {
            WP.e.setClientEscMenuOptions({
              showChunkBorders: PP
            })
          },
          circleInfoText: vP("settingsMenu:showChunkBordersInfo")
        }), (0, jP.jsx)(iP.c, {
          label: vP(UP),
          checked: yP.enableLighting,
          onClick: PP => {
            WP.e.setClientEscMenuOptions({
              enableLighting: PP
            })
          },
          disabled: MP
        }), (0, jP.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, jP.jsx)(iP.c, {
            label: vP(uP),
            checked: yP.showFog,
            onClick: PP => {
              tP({
                showFog: PP
              }), WP.e.setClientEscMenuOptions({
                showFog: PP
              })
            },
            disabled: EP,
            className: SP()({
              SettingBoxWarning: lJ
            })
          }), (0, jP.jsx)(iP.h, {
            name: vP("settingsMenu:fogChunkDistance"),
            min: GP[0],
            max: QR.d.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (sP = yP.fogChunkDistance) && void 0 !== sP ? sP : GP[0],
            onChange: PP => {
              WP.e.setClientEscMenuOptions({
                fogChunkDistance: PP
              }), ER.m.lg("fogChunkDistanceChanged", PP)
            },
            circleInfoText: vP("settingsMenu:fogChunkDistanceInfo"),
            disabled: EP || !1 === wP("showFog"),
            className: SP()({
              SettingBoxWarning: lJ
            })
          }), lJ && (0, jP.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: vP("settingsMenu:fogChunkDistanceInfo")
          })]
        }), !AA.B && (0, jP.jsx)(iP.c, {
          label: vP(QP ? "settingsMenu:disableBlockTextureAtlasUnavailableWithShaderPack" : "settingsMenu:disableBlockTextureAtlas"),
          checked: !QP && yP.disableTexAtlas,
          onClick: PP => {
            WP.e.setClientEscMenuOptions({
              disableTexAtlas: PP
            })
          },
          circleInfoText: vP("settingsMenu:disableBlockTextureAtlasInfo"),
          disabled: QP
        }), (0, jP.jsx)(RA, {}), (0, jP.jsx)(iP.c, {
          label: vP("settingsMenu:disableViewBobbing"),
          checked: yP.disableBobbing,
          onClick: PP => {
            WP.e.setClientEscMenuOptions({
              disableBobbing: PP
            })
          },
          circleInfoText: vP("settingsMenu:disableViewBobbingInfo")
        }), AA.B && (0, jP.jsx)(iP.d, {
          label: vP("settingsMenu:hitFreeze"),
          options: [{
            value: "off",
            label: vP("general:off")
          }, {
            value: "light",
            label: vP("settingsMenu:hitFreezeLight")
          }, {
            value: "full",
            label: vP("settingsMenu:hitFreezeFull")
          }],
          value: nA(yP),
          onChange: PP => {
            WP.e.setClientEscMenuOptions({
              hitFreeze: "off" !== PP,
              hitFreezeFull: "full" === PP
            })
          },
          circleInfoText: vP("settingsMenu:hitFreezeInfo")
        }), (0, jP.jsx)(iP.c, {
          label: vP("settingsMenu:antiAliasing"),
          checked: yP.antiAliasing,
          onClick: PP => {
            tP({
              antiAliasing: PP
            }), (0, yA.h)("antiAliasing"), WP.e.setClientEscMenuOptions({
              antiAliasing: PP
            })
          },
          circleInfoText: vP("settingsMenu:antiAliasingInfo")
        }), (0, jP.jsx)(pA, {}), (0, jP.jsx)(iP.c, {
          label: vP("settingsMenu:pixelSmoothing"),
          checked: yP.pixelSmoothing,
          onClick: PP => {
            WP.e.setClientEscMenuOptions({
              pixelSmoothing: PP
            })
          },
          circleInfoText: vP("settingsMenu:pixelSmoothingInfo")
        }), AA.B && (0, jP.jsx)(iP.c, {
          label: vP("settingsMenu:distantNametags"),
          checked: (0, LA.e)(),
          onClick: PP => {
            WP.e.set({
              showDistantNametags: PP
            })
          },
          circleInfoText: vP("settingsMenu:distantNametagsInfo")
        }), (0, jP.jsx)(iP.c, {
          label: vP(BP.translationKey),
          checked: BP.checked,
          onClick: PP => {
            tP({
              useWebGpu: PP
            }), hP ? (OP(PP), WP.e.storeWebGpuTick(PP, FP)) : WP.e.setClientEscMenuOptions({
              useWebGpu: PP
            })
          },
          circleInfoText: vP("settingsMenu:newWebGpuInfo"),
          disabled: BP.disabled
        })]
      })
    }
    var TA = RP(11213),
      hA = RP(37037),
      aA = RP(11222),
      YA = RP(11292),
      iA = RP(37042);
    const WA = {
        color: 16777215,
        name: "white"
      },
      mA = {
        color: 0,
        name: "black"
      },
      OA = [WA, {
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
      }, mA],
      rA = [mA, WA];

    function XA(PP) {
      return `${PP} px`
    }

    function oA(PP) {
      return `${PP}%`
    }

    function NA(PP) {
      let {
        settings: JP,
        onChange: RP
      } = PP;
      const {
        t: AP
      } = (0, lP.A)(), fP = (PP, AP) => {
        RP((0, iA.s)(JP, PP, AP))
      }, sP = function(PP, RP) {
        let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XA;
        const {
          min: sP,
          max: SP,
          step: GP
        } = iA.c[PP];
        return (0, jP.jsx)(iP.h, {
          name: RP,
          min: sP,
          max: SP,
          step: GP,
          initValue: JP[PP],
          format: AP,
          onChange: JP => {
            fP(PP, JP)
          }
        }, PP)
      }, SP = (PP, RP, sP) => (0, jP.jsx)(YA.d, {
        label: PP,
        value: (0, iA.j)(JP[RP]),
        swatches: sP.map((PP => {
          let {
            color: JP,
            name: RP
          } = PP;
          return {
            colour: (0, iA.j)(JP),
            label: AP(`crosshairSettings:color_${RP}`)
          }
        })),
        customLabel: AP("crosshairSettings:customColor"),
        onChange: PP => {
          const JP = (0, iA.q)(PP);
          null !== JP && fP(RP, JP)
        }
      }), GP = ["lines", "dot", "circle"].filter((PP => JP[PP])), wP = (PP, RP, AP) => (0, jP.jsx)(iP.c, {
        label: RP,
        checked: JP[PP],
        disabled: 1 === GP.length && GP[0] === PP,
        circleInfoText: AP,
        onClick: JP => {
          fP(PP, JP)
        }
      }, PP), IP = "shapes" === JP.style;
      return (0, jP.jsxs)(jP.Fragment, {
        children: [(0, jP.jsx)(iP.d, {
          label: AP("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: AP("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: AP("crosshairSettings:styleShapes")
          }],
          value: JP.style,
          onChange: PP => {
            fP("style", PP)
          }
        }), SP(AP("crosshairSettings:color"), "color", OA), sP("opacity", AP("crosshairSettings:opacity"), oA), !IP && sP("size", AP("crosshairSettings:size"), oA), IP && (0, jP.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [wP("lines", AP("crosshairSettings:lines")), JP.lines && sP("lineLength", AP("crosshairSettings:lineLength")), JP.lines && sP("lineThickness", AP("crosshairSettings:lineThickness")), JP.lines && sP("gap", AP("crosshairSettings:gap")), JP.lines && wP("tStyle", AP("crosshairSettings:tStyle"))]
        }), IP && (0, jP.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [wP("dot", AP("crosshairSettings:dot")), JP.dot && sP("dotSize", AP("crosshairSettings:dotSize"))]
        }), IP && (0, jP.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [wP("circle", AP("crosshairSettings:circle")), JP.circle && sP("circleRadius", AP("crosshairSettings:circleRadius")), JP.circle && sP("circleThickness", AP("crosshairSettings:circleThickness"))]
        }), (0, jP.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [sP("outline", AP("crosshairSettings:outline"), (PP => PP > 0 ? XA(PP) : AP("crosshairSettings:off"))), JP.outline > 0 && SP(AP("crosshairSettings:outlineColor"), "outlineColor", rA)]
        }), wP("growOnClick", AP("crosshairSettings:growOnClick")), IP && wP("forGuns", AP("crosshairSettings:forGuns"), AP("crosshairSettings:forGunsInfo"))]
      })
    }
    var cA = RP(1521),
      FA = RP(6462),
      kA = RP(6588),
      qA = RP(6632),
      eA = RP(6643);
    const dA = ["sky", "grass", "stone", "sand", "snow", "night"],
      KA = "4rem";

    function BA(PP) {
      return {
        backgroundImage: `url(${PP})`,
        backgroundSize: `${KA} ${KA}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function QA(PP) {
      return {
        ...(() => {
          switch (PP) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return BA(FA);
            case "stone":
              return BA(kA);
            case "sand":
              return BA(qA);
            case "snow":
              return BA(eA);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function CA(PP) {
      return Object.freeze({
        ...iA.g,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...PP
      })
    }
    const MA = [{
        id: "default",
        settings: iA.g
      }, {
        id: "cross",
        settings: CA({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: CA({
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
        settings: CA({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: CA({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: CA({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: CA({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: CA({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      UA = ["growOnClick", "forGuns"];
    var tA = RP(37049);

    function bA(PP) {
      let {
        label: JP,
        selected: RP,
        onClick: AP,
        className: fP,
        style: sP,
        children: GP
      } = PP;
      return (0, jP.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": RP,
        title: JP,
        "aria-label": JP,
        "data-pad-focusable": !0,
        className: SP()("CrosshairBackdropSwatch", fP, {
          Selected: RP
        }),
        style: sP,
        onClick: AP,
        children: GP
      })
    }

    function VA(PP) {
      let {
        backdrop: JP,
        onChange: RP,
        game: AP
      } = PP;
      const {
        t: fP
      } = (0, lP.A)();
      return (0, jP.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": fP("crosshairSettings:background"),
        children: [AP && (0, jP.jsx)(bA, {
          label: fP("crosshairSettings:bg_game"),
          selected: AP.selected,
          onClick: AP.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, jP.jsx)(GP.b, {
            name: "cube"
          })
        }), dA.map((PP => (0, jP.jsx)(bA, {
          label: fP(`crosshairSettings:bg_${PP}`),
          selected: !(null !== AP && void 0 !== AP && AP.selected) && PP === JP,
          style: QA(PP),
          onClick: () => {
            RP(PP)
          }
        }, PP)))]
      })
    }

    function EA(PP) {
      let {
        settings: JP,
        touch: RP,
        backdrop: AP,
        onChange: fP
      } = PP;
      const {
        t: sP
      } = (0, lP.A)(), GP = function(PP) {
        var JP;
        return null !== (JP = MA.find((JP => (0, iA.r)(JP.settings, PP, UA)))) && void 0 !== JP ? JP : null
      }(JP);
      return (0, jP.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": sP("crosshairSettings:presets"),
        children: MA.map((PP => {
          const lP = (null === GP || void 0 === GP ? void 0 : GP.id) === PP.id;
          return (0, jP.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": lP,
            "data-pad-focusable": !0,
            className: SP()("CrosshairPreset", {
              Selected: lP
            }),
            onClick: () => {
              fP(function(PP, JP) {
                return {
                  ...JP.settings,
                  growOnClick: PP.growOnClick,
                  forGuns: PP.forGuns
                }
              }(JP, PP))
            },
            children: [(0, jP.jsx)("div", {
              className: "CrosshairPresetStage",
              style: QA(AP),
              children: (0, jP.jsx)(tA.e, {
                settings: PP.settings,
                touch: RP,
                inPreview: !0
              })
            }), (0, jP.jsx)("div", {
              className: "CrosshairPresetName",
              children: sP(`crosshairSettings:preset_${PP.id}`)
            })]
          }, PP.id)
        }))
      })
    }
    var uA = RP(2072);

    function Pf(PP, JP) {
      const [RP, fP] = (0, AP.useState)(!1), sP = () => {
        fP(!1)
      }, [SP, GP] = (0, AP.useState)(!1), lP = (0, AP.useRef)({
        growOnClick: PP.growOnClick,
        forGuns: PP.forGuns
      });
      (0, AP.useEffect)((() => {
        const JP = lP.current;
        lP.current = {
          growOnClick: PP.growOnClick,
          forGuns: PP.forGuns
        }, (PP.growOnClick && !JP.growOnClick || PP.forGuns && !JP.forGuns) && GP(!0)
      }), [PP.growOnClick, PP.forGuns]), (0, AP.useEffect)((() => {
        if (!SP) return;
        const PP = setTimeout((() => {
          GP(!1)
        }), 600);
        return () => {
          clearTimeout(PP)
        }
      }), [SP]);
      const wP = RP || SP;
      return {
        view: {
          pressed: wP,
          spread: wP && PP.forGuns && !PP.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: PP => {
            !PP.target.closest(JP) && (0, uA.b)(PP.currentTarget, PP.pointerId) && fP(!0)
          },
          onPointerUp: sP,
          onPointerCancel: sP,
          onLostPointerCapture: sP
        }
      }
    }

    function Jf(PP) {
      let {
        settings: JP,
        touch: RP,
        backdrop: AP,
        className: fP,
        children: sP,
        label: GP
      } = PP;
      const lP = Pf(JP, ".CrosshairStageControls");
      return (0, jP.jsxs)("div", {
        className: SP()("CrosshairStage", fP),
        style: QA(AP),
        ...lP.handlers,
        children: [(0, jP.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": GP,
          children: (0, jP.jsx)(tA.e, {
            settings: JP,
            touch: RP,
            inPreview: !0,
            ...lP.view
          })
        }), sP]
      })
    }
    const Rf = "crosshairFullScreen";

    function Af(PP) {
      let {
        settings: JP,
        touch: RP,
        backdrop: sP,
        onBackdrop: wP,
        inGame: gP,
        onChange: vP,
        onClose: yP
      } = PP;
      const {
        t: zP
      } = (0, lP.A)(), pP = (0, AP.useRef)(null);
      (0, cA.t)("popup", pP, yP),
      function(PP) {
        const JP = (0, AP.useRef)(PP);
        JP.current = PP, (0, AP.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [Rf]: !0
          }, "");
          let PP = !1;
          const RP = () => {
            PP = !0, JP.current()
          };
          return window.addEventListener("popstate", RP), () => {
            var JP;
            window.removeEventListener("popstate", RP), !PP && null !== (JP = window.history.state) && void 0 !== JP && JP[Rf] && window.history.back()
          }
        }), [])
      }(yP);
      const xP = (0, AP.useRef)(yP);
      xP.current = yP, (0, AP.useEffect)((() => {
        function PP(PP) {
          "Escape" === PP.key && (PP.stopPropagation(), xP.current())
        }
        return window.addEventListener("keydown", PP, !0), () => {
          window.removeEventListener("keydown", PP, !0)
        }
      }), []);
      const LP = Pf(JP, ".CrosshairFullScreenPanel"),
        [HP, ZP] = (0, AP.useState)(!0),
        nP = HP && gP;
      (0, AP.useEffect)((() => {
        if (nP) return WP.e.set({
          crosshairGameView: !0
        }), () => {
          WP.e.set({
            crosshairGameView: !1
          })
        }
      }), [nP]);
      const [DP, TP] = (0, AP.useState)(!0);
      return (0, fP.createPortal)((0, jP.jsxs)("div", {
        ref: pP,
        className: "CrosshairFullScreen",
        style: nP ? void 0 : QA(sP),
        ...LP.handlers,
        children: [(0, jP.jsx)(tA.e, {
          settings: JP,
          touch: RP,
          inEditor: !0,
          ...LP.view
        }), (0, jP.jsxs)("div", {
          className: SP()("CrosshairFullScreenPanel", {
            Collapsed: !DP
          }),
          children: [(0, jP.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, jP.jsx)(VA, {
              backdrop: sP,
              onChange: PP => {
                ZP(!1), wP(PP)
              },
              game: gP ? {
                selected: nP,
                onSelect: () => {
                  ZP(!0)
                }
              } : void 0
            }), (0, jP.jsx)(IP.O, {
              className: "CrosshairPanelToggle",
              ariaLabel: zP(DP ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                TP(!DP)
              },
              children: (0, jP.jsx)(GP.b, {
                name: DP ? "caret-up" : "pen"
              })
            }), (0, jP.jsx)(IP.c, {
              className: "CrosshairFullScreenDone",
              onClick: yP,
              padDefaultFocus: !0,
              children: zP("crosshairSettings:done")
            })]
          }), DP && (0, jP.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, jP.jsx)(EA, {
              settings: JP,
              touch: RP,
              backdrop: sP,
              onChange: vP
            }), (0, jP.jsx)(NA, {
              settings: JP,
              onChange: vP
            })]
          })]
        })]
      }), document.body)
    }
    var ff = RP(4801),
      sf = RP(37059);

    function Sf(PP) {
      let {
        settings: JP,
        onChange: RP
      } = PP;
      const {
        t: fP
      } = (0, lP.A)(), sP = (0, sf.k)(JP), [wP, gP] = (0, ff.k)(), [vP, yP] = (0, AP.useState)(!1), zP = (0, AP.useRef)(null), [pP, xP] = (0, ff.k)(), [LP, HP] = (0, AP.useState)(!1);
      return (0, jP.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, jP.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, jP.jsxs)(IP.O, {
            className: SP()("CrosshairCopy", {
              ActiveSecondaryButton: wP
            }),
            onClick: () => {
              (0, ff.g)(sP, {
                useShareSheet: !1,
                onOutcome: PP => {
                  yP("failed" === PP), "copied" === PP && gP()
                }
              })
            },
            children: [(0, jP.jsx)(GP.b, {
              name: wP ? "check" : "copy"
            }), " ", fP(wP ? "general:copied" : "crosshairSettings:copy")]
          }), (0, jP.jsx)(aP.b, {
            className: "CrosshairPaste",
            domRef: zP,
            ariaLabel: fP("crosshairSettings:paste"),
            placeholderText: fP("crosshairSettings:paste"),
            onValueChange: PP => {
              const JP = (0, sf.g)(PP);
              HP(!JP && PP.trim().length >= sf.c), JP && (RP(JP), zP.current.value = "", xP())
            }
          })]
        }), vP && (0, jP.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: sP,
          "aria-label": fP("crosshairSettings:copy"),
          onFocus: PP => {
            PP.currentTarget.select()
          }
        }), (0, jP.jsxs)("div", {
          "aria-live": "polite",
          children: [LP && (0, jP.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: fP("crosshairSettings:pasteInvalid")
          }), pP && !LP && (0, jP.jsx)("div", {
            className: "CrosshairShareNote",
            children: fP("crosshairSettings:applied")
          })]
        })]
      })
    }
    var Gf = RP(37067);
    let lf = "sky";

    function wf(PP) {
      let {
        showing: JP
      } = PP;
      const {
        t: RP
      } = (0, lP.A)(), {
        isTouchScreen: fP,
        gameState: sP,
        clientEscMenuOptions: SP
      } = (0, WP.q)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), wP = (0, Gf.m)(), [gP, vP] = (0, AP.useState)(lf), yP = PP => {
        lf = PP, vP(PP)
      }, [zP, pP] = (0, AP.useState)(!1);
      return (0, AP.useEffect)((() => {
        JP || pP(!1)
      }), [JP]), (0, jP.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, jP.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, jP.jsx)(Jf, {
            className: "CrosshairPreviewStage",
            settings: wP,
            touch: fP,
            backdrop: gP,
            label: RP("crosshairSettings:preview"),
            children: (0, jP.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, jP.jsx)(VA, {
                backdrop: gP,
                onChange: yP
              }), (0, jP.jsxs)(IP.O, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  pP(!0)
                },
                children: [(0, jP.jsx)(GP.b, {
                  name: "expand"
                }), " ", RP("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, jP.jsx)("div", {
          className: "SettingBox",
          children: (0, jP.jsx)(EA, {
            settings: wP,
            touch: fP,
            backdrop: gP,
            onChange: Gf.h
          })
        }), (0, jP.jsx)(Sf, {
          settings: wP,
          onChange: Gf.h
        }), fP && (0, jP.jsx)(aA.b, {
          note: (0, hA.g)(fP, SP.touchActionButtons) ? RP("crosshairSettings:touchNote") : void 0
        }), (0, jP.jsx)(NA, {
          settings: wP,
          onChange: Gf.h
        }), zP && (0, jP.jsx)(Af, {
          settings: wP,
          touch: fP,
          backdrop: gP,
          onBackdrop: yP,
          inGame: "inGame" === sP,
          onChange: Gf.h,
          onClose: () => {
            pP(!1)
          }
        })]
      })
    }
    var If = RP(11218),
      gf = RP(1731),
      jf = RP(7072),
      vf = RP(37070),
      yf = RP(5797),
      zf = RP(2367),
      pf = RP(37075),
      xf = RP(11319),
      Lf = RP(1186);
    const Hf = (0, AP.memo)((function() {
      const {
        clientEscMenuOptions: PP
      } = (0, WP.q)(["clientEscMenuOptions"]), {
        recording: JP,
        clipping: RP,
        hasClipBuffer: fP
      } = (0, pR.l)("replayRecorder"), sP = (0, pR.i)("connectedGame", (PP => PP.replay)), GP = (0, yf.l)(), lP = !1 === (0, HP.j)("canRecordReplays"), wP = !(0, pf.i)();
      (0, AP.useEffect)((() => {
        DP.gameBridge.send("setRecorderPrefs", {
          clipping: PP.enableClipping,
          clipSeconds: PP.clipDurationSeconds
        })
      }), [PP.enableClipping, PP.clipDurationSeconds]);
      const gP = GP || sP,
        vP = !gP && !lP && !wP,
        yP = JP || vP,
        zP = vP,
        pP = zP && RP && !JP;

      function xP() {
        yP && DP.gameBridge.send("toggleRecording", null)
      }
      return (0, jP.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, jP.jsxs)("div", {
          className: "SettingBox",
          children: [(0, jP.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: JP ? (0, jP.jsxs)(jP.Fragment, {
              children: [(0, jP.jsxs)(IP.J, {
                className: "ReplayViewerCategoryButton",
                onClick: xP,
                disabled: !yP,
                children: [(0, jP.jsx)("span", {
                  children: "Stop Recording"
                }), (0, jP.jsx)(zf.b, {
                  noaAction: "recordGame"
                })]
              }), (0, jP.jsx)(vf.e, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, jP.jsxs)(IP.c, {
              className: "ReplayViewerCategoryButton",
              onClick: xP,
              disabled: !yP,
              children: [(0, jP.jsx)("span", {
                children: "Start Recording"
              }), (0, jP.jsx)(zf.b, {
                noaAction: "recordGame"
              })]
            })
          }), wP && (0, jP.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: xf.d.appCantSave.text
          }), lP && !wP && (0, jP.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), gP && !JP && !wP && (0, jP.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, jP.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, jP.jsx)(iP.c, {
            label: "Enable clipping",
            checked: PP.enableClipping,
            disabled: !zP,
            onClick: function(PP) {
              zP && WP.e.setClientEscMenuOptions({
                enableClipping: PP
              })
            },
            className: SP()({
              SettingBoxDisabled: !zP
            })
          }), (0, jP.jsx)(iP.h, {
            name: "Clip duration (seconds)",
            min: Lf.n,
            max: Lf.j,
            step: Lf.d,
            initValue: PP.clipDurationSeconds,
            onChange: function(PP) {
              WP.e.setClientEscMenuOptions({
                clipDurationSeconds: PP
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !zP || !PP.enableClipping
          })]
        }), (0, jP.jsxs)("div", {
          className: "SettingBox",
          children: [(0, jP.jsxs)(IP.c, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              pP && DP.gameBridge.send("saveClip", null)
            },
            disabled: !pP,
            children: [(0, jP.jsx)("span", {
              children: "Record clip"
            }), (0, jP.jsx)(zf.b, {
              noaAction: "recordClip"
            })]
          }), PP.enableClipping && !fP && zP && !JP && (0, jP.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), JP && (0, jP.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, jP.jsxs)("div", {
          className: "SettingBox",
          children: [(0, jP.jsxs)(IP.c, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, yf.i)(!0), WP.e.set({
                openEverythingMenuName: null
              })
            },
            disabled: GP,
            children: [(0, jP.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, jP.jsx)(zf.b, {
              noaAction: "replayViewerOpen"
            })]
          }), GP && (0, jP.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, jP.jsxs)("div", {
          className: "SettingBox",
          children: [(0, jP.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, jP.jsx)("iframe", {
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
    var Zf = RP(4591);

    function nf() {
      return Promise.all([RP.e(101), RP.e(164), RP.e(162), RP.e(158)]).then((() => RP(45583))).then((PP => ({
        default: PP.ShaderPackCategory
      })), (PP => (console.error("Failed to load the shader pack settings", PP), {
        default: Df
      })))
    }

    function Df() {
      const {
        t: PP
      } = (0, lP.A)();
      return (0, jP.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: PP("shaderPack:tabLoadFailed")
      })
    }
    var Tf = RP(1725),
      hf = RP(886);
    const af = /party\s*voice/i;
    let Yf = !1;

    function Wf(PP) {
      return Object.keys(PP).some((PP => PP.startsWith("__reactFiber$")))
    }
    const mf = ".MenuSideBarBody, .MenuSideBarSection";

    function Of(PP) {
      var JP;
      return (null !== (JP = PP.textContent) && void 0 !== JP ? JP : "").replace(/\s+/g, " ").trim()
    }

    function rf(PP) {
      for (const JP of function(PP) {
          const JP = new Set;
          for (const RP of PP.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) JP.add(RP);
          for (const RP of [PP, ...PP.querySelectorAll(mf)])
            for (const PP of RP.children) JP.add(PP);
          return [...JP]
        }(PP))
        if (!Wf(JP) || !JP.matches(mf) && af.test(Of(JP))) return JP;
      return null
    }

    function Xf(PP) {
      return PP.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const of = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function Nf(PP) {
      const JP = document.createTreeWalker(PP, NodeFilter.SHOW_TEXT, {
        acceptNode: PP => {
          var JP, RP;
          return of.has(null !== (JP = null === (RP = PP.parentElement) || void 0 === RP ? void 0 : RP.tagName.toUpperCase()) && void 0 !== JP ? JP : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let sP = JP.nextNode(); null !== sP; sP = JP.nextNode()) {
        var RP;
        const PP = (null !== (RP = sP.textContent) && void 0 !== RP ? RP : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== PP) {
          var AP, fP;
          return (null !== (AP = null === (fP = PP.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === fP ? void 0 : fP[0]) && void 0 !== AP ? AP : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function Ff(PP, JP) {
      const RP = Xf(JP).slice(0, 40) || "blank";
      return `${(Xf(PP.toLowerCase())||"none").slice(0,Math.max(23,hf.Z-1-RP.length))}:${RP}`.slice(0, hf.Z)
    }

    function kf(PP, JP) {
      const RP = 10 ** JP;
      return Math.round(PP * RP) / RP
    }

    function qf(PP, JP) {
      return `${kf(PP,1)}x${kf(JP,1)}`
    }

    function ef(PP, JP, RP, AP) {
      return `${qf(PP,JP)}+${kf(RP,1)}+${kf(AP,1)}`
    }

    function df() {
      var PP, JP;
      const RP = [`inner ${qf(window.innerWidth,window.innerHeight)}`, `screen ${qf(window.screen.width,window.screen.height)}`],
        AP = window.visualViewport;
      AP && RP.push(`visual ${ef(AP.width,AP.height,AP.offsetLeft,AP.offsetTop)}@${kf(AP.scale,2)}`), RP.push(`dpr ${kf(window.devicePixelRatio,2)}`, "fullscreen " + ((0, zR.m)() ? "yes" : "no"));
      const fP = null === (PP = window.screen.orientation) || void 0 === PP ? void 0 : PP.type;
      fP && RP.push(`orientation ${fP}`);
      const sP = null !== (JP = document.getElementById("wasm-game-canvas")) && void 0 !== JP ? JP : document.getElementById("noa-canvas");
      if (sP) {
        const PP = sP.getBoundingClientRect(),
          JP = "hidden" === getComputedStyle(sP).visibility ? " hidden" : "";
        RP.push(`canvas ${ef(PP.width,PP.height,PP.left,PP.top)}${JP}`)
      } else RP.push("canvas none");
      return RP.join(" ")
    }
    let Kf = null;
    const Bf = ["bug", "feedback"],
      Qf = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      Cf = ["idea", "balance", "like", "dislike", "other"],
      Mf = {
        bug: Qf,
        feedback: Cf
      },
      Uf = ["minor", "moderate", "urgent"];
    const tf = ["image/png", "image/jpeg", "image/webp"],
      bf = [...tf, "video/mp4", "video/webm"];
    const Vf = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      Ef = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var uf = RP(37079),
      Ps = RP(1471);
    const Rs = 1024 * Number.parseInt("32KB", 10),
      As = ["recentErrors", "deviceLines"];

    function fs(PP) {
      var JP;
      return (new TextEncoder).encode(null !== (JP = JSON.stringify(PP)) && void 0 !== JP ? JP : "").length
    }

    function ss(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var PP, JP;
          const RP = null !== (PP = null === (JP = oP.userContextManager.peekCurrentUserContext()) || void 0 === JP ? void 0 : JP.getMetricsCookies()) && void 0 !== PP ? PP : null;
          return Rs - (null === RP ? 4096 : fs(RP) + 512)
        }(),
        RP = PP;
      for (const AP of As) {
        if (fs(RP) <= JP) break;
        const PP = {
          ...RP.context
        };
        delete PP[AP], RP = {
          ...RP,
          context: PP
        }
      }
      return RP
    }
    var Ss = RP(770),
      Gs = RP(433),
      ls = RP(1828),
      ws = RP(2084),
      Is = RP(5226),
      gs = RP(1637),
      vs = RP(1077);
    async function ys(PP, JP) {
      let RP;
      const AP = new Promise((PP => {
        RP = setTimeout((() => {
          PP(!1)
        }), JP)
      }));
      try {
        return await Promise.race([PP.then((() => !0)), AP])
      } finally {
        clearTimeout(RP)
      }
    }
    var zs = RP(1070),
      ps = RP(1646),
      xs = RP(2231);
    async function Ls(PP) {
      const JP = Vf,
        AP = (0, vs.e)(),
        fP = {
          build: "" === AP ? String(Ss.c) : `${Ss.c}+${AP}`,
          client: AA.v.client,
          site: XP.siteUsed,
          userAgent: navigator.userAgent.slice(0, JP.userAgentLength),
          language: nJ.g.get().getCurrentLanguageCode()
        },
        sP = (0, zs.peekVisitSessionId)();
      null !== sP && (fP.visitSessionId = sP);
      const SP = (0, ls.c)().route.slice(0, JP.routeLength);
      "" !== SP && (fP.route = SP), fP.viewport = function() {
        var PP;
        return null !== (PP = Kf) && void 0 !== PP ? PP : df()
      }().slice(0, JP.stringLength);
      const GP = (0, Is.i)();
      null !== GP && (fP.replayRecordingId = GP);
      const lP = ws.appBridge.appHello;
      if (lP) {
        fP.app = {
          platform: lP.platform
        };
        const PP = [lP.appVersion, "" === lP.build ? "" : `(${lP.build})`].filter(Boolean).join(" ");
        "" !== PP && (fP.app.version = PP.slice(0, JP.stringLength))
      }
      const wP = (0, ps.l)();
      null !== wP.renderBackend && (fP.renderBackend = wP.renderBackend.slice(0, JP.stringLength));
      const IP = (0, gs.c)();
      if (null !== IP.gameNameWithVariation) {
        fP.game = IP.gameNameWithVariation, null !== IP.lobbyName && (fP.lobby = (0, Gs.O)(IP.lobbyName) ? String(IP.lobbyName) : "private");
        const PP = function(PP) {
          if (null !== PP) try {
            return new URL(PP).host || void 0
          } catch {
            return
          }
        }(IP.websocketUrl);
        void 0 !== PP && (fP.serverId = PP.slice(0, JP.stringLength)), null !== wP.fps && (fP.fps = Math.round(10 * wP.fps) / 10), null !== wP.pingMs && (fP.pingMs = Math.round(wP.pingMs))
      } else void 0 !== PP && "" !== PP && (fP.game = PP.slice(0, JP.stringLength));
      const gP = function() {
        const PP = Vf.recentErrorFieldLength;
        return (0, xs.n)().slice(-Vf.recentErrors).map((JP => {
          let {
            atMs: RP,
            kind: AP,
            code: fP,
            message: sP,
            fingerprint: SP
          } = JP;
          const GP = {
            atMs: Math.round(RP),
            kind: AP.slice(0, PP),
            code: fP.slice(0, PP),
            message: sP
          };
          return null !== SP && (GP.fingerprint = SP), GP
        }))
      }();
      gP.length > 0 && (fP.recentErrors = gP);
      const jP = await async function() {
        let PP;
        return await ys((async () => {
          const JP = await RP.e(38).then((() => RP(36846)));
          await ys(JP.clientHintsRead, 300), PP = JP.debugDeviceLines().slice(0, Vf.deviceLines).map((PP => PP.slice(0, Vf.deviceLineLength)))
        })().catch((PP => {
          console.warn("The player report's device lines didn't load", PP)
        })), 1500), PP
      }();
      return void 0 !== jP && (fP.deviceLines = jP), fP
    }
    var Hs = RP(997),
      Zs = RP(1600);
    let ns = null,
      Ds = !1,
      Ts = null,
      hs = 0;
    const as = new Set;

    function Ys() {
      return !0 === ns && !Ds
    }

    function is() {
      for (const JP of [...as]) try {
        JP()
      } catch (PP) {
        console.warn("A player report listener threw", PP)
      }
    }

    function Ws() {
      return null !== Ts || null !== ns || performance.now() < hs || (Ts = (0, Zs.m)(Hs.u).catch((PP => (console.warn("The player reports flag couldn't be read", PP), null))).then((PP => {
        if (Ts = null, null === PP) return void(hs = performance.now() + 6e4);
        const JP = Ys();
        ns = PP, Ys() !== JP && is()
      }))), Ys()
    }

    function ms(PP) {
      const {
        maxAttachments: JP,
        contentTypes: RP
      } = function(PP) {
        return PP ? {
          maxAttachments: 2,
          contentTypes: tf
        } : {
          maxAttachments: 5,
          contentTypes: bf
        }
      }(PP);
      return {
        maxFiles: JP,
        contentTypes: RP,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function Os() {
      return ms(function() {
        var PP;
        const JP = null === (PP = oP.userContextManager.peekCurrentUserContext()) || void 0 === PP ? void 0 : PP.signedInAccountId();
        return void 0 === JP || null === JP
      }())
    }

    function rs(PP, JP) {
      let {
        kind: RP,
        category: AP,
        severity: fP,
        text: sP,
        files: SP
      } = PP;
      if (!(RP in Mf)) return "invalid";
      if (!Mf[RP].includes(AP)) return "badCategory";
      if (! function(PP, JP) {
          return void 0 === JP || null === JP ? "bug" !== PP : Uf.includes(JP)
        }(RP, fP)) return "badSeverity";
      if (sP.length < JP.minTextLength) return "textTooShort";
      if (sP.length > JP.maxTextLength) return "textTooLong";
      if (SP.length > JP.maxFiles) return "tooManyAttachments";
      for (const GP of SP) {
        if (!JP.contentTypes.includes(GP.type)) return "attachmentTypeNotAllowed";
        if (GP.size < 1) return "invalid";
        if (GP.size > JP.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function Xs(PP, JP) {
      const RP = new Set,
        AP = new Set;
      return await Promise.all(PP.map((async PP => {
        const fP = JP[PP.index];
        void 0 === fP || AP.has(PP.index) || (AP.add(PP.index), await async function(PP, JP) {
          try {
            const RP = await fetch(PP.uploadUrl, {
                method: "PUT",
                headers: PP.headers,
                body: JP,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, Ps.y)(uf.o + (0, uf.r)(JP.size))
              }),
              AP = RP.ok || 412 === RP.status;
            return AP || console.warn(`A player report attachment's upload was answered ${RP.status}`), AP
          } catch (RP) {
            return console.warn("A player report attachment didn't upload", RP instanceof Error ? RP.name : ""), !1
          }
        }(PP, fP) && RP.add(PP.index))
      }))), JP.flatMap(((PP, JP) => RP.has(JP) ? [] : [JP]))
    }

    function os(PP) {
      if (!(PP instanceof EP.d)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === PP.httpCode) {
        const JP = PP.responseBody,
          RP = function(PP) {
            return "string" === typeof PP && Ef.includes(PP)
          }(null === JP || void 0 === JP ? void 0 : JP.reason) ? JP.reason : "invalid";
        return "disabled" === RP ? (function() {
          const PP = Ys();
          Ds = !0, PP && is()
        }(), {
          ok: !1,
          reason: RP
        }) : "rateLimited" === RP ? {
          ok: !1,
          reason: RP
        } : {
          ok: !1,
          reason: "refused",
          refusal: RP
        }
      }
      return 429 === PP.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === PP.httpCode || 400 === PP.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function Ns(PP) {
      return (0, oP.postJsonWithMetricsCookiesAndJsonResponse)(`${bJ.clientSideServerUrls.indexUrl}/index/player-report/submit`, PP, {
        retries: 0
      })
    }
    async function cs(PP) {
      try {
        if (!1 === ns || Ds) return {
          ok: !1,
          reason: "disabled"
        };
        const RP = {
            ...PP,
            text: PP.text.trim(),
            files: [...PP.files]
          },
          AP = rs(RP, Os());
        if (null !== AP) return {
          ok: !1,
          reason: "refused",
          refusal: AP
        };
        const fP = RP.files.map((PP => ({
            contentType: PP.type,
            byteLength: PP.size
          }))),
          sP = await Ls(RP.game).catch((PP => (console.warn("A player report's context couldn't be read", PP), {}))),
          SP = {
            kind: RP.kind,
            category: RP.category,
            text: RP.text,
            attachments: fP,
            context: sP
          };
        let GP;
        void 0 !== RP.severity && (SP.severity = RP.severity);
        try {
          GP = await async function(PP) {
            const JP = ss(PP);
            try {
              return await Ns(JP)
            } catch (RP) {
              const AP = ss(PP, 0);
              if (!(RP instanceof EP.d) || 413 !== RP.httpCode || JSON.stringify(AP) === JSON.stringify(JP)) throw RP;
              return await Ns(AP)
            }
          }(SP)
        } catch (JP) {
          return os(JP)
        }
        const lP = !0 === GP.attachmentsRefused,
          wP = lP ? [] : await Xs(Array.isArray(GP.uploads) ? GP.uploads : [], RP.files);
        return {
          ok: !0,
          reportId: String(GP.reportId),
          attachmentsFailed: wP.length,
          attachmentsRefused: lP
        }
      } catch (RP) {
        return console.warn("A player report couldn't be sent", RP instanceof Error ? RP.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var Fs = RP(4538);
    const ks = {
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
    let qs = ks,
      es = null,
      ds = 0;

    function Ks() {
      var PP;
      const JP = oP.userContextManager.peekCurrentUserContextOwner();
      return null === JP ? null : null !== (PP = JP.signedInAccountId()) && void 0 !== PP ? PP : "guest"
    }

    function Bs(PP, JP) {
      return PP.kind === JP.kind && PP.categories.bug === JP.categories.bug && PP.categories.feedback === JP.categories.feedback && PP.severities.bug === JP.severities.bug && PP.severities.feedback === JP.severities.feedback && PP.text === JP.text && PP.game === JP.game
    }

    function Qs() {
      const PP = Ks();
      return null !== PP && null !== es && PP !== es && Ms(), {
        opened: qs,
        owner: null !== PP && void 0 !== PP ? PP : es,
        confirmedSends: ds
      }
    }

    function Cs(PP, JP) {
      qs = function(PP) {
        let {
          categories: JP,
          text: RP,
          game: AP
        } = PP;
        return null === JP.bug && null === JP.feedback && "" === RP && "" === AP
      }(PP) ? ks : PP, es = null !== JP && void 0 !== JP ? JP : Ks()
    }

    function Ms() {
      qs = ks, es = null
    }
    const Us = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      ts = {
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
      bs = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      Vs = {
        minor: "feedback:severityMinor",
        moderate: "feedback:severityModerate",
        urgent: "feedback:severityUrgent"
      },
      Es = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      us = 1048576;

    function PS(PP) {
      return PP.contentTypes.some((PP => PP.startsWith("video/")))
    }

    function JS(PP) {
      return {
        min: String(PP.minTextLength),
        max: String(PP.maxFiles),
        size: String(Math.floor(PP.maxFileBytes / us))
      }
    }
    const RS = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function AS(PP, JP) {
      return "attachmentTypeNotAllowed" !== PP || PS(JP) ? RS[PP] : "feedback:fileTypeImages"
    }
    var fS = RP(5286);
    const sS = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function SS(PP) {
      var JP;
      const RP = null === (JP = /\.([a-z0-9]+)$/i.exec(PP.name)) || void 0 === JP ? void 0 : JP[1].toLowerCase(),
        AP = "" === PP.type && void 0 !== RP ? sS[RP] : void 0;
      return void 0 === AP ? PP : new File([PP], PP.name, {
        type: AP,
        lastModified: PP.lastModified
      })
    }

    function GS(PP, JP) {
      return PP.contentTypes.some((PP => PP === JP))
    }

    function lS(PP) {
      let {
        files: JP,
        onChange: RP,
        limits: fP,
        disabled: sP
      } = PP;
      const {
        t: SP
      } = (0, lP.A)(), wP = (0, AP.useRef)(null), [gP, vP] = (0, AP.useState)(null), yP = JS(fP);
      return (0, jP.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, jP.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, jP.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [PS(fP) && SP("feedback:attachHintClips", yP), !PS(fP) && SP("feedback:attachHintImages", yP)]
          }), (0, jP.jsx)("input", {
            ref: wP,
            type: "file",
            accept: fP.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: PP => {
              var AP;
              const sP = Array.from(null !== (AP = PP.target.files) && void 0 !== AP ? AP : []);
              PP.target.value = "";
              const SP = function(PP, JP, RP) {
                const AP = [...PP];
                let fP = null;
                for (const sP of JP.map(SS)) {
                  let PP = null;
                  GS(RP, sP.type) ? 0 === sP.size ? PP = "invalid" : sP.size > RP.maxFileBytes ? PP = "attachmentTooLarge" : AP.length >= RP.maxFiles && (PP = "tooManyAttachments") : PP = "attachmentTypeNotAllowed", null === PP ? AP.push(sP) : fP ??= PP
                }
                return {
                  files: AP,
                  refusal: fP
                }
              }(JP, sP, fP);
              vP(SP.refusal), RP(SP.files)
            }
          }), (0, jP.jsx)(IP.c, {
            className: "PlayerFeedbackAttachButton",
            disabled: sP || JP.length >= fP.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, fS.f)(wP.current)
            },
            children: SP("feedback:attach")
          })]
        }), JP.length > 0 && (0, jP.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: JP.map(((PP, AP) => {
            return (0, jP.jsxs)("li", {
              className: "PlayerFeedbackFile",
              children: [(0, jP.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: PP.name
              }), (0, jP.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (fP = PP.size, fP >= us ? `${(fP/us).toFixed(1)} MB` : `${Math.max(1,Math.round(fP/1024))} KB`)
              }), (0, jP.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": SP("feedback:removeFile", {
                  name: PP.name
                }),
                onClick: () => {
                  vP(null), RP(JP.filter(((PP, JP) => JP !== AP)))
                },
                children: (0, jP.jsx)(GP.b, {
                  name: "xmark"
                })
              })]
            }, `${AP}:${PP.name}`);
            var fP
          }))
        }), null !== gP && (0, jP.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: SP(AS(gP, fP), yP)
        })]
      })
    }

    function wS(PP, JP) {
      return PP.attachmentsRefused && JP > 0 ? "feedback:sentWithoutAttachments" : PP.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : "feedback:sent"
    }

    function IS(PP) {
      let {
        shown: JP,
        onSent: RP
      } = PP;
      const {
        t: fP
      } = (0, lP.A)(), {
        gameState: sP
      } = (0, WP.q)(["gameState"]), SP = Os(), [GP] = (0, AP.useState)(Qs), {
        opened: wP
      } = GP, [gP, vP] = (0, AP.useState)(wP.kind), [yP, zP] = (0, AP.useState)(wP.categories), [pP, xP] = (0, AP.useState)(wP.severities), [LP, HP] = (0, AP.useState)(wP.text), [ZP, DP] = (0, AP.useState)(wP.game), [TP, hP] = (0, AP.useState)([]), [YP, iP] = (0, AP.useState)(!1), [mP, OP] = (0, AP.useState)(null), [rP, XP] = (0, AP.useState)(0), oP = (0, AP.useRef)(!0), NP = (0, AP.useRef)(JP);
      NP.current = JP;
      const cP = (0, AP.useRef)(!1),
        FP = (0, AP.useRef)(wP);
      FP.current = {
        kind: gP,
        categories: yP,
        severities: pP,
        text: LP,
        game: ZP
      }, (0, AP.useEffect)((() => () => {
        oP.current = !1, cP.current || function(PP, JP) {
          JP.confirmedSends !== ds && Bs(PP, JP.opened) || Cs(PP, JP.owner)
        }(FP.current, GP)
      }), [GP]);
      const kP = "bug" === gP,
        qP = yP[gP],
        eP = pP[gP],
        dP = LP.trim(),
        KP = dP.length >= SP.minTextLength,
        BP = null !== qP && KP && !YP,
        QP = "inGame" !== sP,
        CP = !(0, nP.isMobileApp)(),
        MP = JS(SP),
        UP = async () => {
          if (null === qP || !BP) return;
          iP(!0), OP(null);
          const PP = ZP.trim(),
            JP = {
              kind: gP,
              category: qP,
              ...null === eP ? {} : {
                severity: eP
              },
              text: dP,
              files: TP,
              ...QP && "" !== PP ? {
                game: PP
              } : {}
            },
            AP = FP.current;
          let fP;
          cP.current = !0, Cs(AP, GP.owner);
          try {
            fP = await cs(JP)
          } catch (lP) {
            console.warn("The feedback form's report threw", lP), fP = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === fP.ok) return ds++, Bs(qs, AP) && Ms(), XR.i.showMessage({
            translationKey: wS(fP, TP.length)
          }), void RP();
          if (!oP.current || !NP.current) {
            const PP = "disabled" === fP.reason ? "feedback:disabled" : function(PP) {
              const JP = Ks();
              return Bs(qs, PP) && (null === JP || null === es || JP === es)
            }(AP) ? "feedback:failedKept" : "feedback:failed";
            XR.i.showMessage({
              translationKey: PP
            })
          }
          if (!oP.current) return;
          const sP = function(PP, JP) {
            switch (PP.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return AS(PP.refusal, JP);
              default:
                return "feedback:failed"
            }
          }(fP, SP);
          cP.current = !1, iP(!1), OP(sP)
        }, tP = kP ? Qf.map((PP => ({
          value: PP,
          label: fP(ts[PP])
        }))) : Cf.map((PP => ({
          value: PP,
          label: fP(bs[PP])
        })));
      return (0, jP.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, jP.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: YP,
          children: (0, jP.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, jP.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, jP.jsx)(Fs.b, {
                className: "PlayerFeedbackKind",
                ariaLabel: fP("feedback:title"),
                options: Bf.map((PP => ({
                  value: PP,
                  label: fP(Us[PP])
                }))),
                value: gP,
                onChange: vP
              })
            }), (0, jP.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, jP.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: fP("feedback:type")
              }), (0, jP.jsx)(yR.c, {
                options: tP,
                value: null !== qP && void 0 !== qP ? qP : "",
                placeholder: fP("feedback:chooseType"),
                disabled: YP,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: PP => {
                  if (kP && "social" === PP.value) return XP(rP + 1), void
                  function(PP) {
                    "inGame" === PP ? (WP.e.set({
                      openEverythingMenuName: EJ.r.LOBBY_LEADERBOARD
                    }), XR.i.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : nP.featureFlags.useSocialFeatures ? (WP.e.set({
                      openEverythingMenuName: EJ.r.SOCIAL
                    }), XR.i.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : XR.i.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(sP);
                  zP(kP ? {
                    ...yP,
                    bug: PP.value
                  } : {
                    ...yP,
                    feedback: PP.value
                  })
                }
              }, `${gP}-${rP}`)]
            }), (0, jP.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, jP.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: fP("feedback:howBad")
              }), (0, jP.jsx)(Fs.b, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: fP("feedback:howBad"),
                options: Uf.map((PP => ({
                  value: PP,
                  label: fP(Vs[PP])
                }))),
                value: eP,
                onChange: PP => {
                  xP({
                    ...pP,
                    [gP]: PP
                  })
                }
              })]
            }), QP && (0, jP.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, jP.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: fP("general:game")
              }), (0, jP.jsx)(aP.b, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: wP.game,
                placeholderText: fP("feedback:gamePlaceholder"),
                ariaLabel: fP("feedback:gamePlaceholder"),
                onValueChange: DP
              })]
            }), (0, jP.jsx)(aP.b, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: SP.maxTextLength,
              defaultValue: wP.text,
              placeholderText: fP(Es[gP]),
              ariaLabel: fP(Es[gP]),
              onValueChange: HP
            }), (0, jP.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, jP.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!KP && fP("feedback:tooShort", MP), KP && null === qP && fP("feedback:chooseTypeToSend")]
              }), (0, jP.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${LP.length} / ${SP.maxTextLength}`
              })]
            }), CP && (0, jP.jsx)(lS, {
              files: TP,
              onChange: hP,
              limits: SP,
              disabled: YP
            }), kP && (0, jP.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: fP("feedback:playerReportNote")
            })]
          })
        }), null !== mP && (0, jP.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: fP(mP, MP)
        }), (0, jP.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, jP.jsx)(IP.c, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              UP()
            },
            disabled: !BP,
            loading: YP,
            children: fP("feedback:send")
          })
        })]
      })
    }

    function gS(PP) {
      let {
        showing: JP
      } = PP;
      const [RP, fP] = (0, AP.useState)(0);
      return (0, AP.useEffect)((() => {
        JP && function() {
          try {
            Kf = df()
          } catch (PP) {
            Kf = null, console.warn("The player report's viewport wasn't read", PP)
          }
        }()
      }), [JP]), (0, jP.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, jP.jsx)(IS, {
          shown: JP,
          onSent: () => {
            fP((PP => PP + 1))
          }
        }, RP)
      })
    }

    function jS() {
      const [PP, JP] = (0, AP.useState)(Ws);
      return (0, AP.useEffect)((() => {
        const PP = () => {
          JP(Ws())
        };
        return PP(), RP = PP, as.add(RP), () => {
          as.delete(RP)
        };
        var RP
      }), []), PP
    }
    const vS = (0, AP.lazy)((() => RP.e(348).then((() => RP(45567))).then((PP => ({
        default: PP.BloxdInformation
      }))))),
      yS = (0, AP.lazy)(nf);

    function zS(PP) {
      return PP ? "general" : "account"
    }
    const pS = new Map,
      xS = (0, AP.memo)((function(PP) {
        let {
          show: JP,
          setBeforeResumeCallback: RP
        } = PP;
        (0, ZP.d)();
        const {
          gameState: fP,
          openSettingsCategory: sP
        } = (0, WP.q)(["gameState", "openSettingsCategory"]), {
          userContext: SP
        } = (0, LP.e)(), {
          t: wP
        } = (0, lP.A)(), gP = (0, xP.c)(), vP = jS(), yP = (0, HP.j)("minChunkAddDist"), zP = "inGame" === fP, [aP, YP] = (0, AP.useState)(zS(zP)), [iP, mP] = (0, AP.useState)(null), [rP, oP] = (0, AP.useState)([]), NP = (0, AP.useRef)(function() {
          const PP = new Date,
            JP = 6 * (PP.getMonth() + PP.getDate()) % EJ.D.length;
          return [...EJ.D, ...EJ.D].slice(JP, JP + 6)
        }()), cP = (0, AP.useRef)(null), FP = (0, AP.useRef)(null), kP = (0, hR.l)(gf.i, (0, gf.d)()), qP = Object.keys(Zf.d).filter((PP => {
          switch (PP) {
            case "replayViewer":
              return zP;
            case "developerTools":
              return SP.playerHasRank("developer") || !1;
            case "texturePack":
              return nP.featureFlags.settings.canChangeTexturePack;
            case "xy":
              return nP.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return nP.featureFlags.useSocialFeatures || null !== SP.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== XP.siteUsed;
            case "controller":
              return nP.featureFlags.useControllerSupport && (kP || "controller" === aP);
            case "feedback":
              return vP;
            default:
              return !0
          }
        }));
        (0, hR.h)("toggleFullCoordinateOverlay", (() => {
          const PP = wA("showCoordinates") && wA("showChunkCoordinates") && wA("showFPS");
          vA("showCoordinates", !PP), vA("showChunkCoordinates", !PP), vA("showFPS", !PP), gP()
        })), (0, hR.h)("updatedChunkLoadDist", (() => {
          gP()
        })), (0, AP.useEffect)((() => {
          if (mP(null), null === WP.e.get("openSettingsCategory")) {
            const PP = (0, Tf.m)() ? pS.get(zP) : void 0;
            YP(PP && qP.includes(PP) ? PP : zS(zP))
          }
        }), [JP]), (0, AP.useEffect)((() => {
          if (JP && FP.current) return function(PP) {
            if (Yf) return () => {};
            let JP = null,
              RP = null;
            const AP = () => {
                var PP;
                null !== RP && (clearTimeout(RP), RP = null), null === (PP = JP) || void 0 === PP || PP.disconnect(), JP = null
              },
              fP = () => {
                const JP = rf(PP);
                null !== JP && (Yf = !0, AP(), (0, BJ.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: Ff(window.location.hostname, Nf(JP))
                }))
              };
            return RP = setTimeout((() => {
              RP = null, fP(), Yf || (JP = new MutationObserver(fP), JP.observe(PP, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), AP
          }(FP.current)
        }), [JP]), (0, AP.useEffect)((() => {
          null !== sP && (YP(sP), pS.set(zP, sP), WP.e.set({
            openSettingsCategory: null
          }))
        }), [sP, zP]), (0, AP.useLayoutEffect)((() => {
          cP.current && (cP.current.scrollTop = 0)
        }), [aP, JP]), (0, AP.useEffect)((() => {
          "updateLog" === aP && (0, hP.e)().then(oP)
        }), [aP]), (0, AP.useEffect)((() => {
          if ((0, VR.J)(yP)) return;
          const [PP, JP] = (0, sA.f)(), [RP, AP] = (0, BR.g)(yP), fP = (0, fA.e)(yP[0], PP, RP), sP = (0, fA.e)(yP[1], JP, AP);
          DP.gameBridge.send("setChunkAddDistance", {
            horizontal: fP,
            vertical: sP
          })
        }), [yP]);
        const eP = (0, AP.useCallback)((async () => {
          iP && (await iP(), mP(null))
        }), [iP]);

        function dP() {
          WP.e.set({
            openEverythingMenuName: null
          })
        }
        return (0, AP.useEffect)((() => {
          RP((() => eP))
        }), [eP, RP]), (0, jP.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: JP ? {} : {
            display: "none"
          },
          children: [(0, jP.jsx)(pP, {
            columnRef: FP,
            shown: JP,
            items: qP.map((PP => {
              const JP = Zf.d[PP].icon;
              return {
                id: PP,
                faIcon: "string" === typeof JP ? JP : void 0,
                iconElement: "string" === typeof JP ? void 0 : (0, jP.jsx)(JP, {}),
                title: wP(Zf.d[PP].displayName),
                redDot: !1
              }
            })),
            selectedItemId: aP,
            onClick: PP => {
              !async function(PP) {
                await eP(), YP(PP), pS.set(zP, PP)
              }(PP)
            }
          }), (0, jP.jsxs)("div", {
            ref: cP,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === aP && (0, jP.jsx)(gR, {
              showing: JP,
              inGame: zP
            }), "general" === aP && (0, jP.jsx)(nR, {
              inGame: zP
            }), "audio" === aP && (0, jP.jsx)(DR, {}), "notifications" === aP && (0, jP.jsx)(KR, {}), "graphics" === aP && (0, jP.jsx)(DA, {
              minChunkAddDist: null !== yP && void 0 !== yP ? yP : [2, 2],
              getValue: wA,
              onChange: vA,
              setApplySettingsCallback: mP
            }), "controls" === aP && (0, jP.jsx)(TA.f, {}), "crosshair" === aP && (0, jP.jsx)(wf, {
              showing: JP
            }), "controller" === aP && nP.featureFlags.useControllerSupport && (0, jP.jsx)(If.c, {}), nP.featureFlags.settings.canChangeTexturePack && "texturePack" === aP && (0, jP.jsx)(jf.c, {
              setApplySettingsCallback: mP
            }), nP.featureFlags.settings.canUseShaderPacks && "xy" === aP && (0, jP.jsx)(AP.Suspense, {
              fallback: null,
              children: (0, jP.jsx)(yS, {
                setApplySettingsCallback: mP
              })
            }), "updateLog" === aP && (0, jP.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, jP.jsx)("div", {
                className: "UpdateLogsContainer",
                children: rP.map(((PP, JP) => (0, jP.jsx)(TP.c, {
                  updateLog: PP,
                  index: JP,
                  close: dP
                }, JP)))
              })
            }), "information" === aP && (0, jP.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, jP.jsx)(AP.Suspense, {
                fallback: null,
                children: (0, jP.jsx)(vS, {})
              })
            }), "alternativeDomains" === aP && (0, jP.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, jP.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: wP("settingsMenu:unblockedDomainsDescription")
              }), (0, jP.jsx)("div", {
                className: "AlternativeDomainsList",
                children: NP.current.map((PP => (0, jP.jsxs)(IP.c, {
                  onClick: () => {
                    window.open(`https://${PP}`)
                  },
                  children: [(0, jP.jsx)(GP.b, {
                    name: "arrow-up-right-from-square"
                  }), " ", PP]
                }, PP)))
              })]
            }), "replayViewer" === aP && (0, jP.jsx)(Hf, {}), "developerTools" === aP && (0, jP.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, jP.jsx)(OP, {
                setApplySettingsCallback: mP
              })
            }), "feedback" === aP && (0, jP.jsx)(gS, {
              showing: JP
            }), null !== iP && (0, jP.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, jP.jsx)(IP.c, {
                className: "SettingsMenuRightFooterButton",
                onClick: eP,
                children: wP("general:apply")
              })
            })]
          })]
        })
      }));
    var LS = RP(4402),
      HS = RP(1930),
      ZS = RP(2942),
      nS = RP(5927);
    const DS = (0, AP.lazy)((() => Promise.resolve().then((() => RP(6354))).then((PP => (PP.needGameClientAfterPaint(), (0, LS.e)((PP => PP.loadCharacterCustomisationUI()), (PP => PP.CharacterCustomisationUI))))))),
      TS = "openCustomisationTab";

    function hS(PP) {
      var JP, RP, fP;
      let {
        show: sP
      } = PP;
      const {
        userContext: SP
      } = (0, LP.e)(), GP = (0, lJ.usePurchasesAllowed)(), lP = (0, AP.useRef)(null);
      var wP, IP;
      SP !== oP.NULL_USER_CONTEXT && (null === (JP = lP.current) || void 0 === JP ? void 0 : JP.whamm) !== SP.whamm && (lP.current = {
        whamm: SP.whamm,
        mountKey: (null !== (wP = null === (IP = lP.current) || void 0 === IP ? void 0 : IP.mountKey) && void 0 !== wP ? wP : -1) + 1
      });
      const [gP, vP] = (0, AP.useState)("characters"), [yP, zP] = (0, AP.useState)({
        tab: "characters",
        seq: 0
      }), xP = PP => {
        zP((JP => ({
          tab: PP,
          seq: JP.seq + 1
        })))
      };
      (0, hR.h)(TS, xP);
      const HP = null !== (0, HS.l)(Date.now()),
        ZP = SP.getOwnedCosmeticPacks(),
        nP = EJ._b.filter((PP => "pet" === PP || "aura" === PP || "hands" === PP || "walk" === PP ? HP || (0, ZS.q)(PP).some((JP => JP !== `${PP}_none` && (0, ZS.L)(PP, JP, ZP))) : "cape" !== PP && "nameColour" !== PP || ((0, MP.b)(SP.getPlayerRanks()) || GP || "cape" === PP && (0, ZS.q)(PP).some((JP => !(0, ZS.y)(PP, JP) && (0, ZS.L)(PP, JP, ZP)))))).join(),
        DP = (0, AP.useMemo)((() => nP.split(",")), [nP]);
      if (!sP) return null;
      const TP = DP.map((PP => ({
        id: PP,
        faIcon: EJ.K[PP],
        title: EJ.O[PP],
        redDot: !1
      })));
      return (0, jP.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, jP.jsx)(pP, {
          items: TP,
          selectedItemId: gP,
          onClick: PP => {
            xP(PP)
          }
        }), (0, jP.jsx)("div", {
          className: "MenuBody",
          children: (0, jP.jsx)(AP.Suspense, {
            fallback: (0, jP.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, jP.jsx)(YP.b, {})
            }),
            children: (0, jP.jsx)(DS, {
              sections: DP,
              jump: yP,
              onSectionShown: vP,
              noWebGlFallback: YS
            }, null !== (RP = null === (fP = lP.current) || void 0 === fP ? void 0 : fP.mountKey) && void 0 !== RP ? RP : 0)
          })
        })]
      })
    }

    function aS() {
      const {
        t: PP
      } = (0, lP.A)();
      return (0, jP.jsx)("div", {
        className: "CharacterCustomisationNoWebGl SmallTextBold",
        children: PP((0, nS.e)((0, nS.d)()))
      })
    }
    const YS = (0, jP.jsx)(aS, {});
    var iS = RP(1814),
      WS = RP(1817),
      mS = RP(37095),
      OS = RP(6166),
      rS = RP(5584),
      XS = RP(5670),
      oS = RP(11119),
      NS = RP(37100),
      cS = RP(37110),
      FS = RP(2537),
      kS = RP(6957);

    function qS(PP) {
      let {
        item: JP,
        size: RP
      } = PP;
      const {
        image: AP,
        schematicId: fP,
        imageColour: sP
      } = JP;
      if (fP) return (0, jP.jsx)("div", {
        className: "ShopSchematic",
        style: RP && {
          width: `${RP.width}rem`,
          height: `${RP.height}rem`
        },
        children: (0, jP.jsx)(kS.e, {
          game: {
            schematicId: fP
          }
        })
      });
      var SP, lP, wP;
      if ((0, FS.h)(AP)) return RP ? (0, jP.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${RP.width}rem`,
          height: "0",
          minHeight: `${RP.height}rem`
        },
        children: (0, jP.jsx)(FS.d, {
          itemName: AP,
          amount: null !== (SP = JP.amount) && void 0 !== SP ? SP : 0,
          amountFontSize: RP.height / 4 + "rem",
          enchantmentTier: null === (lP = JP.enchant) || void 0 === lP ? void 0 : lP.tier
        })
      }) : (0, jP.jsx)(FS.d, {
        itemName: AP,
        amount: 0,
        enchantmentTier: null === (wP = JP.enchant) || void 0 === wP ? void 0 : wP.tier
      });
      const IP = AP.slice(-4);
      return ".jpg" === IP || ".png" === IP ? (0, jP.jsx)(eS, {
        image: AP,
        width: null === RP || void 0 === RP ? void 0 : RP.width
      }) : (0, jP.jsx)(GP.b, {
        name: AP,
        className: "SelectedItemImage",
        style: {
          color: sP
        }
      })
    }

    function eS(PP) {
      let {
        image: JP,
        width: RP
      } = PP;
      const {
        gameNameWithVariation: AP
      } = (0, pR.l)("connectedGame"), fP = JP.endsWith(".jpg");
      return (0, jP.jsx)("img", {
        className: SP()({
          ShopPixelImage: !fP
        }),
        style: void 0 === RP ? void 0 : {
          width: `${fP?1.6*RP:RP}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,CP.ec)(AP)}/${JP}`,
        alt: JP,
        draggable: !1
      })
    }
    var dS = RP(2359),
      KS = RP(37115),
      BS = RP(1500),
      QS = RP(2064),
      CS = RP(11198),
      MS = RP(3892),
      US = RP(3894),
      tS = RP(37118);
    const bS = [{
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

    function VS(PP) {
      for (const {
          threshold: JP,
          suffix: RP
        }
        of bS)
        if (PP >= JP) {
          const AP = PP / JP;
          return AP >= 100 ? `${Math.floor(AP)}${RP}` : AP >= 10 ? `${AP.toFixed(1).replace(/\.0$/,"")}${RP}` : `${AP.toFixed(2).replace(/\.?0+$/,"")}${RP}`
        } return String(PP)
    }
    const ES = {
        normal: "0.8em",
        big: "1em"
      },
      uS = (0, AP.memo)((function(PP) {
        let {
          item: JP,
          amount: RP = 0,
          size: AP = "normal",
          tier: fP = null
        } = PP;
        return (0, jP.jsx)("div", {
          className: SP()("SmpSlot", `SmpSlot-${AP}`),
          children: JP && (0, jP.jsx)(FS.d, {
            itemName: JP,
            amount: RP > 1 ? RP : 0,
            amountFontSize: ES[AP],
            enchantmentTier: fP
          })
        })
      }));

    function PG(PP) {
      let {
        amount: JP,
        exact: RP = !1,
        className: AP
      } = PP;
      return (0, jP.jsxs)("span", {
        className: SP()("SmpGold", AP),
        children: [(0, jP.jsx)("span", {
          className: "SmpCoin",
          children: (0, jP.jsx)(FS.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), RP ? JP.toLocaleString("en-US") : VS(JP)]
      })
    }

    function JG(PP) {
      let {
        count: JP = 5,
        grid: RP = !1
      } = PP;
      return (0, jP.jsx)("div", {
        className: RP ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: JP
        }, ((PP, JP) => (0, jP.jsxs)("div", {
          className: SP()(RP ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, jP.jsx)("div", {
            className: SP()("SmpSlot", RP ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, jP.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, jP.jsx)("b", {}), (0, jP.jsx)("small", {})]
          }), (0, jP.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, JP)))
      })
    }

    function RG(PP) {
      let {
        title: JP,
        children: RP
      } = PP;
      return (0, jP.jsxs)("div", {
        className: "SmpEmpty",
        children: [(0, jP.jsx)("b", {
          children: JP
        }), RP && (0, jP.jsx)("small", {
          children: RP
        })]
      })
    }

    function AG(PP) {
      let {
        entry: JP
      } = PP;
      return (0, jP.jsx)(RG, {
        title: (0, jP.jsx)(dS.d, {
          text: JP.item.customTitle
        }),
        children: (0, jP.jsx)(dS.d, {
          text: JP.item.description
        })
      })
    }

    function fG(PP) {
      return (0, jP.jsx)(Fs.b, {
        ...PP,
        className: SP()("SmpChoice", PP.className),
        reselectable: !0
      })
    }

    function sG() {
      return (0, jP.jsx)("span", {
        className: "SmpLoader",
        children: (0, jP.jsx)(YP.b, {})
      })
    }

    function SG(PP) {
      let {
        value: JP,
        onChange: RP,
        min: fP = 1,
        max: sP,
        step: SP = 1,
        label: GP
      } = PP;
      const lP = (0, AP.useRef)(null),
        wP = (0, AP.useRef)(JP);
      wP.current = JP;
      const [IP, gP] = (0, AP.useState)(null), vP = PP => Math.max(fP, Math.min(sP, Math.floor(PP))), yP = PP => {
        const JP = wP.current,
          AP = "function" === typeof SP ? SP(JP, PP) : SP,
          fP = vP(JP + AP * PP);
        wP.current = fP, RP(fP)
      };
      (0, AP.useEffect)((() => {
        if (null === IP) return;
        let PP;
        const JP = () => {
            gP(null)
          },
          RP = setTimeout((() => {
            PP = setInterval((() => {
              yP(IP);
              const PP = wP.current;
              (IP > 0 ? PP >= sP : PP <= fP) && JP()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", JP), window.addEventListener("pointercancel", JP), window.addEventListener("blur", JP), () => {
          clearTimeout(RP), clearInterval(PP), window.removeEventListener("pointerup", JP), window.removeEventListener("pointercancel", JP), window.removeEventListener("blur", JP)
        }
      }), [IP]), (0, AP.useEffect)((() => {
        const PP = lP.current;
        PP && document.activeElement !== PP && PP.value !== String(JP) && (PP.value = String(JP))
      }), [JP]), (0, AP.useEffect)((() => {
        const PP = lP.current;
        if (!PP) return;
        const JP = () => {
          PP.value = String(wP.current)
        };
        return PP.addEventListener("blur", JP), () => {
          PP.removeEventListener("blur", JP)
        }
      }), []);
      const zP = PP => (0, jP.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${PP>0?"More":"Less"} ${GP}`,
        disabled: PP > 0 ? JP >= sP : JP <= fP,
        onPointerDown: JP => {
          0 === JP.button && (yP(PP), gP(PP))
        },
        onKeyDown: JP => {
          "Enter" !== JP.key && " " !== JP.key || yP(PP)
        },
        onContextMenu: PP => {
          PP.preventDefault()
        },
        children: PP > 0 ? "+" : "\u2212"
      });
      return (0, jP.jsxs)("div", {
        className: "SmpStepper",
        children: [zP(-1), (0, jP.jsx)(aP.b, {
          className: "SmpStepperInput",
          domRef: lP,
          defaultValue: String(JP),
          ariaLabel: GP,
          type: "text",
          blurOnEnter: !0,
          onValueChange: PP => {
            const JP = PP.replace(/[^\d]/g, "");
            lP.current && JP !== PP && (lP.current.value = JP), "" !== JP && RP(vP(Number(JP)))
          }
        }), zP(1)]
      })
    }

    function GG(PP) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, PP))) - 1))
    }
    var lG = RP(37124),
      wG = RP(795);
    const IG = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    wG.t, CP.id.length;
    new Map;
    var gG = RP(5441);

    function jG(PP, JP) {
      var RP;
      return JP && (null === (RP = PP[JP]) || void 0 === RP ? void 0 : RP.smp) || null
    }

    function vG(PP, JP) {
      const RP = [];
      for (const fP of (0, tS.l)(PP)) {
        var AP;
        const sP = PP[fP];
        (null === (AP = sP.smp) || void 0 === AP ? void 0 : AP.kind) === JP && RP.push({
          key: fP,
          item: sP,
          meta: sP.smp
        })
      }
      return RP
    }

    function yG(PP, JP) {
      var RP;
      return null !== (RP = vG(PP, JP)[0]) && void 0 !== RP ? RP : null
    }
    const zG = "50% 0% 50% 0%",
      pG = [{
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

    function xG(PP) {
      const JP = PP - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: RP,
          suffix: AP
        }
        of pG)
        if (JP >= RP) return `${Math.floor(JP/RP)}${AP}`;
      return "<1s"
    }

    function LG(PP) {
      const JP = PP.map(oS.f),
        RP = [];
      return JP.forEach(((PP, AP) => {
        const fP = function(PP) {
            const JP = PP.match(/\d+/);
            return JP ? Number(JP[0]) : 0
          }(PP),
          sP = AP === JP.length - 1;
        (sP || 1 === fP || 10 === fP || 100 === fP) && RP.push({
          label: PP,
          quantity: fP,
          isAll: sP
        })
      })), RP
    }
    let HG = null;

    function ZG(PP, JP) {
      const RP = JP.trim().toLowerCase();
      if (!RP) return [];
      const AP = PP => {
          if (PP === RP) return 0;
          if (PP.startsWith(RP)) return 1;
          const JP = PP.indexOf(RP);
          return -1 === JP ? -1 : 2 + JP
        },
        fP = [];
      for (const GP of PP) {
        const PP = [AP(GP.lowerLabel), AP(GP.lowerName)].filter((PP => -1 !== PP));
        PP.length && fP.push({
          item: GP,
          rank: Math.min(...PP)
        })
      }
      if (fP.length > 0) return fP.sort(((PP, JP) => PP.rank - JP.rank)).map((PP => PP.item));
      const sP = [...RP],
        SP = PP => {
          let JP = 0;
          for (const RP of sP) {
            if (JP = PP.indexOf(RP, JP), -1 === JP) return !1;
            JP++
          }
          return !0
        };
      return PP.filter((PP => SP(PP.lowerLabel) || SP(PP.lowerName)))
    }

    function nG(PP, JP) {
      var RP;
      return null !== (RP = null === PP || void 0 === PP ? void 0 : PP[JP]) && void 0 !== RP ? RP : JP
    }

    function DG(PP, JP) {
      const RP = PP.userInput;
      return void 0 !== JP && "dropdown" === (null === RP || void 0 === RP ? void 0 : RP.type) && RP.dropdownOptions.map(oS.f).includes(JP) ? JP : function(PP) {
        const JP = PP.userInput;
        if ("dropdown" !== (null === JP || void 0 === JP ? void 0 : JP.type) || 0 === JP.dropdownOptions.length) return null;
        const RP = JP.dropdownOptions.map(oS.f);
        return JP.initialValue && RP.includes(JP.initialValue) ? JP.initialValue : RP[RP.length - 1]
      }(PP)
    }

    function TG(PP) {
      return void 0 === PP ? "" : JSON.stringify(PP)
    }
    const hG = (0, AP.createContext)(null);

    function aG() {
      return (0, AP.useContext)(hG)
    }
    var YG = RP(4806);
    const iG = (0, AP.memo)((function(PP) {
        let {
          name: JP,
          label: RP,
          onPick: AP
        } = PP;
        return (0, jP.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: RP,
          onClick: () => {
            AP(JP)
          },
          children: [(0, jP.jsx)(uS, {
            item: JP,
            size: "big"
          }), (0, jP.jsx)("span", {
            children: RP
          })]
        })
      })),
      WG = (0, AP.memo)((function(PP) {
        let {
          items: JP,
          query: RP,
          onPick: fP
        } = PP;
        const {
          t: sP
        } = (0, lP.A)(), [SP, GP] = (0, AP.useState)(new Set), wP = (0, AP.useMemo)((() => function(PP) {
          const JP = new Map;
          for (const RP of PP) {
            let PP = JP.get(RP.category);
            PP || (PP = [], JP.set(RP.category, PP)), PP.push(RP)
          }
          return [...IG, "other"].filter((PP => JP.has(PP))).map((PP => ({
            category: PP,
            items: JP.get(PP)
          })))
        }(JP)), [JP]), IP = (0, AP.useMemo)((() => ZG(JP, RP).slice(0, 60)), [JP, RP]);
        return RP.trim() ? 0 === IP.length ? (0, jP.jsx)(RG, {
          title: sP("smpShop:noItemsFound", {
            query: RP.trim()
          }),
          children: sP("smpShop:tryShorterName")
        }) : (0, jP.jsx)(YG.d, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: zG,
          observerUpdateDeps: [RP],
          children: IP.map((PP => (0, jP.jsx)(iG, {
            name: PP.name,
            label: PP.label,
            onPick: fP
          }, PP.name)))
        }) : (0, jP.jsx)(jP.Fragment, {
          children: wP.map((PP => {
            let {
              category: JP,
              items: RP
            } = PP;
            const AP = SP.has(JP) || RP.length <= 48,
              lP = AP ? RP : RP.slice(0, 48);
            return (0, jP.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, jP.jsxs)("h4", {
                children: [sP("other" === JP ? "smpShop:otherItems" : `creativeInventory:${JP}`), !AP && (0, jP.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    GP(new Set([...SP, JP]))
                  },
                  children: sP("smpShop:showAll", {
                    count: RP.length
                  })
                })]
              }), (0, jP.jsx)(YG.d, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: zG,
                observerUpdateDeps: [AP],
                children: lP.map((PP => (0, jP.jsx)(iG, {
                  name: PP.name,
                  label: PP.label,
                  onPick: fP
                }, PP.name)))
              })]
            }, JP)
          }))
        })
      }));

    function mG(PP, JP) {
      const {
        searched: RP,
        shown: fP,
        searchFor: sP,
        loading: SP
      } = function(PP, JP) {
        var RP;
        const fP = aG(),
          [sP, SP] = (0, AP.useState)(void 0),
          GP = (0, AP.useRef)(void 0),
          lP = (0, AP.useRef)(0),
          wP = (0, AP.useRef)(void 0),
          IP = null !== (RP = null === PP || void 0 === PP ? void 0 : PP.meta.item) && void 0 !== RP ? RP : null,
          gP = !!PP && fP.isPending(PP.key);
        (0, AP.useEffect)((() => {
          if (!PP || gP || !JP || void 0 === sP || sP === IP) return;
          const RP = sP === GP.current && fP.gaveUpAt(PP.key) > lP.current && wP.current !== sP;
          (sP !== GP.current || RP) && fP.act(PP.key, null !== sP && void 0 !== sP ? sP : "*", RP) && (RP && (wP.current = sP), GP.current = sP, lP.current = Date.now())
        }), [PP, gP, JP, sP, IP, fP]);
        const jP = (0, AP.useCallback)((PP => {
            GP.current = void 0, wP.current = void 0, SP(PP)
          }), []),
          vP = void 0 !== sP && sP !== IP && (gP || GP.current !== sP);
        return {
          searched: IP,
          shown: vP ? sP : IP,
          searchFor: jP,
          loading: vP || gP || null !== IP && !JP
        }
      }(PP, JP), GP = (0, AP.useMemo)((() => function() {
        var PP;
        let JP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const fP = `${(0,gG.g)()}\x1f${JP.join("\x1e")}\x1f${RP.join("\x1e")}\x1f${JSON.stringify(AP)}`;
        if ((null === (PP = HG) || void 0 === PP ? void 0 : PP.key) === fP) return HG.items;
        const sP = new Set(RP),
          SP = new Set,
          GP = [],
          lP = (PP, JP) => {
            var RP;
            if (!PP || SP.has(PP) || sP.has(PP)) return;
            SP.add(PP);
            const fP = null !== (RP = AP[PP]) && void 0 !== RP ? RP : PP;
            GP.push({
              name: PP,
              label: fP,
              lowerLabel: fP.toLowerCase(),
              lowerName: PP.toLowerCase(),
              category: JP
            })
          };
        for (const IP of (0, lG.creativeItemIds)()) {
          var wP;
          (0, lG.itemIsDisabled)(IP, !0, !0, !1) || (0, lG.showOnlyInCreativeSearch)(IP) || lP((0, gG.f)(IP), null !== (wP = (0, lG.creativeCategoryOf)(IP)) && void 0 !== wP ? wP : "other")
        }
        for (const IP of JP) lP(IP, "other");
        return HG = {
          key: fP,
          items: GP
        }, GP
      }(null === PP || void 0 === PP ? void 0 : PP.meta.extra, null === PP || void 0 === PP ? void 0 : PP.meta.excluded, null === PP || void 0 === PP ? void 0 : PP.meta.names)), [null === PP || void 0 === PP ? void 0 : PP.meta.extra, null === PP || void 0 === PP ? void 0 : PP.meta.excluded, null === PP || void 0 === PP ? void 0 : PP.meta.names]), [lP, wP] = (0, AP.useState)(""), [IP, gP] = (0, AP.useState)(0), [jP, vP] = (0, AP.useState)("recent"), yP = (0, AP.useCallback)((PP => {
        wP(""), gP((PP => PP + 1)), sP(PP)
      }), [sP]), zP = "browse" === jP || "" !== lP.trim();
      return {
        searched: RP,
        shown: fP,
        searchFor: sP,
        loading: SP,
        catalogue: GP,
        names: null === PP || void 0 === PP ? void 0 : PP.meta.names,
        query: lP,
        setQuery: wP,
        searchBoxKey: IP,
        pickItem: yP,
        setView: vP,
        browsing: zP
      }
    }

    function OG(PP) {
      let {
        browser: JP,
        children: RP
      } = PP;
      const {
        t: AP
      } = (0, lP.A)(), fP = aG();
      return (0, jP.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, jP.jsx)("div", {
          className: "SmpSearch",
          children: (0, jP.jsx)(aP.b, {
            className: "SmpSearchInput",
            placeholderText: AP("smpShop:searchPlaceholder"),
            defaultValue: JP.query,
            onValueChange: PP => {
              JP.setQuery(PP), JP.searched && PP.trim() && JP.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const PP = ZG(JP.catalogue, JP.query)[0];
              PP ? JP.pickItem(PP.name) : JP.query.trim() && fP.notify(AP("smpShop:noItemsFound", {
                query: JP.query.trim()
              }))
            }
          }, JP.searchBoxKey)
        }), RP]
      })
    }

    function rG(PP) {
      let {
        browser: JP,
        recentLabel: RP,
        children: AP
      } = PP;
      const {
        t: fP
      } = (0, lP.A)();
      return (0, jP.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, jP.jsx)(fG, {
          options: [{
            value: "recent",
            label: RP
          }, {
            value: "browse",
            label: fP("smpShop:browseItems")
          }],
          value: JP.browsing ? "browse" : "recent",
          onChange: JP.setView,
          ariaLabel: fP("smpShop:show")
        }), !JP.browsing && AP]
      })
    }

    function XG(PP) {
      let {
        item: JP,
        names: RP,
        summary: AP,
        onBack: fP,
        children: sP
      } = PP;
      const {
        t: SP
      } = (0, lP.A)();
      return (0, jP.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, jP.jsx)(IP.b, {
          className: "SmpBackButton",
          onClick: fP,
          children: SP("general:back")
        }), (0, jP.jsx)(uS, {
          item: JP,
          size: "big"
        }), (0, jP.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, jP.jsx)("b", {
            children: nG(RP, JP)
          }), AP && (0, jP.jsx)("small", {
            children: AP
          })]
        }), sP]
      })
    }

    function oG(PP) {
      let {
        browser: JP,
        className: RP,
        action: AP,
        above: fP,
        list: sP,
        summary: GP,
        recentLabel: lP,
        listControls: wP,
        onBack: IP
      } = PP;
      return (0, jP.jsxs)("div", {
        className: SP()("SmpScreen", RP),
        children: [(0, jP.jsx)(OG, {
          browser: JP,
          children: AP
        }), JP.shown && (0, jP.jsx)(XG, {
          item: JP.shown,
          names: JP.names,
          summary: !JP.loading && GP,
          onBack: () => {
            null === IP || void 0 === IP || IP(), JP.searchFor(null)
          },
          children: wP
        }), fP, JP.shown ? sP : (0, jP.jsxs)(jP.Fragment, {
          children: [(0, jP.jsx)(rG, {
            browser: JP,
            recentLabel: lP,
            children: wP
          }), JP.browsing ? (0, jP.jsx)(WG, {
            items: JP.catalogue,
            query: JP.query,
            onPick: JP.pickItem
          }) : sP]
        })]
      })
    }

    function NG(PP, JP) {
      const RP = PP.map((PP => {
        let {
          meta: JP
        } = PP;
        return JP.pricePerItem
      }));
      return "min" === JP ? Math.min(...RP) : Math.max(...RP)
    }
    var cG = RP(8666);
    const FG = (0, AP.memo)((function(PP) {
      var JP;
      const {
        t: RP
      } = (0, lP.A)(), AP = null === PP.seller, fP = PP.quantity * PP.pricePerItem;
      return (0, jP.jsxs)("div", {
        className: PP.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, jP.jsx)(uS, {
          item: PP.item,
          amount: PP.quantity,
          size: PP.grid ? "big" : "normal",
          tier: PP.tier
        }), (0, jP.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, jP.jsx)("b", {
            children: (0, jP.jsx)(dS.d, {
              text: null !== (JP = PP.title) && void 0 !== JP ? JP : `${PP.quantity}x ${PP.item}`
            })
          }), (0, jP.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, jP.jsx)("span", {
              children: AP ? RP("smpShop:you") : (0, jP.jsx)(dS.d, {
                text: [{
                  entityName: PP.seller
                }]
              })
            }), (0, jP.jsx)("span", {
              children: RP("smpShop:timeLeft", {
                time: xG(PP.expiresAt)
              })
            })]
          })]
        }), (0, jP.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, jP.jsx)(PG, {
            amount: PP.pricePerItem
          }), (0, jP.jsx)("small", {
            children: RP("smpShop:each")
          })]
        }), (0, jP.jsx)(IP.c, {
          className: "SmpBuyButton",
          disabled: AP || !PP.canAfford && !PP.busy,
          loading: PP.busy,
          onClick: () => {
            PP.onBuy(PP.itemKey)
          },
          children: AP ? RP("smpShop:yours") : (0, jP.jsx)(PG, {
            amount: fP
          })
        })]
      })
    }));

    function kG(PP) {
      let {
        view: JP,
        onChange: RP
      } = PP;
      const {
        t: AP
      } = (0, lP.A)();
      return (0, jP.jsx)(Fs.b, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: AP("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, jP.jsx)(GP.b, {
            name: "list"
          }),
          ariaLabel: AP("smpShop:listView")
        }, {
          value: "grid",
          label: (0, jP.jsx)(GP.b, {
            name: "grid-2"
          }),
          ariaLabel: AP("smpShop:gridView")
        }],
        value: JP,
        onChange: RP
      })
    }

    function qG(PP) {
      let {
        entries: JP,
        view: RP
      } = PP;
      const {
        t: AP
      } = (0, lP.A)(), fP = aG(), sP = "grid" === RP;
      return (0, jP.jsxs)(jP.Fragment, {
        children: [!sP && (0, jP.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, jP.jsx)("span", {}), (0, jP.jsx)("span", {
            children: AP("smpShop:columnItem")
          }), (0, jP.jsx)("span", {
            children: AP("smpShop:columnPriceEach")
          }), (0, jP.jsx)("span", {
            children: AP("smpShop:columnTotal")
          })]
        }), (0, jP.jsx)(YG.d, {
          lazyLoadedClassName: sP ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: zG,
          observerUpdateDeps: [JP.length],
          children: JP.map((PP => {
            var JP, RP;
            let {
              key: AP,
              item: SP,
              meta: GP
            } = PP;
            const lP = GP.quantity * GP.pricePerItem;
            return (0, jP.jsx)(FG, {
              itemKey: AP,
              item: GP.item,
              title: SP.customTitle,
              quantity: GP.quantity,
              pricePerItem: GP.pricePerItem,
              seller: GP.seller,
              expiresAt: GP.expiresAt,
              tier: null !== (JP = null === (RP = SP.enchant) || void 0 === RP ? void 0 : RP.tier) && void 0 !== JP ? JP : null,
              busy: fP.isPending(AP) || null !== GP.seller && !1 === SP.canBuy,
              canAfford: fP.canAfford(SP, lP),
              grid: sP,
              onBuy: fP.act
            }, AP)
          }))
        }, RP)]
      })
    }
    const eG = [1, 10, 100],
      dG = [1, 10, 100, 999];

    function KG(PP) {
      var JP, RP, fP, sP, wP, gP, vP, yP, zP, pP;
      const {
        t: xP
      } = (0, lP.A)(), LP = aG(), {
        creator: HP,
        mode: ZP
      } = PP, [nP, DP] = (0, AP.useState)(null !== (JP = null === HP || void 0 === HP ? void 0 : HP.meta.item) && void 0 !== JP ? JP : null), [TP, hP] = (0, AP.useState)(1), [YP, iP] = (0, AP.useState)(0), [WP, mP] = (0, AP.useState)(""), [OP, rP] = (0, AP.useState)(0), XP = (0, AP.useRef)(nP), oP = (0, AP.useRef)(!1), [NP, cP] = (0, AP.useState)(!1), FP = null !== (RP = null === HP || void 0 === HP ? void 0 : HP.meta.item) && void 0 !== RP ? RP : null, kP = null !== (fP = null === HP || void 0 === HP ? void 0 : HP.meta.owned) && void 0 !== fP ? fP : 0;
      (0, AP.useEffect)((() => {
        PP.searching || null === FP || FP === XP.current || (XP.current = FP, oP.current = !1, DP(FP), iP(0), hP("list" === ZP ? Math.max(1, kP) : 1))
      }), [FP, PP.searching]);
      const qP = !!HP && !!nP && HP.meta.item === nP,
        eP = qP ? HP.meta.owned : null !== (sP = null === (wP = PP.inventory) || void 0 === wP || null === (gP = wP.find((PP => PP.item === nP))) || void 0 === gP ? void 0 : gP.quantity) && void 0 !== sP ? sP : 0,
        dP = "list" === ZP ? Math.max(1, eP) : 45954,
        KP = null !== (vP = PP.prices[0]) && void 0 !== vP ? vP : null,
        BP = PP.prices.length ? Math.round(PP.prices.reduce(((PP, JP) => PP + JP), 0) / PP.prices.length) : null,
        QP = null === (yP = PP.inventory) || void 0 === yP || null === (zP = yP.find((PP => PP.item === nP))) || void 0 === zP ? void 0 : zP.sellPrice;
      (0, AP.useEffect)((() => {
        var PP;
        qP && (hP((PP => "list" === ZP ? Math.min(Math.max(1, PP), Math.max(1, eP)) : PP)), oP.current || iP(null !== (PP = null !== KP && void 0 !== KP ? KP : BP) && void 0 !== PP ? PP : Math.max(1, null !== QP && void 0 !== QP ? QP : 1)))
      }), [qP, eP, nP, KP, BP]);
      const CP = PP => {
          oP.current = !0, iP(PP)
        },
        MP = JP => {
          var RP, AP, fP;
          XP.current = JP, oP.current = !1, cP(!1), mP(""), rP((PP => PP + 1)), DP(JP), iP(0), hP("list" === ZP && null !== (RP = null === (AP = PP.inventory) || void 0 === AP || null === (fP = AP.find((PP => PP.item === JP))) || void 0 === fP ? void 0 : fP.quantity) && void 0 !== RP ? RP : 1), (null === HP || void 0 === HP ? void 0 : HP.meta.item) !== JP && PP.onPickItem(JP)
        },
        UP = TP * YP,
        tP = "list" === ZP && null !== HP && void 0 !== HP && HP.meta.fee ? function(PP, JP) {
          const RP = Math.max(0, JP - PP.taxFreeAllowance);
          return Math.ceil(Math.round(RP * PP.rate * 1e6) / 1e6)
        }(HP.meta.fee, UP) : 0,
        bP = !!HP && LP.isPending(HP.key),
        VP = qP && !PP.searching && TP >= 1 && YP >= 1 && ("order" === ZP || eP >= TP) && !bP,
        EP = !!nP && !qP && !PP.searching && TP >= 1 && YP >= 1,
        uP = () => {
          VP ? LP.act(HP.key, `${TP}|${YP}`) : EP && (PP.onPickItem(nP), cP(!0))
        };
      (0, AP.useEffect)((() => {
        NP && qP && !PP.searching && (cP(!1), uP())
      }), [NP, qP, PP.searching]);
      const PJ = !!nP && !qP && (PP.searching || NP),
        JJ = nP ? nG(PP.names, nP) : "",
        RJ = (0, AP.useMemo)((() => ZG(PP.catalogue, WP).slice(0, 8)), [PP.catalogue, WP]),
        AJ = ("list" === ZP ? eG.filter((PP => PP < eP)) : dG).map((PP => ({
          value: PP,
          label: String(PP)
        })));
      "list" === ZP && eP > 0 && AJ.push({
        value: eP,
        label: xP("smpShop:all", {
          count: eP
        })
      });
      const fJ = [];
      return null !== KP && (KP > 1 && fJ.push({
        value: KP - 1,
        label: xP("smpShop:undercut", {
          price: VS(KP - 1)
        })
      }), fJ.push({
        value: KP,
        label: xP("smpShop:lowest", {
          price: VS(KP)
        })
      })), null !== BP && BP !== KP && fJ.push({
        value: BP,
        label: xP("smpShop:average", {
          price: VS(BP)
        })
      }), (0, jP.jsxs)("div", {
        className: "SmpTradeForm",
        children: [(0, jP.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, jP.jsx)("b", {
            children: xP("list" === ZP ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, jP.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": xP("smpShop:close"),
            onClick: PP.onClose,
            children: (0, jP.jsx)(GP.b, {
              name: "xmark"
            })
          })]
        }), "list" === ZP && (0, jP.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (pP = PP.inventory) && void 0 !== pP && pP.length ? PP.inventory.map((PP => {
            let {
              item: JP,
              quantity: RP
            } = PP;
            return (0, jP.jsx)("button", {
              type: "button",
              title: JP,
              className: SP()("SmpPickerSlot", {
                SmpPickerSlotOn: JP === nP
              }),
              onClick: () => {
                MP(JP)
              },
              children: (0, jP.jsx)(uS, {
                item: JP,
                amount: RP
              })
            }, JP)
          })) : (0, jP.jsx)("span", {
            className: "SmpMuted",
            children: xP("smpShop:nothingToList")
          })
        }), ("list" === ZP || !nP) && (0, jP.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, jP.jsx)(aP.b, {
            className: "SmpSearchInput",
            placeholderText: xP("list" === ZP ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: WP,
            onValueChange: mP,
            blurOnEnter: !0,
            onEnter: () => {
              RJ[0] && MP(RJ[0].name)
            }
          }, OP), RJ.length > 0 && (0, jP.jsx)("div", {
            className: "SmpPicker",
            children: RJ.map((PP => {
              let {
                name: JP
              } = PP;
              return (0, jP.jsx)("button", {
                type: "button",
                title: JP,
                className: SP()("SmpPickerSlot", {
                  SmpPickerSlotOn: JP === nP
                }),
                onClick: () => {
                  MP(JP)
                },
                children: (0, jP.jsx)(uS, {
                  item: JP
                })
              }, JP)
            }))
          })]
        }), nP && (0, jP.jsxs)(jP.Fragment, {
          children: [(0, jP.jsxs)("div", {
            className: "SmpPickedName",
            children: [JJ, PJ && (0, jP.jsx)(sG, {})]
          }), (0, jP.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, jP.jsxs)("div", {
              className: "SmpField",
              children: [(0, jP.jsxs)("span", {
                children: [xP("smpShop:quantity"), "list" === ZP && qP && (0, jP.jsx)("small", {
                  children: xP("smpShop:youHave", {
                    count: eP
                  })
                })]
              }), (0, jP.jsx)(SG, {
                value: TP,
                onChange: hP,
                max: dP,
                label: xP("smpShop:quantity")
              }), (0, jP.jsx)(fG, {
                options: AJ,
                value: TP,
                onChange: hP,
                ariaLabel: xP("smpShop:quantity")
              })]
            }), (0, jP.jsxs)("div", {
              className: "SmpField",
              children: [(0, jP.jsx)("span", {
                children: xP("smpShop:pricePerItem")
              }), (0, jP.jsx)(SG, {
                value: Math.max(1, YP),
                onChange: CP,
                max: 9999999,
                step: GG,
                label: xP("smpShop:pricePerItem")
              }), (0, jP.jsx)(fG, {
                options: fJ,
                value: YP,
                onChange: CP,
                ariaLabel: xP("smpShop:pricePerItem")
              })]
            })]
          }), "list" === ZP && (0, jP.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, jP.jsxs)("span", {
              children: [xP("smpShop:youGet"), " ", (0, jP.jsx)(PG, {
                amount: Math.max(0, UP - tP),
                exact: !0
              })]
            }), (0, jP.jsx)("small", {
              children: tP > 0 ? xP("smpShop:listingFee", {
                fee: tP.toLocaleString("en-US")
              }) : xP("smpShop:listingRules")
            })]
          }), (0, jP.jsx)(IP.m, {
            className: "SmpSubmit",
            disabled: !VP && !EP && !bP,
            loading: bP || PJ || qP && PP.searching,
            onClick: uP,
            children: "list" === ZP ? xP("smpShop:listButton", {
              count: TP,
              item: JJ
            }) : (0, jP.jsxs)(jP.Fragment, {
              children: [xP("smpShop:orderButton", {
                count: TP,
                item: JJ
              }), " ", YP >= 1 && (0, jP.jsx)(PG, {
                amount: UP
              })]
            })
          })]
        })]
      })
    }

    function BG() {
      var PP;
      const {
        t: JP
      } = (0, lP.A)(), RP = aG(), fP = null === (PP = RP.shopInfo[RP.categoryKey]) || void 0 === PP ? void 0 : PP.items, sP = yG(fP, "search"), SP = yG(fP, "creator"), GP = vG(fP, "enchantedCreator"), wP = vG(fP, "listing"), gP = yG(fP, "empty"), vP = mG(sP, wP.length > 0 || null !== gP), {
        searched: yP,
        shown: zP,
        loading: pP
      } = vP, [xP, LP] = (0, AP.useState)(!1), [HP, ZP] = function() {
        const [PP, JP] = (0, cG.d)("smpMarketView", "list");
        return ["grid" === PP ? "grid" : "list", JP]
      }(), nP = "grid" === HP, DP = (0, AP.useMemo)((() => wP.filter((PP => {
        let {
          meta: JP
        } = PP;
        return null !== JP.seller && JP.item === yP
      })).map((PP => {
        let {
          meta: JP
        } = PP;
        return JP.pricePerItem
      })).sort(((PP, JP) => PP - JP))), [wP, yP]), TP = (0, AP.useMemo)((() => {
        const PP = new Set(vP.catalogue.map((PP => {
          let {
            name: JP
          } = PP;
          return JP
        })));
        return function(PP) {
          for (const JP in PP)
            if ("sell" === PP[JP].smp) return vG(PP[JP].items, "sell").filter((PP => {
              let {
                item: JP
              } = PP;
              return !JP.enchant
            })).map((PP => {
              let {
                meta: JP
              } = PP;
              return {
                item: JP.item,
                quantity: JP.quantity,
                sellPrice: JP.pricePerItem
              }
            }));
          return []
        }(RP.shopInfo).filter((JP => {
          let {
            item: RP
          } = JP;
          return PP.has(RP)
        }))
      }), [RP.shopInfo, vP.catalogue]);
      return (0, jP.jsx)(oG, {
        browser: vP,
        className: "SmpMarketTab",
        recentLabel: JP("smpShop:recentlyListed"),
        action: (0, jP.jsx)(IP.m, {
          className: "SmpSellButton",
          onClick: () => {
            LP((PP => !PP))
          },
          children: JP("smpShop:sell")
        }),
        above: xP && (0, jP.jsxs)(jP.Fragment, {
          children: [(0, jP.jsx)(KG, {
            mode: "list",
            creator: SP,
            inventory: TP,
            catalogue: vP.catalogue,
            names: vP.names,
            searching: pP,
            prices: DP,
            onPickItem: vP.searchFor,
            onClose: () => {
              LP(!1)
            }
          }), GP.length > 0 && (0, jP.jsx)(QG, {
            entries: GP
          })]
        }),
        listControls: (0, jP.jsx)(kG, {
          view: HP,
          onChange: ZP
        }),
        summary: zP && (wP.length > 0 ? JP(1 === wP.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: wP.length,
          price: VS(NG(wP, "min"))
        }) : JP("smpShop:noOneSelling", {
          item: nG(vP.names, zP)
        })),
        list: pP ? (0, jP.jsx)(JG, {
          grid: nP
        }) : wP.length > 0 ? (0, jP.jsx)(qG, {
          entries: wP,
          view: HP
        }) : gP ? (0, jP.jsx)(AG, {
          entry: gP
        }) : (0, jP.jsx)(JG, {
          count: 3,
          grid: nP
        })
      })
    }

    function QG(PP) {
      let {
        entries: JP
      } = PP;
      const {
        t: RP
      } = (0, lP.A)(), fP = aG(), [sP, SP] = (0, AP.useState)({});
      return (0, jP.jsx)("div", {
        className: "SmpList",
        children: JP.map((PP => {
          var JP, AP, GP;
          let {
            key: lP,
            item: wP,
            meta: gP
          } = PP;
          const vP = null !== (JP = sP[lP]) && void 0 !== JP ? JP : 1;
          return (0, jP.jsxs)("div", {
            className: "SmpRow",
            children: [(0, jP.jsx)(uS, {
              item: gP.item,
              amount: gP.quantity,
              tier: null !== (AP = null === (GP = wP.enchant) || void 0 === GP ? void 0 : GP.tier) && void 0 !== AP ? AP : null
            }), (0, jP.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, jP.jsx)("b", {
                children: (0, jP.jsx)(dS.d, {
                  text: wP.customTitle
                })
              }), (0, jP.jsx)("small", {
                children: RP("smpShop:enchantedListing")
              })]
            }), (0, jP.jsx)(SG, {
              value: vP,
              onChange: PP => {
                SP({
                  ...sP,
                  [lP]: PP
                })
              },
              max: 9999999,
              step: GG,
              label: RP("smpShop:pricePerItem")
            }), (0, jP.jsxs)(IP.m, {
              loading: fP.isPending(lP),
              onClick: () => {
                fP.act(lP, String(vP))
              },
              children: [RP("smpShop:list"), " ", (0, jP.jsx)(PG, {
                amount: vP
              })]
            })]
          }, lP)
        }))
      })
    }
    const CG = (0, AP.memo)((function(PP) {
      let {
        itemKey: JP,
        item: RP,
        quantity: AP,
        pricePerItem: fP,
        tier: sP,
        selected: GP,
        onSelect: lP
      } = PP;
      return (0, jP.jsxs)("button", {
        type: "button",
        className: SP()("SmpInventorySlot", {
          SmpInventorySlotOn: GP
        }),
        title: RP,
        onClick: () => {
          lP(JP)
        },
        children: [(0, jP.jsx)(uS, {
          item: RP,
          amount: AP,
          tier: sP
        }), (0, jP.jsx)(PG, {
          amount: fP
        })]
      })
    }));

    function MG() {
      var PP;
      const {
        t: JP
      } = (0, lP.A)(), RP = aG(), fP = null === (PP = RP.shopInfo[RP.categoryKey]) || void 0 === PP ? void 0 : PP.items, sP = vG(fP, "sell"), GP = yG(fP, "empty"), [wP, IP] = (0, AP.useState)(null), [gP, vP] = (0, AP.useState)({}), yP = sP.find((PP => {
        let {
          key: JP
        } = PP;
        return JP === wP
      }));
      return 0 === sP.length ? (0, jP.jsx)("div", {
        className: "SmpScreen",
        children: (0, jP.jsx)(RG, {
          title: GP ? (0, jP.jsx)(dS.d, {
            text: GP.item.customTitle
          }) : JP("smpShop:nothingToSell"),
          children: GP && (0, jP.jsx)(dS.d, {
            text: GP.item.description
          })
        })
      }) : (0, jP.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, jP.jsx)("div", {
          className: "SmpInventoryGrid",
          children: sP.map((PP => {
            var JP, RP;
            let {
              key: AP,
              item: fP,
              meta: sP
            } = PP;
            return (0, jP.jsx)(CG, {
              itemKey: AP,
              item: sP.item,
              quantity: sP.quantity,
              pricePerItem: sP.pricePerItem,
              tier: null !== (JP = null === (RP = fP.enchant) || void 0 === RP ? void 0 : RP.tier) && void 0 !== JP ? JP : null,
              selected: AP === wP,
              onSelect: IP
            }, AP)
          }))
        }), (0, jP.jsx)("div", {
          className: SP()("SmpSellBar", {
            SmpSellBarIdle: !yP
          }),
          children: yP ? (0, jP.jsx)(UG, {
            entry: yP,
            choice: DG(yP.item, gP[yP.key]),
            onChoose: PP => {
              vP({
                ...gP,
                [yP.key]: PP
              })
            }
          }) : (0, jP.jsx)("span", {
            className: "SmpMuted",
            children: JP("smpShop:tapToSell")
          })
        })]
      })
    }

    function UG(PP) {
      var JP, RP, AP, fP;
      let {
        entry: sP,
        choice: SP,
        onChoose: GP
      } = PP;
      const {
        t: wP
      } = (0, lP.A)(), gP = aG(), {
        key: vP,
        item: yP,
        meta: zP
      } = sP, pP = LG("dropdown" === (null === (JP = yP.userInput) || void 0 === JP ? void 0 : JP.type) ? yP.userInput.dropdownOptions : []), xP = null === SP ? 0 : -(0, oS.b)(yP, SP);
      return (0, jP.jsxs)(jP.Fragment, {
        children: [(0, jP.jsx)(uS, {
          item: zP.item,
          amount: zP.quantity,
          tier: null !== (RP = null === (AP = yP.enchant) || void 0 === AP ? void 0 : AP.tier) && void 0 !== RP ? RP : null
        }), (0, jP.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, jP.jsx)("b", {
            children: (0, jP.jsx)(dS.d, {
              text: null !== (fP = yP.customTitle) && void 0 !== fP ? fP : zP.item
            })
          }), (0, jP.jsx)("small", {
            children: wP("smpShop:sellEach", {
              count: zP.quantity
            })
          })]
        }), (0, jP.jsx)(fG, {
          options: pP.map((PP => {
            let {
              label: JP,
              quantity: RP,
              isAll: AP
            } = PP;
            return {
              value: JP,
              label: AP ? wP("smpShop:all", {
                count: RP
              }) : String(RP)
            }
          })),
          value: SP,
          onChange: GP,
          ariaLabel: wP("smpShop:quantity")
        }), (0, jP.jsxs)(IP.m, {
          loading: gP.isPending(vP),
          disabled: null === SP,
          onClick: () => {
            gP.act(vP, SP)
          },
          children: [wP("smpShop:sellButton"), " ", (0, jP.jsx)(PG, {
            amount: xP
          })]
        })]
      })
    }
    var tG = RP(3620),
      bG = RP(2563),
      VG = RP(2486),
      EG = RP(3614);

    function uG(PP) {
      let {
        count: JP
      } = PP;
      const {
        t: RP
      } = (0, lP.A)(), AP = (0, LP.e)().userContext.getPlayerRanks().includes(MP.e.rank), fP = (0, VG.e)(), sP = AP ? tG.k : tG.f;
      return (0, jP.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [RP(JP > sP ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: JP,
          limit: sP
        }), !AP && fP && (0, jP.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, EG.m)("smpListings", "hyperLimit")
          },
          children: [(0, jP.jsx)(bG.d, {}), " ", RP("smpShop:hyperRankUpTo", {
            count: tG.k
          })]
        })]
      })
    }

    function Pl() {
      var PP;
      const {
        t: JP
      } = (0, lP.A)(), RP = aG(), AP = null === (PP = RP.shopInfo[RP.categoryKey]) || void 0 === PP ? void 0 : PP.items, fP = vG(AP, "collect"), sP = vG(AP, "myListing"), SP = (PP, JP) => RP.isPending(PP) || !1 === JP.canBuy;
      return (0, jP.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, jP.jsx)("h3", {
          className: "SmpSectionTitle",
          children: JP("smpShop:readyToCollect")
        }), fP.length > 0 ? (0, jP.jsx)("div", {
          className: "SmpList",
          children: fP.map((PP => {
            var AP, fP;
            let {
              key: sP,
              item: GP,
              meta: lP
            } = PP;
            return (0, jP.jsxs)("div", {
              className: "SmpRow",
              children: [(0, jP.jsx)(uS, {
                item: "sold" === lP.type ? "Gold Coin" : lP.item,
                amount: "sold" === lP.type ? 0 : lP.quantity,
                tier: null !== (AP = null === (fP = GP.enchant) || void 0 === fP ? void 0 : fP.tier) && void 0 !== AP ? AP : null
              }), (0, jP.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, jP.jsx)("b", {
                  children: (0, jP.jsx)(dS.d, {
                    text: GP.customTitle
                  })
                }), (0, jP.jsx)("small", {
                  children: (0, jP.jsx)(dS.d, {
                    text: GP.description
                  })
                })]
              }), (0, jP.jsx)(IP.j, {
                loading: SP(sP, GP),
                onClick: () => {
                  RP.act(sP)
                },
                children: JP("smpShop:collect")
              })]
            }, sP)
          }))
        }) : (0, jP.jsx)(RG, {
          title: JP("smpShop:nothingToCollect"),
          children: JP("smpShop:nothingToCollectHint")
        }), (0, jP.jsx)(uG, {
          count: sP.length
        }), sP.length > 0 ? (0, jP.jsx)("div", {
          className: "SmpList",
          children: sP.map((PP => {
            var AP, fP;
            let {
              key: sP,
              item: GP,
              meta: lP
            } = PP;
            return (0, jP.jsxs)("div", {
              className: "SmpRow",
              children: [(0, jP.jsx)(uS, {
                item: lP.item,
                amount: lP.quantity,
                tier: null !== (AP = null === (fP = GP.enchant) || void 0 === fP ? void 0 : fP.tier) && void 0 !== AP ? AP : null
              }), (0, jP.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, jP.jsx)("b", {
                  children: (0, jP.jsx)(dS.d, {
                    text: GP.customTitle
                  })
                }), (0, jP.jsx)("small", {
                  children: JP("smpShop:timeLeft", {
                    time: xG(lP.expiresAt)
                  })
                })]
              }), (0, jP.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, jP.jsx)(PG, {
                  amount: lP.pricePerItem
                }), (0, jP.jsx)("small", {
                  children: JP("smpShop:each")
                })]
              }), (0, jP.jsx)(IP.J, {
                loading: SP(sP, GP),
                onClick: () => {
                  RP.act(sP)
                },
                children: JP("smpShop:cancel")
              })]
            }, sP)
          }))
        }) : (0, jP.jsx)(RG, {
          title: JP("smpShop:noActiveListings"),
          children: JP("smpShop:noActiveListingsHint")
        })]
      })
    }

    function Jl(PP) {
      let {
        done: JP,
        of: RP
      } = PP;
      return (0, jP.jsx)("span", {
        className: "SmpProgress",
        children: (0, jP.jsx)("i", {
          style: {
            width: `${Math.min(100,JP/Math.max(1,RP)*100)}%`
          }
        })
      })
    }

    function Rl(PP) {
      var JP, RP, AP;
      let {
        entry: fP,
        choice: sP,
        onChoose: SP
      } = PP;
      const {
        t: GP
      } = (0, lP.A)(), wP = aG(), {
        key: gP,
        item: vP,
        meta: yP
      } = fP, zP = "dropdown" === (null === (JP = vP.userInput) || void 0 === JP ? void 0 : JP.type) ? vP.userInput.dropdownOptions : [], pP = !0 === yP.processing, xP = null !== yP.creator && (yP.owned > 0 || pP), LP = xP && yP.owned > 0 ? LG(zP) : [], HP = null === sP ? 0 : null !== (RP = null === (AP = LP.find((PP => PP.label === sP))) || void 0 === AP ? void 0 : AP.quantity) && void 0 !== RP ? RP : 0;
      return (0, jP.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, jP.jsx)(uS, {
          item: yP.item
        }), (0, jP.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, jP.jsx)("b", {
            children: (0, jP.jsx)(dS.d, {
              text: vP.customTitle
            })
          }), (0, jP.jsxs)("small", {
            children: [(0, jP.jsx)(PG, {
              amount: yP.pricePerItem
            }), " ", GP("smpShop:each"), " \xb7", " ", null === yP.creator ? GP("smpShop:you") : (0, jP.jsx)(dS.d, {
              text: [{
                entityName: yP.creator
              }]
            })]
          }), (0, jP.jsx)(Jl, {
            done: yP.delivered,
            of: yP.wanted
          })]
        }), xP ? (0, jP.jsxs)(jP.Fragment, {
          children: [(0, jP.jsx)(fG, {
            options: LP.map((PP => {
              let {
                label: JP,
                quantity: RP,
                isAll: AP
              } = PP;
              return {
                value: JP,
                label: AP ? GP("smpShop:max", {
                  count: RP
                }) : String(RP)
              }
            })),
            value: sP,
            onChange: SP,
            ariaLabel: GP("smpShop:quantity")
          }), (0, jP.jsxs)(IP.m, {
            loading: wP.isPending(gP) || pP,
            disabled: null === sP,
            onClick: () => {
              wP.act(gP, sP)
            },
            children: [GP("smpShop:deliver"), " ", (0, jP.jsx)(PG, {
              amount: HP * yP.pricePerItem
            })]
          })]
        }) : (0, jP.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === yP.creator ? GP("smpShop:yourOrder") : GP("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function Al() {
      var PP;
      const {
        t: JP
      } = (0, lP.A)(), RP = aG(), fP = null === (PP = RP.shopInfo[RP.categoryKey]) || void 0 === PP ? void 0 : PP.items, sP = yG(fP, "search"), SP = yG(fP, "creator"), GP = vG(fP, "order"), wP = yG(fP, "empty"), gP = mG(sP, GP.length > 0 || null !== wP), [vP, yP] = (0, AP.useState)(!1), [zP, pP] = (0, AP.useState)({});
      return (0, jP.jsx)(oG, {
        browser: gP,
        recentLabel: JP("smpShop:recentOrders"),
        action: (0, jP.jsx)(IP.m, {
          onClick: () => {
            yP((PP => !PP))
          },
          children: JP("smpShop:createOrder")
        }),
        above: vP && (0, jP.jsx)(KG, {
          mode: "order",
          creator: SP,
          catalogue: gP.catalogue,
          names: gP.names,
          searching: gP.loading,
          prices: [],
          onPickItem: gP.searchFor,
          onClose: () => {
            yP(!1)
          }
        }),
        onBack: () => {
          yP(!1)
        },
        summary: GP.length > 0 && JP(1 === GP.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: GP.length,
          price: VS(NG(GP, "max"))
        }),
        list: gP.loading ? (0, jP.jsx)(JG, {}) : GP.length > 0 ? (0, jP.jsx)(YG.d, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: zG,
          observerUpdateDeps: [GP.length],
          children: GP.map((PP => (0, jP.jsx)(Rl, {
            entry: PP,
            choice: DG(PP.item, zP[PP.key]),
            onChoose: JP => {
              pP({
                ...zP,
                [PP.key]: JP
              })
            }
          }, PP.key)))
        }) : wP ? (0, jP.jsx)(AG, {
          entry: wP
        }) : (0, jP.jsx)(JG, {
          count: 3
        })
      })
    }

    function fl() {
      var PP;
      const {
        t: JP
      } = (0, lP.A)(), RP = aG(), AP = vG(null === (PP = RP.shopInfo[RP.categoryKey]) || void 0 === PP ? void 0 : PP.items, "myOrder");
      return 0 === AP.length ? (0, jP.jsx)("div", {
        className: "SmpScreen",
        children: (0, jP.jsx)(RG, {
          title: JP("smpShop:noOrders"),
          children: JP("smpShop:noOrdersHint")
        })
      }) : (0, jP.jsx)("div", {
        className: "SmpScreen",
        children: (0, jP.jsx)("div", {
          className: "SmpList",
          children: AP.map((PP => {
            let {
              key: AP,
              item: fP,
              meta: sP
            } = PP;
            const SP = RP.isPending(AP) || !1 === fP.canBuy;
            return (0, jP.jsxs)("div", {
              className: "SmpRow",
              children: [(0, jP.jsx)(uS, {
                item: sP.item,
                amount: sP.collectable
              }), (0, jP.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, jP.jsx)("b", {
                  children: (0, jP.jsx)(dS.d, {
                    text: fP.customTitle
                  })
                }), (0, jP.jsxs)("small", {
                  children: [(0, jP.jsx)(PG, {
                    amount: sP.pricePerItem
                  }), " ", JP("smpShop:each"), sP.collectable > 0 && ` \xb7 ${JP("smpShop:readyCount",{count:sP.collectable})}`]
                }), (0, jP.jsx)(Jl, {
                  done: sP.delivered,
                  of: sP.wanted
                })]
              }), sP.collectable > 0 ? (0, jP.jsx)(IP.j, {
                loading: SP,
                onClick: () => {
                  RP.act(AP)
                },
                children: JP("smpShop:collectCount", {
                  count: sP.collectable
                })
              }) : (0, jP.jsx)(IP.J, {
                loading: SP,
                onClick: () => {
                  RP.act(AP)
                },
                children: JP("smpShop:cancel")
              })]
            }, AP)
          }))
        })
      })
    }
    const sl = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      Sl = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function Gl(PP, JP) {
      let RP = !1;
      const AP = {};
      for (const fP in PP) JP(fP, PP[fP]) ? AP[fP] = PP[fP] : RP = !0;
      return RP ? AP : PP
    }

    function ll(PP) {
      var JP, RP, fP, sP;
      const {
        show: wP,
        shopInfo: IP,
        selectedCategoryKey: gP
      } = PP, {
        t: vP
      } = (0, lP.A)(), yP = null !== gP && void 0 !== gP ? gP : "", zP = jG(IP, yP), pP = null === (JP = IP[yP]) || void 0 === JP ? void 0 : JP.items, xP = null !== zP, [LP, HP] = (0, AP.useState)({}), [ZP, nP] = (0, AP.useState)([]), [DP, TP] = (0, AP.useState)(!1), [hP, aP] = (0, AP.useState)(null), [, YP] = (0, AP.useState)(0), iP = (0, AP.useRef)(0), WP = (0, AP.useRef)({}), mP = (0, AP.useRef)({
        items: pP,
        pending: LP,
        shopInfo: IP,
        active: xP,
        show: wP,
        canAfford: PP.canAfford,
        buy: PP.buy
      });
      mP.current = {
        items: pP,
        pending: LP,
        shopInfo: IP,
        active: xP,
        show: wP,
        canAfford: PP.canAfford,
        buy: PP.buy
      };
      const OP = (0, AP.useCallback)((PP => {
        iP.current++;
        const JP = iP.current;
        nP((RP => [{
          id: JP,
          text: PP
        }, ...RP].slice(0, 8))), aP(JP)
      }), []);
      (0, AP.useEffect)((() => {
        if (null === hP) return;
        const PP = setTimeout((() => {
          aP(null)
        }), tS.d);
        return () => {
          clearTimeout(PP)
        }
      }), [hP]), (0, AP.useEffect)((() => {
        const JP = PP.message;
        if (!JP) return;
        const {
          shopInfo: RP,
          active: AP,
          items: fP
        } = mP.current, sP = null !== JP.categoryKey ? null !== jG(RP, JP.categoryKey) : AP;
        (sP || AP) && OP(JP.text), sP && HP((PP => Gl(PP, (PP => {
          var JP, RP;
          return !sl.has(null === fP || void 0 === fP || null === (JP = fP[PP]) || void 0 === JP || null === (RP = JP.smp) || void 0 === RP ? void 0 : RP.kind)
        }))))
      }), [PP.message, OP]), (0, AP.useEffect)((() => {
        HP((PP => Gl(PP, ((PP, JP) => TG(null === pP || void 0 === pP ? void 0 : pP[PP]) === JP.snapshot))))
      }), [IP, pP]);
      const rP = Object.keys(LP).length > 0;
      (0, AP.useEffect)((() => {
        if (!rP) return;
        const PP = setInterval((() => {
          const {
            pending: PP,
            items: JP,
            show: RP
          } = mP.current;
          if (!RP) return;
          YP((PP => PP + 1));
          const AP = Date.now(),
            fP = Object.keys(PP).filter((RP => AP - PP[RP].at >= 12e3 && TG(null === JP || void 0 === JP ? void 0 : JP[RP]) === PP[RP].snapshot));
          if (0 === fP.length) return;
          const sP = fP.some((RP => {
            var AP, fP;
            return "search" !== (null === JP || void 0 === JP || null === (AP = JP[RP]) || void 0 === AP || null === (fP = AP.smp) || void 0 === fP ? void 0 : fP.kind) || PP[RP].resend
          }));
          for (const SP of fP) WP.current[SP] = AP;
          HP((PP => Gl(PP, (PP => !fP.includes(PP))))), sP && OP(vP("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(PP)
        }
      }), [rP]), (0, AP.useEffect)((() => {
        HP({})
      }), [yP]), (0, AP.useEffect)((() => {
        wP || TP(!1)
      }), [wP]);
      const XP = (0, AP.useCallback)((function(PP, JP) {
          let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: AP,
            pending: fP,
            canAfford: sP,
            buy: SP
          } = mP.current, GP = null === AP || void 0 === AP ? void 0 : AP[PP];
          if (!GP || PP in fP || !1 === GP.canBuy) return !1;
          if (!sP(GP, (0, oS.b)(GP, JP))) return !1;
          SP(PP, GP, JP);
          const lP = {
            snapshot: TG(GP),
            at: Date.now(),
            resend: RP
          };
          return mP.current.pending = {
            ...mP.current.pending,
            [PP]: lP
          }, HP((JP => ({
            ...JP,
            [PP]: lP
          }))), !0
        }), []),
        oP = (0, AP.useMemo)((() => ({
          shopInfo: IP,
          categoryKey: yP,
          canAfford: PP.canAfford,
          isPending: PP => PP in LP,
          gaveUpAt: PP => {
            var JP;
            return null !== (JP = WP.current[PP]) && void 0 !== JP ? JP : 0
          },
          act: XP,
          notify: OP
        })), [IP, yP, PP.canAfford, LP, XP, OP]),
        NP = Math.min(...Object.values(LP).map((PP => PP.at))),
        cP = rP && Date.now() - NP > 1500,
        FP = ZP.length > 1,
        kP = null !== (RP = null === (fP = IP[yP]) || void 0 === fP ? void 0 : fP.customTitle) && void 0 !== RP ? RP : yP,
        qP = null === (sP = IP[yP]) || void 0 === sP ? void 0 : sP.description;
      let eP = null;
      return "market" === zP ? eP = (0, jP.jsx)(BG, {}) : "sell" === zP ? eP = (0, jP.jsx)(MG, {}) : "collect" === zP ? eP = (0, jP.jsx)(Pl, {}) : "orders" === zP ? eP = (0, jP.jsx)(Al, {}) : "myOrders" === zP && (eP = (0, jP.jsx)(fl, {})), (0, jP.jsx)(hG.Provider, {
        value: oP,
        children: (0, jP.jsx)("div", {
          className: "SmpShopHost",
          hidden: !xP,
          children: (0, jP.jsxs)("div", {
            className: "SmpShop",
            children: [(0, jP.jsx)("header", {
              className: "SmpHeader",
              children: (0, jP.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, jP.jsxs)("h2", {
                  children: [zP && (0, jP.jsx)(GP.b, {
                    name: Sl[zP]
                  }), vP(kP)]
                }), qP && (0, jP.jsx)("p", {
                  children: (0, jP.jsx)(dS.d, {
                    text: qP
                  })
                })]
              })
            }), (0, jP.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: wP && eP
            }), (0, jP.jsxs)("button", {
              type: "button",
              className: SP()("SmpStatus", {
                SmpStatusWaiting: rP,
                SmpStatusFresh: !rP && null !== hP,
                SmpStatusHasHistory: FP
              }),
              "aria-live": "polite",
              "aria-expanded": FP ? DP : void 0,
              onClick: () => {
                FP && TP((PP => !PP))
              },
              children: [rP ? (0, jP.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, jP.jsx)(sG, {}), vP(cP ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : ZP[0] ? (0, jP.jsx)("span", {
                className: "SmpStatusText",
                children: (0, jP.jsx)(dS.d, {
                  text: ZP[0].text
                })
              }, ZP[0].id) : (0, jP.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: vP("smpShop:ready")
              }), FP && (0, jP.jsx)("small", {
                children: vP("smpShop:recentMessages", {
                  count: ZP.length
                })
              })]
            }), DP && FP && (0, jP.jsx)("div", {
              className: "SmpStatusHistory",
              children: ZP.map((PP => (0, jP.jsx)("div", {
                children: (0, jP.jsx)(dS.d, {
                  text: PP.text
                })
              }, PP.id)))
            })]
          })
        })
      })
    }
    var wl = RP(2437),
      Il = RP(37130);
    const gl = "\x1floadout";

    function jl(PP) {
      const JP = [];
      for (const RP in PP) {
        const AP = PP[RP].loadout;
        AP && JP.push({
          categoryKey: RP,
          config: AP
        })
      }
      return JP.sort(((PP, JP) => vl(PP.config) - vl(JP.config)))
    }

    function vl(PP) {
      return "gun" === PP.slot ? 0 : PP.tier
    }

    function yl(PP) {
      const JP = [];
      for (const RP of (0, tS.l)(PP)) PP[RP].loadout ? JP.includes(gl) || JP.push(gl) : JP.push(RP);
      return JP
    }

    function zl(PP, JP) {
      const RP = [];
      for (const AP in PP) {
        const fP = PP[AP].loadout;
        (null === fP || void 0 === fP ? void 0 : fP.kind) === JP && RP.push({
          key: AP,
          item: PP[AP],
          meta: fP
        })
      }
      return RP.sort(((PP, JP) => {
        const RP = xl(PP.meta) - xl(JP.meta);
        return 0 !== RP ? RP : PP.meta.free !== JP.meta.free ? PP.meta.free ? -1 : 1 : PP.key.localeCompare(JP.key)
      }))
    }
    const pl = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function xl(PP) {
      return "gun" === PP.kind ? pl.indexOf(PP.gunClass) : 0
    }
    const Ll = ["damage", "fireRate", "accuracy"];

    function Hl(PP, JP) {
      var RP, AP, fP;
      const sP = Il.e[PP];
      if (!sP) return null;
      const SP = {
        ...sP,
        ...JP
      };
      return {
        damage: SP.damage * (null !== (RP = SP.shotPelletCount) && void 0 !== RP ? RP : 1),
        fireRate: Zl(SP.fireRate, null !== (AP = SP.burstCount) && void 0 !== AP ? AP : 1, null !== (fP = SP.burstDelay) && void 0 !== fP ? fP : 0),
        accuracy: -(SP.altInaccuracyStanding + SP.altInaccuracyFromShot),
        clipSize: SP.clipSize
      }
    }

    function Zl(PP, JP, RP) {
      return 6e4 * JP / (6e4 / PP + (JP - 1) * RP)
    }

    function nl(PP, JP, RP, AP) {
      if ("accuracy" !== PP) return RP <= 0 ? 1 : JP / RP;
      const fP = Math.sqrt(-AP) - Math.sqrt(-RP);
      return fP <= 0 ? 1 : 1 - (Math.sqrt(-JP) - Math.sqrt(-RP)) / fP * .94
    }

    function Dl(PP) {
      let {
        iconName: JP
      } = PP;
      return DP.gameBridge.lookup("isItemName", JP) ? (0, jP.jsx)(FS.d, {
        itemName: JP,
        amount: 1
      }) : (0, jP.jsx)(GP.b, {
        name: JP,
        className: "2x"
      })
    }

    function Tl(PP) {
      let {
        currency: JP,
        className: RP,
        iconRef: AP
      } = PP;
      return (0, jP.jsx)("span", {
        ref: AP,
        className: RP,
        style: {
          color: JP.iconColour
        },
        children: (0, jP.jsx)(Dl, {
          iconName: JP.icon
        })
      })
    }
    const hl = {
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

    function al(PP) {
      let {
        entry: JP,
        stats: RP,
        bars: AP,
        compared: fP,
        buy: sP,
        canAfford: wP,
        currency: IP
      } = PP;
      const {
        t: gP
      } = (0, lP.A)(), {
        meta: vP
      } = JP;
      return (0, jP.jsxs)("div", {
        className: SP()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: vP.equipped,
          LoadoutCardLocked: !vP.unlocked
        }),
        children: [!vP.unlocked && (0, jP.jsx)(GP.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, jP.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, jP.jsx)(FS.d, {
            itemName: vP.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, jP.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, jP.jsx)("b", {
            children: JP.key
          }), (0, jP.jsxs)("small", {
            children: [gP(hl[vP.gunClass]), RP && (0, jP.jsxs)(jP.Fragment, {
              children: [" \xb7 ", gP("loadoutShop:rounds", {
                count: RP.clipSize
              })]
            })]
          })]
        }), RP && AP && (0, jP.jsx)("div", {
          className: "LoadoutStats",
          children: Ll.map((PP => {
            const JP = fP ? function(PP, JP) {
              const RP = Math.max(Math.abs(PP), Math.abs(JP), 1);
              return Math.abs(PP - JP) / RP < .05 ? null : PP > JP ? "better" : "worse"
            }(RP[PP], fP[PP]) : null;
            return (0, jP.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, jP.jsx)("span", {
                children: gP(`loadoutShop:${PP}`)
              }), (0, jP.jsx)("div", {
                className: "LoadoutBar",
                children: (0, jP.jsx)("i", {
                  className: SP()({
                    LoadoutBarBetter: "better" === JP,
                    LoadoutBarWorse: "worse" === JP
                  }),
                  style: {
                    width: 100 * AP[PP] + "%"
                  }
                })
              })]
            }, PP)
          }))
        }), (0, jP.jsx)(il, {
          entry: JP,
          buy: sP,
          canAfford: wP,
          currency: IP
        })]
      })
    }

    function Yl(PP) {
      let {
        entry: JP,
        buy: RP,
        canAfford: AP,
        currency: fP
      } = PP;
      const {
        meta: sP
      } = JP;
      return (0, jP.jsxs)("div", {
        className: SP()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: sP.equipped,
          LoadoutCardLocked: !sP.unlocked
        }),
        children: [!sP.unlocked && (0, jP.jsx)(GP.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, jP.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, jP.jsx)(GP.b, {
            name: sP.icon
          })
        }), (0, jP.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, jP.jsx)("b", {
            children: JP.key
          }), (0, jP.jsx)("small", {
            children: sP.description
          })]
        }), (0, jP.jsx)(il, {
          entry: JP,
          buy: RP,
          canAfford: AP,
          currency: fP
        })]
      })
    }

    function il(PP) {
      let {
        entry: JP,
        buy: RP,
        canAfford: AP,
        currency: fP
      } = PP;
      const {
        t: sP
      } = (0, lP.A)(), {
        meta: wP,
        item: gP
      } = JP, vP = () => {
        RP(JP.key, gP)
      };
      return (0, jP.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [wP.equipped && (0, jP.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, jP.jsx)(GP.b, {
            name: "check"
          }), sP("loadoutShop:equipped")]
        }), wP.unlocked && !wP.equipped && (0, jP.jsxs)(jP.Fragment, {
          children: [(0, jP.jsx)("span", {
            className: "LoadoutCardState",
            children: wP.free ? sP("loadoutShop:free") : sP("loadoutShop:owned")
          }), (0, jP.jsx)(IP.c, {
            className: "LoadoutCardButton",
            disabled: !AP,
            onClick: vP,
            children: sP("loadoutShop:equip")
          })]
        }), !wP.unlocked && (0, jP.jsxs)(jP.Fragment, {
          children: [(0, jP.jsxs)("span", {
            className: SP()("LoadoutPrice", {
              LoadoutPriceShort: !AP
            }),
            children: [fP && (0, jP.jsx)(Tl, {
              currency: fP,
              className: "LoadoutPriceIcon"
            }), gP.cost]
          }), (0, jP.jsx)(IP.j, {
            className: "LoadoutCardButton",
            disabled: !AP,
            onClick: vP,
            children: sP("loadoutShop:unlock")
          })]
        })]
      })
    }

    function Wl(PP) {
      let {
        shopInfo: JP,
        selectedCategoryKey: RP,
        selectCategory: fP,
        buy: sP,
        canAfford: SP,
        currencyAmounts: GP
      } = PP;
      const {
        t: wP
      } = (0, lP.A)(), IP = jl(JP), {
        loadout: gP,
        items: vP
      } = JP[RP], yP = PP => SP(PP, (0, oS.b)(PP, null)), zP = {
        buy: (PP, JP) => {
          yP(JP) && sP(PP, JP)
        },
        affordable: yP,
        currencyAmounts: GP
      };
      return (0, jP.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, jP.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, jP.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, jP.jsx)("h2", {
              children: wP("loadoutShop:title")
            }), (0, jP.jsx)("p", {
              children: wP("loadoutShop:subtitle")
            })]
          }), (0, jP.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: IP.map((PP => {
              var sP, SP;
              const {
                config: lP
              } = PP;
              return (0, jP.jsxs)(AP.Fragment, {
                children: ["perk" === lP.slot && (0, jP.jsx)(Ol, {
                  points: lP.points,
                  reached: (null !== (sP = null === GP || void 0 === GP || null === (SP = GP[lP.pointsCurrency]) || void 0 === SP ? void 0 : SP.amount) && void 0 !== sP ? sP : 0) >= lP.points
                }), (0, jP.jsx)(rl, {
                  slot: PP,
                  items: JP[PP.categoryKey].items,
                  selected: PP.categoryKey === RP,
                  onClick: () => {
                    fP(PP.categoryKey)
                  }
                })]
              }, PP.categoryKey)
            }))
          }), (0, jP.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === gP || void 0 === gP ? void 0 : gP.slot) && (0, jP.jsx)(ol, {
              items: vP,
              ...zP
            }), "perk" === (null === gP || void 0 === gP ? void 0 : gP.slot) && (0, jP.jsxs)(jP.Fragment, {
              children: [(0, jP.jsx)("p", {
                className: "LoadoutPickerNote",
                children: wP("loadoutShop:tierPicker", {
                  tier: gP.tier,
                  points: gP.points
                })
              }), (0, jP.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: zl(vP, "perk").map((PP => (0, jP.jsx)(Yl, {
                  entry: PP,
                  buy: zP.buy,
                  canAfford: yP(PP.item),
                  currency: ml(GP, PP.item)
                }, PP.key)))
              })]
            })]
          })]
        })
      })
    }

    function ml(PP, JP) {
      return JP.currency ? null === PP || void 0 === PP ? void 0 : PP[JP.currency] : void 0
    }

    function Ol(PP) {
      let {
        points: JP,
        reached: RP
      } = PP;
      const {
        t: AP
      } = (0, lP.A)();
      return (0, jP.jsxs)("div", {
        className: SP()("LoadoutStep", {
          LoadoutStepReached: RP
        }),
        title: AP("loadoutShop:pointsTooltip", {
          points: JP
        }),
        children: [(0, jP.jsx)(GP.b, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, jP.jsxs)("span", {
          children: [RP && (0, jP.jsx)(GP.b, {
            name: "check"
          }), AP("loadoutShop:points", {
            points: JP
          })]
        })]
      })
    }

    function rl(PP) {
      let {
        slot: JP,
        items: RP,
        selected: AP,
        onClick: fP
      } = PP;
      const {
        t: sP
      } = (0, lP.A)(), {
        config: wP
      } = JP, IP = "gun" === wP.slot ? Xl(zl(RP, "gun")) : Xl(zl(RP, "perk")), gP = "gun" === wP.slot ? sP("loadoutShop:gun") : sP("loadoutShop:tier", {
        tier: wP.tier
      });
      return (0, jP.jsxs)("button", {
        type: "button",
        className: SP()("LoadoutSlot", {
          LoadoutSlotSelected: AP,
          LoadoutSlotEmpty: !IP
        }),
        "data-pad-tab": !0,
        "data-pad-selected": AP ? "true" : void 0,
        "aria-pressed": AP,
        onClick: fP,
        children: [(0, jP.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === IP || void 0 === IP ? void 0 : IP.meta.kind) && (0, jP.jsx)(FS.d, {
            itemName: IP.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === IP || void 0 === IP ? void 0 : IP.meta.kind) && (0, jP.jsx)(GP.b, {
            name: IP.meta.icon
          }), !IP && (0, jP.jsx)(GP.b, {
            name: "plus"
          })]
        }), (0, jP.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, jP.jsx)("small", {
            children: gP
          }), (0, jP.jsx)("b", {
            children: IP ? IP.key : sP("gun" === wP.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function Xl(PP) {
      var JP;
      return null !== (JP = PP.find((PP => PP.meta.equipped))) && void 0 !== JP ? JP : null
    }

    function ol(PP) {
      let {
        items: JP,
        buy: RP,
        affordable: AP,
        currencyAmounts: fP
      } = PP;
      const {
        t: sP
      } = (0, lP.A)(), SP = zl(JP, "gun"), GP = Xl(SP), wP = {};
      for (const {
          meta: lP
        }
        of SP) {
        const PP = wl.b.get(`${lP.gun}GunStats`),
          JP = Hl(lP.gun, PP);
        JP && (wP[lP.gun] = JP)
      }
      const IP = function(PP) {
          const JP = {},
            RP = {};
          for (const fP of Ll) {
            JP[fP] = -1 / 0, RP[fP] = 1 / 0;
            for (const AP in PP) JP[fP] = Math.max(JP[fP], PP[AP][fP]), RP[fP] = Math.min(RP[fP], PP[AP][fP])
          }
          const AP = {};
          for (const fP in PP) {
            AP[fP] = {};
            for (const sP of Ll) AP[fP][sP] = Math.max(.06, nl(sP, PP[fP][sP], JP[sP], RP[sP]))
          }
          return AP
        }(wP),
        gP = GP ? wP[GP.meta.gun] : void 0,
        [vP, yP] = sP("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, jP.jsxs)(jP.Fragment, {
        children: [GP && (0, jP.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [vP, (0, jP.jsx)("b", {
            className: "LoadoutGold",
            children: GP.key
          }), yP]
        }), (0, jP.jsx)("div", {
          className: "LoadoutGunGrid",
          children: SP.map((PP => (0, jP.jsx)(al, {
            entry: PP,
            stats: wP[PP.meta.gun],
            bars: IP[PP.meta.gun],
            compared: PP.meta.equipped ? void 0 : gP,
            buy: RP,
            canAfford: AP(PP.item),
            currency: ml(fP, PP.item)
          }, PP.key)))
        })]
      })
    }
    var Nl = RP(2160);
    const cl = (0, AP.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var Fl = RP(5576),
      kl = RP(37138);

    function ql(PP, JP, RP) {
      const AP = PP.filter((PP => PP !== JP));
      return AP.splice(RP, 0, JP), AP
    }

    function el(PP, JP) {
      return PP.length === JP.length && PP.every(((PP, RP) => PP === JP[RP]))
    }
    var dl = RP(37152);

    function Kl(PP) {
      let {
        count: JP,
        max: RP,
        canReset: fP,
        onReset: sP,
        onDone: wP
      } = PP;
      const {
        t: IP
      } = (0, lP.A)(), [gP, vP] = (0, AP.useState)(!1);
      return (0, AP.useEffect)((() => {
        if (!gP) return;
        const PP = window.setTimeout((() => {
          vP(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(PP)
        }
      }), [gP]), (0, jP.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, jP.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: IP("bedwarsShop:editing")
        }), (0, jP.jsxs)("span", {
          className: SP()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: JP >= RP
          }),
          title: IP("bedwarsShop:pinnedCount", {
            pinned: JP,
            max: RP
          }),
          children: [(0, jP.jsx)(GP.b, {
            name: "thumbs-up"
          }), JP, "/", RP]
        }), (0, jP.jsxs)("button", {
          type: "button",
          className: SP()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: gP
          }),
          disabled: !fP,
          "aria-label": IP("bedwarsShop:resetQuickBuy"),
          title: IP("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            gP ? (vP(!1), sP()) : vP(!0)
          },
          children: [(0, jP.jsx)(GP.b, {
            name: "rotate-left"
          }), gP && IP("bedwarsShop:resetConfirm")]
        }), (0, jP.jsxs)("button", {
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: wP,
          children: [(0, jP.jsx)(GP.b, {
            name: "check"
          }), IP("bedwarsShop:done")]
        })]
      })
    }
    var Bl = RP(37160);

    function Ql(PP) {
      let {
        item: JP,
        state: RP,
        currency: AP
      } = PP;
      const {
        t: fP
      } = (0, lP.A)();
      if ("done" === RP || "lost" === RP) {
        var sP;
        const PP = null === (sP = JP.bedwars) || void 0 === sP ? void 0 : sP.tiers,
          AP = void 0 !== PP && PP.owned >= PP.total;
        return (0, jP.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, jP.jsx)(GP.b, {
            name: "done" === RP ? "check" : "xmark"
          }), AP && fP("bedwarsShop:max"), !AP && JP.buyButtonText && (0, jP.jsx)(dS.d, {
            text: JP.buyButtonText
          })]
        })
      }
      return (0, jP.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [AP && (0, jP.jsx)(Tl, {
          currency: AP,
          className: "BedwarsTilePriceIcon"
        }), (0, jP.jsx)("b", {
          children: (0, oS.b)(JP, null)
        }), "short" === RP && (0, jP.jsx)(GP.b, {
          name: "lock"
        })]
      })
    }

    function Cl(PP) {
      var JP;
      let {
        item: RP
      } = PP;
      return (0, jP.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, jP.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [RP.image && (0, jP.jsx)(qS, {
            item: RP
          }), (null !== (JP = RP.amount) && void 0 !== JP ? JP : 0) > 1 && (0, jP.jsx)("b", {
            className: "BedwarsTileAmount",
            children: RP.amount
          })]
        })
      })
    }

    function Ml(PP) {
      var JP, RP, fP, sP, wP;
      let {
        itemKey: IP,
        keyCode: gP,
        touch: vP,
        item: yP,
        state: zP,
        currency: pP,
        waiting: xP,
        actions: LP
      } = PP;
      const {
        t: HP
      } = (0, lP.A)(), ZP = (0, AP.useRef)(null), nP = (0, AP.useRef)({
        itemKey: IP,
        state: zP,
        actions: LP
      });
      nP.current = {
        itemKey: IP,
        state: zP,
        actions: LP
      };
      const DP = (0, AP.useRef)(null),
        TP = (0, AP.useRef)(0),
        hP = (0, AP.useRef)(0),
        aP = (0, AP.useRef)(null),
        YP = (0, AP.useRef)(!1),
        iP = !0 === (null === (JP = yP.bedwars) || void 0 === JP ? void 0 : JP.stackable),
        WP = null === (RP = yP.bedwars) || void 0 === RP ? void 0 : RP.board,
        mP = () => {
          var PP, JP;
          window.clearTimeout(TP.current), window.clearInterval(hP.current), null === (PP = aP.current) || void 0 === PP || PP.abort(), aP.current = null, DP.current = null, null === (JP = ZP.current) || void 0 === JP || JP.classList.remove("BedwarsTileHolding")
        };
      (0, AP.useEffect)((() => mP), []);
      return (0, jP.jsxs)("button", {
        ref: ZP,
        type: "button",
        className: SP()("BedwarsTile", `BedwarsTile-${zP}`),
        "data-key-code": null !== gP && void 0 !== gP ? gP : void 0,
        "aria-disabled": "done" === zP || "lost" === zP || void 0,
        "data-pad-repeat": null !== (fP = (0, CS.d)(yP)) && void 0 !== fP ? fP : void 0,
        "data-pad-repeat-wait": xP || void 0,
        onPointerDown: PP => {
          if (PP.button > 0 || (0, QS.r)(PP.nativeEvent)) return;
          mP(), YP.current = !1, DP.current = {
            x: PP.clientX,
            y: PP.clientY
          };
          const JP = "mouse" !== PP.pointerType;
          TP.current = window.setTimeout((() => {
            (PP => {
              const JP = ZP.current;
              if (!DP.current || !JP) return;
              const RP = iP && "buy" === nP.current.state;
              if ((RP || PP) && (YP.current = !0, PP && nP.current.actions.showTip(nP.current.itemKey, JP), RP && nP.current.actions.attempt(nP.current.itemKey, JP, !1))) {
                JP.classList.add("BedwarsTileHolding");
                const PP = new AbortController;
                window.addEventListener("pointerdown", mP, {
                  capture: !0,
                  signal: PP.signal
                }), window.addEventListener("blur", mP, {
                  signal: PP.signal
                }), document.addEventListener("visibilitychange", mP, {
                  signal: PP.signal
                }), aP.current = PP;
                let RP = 0;
                hP.current = window.setInterval((() => {
                  (++RP > 16 || !nP.current.actions.attempt(nP.current.itemKey, JP, !0)) && mP()
                }), 250)
              }
            })(JP)
          }), 380)
        },
        onPointerMove: PP => {
          const JP = DP.current;
          !JP || YP.current || (0, WS.e)(JP, PP) || window.clearTimeout(TP.current)
        },
        onPointerUp: mP,
        onPointerCancel: mP,
        onPointerLeave: PP => {
          mP(), "mouse" === PP.pointerType && LP.showTip(null, null)
        },
        onPointerEnter: PP => {
          "mouse" === PP.pointerType && ZP.current && LP.showTip(IP, ZP.current)
        },
        onContextMenu: PP => {
          PP.preventDefault()
        },
        onClick: PP => {
          const JP = YP.current && PP.detail > 0;
          PP.detail > 0 && (YP.current = !1), JP || ZP.current && LP.attempt(IP, ZP.current, !1)
        },
        children: [(gP || vP || yP.badge) && (0, jP.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [gP && (0, jP.jsx)(zf.b, {
            keyCode: gP,
            padHidesKey: !0
          }), vP && (0, jP.jsx)("span", {
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: PP => {
              PP.stopPropagation()
            },
            onClick: PP => {
              PP.stopPropagation(), LP.showTip(IP, ZP.current)
            },
            children: (0, jP.jsx)(GP.b, {
              name: "circle-info"
            })
          }), yP.badge && (0, jP.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, jP.jsx)(dS.d, {
              text: yP.badge.text
            })
          })]
        }), (null === (sP = yP.bedwars) || void 0 === sP ? void 0 : sP.tiers) && (0, jP.jsx)(Bl.d, {
          owned: yP.bedwars.tiers.owned,
          total: yP.bedwars.tiers.total
        }), (0, jP.jsx)(Cl, {
          item: yP
        }), (0, jP.jsxs)("span", {
          className: "BedwarsTileName",
          children: [WP && HP(`bedwarsShop:${WP}`), !WP && (0, jP.jsx)(dS.d, {
            text: null !== (wP = yP.customTitle) && void 0 !== wP ? wP : IP
          })]
        }), WP && (0, jP.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, jP.jsx)(dS.d, {
            text: yP.description
          })
        }), (0, jP.jsx)(Ql, {
          item: yP,
          state: zP,
          currency: pP
        })]
      })
    }

    function Ul(PP) {
      PP.animate([{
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

    function tl(PP) {
      var JP, RP;
      let {
        itemKey: AP,
        item: fP,
        className: sP,
        corner: GP,
        extra: lP,
        bar: wP,
        ...IP
      } = PP;
      return (0, jP.jsxs)("button", {
        type: "button",
        className: SP()("BedwarsTile", "BedwarsEditTile", sP),
        onContextMenu: PP => {
          PP.preventDefault()
        },
        ...IP,
        children: [(0, jP.jsx)("span", {
          className: "BedwarsTileCorner",
          children: GP
        }), lP, (null === (JP = fP.bedwars) || void 0 === JP ? void 0 : JP.tiers) && (0, jP.jsx)(Bl.d, {
          owned: fP.bedwars.tiers.owned,
          total: fP.bedwars.tiers.total
        }), (0, jP.jsx)(Cl, {
          item: fP
        }), (0, jP.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, jP.jsx)(dS.d, {
            text: null !== (RP = fP.customTitle) && void 0 !== RP ? RP : AP
          })
        }), wP]
      })
    }

    function bl(PP) {
      let {
        shopInfo: JP,
        categoryKey: RP,
        editable: fP,
        draft: sP,
        setDraft: wP,
        touch: IP,
        tileStateOf: gP,
        currencyOf: vP,
        keyCodes: yP
      } = PP;
      const {
        t: zP
      } = (0, lP.A)(), pP = fP.maxPins, [xP, LP] = (0, AP.useState)(null), HP = null !== xP && sP.includes(xP) ? xP : null, ZP = function(PP) {
        const [JP, RP] = (0, AP.useState)(null), fP = (0, AP.useRef)(null), sP = (0, AP.useRef)(null), SP = (0, AP.useRef)(!1), GP = (0, AP.useRef)(PP);
        return GP.current = PP, (0, AP.useEffect)((() => () => {
          var PP;
          null === (PP = sP.current) || void 0 === PP || PP.abort()
        }), []), {
          dragging: JP,
          ghostRef: fP,
          onPointerDown: (PP, JP) => {
            var AP;
            if (SP.current = !1, JP.button > 0 || (0, QS.r)(JP.nativeEvent)) return;
            null === (AP = sP.current) || void 0 === AP || AP.abort();
            const lP = new AbortController;
            sP.current = lP;
            const wP = {
                x: JP.clientX,
                y: JP.clientY
              },
              IP = JP.pointerId;
            let gP = !1;
            window.addEventListener("pointermove", (JP => {
              if (JP.pointerId !== IP || !gP && (0, WS.e)(wP, JP)) return;
              gP || (gP = !0, RP({
                pin: PP,
                x: JP.clientX,
                y: JP.clientY
              }));
              const AP = fP.current;
              AP && (AP.style.left = `${JP.clientX}px`, AP.style.top = `${JP.clientY}px`), GP.current(PP, JP.clientX, JP.clientY)
            }), {
              signal: lP.signal
            });
            const jP = PP => {
              PP.pointerId === IP && (lP.abort(), gP && (SP.current = !0, RP(null)))
            };
            window.addEventListener("pointerup", jP, {
              signal: lP.signal
            }), window.addEventListener("pointercancel", jP, {
              signal: lP.signal
            })
          },
          endsDrag: () => {
            const PP = SP.current;
            return SP.current = !1, PP
          }
        }
      }(((PP, JP, RP) => {
        var AP;
        const fP = null === (AP = document.elementFromPoint(JP, RP)) || void 0 === AP ? void 0 : AP.closest("[data-qb-slot]"),
          SP = fP ? Math.min(Number(fP.dataset.qbSlot), sP.length - 1) : -1; - 1 !== SP && sP[SP] !== PP && wP(ql(sP, PP, SP))
      })), nP = JP[RP].items;
      if (RP !== fP.categoryKey) return (0, jP.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, kl.y)(nP).map((PP => {
          var JP;
          const RP = nP[PP],
            AP = null === (JP = RP.bedwars) || void 0 === JP ? void 0 : JP.pin,
            fP = void 0 !== AP && sP.includes(AP);
          return (0, jP.jsx)(tl, {
            itemKey: PP,
            item: RP,
            className: SP()({
              BedwarsEditTilePinned: fP,
              BedwarsEditTileOff: void 0 === AP || !fP && sP.length >= pP
            }),
            "aria-disabled": void 0 === AP || void 0,
            "aria-pressed": fP,
            corner: null,
            bar: (0, jP.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, jP.jsx)(GP.b, {
                name: fP ? "check" : "plus"
              }), zP(fP ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: PP => {
              const JP = void 0 === AP ? null : function(PP, JP, RP) {
                return PP.includes(JP) ? PP.filter((PP => PP !== JP)) : PP.length < RP ? [...PP, JP] : null
              }(sP, AP, pP);
              JP ? wP(JP) : Ul(PP.currentTarget)
            }
          }, PP)
        }))
      });
      const DP = function(PP) {
          const JP = new Map;
          for (const {
              categoryKey: AP,
              tab: fP
            }
            of(0, kl.i)(PP)) {
            if (null === fP || "quickBuy" === fP) continue;
            const sP = PP[AP].items;
            for (const PP in sP) {
              var RP;
              const fP = null === (RP = sP[PP].bedwars) || void 0 === RP ? void 0 : RP.pin;
              void 0 === fP || JP.has(fP) || JP.set(fP, {
                categoryKey: AP,
                itemKey: PP
              })
            }
          }
          return JP
        }(JP),
        TP = sP.flatMap((PP => {
          const RP = DP.get(PP);
          return RP ? [{
            pin: PP,
            ...RP,
            item: JP[RP.categoryKey].items[RP.itemKey]
          }] : []
        })),
        hP = function(PP) {
          return (0, kl.y)(PP).filter((JP => {
            var RP;
            return void 0 === (null === (RP = PP[JP].bedwars) || void 0 === RP ? void 0 : RP.pin)
          }))
        }(nP),
        aP = Math.max(0, pP - TP.length),
        YP = ZP.dragging && DP.get(ZP.dragging.pin),
        iP = PP => {
          null !== HP && wP(ql(sP, HP, Math.min(PP, sP.length - 1))), LP(null)
        };
      return (0, jP.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [TP.map(((PP, JP) => {
          var RP, AP;
          let {
            pin: fP,
            itemKey: lP,
            item: pP
          } = PP;
          const xP = IP ? null : null !== (RP = yP[JP]) && void 0 !== RP ? RP : null;
          return (0, jP.jsx)(tl, {
            itemKey: lP,
            item: pP,
            className: SP()("BedwarsEditTileMovable", `BedwarsTile-${gP(pP)}`, {
              BedwarsEditTileSelected: HP === fP,
              BedwarsEditTileDragging: (null === (AP = ZP.dragging) || void 0 === AP ? void 0 : AP.pin) === fP
            }),
            "data-qb-slot": JP,
            "data-pad-key": `quickBuy-${fP}`,
            "aria-pressed": HP === fP,
            corner: (0, jP.jsxs)(jP.Fragment, {
              children: [xP && (0, jP.jsx)(zf.b, {
                keyCode: xP,
                padHidesKey: !0
              }), IP && (0, jP.jsx)(GP.b, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, jP.jsx)("span", {
              className: "BedwarsEditRemove",
              "aria-label": zP("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: PP => {
                PP.stopPropagation()
              },
              onClick: PP => {
                PP.stopPropagation(), LP(null), wP(sP.filter((PP => PP !== fP)))
              },
              children: (0, jP.jsx)(GP.b, {
                name: "xmark"
              })
            }),
            bar: (0, jP.jsx)(Ql, {
              item: pP,
              state: gP(pP),
              currency: vP(pP)
            }),
            onPointerDown: PP => {
              ZP.onPointerDown(fP, PP)
            },
            onClick: () => {
              ZP.endsDrag() || (null === HP || HP === fP ? LP(HP === fP ? null : fP) : iP(JP))
            }
          }, fP)
        })), hP.map(((PP, JP) => {
          var RP;
          const AP = nP[PP],
            fP = IP ? null : null !== (RP = yP[TP.length + JP]) && void 0 !== RP ? RP : null;
          return (0, jP.jsx)(tl, {
            itemKey: PP,
            item: AP,
            className: SP()("BedwarsEditTileLocked", `BedwarsTile-${gP(AP)}`),
            "data-qb-slot": TP.length + JP,
            title: zP("bedwarsShop:luckyLocked"),
            corner: (0, jP.jsxs)(jP.Fragment, {
              children: [fP && (0, jP.jsx)(zf.b, {
                keyCode: fP,
                padHidesKey: !0
              }), AP.badge && (0, jP.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, jP.jsx)(dS.d, {
                  text: AP.badge.text
                })
              })]
            }),
            extra: (0, jP.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, jP.jsx)(GP.b, {
                name: "lock"
              })
            }),
            bar: (0, jP.jsx)(Ql, {
              item: AP,
              state: gP(AP),
              currency: vP(AP)
            }),
            onClick: PP => {
              null === HP ? Ul(PP.currentTarget) : iP(sP.length - 1)
            }
          }, PP)
        })), Array.from({
          length: aP
        }, ((PP, JP) => (0, jP.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": TP.length + hP.length + JP,
          children: (0, jP.jsx)(GP.b, {
            name: "plus"
          })
        }, JP))), ZP.dragging && YP && (0, jP.jsx)("span", {
          ref: ZP.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: ZP.dragging.x,
            top: ZP.dragging.y
          },
          children: (0, jP.jsx)(qS, {
            item: JP[YP.categoryKey].items[YP.itemKey]
          })
        })]
      })
    }
    var Vl = RP(2442);
    const El = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up"
      },
      ul = new Map([
        [Vl.e, "shield-halved"],
        [Vl.i, "gavel"],
        [Vl.l, "hammer"]
      ]);

    function Pw(PP) {
      let {
        tabs: JP,
        labels: RP,
        named: AP,
        selectedCategoryKey: fP,
        selectCategory: sP,
        quickBuyDot: IP,
        disabled: gP,
        editKey: vP,
        manageLobby: yP
      } = PP;
      const {
        t: zP
      } = (0, lP.A)();
      return (0, jP.jsxs)("nav", {
        className: SP()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: AP
        }),
        "data-pad-tabs": "2",
        children: [JP.map(((PP, JP) => {
          var lP;
          const {
            categoryKey: vP,
            tab: yP
          } = PP, zP = vP === fP, pP = RP[JP];
          return (0, jP.jsxs)("button", {
            type: "button",
            className: SP()("BedwarsShopTab", {
              BedwarsShopTabSelected: zP
            }),
            "aria-label": AP ? void 0 : pP,
            title: AP ? void 0 : pP,
            "aria-pressed": zP,
            disabled: gP(PP),
            "data-pad-tab": !0,
            "data-pad-selected": zP ? "true" : void 0,
            "data-pad-default-focus": zP && (0, CS.h)(vP) || void 0,
            onClick: () => {
              sP(vP)
            },
            children: [(0, jP.jsx)(GP.b, {
              name: null === yP ? null !== (lP = ul.get(vP)) && void 0 !== lP ? lP : "list" : El[yP]
            }), AP && (0, jP.jsx)("span", {
              className: "BedwarsShopTabName",
              children: pP
            }), "quickBuy" === yP && !zP && IP && (0, jP.jsx)(wP.d, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, vP)
        })), vP && (0, jP.jsx)("button", {
          type: "button",
          className: SP()("BedwarsShopTab", {
            BedwarsShopTabSelected: vP.editing
          }),
          "aria-label": zP(vP.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: zP(vP.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": vP.editing,
          disabled: vP.disabled,
          onClick: vP.toggle,
          children: (0, jP.jsx)(GP.b, {
            name: vP.editing ? "check" : "pen"
          })
        }), yP && (0, jP.jsx)("button", {
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": zP("lobbyManageEntry:manageLobby"),
          title: zP("lobbyManageEntry:manageLobby"),
          onClick: yP,
          "data-pad-destructive": !0,
          children: (0, jP.jsx)(GP.b, {
            name: "users-gear"
          })
        })]
      })
    }

    function Jw(PP) {
      var JP;
      const RP = function(PP) {
          var JP;
          const RP = (0, kl.i)(PP).find((PP => {
              let {
                tab: JP
              } = PP;
              return "quickBuy" === JP
            })),
            AP = RP && (null === (JP = PP[RP.categoryKey].bedwars) || void 0 === JP ? void 0 : JP.quickBuy);
          return RP && AP ? {
            categoryKey: RP.categoryKey,
            ...AP
          } : null
        }(PP),
        [fP, sP] = (0, AP.useState)(null),
        SP = (0, AP.useRef)(fP);
      SP.current = fP;
      const GP = null === RP || void 0 === RP ? void 0 : RP.pins,
        lP = (0, AP.useRef)(GP);
      lP.current = GP;
      const [wP, IP] = (0, AP.useState)(null), gP = () => {
        var PP;
        const JP = SP.current;
        if (!JP) return null;
        const RP = null !== (PP = lP.current) && void 0 !== PP ? PP : JP.from;
        return el(JP.pins, JP.from) || el(JP.pins, RP) ? null : (DP.gameBridge.send("saveBedwarsQuickBuy", {
          pins: JP.pins
        }), RP)
      }, jP = () => {
        const PP = gP();
        PP && IP(PP), sP(null)
      }, vP = null !== RP;
      (0, AP.useEffect)((() => {
        !vP && SP.current && jP()
      }), [vP]), (0, AP.useEffect)((() => () => {
        gP()
      }), []);
      const yP = null !== wP && void 0 !== GP && el(GP, wP);
      return wP && !yP && IP(null), {
        editable: RP,
        saving: yP,
        draft: null !== (JP = null === fP || void 0 === fP ? void 0 : fP.pins) && void 0 !== JP ? JP : null,
        setDraft: PP => {
          sP((JP => JP && {
            from: JP.from,
            pins: PP
          }))
        },
        start: () => {
          RP && sP({
            from: RP.pins,
            pins: [...RP.pins]
          })
        },
        finish: jP
      }
    }

    function Rw(PP) {
      let {
        scrollerRef: JP
      } = PP;
      const RP = (0, AP.useRef)(null),
        fP = (0, AP.useRef)(null);
      (0, AP.useEffect)((() => {
        const PP = JP.current,
          AP = RP.current,
          sP = fP.current;
        if (!PP || !AP || !sP) return;
        const SP = () => {
          const JP = PP.clientHeight / Math.max(1, PP.scrollHeight);
          AP.classList.toggle("BedwarsShopScrollbarIdle", PP.scrollHeight - PP.clientHeight <= 1);
          const RP = Math.max(28, Math.round(AP.clientHeight * Math.min(1, JP))),
            fP = Math.max(1, PP.scrollHeight - PP.clientHeight);
          sP.style.height = `${RP}px`, sP.style.transform = `translateY(${Math.round((AP.clientHeight-RP)*PP.scrollTop/fP)}px)`
        };
        SP(), PP.addEventListener("scroll", SP, {
          passive: !0
        });
        const GP = new ResizeObserver(SP);
        return GP.observe(PP), PP.firstElementChild && GP.observe(PP.firstElementChild), () => {
          PP.removeEventListener("scroll", SP), GP.disconnect()
        }
      }), [JP]);
      return (0, jP.jsx)("div", {
        ref: RP,
        className: "BedwarsShopScrollbar",
        onPointerDown: PP => {
          const RP = JP.current,
            AP = fP.current;
          if (!RP || !AP || PP.target !== PP.currentTarget) return;
          const sP = PP.clientY < AP.getBoundingClientRect().top;
          RP.scrollBy({
            top: (sP ? -1 : 1) * RP.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, jP.jsx)("div", {
          ref: fP,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: PP => {
            const AP = JP.current,
              sP = RP.current,
              SP = fP.current;
            if (!AP || !sP || !SP) return;
            PP.preventDefault(), PP.stopPropagation(), SP.setPointerCapture(PP.pointerId);
            const GP = PP.clientY,
              lP = AP.scrollTop,
              wP = (AP.scrollHeight - AP.clientHeight) / Math.max(1, sP.clientHeight - SP.offsetHeight),
              IP = PP => {
                AP.scrollTop = lP + (PP.clientY - GP) * wP
              },
              gP = () => {
                SP.removeEventListener("pointermove", IP), SP.removeEventListener("pointerup", gP), SP.removeEventListener("pointercancel", gP)
              };
            SP.addEventListener("pointermove", IP), SP.addEventListener("pointerup", gP), SP.addEventListener("pointercancel", gP)
          }
        })
      })
    }
    var Aw = RP(37178),
      fw = RP(37164),
      sw = RP(37173);

    function Sw(PP) {
      let {
        currencyAmounts: JP,
        fx: RP,
        onFxEnd: AP
      } = PP;
      return (0, jP.jsx)("div", {
        className: "BedwarsShopWallet",
        children: JP && Gw(Object.keys(JP)).map((PP => {
          const fP = JP[PP];
          return fP.hidden ? null : (0, jP.jsx)(lw, {
            currency: PP,
            info: fP,
            fx: RP.filter((JP => JP.currency === PP)),
            onFxEnd: AP
          }, PP)
        }))
      })
    }

    function Gw(PP) {
      const JP = PP => {
        const JP = sw.b.indexOf(PP);
        return -1 === JP ? sw.b.length : JP
      };
      return [...PP].sort(((PP, RP) => JP(PP) - JP(RP)))
    }

    function lw(PP) {
      var JP;
      let {
        currency: RP,
        info: fP,
        fx: sP,
        onFxEnd: GP
      } = PP;
      const lP = (0, AP.useRef)(null),
        wP = (0, AP.useRef)(null);
      (0, fw.h)(RP, wP);
      const IP = (0, fw.k)(RP, fP.amount),
        gP = null === (JP = sP.findLast((PP => null === PP.amount))) || void 0 === JP ? void 0 : JP.id;
      return (0, AP.useEffect)((() => {
        var PP;
        void 0 !== gP && (null === (PP = lP.current) || void 0 === PP || PP.animate([{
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
      }), [gP]), (0, jP.jsxs)("span", {
        ref: lP,
        className: SP()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === IP
        }),
        title: RP,
        children: [(0, jP.jsx)(Tl, {
          currency: fP,
          className: "BedwarsShopChipIcon",
          iconRef: wP
        }), (0, jP.jsx)("b", {
          children: (0, Aw.b)(IP, 4)
        }), sP.map((PP => (0, jP.jsx)("i", {
          className: null === PP.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            GP(PP.id)
          },
          children: null !== PP.amount && `-${PP.amount}`
        }, PP.id)))]
      })
    }
    const ww = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDivShop", "EverythingMenuBody"];
    let Iw = !1;

    function gw() {
      return !Iw
    }
    const jw = ["upgrades", "luckyUpgrades"],
      vw = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function yw(PP) {
      var JP, RP, fP;
      const {
        shopInfo: sP,
        selectedCategoryKey: GP,
        selectCategory: wP,
        canAfford: IP,
        currencyAmounts: vP,
        awaitingPurchase: yP,
        message: zP,
        renderCategoryRows: pP,
        manageLobby: xP
      } = PP, {
        t: LP
      } = (0, lP.A)(), {
        isTouchScreen: HP
      } = (0, WP.q)(["isTouchScreen"]), ZP = !0 === (null === (JP = (0, dl.c)()) || void 0 === JP ? void 0 : JP.goldDot), nP = (0, AP.useContext)(cl), DP = (0, JA.n)(gP.m) ? kl.b : kl.e, TP = (0, kl.u)(sP, DP), hP = TP > DP.maxRows, aP = (0, AP.useRef)(null), YP = (0, AP.useRef)(0), [iP, mP] = (0, AP.useState)(null), [OP, rP] = (0, AP.useState)([]), [XP, oP] = (0, AP.useState)([]), NP = Jw(sP), cP = NP.draft, FP = (0, kl.i)(sP), kP = (0, AP.useRef)(null), qP = FP.map((PP => {
        var JP;
        let {
          categoryKey: RP,
          tab: AP
        } = PP;
        return LP(null === AP ? null !== (JP = sP[RP].customTitle) && void 0 !== JP ? JP : RP : `bedwarsShop:${AP}`)
      })), eP = function(PP, JP) {
        const [RP, fP] = (0, AP.useState)(""), [sP, SP] = (0, AP.useState)("measureIcons"), GP = (0, AP.useRef)(0);
        return (0, AP.useLayoutEffect)((() => {
          const JP = PP.current,
            RP = null === JP || void 0 === JP ? void 0 : JP.querySelector(".BedwarsShopWallet");
          if (!JP || !RP) return;
          const AP = new ResizeObserver((() => {
            fP(`${JP.offsetWidth}:${RP.offsetWidth}`)
          }));
          return AP.observe(JP), AP.observe(RP), () => {
            AP.disconnect()
          }
        }), [PP]), (0, AP.useLayoutEffect)((() => {
          SP("measureIcons")
        }), [RP, JP]), (0, AP.useLayoutEffect)((() => {
          const JP = PP.current;
          JP && 0 !== JP.offsetWidth && ("measureIcons" === sP ? (GP.current = JP.offsetHeight, SP("measureNames")) : "measureNames" === sP && SP(JP.offsetHeight > GP.current || JP.scrollWidth > JP.clientWidth + 1 ? "icons" : "names"))
        }), [sP, RP, PP]), "names" === sP || "measureNames" === sP
      }(kP, [...qP, xP && "manageLobby", NP.editable && "editQuickBuy", cP && "editing"].join()), dP = null === (RP = FP.find((PP => PP.categoryKey === GP))) || void 0 === RP ? void 0 : RP.tab, KP = null === dP, BP = sP[GP].items, QP = (0, kl.m)(BP), CP = PP => IP(PP, (0, oS.b)(PP, null)), MP = PP => PP.currency ? null === vP || void 0 === vP ? void 0 : vP[PP.currency] : void 0, UP = (0, AP.useRef)({
        props: PP,
        items: BP,
        selectedTab: dP
      });
      UP.current = {
        props: PP,
        items: BP,
        selectedTab: dP
      }, (0, AP.useEffect)((() => {
        var PP;
        null === (PP = aP.current) || void 0 === PP || PP.scrollTo({
          top: 0
        }), mP(null)
      }), [GP]), (0, Fl.e)((PP => !HP && vw.includes(PP.code) && !PP.ctrlKey && !PP.altKey && !PP.metaKey && !(0, Nl.isTypingInInput)()), (PP => {
        var JP, RP;
        (PP.stopPropagation(), PP.repeat) || (null === (JP = aP.current) || void 0 === JP || null === (RP = JP.querySelector(`.BedwarsTile[data-key-code="${PP.code}"]`)) || void 0 === RP || RP.click())
      }));
      const tP = PP => {
          rP((JP => [...JP, PP]))
        },
        bP = {
          attempt: (PP, JP, RP) => {
            const {
              props: AP,
              items: fP,
              selectedTab: sP
            } = UP.current, SP = fP[PP];
            if (!SP) return !1;
            if (RP && AP.awaitingPurchase) return !0;
            const GP = (0, oS.b)(SP, null),
              lP = (0, kl.z)(SP, AP.canAfford(SP, GP));
            if ("buy" !== lP) return JP.animate([{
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
            }), "short" === lP && SP.currency && tP({
              id: YP.current++,
              currency: SP.currency,
              amount: null
            }), !1;
            AP.buy(PP, SP), JP.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), SP.currency && GP > 0 && tP({
              id: YP.current++,
              currency: SP.currency,
              amount: GP
            });
            const wP = JP.querySelector(".BedwarsTileArtBox");
            if (wP && sP && !jw.includes(sP)) {
              const PP = wP.getBoundingClientRect(),
                JP = {
                  id: YP.current++,
                  item: SP,
                  left: PP.left,
                  top: PP.top,
                  size: PP.width,
                  drop: window.innerHeight - PP.top
                };
              oP((PP => [...PP, JP]))
            }
            return !0
          },
          showTip: (PP, JP) => {
            if (null === PP || null === JP) return void mP(null);
            const RP = JP.getBoundingClientRect();
            mP({
              itemKey: PP,
              left: RP.left + RP.width / 2,
              top: RP.top,
              bottom: RP.bottom
            })
          }
        },
        VP = (PP, JP, RP) => {
          var AP;
          const fP = BP[JP];
          return (0, jP.jsx)(Ml, {
            itemKey: JP,
            keyCode: null !== (AP = vw[RP]) && void 0 !== AP ? AP : null,
            touch: HP,
            item: fP,
            state: (0, kl.z)(fP, CP(fP)),
            currency: MP(fP),
            waiting: yP,
            actions: bP
          }, PP)
        },
        EP = NP.editable,
        uP = EP && {
          editing: null !== cP,
          disabled: NP.saving,
          toggle: () => {
            null === cP ? NP.start() : NP.finish(), wP(EP.categoryKey)
          }
        },
        PJ = iP ? BP[iP.itemKey] : void 0;
      ! function(PP, JP) {
        const RP = (0, AP.useRef)(PP);
        RP.current = PP, (0, AP.useEffect)((() => {
          const PP = () => {
            Iw = RP.current, JP(null)
          };
          return window.addEventListener("pointerdown", PP, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", PP, {
              capture: !0
            }), Iw = !1
          }
        }), [JP])
      }(void 0 !== PJ, mP);
      const JJ = {
        "--bwRows": Math.min(DP.maxRows, TP),
        "--bwCols": DP.columns,
        "--bwRepeat": "250ms"
      };
      return (0, jP.jsxs)("div", {
        className: SP()("BedwarsShopHost", {
          BedwarsShopTouch: HP,
          BedwarsShopScrolls: hP
        }),
        style: JJ,
        children: [(0, jP.jsxs)("div", {
          className: SP()("BedwarsShop", {
            BedwarsShopEditing: cP
          }),
          children: [(0, jP.jsx)("div", {
            ref: nP,
            className: "BedwarsShopClose"
          }), (0, jP.jsxs)("header", {
            ref: kP,
            className: "BedwarsShopHead",
            children: [(0, jP.jsx)(Pw, {
              tabs: FP,
              labels: qP,
              named: eP,
              selectedCategoryKey: GP,
              selectCategory: wP,
              quickBuyDot: ZP,
              disabled: PP => {
                let {
                  categoryKey: JP,
                  tab: RP
                } = PP;
                return null !== cP && ! function(PP, JP) {
                  return "quickBuy" === PP || Object.values(JP).some((PP => {
                    var JP;
                    return void 0 !== (null === (JP = PP.bedwars) || void 0 === JP ? void 0 : JP.pin)
                  }))
                }(RP, sP[JP].items)
              },
              editKey: uP,
              manageLobby: xP
            }), cP && EP && uP && (0, jP.jsx)(Kl, {
              count: cP.length,
              max: EP.maxPins,
              canReset: !el(cP, EP.defaults),
              onReset: () => {
                NP.setDraft([...EP.defaults])
              },
              onDone: uP.toggle
            }), !cP && (0, jP.jsx)(Sw, {
              currencyAmounts: vP,
              fx: OP,
              onFxEnd: PP => {
                rP((JP => JP.filter((JP => JP.id !== PP))))
              }
            })]
          }), (0, jP.jsxs)("div", {
            className: "BedwarsShopMain",
            children: [(0, jP.jsx)("div", {
              ref: aP,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                mP(null)
              },
              children: (0, jP.jsxs)("div", {
                className: "BedwarsShopWellInner",
                children: [KP && (0, jP.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: pP()
                }), QP.length > 0 && (0, jP.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": QP.length
                  },
                  children: QP.map(((PP, JP) => {
                    let {
                      stat: RP,
                      itemKey: AP
                    } = PP;
                    return VP(RP, AP, JP)
                  }))
                }), cP && EP && !KP && (0, jP.jsx)(bl, {
                  shopInfo: sP,
                  categoryKey: GP,
                  editable: EP,
                  draft: cP,
                  setDraft: NP.setDraft,
                  touch: HP,
                  tileStateOf: PP => (0, kl.z)(PP, CP(PP)),
                  currencyOf: MP,
                  keyCodes: vw
                }, GP), !cP && !KP && (0, jP.jsx)("div", {
                  className: "BedwarsShopGrid",
                  children: (0, kl.y)(BP).map(((PP, JP) => VP(PP, PP, QP.length + JP)))
                })]
              })
            }), (0, jP.jsx)(Rw, {
              scrollerRef: aP
            })]
          }), zP]
        }), iP && PJ && (0, jP.jsxs)("div", {
          className: SP()("BedwarsShopTip", {
            BedwarsShopTipBelow: iP.top < 120
          }),
          style: {
            "--bwTipX": `${iP.left}px`,
            top: iP.top < 120 ? iP.bottom : iP.top
          },
          children: [(0, jP.jsx)("b", {
            children: (0, jP.jsx)(dS.d, {
              text: null !== (fP = PJ.customTitle) && void 0 !== fP ? fP : iP.itemKey
            })
          }), (0, jP.jsx)(dS.d, {
            text: PJ.description
          })]
        }), XP.map((PP => (0, jP.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: PP.left,
            top: PP.top,
            width: PP.size,
            height: PP.size,
            "--bwDrop": `${PP.drop}px`
          },
          onAnimationEnd: () => {
            oP((JP => JP.filter((JP => JP.id !== PP.id))))
          },
          children: PP.item.image && (0, jP.jsx)(qS, {
            item: PP.item
          })
        }, PP.id)))]
      })
    }

    function zw(PP) {
      let {
        currency: JP,
        info: RP,
        smaller: fP,
        show: sP
      } = PP;
      const GP = (0, AP.useRef)(null);
      (0, fw.h)(JP, GP, sP);
      const lP = (0, fw.k)(JP, RP.amount);
      return (0, jP.jsxs)("div", {
        className: SP()("ShopCurrencyDiv", {
          SmallText: fP
        }),
        children: [(0, jP.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, jP.jsx)("div", {
            ref: GP,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: RP.iconColour
            },
            children: (0, jP.jsx)(Dl, {
              iconName: RP.icon
            })
          }), "\xa0", (0, Aw.b)(lP, 6)]
        }), void 0 !== RP.subtext && RP.subtext.length > 0 && (0, jP.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, jP.jsx)(dS.d, {
            text: RP.subtext
          })
        })]
      })
    }
    class pw {
      constructor(PP) {
        this.info = PP
      }
      static fromShopInfo(PP) {
        const JP = {};
        for (const RP in PP) {
          const AP = !0 === PP[RP].redDot && !0 !== PP[RP].forceRemoveRedDot;
          JP[RP] = {
            redDot: AP,
            items: {}
          };
          for (const fP in PP[RP].items) {
            const AP = PP[RP].items[fP],
              sP = !0 === AP.redDot && !0 !== AP.forceRemoveRedDot;
            JP[RP].items[fP] = {
              redDot: sP
            }
          }
        }
        return new pw(JP)
      }
      anyCategoryHasRedDots() {
        for (const PP in this.info)
          if (this.categoryHasRedDot(PP)) return !0;
        return !1
      }
      doesCategoryExist(PP) {
        return !(0, VR.J)(this.info[PP])
      }
      categoryHasRedDot(PP) {
        return !0 === this.info[PP].redDot
      }
      updateCategoryRedDot(PP, JP) {
        this.info[PP].redDot = JP
      }
      doesItemExist(PP, JP) {
        return this.doesCategoryExist(PP) && !(0, VR.J)(this.info[PP].items[JP])
      }
      itemHasRedDot(PP, JP) {
        return !0 === this.info[PP].items[JP].redDot
      }
      updateItemRedDot(PP, JP, RP) {
        this.info[PP].items[JP].redDot = RP
      }
      shallowCopy() {
        return new pw(this.info)
      }
    }

    function xw(PP, JP) {
      return `${PP}\x1f${JP}`
    }

    function Lw(PP, JP, RP) {
      const AP = pw.fromShopInfo(PP);
      for (const GP in PP) {
        var fP;
        if (RP.doesCategoryExist(GP)) {
          (null === (fP = JP[GP]) || void 0 === fP ? void 0 : fP.redDot) === PP[GP].redDot && AP.updateCategoryRedDot(GP, RP.categoryHasRedDot(GP));
          for (const fP in PP[GP].items) {
            var sP, SP;
            RP.doesItemExist(GP, fP) && ((null === (sP = JP[GP]) || void 0 === sP || null === (SP = sP.items[fP]) || void 0 === SP ? void 0 : SP.redDot) === PP[GP].items[fP].redDot && AP.updateItemRedDot(GP, fP, RP.itemHasRedDot(GP, fP)))
          }
        }
      }
      return AP
    }

    function Hw(PP, JP, RP, AP, fP) {
      if (null !== JP && !AP) return JP;
      if (null === RP || !PP[RP] || fP && !AP) {
        const JP = (0, kl.p)(PP);
        return JP.length > 0 ? JP[0] : null
      }
      return RP
    }

    function Zw(PP, JP, RP) {
      if ((0, VR.J)(PP) || 0 === Object.keys(PP).length) return {
        shopInfo: {},
        redDotInfo: pw.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: AP,
        autoSelectCategory: fP
      } = function(PP) {
        const JP = XP.siteUsedData[XP.siteUsed].adConfig.showRewardedAds,
          RP = {};
        let AP = null;
        for (const fP in PP) {
          const sP = PP[fP],
            SP = {};
          let GP = !1;
          for (const PP in sP.items) {
            const RP = sP.items[PP];
            (0, oS.i)(RP, JP) && (SP[PP] = RP, GP = !0)
          }
          GP && (RP[fP] = {
            ...sP,
            items: SP
          }, !0 === sP.autoSelectCategory && (AP = fP))
        }
        return {
          shopInfo: RP,
          autoSelectCategory: AP
        }
      }(PP);
      return {
        shopInfo: AP,
        redDotInfo: Lw(AP, JP.shopInfo, JP.redDotInfo),
        selectedCategoryKey: Hw(AP, fP, JP.selectedCategoryKey, RP, (0, kl.r)(AP) && !(0, kl.r)(JP.shopInfo))
      }
    }

    function nw(PP, JP, RP, AP, fP) {
      const sP = {},
        SP = (PP, JP, SP, GP) => {
          var lP, wP;
          const IP = xw(PP, JP),
            gP = null !== (lP = RP[IP]) && void 0 !== lP ? lP : RP[JP];
          if (null !== (wP = GP.userInput) && void 0 !== wP && wP.type) switch (GP.userInput.type) {
            case "dropdown": {
              var jP;
              const PP = !gP || !GP.userInput.dropdownOptions.some((PP => (0, oS.f)(PP) === gP)),
                JP = GP.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === SP || void 0 === SP || null === (jP = SP.userInput) || void 0 === jP ? void 0 : jP.type) || JSON.stringify(SP.userInput.dropdownOptions) !== JSON.stringify(GP.userInput.dropdownOptions)),
                RP = GP.userInput,
                AP = !(0, VR.J)(RP.initialValue) && RP.dropdownOptions.some((PP => (0, oS.f)(PP) === RP.initialValue));
              var vP;
              if (PP || JP)
                if (AP) sP[IP] = null !== (vP = GP.userInput.initialValue) && void 0 !== vP ? vP : null;
                else GP.userInput.dropdownOptions.length > 0 ? sP[IP] = (0, oS.f)(GP.userInput.dropdownOptions[0]) : sP[IP] = null;
              else sP[IP] = gP;
              return
            }
            case "text":
            case "number":
              var yP, zP, pP;
              if ((null === SP || void 0 === SP ? void 0 : SP.userInput) !== GP.userInput) sP[IP] = null !== (yP = null !== (zP = GP.userInput.initialValue) && void 0 !== zP ? zP : gP) && void 0 !== yP ? yP : "";
              else sP[IP] = null !== (pP = null !== gP && void 0 !== gP ? gP : GP.userInput.initialValue) && void 0 !== pP ? pP : "";
              return;
            case "color":
              var xP, LP, HP;
              if ((null === SP || void 0 === SP ? void 0 : SP.userInput) !== GP.userInput) sP[IP] = null !== (xP = null !== (LP = GP.userInput.initialValue) && void 0 !== LP ? LP : gP) && void 0 !== xP ? xP : "#000000";
              else sP[IP] = null !== (HP = null !== gP && void 0 !== gP ? gP : GP.userInput.initialValue) && void 0 !== HP ? HP : "#000000";
              return;
            case "player": {
              const PP = (0, oS.g)(AP, fP, GP.userInput);
              return void(gP && PP.includes(gP) ? sP[IP] = gP : sP[IP] = PP.length > 0 ? PP[0] : null)
            }
          }
        };
      for (const lP in PP)
        for (const RP in PP[lP].items) {
          var GP;
          const AP = PP[lP].items[RP];
          SP(lP, RP, null === (GP = JP[lP]) || void 0 === GP ? void 0 : GP.items[RP], AP)
        }
      return sP
    }
    const Dw = (0, AP.memo)((function(PP) {
      let {
        show: JP
      } = PP;
      const RP = (0, pR.i)("players", Yw),
        fP = (0, pR.i)("players", iw),
        sP = (0, MS.b)(),
        [GP, lP] = (0, AP.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: pw.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        gP = (0, AP.useRef)(""),
        vP = (0, AP.useRef)(null),
        zP = (0, AP.useRef)(0),
        pP = (0, AP.useRef)(void 0),
        xP = (0, AP.useRef)(null),
        LP = (0, AP.useRef)(GP),
        ZP = (0, AP.useRef)(null),
        nP = (0, AP.useRef)(!1),
        TP = GP.redDotInfo.anyCategoryHasRedDots(),
        [hP, aP] = (0, AP.useState)(null),
        YP = (0, AP.useRef)(!1);
      let iP = !1,
        mP = 0,
        OP = 0;
      if (GP.currencyAmounts) {
        for (const PP in GP.currencyAmounts) {
          var rP;
          const JP = GP.currencyAmounts[PP];
          JP.hidden || (mP++, (null === (rP = JP.subtext) || void 0 === rP ? void 0 : rP.length) > 0 && OP++)
        }
        iP = mP + OP > 4
      }(0, AP.useEffect)((() => {
        ER.m.lg("showShopIconRedDot", TP, !0)
      }), [TP]), (0, AP.useEffect)((() => {
        DP.gameBridge.send("setShopOpen", JP), JP || (clearTimeout(pP.current), lP((PP => PP.awaitingPurchase ? {
          ...PP,
          awaitingPurchase: !1
        } : PP)))
      }), [JP]), (0, AP.useEffect)((() => () => {
        DP.gameBridge.send("setShopOpen", !1), clearTimeout(pP.current)
      }), []), (0, AP.useEffect)((() => {
        var PP;
        LP.current = GP, (0, dl.b)((null !== (PP = ZP.current) && void 0 !== PP ? PP : GP).shopInfo, GP.currencyAmounts)
      }), [GP]), (0, AP.useEffect)((() => {
        if (null === hP) return;
        return (0, QS.d)("pointerdown", (PP => {
          const JP = PP.target;
          null !== JP && void 0 !== JP && JP.closest(".ShopItem") || aP(null)
        }))
      }), [hP]);
      const XP = PP => {
          lP((JP => ({
            ...JP,
            ...PP
          })))
        },
        oP = PP => {
          var JP;
          clearTimeout(null === (JP = GP.onBoughtInfo) || void 0 === JP ? void 0 : JP.timeout);
          const RP = setTimeout((() => {
            XP({
              onBoughtInfo: null
            })
          }), tS.d);
          gP.current = PP, XP({
            onBoughtInfo: {
              text: PP,
              timeout: RP,
              categoryKey: vP.current
            }
          })
        },
        NP = PP => {
          const JP = Zw(PP, GP, !0);
          return (0 === Object.keys(JP.shopInfo).length || nP.current && !(0, kl.r)(JP.shopInfo)) && WP.e.set({
            openEverythingMenuName: null
          }), {
            ...JP,
            userInputsPerItem: nw(JP.shopInfo, GP.shopInfo, GP.userInputsPerItem, RP, fP)
          }
        },
        cP = () => {
          var PP;
          return null !== (PP = ZP.current) && void 0 !== PP ? PP : GP
        },
        FP = PP => {
          const JP = cP(),
            RP = Zw(PP, JP, !1);
          ZP.current = RP, (0, dl.b)(RP.shopInfo, LP.current.currencyAmounts);
          const AP = RP.redDotInfo.anyCategoryHasRedDots();
          AP !== JP.redDotInfo.anyCategoryHasRedDots() && ER.m.lg("showShopIconRedDot", AP, !0)
        },
        kP = () => {
          const PP = ZP.current;
          null !== PP && (ZP.current = null, lP((JP => {
            const AP = nw(PP.shopInfo, JP.shopInfo, JP.userInputsPerItem, RP, fP);
            return {
              ...JP,
              ...PP,
              userInputsPerItem: AP
            }
          })))
        },
        qP = (PP, JP, RP) => {
          const AP = GP.selectedCategoryKey,
            fP = xw(AP, PP),
            sP = null !== RP && void 0 !== RP ? RP : GP.userInputsPerItem[fP],
            SP = {
              categoryKey: AP,
              itemKey: PP,
              userInput: sP
            };
          if (vP.current = AP, JP.isRewardedAd) {
            if (Date.now() - zP.current < 5e3) return;
            (0, VJ.Q)((() => {
              var RP, AP, sP;
              console.log("bought rewarded ad");
              const GP = ZP.current,
                lP = (null !== GP && void 0 !== GP ? GP : LP.current).shopInfo,
                wP = SP.categoryKey ? null === (RP = lP[SP.categoryKey]) || void 0 === RP ? void 0 : RP.items[PP] : null;
              if (!wP || !wP.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (AP = JP.userInput) || void 0 === AP ? void 0 : AP.type) === (null === wP || void 0 === wP || null === (sP = wP.userInput) || void 0 === sP ? void 0 : sP.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: IP,
                userInputsPerItem: gP
              } = LP.current, jP = KP.current;
              SP.userInput = (null === GP ? gP : nw(GP.shopInfo, IP, gP, jP.playerIds, jP.localPlayerId))[fP], DP.gameBridge.send("buyShopItem", SP), JP.onBoughtMessage && oP(JP.onBoughtMessage)
            })), zP.current = Date.now()
          } else {
            DP.gameBridge.send("buyShopItem", SP), XP({
              awaitingPurchase: !0
            }), clearTimeout(pP.current), pP.current = setTimeout((() => {
              xP.current = null, XP({
                awaitingPurchase: !1
              })
            }), 1e3);
            const PP = (0, oS.b)(JP, sP);
            if (xP.current = null, !isNaN(PP) && (0, tS.g)(GP.currencyAmounts, JP.currency)) {
              0 !== PP && (xP.current = {
                currency: JP.currency,
                amountBefore: GP.currencyAmounts[JP.currency].amount
              });
              const RP = {
                ...GP.currencyAmounts
              };
              RP[JP.currency].amount -= PP, XP({
                currencyAmounts: RP
              })
            }
            JP.onBoughtMessage && oP(JP.onBoughtMessage)
          }
        },
        eP = (PP, JP) => {
          if (null === JP || !PP.shopInfo[JP]) return PP;
          let RP = PP.redDotInfo;
          return RP.categoryHasRedDot(JP) && (RP.updateCategoryRedDot(JP, !1), RP = RP.shallowCopy()), {
            ...PP,
            selectedCategoryKey: JP,
            redDotInfo: RP
          }
        },
        dP = PP => {
          kP(), lP((JP => eP(JP, PP)))
        };
      (0, hR.h)(CS.m, (() => {
        kP(), lP((PP => {
          const JP = (0, CS.q)((0, kl.p)(PP.shopInfo), PP.selectedCategoryKey, (JP => (0, CS.i)(PP.shopInfo[JP].items)));
          return JP === PP.selectedCategoryKey ? PP : eP(PP, JP)
        }))
      })), (0, hR.h)("showShopFromServer", (PP => {
        let {
          toggle: RP,
          rJ: AP
        } = PP;
        const fP = 0 !== Object.keys(cP().shopInfo).length;
        AP && dP(AP), !fP || RP && JP ? WP.e.set({
          openEverythingMenuName: null
        }) : WP.e.set({
          openEverythingMenuName: EJ.r.SHOP
        })
      })), (0, hR.h)(tS.h, (PP => {
        dP(PP), WP.e.set({
          openEverythingMenuName: EJ.r.SHOP
        })
      })), (0, hR.h)("closeShopOnDamaged", (() => {
        JP && WP.e.set({
          openEverythingMenuName: null
        })
      })), (0, hR.h)("overShopInfo", (PP => {
        oP(PP)
      })), (0, HP.i)("currencyAmounts", (PP => {
        var JP;
        const RP = xP.current;
        RP && (null === PP || void 0 === PP || null === (JP = PP[RP.currency]) || void 0 === JP ? void 0 : JP.amount) === RP.amountBefore ? XP({
          currencyAmounts: PP
        }) : (xP.current = null, XP({
          currencyAmounts: PP,
          awaitingPurchase: !1
        }))
      })), (0, HP.i)("shopInfo", (PP => {
        JP ? XP({
          ...NP(PP),
          awaitingPurchase: !1
        }) : FP(PP)
      })), (0, AP.useLayoutEffect)((() => {
        JP && (nP.current = (0, kl.r)(cP().shopInfo), kP())
      }), [JP]);
      const KP = (0, AP.useRef)({
        playerIds: RP,
        localPlayerId: fP
      });
      (0, AP.useEffect)((() => {
        KP.current.playerIds === RP && KP.current.localPlayerId === fP || (KP.current = {
          playerIds: RP,
          localPlayerId: fP
        }, JP ? lP((PP => {
          const JP = NP(PP.shopInfo);
          return {
            ...PP,
            ...JP
          }
        })) : FP(cP().shopInfo))
      }), [RP, fP]);
      const BP = GP.selectedCategoryKey,
        QP = (0, VG.e)(),
        MP = (PP, JP) => (0, tS.e)(GP.currencyAmounts, PP, JP),
        UP = (PP, JP) => {
          var RP, AP, fP;
          const sP = xw(BP, PP),
            lP = GP.shopInfo[BP].items[PP],
            gP = QP ? lP : function(PP) {
              var JP, RP, AP, fP, sP;
              const SP = PP.ifHyperRankUnsold;
              if (!SP) return PP;
              return {
                ...PP,
                canBuy: null !== (JP = SP.canBuy) && void 0 !== JP ? JP : PP.canBuy,
                buyButtonText: null !== (RP = SP.buyButtonText) && void 0 !== RP ? RP : PP.buyButtonText,
                customTitle: null !== (AP = SP.customTitle) && void 0 !== AP ? AP : PP.customTitle,
                description: null !== (fP = SP.description) && void 0 !== fP ? fP : PP.description,
                hidden: null !== (sP = SP.hidden) && void 0 !== sP ? sP : PP.hidden
              }
            }(lP);
          if (gP.hidden) return null;
          const vP = GP.userInputsPerItem[sP],
            yP = (0, oS.b)(gP, vP),
            zP = MP(gP, yP),
            pP = gP.enchant,
            xP = pP ? (0, CP.Eb)(null !== (RP = gP.customTitle) && void 0 !== RP ? RP : PP, {
              colour: CP.wb[pP.tier]
            }) : null !== (AP = gP.customTitle) && void 0 !== AP ? AP : PP,
            LP = JP => {
              const RP = null !== JP && void 0 !== JP ? JP : vP,
                AP = void 0 !== JP ? (0, oS.b)(gP, JP) : yP;
              MP(gP, AP) && null !== RP && qP(PP, gP, JP);
              let fP = GP.redDotInfo;
              fP.itemHasRedDot(BP, PP) && (fP.updateItemRedDot(BP, PP, !1), fP = fP.shallowCopy()), XP({
                redDotInfo: fP
              })
            };
          return gP.hyperRankOffer && !gP.userInput ? (0, jP.jsx)(KS.d, {
            title: xP,
            buttonText: gP.buyButtonText,
            onClick: () => {
              LP()
            }
          }, sP) : (0, jP.jsxs)("div", {
            className: SP()("ShopItem", {
              ShopItemNoInput: !gP.userInput,
              ShopItemNoInputCanBuy: !gP.userInput && zP,
              ShopItemNoInputSelected: gP.isSelected,
              ShopItemEnchant: !!pP
            }),
            "data-pad-focusable": !gP.userInput || void 0,
            "data-pad-unavailable": !gP.userInput && !zP || void 0,
            "data-pad-repeat": null !== (fP = (0, CS.d)(gP)) && void 0 !== fP ? fP : void 0,
            "data-pad-repeat-wait": GP.awaitingPurchase || void 0,
            onClick: () => {
              if (pP && YP.current) {
                if (hP !== sP) return void aP(sP);
                aP(null)
              }
              gP.userInput || LP()
            },
            onPointerDown: PP => {
              pP && (YP.current = (0, cS.r)(PP))
            },
            onPointerEnter: PP => {
              pP && !(0, cS.r)(PP) && aP(sP)
            },
            onPointerLeave: PP => {
              pP && !(0, cS.r)(PP) && aP((PP => PP === sP ? null : PP))
            },
            style: {
              zIndex: Object.keys(GP.shopInfo[BP].items).length - JP
            },
            children: [GP.redDotInfo.itemHasRedDot(BP, PP) && (0, jP.jsx)(wP.d, {
              top: "-6px",
              right: "-6px"
            }), gP.badge && (0, jP.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, jP.jsx)("div", {
                className: SP()("ShopBadgeMain", gP.badge.type),
                children: (0, jP.jsx)(dS.d, {
                  text: gP.badge.text
                })
              })
            }), (0, jP.jsx)("div", {
              className: "ShopItemLeft",
              children: gP.image && (0, jP.jsx)(qS, {
                item: gP,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, jP.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, jP.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, jP.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, jP.jsx)(dS.d, {
                    text: xP
                  })
                }), (0, jP.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, jP.jsx)(dS.d, {
                    text: gP.description
                  })
                })]
              }), gP.userInput && (0, jP.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: PP => {
                  PP.stopPropagation()
                },
                children: [(0, jP.jsx)(hw, {
                  item: gP,
                  currInput: vP,
                  updateInput: JP => {
                    ((PP, JP, RP) => {
                      const AP = xw(PP, JP),
                        fP = {
                          ...GP.userInputsPerItem
                        };
                      fP[AP] = RP, XP({
                        userInputsPerItem: fP
                      })
                    })(BP, PP, JP)
                  },
                  onSubmit: PP => {
                    LP(PP)
                  }
                }), ("dropdown" !== gP.userInput.type || !gP.userInput.autoSubmit) && (0, jP.jsx)(IP.c, {
                  className: "ItemCostButton",
                  disabled: !zP && null !== vP,
                  onClick: () => {
                    LP()
                  },
                  children: (0, jP.jsx)(Tw, {
                    item: gP,
                    cost: yP,
                    currencyAmounts: GP.currencyAmounts
                  })
                })]
              })]
            }), !gP.userInput && (0, jP.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, jP.jsx)(Tw, {
                item: gP,
                cost: yP,
                currencyAmounts: GP.currencyAmounts
              })
            }), pP && hP === sP && (0, jP.jsxs)("div", {
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, jP.jsx)(dS.d, {
                text: xP
              }), (0, jP.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, jP.jsx)(dS.d, {
                  text: (0, NS.c)("", pP.enchantments, pP.enchantmentData)
                })
              })]
            })]
          }, sP)
        },
        tP = function(PP) {
          for (const JP in PP)
            if (PP[JP].smp) return !0;
          return !1
        }(GP.shopInfo),
        bP = jG(GP.shopInfo, BP),
        VP = function(PP, JP) {
          var RP;
          return !!JP && !(null === (RP = PP[JP]) || void 0 === RP || !RP.loadout)
        }(GP.shopInfo, BP),
        EP = () => {
          (0, US.f)({
            page: (0, US.b)(),
            source: "shop"
          })
        },
        uP = (0, kl.r)(GP.shopInfo),
        PJ = uP && JP,
        JJ = () => {
          var PP, RP;
          return (0, jP.jsxs)(jP.Fragment, {
            children: [(null === (PP = GP.shopInfo[BP]) || void 0 === PP ? void 0 : PP.description) && (0, jP.jsx)("div", {
              className: "ShopCategoryDescription",
              children: (0, jP.jsx)(dS.d, {
                text: GP.shopInfo[BP].description
              })
            }), JP && (0, jP.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, tS.l)(null === (RP = GP.shopInfo[BP]) || void 0 === RP ? void 0 : RP.items).map(((PP, JP) => UP(PP, JP)))
            })]
          })
        },
        RJ = (0, jP.jsx)("div", {
          className: SP()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== GP.onBoughtInfo
          }),
          children: (0, jP.jsx)(dS.d, {
            text: gP.current
          })
        });
      return (0, jP.jsxs)(rS.e, {
        className: SP()("Menu ShopBody", {
          ShopBodyBedwars: PJ
        }),
        show: JP,
        children: [PJ && GP.shopInfo[BP] && (0, jP.jsx)(yw, {
          shopInfo: GP.shopInfo,
          selectedCategoryKey: BP,
          selectCategory: dP,
          buy: qP,
          canAfford: MP,
          currencyAmounts: GP.currencyAmounts,
          awaitingPurchase: GP.awaitingPurchase,
          message: RJ,
          renderCategoryRows: JJ,
          manageLobby: sP ? EP : null
        }), 0 !== Object.keys(GP.shopInfo).length && !uP && (0, jP.jsxs)(jP.Fragment, {
          children: [(0, jP.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, jP.jsx)(yP, {
              items: yl(GP.shopInfo).map((PP => {
                var JP;
                return PP === gl ? {
                  id: PP,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: PP,
                  title: null !== (JP = GP.shopInfo[PP].customTitle) && void 0 !== JP ? JP : PP,
                  redDot: GP.redDotInfo.categoryHasRedDot(PP)
                }
              })),
              link: sP ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: EP
              } : void 0,
              selectedItemId: VP ? gl : BP,
              onClick: PP => {
                PP !== gl ? dP(PP) : VP || dP(jl(GP.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, CS.h)(BP)
            }), (0, jP.jsx)("div", {
              className: "MenuSideBarFooter",
              children: GP.currencyAmounts && Object.keys(GP.currencyAmounts).map((PP => {
                const RP = GP.currencyAmounts[PP];
                return RP.hidden ? null : (0, jP.jsx)(zw, {
                  currency: PP,
                  info: RP,
                  smaller: iP,
                  show: JP
                }, PP)
              }))
            })]
          }), (0, jP.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [tP && (0, jP.jsx)(ll, {
              show: JP,
              shopInfo: GP.shopInfo,
              selectedCategoryKey: BP,
              buy: (PP, JP, RP) => {
                qP(PP, JP, RP)
              },
              canAfford: MP,
              message: GP.onBoughtInfo
            }), VP && JP && (0, jP.jsxs)(jP.Fragment, {
              children: [RJ, (0, jP.jsx)(Wl, {
                shopInfo: GP.shopInfo,
                selectedCategoryKey: BP,
                selectCategory: dP,
                buy: qP,
                canAfford: MP,
                currencyAmounts: GP.currencyAmounts
              })]
            }), null === bP && !VP && (0, jP.jsxs)(jP.Fragment, {
              children: [RJ, (0, jP.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, jP.jsx)("div", {
                  className: "ShopItemsInner",
                  children: JJ()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function Tw(PP) {
      let {
        item: JP,
        cost: RP,
        currencyAmounts: AP
      } = PP;
      const fP = !isNaN(RP) && 0 !== RP && (0, tS.g)(AP, JP.currency);
      let sP = null;
      return JP.buyButtonText ? sP = JP.buyButtonText : fP ? (sP = RP, JP.sell && (sP = -1 * RP), sP = sP.toString()) : 0 === RP ? sP = "Free" : JP.isRewardedAd && (sP = "Watch ad"), (0, VR.J)(sP) || " " === sP ? null : (0, jP.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [fP && (0, jP.jsx)("div", {
          style: {
            color: AP[JP.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, jP.jsx)(Dl, {
            iconName: AP[JP.currency].icon
          })
        }), (0, jP.jsx)("div", {
          className: "BuyItemCost",
          children: (0, jP.jsx)(dS.d, {
            text: sP
          })
        })]
      })
    }

    function hw(PP) {
      let {
        item: JP,
        currInput: RP,
        updateInput: fP,
        onSubmit: sP
      } = PP;
      const {
        t: SP
      } = (0, lP.A)(), GP = (0, AP.useRef)(null);
      if ((0, AP.useEffect)((() => {
          const PP = GP.current;
          PP && PP.value !== RP && document.activeElement !== PP && (PP.value = null !== RP && void 0 !== RP ? RP : "")
        }), [RP]), !JP.userInput) return null;
      let wP = JP.userInput;
      if (nP.featureFlags.sanitizeShopInput && "text" === JP.userInput.type && (wP = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === wP.type || "number" === wP.type) {
        var IP, gP;
        console.assert(void 0 !== RP, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(JP)}`);
        const PP = "text" === wP.type && wP.wordCharsOnly;
        return (0, jP.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, jP.jsx)(aP.b, {
            className: "ShopItemUserInputText",
            placeholderText: SP(wP.placeholderText),
            defaultValue: RP,
            domRef: GP,
            onValueChange: (JP, RP) => {
              !0 === PP && (JP = (0, Gs.rb)(JP)), GP.current.value = JP, fP(JP)
            },
            onEnter: sP,
            type: wP.type
          }, (null !== (IP = wP.initialValue) && void 0 !== IP ? IP : "") + (null !== (gP = wP.placeholderText) && void 0 !== gP ? gP : ""))
        })
      }
      if ("dropdown" === wP.type) {
        console.assert(void 0 !== RP, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(JP)}`);
        const PP = wP.autoSubmit;
        return (0, jP.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, jP.jsx)(yR.c, {
            revealOnOpen: !0,
            options: wP.dropdownOptions.map((PP => (0, oS.f)(PP))),
            value: RP,
            onChange: JP => {
              let {
                value: RP
              } = JP;
              fP(RP), PP && sP(RP)
            }
          })
        })
      }
      return "player" === wP.type ? (0, jP.jsx)(aw, {
        userInput: wP,
        currInput: RP,
        updateInput: fP
      }) : "color" === wP.type ? (0, jP.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, jP.jsx)("input", {
          type: "color",
          value: RP,
          onChange: PP => {
            fP(PP.target.value)
          }
        })
      }) : null
    }

    function aw(PP) {
      let {
        userInput: JP,
        currInput: RP,
        updateInput: AP
      } = PP;
      const fP = (0, pR.l)("players"),
        sP = (0, pR.l)("hiddenPlayerNames"),
        SP = (0, oS.g)(fP.ids, fP.localId, JP);
      return (0, jP.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, jP.jsx)(yR.c, {
          revealOnOpen: !0,
          options: SP.map((PP => {
            const {
              name: JP
            } = fP.byId[PP];
            return {
              value: PP,
              label: null === JP ? "" : (0, BS.h)(JP, sP)
            }
          })),
          value: RP,
          onChange: PP => {
            let {
              value: JP
            } = PP;
            AP(JP)
          }
        })
      })
    }

    function Yw(PP) {
      let {
        ids: JP
      } = PP;
      return JP
    }

    function iw(PP) {
      let {
        localId: JP
      } = PP;
      return JP
    }
    var Ww = RP(1993);
    const mw = (0, RP(1740).i)((PP => PP.PadLobbyShortcuts)),
      Ow = (0, AP.lazy)((() => Promise.resolve().then((() => RP(6354))).then((PP => ({
        default: PP.Lobbyleaderboard
      }))))),
      rw = (0, AP.lazy)((() => RP.e(289).then((() => RP(45588))).then((PP => ({
        default: PP.LobbyManageView
      })))));

    function Xw(PP) {
      let {
        show: JP
      } = PP;
      return JP ? (0, jP.jsx)(ow, {}) : null
    }

    function ow() {
      const PP = (0, MS.b)();
      return (0, jP.jsxs)(jP.Fragment, {
        children: [(0, jP.jsx)(mw, {}), (0, jP.jsxs)(AP.Suspense, {
          fallback: (0, jP.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, jP.jsx)(YP.b, {})
          }),
          children: [PP && (0, jP.jsx)(rw, {
            leaderboard: (0, jP.jsx)(Ow, {})
          }), !PP && (0, jP.jsx)(Ow, {})]
        })]
      })
    }
    RP(4251);
    var Nw = RP(1909),
      Fw = RP(3782),
      kw = RP(4275),
      qw = RP(1792),
      ew = RP(4364),
      dw = RP(4278),
      Kw = RP(4543),
      Bw = RP(2970),
      Qw = RP(4681),
      Cw = RP(2964),
      Mw = RP(6362),
      Uw = RP(924),
      tw = RP(4490);
    const bw = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var Vw = RP(2876),
      Ew = RP(4673),
      uw = RP(4690),
      PI = RP(4652),
      JI = RP(1925),
      RI = RP(5753),
      AI = RP(5257),
      fI = RP(4880);

    function sI(PP) {
      let {
        wearer: JP
      } = PP;
      return (0, jP.jsx)(fI.c, {
        className: "HyperRankShowcase",
        wearer: JP,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var SI = RP(4627),
      GI = RP(2897);
    const lI = RP.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function wI() {
      (0, GI.g)(lI, {
        lowPriority: !1
      })
    }

    function II() {
      const {
        t: PP
      } = (0, lP.A)(), [JP, RP] = (0, AP.useState)("starting"), fP = (0, AP.useRef)(null), sP = (0, iR.d)(), SP = (0, AP.useRef)(null), wP = (0, AP.useCallback)((() => {
        const PP = fP.current;
        null !== PP.error && PP.load();
        const JP = PP.play();
        SP.current = JP, JP.catch((PP => {
          (0, RI.e)("Failed to play Super Rank video", PP), sP.current && SP.current === JP && RP("failed")
        }))
      }), [sP]);
      return (0, AP.useEffect)((() => {
        const PP = fP.current;
        let JP;

        function RP() {
          clearTimeout(JP), JP = setTimeout(wP, 3e3)
        }
        return wP(), PP.addEventListener("ended", RP), () => {
          clearTimeout(JP), PP.removeEventListener("ended", RP)
        }
      }), [wP]), (0, jP.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, jP.jsx)("video", {
          ref: fP,
          src: `${bJ.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: lI,
          muted: !0,
          playsInline: !0,
          controls: "playing" === JP,
          onPlaying: () => {
            RP("playing")
          },
          onError: () => {
            RP("failed")
          }
        }), ("failed" === JP || "loading" === JP) && (0, jP.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, jP.jsx)(IP.c, {
            ariaLabel: PP("general:play"),
            loading: "loading" === JP,
            onClick: () => {
              RP("loading"), wP()
            },
            touchPressOn: "pointerup",
            children: (0, jP.jsx)(GP.b, {
              name: "play"
            })
          })
        })]
      })
    }

    function gI(PP) {
      let {
        tierId: JP,
        wearer: RP,
        onBack: AP,
        cta: fP,
        recipient: sP,
        afterCta: GP
      } = PP;
      const {
        t: wP
      } = (0, lP.A)(), gP = "hyper" === (0, UP.l)(JP).look;
      return (0, jP.jsxs)("div", {
        className: SP()("StoreSuperRankDetail", {
          StoreHyperRankDetail: gP
        }),
        children: [(0, jP.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, jP.jsx)(IP.b, {
            className: "StoreDetailBackButton",
            onClick: AP,
            padBack: !0,
            children: wP("general:back")
          }), (0, jP.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, jP.jsx)(UP.e, {
              tierId: JP
            })
          }), sP]
        }), (0, jP.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [gP && (0, jP.jsx)(sI, {
            wearer: RP
          }), !gP && (0, jP.jsx)(II, {}), (0, jP.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [gP && (0, jP.jsx)(SI.c, {}), !gP && (0, jP.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, jP.jsx)(AI.c, {
                tierId: JP
              })
            }), (0, jP.jsxs)("div", {
              className: "StoreTileActions",
              children: [fP, GP]
            })]
          })]
        })]
      })
    }

    function jI() {
      const {
        t: PP
      } = (0, lP.A)();
      return (0, jP.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, jP.jsxs)("li", {
          children: [(0, jP.jsx)(GP.b, {
            name: "check"
          }), (0, jP.jsx)(PI.h, {
            text: PP("store:colourfulNames")
          })]
        }), (0, jP.jsxs)("li", {
          children: [(0, jP.jsx)(GP.b, {
            name: "check"
          }), PP("store:perkCapes")]
        }), (0, jP.jsxs)("li", {
          children: [(0, jP.jsx)(GP.b, {
            name: "check"
          }), PP("store:perkNoAdverts")]
        }), (0, jP.jsxs)("li", {
          children: [(0, jP.jsx)(GP.b, {
            name: "check"
          }), PP("store:perkFriends", {
            count: (0, dJ.e)(["super"])
          })]
        })]
      })
    }

    function vI(PP, JP) {
      return 1 === JP ? PP("store:oneDayLeft") : PP("store:daysLeft", {
        days: JP
      })
    }

    function yI(PP) {
      let {
        daysLeft: JP,
        totalDays: RP,
        urgent: AP
      } = PP;
      const {
        t: fP
      } = (0, lP.A)(), sP = RP > 0 ? Math.min(1, Math.max(.03, JP / RP)) : 1;
      return (0, jP.jsxs)("div", {
        className: SP()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: AP
        }),
        children: [(0, jP.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: vI(fP, JP)
        }), (0, jP.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, jP.jsx)("i", {
            style: {
              width: 100 * sP + "%"
            }
          })
        })]
      })
    }

    function zI(PP) {
      var JP;
      let {
        state: RP,
        urgent: fP,
        daysLeft: sP,
        totalDays: GP,
        recipientHasSuperRank: wP,
        busy: IP,
        highlight: gP,
        onOpen: vP,
        onAct: yP,
        onNeedRecipient: zP,
        wearer: pP,
        live: xP,
        portrait: LP
      } = PP;
      const {
        t: HP
      } = (0, lP.A)(), ZP = Date.now(), DP = (0, UP.r)(ZP), TP = "hyper" === DP.look, hP = TP ? void 0 : wI, aP = (0, PI.n)(RP), YP = (0, UP.s)(ZP), {
        days: iP
      } = YP.product, WP = HP("store:recipientHasSuperRank", {
        giftDays: iP
      }), mP = null === (JP = FJ("subscribed" === RP)) || void 0 === JP ? void 0 : JP.text, OP = TP && !aP && "subscribed" !== RP && "pending" !== RP && (0, lJ.subscriptionsSold)() && !(0, nP.isMobileApp)(), [rP, XP] = (0, AP.useState)(!0);
      return (0, jP.jsxs)("div", {
        className: SP()("StoreTile StoreSuperRankTile", {
          StoreTileGift: aP,
          StoreSuperRankTileUrgent: "recharge" === RP && fP,
          StoreSuperRankTileWithChip: wP,
          StoreSuperRankTileGiftReady: "gift" === RP,
          StoreHyperRankTile: TP
        }),
        ...(0, PI.m)(HP(DP.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: hP,
        onFocus: hP,
        onClick: vP,
        children: [TP && (0, jP.jsx)(fI.c, {
          className: "StoreHyperRankTileStage",
          wearer: pP,
          active: xP,
          turnable: !0
        }), !TP && (0, jP.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${DP.artUrl})`
          }
        }), aP && (0, jP.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, jP.jsxs)("div", {
          className: "StoreTileContent",
          children: [wP && (0, jP.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: WP,
            children: WP
          }), (0, jP.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, jP.jsx)(UP.e, {
              tierId: (0, tP.j)(ZP).id
            })
          }), aP && (0, jP.jsx)("div", {
            className: "StoreTilePitch",
            children: HP("store:giftPitch", {
              days: iP
            })
          }), "recharge" === RP && (0, jP.jsx)(yI, {
            daysLeft: sP,
            totalDays: GP,
            urgent: fP
          }), mP && (0, jP.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, jP.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: mP
            })
          }), TP && (0, jP.jsx)(SI.g, {
            portrait: LP
          }), !TP && (0, jP.jsx)(jI, {}), (0, jP.jsxs)("div", {
            className: "StoreTileActions",
            children: [OP && (0, jP.jsx)(qJ.e, {
              onOfferedChange: XP
            }), (0, JI.e)(YP.product.tierId, ZP) && (0, jP.jsx)(PI.k, {
              state: RP,
              item: "superRank",
              price: YP.price,
              busy: IP,
              highlight: gP,
              quiet: OP && rP,
              onAct: yP,
              onNeedRecipient: zP
            }), "needsRecipient" === RP && (0, jP.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: HP("store:pickRecipientFirst")
            }), "recharge" === RP && fP && (0, jP.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === sP ? HP("store:endsInOneDay") : HP("store:endsInDays", {
                days: sP
              })
            })]
          })]
        })]
      })
    }
    var pI = RP(1901),
      xI = RP(1809),
      LI = RP(4598);

    function HI() {
      return (0, jP.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var ZI = RP(1800),
      nI = RP(1918),
      DI = RP(37184),
      TI = RP(4400);

    function hI(PP) {
      let {
        character: JP,
        drawn: RP,
        onDrawn: fP
      } = PP;
      const sP = (0, AP.useRef)(null),
        GP = (0, DI.e)(JP);
      return (0, jP.jsx)("div", {
        className: SP()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: RP
        }),
        children: (0, jP.jsx)(AP.Suspense, {
          fallback: null,
          children: (0, jP.jsx)(TI.d, {
            ref: sP,
            framing: "store",
            turntableFromYaw: RP ? GP.yaw : null,
            onReady: () => {
              var PP, RP;
              null === (PP = sP.current) || void 0 === PP || PP.setOrbit(GP), null === (RP = sP.current) || void 0 === RP || RP.setAllCosmetics(nI.c[JP].cosmetics)
            },
            onDrawn: fP
          })
        })
      })
    }
    var aI = RP(4457),
      YI = RP(4461),
      iI = RP(4464);
    const WI = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      mI = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function OI(PP) {
      var JP;
      let {
        tile: RP,
        seasonPass: fP,
        canGoLive: sP,
        live: wP,
        busy: IP,
        highlight: gP,
        onLiveStart: vP,
        onLiveEnd: yP,
        onOpen: zP,
        onAct: pP,
        onNeedRecipient: xP
      } = PP;
      const {
        t: LP
      } = (0, lP.A)(), {
        pack: HP,
        state: ZP
      } = RP, nP = Nw.e[HP], DP = (0, Nw.i)(HP), TP = (0, Vw.m)(HP), hP = ew.p[TP], aP = mI.has(TP), {
        tier: YP
      } = nP, iP = (0, iI.e)(HP), WP = "legendary" === YP || "mythic" === YP || "ultra" === YP, mP = (0, AP.useRef)(null);
      (0, ZI.e)(mP, "epic" === YP || WP || aP);
      const [OP, rP] = (0, AP.useState)(!1);
      return !wP && OP && rP(!1), (0, jP.jsxs)("div", {
        ref: mP,
        className: SP()("StoreCharacterCard", WI[YP], {
          StoreCharacterCardOwned: "owned" === ZP || "recipientOwns" === ZP,
          StoreCharacterCardGift: (0, PI.n)(ZP),
          StoreCharacterCardItem: void 0 === DP
        }),
        onPointerMove: PP => {
          "mouse" !== PP.pointerType || 0 === PP.movementX && 0 === PP.movementY || !sP || wP || void 0 === DP || vP()
        },
        onPointerLeave: yP,
        children: [(0, jP.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: hP && (0, jP.jsx)(hP, {
            simple: !0
          })
        }), WP && (0, jP.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, jP.jsxs)(qP.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, pI.d)({
            kind: "pack",
            pack: HP
          }, Date.now()),
          "data-store-item": HP,
          onClick: PP => {
            (0, xI.b)(PP) && (PP.preventDefault(), zP())
          },
          children: [(0, jP.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, jP.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, jP.jsx)("div", {
              className: SP()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: OP
              }),
              style: {
                backgroundImage: `url(${(0,Vw.q)(HP)})`
              }
            }), wP && void 0 !== DP && (0, jP.jsx)(hI, {
              character: DP,
              drawn: OP,
              onDrawn: () => {
                rP(!0)
              }
            })]
          }), (0, jP.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (JP = nP.displayName) && void 0 !== JP ? JP : HP
          }), (0, jP.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, jP.jsx)(aI.c, {
              tier: YP
            }), iP && (0, jP.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, jP.jsx)(GP.b, {
                name: "film"
              }), LP("packPerks:badgeAnimated")]
            }), null !== fP && (0, LI.S)(fP, HP) && (0, jP.jsx)("span", {
              className: "StoreTierLabel StoreCharacterInSeasonPass",
              children: LP("store:inBlockPass", {
                emoji: fP.emoji
              })
            })]
          })]
        }), (0, jP.jsx)("div", {
          className: "StoreCharacterScrim"
        }), aP && (0, jP.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, jP.jsx)(HI, {})
        }), (0, jP.jsx)(YI.c, {
          pack: HP,
          iconOnly: !0,
          className: SP()({
            PackAnimatedBadgeBelowOwned: "owned" === ZP
          })
        }), "owned" === ZP && (0, jP.jsx)("span", {
          className: "StoreCharacterOwned",
          title: LP("general:owned"),
          "aria-label": LP("general:owned"),
          children: (0, jP.jsx)(GP.b, {
            name: "check"
          })
        }), (0, jP.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, jP.jsx)(PI.k, {
            state: ZP,
            item: HP,
            price: (0, Fw.g)(HP),
            busy: IP,
            highlight: gP,
            onAct: pP,
            onNeedRecipient: xP
          })
        })]
      })
    }

    function rI(PP) {
      let {
        tiles: JP,
        busy: RP,
        highlightItem: fP,
        onOpen: sP,
        onAct: SP,
        onNeedRecipient: GP,
        livePack: lP,
        setLivePack: wP
      } = PP;
      const [IP] = (0, AP.useState)(tw.p), gP = (0, HS.h)(Date.now());
      return (0, jP.jsx)("div", {
        className: "StoreCharacterGrid",
        children: JP.map((PP => (0, jP.jsx)(OI, {
          tile: PP,
          seasonPass: gP,
          canGoLive: !IP,
          live: lP === PP.pack,
          busy: RP,
          highlight: fP === PP.pack,
          onLiveStart: () => {
            wP(PP.pack)
          },
          onLiveEnd: () => {
            wP((JP => JP === PP.pack ? null : JP))
          },
          onOpen: () => {
            sP(PP.pack)
          },
          onAct: () => {
            SP(PP.pack)
          },
          onNeedRecipient: GP
        }, PP.pack)))
      })
    }
    var XI = RP(37194);

    function oI(PP) {
      let {
        title: JP
      } = PP;
      return (0, jP.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, jP.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: JP
        })
      })
    }

    function NI(PP) {
      let {
        mountAtOnce: JP,
        children: RP
      } = PP;
      const fP = (0, AP.useRef)(null),
        [sP, SP] = (0, AP.useState)(JP),
        GP = (0, XI.b)();
      return (0, AP.useLayoutEffect)((() => {
        const PP = fP.current;
        PP && PP.getBoundingClientRect().top < PP.parentElement.getBoundingClientRect().bottom && SP(!0)
      }), []), sP || GP ? (0, jP.jsx)(jP.Fragment, {
        children: RP
      }) : (0, jP.jsx)("div", {
        ref: fP
      })
    }

    function cI(PP) {
      let {
        layout: JP,
        mountAtOnce: RP,
        bundleGift: fP,
        superRankTotalDays: sP,
        busy: SP,
        highlightItem: GP,
        onOpen: wP,
        onAct: IP,
        onNeedRecipient: gP,
        dailyDropTile: vP,
        dealBanner: yP,
        rankWearer: zP,
        portrait: pP
      } = PP;
      const {
        t: xP
      } = (0, lP.A)(), LP = JP.packs.filter((PP => void 0 === (0, Nw.i)(PP.pack) && !(0, Nw.m)(PP.pack))), HP = JP.packs.filter((PP => void 0 !== (0, Nw.i)(PP.pack))), ZP = JP.packs.filter((PP => (0, Nw.m)(PP.pack))), [nP, DP] = (0, AP.useState)(null), TP = null === nP;
      return (0, jP.jsxs)(jP.Fragment, {
        children: [(0, jP.jsx)(OJ.b, {
          className: "StoreSuperGems",
          gift: fP,
          highlightSku: GP,
          leadingTile: vP,
          afterLeadingTile: yP
        }), null !== JP.superRank && (0, jP.jsxs)(jP.Fragment, {
          children: [(0, jP.jsx)(oI, {
            title: xP("store:rank")
          }), (0, jP.jsx)(zI, {
            state: JP.superRank.state,
            urgent: JP.superRank.urgent,
            daysLeft: JP.superRankDaysLeft,
            totalDays: sP,
            recipientHasSuperRank: JP.recipientHasSuperRank,
            wearer: zP,
            live: TP,
            portrait: pP,
            busy: SP,
            highlight: "superRank" === GP,
            onOpen: () => {
              wP("superRank")
            },
            onAct: () => {
              IP("superRank")
            },
            onNeedRecipient: gP
          })]
        }), (0, jP.jsxs)(NI, {
          mountAtOnce: RP,
          children: [(0, jP.jsx)(oI, {
            title: xP("store:bundles")
          }), (0, jP.jsx)("div", {
            className: "StorePackGrid",
            children: LP.map((PP => (0, jP.jsx)(PI.e, {
              pack: PP.pack,
              state: PP.state,
              busy: SP,
              onOpen: () => {
                wP(PP.pack)
              },
              onAct: () => {
                IP(PP.pack)
              },
              onNeedRecipient: gP
            }, PP.pack)))
          }), (0, jP.jsxs)(NI, {
            mountAtOnce: RP,
            children: [(0, jP.jsx)(oI, {
              title: xP("store:characters")
            }), (0, jP.jsx)(rI, {
              tiles: HP,
              busy: SP,
              highlightItem: GP,
              onOpen: wP,
              onAct: IP,
              onNeedRecipient: gP,
              livePack: nP,
              setLivePack: DP
            }), ZP.length > 0 && (0, jP.jsxs)(jP.Fragment, {
              children: [(0, jP.jsx)(oI, {
                title: xP("store:premiumItems")
              }), (0, jP.jsx)(rI, {
                tiles: ZP,
                busy: SP,
                highlightItem: GP,
                onOpen: wP,
                onAct: IP,
                onNeedRecipient: gP,
                livePack: nP,
                setLivePack: DP
              })]
            })]
          })]
        })]
      })
    }

    function FI(PP) {
      let {
        giftName: JP,
        onChooseRecipient: RP
      } = PP;
      const {
        t: AP
      } = (0, lP.A)();
      return JP ? (0, jP.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: AP("store:giftFor", {
          name: JP
        }),
        children: [Bw.e, " ", AP("store:giftFor", {
          name: JP
        })]
      }) : (0, jP.jsxs)("div", {
        ...(0, IP.X)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: RP,
        children: [Bw.e, " ", AP("store:chooseRecipient")]
      })
    }

    function kI(PP) {
      return (0, tP.d)(Date.now()) ? (0, jP.jsx)(eI, {
        ...PP
      }) : (0, jP.jsx)(qI, {
        ...PP
      })
    }

    function qI(PP) {
      let {
        state: JP,
        wearer: RP,
        mode: AP,
        giftName: fP,
        busy: sP,
        highlight: SP,
        purchaseError: GP,
        onBack: wP,
        onChooseRecipient: IP,
        onAct: gP
      } = PP;
      const {
        t: vP
      } = (0, lP.A)(), yP = FJ("gift" !== AP);
      return (0, jP.jsx)(gI, {
        tierId: MP.r.id,
        wearer: RP,
        onBack: wP,
        recipient: "gift" === AP && (0, jP.jsx)(FI, {
          giftName: fP,
          onChooseRecipient: IP
        }),
        cta: (0, jP.jsx)(PI.k, {
          state: JP,
          item: "superRank",
          price: (0, UP.s)(Date.now()).price,
          busy: sP,
          highlight: SP,
          onAct: gP,
          onNeedRecipient: IP
        }),
        afterCta: (0, jP.jsxs)(jP.Fragment, {
          children: [yP && (0, jP.jsx)("span", {
            className: "StoreTileNote",
            children: yP.text
          }), (null === yP || void 0 === yP ? void 0 : yP.manageUrl) && (0, jP.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: yP.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: PP => {
              (0, DJ.i)(PP, yP.manageUrl)
            },
            children: vP("payments:manageSubscription")
          }), GP && (0, jP.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: vP(GP)
          })]
        })
      })
    }

    function eI(PP) {
      let {
        state: JP,
        daysLeft: RP,
        wearer: fP,
        mode: sP,
        giftName: SP,
        busy: GP,
        highlight: wP,
        purchaseError: IP,
        onBack: gP,
        onChooseRecipient: vP,
        onAct: yP
      } = PP;
      const {
        t: zP
      } = (0, lP.A)(), pP = Date.now(), xP = "gift" !== sP, LP = xP && "subscribed" === JP, HP = xP && !LP && "pending" !== JP && (0, lJ.subscriptionsSold)(), [ZP, nP] = (0, AP.useState)(!0);
      return (0, jP.jsx)(gI, {
        tierId: MP.e.id,
        wearer: fP,
        onBack: gP,
        recipient: !xP && (0, jP.jsx)(FI, {
          giftName: SP,
          onChooseRecipient: vP
        }),
        cta: (0, jP.jsxs)(jP.Fragment, {
          children: ["recharge" === JP && RP > 0 && (0, jP.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: vI(zP, RP)
          }), HP && (0, jP.jsx)(qJ.e, {
            onOfferedChange: nP
          }), xP && (0, jP.jsx)(XJ, {
            showing: !0
          }), !LP && (0, JI.e)(MP.e.id, pP) && (0, jP.jsx)(PI.k, {
            state: JP,
            item: "superRank",
            price: (0, UP.s)(pP).price,
            busy: GP,
            highlight: wP,
            quiet: HP && ZP,
            onAct: yP,
            onNeedRecipient: vP
          })]
        }),
        afterCta: IP && (0, jP.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: zP(IP)
        })
      })
    }
    var dI = RP(4384);
    var KI = RP(4162);

    function BI(PP) {
      let {
        state: JP,
        view: RP,
        claiming: fP,
        onOpen: sP
      } = PP;
      const {
        t: GP
      } = (0, lP.A)(), gP = (0, AP.useRef)(null), vP = "ready" === RP.kind;
      return (0, ZI.e)(gP, vP), (0, jP.jsxs)("div", {
        ref: gP,
        className: SP()("DailyDropTile", {
          DailyDropTileReady: vP
        }),
        children: [vP && (0, jP.jsx)(wP.d, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, jP.jsx)("div", {
          className: "DailyDropTileTitle",
          children: GP("dailyDrop:name")
        }), (0, jP.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, jP.jsx)(KI.c, {
            className: "DailyDropTileBlock"
          }), (0, jP.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, jP.jsx)("span", {
              children: GP("dailyDrop:basicItems")
            }), " ", (0, jP.jsx)("span", {
              children: GP("dailyDrop:collected", {
                count: JP.collected.length,
                total: JP.total
              })
            })]
          })]
        }), "ready" === RP.kind && (0, jP.jsx)(IP.j, {
          className: "DailyDropTileOpen",
          onClick: sP,
          loading: fP,
          children: GP("dailyDrop:open")
        }), "waiting" === RP.kind && (0, jP.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: GP("dailyDrop:nextIn", {
            count: RP.hours
          })
        })]
      })
    }
    var QI = RP(2951),
      CI = RP(2715);
    const MI = Math.PI / 180;

    function UI(PP) {
      return PP / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function tI(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const AP = (PP / (2 * Math.PI / RP) % RP + RP) % RP;
      let fP = null,
        sP = 1 / 0;
      for (let SP = 0; SP < RP; SP++) {
        if (!JP[SP]) continue;
        const PP = Math.abs(SP - AP),
          GP = Math.min(PP, RP - PP);
        GP < sP && (fP = SP, sP = GP)
      }
      return fP
    }

    function bI(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const AP = tI(PP, JP, RP);
      if (null === AP) return PP;
      const fP = UI(AP, RP) - PP;
      return PP + fP - 2 * Math.PI * Math.round(fP / (2 * Math.PI))
    }
    const VI = 32;

    function EI(PP) {
      if (0 === PP.width || 0 === PP.height) return !0;
      const JP = document.createElement("canvas");
      JP.width = VI, JP.height = VI;
      const RP = JP.getContext("2d", {
        willReadFrequently: !0
      });
      if (!RP) return !0;
      RP.drawImage(PP, 0, 0, VI, VI);
      const {
        data: AP
      } = RP.getImageData(0, 0, VI, VI);
      for (let fP = 3; fP < AP.length; fP += 4)
        if (AP[fP] > 0) return !1;
      return !0
    }

    function uI(PP) {
      PP.width = 0, PP.height = 0
    }

    function Pg() {
      return "hidden" === document.visibilityState
    }
    async function Jg(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (Pg() ? new Promise((PP => {
          const JP = () => {
            Pg() || (document.removeEventListener("visibilitychange", JP), PP())
          };
          document.addEventListener("visibilitychange", JP)
        })) : Promise.resolve());
        const RP = Math.min(JP(), 1e3);
        if (RP <= 0) return null;
        const AP = await PP.captureFrame(RP);
        if (null !== AP || !Pg()) return null !== AP && EI(AP) ? (uI(AP), null) : AP
      }
    }
    async function Rg(PP, JP) {
      const RP = performance.now();
      let AP = 0,
        fP = Pg() ? RP : null;
      const sP = () => {
          Pg() ? fP ??= performance.now() : null !== fP && (AP += performance.now() - fP, fP = null)
        },
        SP = () => {
          const PP = performance.now();
          return 3e3 - (PP - RP - AP - (null === fP ? 0 : PP - fP))
        };
      document.addEventListener("visibilitychange", sP);
      try {
        let RP = await Jg(PP);
        for (; null === RP && JP() && SP() > 0;) RP = await Jg(PP, SP);
        return RP
      } finally {
        document.removeEventListener("visibilitychange", sP)
      }
    }
    var Ag = RP(3816);

    function fg(PP) {
      let {
        cosmetics: JP
      } = PP;
      return (0, jP.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, jP.jsx)(Ag.b, {
          cosmetics: JP
        })
      })
    }

    function sg(PP) {
      let {
        worn: JP,
        YA: RP,
        iA: fP,
        prompting: sP,
        className: wP
      } = PP;
      const {
        t: IP
      } = (0, lP.A)(), gP = (0, AP.useRef)(null), [vP, yP] = (0, AP.useState)(null), [zP, pP] = (0, AP.useState)(!1), [xP, LP] = (0, AP.useState)(!1), HP = (0, AP.useRef)([]), ZP = (0, AP.useRef)(null), nP = (0, AP.useRef)(0), DP = (0, AP.useRef)(null), TP = (0, AP.useRef)(!0), hP = (0, AP.useCallback)((() => {
        const PP = ZP.current,
          JP = HP.current,
          RP = tI(nP.current, JP),
          AP = null === RP ? null : JP[RP],
          fP = null === PP || void 0 === PP ? void 0 : PP.getContext("2d");
        PP && AP && fP && (PP.width === AP.width && PP.height === AP.height || (PP.width = AP.width, PP.height = AP.height), fP.clearRect(0, 0, PP.width, PP.height), fP.drawImage(AP, 0, 0))
      }), []);
      async function aP(PP, JP) {
        const RP = performance.now(),
          AP = () => gP.current === PP;
        let fP = 0;
        for (const sP of function() {
            let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const JP = [],
              RP = new Set;
            for (let AP = PP / 2; AP >= 1 && Number.isInteger(AP); AP /= 2)
              for (let fP = 0; fP < PP; fP += AP) RP.has(fP) || (RP.add(fP), JP.push(fP));
            for (let AP = 0; AP < PP; AP++) RP.has(AP) || JP.push(AP);
            return JP
          }()) {
          if (!AP()) break;
          PP.turnCamera(UI(sP));
          const RP = 0 === sP ? await Rg(JP, AP) : await Jg(JP);
          if (!AP()) {
            null !== RP && uI(RP);
            break
          }
          if (null !== RP) HP.current[sP] = RP, fP++, 0 === sP && yP("stills");
          else if (0 === sP) break
        }
        fP > 0 && console.info(`Lucky Skin Block's Before: ${fP} stills in ${Math.round(performance.now()-RP)} ms`)
      }

      function iP(PP) {
        var JP, RP;
        (null === (JP = DP.current) || void 0 === JP ? void 0 : JP.pointerId) === PP.pointerId && (DP.current = null, TP.current || (nP.current = bI(nP.current, HP.current), hP(), null === (RP = gP.current) || void 0 === RP || RP.turnCamera(nP.current)))
      }(0, AP.useEffect)((() => {
        "stills" === vP && hP()
      }), [vP, hP]), (0, AP.useEffect)((() => () => {
        for (const PP of HP.current) PP && uI(PP);
        HP.current = []
      }), []);
      const WP = sP && !xP,
        mP = WP ? {
          onPointerDown: PP => {
            null === DP.current && (PP.currentTarget.setPointerCapture(PP.pointerId), DP.current = {
              pointerId: PP.pointerId,
              startX: PP.clientX,
              startTurn: nP.current
            })
          },
          onPointerMove: PP => {
            const JP = DP.current;
            var RP;
            null !== JP && JP.pointerId === PP.pointerId && (nP.current = JP.startTurn - (PP.clientX - JP.startX) * MI, hP(), TP.current || null === (RP = gP.current) || void 0 === RP || RP.turnCamera(nP.current))
          },
          onPointerUp: iP,
          onPointerCancel: iP
        } : {};
      return (0, jP.jsxs)("div", {
        className: SP()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: WP
        }, wP),
        children: [(0, jP.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, jP.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            ...mP,
            children: ["stills" === vP && (0, jP.jsx)("canvas", {
              ref: ZP,
              className: "DailyDropRevealBeforeStill"
            }), "head" === vP && (0, jP.jsx)(fg, {
              cosmetics: JP
            }), null === vP && (0, jP.jsx)(YP.b, {})]
          }), (0, jP.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: IP("dailyDrop:before")
          })]
        }), (0, jP.jsx)(GP.b, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, jP.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, jP.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            children: [(0, jP.jsx)("div", {
              className: SP()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: zP
              }),
              children: (0, jP.jsx)(AP.Suspense, {
                fallback: null,
                children: (0, jP.jsx)(TI.d, {
                  onNoWebGl: () => {
                    yP("head"), LP(!0)
                  },
                  ref: gP,
                  onReady: () => {
                    var PP, RP;
                    null === (PP = gP.current) || void 0 === PP || PP.resetCamera(), null === (RP = gP.current) || void 0 === RP || RP.setAllCosmetics(JP)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const PP = gP.current;
                        if (!PP) return;
                        const JP = PP.getDevTools();
                        try {
                          JP && await aP(PP, JP)
                        } catch (sP) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", sP)
                        } finally {
                          TP.current = !1
                        }
                        if (gP.current !== PP) return;
                        HP.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, OR.x)("daily_drop.before_head", "no_front_still"), yP("head")), null === DP.current && (nP.current = bI(nP.current, HP.current)), PP.turnCamera(nP.current), hP(), PP.updateCosmetic(RP, fP);
                        const AP = new Promise((PP => {
                          setTimeout(PP, 1e4)
                        }));
                        await Promise.race([PP.ensureReadyForCapture(RP), AP]).catch((PP => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", PP)
                        })), gP.current === PP && pP(!0)
                      }()
                    }))
                  }
                })
              })
            }), xP && (wG.P.includes(RP) ? (0, jP.jsx)(fg, {
              cosmetics: {
                ...JP,
                [RP]: fP
              }
            }) : (0, jP.jsx)("img", {
              className: "DailyDropRevealAfterPiece",
              src: `/textures/charSkins/previews/${(0,QI.j)(RP,fP).previewTex}.png`,
              alt: "",
              draggable: !1
            })), !zP && !xP && (0, jP.jsx)(YP.b, {}), (0, jP.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...mP
            })]
          }), (0, jP.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: IP("dailyDrop:after")
          })]
        })]
      })
    }
    const Sg = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      Gg = {
        opening: 900,
        shrinking: 700
      };

    function lg(PP) {
      let {
        drop: JP,
        onClose: RP
      } = PP;
      const {
        t: fP
      } = (0, lP.A)(), {
        userContext: sP
      } = (0, LP.e)(), {
        state: wP,
        view: gP
      } = (0, OR.z)(), [vP, yP] = (0, AP.useState)("closed"), [zP] = (0, AP.useState)((() => ({
        ...sP.getPlayerCosmetics()
      }))), [pP] = (0, AP.useState)((() => (0, OR.j)(JP, zP))), [xP, HP] = (0, AP.useState)(!1), [ZP, nP] = (0, AP.useState)(!1), [DP] = (0, AP.useState)((() => null === wP ? Promise.resolve(null) : cR(wP))), [TP, hP] = (0, AP.useState)(null), aP = (0, iR.d)(), {
        gameState: YP
      } = (0, WP.q)(["gameState"]);
      async function iP() {
        const PP = await DP;
        aP.current && (null === PP ? (RP(), async function(PP) {
          let JP = null;
          try {
            const RP = await NR();
            null === PP || PP.remindersOn || null !== oR.h.getItem(RP) || (JP = RP)
          } catch (AP) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", AP)
          }
          if (null === JP) return void await (0, rR.l)("dailyDrop");
          const RP = JP;
          await (0, rR.l)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              oR.h.setItem(RP, !0), kR(null)
            }
          })
        }(wP)) : ((0, rR.g)(), hP(PP), yP("remind")))
      }

      function mP(PP) {
        null !== TP && function(PP, JP) {
          oR.h.setItem(PP.askedKey, !0), (0, YR.m)(), (0, OR.x)("daily_drop.remind", JP ? "yes" : "no"), JP && kR(PP.requester)
        }(TP, PP), RP()
      }(0, AP.useEffect)((() => {
        (0, OR.x)("daily_drop.reveal_step", vP)
      }), [vP]), (0, AP.useEffect)((() => {
        const PP = Gg[vP];
        if (void 0 === PP) return;
        const JP = setTimeout((() => {
          yP(Sg[vP])
        }), PP);
        return () => {
          clearTimeout(JP)
        }
      }), [vP]);
      const OP = fP(`dailyDrop:kind_${pP.YA}`),
        rP = wP && fP("dailyDrop:collected", {
          count: wP.collected.length,
          total: wP.total
        }),
        XP = "revealed" === vP || "shrinking" === vP,
        oP = "equip" !== vP && "remind" !== vP;
      return (0, jP.jsx)(OS.e, {
        className: "DailyDropRevealScreen",
        close: "remind" === vP ? () => {
          mP(!1)
        } : RP,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, jP.jsxs)("div", {
          className: SP()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === vP,
            DailyDropRevealShrinking: "shrinking" === vP,
            DailyDropRevealFiguresShown: "shrinking" === vP || "equip" === vP || "remind" === vP
          }),
          children: [(0, jP.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, jP.jsx)(sg, {
              className: "DailyDropRevealStageFigures",
              worn: zP,
              YA: pP.YA,
              iA: pP.iA,
              prompting: !oP
            }), ("closed" === vP || "opening" === vP) && (0, jP.jsx)(KI.c, {
              className: "DailyDropRevealBlock",
              open: "opening" === vP
            }), XP && (0, jP.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, jP.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,QI.j)(pP.YA,pP.iA).previewTex}.png`,
                alt: OP,
                draggable: !1
              })
            })]
          }), oP && (0, jP.jsxs)(jP.Fragment, {
            children: [(0, jP.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, jP.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: XP ? OP : fP("dailyDrop:name")
              }), "closed" === vP && (0, jP.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: fP("dailyDrop:tapToOpen")
              }), "revealed" === vP && (0, jP.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: fP("dailyDrop:tapToContinue")
              })]
            }), (0, jP.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": fP("closed" === vP ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                yP(Sg[vP])
              }
            })]
          }), "equip" === vP && (0, jP.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, jP.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: OP
            }), (0, jP.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: fP("dailyDrop:equipQuestion")
            }), (0, jP.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, jP.jsx)(IP.c, {
                className: "DailyDropRevealButton",
                disabled: xP,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, OR.x)("daily_drop.not_now", JP), iP()
                },
                children: fP("dailyDrop:notNow")
              }), (0, jP.jsx)(IP.c, {
                className: "DailyDropRevealButton",
                loading: xP,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, OR.x)("daily_drop.equip", JP), HP(!0), nP(!1);
                    try {
                      await (0, OR.f)(sP, pP.YA, pP.iA)
                    } catch (PP) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", PP), HP(!1), void nP(!0)
                    }
                    await iP()
                  }()
                },
                children: fP("dailyDrop:equip")
              })]
            }), ZP && (0, jP.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: fP("dailyDrop:equipFailed")
            }), !(0, WP.i)(YP) && (0, jP.jsxs)(CI.b, {
              disabled: xP,
              onClick: () => {
                var PP;
                (0, OR.x)("daily_drop.customise", JP), PP = pP.YA, ER.m.lg(TS, PP), WP.e.set({
                  openEverythingMenuName: EJ.r.CUSTOMISATION
                }), RP()
              },
              children: [fP("dailyDrop:customise"), " ", (0, jP.jsx)(GP.b, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), rP && (0, jP.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [rP, "waiting" === (null === gP || void 0 === gP ? void 0 : gP.kind) && ` \xb7 ${fP("dailyDrop:nextInInline",{count:gP.hours})}`]
            })]
          }), "remind" === vP && (0, jP.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, jP.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: fP("dailyDrop:remindTitle")
            }), (0, jP.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: fP("dailyDrop:remindSubtitle")
            }), (0, jP.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, jP.jsx)(IP.c, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  mP(!1)
                },
                children: fP("dailyDrop:remindNo")
              }), (0, jP.jsx)(IP.j, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  mP(!0)
                },
                children: fP("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function wg() {
      const PP = null !== ws.appBridge.appHello && null === (0, lJ.appHelloStore)(),
        [JP, RP] = (0, AP.useState)((() => PP && !0 === (0, Zs.f)(Hs.C)));
      return (0, AP.useEffect)((() => {
        if (!PP) return;
        let JP = !0;
        return (0, Zs.m)(Hs.C).then((PP => {
          JP && null !== PP && RP(PP)
        })), () => {
          JP = !1
        }
      }), [PP]), PP && JP
    }

    function Ig() {
      const {
        t: PP
      } = (0, lP.A)();
      return wg() ? (0, jP.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: PP("dailyDrop:updateAppToBuy")
      }) : null
    }

    function gg(PP, JP) {
      const {
        t: RP
      } = (0, lP.A)(), fP = function(PP, JP) {
        const {
          state: RP,
          view: fP
        } = (0, OR.z)(), [sP, SP] = (0, AP.useState)(!1), [GP, lP] = (0, AP.useState)(!1), [wP, IP] = (0, AP.useState)(null), gP = (0, AP.useRef)(null), jP = (0, AP.useRef)(!1), vP = JP && "ready" === (null === fP || void 0 === fP ? void 0 : fP.kind);
        (0, AP.useEffect)((() => {
          PP ? vP && !jP.current && (jP.current = !0, (0, OR.x)("daily_drop.shown", "tile")) : jP.current = !1
        }), [PP, vP]), (0, AP.useEffect)((() => {
          PP || (xP(), lP(!1))
        }), [PP]);
        const yP = PP && null === wP && !(0, OR.u)(fP);
        (0, AP.useEffect)((() => {
          yP && WP.e.set({
            openEverythingMenuName: EJ.r.CUSTOMISATION
          })
        }), [yP]);
        const zP = (0, AP.useRef)(!1),
          pP = (0, AP.useRef)(PP);

        function xP() {
          null !== gP.current && (gP.current = null, IP(null))
        }
        return pP.current = PP, {
          state: RP,
          view: fP,
          claiming: sP,
          claimFailed: GP,
          reveal: wP,
          open: async function() {
            if (!zP.current) {
              zP.current = !0, SP(!0), lP(!1);
              try {
                const {
                  state: PP,
                  drop: JP
                } = await (0, OR.e)();
                if (null === PP || null === JP) return;
                if (!pP.current) return;
                (0, OR.x)("daily_drop.open", JP), gP.current = {
                  state: PP,
                  drop: JP
                }, IP(gP.current)
              } catch (PP) {
                console.error("Failed to claim the Lucky Skin Block", PP), pP.current && lP(!0)
              } finally {
                zP.current = !1, SP(!1)
              }
            }
          },
          closeReveal: xP
        }
      }(PP, JP);
      return {
        shown: (0, OR.u)(fP.view) || null !== fP.reveal,
        tile: fP.state && fP.view && (0, jP.jsx)(BI, {
          state: fP.state,
          view: fP.view,
          claiming: fP.claiming,
          onOpen: fP.open
        }),
        claimFailed: fP.claimFailed && (0, jP.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: RP("dailyDrop:claimFailed")
        }),
        reveal: fP.reveal && (0, jP.jsx)(lg, {
          drop: fP.reveal.drop,
          onClose: fP.closeReveal
        })
      }
    }

    function jg(PP) {
      let {
        show: JP
      } = PP;
      const RP = gg(JP, JP);
      return (0, oJ.E)(JP && RP.shown, (0, oJ.I)(), (PP => {
        (0, OR.x)("daily_drop.store_only_open", PP)
      })), JP && RP.shown ? (0, jP.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [RP.claimFailed, RP.tile && (0, jP.jsxs)("div", {
          className: "StoreDailyDropOnlyTile",
          children: [RP.tile, (0, jP.jsx)(Ig, {})]
        }), RP.reveal]
      }) : null
    }
    var vg = RP(4176),
      yg = RP(4523),
      zg = RP(37200),
      pg = RP(37209);

    function xg(PP) {
      let {
        view: JP,
        highlight: RP,
        scrollSignal: fP,
        onScrolledIntoView: sP
      } = PP;
      const {
        t: SP
      } = (0, lP.A)(), {
        purchaseUnderWay: GP,
        notice: wP,
        needsLogin: IP,
        buyPack: gP
      } = (0, pg.g)("banner");
      (0, vg.N)(JP.arm, "banner");
      const vP = (0, AP.useRef)(null);
      return (0, AP.useEffect)((() => {
        var PP;
        fP > 0 && (null === (PP = vP.current) || void 0 === PP || PP.scrollIntoView({
          block: "nearest"
        }), sP())
      }), [fP]), (0, jP.jsxs)("div", {
        ref: vP,
        className: "NewPlayerDealBanner",
        children: [(0, jP.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, jP.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: SP("newPlayerDeal:title")
          }), (0, jP.jsx)(zg.d, {
            endsAt: JP.endsAt
          })]
        }), (0, jP.jsx)(zg.g, {
          view: JP,
          needsLogin: IP,
          busy: GP,
          highlight: RP,
          onBuy: PP => {
            gP(JP, PP)
          }
        }), (0, jP.jsx)(yg.h, {
          notice: wP,
          className: "SmallTextBold NewPlayerDealNotice"
        })]
      })
    }
    RP(37202);
    var Lg = RP(3825),
      Hg = RP(4185);

    function Zg(PP) {
      let {
        wallet: JP,
        close: RP
      } = PP;
      const {
        t: AP
      } = (0, lP.A)();
      return (0, jP.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, jP.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, jP.jsx)("span", {
            children: AP("newPlayerDeal:giftable")
          }), (0, jP.jsx)(Lg.c, {
            amount: (0, JJ.getGiftableBalance)(JP)
          }), (0, jP.jsx)("span", {
            children: AP("newPlayerDeal:ungiftable")
          }), (0, jP.jsx)(Lg.c, {
            amount: JP.ungiftable
          })]
        }), (0, jP.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: AP("newPlayerDeal:ungiftableWhy")
        }), (0, jP.jsx)(IP.j, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: RP,
          children: AP("general:ok")
        })]
      })
    }

    function ng(PP) {
      PJ.NotificationProvider.showCustomPopup({
        body: JP => (0, jP.jsx)(Zg, {
          wallet: PP,
          close: JP
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const Dg = {
      kind: "board"
    };
    let Tg = !1;
    (0, oJ.v)(aJ.prefetchBillingOfferings);
    const hg = (0, AP.memo)((function(PP) {
      var JP;
      let {
        show: fP
      } = PP;
      const {
        t: sP
      } = (0, lP.A)(), {
        userContext: GP
      } = (0, LP.e)(), wP = (0, lJ.usePurchasesAllowed)(), IP = GP !== oP.NULL_USER_CONTEXT, gP = (0, Qw.k)(GP, fP), [vP, yP] = (0, ZP.d)(), {
        page: zP,
        urlMode: pP,
        goTo: xP
      } = (0, Cw.d)(), HP = function(PP) {
        return "superRank" === PP.kind ? "superRank" : "pack" === PP.kind ? PP.pack : null
      }(zP), {
        openEverythingMenuName: nP,
        gameState: DP
      } = (0, WP.q)(["openEverythingMenuName", "gameState"]), TP = null !== nP, hP = "landingPage" === DP;
      ! function(PP, JP) {
        const [fP] = (0, AP.useState)(tw.p), [sP, SP] = (0, AP.useState)(!1);
        fP && JP && !sP && SP(!0);
        const GP = (0, Tf.s)(),
          lP = fP && sP && PP && !GP;
        (0, AP.useEffect)((() => {
          if (!lP) return;
          let PP = null,
            JP = null,
            AP = null;
          const fP = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, jJ.getBillingClient)().purchaseUnderWay,
            sP = () => {
              var RP;
              null === (RP = AP) || void 0 === RP || RP(), AP = null, null !== PP && (clearTimeout(PP), PP = null), null !== JP && (clearTimeout(JP), JP = null)
            },
            SP = () => {
              (0, Mw.o)(!1), (0, Mw.l)(!1), sP(), PP = setTimeout((() => {
                PP = null, AP = (0, Uw.d)((() => {
                  AP = null, fP() ? SP() : ((0, Mw.o)(!0), JP = setTimeout((() => {
                    JP = null, AP = (0, Uw.d)((() => {
                      AP = null, fP() ? SP() : (0, Mw.l)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => RP(6354))).then((PP => {
                    PP.startBackgroundGameSetup()
                  }), (PP => {
                    console.warn("Background game setup: its chunk failed to load", PP)
                  })))
                }))
              }), 2e3)
            };
          for (const RP of bw) window.addEventListener(RP, SP, {
            capture: !0,
            passive: !0
          });
          return SP(), () => {
            for (const PP of bw) window.removeEventListener(PP, SP, {
              capture: !0
            });
            sP(), (0, Mw.o)(!1), (0, Mw.l)(!1)
          }
        }), [lP])
      }(fP && TP && hP, "pack" === zP.kind), (0, GJ.i)(fP), (0, AP.useEffect)((() => {
        TP && (0, aJ.prefetchBillingOfferings)()
      }), [TP]), (0, AP.useEffect)((() => {
        TP && !fP && hP && (0, Vw.t)()
      }), [TP, fP, hP]);
      const [aP, YP] = (0, AP.useState)(0), [iP, mP] = (0, AP.useState)(null), [OP, rP] = (0, AP.useState)(null), [XP, NP] = (0, AP.useState)(null), [cP, FP] = (0, AP.useState)(null), [qP, eP] = (0, AP.useState)(0), dP = (0, AP.useRef)(null), KP = (0, AP.useRef)(null), BP = (0, AP.useRef)(null), QP = (0, AP.useRef)(null), CP = (0, AP.useRef)(!1), MP = (0, oJ.I)(), tP = (0, AP.useRef)(0);

      function bP() {
        YP((PP => PP + 1))
      }(0, AP.useEffect)((() => {
        if (fP) {
          if (Tg = !0, (0, oJ.n)(), MP && MP.seq !== tP.current) {
            var PP;
            tP.current = MP.seq, "loginResume" !== MP.source && (0, oJ.B)();
            const JP = (0, oJ.d)(MP);
            pP || xP(JP), FP(null !== (PP = MP.highlight) && void 0 !== PP ? PP : null);
            const RP = "newPlayerDeal" === MP.source || "loginResume" === MP.source && void 0 !== MP.highlight && (0, vg.c)(GP).includes(MP.highlight);
            eP((PP => RP ? PP + 1 : 0)), rP(null), "gift" === MP.mode && MP.giftRecipientName ? gP.choose(MP.giftRecipientName, "prefilled") : gP.clear(), "gift" !== MP.mode || MP.giftRecipientName || bP()
          }
        } else eP(0)
      }), [fP, MP]), (0, oJ.E)(fP, MP, (PP => {
        (0, BJ.reportAnalyticsClick)({
          id: "store.open",
          value: PP
        })
      }));
      const VP = (0, vg.M)(),
        EP = null !== cP && null === VP && null === (0, vg.d)((0, vg.b)(GP)) && (0, vg.c)(GP).includes(cP);
      (0, AP.useEffect)((() => {
        if (!cP) return;
        const PP = setTimeout((() => {
          FP(null)
        }), EP ? 15e3 : 4e3);
        return () => {
          clearTimeout(PP)
        }
      }), [cP, EP]), (0, AP.useLayoutEffect)((() => {
        const PP = dP.current;
        if (!fP || !PP) return BP.current = null, void(QP.current = null);
        var JP;
        if (HP) BP.current = HP, null === (JP = PP.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === JP || JP.focus();
        else if (BP.current) {
          const JP = QP.current;
          null !== JP && (PP.scrollTop = JP);
          const RP = PP.querySelector(`[data-store-item="${BP.current}"]`);
          if (RP) {
            const AP = RP.getBoundingClientRect(),
              fP = PP.getBoundingClientRect();
            RP.focus({
              preventScroll: null !== JP && AP.bottom > fP.top && AP.top < fP.bottom
            })
          }
          BP.current = null
        }
      }), [HP, fP]), (0, AP.useEffect)((() => {
        rP(null)
      }), [gP.query, HP]), (0, AP.useEffect)((() => {
        if (!XP) return;
        const PP = setTimeout((() => {
          NP(null)
        }), 8e3);
        return () => {
          clearTimeout(PP)
        }
      }), [XP]);
      const uP = GP.superRankInfo,
        PJ = GP.getOwnedCosmeticPacks(),
        RJ = (0, Bw.q)(gP.query),
        AJ = (0, Bw.f)({
          mode: RJ,
          playerKnown: IP,
          superRankInfo: uP,
          soldTierId: (0, UP.s)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: PJ,
          packs: Nw.s,
          recipient: gP.recipient
        }),
        fJ = GP.isLoggedIn();
      (0, AP.useEffect)((() => {
        if (!fJ || !fP) return;
        const PP = (0, vg.c)(GP),
          JP = (0, oJ.B)((JP => !0 !== JP.newPlayerDeal && !PP.includes(JP.item))),
          RP = JP && (0, Bw.n)(JP, Nw.s);
        JP && RP && ((0, BJ.reportAnalyticsClick)({
          id: "store.login_resume",
          value: JP.item
        }), (0, oJ.o)(RP))
      }), [fJ, fP]);
      const sJ = fP && "gift" === RJ,
        SJ = (0, AP.useRef)(sJ);
      SJ.current = sJ;
      const wJ = "none" !== gP.recipient.status,
        IJ = (0, AP.useRef)(!1);
      (0, AP.useEffect)((() => {
        sJ ? wJ && !IJ.current && (IJ.current = !0, async function(PP) {
          var JP;
          if ("gift" === (null === (JP = (0, Hg.j)()) || void 0 === JP ? void 0 : JP.show)) return void ng(Hg.c);
          const RP = await (0, JJ.getPremiumCurrencyWallet)();
          null !== RP && RP.ungiftable > 0 && PP() && ng(RP)
        }((() => SJ.current))) : IJ.current = !1
      }), [sJ, wJ]);
      const gJ = (0, Bw.r)({
        superRankDaysLeft: AJ.superRankDaysLeft,
        openedThisSession: Tg || fP,
        seenNewItems: (0, oJ.l)()
      });
      (0, AP.useEffect)((() => {
        (0, oJ.x)(gJ)
      }), [gJ]);
      const vJ = "self" === RJ,
        yJ = gg(fP, fP && vJ && "board" === zP.kind);
      if (!fP || !wP) return null;
      const zJ = yP > vP && vP <= 700,
        pJ = !zJ && yP <= 420,
        xJ = "gift" === RJ ? (0, Bw.m)(gP.recipient) : null,
        LJ = null !== iP,
        HJ = "gift" === RJ ? {
          name: xJ,
          cosmetics: gP.recipientCosmetics,
          gift: !0
        } : {
          name: IP && GP.getPlayerName() || null,
          cosmetics: GP.getPlayerCosmetics(),
          gift: !1
        };

      function ZJ(PP, JP) {
        (0, BJ.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${JP?"gift":"self"}:${PP}`
        }), JP && (gP.recordGift(JP.name, PP), nJ(JP))
      }

      function nJ(PP) {
        (0, Qw.i)({
          name: PP.name,
          cosmetics: PP.cosmetics
        }), xP(Dg), NP((JP => {
          var RP;
          return {
            name: PP.name,
            seq: (null !== (RP = null === JP || void 0 === JP ? void 0 : JP.seq) && void 0 !== RP ? RP : 0) + 1
          }
        }))
      }
      async function DJ(PP) {
        var JP, RP;
        if (CP.current) return;
        rP(null), FP(null);
        const AP = "gift" === RJ ? {
          name: (0, Bw.m)(gP.recipient),
          cosmetics: gP.recipientCosmetics
        } : null;
        if (AP && !AP.name) return void bP();
        const fP = "superRank" === PP ? (0, UP.s)(Date.now()).id : (0, Fw.c)(PP),
          sP = (0, oJ.i)();
        CP.current = !0;
        const SP = await (0, dw.e)(fP, null !== (JP = null === AP || void 0 === AP ? void 0 : AP.name) && void 0 !== JP ? JP : null, kP.e, sP);
        if (CP.current = !1, !SP) return;
        mP(PP);
        const GP = await JJ.premiumCurrencyWalletStore.purchase(fP, null !== (RP = null === AP || void 0 === AP ? void 0 : AP.name) && void 0 !== RP ? RP : null, SP, sP);
        if (mP(null), GP) return GP === kw.b.rankTierNotSold && (0, GJ.d)(fP), void rP(GP);
        ZJ(PP, AP), AP ? (0, Kw.k)(SP) : (0, dI.b)(fP)
      }
      const TJ = SP()("Store", {
        StoreGift: "gift" === RJ,
        StorePortrait: zJ,
        StoreCompact: pJ
      });
      if ("pack" === zP.kind) {
        const PP = zP.pack,
          JP = AJ.packs.find((JP => JP.pack === PP)),
          RP = "error" === gP.recipient.status ? gP.recipient.error : null,
          AP = null !== OP && void 0 !== OP ? OP : RP;
        return (0, jP.jsx)("div", {
          ref: dP,
          className: "CosmeticShopContainer",
          children: (0, jP.jsx)(ew.h, {
            pack: PP,
            onBack: () => {
              xP(Dg)
            },
            onPurchased: () => {
              ZJ(PP, null)
            },
            giftCta: JP && (0, jP.jsx)(PI.k, {
              state: "gift" === RJ ? JP.state : "needsRecipient",
              item: PP,
              price: (hJ = PP, "superRank" === hJ ? (0, UP.s)(Date.now()).price : (0, Fw.g)(hJ)),
              busy: LJ,
              onAct: () => {
                DJ(PP)
              },
              onNeedRecipient: () => {
                KP.current ? KP.current.focus() : (xP(Dg), bP())
              },
              highlight: cP === PP
            }),
            giftNote: AP && sP(AP),
            recipientInput: (0, jP.jsx)(uw.c, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: sP("socialBar:enterPlayerName"),
              giftRecipient: gP,
              inputRef: KP,
              text: gP.query
            }),
            onBuyForYourself: gP.clear,
            ownedPacks: PJ,
            startAsGift: "gift" === RJ,
            highlightCta: cP === PP
          }, PP)
        })
      }
      var hJ;
      return "superRank" === zP.kind && null !== AJ.superRank ? (0, jP.jsx)("div", {
        ref: dP,
        className: SP()(TJ, "StoreDetailView"),
        children: (0, jP.jsx)(kI, {
          state: AJ.superRank.state,
          daysLeft: AJ.superRankDaysLeft,
          wearer: HJ,
          mode: RJ,
          giftName: xJ,
          busy: LJ,
          highlight: "superRank" === cP,
          purchaseError: OP,
          onBack: () => {
            xP(Dg)
          },
          onChooseRecipient: () => {
            xP(Dg), bP()
          },
          onAct: () => {
            DJ("superRank")
          }
        })
      }) : (0, jP.jsxs)("div", {
        ref: dP,
        className: TJ,
        onScroll: PP => {
          QP.current = PP.currentTarget.scrollTop
        },
        children: [(0, jP.jsx)("div", {
          className: "StoreTopRow",
          children: (0, jP.jsx)(Ew.e, {
            selfName: IP ? GP.getPlayerName() : "",
            giftRecipient: gP,
            suggestionsVersion: null !== (JP = null === XP || void 0 === XP ? void 0 : XP.seq) && void 0 !== JP ? JP : 0,
            pulseSignal: aP,
            disabled: LJ || !IP
          })
        }), XP && (0, jP.jsxs)("div", {
          className: "StoreNotice StoreNoticeGiftSent",
          onClick: () => {
            NP(null)
          },
          children: [(0, jP.jsx)(qw.d, {
            showSignal: XP.seq
          }), Bw.e, " ", sP("store:giftSent", {
            name: XP.name
          })]
        }, XP.seq), !XP && OP && (0, jP.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: sP(OP)
        }), vJ && yJ.claimFailed, (0, jP.jsx)(cI, {
          layout: AJ,
          mountAtOnce: null !== BP.current,
          bundleGift: "gift" === RJ ? {
            recipientName: xJ,
            lookingUp: "pending" === gP.recipient.status,
            busy: LJ,
            onNeedRecipient: bP,
            onSent: PP => {
              (0, BJ.reportAnalyticsClick)({
                id: "store.purchase_done",
                value: "gift:superGems"
              }), nJ({
                name: PP,
                cosmetics: gP.recipientCosmetics
              })
            }
          } : null,
          superRankTotalDays: (0, Bw.u)(uP),
          busy: LJ,
          highlightItem: cP,
          onOpen: function(PP) {
            (0, BJ.reportAnalyticsClick)({
              id: "store.item_open",
              value: PP
            }), xP((0, oJ.f)(PP))
          },
          onAct: DJ,
          onNeedRecipient: bP,
          dailyDropTile: vJ && yJ.tile,
          rankWearer: HJ,
          portrait: zJ,
          dealBanner: "self" === RJ && null !== VP && (0, jP.jsx)(xg, {
            view: VP,
            highlight: cP,
            scrollSignal: qP,
            onScrolledIntoView: () => {
              eP(0)
            }
          })
        }), yJ.reveal]
      })
    }));
    var ag = RP(4212),
      Yg = RP(11192),
      ig = RP(11010),
      Wg = RP(4931),
      mg = RP(4197),
      Og = RP(1673),
      rg = RP(4743),
      Xg = RP(4756),
      og = RP(4763),
      Ng = RP(4771),
      cg = RP(4826),
      Fg = RP(4816),
      kg = RP(3796),
      qg = RP(2803),
      eg = RP(2807),
      dg = RP(2472),
      Kg = RP(4787),
      Bg = RP(5272),
      Qg = RP(2859),
      Cg = RP(1272);

    function Mg(PP) {
      let {
        show: JP
      } = PP;
      return JP ? (0, jP.jsx)(Ug, {}) : null
    }

    function Ug() {
      const {
        t: PP
      } = (0, lP.A)(), {
        followsLeader: JP
      } = (0, mg.d)(), {
        loading: RP,
        friends: fP,
        requests: sP,
        invites: wP,
        sameNetwork: gP
      } = (0, ZJ.l)(), {
        userContext: vP
      } = (0, LP.e)(), {
        hideSocialLocationFrom: yP
      } = (0, WP.q)(["hideSocialLocationFrom"]), zP = Cg.m && (0, dJ.l)(yP), [pP, xP] = (0, AP.useState)(Qg.j);
      (0, AP.useEffect)((() => {
        (0, Qg.d)()
      }), []);
      const HP = sP.map((PP => PP.name)),
        {
          state: ZP,
          recentRequesters: nP
        } = (0, Fg.l)(),
        DP = new Map([...("loaded" === ZP.status ? ZP.recentPlayers : []).map((PP => [PP.preview.name, PP])), ...nP.map((PP => [PP.name, PP]))]);
      return (0, jP.jsx)("div", {
        className: "SocialMenu",
        children: (0, jP.jsxs)("div", {
          className: "SocialMenuInner",
          children: [(0, jP.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, jP.jsxs)("div", {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, jP.jsx)(Ng.e, {
                label: PP("socialBar:addFriend")
              }), (0, jP.jsx)(Bg.d, {
                analyticsValue: "social_menu"
              }), (0, jP.jsx)(Kg.b, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), wP.length > 0 && (0, jP.jsxs)("div", {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, jP.jsx)(Ng.e, {
                label: PP("socialBar:invites"),
                meta: wP.length
              }), wP.map((JP => (0, jP.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, jP.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, jP.jsx)(kg.d, {
                    invite: JP
                  })
                }), (0, jP.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, jP.jsx)(kg.f, {
                    invite: JP
                  })
                }), (0, jP.jsx)(IP.j, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, qg.f)(JP)
                  },
                  analyticsClick: {
                    id: "social.accept_invite",
                    value: `social_menu:${JP.destination.kind}`
                  },
                  children: PP("general:join")
                }), (0, jP.jsx)(Og.g, {
                  tooltipInner: (0, jP.jsx)(jP.Fragment, {
                    children: PP("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, jP.jsx)(IP.f, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === pP || void 0 === pP ? void 0 : pP.kind) && pP.inviteId === JP.id,
                    onClick: () => {
                      ZJ.d.declineInvite(JP.id)
                    },
                    analyticsClick: {
                      id: "social.decline_invite",
                      value: `social_menu:${JP.destination.kind}`
                    },
                    children: (0, jP.jsx)(GP.b, {
                      name: "xmark"
                    })
                  })
                })]
              }, JP.id)))]
            }), (0, jP.jsxs)("div", {
              className: SP()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !RP && 0 === sP.length
              }),
              children: [(0, jP.jsx)(Ng.e, {
                label: (0, jP.jsxs)(jP.Fragment, {
                  children: [(0, jP.jsx)(GP.b, {
                    name: dg.g
                  }), " ", PP("socialBar:requests")]
                }),
                meta: (0, jP.jsxs)(jP.Fragment, {
                  children: [sP.length, sP.length === dJ.m && (0, jP.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: PP("socialBar:limitReached")
                  })]
                })
              }), RP && (0, jP.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, jP.jsx)(YP.b, {})
              }), !RP && 0 === sP.length && (0, jP.jsx)("div", {
                className: "SocialMenuEmpty",
                children: PP("socialBar:noFriendRequests")
              }), !RP && sP.length > 0 && (0, jP.jsx)("div", {
                className: "PlayerRows",
                children: (0, jP.jsx)(YG.d, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [sP],
                  children: sP.map(((JP, RP) => {
                    const AP = DP.get(JP.name);
                    return (0, jP.jsxs)(Xg.c, {
                      playerSocialPreview: JP,
                      zIndex: sP.length - RP,
                      padDefaultFocus: (0, Qg.i)(pP, JP.name, RP),
                      status: AP && (0, jP.jsx)(cg.b, {
                        gameNameWithVariation: AP.gameNameWithVariation,
                        isPrivateLobby: AP.isPrivateLobby
                      }),
                      children: [(0, jP.jsx)(Og.g, {
                        tooltipInner: (0, jP.jsx)(jP.Fragment, {
                          children: PP("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, jP.jsx)(IP.c, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            xP((0, Qg.f)(HP, RP)), (0, eg.i)(JP.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, jP.jsx)(GP.b, {
                            name: "check"
                          })
                        })
                      }), (0, jP.jsx)(Og.g, {
                        tooltipInner: (0, jP.jsx)(jP.Fragment, {
                          children: PP("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, jP.jsx)(IP.f, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            xP((0, Qg.f)(HP, RP)), (0, eg.i)(JP.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, jP.jsx)(GP.b, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${JP.name}_${JP.isError}`)
                  }))
                })
              })]
            }), (0, jP.jsx)(cg.i, {})]
          }), (0, jP.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, jP.jsxs)("div", {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, jP.jsx)(Ng.e, {
                label: PP("socialBar:party")
              }), (0, jP.jsx)(rg.d, {})]
            }), Cg.m && !RP && gP.length > 0 && (0, jP.jsxs)("div", {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, jP.jsx)(Ng.e, {
                label: (0, jP.jsxs)(jP.Fragment, {
                  children: [(0, jP.jsx)(GP.b, {
                    name: "wifi"
                  }), " ", PP("socialBar:sameNetwork")]
                }),
                meta: gP.length
              }), (0, jP.jsx)(og.d, {
                players: gP,
                friends: fP,
                followsLeader: JP
              })]
            }), (0, jP.jsxs)("div", {
              className: "SocialMenuBox SocialMenuFriends",
              children: [zP && (0, jP.jsxs)("div", {
                className: "SocialMenuHiddenLocationWarning",
                children: [(0, jP.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningIcon",
                  children: (0, jP.jsx)(GP.b, {
                    name: "info-circle"
                  })
                }), (0, jP.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningText",
                  children: PP("socialBar:locationIsHidden")
                })]
              }), (0, jP.jsx)(Ng.e, {
                label: (0, jP.jsxs)(jP.Fragment, {
                  children: [(0, jP.jsx)(GP.b, {
                    name: dg.e
                  }), " ", PP("socialBar:friends")]
                }),
                meta: (0, jP.jsxs)(jP.Fragment, {
                  children: [fP.length, fP.length >= (0, dJ.e)(vP.getPlayerRanks()) && (0, jP.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: PP("socialBar:limitReached")
                  })]
                })
              }), RP && (0, jP.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, jP.jsx)(YP.b, {})
              }), !RP && 0 === fP.length && (0, jP.jsx)("div", {
                className: "SocialMenuEmpty",
                children: PP("socialBar:noFriends")
              }), !RP && fP.length > 0 && (0, jP.jsx)("div", {
                className: "PlayerRows",
                children: (0, jP.jsx)(YG.d, {
                  lazyLoadedClassName: "SocialMenuFriendsLazy",
                  observerUpdateDeps: [fP],
                  children: fP.map(((PP, RP) => (0, jP.jsx)(Xg.c, {
                    playerSocialPreview: PP,
                    isFriend: !0,
                    hideFriendBadge: !0,
                    onFriendRemoved: PP => {
                      ZJ.d.removeFriendFromState(PP)
                    },
                    zIndex: fP.length - RP,
                    children: (0, jP.jsx)(Xg.b, {
                      friend: PP,
                      followsLeader: JP,
                      analyticsSurface: "social_menu"
                    })
                  }, `${PP.name}_${PP.isError}`)))
                })
              })]
            })]
          })]
        })
      })
    }
    var tg = RP(4102),
      bg = RP(2861),
      Vg = RP(4731),
      Eg = RP(4721);
    let ug = null;
    var Pj = RP(37218),
      Jj = RP(1426),
      Rj = RP(4607);

    function Aj(PP) {
      let {
        count: JP,
        claiming: RP
      } = PP;
      const {
        t: AP
      } = (0, lP.A)();
      return 0 === JP ? null : (0, jP.jsx)(IP.j, {
        className: "SeasonPassClaimAllButton",
        loading: RP,
        onClick: () => {
          Vg.d.claimAll().catch((PP => {
            console.error("Failed to claim all season pass rewards", PP)
          }))
        },
        children: AP("seasonPass:claimAll", {
          count: JP
        })
      })
    }

    function fj(PP) {
      let {
        view: JP,
        claiming: RP,
        tabs: AP
      } = PP;
      const {
        t: fP
      } = (0, lP.A)(), {
        userContext: sP
      } = (0, LP.e)(), {
        config: wP,
        state: IP,
        tier: gP,
        xpIntoTier: vP,
        xpForNextTier: yP,
        placeholder: zP
      } = JP, pP = Date.now(), xP = (0, Eg.p)(JP, pP), HP = gP >= wP.tierCount, ZP = !zP && xP && !HP && yP > 0, nP = yP > 0 && !HP ? Math.min(100, vP / yP * 100) : 100, DP = (0, Eg.j)(JP, pP);
      return (0, jP.jsxs)("header", {
        className: SP()("SeasonPassHeader", {
          SeasonPassHeaderWithTabs: null !== AP
        }),
        children: [(0, jP.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, jP.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, jP.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: fP("seasonPass:titleSeason", {
                season: (0, LI.K)(fP, IP.seasonId)
              })
            }), (0, jP.jsx)(Og.c, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, jP.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, jP.jsx)("li", {
                  children: fP("seasonPass:infoEarnXp", {
                    xp: Pj.e
                  })
                }), (0, jP.jsx)("li", {
                  children: fP("seasonPass:infoTiers", {
                    xp: wP.xpPerTier,
                    tiers: wP.tierCount
                  })
                }), (0, jP.jsx)("li", {
                  children: fP("seasonPass:infoTracks")
                }), (0, jP.jsx)("li", {
                  children: fP("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, jP.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, jP.jsx)(GP.b, {
              name: "hourglass"
            }), " ", xP ? fP("seasonPass:endsIn", {
              time: (0, Rj.b)((JP.endsAtMs - pP) / 6e4)
            }) : (0, LI.e)(JP.claimEndsAtMs, fP, pP)]
          })]
        }), (0, jP.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, jP.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, jP.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: fP("seasonPass:tier"),
              "aria-label": zP ? void 0 : `${fP("seasonPass:tier")} ${gP}`,
              children: !zP && gP
            }), (0, jP.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": zP ? void 0 : Math.round(nP),
              "aria-busy": zP,
              children: [(0, jP.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${nP}%`
                }
              }), (0, jP.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!zP && HP && fP("seasonPass:passComplete"), ZP && fP("seasonPass:xpProgress", {
                  xp: vP,
                  xpForNextTier: yP
                })]
              })]
            }), ZP && (0, jP.jsxs)(jP.Fragment, {
              children: [(0, jP.jsx)(GP.b, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, jP.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: gP + 1
              })]
            })]
          }), (0, jP.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [xP && !HP && DP && (0, jP.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, jP.jsx)(GP.b, {
                name: "angles-up"
              }), " ", fP("seasonPass:xpBoostActive", {
                multiplier: DP.multiplier,
                time: (0, Rj.b)(Math.ceil((DP.endsAtMs - pP) / 6e4))
              })]
            }), xP && !HP && !DP && (0, jP.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: fP("seasonPass:playToEarn")
            }), sP.type === Jj.d.ANONYMOUS && (0, jP.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: fP("seasonPass:logInToKeep")
            })]
          })]
        }), (0, jP.jsx)(Aj, {
          count: JP.claimable.length,
          claiming: RP
        }), null !== AP && (0, jP.jsx)(Fs.b, {
          className: "SeasonPassHeaderTabs",
          ariaLabel: fP("seasonPass:title"),
          options: [{
            value: "pass",
            label: fP("seasonPass:passTab")
          }, {
            value: "gifting",
            label: `\ud83c\udf81 ${fP("seasonPass:giftingTab")}`
          }],
          value: AP.value,
          onChange: AP.onChange,
          padTabs: "2"
        })]
      })
    }
    var sj = RP(4631),
      Sj = RP(4514),
      Gj = RP(4624),
      lj = RP(37190),
      wj = RP(752);
    var Ij = RP(4639),
      gj = RP(4411),
      jj = RP(4443),
      vj = RP(37227),
      yj = RP(4127),
      zj = RP(4134);

    function pj(PP) {
      let {
        reward: JP
      } = PP;
      const {
        t: RP
      } = (0, lP.A)(), {
        userContext: AP
      } = (0, LP.e)(), fP = (0, xP.c)(), sP = AP.getOwnedCosmeticPacks(), SP = (0, LI.u)(JP);
      if ("cosmetic" !== JP.kind || null === JP.pack || !sP.includes(JP.pack) || null === SP) return null;
      const wP = function(PP, JP, RP) {
        if (0 === Object.keys(RP.cosmetics).length) return null === RP.emote ? null : (0, yj.p)(PP).includes(RP.emote) ? [] : [
          ["emote", (0, yj.k)(PP, RP.emote)]
        ];
        const AP = (0, zj.b)(PP.dailyDrop, JP);
        return (0, yj.l)(RP.cosmetics, PP.getPlayerCosmetics(), JP, ((PP, JP) => (0, zj.d)(AP, PP, JP)))
      }(AP, sP, SP);
      if (null === wP) return null;
      const gP = 0 === wP.length;
      return (0, jP.jsxs)(IP.c, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: gP,
        onClick: () => {
          (0, vj.b)(AP, wP), fP()
        },
        children: [gP && (0, jP.jsx)(GP.b, {
          name: "check"
        }), RP(gP ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    RP(4714);

    function xj(PP, JP, RP, AP, fP) {
      const sP = (0, jP.jsxs)(jP.Fragment, {
        children: [(0, jP.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, jP.jsx)(sj.e, {
            reward: RP
          })
        }), (0, jP.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, jP.jsx)("b", {
            children: PP("seasonPass:skipCardTitle", {
              tier: AP
            })
          }), (0, jP.jsx)("span", {
            children: PP("seasonPass:skipCardDetail", {
              reward: (0, LI.m)(RP, PP, JP)
            })
          })]
        })]
      });
      return (0, dw.i)(PP("seasonPass:skipTitle"), sP, fP, "seasonPassSkip")
    }
    async function Lj(PP, JP) {
      const RP = await Vg.d.skipToTier(PP, JP);
      return JJ.premiumCurrencyWalletStore.refresh(), null === RP && (0, BJ.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${PP}:${JP}`
      }), RP
    }

    function Hj(PP, JP) {
      (0, lJ.usePurchasesAllowed)(), (0, GJ.i)();
      const RP = JP && (0, JI.e)(MP.e.id, Date.now());
      return (0, EG.g)() && (!PP || RP)
    }

    function Zj(PP) {
      let {
        waitingCount: JP,
        hasHyperRank: RP,
        accruing: AP
      } = PP;
      const {
        t: fP
      } = (0, lP.A)(), sP = Hj(RP, AP), SP = AP && (0, JI.e)(MP.e.id, Date.now());
      if (!sP) return null;
      const GP = () => {
        (0, NJ.b)({
          productId: Fw.l.id,
          start: "ask",
          source: "seasonPassGift"
        })
      };
      return RP ? (0, jP.jsx)("div", {
        className: "SeasonPassHyperUpsell",
        children: (0, jP.jsxs)(IP.n, {
          className: "SeasonPassHyperUpsellButton",
          onClick: GP,
          children: [Bw.e, " ", fP("homePage:giftHyperRank")]
        })
      }) : (0, jP.jsxs)("div", {
        className: "SeasonPassHyperUpsell",
        children: [JP > 0 && (0, jP.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === JP ? fP("seasonPass:hyperRewardWaiting") : fP("seasonPass:hyperRewardsWaiting", {
            count: JP
          })
        }), (0, jP.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, jP.jsxs)(IP.n, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              nj("seasonPass")
            },
            children: [(0, jP.jsx)(bG.d, {}), " ", fP("homePage:getHyperRank")]
          }), JP > 0 && (0, jP.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: JP
          })]
        }), SP && (0, jP.jsxs)(IP.O, {
          className: "SeasonPassHyperUpsellGift",
          ariaLabel: fP("homePage:giftHyperRank"),
          onClick: GP,
          children: [Bw.e, (0, jP.jsxs)("span", {
            className: "SeasonPassHyperUpsellGiftText",
            children: [" ", fP("general:gift")]
          })]
        })]
      })
    }

    function nj(PP) {
      (0, JI.e)(MP.e.id, Date.now()) ? (0, NJ.b)({
        productId: Fw.l.id,
        start: "me",
        source: PP
      }) : (0, oJ.o)({
        mode: "self",
        source: PP,
        openItem: "superRank"
      })
    }

    function Dj(PP) {
      let {
        reward: JP,
        rewardKey: RP,
        tileState: fP,
        claiming: sP,
        hasHyperRank: SP,
        skipPrice: wP,
        confirmedSkipPrice: gP,
        onClaim: vP,
        closePreview: yP,
        reopenPreview: zP
      } = PP;
      const {
        t: pP,
        selectedLanguage: xP
      } = (0, lP.A)(), LP = (0, lJ.usePurchasesAllowed)(), [HP, ZP] = (0, AP.useState)(!1), [nP, DP] = (0, AP.useState)(null), TP = (0, AP.useRef)(!1), hP = (0, AP.useRef)(!0), {
        tier: aP
      } = RP;
      (0, AP.useEffect)((() => (hP.current = !0, () => {
        hP.current = !1
      })), []), (0, AP.useEffect)((() => {
        null === gP || TP.current || (TP.current = !0, ZP(!0), Lj(aP, gP).then((PP => {
          hP.current ? (ZP(!1), DP(PP)) : null !== PP && XR.i.showMessage({
            translationKey: PP
          })
        })))
      }), [gP, aP]);
      return (0, jP.jsxs)(jP.Fragment, {
        children: [(0, jP.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === fP && (0, jP.jsx)(pj, {
            reward: JP
          }), "claimable" === fP && (0, jP.jsx)(IP.j, {
            loading: sP,
            padDefaultFocus: !0,
            onClick: vP,
            children: pP("seasonPass:claimShort")
          }), (null !== wP || HP) && (0, jP.jsx)(IP.j, {
            className: "SeasonPassRewardPreviewSkip",
            loading: HP,
            padDefaultFocus: !0,
            onClick: () => {
              null !== wP && (async PP => {
                yP();
                const RP = await xj(pP, xP.code, JP, aP, PP);
                zP(RP ? PP : null)
              })(wP)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${aP}:${wP}`
            },
            children: (0, jP.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [pP("seasonPass:skipToTier", {
                tier: aP
              }), (0, jP.jsx)("span", {
                children: "\xb7"
              }), (0, jP.jsx)(Lg.c, {
                amount: null !== wP && void 0 !== wP ? wP : gP
              })]
            })
          }), !SP && LP && (0, jP.jsxs)(IP.n, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              yP(), nj("seasonPassLocked")
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: "cosmetic" === JP.kind ? JP.id : JP.kind
            },
            children: [(0, jP.jsx)(bG.d, {}), " ", pP("homePage:getHyperRank")]
          })]
        }), null !== nP && (0, jP.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, jP.jsx)(GP.b, {
            name: "triangle-exclamation"
          }), " ", pP(nP)]
        })]
      })
    }
    let Tj = null;

    function hj(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      aj((0, jP.jsx)(Wj, {
        reward: PP,
        rewardKey: JP,
        confirmedSkipPrice: RP
      }))
    }

    function aj(PP) {
      const JP = PJ.NotificationProvider.showCustomPopup({
        body: PP
      });
      Tj = JP, JP.getResult().finally((() => {
        Tj === JP && (Tj = null)
      }))
    }

    function Yj() {
      var PP;
      null === (PP = Tj) || void 0 === PP || PP.tearDownNotification()
    }
    const ij = {
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function Wj(PP) {
      var JP;
      let {
        reward: RP,
        rewardKey: fP,
        confirmedSkipPrice: sP
      } = PP;
      const {
        t: wP,
        selectedLanguage: IP
      } = (0, lP.A)(), {
        userContext: gP
      } = (0, LP.e)(), vP = (0, Vg.g)("listen"), yP = "loaded" === vP.status ? vP.view : null, zP = (0, LI.C)(RP), pP = (0, AP.useMemo)((() => null === zP ? (0, LI.u)(RP) : null), [RP, zP]), {
        tier: xP,
        track: HP
      } = fP, ZP = null !== yP && xP === yP.config.tierCount, nP = null !== (JP = null === yP || void 0 === yP ? void 0 : yP.tileState(fP)) && void 0 !== JP ? JP : null, DP = (0, Ij.f)((0, LI.o)(RP));
      return (0, jP.jsxs)("div", {
        className: SP()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${HP}`, {
          SeasonPassRewardPreviewFinal: ZP
        }),
        children: [(0, jP.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, jP.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: wP("seasonPass:previewTier", {
              tier: xP
            })
          }), (0, jP.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === HP ? (0, jP.jsx)(bG.d, {}) : (0, jP.jsx)(GP.b, {
              name: "star"
            }), wP("hyper" === HP ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), ZP && (0, jP.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: wP("seasonPass:finalReward")
          })]
        }), (0, jP.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: (0, LI.m)(RP, wP, IP.code)
        }), (0, jP.jsxs)("div", {
          className: SP()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== DP.src
          }),
          style: null !== DP.src ? {
            "--previewGameArt": `url("${DP.src}")`
          } : void 0,
          children: [null !== zP && (0, jP.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, jP.jsx)(gj.d, {
              profileEffect: zP,
              name: gP.getPlayerName(),
              cosmetics: gP.getPlayerCosmetics()
            })
          }), null !== pP && (0, jP.jsx)(rj, {
            outfit: pP
          }), null === zP && null === pP && (0, jP.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, jP.jsx)(sj.e, {
              reward: RP
            })
          })]
        }), null !== yP && null !== nP && "empty" !== nP && (0, jP.jsxs)(jP.Fragment, {
          children: [(0, jP.jsxs)("div", {
            className: SP()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${nP}`),
            children: [(0, jP.jsx)(GP.b, {
              name: ij[nP]
            }), mj(wP, yP, fP, nP)]
          }), (0, jP.jsx)(Dj, {
            reward: RP,
            rewardKey: fP,
            tileState: nP,
            claiming: "loaded" === vP.status && vP.claimingKeys.has((0, Eg.t)(fP)),
            hasHyperRank: yP.state.hasHyperRank,
            skipPrice: (0, Eg.p)(yP) && ("free" === HP || yP.state.hasHyperRank) ? (0, Gj.h)(yP.config, yP.state.xp, xP) : null,
            confirmedSkipPrice: sP,
            onClaim: () => {
              Vg.d.claim(fP)
            },
            closePreview: Yj,
            reopenPreview: PP => {
              hj(RP, fP, PP)
            }
          })]
        })]
      })
    }

    function mj(PP, JP, RP, AP) {
      let {
        tier: fP,
        track: sP
      } = RP;
      const SP = "hyper" === sP && !JP.state.hasHyperRank;
      switch (AP) {
        case "claimed":
          return PP("seasonPass:claimed");
        case "claimable":
          return PP("seasonPass:previewClaimable");
        case "needsHyper":
          return PP("seasonPass:previewNeedsHyper");
        default:
          return (0, Eg.p)(JP) ? PP(SP ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: fP
          }) : PP("seasonPass:seasonOver")
      }
    }

    function Oj(PP) {
      return void 0 !== PP && !((JP = PP).endsWith("_none") || JP === wj.c);
      var JP
    }

    function rj(PP) {
      let {
        outfit: JP
      } = PP;
      const {
        userContext: RP
      } = (0, LP.e)(), fP = (0, AP.useRef)(null), {
        previewEmote: sP,
        playEmote: SP
      } = (0, jj.e)(), GP = JP.emote;
      return (0, jP.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, jP.jsx)(AP.Suspense, {
          fallback: (0, jP.jsx)(YP.b, {}),
          children: (0, jP.jsx)(TI.d, {
            ref: fP,
            framing: "showcase",
            forcedCosmetics: JP.cosmetics,
            turntableFromYaw: Oj(JP.cosmetics.cape) || Oj(JP.cosmetics.back) ? lj.d.showcase.yaw : null,
            JG: sP.id,
            emotePlaySeq: sP.seq,
            onReady: () => {
              var PP, JP;
              null === (PP = fP.current) || void 0 === PP || PP.resetCamera(), null === (JP = fP.current) || void 0 === JP || JP.setAllCosmetics(RP.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== GP && SP(GP)
            }
          })
        })
      })
    }

    function Xj(PP) {
      let {
        view: JP
      } = PP;
      const {
        t: RP,
        selectedLanguage: fP
      } = (0, lP.A)(), {
        config: sP,
        state: SP
      } = JP, GP = sP.tierCount, wP = (0, Eg.p)(JP) ? (0, Gj.h)(sP, SP.xp, GP) : null, [gP, vP] = (0, AP.useState)(null), yP = (0, AP.useRef)(!0);
      if ((0, AP.useEffect)((() => (yP.current = !0, () => {
          yP.current = !1
        })), []), null === wP && null === gP) return null;
      return (0, jP.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, jP.jsx)(Og.g, {
          tooltipInner: (0, jP.jsx)("div", {
            className: "CircleInfoTooltip",
            children: RP(SP.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, jP.jsx)(IP.j, {
            loading: null !== gP,
            onClick: () => {
              null !== wP && null === gP && (async PP => {
                const JP = (0, Gj.f)(sP, {
                  tier: GP,
                  track: SP.hasHyperRank ? "hyper" : "free"
                });
                if (!await xj(RP, fP.code, JP, GP, PP)) return;
                vP(PP);
                const AP = await Lj(GP, PP);
                yP.current && vP(null), null !== AP && XR.i.showMessage({
                  translationKey: AP
                })
              })(wP)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${GP}:${wP}`
            },
            children: (0, jP.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [RP("seasonPass:unlockAll"), (0, jP.jsx)("span", {
                children: "\xb7"
              }), (0, jP.jsx)(Lg.c, {
                amount: null !== wP && void 0 !== wP ? wP : gP
              })]
            })
          })
        })
      })
    }
    var oj = RP(37236),
      Nj = RP(37244);

    function cj(PP) {
      var JP, RP;
      let {
        view: fP,
        claimingKeys: sP,
        hyperWaitingCount: GP,
        onClaim: wP
      } = PP;
      const {
        t: IP
      } = (0, lP.A)(), gP = (0, AP.useRef)(null), vP = (0, AP.useRef)(null);
      (0, ZI.e)(vP);
      const {
        config: yP,
        tier: zP,
        xpIntoTier: pP,
        xpForNextTier: xP,
        state: HP
      } = fP, ZP = (0, LP.e)().userContext.getOwnedCosmeticPacks(), nP = (0, Eg.p)(fP), DP = Hj(HP.hasHyperRank, nP), TP = (0, AP.useRef)(!1);
      (0, AP.useLayoutEffect)((() => {
        fP.placeholder || (TP.current = !1)
      }), [fP.placeholder]);
      const hP = null !== (JP = null === (RP = fP.claimable[0]) || void 0 === RP ? void 0 : RP.tier) && void 0 !== JP ? JP : Math.min(zP + 1, yP.tierCount),
        [aP, YP] = (0, AP.useState)(Fj),
        iP = (0, AP.useRef)(!1),
        WP = (0, AP.useRef)(null);
      (0, AP.useLayoutEffect)((() => {
        const PP = gP.current;
        if (!TP.current) {
          const JP = PP.querySelector(`[data-tier="${hP}"]`).getBoundingClientRect(),
            RP = PP.getBoundingClientRect();
          PP.scrollLeft += JP.left - RP.left - .3 * PP.clientWidth, PP.scrollTop += JP.top - RP.top - .3 * PP.clientHeight, WP.current = {
            left: PP.scrollLeft,
            top: PP.scrollTop
          }
        }
        if (iP.current) return;
        const JP = function(PP) {
          const JP = PP.getBoundingClientRect();
          let RP = 1 / 0,
            AP = -1 / 0;
          for (const fP of PP.querySelectorAll(".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)")) {
            const PP = fP.getBoundingClientRect();
            if (PP.right > JP.left && PP.left < JP.right && PP.bottom > JP.top && PP.top < JP.bottom) {
              const PP = Number(fP.getAttribute("data-tier"));
              RP = Math.min(RP, PP - 1), AP = Math.max(AP, PP + 1)
            }
          }
          return {
            from: RP,
            to: AP
          }
        }(PP);
        YP((PP => JP.from >= PP.from && JP.to <= PP.to ? PP : {
          from: Math.min(PP.from, JP.from),
          to: Math.max(PP.to, JP.to)
        }))
      }), [hP, fP.placeholder]);
      const mP = yP.tierCount;
      (0, Nj.e)((() => {
        let PP, JP = Math.ceil(mP / qj),
          RP = 0;
        return function AP() {
          if (JP--, JP <= 0) return iP.current = !0, void YP(kj);
          YP((PP => Number.isFinite(PP.from) ? {
            from: PP.from - qj,
            to: PP.to + qj
          } : kj)), RP = requestAnimationFrame((() => {
            PP = setTimeout(AP, 0)
          }))
        }(), () => {
          cancelAnimationFrame(RP), clearTimeout(PP)
        }
      }), [mP]), (0, AP.useEffect)((() => {
        const PP = gP.current;

        function JP(JP) {
          TP.current = !0, Math.abs(JP.deltaY) <= Math.abs(JP.deltaX) || PP.scrollWidth <= PP.clientWidth || (JP.preventDefault(), PP.scrollLeft += JP.deltaY)
        }
        return PP.addEventListener("wheel", JP, {
          passive: !1
        }), () => {
          PP.removeEventListener("wheel", JP)
        }
      }), []);
      const OP = xP > 0 ? pP / xP : 1;
      return (0, jP.jsxs)("div", {
        className: SP()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !HP.hasHyperRank
        }),
        children: [(0, jP.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, jP.jsxs)("div", {
            className: SP()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !HP.hasHyperRank || DP
            }),
            ref: vP,
            children: [(0, jP.jsx)(Sj.d, {
              track: "hyper",
              name: IP("seasonPass:hyperTrack"),
              locked: !HP.hasHyperRank
            }), (0, jP.jsx)(Zj, {
              waitingCount: GP,
              hasHyperRank: HP.hasHyperRank,
              accruing: nP
            })]
          }), (0, jP.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, jP.jsx)(Sj.d, {
              track: "free",
              name: IP("seasonPass:freeTrack")
            })
          })]
        }), (0, jP.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: gP,
          onPointerDown: () => {
            TP.current = !0
          },
          onScroll: PP => {
            const JP = WP.current,
              {
                scrollLeft: RP,
                scrollTop: AP
              } = PP.currentTarget;
            iP.current || (null === JP || void 0 === JP ? void 0 : JP.left) === RP && JP.top === AP || (iP.current = !0, YP(kj))
          },
          children: (0, jP.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [yP.tiers.map((PP => {
              const JP = PP.tier,
                RP = function(PP, JP, RP) {
                  if (PP <= JP) return "reached";
                  return RP && PP === JP + 1 ? "earning" : "locked"
                }(JP, zP, nP),
                AP = "earning" === RP,
                SP = JP === yP.tierCount;
              return (0, jP.jsx)(ej, {
                tierRewards: PP,
                final: SP,
                drawTiles: SP || JP >= aP.from && JP <= aP.to,
                nodeState: RP,
                progress: AP ? OP : 0,
                freeState: fP.tileState({
                  tier: JP,
                  track: "free"
                }),
                hyperState: fP.tileState({
                  tier: JP,
                  track: "hyper"
                }),
                freeClaiming: sP.has((0, Eg.t)({
                  tier: JP,
                  track: "free"
                })),
                hyperClaiming: sP.has((0, Eg.t)({
                  tier: JP,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, LI.h)(yP, {
                  tier: JP,
                  track: "free"
                }, ZP),
                hyperOwnedSuperGems: (0, LI.h)(yP, {
                  tier: JP,
                  track: "hyper"
                }, ZP),
                hasHyperRank: HP.hasHyperRank,
                onClaim: wP
              }, JP)
            })), !fP.placeholder && (0, jP.jsx)(Xj, {
              view: fP
            })]
          })
        })]
      })
    }
    const Fj = {
        from: 1 / 0,
        to: -1 / 0
      },
      kj = {
        from: -1 / 0,
        to: 1 / 0
      },
      qj = 3;
    const ej = (0, AP.memo)((function(PP) {
      let {
        tierRewards: JP,
        final: RP,
        drawTiles: AP,
        nodeState: fP,
        progress: sP,
        freeState: GP,
        hyperState: lP,
        freeClaiming: wP,
        hyperClaiming: IP,
        freeOwnedSuperGems: gP,
        hyperOwnedSuperGems: vP,
        hasHyperRank: yP,
        onClaim: zP
      } = PP;
      const {
        tier: pP
      } = JP;
      return (0, jP.jsxs)("div", {
        className: SP()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: RP
        }),
        "data-tier": pP,
        children: [(0, jP.jsx)(Kj, {
          tier: pP,
          track: "hyper",
          reward: AP ? JP.hyper : null,
          tileState: lP,
          claiming: IP,
          ownedSuperGems: vP,
          hyperMark: dj(yP, lP),
          final: RP,
          onClaim: zP
        }), (0, jP.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, jP.jsx)("span", {
            className: SP()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
              SeasonPassTrackRoadFilled: "reached" === fP
            }),
            children: "earning" === fP && (0, jP.jsx)("span", {
              className: "SeasonPassTrackRoadProgress",
              style: {
                "--seasonPassRoadProgress": 100 * sP + "%"
              }
            })
          }), (0, jP.jsx)("span", {
            className: SP()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
              SeasonPassTrackRoadFilled: "reached" === fP
            })
          }), (0, jP.jsx)(oj.d, {
            tier: pP,
            state: fP,
            progress: sP
          })]
        }), (0, jP.jsx)(Kj, {
          tier: pP,
          track: "free",
          reward: AP ? JP.free : null,
          tileState: GP,
          claiming: wP,
          ownedSuperGems: gP,
          hyperMark: null,
          final: RP,
          onClaim: zP
        })]
      })
    }));

    function dj(PP, JP) {
      return PP ? null : "claimed" === JP ? "bolt" : "padlock"
    }

    function Kj(PP) {
      let {
        tier: JP,
        track: RP,
        reward: AP,
        tileState: fP,
        claiming: sP,
        ownedSuperGems: SP,
        hyperMark: GP,
        final: wP,
        onClaim: IP
      } = PP;
      const {
        t: gP
      } = (0, lP.A)();
      return AP ? (0, jP.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${RP}`,
        children: (0, jP.jsx)(sj.h, {
          reward: AP,
          tileState: fP,
          track: RP,
          size: "large",
          onClaim: () => {
            IP({
              tier: JP,
              track: RP
            })
          },
          claiming: sP,
          hyperMark: GP,
          ownedSuperGems: SP,
          onPreview: () => {
            hj(AP, {
              tier: JP,
              track: RP
            })
          },
          children: wP && (0, jP.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: gP("seasonPass:finalReward")
          })
        })
      }) : (0, jP.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${RP}`
      })
    }
    var Bj = RP(6313),
      Qj = RP(4468);

    function Cj(PP, JP) {
      return null === PP ? {
        name: JP("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : Mj(PP)
    }

    function Mj(PP) {
      var JP;
      return {
        name: null !== (JP = Nw.e[PP].displayName) && void 0 !== JP ? JP : PP,
        previewUrl: (0, Qj.d)(PP)
      }
    }

    function Uj(PP) {
      let {
        className: JP,
        onBeforeOpen: RP
      } = PP;
      const {
        t: AP
      } = (0, lP.A)();
      return (0, lJ.usePurchasesAllowed)() ? (0, jP.jsxs)(IP.j, {
        className: JP,
        onClick: () => {
          null === RP || void 0 === RP || RP(), (0, oJ.o)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, jP.jsx)(GP.b, {
          name: "gift"
        }), " ", AP("store:sendGift")]
      }) : null
    }

    function tj(PP, JP, RP) {
      let AP = null;
      return null !== RP && (AP = RP.unlocked[JP] ? 0 : PP.superGems - RP.superGems), {
        pack: PP.pack,
        earnedBy: (0, jP.jsx)(Lg.c, {
          amount: PP.superGems
        }),
        toGo: AP
      }
    }

    function bj(PP, JP) {
      aj((0, jP.jsx)(Vj, {
        prize: PP,
        accruing: JP
      }))
    }

    function Vj(PP) {
      let {
        prize: {
          pack: JP,
          earnedBy: RP,
          toGo: fP
        },
        accruing: sP
      } = PP;
      const {
        t: wP
      } = (0, lP.A)(), IP = Cj(JP, wP), gP = (0, AP.useMemo)((() => null === JP ? null : (0, LI.j)(JP)), [JP]), vP = function(PP, JP, RP) {
        if (null === JP) return null;
        if (0 === JP) return PP("seasonPass:giftingUnlocked");
        return RP ? PP("seasonPass:giftingPreviewLocked", {
          superGems: JP.toLocaleString()
        }) : PP("seasonPass:seasonOver")
      }(wP, fP, sP);
      return (0, jP.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, jP.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, jP.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: RP
          }), (0, jP.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, jP.jsx)(GP.b, {
              name: "gift"
            }), wP("seasonPass:giftingTab")]
          })]
        }), (0, jP.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: IP.name
        }), (0, jP.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== gP && (0, jP.jsx)(rj, {
            outfit: gP
          }), null === gP && (0, jP.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, jP.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== IP.previewUrl && (0, jP.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: IP.previewUrl,
                alt: "",
                draggable: !1
              }), null === IP.previewUrl && (0, jP.jsx)(GP.b, {
                name: "crown"
              })]
            })
          })]
        }), null === JP && (0, jP.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: wP("seasonPass:giftingUltraCharacterText")
        }), null !== vP && (0, jP.jsxs)("div", {
          className: SP()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === fP
          }),
          children: [(0, jP.jsx)(GP.b, {
            name: 0 === fP ? "check" : "lock"
          }), vP]
        }), 0 !== fP && sP && (0, jP.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, jP.jsx)(Uj, {
            onBeforeOpen: Yj
          })
        })]
      })
    }

    function Ej(PP) {
      let {
        config: JP,
        own: RP,
        accruing: AP
      } = PP;
      const {
        t: fP
      } = (0, lP.A)();
      return (0, jP.jsxs)("aside", {
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, jP.jsxs)("div", {
          children: [(0, jP.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, jP.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: fP("seasonPass:giftingExplainerTitle")
            }), (0, jP.jsx)(Og.c, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, jP.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, jP.jsx)("li", {
                  children: fP("seasonPass:giftingUltraCharacterText")
                }), (0, jP.jsx)("li", {
                  children: fP("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, jP.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: fP("seasonPass:giftingExplainerText")
          })]
        }), (0, jP.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [JP.tiers.map(((PP, JP) => (0, jP.jsx)(uj, {
            prize: tj(PP, JP, RP),
            accruing: AP
          }, PP.pack))), (0, jP.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), JP.topPacks.map(((PP, JP) => {
            let {
              pack: sP,
              places: SP
            } = PP;
            return (0, jP.jsx)(uj, {
              prize: {
                pack: sP,
                earnedBy: fP("seasonPass:giftingTopPlaces", {
                  places: SP
                }),
                toGo: null !== RP && void 0 !== RP && RP.topPacksOwned[JP] ? 0 : null
              },
              accruing: AP
            }, sP)
          })), (0, jP.jsx)(uj, {
            prize: {
              pack: null,
              earnedBy: fP("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: AP
          })]
        }), AP && (0, jP.jsx)(Uj, {
          className: "SeasonGiftingExplainerCta"
        })]
      })
    }

    function uj(PP) {
      let {
        prize: JP,
        accruing: RP
      } = PP;
      const {
        t: AP
      } = (0, lP.A)(), fP = Cj(JP.pack, AP);
      return (0, jP.jsxs)("button", {
        type: "button",
        className: SP()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === JP.pack
        }),
        onClick: () => {
          bj(JP, RP)
        },
        children: [(0, jP.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== fP.previewUrl && (0, jP.jsx)("img", {
            src: fP.previewUrl,
            alt: "",
            draggable: !1
          }), null === fP.previewUrl && (0, jP.jsx)(GP.b, {
            name: "crown"
          })]
        }), (0, jP.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: fP.name
        }), (0, jP.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: JP.earnedBy
        })]
      })
    }
    var Pv = RP(6319),
      Jv = RP(4619),
      Rv = RP(4418);

    function Av(PP) {
      let {
        leaderboard: JP,
        config: RP
      } = PP;
      const {
        t: AP
      } = (0, lP.A)(), fP = (0, Bj.f)(JP), sP = (0, Qj.d)((0, Pv.f)(RP).pack), {
        userContext: wP
      } = (0, LP.e)(), IP = (0, Pv.i)(RP.tiers, JP.own.superGems, wP.playerHasRank("developer")) ? JP.own.superGems : null, gP = RP.tiers.length;
      return (0, jP.jsxs)("section", {
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, jP.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: AP("seasonPass:giftingLeaderboard")
        }), 0 === JP.entries.length && (0, jP.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: AP("seasonPass:giftingEmpty")
        }), JP.entries.length > 0 && (0, jP.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: JP.entries.map((PP => (0, jP.jsxs)("li", {
            className: SP()("SeasonGiftingRow", {
              SeasonGiftingRowOwn: PP.isOwn,
              SeasonGiftingRowTop: null !== PP.topPlace
            }),
            children: [(0, jP.jsx)("span", {
              className: "SeasonGiftingRank",
              children: PP.rank
            }), (0, jP.jsx)("div", {
              className: "SeasonGiftingPlayer",
              children: (0, jP.jsx)(Rv.f, {
                playerSocialPreview: {
                  ...PP.player,
                  location: {
                    status: "offline"
                  }
                },
                showLocation: !1
              })
            }), 1 === PP.topPlace && (0, jP.jsx)("span", {
              className: "SeasonGiftingRowCrown",
              title: AP("seasonPass:giftingWinsCharacter"),
              "aria-label": AP("seasonPass:giftingWinsCharacter"),
              role: "img",
              children: (0, jP.jsx)(GP.b, {
                name: "crown"
              })
            }), null !== PP.topPlace && null !== sP && (0, jP.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: sP,
              alt: AP("seasonPass:giftingWinsCape"),
              title: AP("seasonPass:giftingWinsCape"),
              draggable: !1
            }), (0, jP.jsx)(fv, {
              superGems: PP.superGems,
              lastTier: gP
            })]
          }, PP.player.name)))
        }), null !== fP && (0, jP.jsxs)("div", {
          className: "SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow",
          children: ["number" === typeof fP && (0, jP.jsxs)(jP.Fragment, {
            children: [(0, jP.jsx)("span", {
              className: "SeasonGiftingRank",
              children: fP.toLocaleString()
            }), (0, jP.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: AP("seasonPass:giftingYou")
            })]
          }), "unnumbered" === fP && (0, jP.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: AP("seasonPass:giftingYou")
          }), "unranked" === fP && (0, jP.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: AP("seasonPass:giftingNotRanked", {
              places: Jv.e.toLocaleString()
            })
          }), (0, jP.jsx)(fv, {
            superGems: IP,
            lastTier: gP
          })]
        })]
      })
    }

    function fv(PP) {
      let {
        superGems: JP,
        lastTier: RP
      } = PP;
      const {
        t: AP
      } = (0, lP.A)();
      return null === JP ? (0, jP.jsx)(Og.c, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: AP("seasonPass:giftingTotalsHidden", {
          tier: RP
        })
      }) : (0, jP.jsx)(Lg.c, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: JP
      })
    }

    function sv(PP) {
      var JP, RP;
      let {
        config: fP,
        own: sP,
        accruing: wP
      } = PP;
      const {
        t: IP
      } = (0, lP.A)(), gP = null !== (JP = null === sP || void 0 === sP ? void 0 : sP.superGems) && void 0 !== JP ? JP : 0, vP = null !== (RP = null === sP || void 0 === sP ? void 0 : sP.unlocked) && void 0 !== RP ? RP : [], yP = fP.tiers[fP.tiers.length - 1], zP = null !== sP && vP.every(Boolean), pP = Math.min((0, Pv.b)(fP.tiers, gP), fP.tiers.length - 1);
      return (0, jP.jsxs)("section", {
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, jP.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, jP.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: IP("seasonPass:giftingYourGifts")
          }), zP && wP && (0, jP.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: IP("seasonPass:giftingAllUnlocked")
          }), !wP && (0, jP.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: IP("seasonPass:seasonOver")
          })]
        }), null !== sP && (0, jP.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": IP("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": yP.superGems,
          "aria-valuenow": Math.min(gP, yP.superGems),
          "aria-valuetext": IP("seasonPass:giftingTotalA11y", {
            superGems: gP.toLocaleString()
          })
        }), (0, jP.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: fP.tiers.map(((PP, JP) => {
            const RP = Mj(PP.pack),
              lP = (0, Bj.c)(fP.tiers, JP, gP);
            return (0, jP.jsxs)(AP.Fragment, {
              children: [(0, jP.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, jP.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * lP + "%"
                  }
                }), null !== sP && JP === pP && (0, jP.jsx)("span", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": lP
                  },
                  children: (0, jP.jsx)(Lg.c, {
                    amount: gP
                  })
                })]
              }), (0, jP.jsxs)("button", {
                type: "button",
                className: SP()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: vP[JP]
                }),
                onClick: () => {
                  bj(tj(PP, JP, sP), wP)
                },
                children: [(0, jP.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, jP.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: IP("seasonPass:previewTier", {
                      tier: JP + 1
                    })
                  }), null !== RP.previewUrl && (0, jP.jsx)("img", {
                    src: RP.previewUrl,
                    alt: "",
                    draggable: !1
                  }), vP[JP] && (0, jP.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: IP("seasonPass:giftingUnlocked"),
                    children: (0, jP.jsx)(GP.b, {
                      name: "check"
                    })
                  })]
                }), (0, jP.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: RP.name
                }), (0, jP.jsx)(Lg.c, {
                  className: "SeasonGiftingRoadAmount",
                  amount: PP.superGems
                })]
              })]
            }, PP.pack)
          }))
        })]
      })
    }

    function Sv(PP) {
      let {
        message: JP,
        onRetry: RP
      } = PP;
      const {
        t: AP
      } = (0, lP.A)();
      return (0, jP.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, jP.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: JP
        }), (0, jP.jsx)(IP.c, {
          className: "SeasonPassScreenRetry",
          onClick: RP,
          children: AP("seasonPass:retry")
        })]
      })
    }
    var Gv = RP(6322);

    function lv(PP) {
      let {
        seasonId: JP,
        config: RP,
        accruing: AP
      } = PP;
      const {
        t: fP
      } = (0, lP.A)(), {
        state: sP,
        retry: SP
      } = (0, Gv.b)(JP, !0), GP = (0, LP.e)().userContext.getOwnedCosmeticPacks(), wP = "loaded" === sP.status ? {
        superGems: sP.leaderboard.own.superGems,
        unlocked: (0, Bj.j)(RP.tiers, sP.leaderboard.own.superGems, GP),
        topPacksOwned: RP.topPacks.map((PP => {
          let {
            pack: JP
          } = PP;
          return GP.includes(JP)
        }))
      } : null;
      return (0, jP.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, jP.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === sP.status && (0, jP.jsxs)(jP.Fragment, {
            children: [(0, jP.jsx)(sv, {
              config: RP,
              own: null,
              accruing: AP
            }), (0, jP.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, jP.jsx)(YP.b, {})
            })]
          }), "error" === sP.status && (0, jP.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, jP.jsx)(Sv, {
              message: fP("seasonPass:errorLoadGifting"),
              onRetry: SP
            })
          }), "loaded" === sP.status && null !== wP && (0, jP.jsxs)(jP.Fragment, {
            children: [(0, jP.jsx)(sv, {
              config: RP,
              own: wP,
              accruing: AP
            }), (0, jP.jsx)(Av, {
              leaderboard: sP.leaderboard,
              config: RP
            })]
          })]
        }), (0, jP.jsx)(Ej, {
          config: RP,
          own: wP,
          accruing: AP
        })]
      })
    }

    function wv(PP) {
      let {
        show: JP
      } = PP;
      return JP ? (0, jP.jsx)(Iv, {}) : null
    }

    function Iv() {
      const {
        t: PP
      } = (0, lP.A)(), JP = (0, Vg.g)();
      (0, AP.useEffect)((() => Yj), []);
      const [RP, fP] = (0, bg.e)((PP => {
        (0, BJ.reportAnalyticsClick)({
          id: "season_pass.open",
          value: PP
        })
      })), {
        userContext: sP
      } = (0, LP.e)(), SP = "loaded" === JP.status ? JP.view : "noSeason" === JP.status ? null : function(PP) {
        var JP;
        let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const AP = (0, HS.l)(RP);
        if (null === AP) return null;
        if ((null === (JP = ug) || void 0 === JP ? void 0 : JP.config) !== AP || ug.state.hasHyperRank !== PP) {
          const JP = {
            seasonId: AP.seasonId,
            seasonNumber: AP.seasonNumber,
            xp: 0,
            endsInMs: AP.endsAtMs - RP,
            claimEndsInMs: AP.endsAtMs + AP.claimGraceMs - RP,
            hasHyperRank: PP,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          ug = {
            ...(0, Eg.f)(AP, JP, RP),
            claimable: [],
            placeholder: !0
          }
        }
        return ug
      }(sP.getPlayerRanks().includes("hyper"));
      return (0, jP.jsxs)("div", {
        className: "SeasonPassScreen",
        children: [null === SP && "loading" === JP.status && (0, jP.jsx)(YP.b, {}), null === SP && "error" === JP.status && (0, jP.jsx)(gv, {}), "noSeason" === JP.status && (0, jP.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, jP.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, LI.g)(PP)
          })
        }), null !== SP && (0, jP.jsx)(vv, {
          view: SP,
          claimingKeys: "loaded" === JP.status ? JP.claimingKeys : jv,
          loadFailed: "error" === JP.status,
          tab: RP,
          onTabChange: fP
        })]
      })
    }

    function gv() {
      const {
        t: PP
      } = (0, lP.A)();
      return (0, jP.jsx)(Sv, {
        message: PP("seasonPass:errorLoad"),
        onRetry: () => {
          Vg.d.retry()
        }
      })
    }
    const jv = new Set;

    function vv(PP) {
      let {
        view: JP,
        claimingKeys: RP,
        loadFailed: AP,
        tab: fP,
        onTabChange: sP
      } = PP;
      const GP = JP.config.gifting,
        lP = null !== GP && "gifting" === fP,
        wP = JP.config.tiers.filter((PP => "needsHyper" === JP.tileState({
          tier: PP.tier,
          track: "hyper"
        }))).length,
        IP = RP.size > 0;
      return (0, jP.jsxs)("div", {
        className: SP()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: lP,
          SeasonPassScreenPlaceholder: JP.placeholder
        }),
        children: [(0, jP.jsx)(fj, {
          view: JP,
          claiming: IP,
          tabs: null !== GP ? {
            value: fP,
            onChange: sP
          } : null
        }), lP && (0, jP.jsx)(lv, {
          seasonId: JP.state.seasonId,
          config: GP,
          accruing: (0, Eg.p)(JP)
        }, JP.state.seasonId), !lP && AP && (0, jP.jsx)(gv, {}), !lP && !AP && (0, jP.jsxs)(jP.Fragment, {
          children: [(0, jP.jsx)(cj, {
            view: JP,
            claimingKeys: RP,
            hyperWaitingCount: wP,
            onClaim: yv
          }), (0, jP.jsxs)("div", {
            className: "SeasonPassScreenActions",
            children: [(0, jP.jsx)(Aj, {
              count: JP.claimable.length,
              claiming: IP
            }), (0, jP.jsx)(Zj, {
              waitingCount: wP,
              hasHyperRank: JP.state.hasHyperRank,
              accruing: (0, Eg.p)(JP)
            })]
          })]
        })]
      })
    }

    function yv(PP) {
      Vg.d.claim(PP).catch((PP => {
        console.error("Failed to claim season pass reward", PP)
      }))
    }
    var zv = RP(3757),
      pv = RP(6717);
    var xv = RP(5167),
      Lv = RP(37250);
    const Hv = (0, RP(4070).d)() ? {
        Label: (0, AP.lazy)((() => Promise.all([RP.e(284), RP.e(346), RP.e(283), RP.e(291), RP.e(347), RP.e(345)]).then((() => RP(45430))).then((PP => ({
          default: PP.AchievementsTabLabel
        }))))),
        Shown: (0, AP.lazy)((() => Promise.all([RP.e(284), RP.e(346), RP.e(283), RP.e(291), RP.e(347), RP.e(345)]).then((() => RP(45430))).then((PP => ({
          default: PP.AchievementsTabShown
        }))))),
        Body: (0, AP.lazy)((() => Promise.all([RP.e(284), RP.e(346), RP.e(283), RP.e(291), RP.e(347), RP.e(345)]).then((() => RP(45430)))))
      } : null,
      Zv = PP => {
        let {
          action: JP,
          padAction: RP
        } = PP;
        const {
          isTouchScreen: AP
        } = (0, WP.q)(["isTouchScreen"]), fP = (0, Tf.s)();
        return AP && !fP ? null : (0, jP.jsx)(zf.b, {
          className: "EverythingMenuTabKey",
          noaAction: JP,
          padHidesKey: !0,
          padMenuShortcut: RP
        })
      },
      nv = (0, AP.memo)((function() {
        const {
          t: PP
        } = (0, lP.A)(), {
          gameState: JP,
          openEverythingMenuName: RP,
          crosshairGameView: sP,
          everythingMenuOverLoadingScreen: GP
        } = (0, WP.q)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: wP
        } = (0, LP.e)(), gP = (0, HS.l)(Date.now()), vP = (0, lJ.usePurchasesAllowed)(), yP = (0, oJ.K)(), {
          view: zP
        } = (0, OR.z)(), pP = "dot" === yP || null === yP && "ready" === (null === zP || void 0 === zP ? void 0 : zP.kind), xP = (PP, JP) => (0, jP.jsx)(Zv, {
          action: PP,
          padAction: JP
        }), [HP, ZP] = (0, AP.useState)(null), [DP, TP] = (0, AP.useState)(null), hP = (0, AP.useRef)(null), aP = (0, AP.useRef)(null);
        (0, AP.useEffect)((() => {
          var PP;
          const JP = null === (PP = aP.current) || void 0 === PP ? void 0 : PP.querySelector(".EverythingMenuTabActive");
          null === JP || void 0 === JP || JP.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [RP]);
        const YP = {
            ..."inGame" === JP ? {} : (0, IP.X)({
              focusOnClick: !1
            }),
            ...iS.h
          },
          iP = PP => {
            const JP = (0, WS.f)((JP => {
              (0, IP.T)(JP.currentTarget), WP.e.set({
                openEverythingMenuName: PP
              })
            }), "pointerup");
            return {
              ...YP,
              onPointerDown: PP => {
                YP.onPointerDown(PP), JP.onPointerDown(PP)
              },
              onPointerUp: PP => {
                YP.onPointerUp(PP), JP.onPointerUp(PP)
              },
              onClick: JP.onClick
            }
          },
          mP = Hv && (0, jP.jsx)("div", {
            ...iP(EJ.B),
            "data-pad-tab": !0,
            "data-pad-selected": RP === EJ.B ? "true" : void 0,
            className: SP()("EverythingMenuTab EverythingMenuTabAchievements", {
              EverythingMenuTabActive: RP === EJ.B
            }),
            children: (0, jP.jsx)(AP.Suspense, {
              fallback: null,
              children: (0, jP.jsx)(Hv.Label, {})
            })
          }),
          OP = null !== RP;
        (0, AP.useEffect)((() => {
          RP === EJ.r.CUSTOMISATION ? (0, BJ.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, zv.h)()
          }) : null === RP && WP.e.get("everythingMenuOverLoadingScreen") && WP.e.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [RP]);
        const rP = RP !== EJ.r.COSMETIC_SHOP && !sP,
          oP = RP === EJ.r.SHOP;
        async function NP() {
          await async function() {
            if (!HP) return;
            await HP(), ZP(null)
          }(), WP.e.set({
            openEverythingMenuName: null
          })
        }
        const cP = (0, AP.useRef)(null),
          FP = (0, AP.useCallback)((() => null !== cP.current && (0, ig.f)(cP.current)), []);

        function kP() {
          FP() || NP()
        }(0, AP.useEffect)((() => (0, Ww.B)(FP)), [FP]);
        const qP = (0, AP.useMemo)((() => "inGame" === JP ? {
            text: PP("settingsMenu:exitGame"),
            onClick: () => {
              (0, Yg.e)()
            }
          } : (0, XP.isDiscordClient)() ? {
            text: PP("settingsMenu:exitGame"),
            onClick: () => {
              VJ.bloxdSdkManager.discordActivity().then((PP => {
                PP.exit("User exited the game")
              }))
            }
          } : null), [JP, PP]),
          eP = OP && !sP,
          dP = "inGame" !== JP,
          KP = eP && dP,
          BP = dP || RP === EJ.B;
        (0, AP.useLayoutEffect)((() => {
          if (KP) return WP.e.set({
            menuCoversPage: !0
          }), () => {
            WP.e.set({
              menuCoversPage: !1
            })
          }
        }), [KP]);
        const QP = (0, AP.useRef)(null);
        ! function(PP, JP) {
          (0, AP.useEffect)((() => {
            var RP;
            const AP = (0, pv.g)();
            if (!JP || null === AP || !(0, pv.c)({
                site: XP.siteUsed,
                isMobileApp: (0, nP.isMobileApp)(),
                isTouchScreen: WP.e.get("isTouchScreen")
              })) return;
            const fP = null === (RP = PP.current) || void 0 === RP ? void 0 : RP.querySelector(".EverythingMenuBackButton");
            return fP ? AP(fP) : void 0
          }), [PP, JP])
        }(QP, eP && !(0, Ww.k)(RP) && "inGame" === JP);
        const CP = (0, jP.jsx)("div", {
          className: SP()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== DP
          }),
          onClick: kP,
          children: (0, jP.jsx)(IP.g, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, jP.jsx)(mS.e, {
          showing: OP,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: oP,
          doGameplayStartStopOnShow: "inGame" === JP,
          children: (0, jP.jsx)(rS.e, {
            className: SP()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: GP
            }),
            show: eP,
            children: (0, jP.jsx)(OS.e, {
              close: kP,
              togglePointerLock: !1,
              closeClassnameList: null !== DP ? ww : void 0,
              closeOnPressBackground: gw,
              children: (0, jP.jsxs)("div", {
                className: "EverythingMenu",
                ref: QP,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": BP ? "1" : "0.85"
                },
                children: [!(0, Ww.k)(RP) && (0, jP.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, jP.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [qP && (0, jP.jsx)(IP.b, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: () => {
                        qP.onClick()
                      },
                      children: qP.text
                    }), OP && vP && (0, jP.jsx)("div", {
                      ...YP,
                      className: "EverythingMenuWallet",
                      title: PP("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, oJ.o)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, jP.jsx)(ag.i, {})
                    })]
                  }), (0, jP.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: aP,
                    "data-pad-tabs": "1",
                    children: [(0, jP.jsxs)("div", {
                      ...iP(EJ.r.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": RP === EJ.r.SETTINGS ? "true" : void 0,
                      className: SP()("EverythingMenuTab", {
                        EverythingMenuTabActive: RP === EJ.r.SETTINGS
                      }),
                      children: [PP("general:settings"), xP("OpenSettings", "pause")]
                    }), (0, jP.jsxs)("div", {
                      ...iP(EJ.r.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": RP === EJ.r.CUSTOMISATION ? "true" : void 0,
                      className: SP()("EverythingMenuTab", {
                        EverythingMenuTabActive: RP === EJ.r.CUSTOMISATION
                      }),
                      children: [PP("general:player"), xP("OpenCharacterCustomization")]
                    }), nP.featureFlags.useSocialFeatures && (0, jP.jsxs)("div", {
                      ...iP(EJ.r.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": RP === EJ.r.SOCIAL ? "true" : void 0,
                      className: SP()("EverythingMenuTab", {
                        EverythingMenuTabActive: RP === EJ.r.SOCIAL
                      }),
                      ...(0, BJ.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, RP === EJ.r.SOCIAL),
                      children: [PP("socialBar:social"), (0, jP.jsx)(tg.b, {})]
                    }), gP && (0, jP.jsx)("div", {
                      ...iP(EJ.r.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": RP === EJ.r.SEASON_PASS ? "true" : void 0,
                      className: SP()("EverythingMenuTab", {
                        EverythingMenuTabActive: RP === EJ.r.SEASON_PASS
                      }),
                      children: (0, LI.K)(PP, gP.seasonId)
                    }), mP && Hv && (0, jP.jsx)(AP.Suspense, {
                      fallback: mP,
                      children: (0, jP.jsx)(Hv.Shown, {
                        children: mP
                      })
                    }), (0, OR.u)(zP) && (0, jP.jsxs)("div", {
                      ...iP(EJ.r.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": RP === EJ.r.COSMETIC_SHOP ? "true" : void 0,
                      className: SP()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: RP === EJ.r.COSMETIC_SHOP
                      }),
                      children: [(0, jP.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: PP("store:title")
                      }), "new" === yP && (0, jP.jsx)(HI, {}), pP && (0, jP.jsx)("span", {
                        className: "EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === JP && (0, jP.jsxs)("div", {
                      ...iP(EJ.r.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": RP === EJ.r.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: SP()("EverythingMenuTab", {
                        EverythingMenuTabActive: RP === EJ.r.LOBBY_LEADERBOARD
                      }),
                      children: [PP("general:lobby"), xP("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, jP.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: CP
                  })]
                }), (0, Ww.k)(RP) && null === DP && CP, (0, Ww.k)(RP) && null !== DP && (0, fP.createPortal)(CP, DP), (0, jP.jsxs)("div", {
                  ref: cP,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  children: [(0, jP.jsx)(xS, {
                    show: RP === EJ.r.SETTINGS,
                    setBeforeResumeCallback: ZP
                  }), (0, jP.jsx)(hS, {
                    show: RP === EJ.r.CUSTOMISATION
                  }), (0, jP.jsx)(cl.Provider, {
                    value: TP,
                    children: (0, jP.jsx)(AP.Suspense, {
                      fallback: null,
                      children: (0, jP.jsx)(Dw, {
                        show: RP === EJ.r.SHOP
                      })
                    })
                  }), (0, jP.jsx)(Xw, {
                    show: RP === EJ.r.LOBBY_LEADERBOARD
                  }), vP && (0, jP.jsx)(hg, {
                    show: RP === EJ.r.COSMETIC_SHOP
                  }), !vP && (0, jP.jsx)(jg, {
                    show: RP === EJ.r.COSMETIC_SHOP
                  }), (0, jP.jsx)(Mg, {
                    show: RP === EJ.r.SOCIAL
                  }), (0, jP.jsx)(wv, {
                    show: RP === EJ.r.SEASON_PASS
                  }), Hv && RP === EJ.B && (0, jP.jsx)(AP.Suspense, {
                    fallback: null,
                    children: (0, jP.jsx)(Hv.Body, {})
                  })]
                }), (0, jP.jsx)(AP.Suspense, {
                  fallback: null,
                  children: (0, jP.jsx)(Lv.h, {})
                }), !(0, nP.isMobileApp)() && (0, xv.f)() && (0, XS.g)(wP.getPlayerRanks()) && (0, jP.jsx)(rS.e, {
                  ref: hP,
                  className: SP()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: oP
                  }),
                  show: rP,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, jP.jsx)(Wg.c, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: hP
                    },
                    showing: OP && rP,
                    verticalAlign: "center",
                    horizontalAlign: oP ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  37200: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => yP,
      g: () => pP
    });
    RP(37202);
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(1442),
      GP = RP(1784),
      lP = RP(4194),
      wP = RP(1706),
      IP = RP(3825),
      gP = RP(4502),
      jP = RP(2876),
      vP = RP(1536);

    function yP(PP) {
      let {
        endsAt: JP,
        className: RP,
        children: AP
      } = PP;
      return (0, vP.jsxs)("span", {
        className: sP()("NewPlayerDealClock", RP),
        children: [(0, vP.jsx)(wP.b, {
          name: "hourglass"
        }), (0, vP.jsx)(lP.f, {
          toTime: JP
        }), AP]
      })
    }

    function zP(PP) {
      let {
        offered: JP,
        needsLogin: RP,
        busy: AP,
        highlight: fP,
        lit: lP,
        onBuy: wP
      } = PP;
      const {
        t: yP
      } = (0, SP.A)(), {
        pack: zP
      } = JP, pP = (0, gP.c)(JP.package);
      return (0, vP.jsxs)("div", {
        className: sP()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: fP
        }),
        children: [(0, vP.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [lP && (0, vP.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, vP.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, vP.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, vP.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, vP.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, vP.jsx)("img", {
            src: jP.e[JP.tier],
            alt: "",
            draggable: !1
          }), (0, vP.jsx)("span", {
            className: "NewPlayerDealTag",
            children: yP("newPlayerDeal:tag")
          })]
        }), (0, vP.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, vP.jsx)(IP.c, {
            className: "NewPlayerDealPackAmount",
            amount: zP.gems
          }), (0, vP.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: yP("newPlayerDeal:split", {
              usual: zP.usualGems.toLocaleString(),
              bonus: (zP.gems - zP.usualGems).toLocaleString()
            })
          })]
        }), (0, vP.jsx)(GP.j, {
          className: "NewPlayerDealBuy",
          loading: AP,
          onClick: wP,
          ariaLabel: yP("newPlayerDeal:buyLabel", {
            amount: zP.gems.toLocaleString(),
            price: pP
          }),
          children: yP(RP ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: pP
          })
        })]
      })
    }

    function pP(PP) {
      let {
        view: JP,
        needsLogin: RP,
        busy: fP,
        highlight: GP,
        lit: lP = !1,
        limitBelow: wP = !0,
        onBuy: IP
      } = PP;
      const {
        t: gP
      } = (0, SP.A)();
      return (0, vP.jsxs)("div", {
        className: sP()("NewPlayerDealPacks", JP.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [JP.packs.map(((PP, JP) => (0, vP.jsxs)(AP.Fragment, {
          children: [JP > 0 && (0, vP.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, vP.jsx)("i", {})
          }), (0, vP.jsx)(zP, {
            offered: PP,
            needsLogin: RP,
            busy: fP,
            highlight: GP === PP.pack.packageId,
            lit: lP,
            onBuy: () => {
              IP(PP)
            }
          })]
        }, PP.pack.packageId))), wP && (0, vP.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, vP.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: gP("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  37209: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => DP,
      g: () => hP
    });
    RP(37202);
    var AP = RP(4275),
      fP = RP(1826),
      sP = RP(4262),
      SP = RP(4313),
      GP = RP(4347),
      lP = RP(4293),
      wP = RP(1442),
      IP = RP(1658),
      gP = RP(1357),
      jP = RP(1784),
      vP = RP(1706),
      yP = RP(3825),
      zP = RP(4214),
      pP = RP(4176),
      xP = RP(4185),
      LP = RP(4188),
      HP = RP(1536);
    const ZP = new GP.d(lP.getBillingClient, lP.addPurchaseRecordListener);

    function nP(PP, JP) {
      null !== PP && (0, pP.k)(PP) || ((0, fP.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${JP.pack.packageId}`
      }), null !== PP && (0, pP.r)(PP), DP(JP.pack.gems))
    }

    function DP(PP) {
      IP.NotificationProvider.showCustomPopup({
        body: JP => (0, HP.jsx)(TP, {
          gems: PP,
          close: JP
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function TP(PP) {
      let {
        gems: JP,
        close: RP
      } = PP;
      const {
        t: AP
      } = (0, wP.A)();
      return (0, HP.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, HP.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, HP.jsx)(vP.b, {
            name: "circle-check"
          }), (0, HP.jsx)(yP.c, {
            amount: JP
          }), (0, HP.jsx)("span", {
            children: AP("newPlayerDeal:added")
          })]
        }), (0, HP.jsx)(jP.j, {
          className: "NewPlayerDealAddedOk",
          onClick: RP,
          children: AP("general:ok")
        })]
      })
    }

    function hP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: RP
      } = (0, gP.e)(), fP = (PP, RP) => {
        JP(), (0, sP.b)(PP, RP, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: GP,
        notice: wP,
        buy: IP
      } = (0, SP.d)(fP), jP = (0, lP.usePageBillingEligible)(RP), vP = (0, xP.j)(), yP = null === vP ? !jP : vP.guest && !RP.isLoggedIn();
      return {
        purchaseUnderWay: GP,
        notice: wP,
        needsLogin: yP,
        buyPack: function(JP, sP) {
          (0, pP.B)("new_player_deal.buy", (0, LP.d)(JP.arm, PP, sP.pack.packageId)), null === vP ? IP(function(PP) {
            return {
              sku: PP.pack.packageId,
              tier: PP.tier,
              amount: PP.pack.gems,
              bonusPercent: 0,
              package: PP.package
            }
          }(sP), null, "newPlayerDeal", {
            followPending: !1
          }).then((PP => {
            ! function(PP, JP, RP) {
              const fP = (0, pP.b)(JP);
              switch (PP.kind) {
                case "completed":
                  nP(fP, RP);
                  break;
                case "pending":
                case "blocked":
                  ZP.followForPage(PP.intentId, (() => {
                    zP.premiumCurrencyWalletStore.refresh(), nP(fP, RP)
                  }));
                  break;
                case "unknownPackage":
                  (0, pP.I)(JP, null);
                  break;
                case "failed":
                  PP.errorKey === AP.b.newPlayerDealUnavailable && (0, pP.I)(JP, null)
              }
            }(PP, RP, sP)
          })) : yP ? fP(sP.pack.packageId, null) : nP((0, pP.b)(RP), sP)
        }
      }
    }
  },
  37115: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => gP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1826),
      SP = RP(1817),
      GP = RP(2563),
      lP = RP(2359),
      wP = RP(1536);

    function IP(PP) {
      return Array.isArray(PP) ? PP.map((PP => "object" === typeof PP && "style" in PP && PP.style ? {
        ...PP,
        style: {
          ...PP.style,
          colour: void 0,
          color: void 0
        }
      } : PP)) : PP
    }

    function gP(PP) {
      var JP, RP;
      let {
        title: AP,
        buttonText: gP,
        onClick: jP,
        analyticsClick: vP,
        touchPressOn: yP,
        compact: zP = !1
      } = PP;
      return (0, wP.jsxs)("div", {
        className: fP()("ShopHyperOffer", {
          Compact: zP
        }),
        "data-pad-focusable": !0,
        ...(0, sP.getAnalyticsClickAttributes)(vP),
        ...yP ? (0, SP.f)(jP, yP) : {
          onClick: jP
        },
        children: [(0, wP.jsx)(GP.d, {
          className: "ShopHyperOfferLogo"
        }), (0, wP.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, wP.jsx)(lP.d, {
            text: null !== (JP = IP(AP)) && void 0 !== JP ? JP : ""
          })
        }), !zP && void 0 !== gP && (0, wP.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, wP.jsx)(lP.d, {
            text: null !== (RP = IP(gP)) && void 0 !== RP ? RP : ""
          })
        })]
      })
    }
  },
  36960: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => pP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(6278),
      SP = RP(1442),
      GP = RP(1706),
      lP = RP(1784),
      wP = RP(1843),
      IP = RP(1658),
      gP = RP(4036),
      jP = RP(1536);
    const vP = {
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

    function yP(PP) {
      let {
        platform: JP
      } = PP;
      const RP = "youtube" === JP;
      return (0, jP.jsxs)("span", {
        className: fP()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: RP
        }),
        children: [RP && (0, jP.jsx)(gP.d, {
          variant: "white"
        }), !RP && (0, jP.jsx)(GP.b, {
          name: vP[JP].icon,
          kit: "brands"
        })]
      })
    }

    function zP(PP) {
      let {
        platform: JP,
        link: RP,
        editable: AP,
        userContext: fP,
        onLinksUpdated: gP
      } = PP;
      const {
        t: zP
      } = (0, SP.A)(), pP = vP[JP];
      if (!RP && !AP) return null;

      function xP() {
        var PP;
        if (!fP || !gP) return;
        IP.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: pP.name
            }
          },
          prefixText: sP.u[JP],
          placeholderText: "playBloxd",
          initialValue: null !== (PP = null === RP || void 0 === RP ? void 0 : RP.handle) && void 0 !== PP ? PP : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: RP ? "general:remove" : void 0
        }).getResult().then((async PP => {
          if ("notificationTornDown" !== PP && null !== PP) try {
            "submit" === PP.type ? await wP.e.setSocialLink(fP, JP, PP.value) : await wP.e.clearSocialLink(fP, JP), gP()
          } catch (RP) {
            console.error("Failed to update social link", RP), IP.NotificationProvider.showAlertPopup({
              title: RP.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (RP) {
        const PP = `@${RP.handle}`;
        return (0, jP.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: pP.color
          },
          href: RP.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, jP.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, jP.jsx)(yP, {
              platform: JP
            }), (0, jP.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, jP.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: PP
              })
            })]
          }), AP && (0, jP.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, lP.X)({
              stopPropagation: !0
            }),
            onClick: PP => {
              PP.stopPropagation(), PP.preventDefault(), xP()
            },
            children: (0, jP.jsx)(GP.b, {
              name: "pen-to-square"
            })
          }), !AP && (0, jP.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, jP.jsx)(GP.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, jP.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: pP.color
        },
        ...(0, lP.X)(),
        onClick: () => {
          xP()
        },
        children: [(0, jP.jsx)(yP, {
          platform: JP
        }), (0, jP.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, jP.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: pP.name
          }), (0, jP.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: zP("homePage:profileSocialLinkAdd")
          })]
        }), (0, jP.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, jP.jsx)(GP.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function pP(PP) {
      let {
        socialLinks: JP,
        editable: RP = !1,
        userContext: AP,
        onLinksUpdated: fP
      } = PP;
      if (!RP && 0 === JP.length) return null;
      const SP = new Map(JP.map((PP => [PP.platform, PP]))),
        GP = RP ? sP.r : JP.map((PP => PP.platform));
      return (0, jP.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, jP.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: GP.map((PP => (0, jP.jsx)(zP, {
            platform: PP,
            link: SP.get(PP),
            editable: RP,
            userContext: AP,
            onLinksUpdated: fP
          }, PP)))
        })
      })
    }
  },
  37160: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1536);

    function SP(PP) {
      let {
        owned: JP,
        total: RP
      } = PP;
      return RP <= 1 ? null : (0, sP.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: RP
        }, ((PP, RP) => (0, sP.jsx)("span", {
          className: fP()("TierPip", {
            Filled: RP < JP
          })
        }, RP)))
      })
    }
  },
  37194: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP
    });
    var AP = RP(71),
      fP = RP(5610);

    function sP() {
      const [PP, JP] = (0, AP.useState)(!1);
      return (0, AP.useLayoutEffect)((() => {
        let PP = !0;
        return (0, fP.g)().then((() => {
          PP && JP(!0)
        })), () => {
          PP = !1
        }
      }), []), PP
    }
  },
  37227: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP
    });
    var AP = RP(2404),
      fP = RP(1843);
    const sP = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(PP, JP) {
        PP !== this.userContext && this.sendHeld(), this.userContext = PP;
        for (const [AP, fP] of JP) this.pending.set(AP, fP);
        if (null !== this.timer) return;
        const RP = this.lastSentAt + 1100 - Date.now();
        RP <= 0 ? this.send(PP) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), RP), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(PP) {
        const JP = Array.from(this.pending, (PP => {
          let [JP, RP] = PP;
          return {
            YA: JP,
            iA: RP
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), fP.e.updateCosmetics(PP, JP).catch((PP => {
          console.error("Failed to update cosmetics", PP)
        }))
      }
    };

    function SP(PP, JP) {
      for (const [RP, AP] of JP) PP.setPlayerCosmetics(RP, AP);
      if (null === AP.gameBridge.latest("connectedGame").websocketUrl) sP.save(PP, JP);
      else
        for (const [RP, fP] of JP) AP.gameBridge.send("updateMyCosmetic", {
          YA: RP,
          iA: fP
        })
    }
  },
  37049: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => zP,
      i: () => yP
    });
    RP(37055);
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(71),
      SP = RP(37042);

    function GP(PP, JP) {
      return Math.max(1, Math.round(PP * JP))
    }

    function lP(PP, JP) {
      const RP = JP * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        AP = function(PP, JP) {
          if (PP.lines) return GP(PP.lineThickness, JP) % 2;
          if (PP.dot) return GP(PP.dotSize, JP) % 2;
          return wP(PP, JP) % 2
        }(PP, JP),
        fP = IP(PP.lineThickness * RP, AP),
        sP = GP(PP.lineLength, RP),
        SP = Math.round(PP.gap * RP),
        lP = PP.outline > 0 ? GP(PP.outline, RP) : 0,
        jP = [];
      if (PP.lines && (jP.push({
          x: fP + SP,
          y: 0,
          w: sP,
          h: fP,
          arm: "right"
        }), jP.push({
          x: -SP - sP,
          y: 0,
          w: sP,
          h: fP,
          arm: "left"
        }), jP.push({
          x: 0,
          y: fP + SP,
          w: fP,
          h: sP,
          arm: "down"
        }), PP.tStyle || jP.push({
          x: 0,
          y: -SP - sP,
          w: fP,
          h: sP,
          arm: "up"
        }), 0 === SP && jP.push({
          x: 0,
          y: 0,
          w: fP,
          h: fP
        })), PP.dot) {
        const JP = IP(PP.dotSize * RP, AP),
          sP = PP.lines && 0 === SP && PP.dotSize > PP.lineThickness ? Math.max(JP, fP + 2) : JP,
          GP = (fP - sP) / 2;
        jP.push({
          x: GP,
          y: GP,
          w: sP,
          h: sP
        })
      }
      const vP = jP.map((PP => ({
        ...PP,
        x: PP.x - lP,
        y: PP.y - lP,
        w: PP.w + 2 * lP,
        h: PP.h + 2 * lP
      })));
      let yP = null,
        zP = null;
      if (PP.circle) {
        const JP = GP(PP.circleThickness, RP),
          sP = function(PP, JP) {
            return PP + (PP % 2 === JP ? 0 : 1)
          }(wP(PP, RP), AP),
          SP = (fP - sP) / 2;
        yP = gP(SP, sP, JP), lP > 0 && (zP = gP(SP - lP, sP + 2 * lP, JP + 2 * lP))
      }
      return {
        cell: fP,
        fills: jP,
        outlines: lP > 0 ? vP : [],
        ring: yP,
        ringOutline: zP
      }
    }

    function wP(PP, JP) {
      return Math.round(PP.circleRadius * JP * 2 + GP(PP.circleThickness, JP))
    }

    function IP(PP, JP) {
      return Math.max(2 - JP, 2 * Math.round((PP - JP) / 2) + JP)
    }

    function gP(PP, JP, RP) {
      const AP = 2 * RP >= JP - 1;
      return {
        x: PP,
        y: PP,
        size: JP,
        border: Math.min(RP, Math.floor(JP / 2)),
        filled: AP
      }
    }
    var jP = RP(1536);
    const vP = 1.4;

    function yP(PP, JP) {
      return PP && JP ? `scale(${vP})` : "scale(1)"
    }

    function zP(PP) {
      return "classic" === PP.settings.style ? (0, jP.jsx)(LP, {
        ...PP
      }) : (0, jP.jsx)(aP, {
        ...PP
      })
    }
    const pP = .125;

    function xP(PP, JP) {
      const RP = {};
      if (PP.color !== SP.g.color && (RP.color = (0, SP.j)(PP.color)), PP.opacity !== SP.g.opacity && (RP.opacity = PP.opacity / 100), PP.outline !== SP.g.outline || PP.outlineColor !== SP.g.outlineColor) {
        const JP = PP.outline,
          AP = (0, SP.j)(PP.outlineColor);
        RP.textShadow = JP > 0 ? `-${JP}px 0 ${AP}, 0 ${JP}px ${AP}, ${JP}px 0 ${AP}, 0 -${JP}px ${AP}` : "none"
      }
      if (PP.size !== SP.g.size) {
        const AP = PP.size / 100;
        RP.fontSize = JP ? `calc(max(1.3rem, 18px) * ${AP})` : `calc(1.3rem * ${AP})`, RP.marginTop = `-${pP}em`, RP.transformOrigin = `50% calc(50% + ${pP}em)`
      }
      return RP
    }

    function LP(PP) {
      let {
        settings: JP,
        touch: RP,
        inPreview: AP,
        inEditor: sP,
        pressed: SP = !1,
        pressRef: GP
      } = PP;
      return (0, jP.jsx)("div", {
        className: fP()("Crosshair", {
          Touch: RP,
          CrosshairInPreview: AP,
          CrosshairInEditor: sP || AP
        }),
        ref: GP,
        style: {
          transform: yP(SP, JP.growOnClick),
          ...xP(JP, RP)
        },
        children: "+"
      })
    }

    function HP(PP, JP) {
      return PP / JP + "px"
    }

    function ZP(PP, JP, RP, AP) {
      return {
        ...TP(PP, JP, RP),
        width: HP(PP.w, RP),
        height: HP(PP.h, RP),
        background: AP
      }
    }

    function nP(PP, JP, RP) {
      return {
        left: HP(PP.x, JP),
        top: HP(PP.y, JP),
        width: HP(PP.size, JP),
        height: HP(PP.size, JP),
        borderWidth: HP(PP.border, JP),
        borderColor: RP,
        background: PP.filled ? RP : void 0
      }
    }
    const DP = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function TP(PP, JP, RP) {
      const [AP, fP] = PP.arm ? DP[PP.arm] : [0, 0], sP = Math.round(JP * RP);
      return {
        left: HP(PP.x + AP * sP, RP),
        top: HP(PP.y + fP * sP, RP)
      }
    }

    function hP(PP) {
      return PP.arm ? {
        "data-arm": PP.arm,
        "data-x": PP.x,
        "data-y": PP.y
      } : {}
    }

    function aP(PP) {
      let {
        settings: JP,
        inPreview: RP,
        inEditor: AP,
        pressed: GP = !1,
        spread: wP,
        spreadRef: IP
      } = PP;
      const gP = (0, sP.useRef)(null),
        {
          box: yP,
          dpr: zP
        } = function(PP) {
          const [JP, RP] = (0, sP.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, sP.useLayoutEffect)((() => {
            const JP = PP.current;
            if (!JP) return;
            const AP = () => {
              const PP = JP.getBoundingClientRect(),
                AP = window.devicePixelRatio || 1;
              RP((JP => JP.dpr === AP && JP.box.left === PP.left && JP.box.top === PP.top && JP.box.width === PP.width && JP.box.height === PP.height ? JP : {
                box: {
                  left: PP.left,
                  top: PP.top,
                  width: PP.width,
                  height: PP.height
                },
                dpr: AP
              }))
            };
            AP();
            const fP = new ResizeObserver(AP);
            return fP.observe(JP), window.addEventListener("resize", AP), window.addEventListener("scroll", AP, !0), () => {
              fP.disconnect(), window.removeEventListener("resize", AP), window.removeEventListener("scroll", AP, !0)
            }
          }), [PP]), JP
        }(gP),
        pP = (0, sP.useRef)(zP);
      pP.current = zP;
      const xP = lP(JP, zP, GP && JP.growOnClick ? vP : 1),
        LP = function(PP, JP, RP) {
          const AP = Math.round((PP.left + PP.width / 2) * RP - JP / 2),
            fP = Math.round((PP.top + PP.height / 2) * RP - JP / 2);
          return {
            x: AP / RP - PP.left,
            y: fP / RP - PP.top
          }
        }(yP, xP.cell, zP),
        HP = (0, SP.j)(JP.color),
        DP = (0, SP.j)(JP.outlineColor),
        aP = (0, sP.useRef)(0);
      (0, sP.useLayoutEffect)((() => {
        if (IP) return IP.current = PP => {
          var JP;
          aP.current = PP, null === (JP = gP.current) || void 0 === JP || JP.querySelectorAll("[data-arm]").forEach((JP => {
            Object.assign(JP.style, TP(function(PP) {
              return {
                x: Number(PP.dataset.x),
                y: Number(PP.dataset.y),
                arm: PP.dataset.arm
              }
            }(JP), PP, pP.current))
          }))
        }, () => {
          IP.current = null
        }
      }), [IP]);
      const YP = null !== wP && void 0 !== wP ? wP : aP.current;
      return (0, jP.jsx)("div", {
        ref: gP,
        className: fP()("CrosshairShapes", {
          CrosshairInPreview: RP,
          CrosshairInEditor: AP || RP,
          CrosshairSpreads: void 0 !== IP
        }),
        children: (0, jP.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: LP.x,
            top: LP.y,
            opacity: JP.opacity / 100
          },
          children: (0, jP.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [xP.ringOutline && (0, jP.jsx)("div", {
              className: "CrosshairRing",
              style: nP(xP.ringOutline, zP, DP)
            }), xP.outlines.map(((PP, JP) => (0, jP.jsx)("div", {
              className: "CrosshairPart",
              ...hP(PP),
              style: ZP(PP, YP, zP, DP)
            }, `o${JP}`))), xP.ring && (0, jP.jsx)("div", {
              className: "CrosshairRing",
              style: nP(xP.ring, zP, HP)
            }), xP.fills.map(((PP, JP) => (0, jP.jsx)("div", {
              className: "CrosshairPart",
              ...hP(PP),
              style: ZP(PP, YP, zP, HP)
            }, `f${JP}`)))]
          })
        })
      })
    }
  },
  37059: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => IP,
      g: () => pP,
      k: () => zP
    });
    var AP = RP(37042);
    const fP = "XH1-",
      sP = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      SP = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      GP = ["color", "outlineColor"],
      lP = 1 + 3 * GP.length + SP.length + 1,
      wP = Math.ceil(8 * lP / Math.log2(62)),
      IP = fP.length + wP;

    function gP(PP) {
      let JP = 90;
      for (const RP of PP) JP = 31 * JP + RP & 255;
      return JP
    }
    const jP = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      vP = BigInt(jP.length);

    function yP(PP, JP) {
      let RP = 0n;
      for (const fP of PP) {
        const PP = jP.indexOf(fP);
        if (PP < 0) return null;
        RP = RP * vP + BigInt(PP)
      }
      if (RP >> BigInt(8 * JP) !== 0n) return null;
      const AP = [];
      for (let fP = 0; fP < JP; fP++) AP.unshift(Number(0xffn & RP)), RP >>= 8n;
      return AP
    }

    function zP(PP) {
      let JP = "shapes" === PP.style ? 1 : 0;
      sP.forEach(((RP, AP) => {
        PP[RP] && (JP |= 1 << AP + 1)
      }));
      const RP = [JP];
      for (const fP of GP) {
        const JP = (0, AP.h)(fP, PP[fP]);
        RP.push(JP >> 16 & 255, JP >> 8 & 255, 255 & JP)
      }
      for (const fP of SP) {
        const {
          min: JP,
          step: sP
        } = AP.c[fP];
        RP.push(Math.round(((0, AP.h)(fP, PP[fP]) - JP) / sP))
      }
      return RP.push(gP(RP)), fP + function(PP, JP) {
        let RP = 0n;
        for (const fP of PP) RP = RP << 8n | BigInt(fP);
        let AP = "";
        for (let fP = 0; fP < JP; fP++) AP = jP[Number(RP % vP)] + AP, RP /= vP;
        return AP
      }(RP, wP)
    }

    function pP(PP) {
      for (const JP of PP.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${wP}})`, "gi"))) {
        const PP = xP(yP(JP[1], lP));
        if (PP) return PP
      }
      return null
    }

    function xP(PP) {
      if (!PP || PP.length !== lP || gP(PP.slice(0, -1)) !== PP[PP.length - 1]) return null;
      const JP = PP[0],
        RP = {
          ...AP.g,
          style: 1 & JP ? "shapes" : "classic"
        };
      sP.forEach(((PP, AP) => {
        RP[PP] = 0 !== (JP & 1 << AP + 1)
      }));
      let fP = 1;
      for (const AP of GP) RP[AP] = PP[fP] << 16 | PP[fP + 1] << 8 | PP[fP + 2], fP += 3;
      for (const sP of SP) {
        const {
          min: JP,
          step: SP
        } = AP.c[sP];
        RP[sP] = (0, AP.h)(sP, JP + PP[fP] * SP), fP++
      }
      return RP
    }
  },
  37042: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => AP,
      g: () => fP,
      h: () => sP,
      j: () => wP,
      m: () => lP,
      q: () => IP,
      r: () => GP,
      s: () => SP
    });
    const AP = {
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
      fP = Object.freeze({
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

    function sP(PP, JP) {
      var RP;
      const {
        min: sP,
        max: SP,
        step: GP
      } = AP[PP];
      if (!Number.isFinite(JP)) return fP[PP];
      const lP = (null !== (RP = String(GP).split(".")[1]) && void 0 !== RP ? RP : "").length,
        wP = Number((Math.round(JP / GP) * GP).toFixed(lP));
      return Math.min(SP, Math.max(sP, wP))
    }

    function SP(PP, JP, RP) {
      const AP = "number" === typeof RP ? sP(JP, RP) : RP;
      return {
        ...PP,
        [JP]: AP
      }
    }

    function GP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(fP).every((AP => RP.includes(AP) || PP[AP] === JP[AP]))
    }

    function lP(PP) {
      return GP(PP, fP)
    }

    function wP(PP) {
      return `#${PP.toString(16).padStart(6,"0")}`
    }

    function IP(PP) {
      const JP = /^#?([0-9a-f]{6})$/i.exec(PP.trim());
      return JP ? parseInt(JP[1], 16) : null
    }
  },
  37067: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => IP,
      h: () => gP,
      j: () => jP,
      m: () => vP
    });
    var AP = RP(71),
      fP = RP(36),
      sP = RP(37059),
      SP = RP(37042);
    const GP = "crosshairCode";
    let lP = null;
    const wP = new Set;

    function IP() {
      if (null === lP) {
        var PP;
        const JP = fP.h.getItem(GP);
        lP = null !== (PP = "string" === typeof JP ? (0, sP.g)(JP) : null) && void 0 !== PP ? PP : SP.g
      }
      return lP
    }

    function gP(PP) {
      lP = PP, (0, SP.m)(PP) ? fP.h.removeItem(GP) : fP.h.setItem(GP, (0, sP.k)(PP));
      for (const JP of wP) JP()
    }

    function jP(PP) {
      return wP.add(PP), () => {
        wP.delete(PP)
      }
    }

    function vP() {
      const [PP, JP] = (0, AP.useState)(IP);
      return (0, AP.useEffect)((() => {
        const PP = () => {
          JP(IP())
        };
        return PP(), jP(PP)
      }), []), PP
    }
  },
  37164: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP,
      h: () => SP,
      k: () => sP
    });
    var AP = RP(71);
    const fP = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(PP) {
        var JP;
        return null !== (JP = this.inFlight.get(PP)) && void 0 !== JP ? JP : 0
      }
      setInFlight(PP, JP) {
        this.getInFlight(PP) !== JP && (this.inFlight.set(PP, JP), this.notify())
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
      getLanding(PP) {
        var JP, RP;
        return null !== (JP = null === (RP = this.landings.get(PP)) || void 0 === RP ? void 0 : RP.at(-1)) && void 0 !== JP ? JP : null
      }
      hasLanding(PP, JP) {
        var RP, AP;
        return null !== (RP = null === (AP = this.landings.get(PP)) || void 0 === AP ? void 0 : AP.includes(JP)) && void 0 !== RP && RP
      }
      addLanding(PP, JP) {
        var RP;
        const AP = null !== (RP = this.landings.get(PP)) && void 0 !== RP ? RP : [];
        return this.landings.set(PP, [...AP, JP]), this.notify(), () => {
          this.landings.set(PP, this.landings.get(PP).filter((PP => PP !== JP))), this.notify()
        }
      }
      notify() {
        for (const PP of this.listeners) PP()
      }
    };

    function sP(PP, JP) {
      const [RP, sP] = (0, AP.useState)((() => fP.getInFlight(PP)));
      return (0, AP.useLayoutEffect)((() => {
        const JP = () => {
          sP(fP.getInFlight(PP))
        };
        return JP(), fP.subscribe(JP)
      }), [PP]), Math.max(0, JP - RP)
    }

    function SP(PP, JP) {
      let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, AP.useLayoutEffect)((() => {
        if (RP) return fP.addLanding(PP, JP.current)
      }), [PP, JP, RP])
    }
  },
  37075: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP,
      e: () => SP,
      i: () => lP,
      l: () => wP,
      o: () => GP
    });
    var AP = RP(115),
      fP = RP(2179);
    const sP = ".bloxdreplay",
      SP = "application/octet-stream";

    function GP() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${sP}`
    }

    function lP() {
      return !(0, AP.isMobileApp)()
    }

    function wP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GP();
      return (0, fP.e)(new Blob([PP], {
        type: SP
      }), JP), JP
    }
  },
  37270: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP,
      c: () => sP
    });
    var AP = RP(11319);
    let fP = {
      open: async () => {
        throw new Error(AP.d.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function sP(PP) {
      fP = PP
    }

    function SP() {
      return fP
    }
  },
  11319: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP,
      g: () => wP,
      k: () => IP,
      l: () => lP
    });
    var AP = RP(23);
    const fP = 1500,
      sP = 1e3,
      SP = {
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
      GP = new Set(Object.values(SP).filter((PP => "Error" === PP.type)).map((PP => PP.text)));

    function lP(PP) {
      return PP instanceof Error && GP.has(PP.message) ? PP.message : void 0
    }

    function wP(PP) {
      AP.m.lg("hideBottomMessage", PP.text)
    }

    function IP(PP) {
      var JP;
      const RP = null !== (JP = PP.timeoutMs) && void 0 !== JP ? JP : "Error" === PP.type ? fP : sP;
      AP.m.lg("showBottomMessage", {
        message: PP.text,
        timeoutLength: RP,
        type: PP.type
      })
    }
  },
  37037: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP,
      g: () => fP
    });
    var AP = RP(16);

    function fP(PP, JP) {
      return PP && !JP
    }

    function sP() {
      return fP(AP.e.get("isTouchScreen"), AP.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  6717: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP,
      g: () => sP,
      i: () => fP
    });
    let AP = null;

    function fP(PP) {
      AP = PP
    }

    function sP() {
      return AP
    }

    function SP(PP) {
      return "bloxd" === PP.site && !PP.isMobileApp && !PP.isTouchScreen
    }
  },
  37173: (PP, JP, RP) => {
    RP.d(JP, {
      B: () => jP,
      F: () => lP,
      I: () => IP,
      K: () => xP,
      b: () => sP,
      d: () => fP,
      h: () => GP,
      k: () => gP,
      l: () => wP,
      o: () => SP,
      s: () => yP,
      w: () => zP,
      x: () => LP
    });
    var AP = RP(457);
    const fP = "bedwarsHud:",
      sP = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function SP(PP) {
      if ("" !== PP) return {
        "--team": (0, AP.db)(PP),
        "--teamText": (0, AP.eb)(PP)
      }
    }

    function GP(PP) {
      return `${(0,AP.$)(PP)} Bed`
    }

    function lP(PP) {
      const JP = /^_?(\w+) Bed$/.exec(PP);
      return JP ? (0, AP.T)(JP[1]) : null
    }

    function wP(PP, JP) {
      return PP(`${fP}team_${JP}`)
    }

    function IP(PP, JP) {
      return [...PP.filter((PP => {
        let [RP] = PP;
        return RP === JP
      })), ...PP.filter((PP => {
        let [RP] = PP;
        return RP !== JP
      }))]
    }

    function gP(PP, JP) {
      return PP(`${fP}phase_${JP}`)
    }

    function jP(PP) {
      switch (PP) {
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
    const vP = new Set(["armour", "damage", "generator"]);

    function yP(PP, JP, RP) {
      return vP.has(JP) ? PP(`${fP}upgrade_${JP}`, {
        level: (0, AP.W)(RP)
      }) : PP("alarm" === JP && RP >= 2 ? `${fP}upgrade_recallAlarm` : `${fP}upgrade_${JP}`)
    }

    function zP(PP) {
      return PP.chest ? null : sP.map((JP => {
        let RP = 0;
        for (const fP of PP.player) {
          var AP;
          if ((null === fP || void 0 === fP ? void 0 : fP.name) === JP) RP += null !== (AP = fP.amount) && void 0 !== AP ? AP : 1
        }
        return RP
      })).join(",")
    }

    function pP(PP) {
      return PP.split(",").map(Number)
    }

    function xP(PP, JP) {
      const RP = null === JP ? void 0 : pP(JP);
      return Object.fromEntries(sP.map(((JP, AP) => {
        var fP;
        const sP = PP[JP],
          SP = null !== (fP = null === sP || void 0 === sP ? void 0 : sP.amount) && void 0 !== fP ? fP : 0,
          GP = null === sP || void 0 === sP ? void 0 : sP.inventoryAmount;
        return [JP, RP && void 0 !== GP ? Math.max(0, SP + RP[AP] - GP) : SP]
      })))
    }

    function LP(PP, JP) {
      const RP = pP(JP);
      return sP.every(((JP, AP) => {
        var fP;
        return (null === (fP = PP[JP]) || void 0 === fP ? void 0 : fP.inventoryAmount) === RP[AP]
      }))
    }
  },
  37001: (PP, JP, RP) => {
    function AP(PP, JP) {
      return PP && !JP
    }
    RP.d(JP, {
      d: () => AP
    })
  },
  37023: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP
    });
    var AP = RP(1556);

    function fP() {
      var PP, JP;
      return null !== (PP = null === (JP = screen.orientation) || void 0 === JP ? void 0 : JP.type) && void 0 !== PP ? PP : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const sP = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && fP() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = fP(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, AP.kz)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const PP of this.resizers) PP()
          }
        }), 1e3)
      }
      heldSizer(PP) {
        let JP = !1;
        return () => {
          if (JP && this.isHeld()) return null;
          const RP = PP();
          return JP ||= null !== RP, RP
        }
      }
      onRelease(PP) {
        return this.resizers.add(PP), () => {
          this.resizers.delete(PP)
        }
      }
    }
  },
  36954: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => LP,
      g: () => wP,
      k: () => zP,
      m: () => yP
    });
    var AP = RP(756),
      fP = RP(1509),
      sP = RP(1453),
      SP = RP(1364),
      GP = RP(2152);
    const lP = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function wP(PP) {
      return lP[PP]
    }

    function IP(PP) {
      return (0, GP.e)(PP) ? "outdated" : PP instanceof AP.d ? 429 === PP.httpCode ? "busy" : "server" : "offline"
    }

    function gP(PP, JP, RP) {
      return (0, SP.postJsonWithMetricsCookiesAndJsonResponse)(`${sP.clientSideServerUrls.indexUrl}${JP}`, RP, {
        retries: 3
      }, PP.getMetricsCookies()).catch((PP => (console.error("Bad response from the server when trying to change name:", JP, PP), {
        outcome: "failed",
        failure: IP(PP)
      })))
    }

    function jP(PP) {
      return "outcome" in PP && "failed" === PP.outcome
    }

    function vP(PP) {
      return console.error("Error when trying to get with new name from DB", PP), {
        outcome: "refused",
        message: PP
      }
    }
    async function yP(PP) {
      const JP = await gP(PP, "/index/name/random", {});
      return jP(JP) ? JP : "err" in JP ? vP(JP.err) : (PP.setPlayerName(JP.name), {
        outcome: "changed",
        name: JP.name
      })
    }
    async function zP(PP, JP) {
      const RP = await gP(PP, "/index/name/update", {
        name: JP
      });
      return jP(RP) ? RP : "err" in RP ? vP(RP.err) : RP.nameExists ? {
        outcome: "taken"
      } : (PP.setPlayerName(JP), {
        outcome: "changed",
        name: JP
      })
    }

    function pP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const AP = 1 === JP ? 1 : 10 ** (JP - 1),
        sP = String(AP + Math.floor(RP() * (10 ** JP - AP)));
      return `${PP.slice(0,fP.j-JP)}${sP}`
    }
    const xP = [1, 2, 3, 4];
    async function LP(PP, JP) {
      const RP = await zP(PP, JP);
      if ("taken" !== RP.outcome) return RP;
      for (const AP of xP) {
        const RP = pP(JP, AP),
          fP = await zP(PP, RP);
        if ("taken" !== fP.outcome) return fP
      }
      return {
        outcome: "taken"
      }
    }
  },
  37026: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP,
      h: () => lP
    });
    var AP = RP(16);
    const fP = 24,
      sP = "farNametags",
      SP = 1e5;

    function GP() {
      var PP;
      return null === (PP = AP.e.get("showDistantNametags")) || void 0 === PP || PP
    }

    function lP() {
      var PP;
      return null !== (PP = function() {
        const PP = new URLSearchParams(window.location.search).get(sP),
          JP = null === PP || "" === PP ? NaN : Number(PP);
        return Number.isFinite(JP) && JP >= 0 ? Math.min(JP, SP) : null
      }()) && void 0 !== PP ? PP : GP() ? 0 : fP
    }
  },
  37030: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => wP,
      h: () => jP,
      l: () => IP
    });
    var AP = RP(940),
      fP = RP(115),
      sP = RP(823),
      SP = RP(1049);
    const GP = new Set(["mali_bifrost"]);

    function lP() {
      return !1
    }

    function wP() {
      if (SP.h) return;
      const PP = (0, fP.pageOperatingSystem)();
      if ("android" !== PP && "windows" !== PP) return;
      if ("windows" === PP) {
        if ((0, SP.d)("webgl_default")) return;
        return PP => "qualcomm" === (0, fP.normaliseGpuVendor)((0, sP.b)(PP).vendor)
      }
      const JP = (0, AP.m)();
      return null !== JP && GP.has(JP) ? (0, SP.d)("bifrost_webgl2") ? void 0 : PP => (0, AP.k)((0, sP.b)(PP).vendor, JP) : (0, SP.d)("webgl_default") ? void 0 : lP
    }

    function IP(PP, JP) {
      return "override" === PP ? () => !0 : "setting" === PP ? gP : JP()
    }

    function gP(PP) {
      const {
        vendor: JP,
        architecture: RP
      } = (0, sP.b)(PP);
      return "powervr_rogue" !== (0, AP.f)(JP, RP) || "powervr_b_d" === (0, AP.m)()
    }
    async function jP(PP) {
      try {
        const JP = IP(PP ? "setting" : "default", wP),
          RP = navigator.gpu;
        if (void 0 === JP || JP === lP || void 0 === RP) return !1;
        const AP = await (0, sP.o)(RP, {
          seed: !1,
          compatibility: JP
        });
        return "string" !== typeof AP && AP.compatibility && !(0, sP.i)(AP.adapter)
      } catch (JP) {
        return console.error("WebGPU compatibility-mode adapter request failed.", JP), !1
      }
    }
  },
  37178: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      c: () => SP
    });
    const AP = [{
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

    function fP(PP) {
      let JP, RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof PP) {
        if (!Number.isFinite(PP)) return "0";
        if (Math.abs(PP) < 100) {
          const JP = PP < 0 ? "-" : "",
            RP = Math.abs(PP);
          return RP >= 10 ? `${JP}${RP.toFixed(1).replace(/\.0$/,"")}` : `${JP}${RP.toFixed(2).replace(/\.?0+$/,"")}`
        }
        JP = BigInt(Math.floor(PP))
      } else JP = PP;
      const fP = JP < 0n ? -JP : JP,
        sP = JP < 0n ? "-" : "",
        SP = fP.toString();
      if (SP.length <= RP) return `${sP}${SP}`;
      const GP = 3 * Math.floor((SP.length - 1) / 3);
      if (GP < 3) return `${sP}${SP}`;
      if (GP > 3 * AP.length) {
        const PP = SP[0],
          JP = SP.slice(1, 3).replace(/0+$/, "");
        return `${sP}${JP?`${PP}.${JP}`:PP}e${SP.length-1}`
      }
      const {
        threshold: lP,
        suffix: wP
      } = AP[AP.length - GP / 3], IP = fP / lP, gP = Number(1000n * (fP % lP) / lP), jP = Number(IP) + gP / 1e3;
      let vP;
      return vP = jP >= 100 ? Math.floor(jP).toString() : jP >= 10 ? jP.toFixed(1).replace(/\.0$/, "") : jP.toFixed(2).replace(/\.?0+$/, ""), `${sP}${vP}${wP}`
    }
    const sP = AP.map((PP => {
      let {
        threshold: JP,
        suffix: RP
      } = PP;
      return {
        threshold: Number(JP),
        suffix: RP
      }
    })).filter((PP => {
      let {
        threshold: JP
      } = PP;
      return Number.isFinite(JP)
    }));

    function SP(PP) {
      const JP = Math.abs(PP),
        RP = PP < 0 ? "-" : "";
      for (const {
          threshold: AP,
          suffix: fP
        }
        of sP)
        if (JP >= AP) {
          const PP = JP / AP;
          if (PP >= 1e3) return `${RP}${JP.toExponential(2).replace("e+","e")}`;
          let sP;
          return sP = PP >= 100 ? Math.floor(PP).toString() : PP >= 10 ? PP.toFixed(1).replace(/\.0$/, "") : PP.toFixed(2).replace(/\.?0+$/, ""), `${RP}${sP}${fP}`
        } return `${RP}${JP}`
    }
  },
  37107: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => IP,
      f: () => jP,
      h: () => gP,
      j: () => SP,
      m: () => wP,
      n: () => lP
    });
    var AP = RP(457);
    const fP = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      sP = {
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

    function SP(PP) {
      var JP;
      return null !== (JP = sP[PP]) && void 0 !== JP ? JP : {
        translationKey: ""
      }
    }
    const GP = {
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

    function lP(PP) {
      return fP.includes(PP)
    }

    function wP(PP) {
      var JP;
      return !0 === (null === PP || void 0 === PP || null === (JP = PP.customAttributes) || void 0 === JP ? void 0 : JP.cannotEnchant)
    }

    function IP(PP, JP) {
      const {
        max: RP
      } = GP[PP].at(-1);
      return JP <= RP
    }

    function gP(PP) {
      const JP = Math.sin(PP / 80),
        RP = PP => {
          if (PP <= 0) return 0;
          if (PP > 1) return 1;
          let JP = 0;
          const RP = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let AP = 0; AP < RP.length; AP++) {
            JP += (AP % 2 === 0 ? 1 : -1) * RP[AP] * Math.pow(PP, 2 + AP) / (2 + AP)
          }
          return 72 * JP
        },
        AP = .3 - .78 * JP,
        fP = .5 - .78 * JP,
        sP = .6 - .7 * JP,
        SP = .8 - .6 * JP;
      let GP = RP(AP),
        lP = RP(fP) - GP,
        wP = RP(sP) - lP - GP,
        IP = RP(SP) - wP - lP - GP;
      AP < .041 && (lP /= 1 - GP, wP /= 1 - GP, IP /= 1 - GP, GP = 0), fP < .041 && (GP /= 1 - lP, wP /= 1 - lP, IP /= 1 - lP, lP = 0), sP < .041 && (GP /= 1 - wP, lP /= 1 - wP, IP /= 1 - wP, wP = 0), SP < .041 && (GP /= 1 - IP, lP /= 1 - IP, wP /= 1 - IP, IP = 0);
      return {
        commonProb: GP,
        uncommonProb: lP,
        rareProb: wP,
        epicProb: IP,
        legendaryProb: 1 - (IP + wP + lP + GP)
      }
    }

    function jP(PP, JP) {
      const {
        min: RP,
        max: fP
      } = GP[PP][JP], sP = AP.b.sampleUniformIntDistribution(RP, fP, "includeMax");
      return {
        ...gP(sP),
        level: sP
      }
    }
  },
  37218: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    const AP = 10
  },
  37086: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => AP,
      e: () => fP,
      g: () => GP,
      i: () => sP,
      k: () => SP
    });
    const AP = 4194304,
      fP = 16777216,
      sP = 25,
      SP = 4096,
      GP = 8192
  },
  37079: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP,
      c: () => lP,
      f: () => fP,
      i: () => GP,
      j: () => SP,
      l: () => IP,
      o: () => wP,
      r: () => gP
    });
    var AP = RP(37086);
    const fP = "/v1/part",
      sP = "/v1/finish",
      SP = "/v1/release",
      GP = "/v1/relay",
      lP = AP.c,
      wP = 6e4,
      IP = 15e3;

    function gP(PP) {
      return Math.ceil(PP / 16384 * 1e3)
    }
  },
  37055: () => {},
  37202: () => {}
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);