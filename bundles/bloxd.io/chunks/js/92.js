export const id = 92;
export const ids = [92, 220, 221];
export const modules = {
  35339: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      EverythingMenu: () => bi
    });
    var eJ = cJ(45),
      sJ = cJ(1116),
      nJ = cJ.n(sJ),
      WJ = cJ(1201),
      PJ = cJ(1409),
      xJ = cJ(2242),
      FJ = cJ(1536),
      iJ = cJ(1125),
      hJ = cJ(1317);

    function SJ(JJ) {
      let {
        items: ZJ,
        link: cJ,
        onClick: eJ,
        selectedItemId: sJ,
        className: SJ,
        padStartsOnTab: RJ = !0
      } = JJ;
      const {
        t: CJ
      } = (0, WJ.y)(), tJ = (0, iJ.i)(), gJ = [];
      for (const nJ of ZJ) {
        var pJ;
        const JJ = gJ[gJ.length - 1];
        var qJ;
        if (JJ && JJ.title === (null !== (pJ = nJ.section) && void 0 !== pJ ? pJ : null)) JJ.items.push(nJ);
        else gJ.push({
          title: null !== (qJ = nJ.section) && void 0 !== qJ ? qJ : null,
          items: [nJ]
        })
      }
      return (0, hJ.jsxs)("div", {
        className: nJ()("MenuSideBarBody", SJ),
        "data-pad-tabs": "2",
        children: [gJ.map(((JJ, ZJ) => {
          var cJ;
          return (0, hJ.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [JJ.title && (0, hJ.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: CJ(JJ.title)
            }), JJ.items.map((JJ => {
              var ZJ;
              const cJ = !!JJ.iconElement || !!JJ.faIcon;
              return (0, hJ.jsxs)("div", {
                "data-pad-tab": !0,
                "data-pad-selected": sJ === JJ.id ? "true" : void 0,
                "data-pad-default-focus": RJ && sJ === JJ.id || void 0,
                className: nJ()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: sJ === JJ.id
                }),
                onClick: () => {
                  eJ(JJ.id)
                },
                children: [cJ && (0, hJ.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (ZJ = JJ.iconElement) && void 0 !== ZJ ? ZJ : (0, hJ.jsx)(PJ.e, {
                    name: JJ.faIcon
                  })
                }), (!tJ || !cJ) && (0, hJ.jsx)("div", {
                  children: CJ(JJ.title)
                }), JJ.redDot && (0, hJ.jsx)(xJ.b, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, JJ.id)
            }))]
          }, null !== (cJ = JJ.title) && void 0 !== cJ ? cJ : ZJ)
        })), cJ && (0, hJ.jsxs)("div", {
          ...(0, FJ.cb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: cJ.onClick,
          children: [(0, hJ.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, hJ.jsx)(PJ.e, {
              name: cJ.faIcon
            })
          }), (0, hJ.jsx)("div", {
            children: CJ(cJ.title)
          }), (0, hJ.jsx)(PJ.e, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var RJ = cJ(3063),
      CJ = cJ(1138),
      tJ = cJ(3482),
      gJ = cJ(4417),
      pJ = cJ(80),
      qJ = cJ(2085),
      jJ = cJ(3223),
      IJ = cJ(3226),
      wJ = cJ(1803),
      LJ = cJ(1400),
      AJ = cJ(6009),
      bJ = cJ(16),
      EJ = cJ(35347);

    function HJ(JJ) {
      let {
        setApplySettingsCallback: ZJ
      } = JJ;
      const {
        clientEscMenuOptions: cJ
      } = (0, bJ.n)(["clientEscMenuOptions"]), [sJ, nJ] = (0, eJ.useState)(!1), [WJ, PJ] = (0, eJ.useState)(!1), [xJ, iJ] = (0, eJ.useState)(6400), [SJ, RJ] = (0, eJ.useState)(3600), [CJ, tJ] = (0, eJ.useState)(!1), [gJ, pJ] = (0, eJ.useState)(!1);

      function qJ(JJ) {
        const ZJ = "screenshot" === JJ ? PJ : nJ;
        ZJ(!0);
        const cJ = CJ ? "normals" : gJ ? "depth" : null;
        EJ.devTools.downloadScene(JJ, {
          width: xJ,
          height: SJ,
          colouring: cJ
        }).catch((JJ => {
          console.error("Couldn't download the scene", JJ)
        })).finally((() => {
          ZJ(!1)
        }))
      }
      return (0, hJ.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, hJ.jsx)(AJ.b, {
          label: "Disable Ambient Occlusion",
          checked: cJ.disableAmbientOcclusion,
          onClick: JJ => {
            bJ.d.setClientEscMenuOptions({
              disableAmbientOcclusion: JJ
            }), ZJ((() => AJ.h))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), EJ.devTools.supports("ambientLight") && (0, hJ.jsx)(AJ.f, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: cJ.ambientLightIntensity,
          onChange: JJ => {
            EJ.devTools.setAmbientLightIntensity(JJ).then((() => {
              bJ.d.setClientEscMenuOptions({
                ambientLightIntensity: JJ
              })
            })).catch((JJ => {
              console.error("Couldn't set the ambient light", JJ)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), EJ.devTools.supports("weaponRaycasts") && (0, hJ.jsx)(AJ.b, {
          label: "Show Weapon Raycasts",
          checked: cJ.showWeaponRaycasts,
          onClick: JJ => {
            bJ.d.setClientEscMenuOptions({
              showWeaponRaycasts: JJ
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), EJ.devTools.supports("sceneDownload") && (0, hJ.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, hJ.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, hJ.jsx)(AJ.b, {
              label: "Apply normal-based coloring",
              checked: CJ,
              onClick: JJ => {
                tJ(JJ), JJ && pJ(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, hJ.jsx)(AJ.b, {
              label: "Apply depth-based coloring",
              checked: gJ,
              onClick: JJ => {
                pJ(JJ), JJ && tJ(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, hJ.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, hJ.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, hJ.jsx)(wJ.d, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (JJ, ZJ) => {
                  const cJ = parseInt(JJ) || 6400;
                  iJ(cJ)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: xJ.toString()
              }), (0, hJ.jsx)("span", {
                children: "X"
              }), (0, hJ.jsx)(wJ.d, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (JJ, ZJ) => {
                  const cJ = parseInt(JJ) || 3600;
                  RJ(cJ)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: SJ.toString()
              })]
            }), (0, hJ.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, hJ.jsxs)(FJ.e, {
                onClick: () => {
                  qJ("screenshot")
                },
                disabled: WJ,
                children: [WJ && (0, hJ.jsx)(LJ.d, {}), "Download Screenshot"]
              }), (0, hJ.jsxs)(FJ.e, {
                onClick: () => {
                  qJ("glb")
                },
                disabled: sJ,
                children: [sJ && (0, hJ.jsx)(LJ.d, {}), "Download GLB"]
              })]
            })]
          }), (0, hJ.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var aJ = cJ(119),
      vJ = cJ(1140),
      zJ = cJ(35363),
      QJ = cJ(4215),
      VJ = cJ(1610),
      GJ = cJ(1297),
      kJ = cJ(1259),
      dJ = cJ(2205),
      MJ = cJ(1591),
      YJ = cJ(378),
      uJ = cJ(620),
      OJ = cJ(3334),
      KJ = cJ(3338);
    const lJ = "store:retiredRankEnds";

    function NJ(JJ) {
      let {
        until: ZJ,
        className: cJ
      } = JJ;
      const {
        t: eJ,
        selectedLanguage: sJ
      } = (0, WJ.y)(), nJ = new Date(ZJ).toLocaleDateString((0, WJ.l)(sJ.code, lJ), {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      return (0, hJ.jsx)("span", {
        className: cJ,
        children: eJ(lJ, {
          date: nJ
        })
      })
    }
    var yJ = cJ(3237),
      DJ = cJ(4258),
      BJ = cJ(4250),
      rJ = cJ(202),
      mJ = cJ(1757),
      fJ = cJ(1278),
      XJ = cJ(4272);

    function UJ(JJ, ZJ, cJ) {
      const eJ = uJ.q[(0, uJ.k)(uJ.q, ZJ)],
        sJ = void 0 === eJ ? void 0 : (0, rJ.b)(JJ.entitlements, eJ.entitlementId);
      return void 0 === sJ || null === sJ.expiresAt || (0, BJ.f)(sJ) <= cJ ? null : sJ.willRenew && null === sJ.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(sJ.expiresAt, cJ)
      } : {
        renews: !1,
        at: (0, BJ.f)(sJ)
      }
    }
    var TJ = cJ(4232),
      oJ = cJ(4241);
    const JZ = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function ZZ(JJ) {
      return JJ instanceof DJ.d && "storeUnavailable" === JJ.code ? (console.warn("Billing: the store didn't take a subscription change:", JJ), "store:subscriptionStoreUnavailable") : JJ instanceof DJ.d && "subscriptionActionUnavailable" === JJ.code ? (console.warn("Billing: a subscription action billing no longer offers:", JJ), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", JJ), "store:subscriptionChangeFailed")
    }
    async function cZ() {
      try {
        var JJ;
        const {
          offering: ZJ
        } = await (0, oJ.getBillingClient)().getOfferings((0, OJ.r)(uJ.g.id).placementId);
        return null !== (JJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.packages.find(TJ.isPricedPackage)) && void 0 !== JJ ? JJ : null
      } catch (ZJ) {
        return console.warn("Billing: loading the rank plan's price failed:", ZJ), null
      }
    }

    function eZ(JJ) {
      const {
        userContext: ZJ
      } = (0, CJ.b)(), {
        superRankInfo: cJ
      } = ZJ, sJ = (0, yJ.usePurchasesAllowed)(), nJ = (0, YJ.Nc)(cJ), WJ = JJ && sJ && (nJ || ZJ.ranksMayChange), [PJ, xJ] = (0, eJ.useState)(null), [FJ, iJ] = (0, eJ.useState)(!1), [hJ, SJ] = (0, eJ.useState)(!1), [RJ, tJ] = (0, eJ.useState)(null);
      (0, eJ.useEffect)((() => {
        if (!WJ) return;
        let JJ = !1;
        const cJ = () => {
          Promise.all([(0, oJ.getBillingClient)().getSubscriptions(), cZ()]).then((cJ => {
            let [eJ, sJ] = cJ;
            JJ || (xJ({
              for: ZJ,
              answer: eJ,
              pkg: sJ
            }), iJ(!1))
          }), (ZJ => {
            console.error("Billing: loading the player's subscriptions failed:", ZJ), JJ || iJ(!0)
          }))
        };
        cJ();
        const eJ = mJ.e.addRefetchListener("billing", cJ);
        return () => {
          JJ = !0, eJ()
        }
      }), [WJ, ZJ]);
      const gJ = WJ && nJ && null !== PJ && PJ.for === ZJ ? function(JJ, ZJ, cJ, eJ) {
        var sJ;
        const {
          customerInfo: nJ,
          actions: WJ
        } = JJ, PJ = uJ.q[(0, uJ.k)(uJ.q, ZJ)], xJ = void 0 === PJ ? void 0 : (0, rJ.b)(nJ.entitlements, PJ.entitlementId), FJ = UJ(nJ, ZJ, eJ);
        if (void 0 === xJ || null === FJ) return null;
        const iJ = Object.entries(nJ.subscriptions).find((JJ => {
          let [, ZJ] = JJ;
          return ZJ.productId === xJ.productId && ZJ.store === xJ.store && !(0, BJ.l)(ZJ.status)
        }));
        if (void 0 === iJ) return null;
        const [hJ, SJ] = iJ, RJ = (null === cJ || void 0 === cJ ? void 0 : cJ.productId) === SJ.productId && SJ.store === (0, yJ.getBillingStore)();
        return {
          key: hJ,
          tierId: ZJ,
          info: SJ,
          actions: null !== (sJ = (0, rJ.b)(WJ, hJ)) && void 0 !== sJ ? sJ : JZ,
          date: FJ,
          pkg: RJ ? cJ : null
        }
      }(PJ.answer, cJ.tier, PJ.pkg, Date.now()) : null;
      return {
        subscription: gJ,
        loadFailed: WJ && nJ && FJ,
        busy: hJ,
        errorKey: RJ,
        change: async function(JJ) {
          if (null === gJ || hJ) return;
          SJ(!0), tJ(null);
          const cJ = (0, oJ.getBillingClient)();
          try {
            const eJ = await ("cancel" === JJ ? cJ.cancelSubscription(gJ.key) : cJ.resumeSubscription(gJ.key));
            xJ({
              for: ZJ,
              answer: eJ,
              pkg: gJ.pkg
            }), (0, XJ.f)()
          } catch (eJ) {
            tJ(ZZ(eJ))
          } finally {
            SJ(!1)
          }
        },
        openManagePage: async function() {
          if (null === gJ || hJ) return;
          const JJ = window.open("", "_blank");
          SJ(!0), tJ(null);
          try {
            const ZJ = await (0, oJ.getBillingClient)().subscriptionManagementUrl(gJ.key, fJ.d.get().getCurrentLanguageCode());
            null === JJ ? window.open(ZJ, "_blank", "noopener") : (JJ.opener = null, JJ.location.href = ZJ)
          } catch (ZJ) {
            null === JJ || void 0 === JJ || JJ.close(), tJ(ZZ(ZJ))
          } finally {
            SJ(!1)
          }
        }
      }
    }
    var sZ = cJ(1427),
      nZ = cJ(4294);

    function WZ(JJ, ZJ) {
      return new Date(JJ).toLocaleDateString(ZJ, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function PZ(JJ) {
      let {
        showing: ZJ,
        className: cJ
      } = JJ;
      const {
        t: eJ,
        selectedLanguage: sJ
      } = (0, WJ.y)(), {
        subscription: xJ,
        loadFailed: iJ,
        busy: SJ,
        errorKey: RJ,
        change: CJ,
        openManagePage: tJ
      } = eZ(ZJ);
      if (iJ) return (0, hJ.jsx)("div", {
        className: nJ()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", cJ),
        children: eJ("store:subscriptionLoadFailed")
      });
      if (null === xJ) return null;
      const {
        date: gJ,
        info: pJ,
        actions: qJ,
        pkg: jJ
      } = xJ, IJ = gJ.renews ? "store:renewsOn" : "store:endsOn", wJ = WZ(gJ.at, (0, WJ.l)(sJ.code, IJ)), LJ = eJ((0, OJ.r)(xJ.tierId).nameKey), AJ = null !== pJ.billingIssueDetectedAt;
      return (0, hJ.jsxs)("div", {
        className: nJ()("RankSubscriptionManage", cJ),
        children: [(0, hJ.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [eJ(IJ, {
            date: wJ
          }), gJ.renews && null !== jJ && (0, yJ.subscriptionsSold)() && (0, hJ.jsxs)(hJ.Fragment, {
            children: [" \xb7 ", eJ("store:pricePerMonth", {
              price: (0, nZ.f)(jJ)
            })]
          })]
        }), AJ && (0, hJ.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, hJ.jsx)(PJ.e, {
            name: "triangle-exclamation"
          }), " ", eJ("store:paymentFailing", {
            rank: LJ
          })]
        }), (0, hJ.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [qJ.manage && (0, hJ.jsx)(FJ.i, {
            disabled: SJ,
            onClick: () => {
              tJ()
            },
            children: eJ(AJ ? "store:updatePayment" : "payments:manageSubscription")
          }), qJ.resume && (0, hJ.jsx)(FJ.e, {
            loading: SJ,
            onClick: () => {
              CJ("resume")
            },
            children: eJ("store:resumeSubscription")
          }), qJ.cancel && (0, hJ.jsx)(FJ.Q, {
            loading: SJ,
            onClick: () => {
              (async function(JJ, ZJ, cJ) {
                const eJ = Date.now() >= JJ.info.currentPeriodEnd;
                return !0 === await sZ.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: eJ ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: ZJ
                    },
                    subtitle: {
                      rank: ZJ,
                      date: cJ
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              })(xJ, LJ, WZ(pJ.currentPeriodEnd, (0, WJ.l)(sJ.code, "store:cancelKeepsUntil"))).then((JJ => {
                JJ && CJ("cancel")
              }))
            },
            children: eJ("store:cancelSubscription")
          })]
        }), null !== RJ && (0, hJ.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: eJ(RJ)
        })]
      })
    }
    var xZ = cJ(3232),
      FZ = cJ(3858),
      iZ = cJ(1777);
    async function hZ() {
      try {
        return function(JJ) {
          const ZJ = new Map;
          for (const {
              store: cJ,
              status: eJ,
              autoRenewStatus: sJ,
              managementUrl: nJ
            }
            of Object.values(JJ.subscriptions)) !(0, BJ.j)(cJ) || (0, BJ.l)(eJ) || "willNotRenew" === sJ || ZJ.has(cJ) || ZJ.set(cJ, null !== nJ && void 0 !== nJ ? nJ : BJ.n[cJ]);
          return Array.from(ZJ, (JJ => {
            let [ZJ, cJ] = JJ;
            return {
              store: ZJ,
              managementUrl: cJ
            }
          }))
        }(await (0, iZ.f)((0, oJ.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (JJ) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", JJ), null
      }
    }

    function SZ(JJ) {
      const {
        t: ZJ,
        selectedLanguage: cJ
      } = (0, WJ.y)(), {
        userContext: sJ
      } = (0, CJ.b)(), {
        superRankInfo: nJ
      } = sJ, PJ = (0, yJ.usePurchasesAllowed)(), xJ = JJ && ((0, YJ.Nc)(nJ) || sJ.ranksMayChange) && PJ, {
        accountId: FJ,
        data: iJ
      } = (0, FZ.i)(XJ.b, xJ);
      if ((0, eJ.useEffect)((() => {
          if (xJ) return XJ.b.watchAccount(), mJ.e.addRefetchListener("billing", (JJ => {
            "reconnected" === JJ ? XJ.b.refreshAfterReconnect() : XJ.b.refresh()
          }))
        }), [xJ]), !xJ || !(0, YJ.Nc)(nJ) || null === iJ || FJ !== sJ.whamm) return null;
      const hJ = UJ(iJ, nJ.tier, Date.now());
      if (null === hJ) return null;
      const SJ = hJ.renews ? "store:renewsOn" : "store:endsOn",
        RJ = (0, WJ.c)(cJ.code, SJ, hJ.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        tJ = (0, yJ.getBillingStore)(),
        gJ = null !== tJ && (0, BJ.j)(tJ) ? function(JJ, ZJ) {
          var cJ;
          const eJ = Object.values(JJ.subscriptions).find((JJ => JJ.store === ZJ && !(0, BJ.l)(JJ.status)));
          return void 0 === eJ ? null : null !== (cJ = eJ.managementUrl) && void 0 !== cJ ? cJ : BJ.n[ZJ]
        }(iJ, tJ) : null;
      return {
        text: ZJ(SJ, {
          date: RJ
        }),
        manageUrl: gJ
      }
    }
    var RZ = cJ(1440),
      CZ = cJ(1233),
      tZ = cJ(5760),
      gZ = cJ(1572),
      pZ = cJ(5005),
      qZ = cJ(3423);

    function jZ(JJ) {
      let {
        showing: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, WJ.y)(), {
        data: eJ,
        failed: sJ
      } = (0, FZ.i)(pZ.f, ZJ);
      return 0 === (null === eJ || void 0 === eJ ? void 0 : eJ.length) || null === eJ && !sJ ? null : (0, hJ.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, hJ.jsx)("div", {
          className: "AccountSettingsLabel",
          children: cJ("paymentHistory:title")
        }), null === eJ && sJ && (0, hJ.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: cJ("paymentHistory:loadFailed")
        }), null !== eJ && (0, hJ.jsx)("ul", {
          className: "PaymentHistoryList",
          children: eJ.map((JJ => (0, hJ.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, hJ.jsx)(qZ.e, {
              entry: JJ
            }), (0, hJ.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, hJ.jsx)("div", {
                children: (0, qZ.j)(cJ, JJ)
              }), (0, hJ.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(JJ.at).toLocaleDateString(), "number" === typeof JJ.orderId && ` \xb7 ${cJ("paymentHistory:order",{orderId:JJ.orderId})}`]
              })]
            })]
          }, (0, pZ.e)(JJ))))
        })]
      })
    }
    var IZ = cJ(3246),
      wZ = cJ(2295);

    function LZ() {
      (0, wZ.d)({
        titleKey: "payments:logInToRestore"
      })
    }

    function AZ(JJ) {
      let {
        status: ZJ
      } = JJ;
      switch (ZJ) {
        case "restored":
          return (0, XJ.f)(), {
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

    function bZ() {
      const JJ = (0, oJ.usePageBillingClient)(),
        {
          userContext: ZJ
        } = (0, CJ.b)(),
        [cJ, sJ] = (0, eJ.useState)(!1),
        [nJ, WJ] = (0, eJ.useState)(null);
      return {
        restoring: cJ,
        notice: nJ,
        restore: () => {
          ZJ.isLoggedIn() ? (sJ(!0), WJ(null), JJ.restorePurchases().then(AZ, (JJ => JJ instanceof DJ.d && "loginRequired" === JJ.code ? (LZ(), null) : function(JJ) {
            return JJ instanceof DJ.d && "storeBusy" === JJ.code ? {
              key: "payments:storeBusy",
              failed: !0
            } : (console.error("Billing: restoring purchases failed:", JJ), (0, XJ.f)(), {
              key: "payments:restoreFailed",
              failed: !0
            })
          }(JJ))).then(WJ).finally((() => {
            sJ(!1)
          }))) : LZ()
        }
      }
    }

    function EZ(JJ) {
      let {
        restoring: ZJ,
        notice: cJ,
        restore: sJ
      } = JJ;
      const {
        t: PJ
      } = (0, WJ.y)(), xJ = (0, yJ.usePurchasesAllowed)(), iJ = (0, yJ.getBillingStore)(), SJ = (0, eJ.useRef)(null);
      return (0, eJ.useEffect)((() => {
        var JJ;
        null === (JJ = SJ.current) || void 0 === JJ || JJ.scrollIntoView({
          block: "nearest"
        })
      }), [cJ]), xJ && (0, IZ.d)(iJ) ? (0, hJ.jsxs)("div", {
        className: "AccountSettingsRestorePurchases",
        children: [(0, hJ.jsx)(FJ.i, {
          className: "AccountSettingsRestorePurchasesButton",
          loading: ZJ,
          onClick: sJ,
          children: PJ("payments:restorePurchases")
        }), null !== cJ && (0, hJ.jsx)("div", {
          ref: SJ,
          className: nJ()("AccountSettingsRestorePurchasesNotice SmallTextBold", {
            AccountSettingsRestorePurchasesFailed: cJ.failed
          }),
          children: PJ(cJ.key)
        })]
      }) : null
    }
    var HZ = cJ(2036),
      aZ = cJ(1273),
      vZ = cJ(1215),
      zZ = cJ(1377),
      QZ = cJ(365),
      VZ = cJ(3625);
    const GZ = {
      appStore: {
        name: "App Store",
        ...QZ.Yb.appStore
      },
      googlePlay: {
        name: "Google Play",
        ...QZ.Yb.googlePlay
      },
      discord: {
        name: "Discord",
        ...QZ.Yb.discord
      }
    };

    function kZ(JJ) {
      let {
        warning: ZJ,
        subscriptions: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, WJ.y)();
      return null !== cJ && 0 === cJ.length ? (0, hJ.jsx)(hJ.Fragment, {
        children: eJ(ZJ)
      }) : (0, hJ.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [eJ(ZJ), null === cJ && (0, hJ.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: eJ("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== cJ && (0, hJ.jsxs)(hJ.Fragment, {
          children: [(0, hJ.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: eJ("auth:deleteAccountStoreSubscriptions")
          }), (0, hJ.jsx)(VZ.c, {
            className: "DeleteAccountSubtitleLinks",
            links: cJ.map((JJ => {
              let {
                store: ZJ,
                managementUrl: cJ
              } = JJ;
              return {
                ...GZ[ZJ],
                url: cJ
              }
            }))
          })]
        })]
      })
    }
    var dZ = cJ(5499);

    function MZ(JJ) {
      let {
        showing: ZJ
      } = JJ;
      const {
        userContext: cJ,
        isUserContextUpdating: sJ
      } = (0, CJ.b)(), {
        t: nJ
      } = (0, WJ.y)(), [PJ, xJ] = (0, eJ.useState)(!1), [iJ, SJ] = (0, eJ.useState)(null), RJ = (0, eJ.useRef)(ZJ);
      (0, eJ.useEffect)((() => (RJ.current = ZJ, () => {
        RJ.current = !1
      })), [ZJ]);
      const tJ = sJ || PJ;
      return (0, hJ.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, hJ.jsxs)(FJ.Q, {
          onClick: async function() {
            if (!PJ) {
              xJ(!0);
              try {
                const JJ = await async function() {
                  const [JJ, ZJ] = await Promise.all([(0, HZ.c)(cJ.availableUserContextTypes) ? hZ() : [], uZ(cJ)]);
                  if (!RJ.current) return aZ.b.ok();
                  const eJ = (0, GJ.e)(cJ.getPlayerName(), !pJ.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await sZ.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: eJ
                        }
                      },
                      subtitle: (0, hJ.jsx)(kZ, {
                        warning: YZ(cJ.isLoggedIn(), ZJ),
                        subscriptions: JJ
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: ZJ ? nJ("auth:deleteAccountTypedConfirm", {
                        playerName: eJ
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return aZ.b.ok();
                  const sJ = await (0, vJ.postJsonWithMetricsCookiesAndJsonResponse)(`${vZ.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: bJ.d.get("gameState")
                  }, {
                    retries: 3
                  }, cJ.getMetricsCookies());
                  if (sJ.error) return aZ.b.error(sJ.error);
                  (0, aJ.isDiscordClient)() && (await zZ.l.discordActivity()).exit("User deleted their account");
                  return dZ.c.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), (0, vJ.forgetStoredGuestAccount)(cJ.whamm), (0, vJ.forceGlobalSignOut)(!0), aZ.b.ok()
                }(), ZJ = JJ.isError() ? JJ.asError().message : null;
                SJ(ZJ)
              } catch (JJ) {
                console.error("Failed to delete account:", JJ), SJ(nJ("auth:genericDeleteAccountError"))
              }
              xJ(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: tJ,
          children: [tJ && (0, hJ.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, hJ.jsx)(LJ.d, {})
          }), nJ("auth:deleteAccount")]
        }), iJ && (0, hJ.jsx)("div", {
          className: "DeleteAccountError",
          children: iJ
        })]
      })
    }

    function YZ(JJ, ZJ) {
      return (0, aJ.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : JJ ? "auth:deleteAccountLossWarning" : ZJ ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function uZ(JJ) {
      try {
        const {
          accountCreatedAt: ZJ
        } = await (0, iZ.f)(MJ.b.getPlayerProfile(JJ, {
          lowerCaseName: JJ.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== ZJ && Date.now() - ZJ >= 7 * YJ.j
      } catch (ZJ) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", ZJ), !0
      }
    }
    var OZ = cJ(4911),
      KZ = cJ(4931),
      lZ = cJ(4925);

    function NZ(JJ) {
      let {
        showing: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, WJ.y)(), {
        data: eJ,
        failed: sJ
      } = (0, FZ.i)(OZ.c, ZJ), nJ = null === eJ ? null : (0, OZ.f)(eJ);
      return (0, hJ.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, hJ.jsx)("div", {
          className: "AccountSettingsLabel",
          children: cJ("settingsMenu:blockedAndIgnoredPlayers")
        }), null === nJ && !sJ && (0, hJ.jsx)(LJ.d, {}), null === nJ && sJ && (0, hJ.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [cJ("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, hJ.jsx)(FJ.e, {
            className: "SmallTextLight",
            onClick: () => {
              OZ.c.refresh()
            },
            children: cJ("general:tryAgain")
          })]
        }), 0 === (null === nJ || void 0 === nJ ? void 0 : nJ.length) && (0, hJ.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: cJ("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== nJ && nJ.length > 0 && (0, hJ.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: nJ.map((JJ => {
            let {
              name: ZJ,
              exclusion: eJ
            } = JJ;
            const sJ = lZ.e[eJ];
            return (0, hJ.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, hJ.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: ZJ
              }), (0, hJ.jsx)(FJ.i, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, KZ.h)(sJ, ZJ, {
                    chatMessage: null
                  })
                },
                children: cJ(lZ.i[sJ].text)
              })]
            }, ZJ)
          }))
        })]
      })
    }
    const yZ = (0, eJ.memo)((function(JJ) {
      var ZJ, cJ;
      let {
        showing: sJ,
        inGame: xJ
      } = JJ;
      const {
        t: iJ,
        selectedLanguage: SJ
      } = (0, WJ.y)(), {
        hideSocialLocationFrom: tJ
      } = (0, bJ.n)(["hideSocialLocationFrom"]), gJ = (0, yJ.usePurchasesAllowed)(), qJ = bZ(), jJ = (0, RJ.e)(), {
        userContext: IJ,
        isUserContextUpdating: EJ
      } = (0, CJ.b)(), [HJ, lJ] = (0, eJ.useState)(null !== (ZJ = IJ.getPlayerName()) && void 0 !== ZJ ? ZJ : ""), [DJ, BJ] = (0, eJ.useState)(null), {
        purchasing: rJ,
        outcome: mJ,
        purchase: fJ
      } = (0, QJ.b)("/super-rank-welcome"), XJ = (0, YJ.yc)((0, WJ.l)(SJ.code, "general:timeLeft"), IJ.superRankInfo), UJ = null === (cJ = SZ(sJ)) || void 0 === cJ ? void 0 : cJ.text, TJ = Date.now(), oJ = (0, KJ.k)(TJ), JZ = (0, OJ.A)(TJ), ZZ = (0, KJ.g)(TJ), cZ = (0, OJ.r)(oJ.id), eZ = ZZ && (0, hJ.jsxs)(FJ.o, {
        className: "AccountSettingsSuperRankProlong",
        onClick: () => {
          (0, xZ.h)({
            mode: "gift",
            source: "accountSettings",
            openItem: "superRank"
          })
        },
        children: [(0, hJ.jsx)(PJ.e, {
          name: "bolt"
        }), iJ(cZ.giftKey)]
      }), sZ = (0, OJ.n)(IJ.getPlayerRanks(), TJ), nZ = (0, OJ.u)(IJ.superRankInfo, TJ), WZ = oJ.id !== uJ.u.id, FZ = WZ && !sZ && (0, YJ.Nc)(IJ.superRankInfo) ? IJ.superRankInfo : null, iZ = XJ ? iJ("general:timeLeft", {
        time: XJ
      }) : !(WZ && gJ) && UJ, [hZ, pZ] = (0, eJ.useState)(!1), [qZ, IZ] = (0, eJ.useState)(!1), wZ = (0, eJ.useRef)(null), LZ = (0, eJ.useRef)(null), AZ = (0, dJ.d)({
        showProgressUpdateMessage: !0,
        enabled: !0
      }), HZ = null === AZ, aZ = null !== AZ && void 0 !== AZ ? AZ : [], vZ = IJ !== vJ.NULL_USER_CONTEXT && !IJ.isLoggedIn(), zZ = vZ && 0 !== (null === AZ || void 0 === AZ ? void 0 : AZ.length), [QZ, VZ] = (0, eJ.useState)([]), [GZ, kZ] = (0, eJ.useState)(!1), dZ = IJ.playerHasRank("youtuber"), YZ = (0, eJ.useCallback)((() => MJ.b.getPlayerProfile(IJ, {
        lowerCaseName: IJ.getPlayerName().toLowerCase()
      }).then((JJ => {
        VZ(JJ.socialLinks)
      })).catch((JJ => {
        console.error("Failed to refresh social links", JJ)
      }))), [IJ]);

      function uZ(JJ) {
        JJ !== HJ && ((0, GJ.o)(JJ) ? (JJ = (0, GJ.r)(JJ), BJ(iJ("homePage:nameCharacters"))) : BJ(null), wZ.current && (wZ.current.value = JJ), lJ(JJ))
      }
      return (0, eJ.useEffect)((() => (!0 === sJ ? (clearInterval(LZ.current), LZ.current = setInterval(jJ, 1e3)) : clearInterval(LZ.current), () => {
        clearInterval(LZ.current)
      })), [sJ, jJ]), (0, eJ.useEffect)((() => {
        var JJ;
        lJ(null !== (JJ = IJ.getPlayerName()) && void 0 !== JJ ? JJ : "")
      }), [IJ]), (0, eJ.useEffect)((() => {
        if (!sJ || !dZ || EJ) return;
        let JJ = !1;
        return kZ(!0), VZ([]), MJ.b.getPlayerProfile(IJ, {
          lowerCaseName: IJ.getPlayerName().toLowerCase()
        }).then((ZJ => {
          JJ || VZ(ZJ.socialLinks)
        })).catch((JJ => {
          console.error("Failed to load social links", JJ)
        })).finally((() => {
          JJ || kZ(!1)
        })), () => {
          JJ = !0
        }
      }), [sJ, dZ, EJ, IJ]), (0, hJ.jsxs)("div", {
        className: nJ()("SettingsMenuRightInner AccountSettings", {
          AccountSettingsLocked: xJ
        }),
        children: [xJ && (0, hJ.jsx)("div", {
          className: "AccountSettingsInGameWarning",
          children: iJ("settingsMenu:accountSettingsInGameWarning")
        }), (0, hJ.jsxs)("div", {
          className: "SettingBox SetAccountNameDiv SmallTextLight",
          children: [(0, hJ.jsxs)("div", {
            className: "AccountSettingsLabel AccountSettingsNameLabel",
            children: [iJ("homePage:discordNamePopupTitle"), (0, hJ.jsxs)(VJ.LinkPreserveSearch, {
              className: "AccountSettingsViewProfile",
              to: (0, kJ.h)({
                name: IJ.getPlayerName()
              }),
              onClick: () => {
                bJ.d.set({
                  openEverythingMenuName: null
                })
              },
              children: [(0, hJ.jsx)(PJ.e, {
                name: "arrow-up-right-from-square"
              }), " ", iJ("profileCard:viewProfile")]
            })]
          }), (0, hJ.jsxs)("div", {
            className: "EnterAccNameDivWrapper",
            "data-pad-initial-area": !0,
            children: [(0, hJ.jsxs)("div", {
              className: "EnterAccNameInputRow",
              children: [pJ.featureFlags.canChangeName && (0, hJ.jsx)(wJ.d, {
                className: "EnterName",
                placeholderText: iJ("homePage:enterName"),
                maxLength: GJ.l,
                defaultValue: HJ,
                onValueChange: JJ => {
                  uZ(JJ)
                },
                forcedText: hZ || !pJ.featureFlags.canChangeName ? HJ : null,
                blurOnEnter: !0,
                domRef: wZ
              }), (0, hJ.jsx)(FJ.e, {
                className: "ChooseRandomNameButton",
                onClick: () => {
                  uZ((0, GJ.h)())
                },
                children: (0, hJ.jsx)(PJ.e, {
                  name: "dice",
                  className: "ChooseRandomNameIcon"
                })
              }), !pJ.featureFlags.canChangeName && (0, hJ.jsx)("div", {
                className: "EnterName NoInput",
                children: (0, GJ.e)(HJ, !pJ.featureFlags.canSeeRealPlayerNames)
              })]
            }), (0, hJ.jsx)(FJ.e, {
              className: "ChooseNameButton",
              disabled: hZ || HJ === IJ.getPlayerName(),
              onClick: () => {
                HJ.length < GJ.n ? BJ(iJ("homePage:changeNameMinLengthError", {
                  length: GJ.n
                })) : HJ.length > GJ.l ? BJ(iJ("homePage:changeNameMaxLengthError", {
                  length: GJ.l
                })) : (pZ(!0), BJ(null), (0, zJ.l)(IJ, HJ).then((JJ => {
                  pZ(!1), "taken" === JJ.outcome ? BJ(iJ("homePage:nameTaken")) : "refused" === JJ.outcome ? BJ(JJ.message) : "failed" === JJ.outcome && BJ(iJ((0, zJ.i)(JJ.failure)))
                })))
              },
              children: iJ("general:choose")
            })]
          }), DJ && (0, hJ.jsx)("div", {
            className: "ChooseAccNameError",
            children: DJ
          })]
        }), (0, hJ.jsx)(AJ.b, {
          label: (() => {
            if ((0, CZ.o)(tJ)) {
              const JJ = (0, WJ.l)(SJ.code, "general:timeLeft"),
                ZJ = (0, YJ.fb)(JJ, Date.now(), tJ + CZ.n);
              return `${iJ("settingsMenu:hideSocialLocation")} (${iJ("general:timeLeft",{time:ZJ})})`
            }
            return iJ("settingsMenu:hideSocialLocation")
          })(),
          onClick: () => {
            const JJ = !(0, CZ.o)(tJ);
            (0, gZ.reportAnalyticsClick)({
              id: "social.hide_location",
              value: JJ ? "on" : "off"
            }), IZ(!0), MJ.b.setHideSocialLocation(IJ, JJ).then((() => {
              bJ.d.set({
                hideSocialLocationFrom: JJ ? Date.now() : null
              })
            })).finally((() => {
              IZ(!1)
            }))
          },
          checked: (0, CZ.o)(tJ),
          disabled: qZ
        }), dZ && (0, hJ.jsxs)("div", {
          className: "SettingBox AccountSettingsSocialLinks",
          children: [(0, hJ.jsx)("div", {
            className: "AccountSettingsLabel",
            children: iJ("settingsMenu:socialLinks")
          }), GZ && (0, hJ.jsx)(LJ.d, {}), !GZ && (0, hJ.jsx)(tZ.d, {
            socialLinks: QZ,
            editable: !0,
            userContext: IJ,
            onLinksUpdated: YZ
          })]
        }), (0, hJ.jsxs)("div", {
          className: "SettingBox",
          children: [(0, hJ.jsx)("div", {
            className: "AccountSettingsLabel",
            children: iJ(zZ ? "auth:loginOrSwitchAccount" : "auth:login")
          }), HZ && (0, hJ.jsx)(LJ.d, {}), !HZ && 0 === aZ.length && (0, hJ.jsx)("div", {
            className: "NoLoginOptions",
            children: iJ("auth:noLoginOptions")
          }), !HZ && aZ.length > 0 && "crazygames" !== aJ.siteUsed && (0, hJ.jsx)("div", {
            className: "AccountSettingsLoginButtons",
            children: aZ
          }), !HZ && aZ.length > 0 && "crazygames" === aJ.siteUsed && (0, hJ.jsxs)("div", {
            className: "AccountSettingsLoginButtons",
            children: [aZ[0], aZ.length > 1 && (0, hJ.jsxs)(hJ.Fragment, {
              children: [(0, hJ.jsxs)("div", {
                className: "LegacyLoginOptionsHeader",
                children: [(0, hJ.jsx)("span", {
                  className: "LegacyLoginOptionsTitle",
                  children: iJ("auth:legacyLoginOptions")
                }), (0, hJ.jsx)(RZ.c, {
                  className: "LegacyLoginOptionsInfoIcon",
                  hoverInfo: iJ("auth:legacyLoginOptionsInfo")
                })]
              }), (0, hJ.jsx)("div", {
                className: "LegacyAccountSettingsLoginButtons",
                children: aZ.slice(1)
              })]
            })]
          }), pJ.featureFlags.useLogin && (null !== IJ.loggedInInfo || IJ.isLoggedIn()) && (0, hJ.jsxs)(hJ.Fragment, {
            children: [(0, hJ.jsx)("div", {
              className: "AccountSettingsLoginDivider"
            }), (0, hJ.jsxs)(FJ.Q, {
              onClick: () => {
                (0, vJ.forceGlobalSignOut)()
              },
              className: "AccountSettingsSignedInButton",
              children: [(0, hJ.jsx)(PJ.e, {
                name: "right-from-bracket"
              }), iJ("auth:signOut")]
            })]
          })]
        }), null !== FZ && (0, hJ.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, hJ.jsx)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: (0, hJ.jsx)(OJ.m, {
              tierId: FZ.tier
            })
          }), (0, hJ.jsx)(PZ, {
            showing: sJ
          })]
        }), !sZ && gJ && (0, hJ.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, hJ.jsx)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: (0, hJ.jsx)(OJ.m, {
              tierId: oJ.id
            })
          }), null !== nZ && (0, hJ.jsx)(NJ, {
            className: "AccountSettingsSuperRankRetired SmallTextBold",
            until: nZ
          }), (0, hJ.jsxs)("div", {
            className: "AccountSettingsSuperRankProlongContainer",
            children: [(0, hJ.jsxs)(FJ.o, {
              className: "AccountSettingsSuperRankProlong",
              onClick: () => {
                (0, xZ.h)({
                  mode: "self",
                  source: "accountSettings",
                  openItem: "superRank"
                })
              },
              children: [(0, hJ.jsx)(PJ.e, {
                name: "bolt"
              }), iJ(null !== nZ ? "store:upgradeToHyperRank" : cZ.getKey)]
            }), eZ]
          }), (0, hJ.jsx)(EZ, {
            ...qJ
          })]
        }), sZ && (0, hJ.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, hJ.jsxs)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: [(0, hJ.jsx)(OJ.m, {
              tierId: oJ.id
            }), iZ && (0, hJ.jsxs)("div", {
              className: "AccountSettingsSuperRankTimeLeft",
              children: ["(", iZ, ")"]
            })]
          }), WZ && (0, hJ.jsx)(PZ, {
            showing: sJ
          }), gJ && ZZ && (0, hJ.jsxs)("div", {
            className: "AccountSettingsSuperRankProlongContainer",
            children: [!(0, YJ.Nc)(IJ.superRankInfo) && (0, hJ.jsxs)(FJ.o, {
              className: "AccountSettingsSuperRankProlong",
              loading: rJ,
              onClick: () => {
                fJ(JZ.id, null)
              },
              children: [(0, hJ.jsx)(PJ.e, {
                name: "bolt"
              }), iJ("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
                days: JZ.product.days,
                price: JZ.price
              })]
            }), eZ]
          }), mJ && (0, hJ.jsx)("div", {
            className: "AccountSettingsSuperRankProlongError SmallTextBold",
            children: iJ(mJ.translationKey)
          }), (0, hJ.jsx)(EZ, {
            ...qJ
          })]
        }), (0, hJ.jsx)(jZ, {
          showing: sJ
        }), pJ.featureFlags.useSocialFeatures && (0, hJ.jsx)(NZ, {
          showing: sJ
        }), (0, hJ.jsxs)("div", {
          className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
          children: [(0, hJ.jsxs)("div", {
            className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
            children: [(0, hJ.jsx)("div", {
              className: "AccountSettingsDeleteAccountButtonTitle",
              children: iJ(DZ(vZ, zZ))
            }), (0, aJ.isDiscordClient)() && (0, hJ.jsx)("div", {
              className: "AccountSettingsDeleteAccountButtonTitle",
              children: iJ("auth:discordActivityKickWarning")
            }), (0, hJ.jsx)(MZ, {
              showing: sJ
            })]
          }), (0, hJ.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: iJ(vZ ? "auth:deleteGuestAccountWarning" : "auth:deleteAccountLossWarning")
          })]
        })]
      })
    }));

    function DZ(JJ, ZJ) {
      return JJ ? ZJ ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountWarning" : "auth:deleteAccountButtonTitle"
    }
    var BZ = cJ(35365),
      rZ = cJ(4426),
      mZ = cJ(1515),
      fZ = cJ(2132),
      XZ = cJ(10192),
      UZ = cJ(35373);

    function TZ() {
      const {
        t: JJ
      } = (0, WJ.y)();
      return (0, fZ.g)("localPlayerAlive") ? (0, hJ.jsx)(XZ.e, {
        icon: "camera-alt",
        title: JJ("screenshotMode:title"),
        sub: JJ("screenshotMode:entrySub"),
        onClick: UZ.f
      }) : null
    }
    var oZ = cJ(35385);
    const Jc = (0, eJ.memo)((function(JJ) {
        let {
          inGame: ZJ
        } = JJ;
        const {
          t: cJ,
          selectedLanguage: eJ
        } = (0, WJ.y)(), {
          clientEscMenuOptions: sJ,
          showDebugOverlay: nJ,
          isTouchScreen: PJ
        } = (0, bJ.n)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), xJ = (0, tJ.h)("hideCoordinates");
        let FJ = "settingsMenu:showCoordinates",
          iJ = "settingsMenu:showChunkCoordinates";

        function SJ(JJ) {
          const ZJ = new Intl.DisplayNames([JJ], {
            type: "language"
          }).of(JJ);
          return ZJ.charAt(0).toUpperCase() + ZJ.slice(1)
        }
        return xJ && (FJ = "settingsMenu:showCoordinatesHidden", iJ = "settingsMenu:showChunkCoordinatesHidden"), (0, hJ.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [ZJ && pJ.featureFlags.canUseInviteLinks && (0, hJ.jsxs)("div", {
            className: "SettingBox",
            children: [(0, hJ.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: cJ("settingsMenu:inviteLink")
            }), (0, hJ.jsx)(BZ.h, {})]
          }), (0, hJ.jsxs)("div", {
            className: "SettingBox",
            children: [(0, hJ.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: cJ("settingsMenu:language")
            }), (0, hJ.jsx)(rZ.d, {
              options: Object.entries(WJ.h).map((JJ => {
                let [ZJ, cJ] = JJ;
                return {
                  label: (0, hJ.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, hJ.jsx)("img", {
                      src: cJ.flagImg,
                      alt: "flag"
                    }), (0, hJ.jsxs)("span", {
                      children: [SJ(ZJ), " ", (0, hJ.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", ZJ, ")"]
                      })]
                    })]
                  }),
                  value: ZJ
                }
              })),
              value: eJ.code,
              onChange: JJ => {
                fJ.d.get().setCurrentLanguage(JJ.value)
              }
            })]
          }), ZJ && PJ && (0, oZ.e)() && (0, hJ.jsx)(TZ, {}), !(0, pJ.isMobileApp)() && (0, mZ.h)() && pJ.featureFlags.useForceRotateForceFullscreenOverlay && (0, hJ.jsx)(AJ.b, {
            label: cJ("settingsMenu:disableFullscreenMode"),
            checked: sJ.disableFullscreen,
            onClick: JJ => {
              bJ.d.setClientEscMenuOptions({
                disableFullscreen: JJ
              })
            }
          }), (0, hJ.jsx)(AJ.b, {
            label: cJ(FJ),
            checked: sJ.showCoordinates,
            onClick: JJ => {
              bJ.d.setClientEscMenuOptions({
                showCoordinates: JJ
              })
            },
            disabled: xJ
          }), (0, hJ.jsx)(AJ.b, {
            label: cJ(iJ),
            checked: sJ.showChunkCoordinates,
            onClick: JJ => {
              bJ.d.setClientEscMenuOptions({
                showChunkCoordinates: JJ
              })
            },
            disabled: xJ
          }), (0, hJ.jsx)(AJ.b, {
            label: cJ("settingsMenu:showFps"),
            checked: sJ.showFPS,
            onClick: JJ => {
              bJ.d.setClientEscMenuOptions({
                showFPS: JJ
              })
            }
          }), (0, hJ.jsx)(AJ.b, {
            label: cJ("settingsMenu:disableBunnyHopping"),
            checked: sJ.disableBunnyHopping,
            onClick: JJ => {
              bJ.d.setClientEscMenuOptions({
                disableBunnyHopping: JJ
              })
            }
          }), (0, zZ.z)() && (0, hJ.jsx)(AJ.b, {
            label: cJ("settingsMenu:showChat"),
            checked: sJ.showChat,
            onClick: JJ => {
              bJ.d.setClientEscMenuOptions({
                showChat: JJ
              })
            }
          }), (0, hJ.jsx)(AJ.b, {
            label: cJ("settingsMenu:showDebugOverlay"),
            checked: nJ,
            onClick: JJ => {
              bJ.d.set({
                showDebugOverlay: JJ
              })
            }
          }), pJ.featureFlags.useSocialFeatures && (0, hJ.jsx)(AJ.b, {
            label: cJ("settingsMenu:showFriendOnlineToasts"),
            checked: sJ.showFriendOnlineToasts,
            onClick: JJ => {
              bJ.d.setClientEscMenuOptions({
                showFriendOnlineToasts: JJ
              })
            }
          }), (0, hJ.jsx)(AJ.b, {
            label: cJ("settingsMenu:showNewItemIndicator"),
            checked: sJ.showNewItemIndicator,
            onClick: JJ => {
              bJ.d.setClientEscMenuOptions({
                showNewItemIndicator: JJ
              })
            }
          }), (0, hJ.jsx)(AJ.b, {
            label: cJ("settingsMenu:showTeamSymbols"),
            checked: sJ.showTeamSymbols,
            onClick: JJ => {
              bJ.d.setClientEscMenuOptions({
                showTeamSymbols: JJ
              })
            },
            circleInfoText: cJ("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      Zc = (0, eJ.memo)((function() {
        const {
          t: JJ
        } = (0, WJ.y)(), {
          soundVolume: ZJ,
          musicVolume: cJ,
          clientEscMenuOptions: eJ
        } = (0, bJ.n)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, hJ.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, hJ.jsx)(AJ.f, {
            name: JJ("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: cJ,
            onChange: JJ => {
              bJ.d.set({
                musicVolume: Math.round(100 * JJ) / 100
              })
            },
            format: JJ => JJ.toFixed(2)
          }), (0, hJ.jsx)(AJ.f, {
            name: JJ("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: ZJ,
            onChange: JJ => {
              bJ.d.set({
                soundVolume: Math.round(100 * JJ) / 100
              })
            },
            format: JJ => JJ.toFixed(2)
          }), (0, hJ.jsx)(AJ.b, {
            label: JJ("settingsMenu:showSoundDirections"),
            checked: eJ.showSoundDirections,
            onClick: JJ => {
              bJ.d.setClientEscMenuOptions({
                showSoundDirections: JJ
              })
            },
            circleInfoText: JJ("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var cc = cJ(738),
      ec = cJ(1532),
      sc = cJ(3416),
      nc = cJ(3409),
      Wc = cJ(4824);
    const Pc = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function xc() {
      const {
        t: JJ
      } = (0, WJ.y)(), ZJ = (0, Wc.b)(), {
        mobilePushNotificationsCanAsk: cJ
      } = (0, bJ.n)(["mobilePushNotificationsCanAsk"]), [sJ, nJ] = (0, eJ.useState)(null), [PJ, xJ] = (0, eJ.useState)(!1), [iJ, SJ] = (0, eJ.useState)(null), [RJ, CJ] = (0, eJ.useState)(!1), tJ = (0, eJ.useCallback)((() => {
        (0, sc.b)().then((JJ => {
          ZJ.current && (nJ(JJ), xJ(!1))
        })).catch((JJ => {
          console.error("Failed to load push notification targets:", JJ), ZJ.current && xJ(!0)
        }))
      }), [ZJ]), gJ = (0, eJ.useCallback)((() => {
        (0, nc.d)().then((JJ => {
          ZJ.current && SJ((() => JJ))
        }))
      }), [ZJ]);
      (0, eJ.useEffect)((() => {
        tJ()
      }), [tJ]), (0, eJ.useEffect)((() => {
        gJ()
      }), [gJ, cJ]), (0, ec.f)(sc.f, tJ);
      const pJ = null === sJ ? [] : Object.keys(Pc).filter((JJ => sJ[JJ] > 0));
      return (0, hJ.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, hJ.jsx)("div", {
          className: "SliderText",
          children: JJ("notificationSettings:pushNotifications")
        }), null === sJ && PJ && (0, hJ.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: JJ("notificationSettings:pushTargetsLoadFailed")
        }), null !== sJ && 0 === pJ.length && (0, hJ.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: JJ("notificationSettings:pushTargetsNone")
        }), pJ.length > 0 && (0, hJ.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: pJ.map((ZJ => {
            var cJ;
            return (0, hJ.jsx)("li", {
              children: JJ(Pc[ZJ], {
                count: null !== (cJ = null === sJ || void 0 === sJ ? void 0 : sJ[ZJ]) && void 0 !== cJ ? cJ : 0
              })
            }, ZJ)
          }))
        }), null !== iJ && (0, hJ.jsx)(FJ.e, {
          className: "PushNotificationSettingsButton",
          loading: RJ,
          onClick: () => {
            CJ(!0), iJ().catch((JJ => {
              console.error("Failed to turn on push notifications:", JJ)
            })).finally((() => {
              ZJ.current && (CJ(!1), gJ())
            }))
          },
          children: JJ("notificationSettings:pushTurnOn")
        })]
      })
    }
    var Fc = cJ(3675),
      ic = cJ(3393),
      hc = cJ(2013),
      Sc = cJ(31);
    async function Rc() {
      return "dailyDropReminderAsked_" + (await vJ.userContextManager.getCurrentUserContext()).whamm
    }

    function Cc(JJ) {
      return async function(JJ) {
        if (JJ.remindersOn || (0, bJ.f)(bJ.d.get("gameState"))) return null;
        const ZJ = await Rc();
        if (null !== Sc.k.getItem(ZJ)) return null;
        const [cJ, eJ] = await Promise.all([(0, nc.d)().catch((JJ => (console.error("Couldn't tell whether this device can take push notifications:", JJ), null))), tc()]);
        if (null === cJ && !eJ) return null;
        if (null !== cJ && ((0, ic.e)() || (0, nc.f)())) return null;
        return {
          askedKey: ZJ,
          requester: cJ
        }
      }(JJ).catch((JJ => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", JJ), null)))
    }

    function tc() {
      return (0, sc.b)().then((JJ => JJ.app + JJ.browser + JJ.msnPlay > 0), (JJ => (console.error("Couldn't tell where push notifications reach this account:", JJ), !0)))
    }
    async function gc(JJ) {
      const ZJ = (0, Fc.v)({
          remindersOn: !0
        }),
        cJ = null === JJ ? Promise.resolve() : JJ(),
        [eJ, sJ] = await Promise.allSettled([ZJ, cJ]);
      "rejected" === eJ.status && console.error("Failed to turn on Lucky Skin Block reminders:", eJ.reason), "rejected" === sJ.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", sJ.reason), "rejected" !== eJ.status && "rejected" !== sJ.status || hc.e.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const pc = {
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
      qc = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function jc(JJ) {
      let {
        setting: ZJ,
        value: cJ
      } = JJ;
      const {
        t: sJ
      } = (0, WJ.y)(), PJ = (0, Wc.b)(), [xJ, FJ] = (0, eJ.useState)(null), [iJ, SJ] = (0, eJ.useState)(!1), [RJ, CJ] = (0, eJ.useState)(null);
      return (0, eJ.useEffect)((() => {
        "remindersOn" === ZJ && (0, nc.d)().then((JJ => {
          PJ.current && CJ((() => JJ))
        }), (JJ => {
          console.error("Couldn't tell whether this device can take push notifications:", JJ)
        }))
      }), [ZJ, PJ]), (0, hJ.jsx)(AJ.b, {
        className: nJ()({
          DailyDropSettingFailed: iJ
        }),
        label: sJ(qc[ZJ].label),
        checked: null !== xJ && void 0 !== xJ ? xJ : cJ,
        note: iJ ? sJ("dailyDrop:settingFailed") : void 0,
        onClick: JJ => {
          null === xJ && (FJ(JJ), SJ(!1), JJ && null !== RJ && RJ().catch((JJ => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", JJ)
          })), (0, Fc.t)("daily_drop.setting", `${qc[ZJ].reportAs}_${JJ?"on":"off"}`), "remindersOn" === ZJ && Rc().then((JJ => {
            Sc.k.setItem(JJ, !0)
          }), (JJ => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", JJ)
          })), (0, Fc.v)("hidden" === ZJ ? {
            hidden: JJ
          } : {
            remindersOn: JJ
          }).catch((JJ => {
            console.error(`Failed to save the Lucky Skin Block's ${ZJ} setting:`, JJ), PJ.current && SJ(!0)
          })).finally((() => {
            PJ.current && FJ(null)
          })))
        }
      })
    }
    const Ic = (0, eJ.memo)((function() {
      const {
        t: JJ
      } = (0, WJ.y)(), {
        clientEscMenuOptions: ZJ
      } = (0, bJ.n)(["clientEscMenuOptions"]), {
        userContext: cJ
      } = (0, CJ.b)(), eJ = cJ.dailyDrop;
      return (0, hJ.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [pJ.featureFlags.useSocialFeatures && (0, hJ.jsx)(AJ.c, {
          label: JJ("notificationSettings:friendRequests"),
          options: cc.e.map((ZJ => ({
            value: ZJ,
            label: JJ(pc[ZJ].label)
          }))),
          value: ZJ.friendRequestNotifications,
          onChange: JJ => {
            bJ.d.setClientEscMenuOptions({
              friendRequestNotifications: JJ
            })
          },
          circleInfoText: (0, hJ.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: cc.e.map((ZJ => (0, hJ.jsxs)("div", {
              children: [(0, hJ.jsx)("b", {
                children: JJ(pc[ZJ].label)
              }), ": ", JJ(pc[ZJ].info)]
            }, ZJ)))
          })
        }), null !== eJ && (0, hJ.jsxs)(hJ.Fragment, {
          children: [(0, hJ.jsx)(jc, {
            setting: "remindersOn",
            value: eJ.remindersOn
          }), (0, hJ.jsx)(jc, {
            setting: "hidden",
            value: eJ.hidden
          })]
        }), (0, hJ.jsx)(xc, {})]
      })
    }));
    var wc = cJ(5307),
      Lc = cJ(186),
      Ac = cJ(351),
      bc = cJ(7729),
      Ec = cJ(4775),
      Hc = cJ(35394),
      ac = cJ(640),
      vc = cJ(18);
    var zc = cJ(676),
      Qc = cJ(5137);
    const Vc = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function Gc(JJ) {
      return Vc.has(JJ) ? qJ.gameBridge.lookup("pw", null) : null
    }

    function kc(JJ) {
      if (!(0, ac.G)(bJ.d.get("clientEscMenuOptions")[JJ])) return bJ.d.get("clientEscMenuOptions")[JJ];
      const ZJ = Gc(JJ);
      return null !== ZJ ? ZJ[Vc.get(JJ)] : Sc.k.getItem(JJ)
    }

    function dc(JJ, ZJ) {
      if ("useTouchControls" === JJ) return void(0, Qc.e)(ZJ);
      JJ in bJ.d.get("clientEscMenuOptions") && bJ.d.setClientEscMenuOptions({
        [JJ]: ZJ
      });
      const cJ = Gc(JJ);
      null !== cJ && qJ.gameBridge.send("setChunkAddDistance", {
        ...cJ,
        [Vc.get(JJ)]: ZJ
      }), Sc.k.setItem(JJ, ZJ)
    }
    var Mc = cJ(5213),
      Yc = cJ(35397),
      uc = cJ(35402),
      Oc = cJ(5304),
      Kc = cJ(35421);

    function lc(JJ) {
      var ZJ, sJ, PJ, xJ;
      let {
        minChunkAddDist: FJ,
        getValue: iJ,
        onChange: SJ,
        setApplySettingsCallback: RJ
      } = JJ;
      const {
        t: CJ
      } = (0, WJ.y)(), {
        clientEscMenuOptions: gJ
      } = (0, bJ.n)(["clientEscMenuOptions", "showDistantNametags"]), qJ = (0, eJ.useRef)(iJ("showFog")), jJ = (0, eJ.useRef)(gJ.antiAliasing), IJ = (0, eJ.useRef)(gJ.useWebGpu), [wJ, LJ] = (0, eJ.useState)(null), [HJ, aJ] = (0, eJ.useState)(!1), [vJ, zJ] = (0, eJ.useState)((() => (0, Ec.g)(pJ.featureFlags.settings.canUseShaderPacks))), [QJ] = (0, eJ.useState)((() => bJ.d.isWebGpuDefaultOff())), [VJ] = (0, eJ.useState)(Ac.o), [GJ, kJ] = (0, eJ.useState)(!1);
      (0, eJ.useEffect)((() => {
        const JJ = () => {
          kJ((0, uc.q)())
        };
        return JJ(), (0, uc.B)(JJ)
      }), []), (0, ec.f)("appManagerUpdated|clientEscMenuOptions", (() => {
        kJ((0, uc.q)())
      }));
      const [dJ] = (0, eJ.useState)((() => !0 === Sc.k.getItem(QZ.nc))), [MJ] = (0, eJ.useState)((() => bJ.d.isWebGpuOnStored()));
      (0, eJ.useEffect)((() => {
        let JJ = !1;
        return (0, pJ.hasUsableWebGpuAdapter)().then((async ZJ => {
          const cJ = dJ || MJ,
            eJ = !ZJ && zc.E && await (0, Kc.f)(cJ);
          JJ || (LJ(ZJ || eJ), aJ(eJ))
        })), (0, Ec.n)(pJ.featureFlags.settings.canUseShaderPacks) && (0, bc.f)().then((async ZJ => {
          const eJ = null !== ZJ && await async function(JJ) {
            const [{
              isShaderPackActive: ZJ
            }, {
              loadPageShaderPackCompiler: eJ
            }] = await Promise.all([cJ.e(160).then((() => cJ(7726))), Promise.all([cJ.e(91), cJ.e(157), cJ.e(159)]).then((() => cJ(7683)))]);
            return ZJ(JJ, await eJ())
          }(ZJ);
          JJ || zJ(eJ)
        })), () => {
          JJ = !0
        }
      }), [dJ, MJ]);
      const YJ = (!(vJ && !dJ) || !HJ) && wJ,
        uJ = function(JJ, ZJ, cJ, eJ, sJ) {
          return (0, Hc.e)(cJ, eJ) && !0 === ZJ ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== ZJ ? "settingsMenu:newWebGpu" : sJ ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: JJ && !1 !== ZJ,
            disabled: !0 !== ZJ
          }
        }(gJ.useWebGpu, YJ, vJ, QJ, VJ),
        OJ = (gJ.useWebGpu || (0, Hc.e)(vJ, QJ)) && vJ && !0 === YJ,
        KJ = (0, tJ.h)("lightingOverride"),
        lJ = !(0, ac.G)(KJ);
      let NJ = "settingsMenu:enableLighting";
      lJ && (NJ = KJ ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const yJ = JJ => {
          var ZJ, cJ, eJ;
          const sJ = null !== (ZJ = JJ.showFog) && void 0 !== ZJ ? ZJ : iJ("showFog"),
            nJ = null !== (cJ = JJ.antiAliasing) && void 0 !== cJ ? cJ : gJ.antiAliasing,
            WJ = null !== (eJ = JJ.useWebGpu) && void 0 !== eJ ? eJ : gJ.useWebGpu,
            PJ = !zc.E && sJ !== qJ.current || nJ !== jJ.current || WJ !== IJ.current;
          RJ(PJ ? () => AJ.h : null)
        },
        DJ = (0, tJ.h)("fogChunkDistanceOverride"),
        BJ = (0, tJ.h)("fogBlockDistanceOverride"),
        rJ = !(0, ac.G)(DJ) || !(0, ac.G)(BJ),
        mJ = rJ ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [fJ, XJ] = (0, wc.h)(FJ),
        [UJ, TJ] = (0, Oc.h)(FJ),
        oJ = CJ("settingsMenu:chunkLoadDistanceDeviceLimit"),
        JZ = UJ < fJ,
        ZZ = Math.min(null !== (ZJ = iJ("chunkHorizAddDist")) && void 0 !== ZJ ? ZJ : FJ[0], UJ),
        cZ = !rJ && function(JJ, ZJ) {
          return !0 === JJ.showFog && JJ.fogChunkDistance > ZJ
        }(gJ, ZZ);
      return (0, hJ.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, hJ.jsx)(AJ.f, {
          name: CJ("settingsMenu:horizontalChunkLoadDistance"),
          min: FJ[0],
          max: fJ,
          selectableMax: UJ,
          cappedNote: oJ,
          step: 1,
          initValue: ZZ,
          onChange: JJ => {
            !0 === iJ("showFog") && JJ < iJ("fogChunkDistance") && SJ("fogChunkDistance", JJ), SJ("chunkHorizAddDist", JJ), vc.j.ph("updatedChunkLoadDist")
          },
          circleInfoText: CJ("settingsMenu:chunkLoadDistanceInfo")
        }), (0, hJ.jsx)(AJ.f, {
          name: CJ("settingsMenu:verticalChunkLoadDistance"),
          min: FJ[1],
          max: XJ,
          selectableMax: TJ,
          cappedNote: JZ ? void 0 : oJ,
          step: 1,
          initValue: Math.min(null !== (sJ = iJ("chunkVertAddDist")) && void 0 !== sJ ? sJ : FJ[1], TJ),
          onChange: JJ => {
            SJ("chunkVertAddDist", JJ), vc.j.ph("updatedChunkLoadDist")
          },
          circleInfoText: CJ("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, hJ.jsx)(AJ.b, {
          label: CJ("settingsMenu:chunkFadeIn"),
          checked: gJ.chunkFadeIn,
          onClick: JJ => {
            bJ.d.setClientEscMenuOptions({
              chunkFadeIn: JJ
            })
          },
          circleInfoText: CJ("settingsMenu:chunkFadeInInfo")
        }), EJ.devTools.supports("chunkBorders") && (0, hJ.jsx)(AJ.b, {
          label: CJ("settingsMenu:showChunkBorders"),
          checked: gJ.showChunkBorders,
          onClick: JJ => {
            bJ.d.setClientEscMenuOptions({
              showChunkBorders: JJ
            })
          },
          circleInfoText: CJ("settingsMenu:showChunkBordersInfo")
        }), (0, hJ.jsx)(AJ.b, {
          label: CJ(NJ),
          checked: gJ.enableLighting,
          onClick: JJ => {
            bJ.d.setClientEscMenuOptions({
              enableLighting: JJ
            })
          },
          disabled: lJ
        }), (0, hJ.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, hJ.jsx)(AJ.b, {
            label: CJ(mJ),
            checked: gJ.showFog,
            onClick: JJ => {
              yJ({
                showFog: JJ
              }), bJ.d.setClientEscMenuOptions({
                showFog: JJ
              })
            },
            disabled: rJ,
            className: nJ()({
              SettingBoxWarning: cZ
            })
          }), (0, hJ.jsx)(AJ.f, {
            name: CJ("settingsMenu:fogChunkDistance"),
            min: FJ[0],
            max: Lc.h.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (PJ = gJ.fogChunkDistance) && void 0 !== PJ ? PJ : FJ[0],
            onChange: JJ => {
              bJ.d.setClientEscMenuOptions({
                fogChunkDistance: JJ
              }), vc.j.ph("fogChunkDistanceChanged", JJ)
            },
            circleInfoText: CJ("settingsMenu:fogChunkDistanceInfo"),
            disabled: rJ || !1 === iJ("showFog"),
            className: nJ()({
              SettingBoxWarning: cZ
            })
          }), cZ && (0, hJ.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: CJ("settingsMenu:fogChunkDistanceInfo")
          })]
        }), !zc.E && (0, hJ.jsx)(AJ.b, {
          label: CJ(OJ ? "settingsMenu:disableBlockTextureAtlasUnavailableWithShaderPack" : "settingsMenu:disableBlockTextureAtlas"),
          checked: !OJ && gJ.disableTexAtlas,
          onClick: JJ => {
            bJ.d.setClientEscMenuOptions({
              disableTexAtlas: JJ
            })
          },
          circleInfoText: CJ("settingsMenu:disableBlockTextureAtlasInfo"),
          disabled: OJ
        }), (0, hJ.jsx)(AJ.f, {
          name: CJ("settingsMenu:fieldOfView"),
          min: 50,
          max: 160,
          step: 1,
          initValue: gJ.cameraFOV,
          onChange: JJ => {
            bJ.d.setClientEscMenuOptions({
              cameraFOV: JJ
            })
          }
        }), (0, hJ.jsx)(AJ.b, {
          label: CJ("settingsMenu:disableViewBobbing"),
          checked: gJ.disableBobbing,
          onClick: JJ => {
            bJ.d.setClientEscMenuOptions({
              disableBobbing: JJ
            })
          },
          circleInfoText: CJ("settingsMenu:disableViewBobbingInfo")
        }), (0, hJ.jsx)(AJ.b, {
          label: CJ("settingsMenu:antiAliasing"),
          checked: gJ.antiAliasing,
          onClick: JJ => {
            yJ({
              antiAliasing: JJ
            }), (0, Mc.g)("antiAliasing"), bJ.d.setClientEscMenuOptions({
              antiAliasing: JJ
            })
          },
          circleInfoText: CJ("settingsMenu:antiAliasingInfo")
        }), (0, hJ.jsx)(AJ.f, {
          name: CJ("settingsMenu:pixelScale"),
          min: 1,
          max: 8,
          step: 1,
          initValue: null !== (xJ = gJ.pixelScale) && void 0 !== xJ ? xJ : 1,
          onChange: JJ => {
            (JJ !== bJ.d.get("clientEscMenuOptions").pixelScale || (0, uc.o)()) && (0, Mc.g)("pixelScale"), bJ.d.setClientEscMenuOptions({
              pixelScale: JJ
            })
          },
          circleInfoText: CJ("settingsMenu:pixelScaleInfo"),
          note: GJ ? CJ("settingsMenu:pixelScaleLowered") : void 0,
          format: JJ => `${JJ}x`
        }), (0, hJ.jsx)(AJ.b, {
          label: CJ("settingsMenu:pixelSmoothing"),
          checked: gJ.pixelSmoothing,
          onClick: JJ => {
            bJ.d.setClientEscMenuOptions({
              pixelSmoothing: JJ
            })
          },
          circleInfoText: CJ("settingsMenu:pixelSmoothingInfo")
        }), zc.E && (0, hJ.jsx)(AJ.b, {
          label: CJ("settingsMenu:distantNametags"),
          checked: (0, Yc.d)(),
          onClick: JJ => {
            bJ.d.set({
              showDistantNametags: JJ
            })
          },
          circleInfoText: CJ("settingsMenu:distantNametagsInfo")
        }), (0, hJ.jsx)(AJ.b, {
          label: CJ(uJ.translationKey),
          checked: uJ.checked,
          onClick: JJ => {
            yJ({
              useWebGpu: JJ
            }), bJ.d.setClientEscMenuOptions({
              useWebGpu: JJ
            })
          },
          circleInfoText: CJ("settingsMenu:newWebGpuInfo"),
          disabled: uJ.disabled
        })]
      })
    }
    var Nc = cJ(5209),
      yc = cJ(10164),
      Dc = cJ(35427),
      Bc = cJ(10180),
      rc = cJ(10232),
      mc = cJ(35436);
    const fc = {
        color: 16777215,
        name: "white"
      },
      Xc = {
        color: 0,
        name: "black"
      },
      Uc = [fc, {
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
      }, Xc],
      Tc = [Xc, fc];

    function oc(JJ) {
      return `${JJ} px`
    }

    function Je(JJ) {
      return `${JJ}%`
    }

    function Ze(JJ) {
      let {
        settings: ZJ,
        onChange: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, WJ.y)(), sJ = (JJ, eJ) => {
        cJ((0, mc.v)(ZJ, JJ, eJ))
      }, nJ = function(JJ, cJ) {
        let eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oc;
        const {
          min: nJ,
          max: WJ,
          step: PJ
        } = mc.c[JJ];
        return (0, hJ.jsx)(AJ.f, {
          name: cJ,
          min: nJ,
          max: WJ,
          step: PJ,
          initValue: ZJ[JJ],
          format: eJ,
          onChange: ZJ => {
            sJ(JJ, ZJ)
          }
        }, JJ)
      }, PJ = (JJ, cJ, nJ) => (0, hJ.jsx)(rc.c, {
        label: JJ,
        value: (0, mc.l)(ZJ[cJ]),
        swatches: nJ.map((JJ => {
          let {
            color: ZJ,
            name: cJ
          } = JJ;
          return {
            colour: (0, mc.l)(ZJ),
            label: eJ(`crosshairSettings:color_${cJ}`)
          }
        })),
        customLabel: eJ("crosshairSettings:customColor"),
        onChange: JJ => {
          const ZJ = (0, mc.p)(JJ);
          null !== ZJ && sJ(cJ, ZJ)
        }
      }), xJ = ["lines", "dot", "circle"].filter((JJ => ZJ[JJ])), FJ = (JJ, cJ, eJ) => (0, hJ.jsx)(AJ.b, {
        label: cJ,
        checked: ZJ[JJ],
        disabled: 1 === xJ.length && xJ[0] === JJ,
        circleInfoText: eJ,
        onClick: ZJ => {
          sJ(JJ, ZJ)
        }
      }, JJ), iJ = "shapes" === ZJ.style;
      return (0, hJ.jsxs)(hJ.Fragment, {
        children: [(0, hJ.jsx)(AJ.c, {
          label: eJ("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: eJ("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: eJ("crosshairSettings:styleShapes")
          }],
          value: ZJ.style,
          onChange: JJ => {
            sJ("style", JJ)
          }
        }), PJ(eJ("crosshairSettings:color"), "color", Uc), nJ("opacity", eJ("crosshairSettings:opacity"), Je), !iJ && nJ("size", eJ("crosshairSettings:size"), Je), iJ && (0, hJ.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [FJ("lines", eJ("crosshairSettings:lines")), ZJ.lines && nJ("lineLength", eJ("crosshairSettings:lineLength")), ZJ.lines && nJ("lineThickness", eJ("crosshairSettings:lineThickness")), ZJ.lines && nJ("gap", eJ("crosshairSettings:gap")), ZJ.lines && FJ("tStyle", eJ("crosshairSettings:tStyle"))]
        }), iJ && (0, hJ.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [FJ("dot", eJ("crosshairSettings:dot")), ZJ.dot && nJ("dotSize", eJ("crosshairSettings:dotSize"))]
        }), iJ && (0, hJ.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [FJ("circle", eJ("crosshairSettings:circle")), ZJ.circle && nJ("circleRadius", eJ("crosshairSettings:circleRadius")), ZJ.circle && nJ("circleThickness", eJ("crosshairSettings:circleThickness"))]
        }), (0, hJ.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [nJ("outline", eJ("crosshairSettings:outline"), (JJ => JJ > 0 ? oc(JJ) : eJ("crosshairSettings:off"))), ZJ.outline > 0 && PJ(eJ("crosshairSettings:outlineColor"), "outlineColor", Tc)]
        }), FJ("growOnClick", eJ("crosshairSettings:growOnClick")), iJ && FJ("forGuns", eJ("crosshairSettings:forGuns"), eJ("crosshairSettings:forGunsInfo"))]
      })
    }
    var ce = cJ(56),
      ee = cJ(1308),
      se = cJ(13960),
      ne = cJ(15107),
      We = cJ(16617),
      Pe = cJ(17137);
    const xe = ["sky", "grass", "stone", "sand", "snow", "night"],
      Fe = "4rem";

    function ie(JJ) {
      return {
        backgroundImage: `url(${JJ})`,
        backgroundSize: `${Fe} ${Fe}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function he(JJ) {
      return {
        ...(() => {
          switch (JJ) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return ie(se);
            case "stone":
              return ie(ne);
            case "sand":
              return ie(We);
            case "snow":
              return ie(Pe);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function Se(JJ) {
      return Object.freeze({
        ...mc.e,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...JJ
      })
    }
    const Re = [{
        id: "default",
        settings: mc.e
      }, {
        id: "cross",
        settings: Se({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: Se({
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
        settings: Se({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: Se({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: Se({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: Se({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: Se({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      Ce = ["growOnClick", "forGuns"];
    var te = cJ(35442);

    function ge(JJ) {
      let {
        label: ZJ,
        selected: cJ,
        onClick: eJ,
        className: sJ,
        style: WJ,
        children: PJ
      } = JJ;
      return (0, hJ.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": cJ,
        title: ZJ,
        "aria-label": ZJ,
        "data-pad-focusable": !0,
        className: nJ()("CrosshairBackdropSwatch", sJ, {
          Selected: cJ
        }),
        style: WJ,
        onClick: eJ,
        children: PJ
      })
    }

    function pe(JJ) {
      let {
        backdrop: ZJ,
        onChange: cJ,
        game: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, WJ.y)();
      return (0, hJ.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": sJ("crosshairSettings:background"),
        children: [eJ && (0, hJ.jsx)(ge, {
          label: sJ("crosshairSettings:bg_game"),
          selected: eJ.selected,
          onClick: eJ.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, hJ.jsx)(PJ.e, {
            name: "cube"
          })
        }), xe.map((JJ => (0, hJ.jsx)(ge, {
          label: sJ(`crosshairSettings:bg_${JJ}`),
          selected: !(null !== eJ && void 0 !== eJ && eJ.selected) && JJ === ZJ,
          style: he(JJ),
          onClick: () => {
            cJ(JJ)
          }
        }, JJ)))]
      })
    }

    function qe(JJ) {
      let {
        settings: ZJ,
        touch: cJ,
        backdrop: eJ,
        onChange: sJ
      } = JJ;
      const {
        t: PJ
      } = (0, WJ.y)(), xJ = function(JJ) {
        var ZJ;
        return null !== (ZJ = Re.find((ZJ => (0, mc.t)(ZJ.settings, JJ, Ce)))) && void 0 !== ZJ ? ZJ : null
      }(ZJ);
      return (0, hJ.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": PJ("crosshairSettings:presets"),
        children: Re.map((JJ => {
          const WJ = (null === xJ || void 0 === xJ ? void 0 : xJ.id) === JJ.id;
          return (0, hJ.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": WJ,
            "data-pad-focusable": !0,
            className: nJ()("CrosshairPreset", {
              Selected: WJ
            }),
            onClick: () => {
              sJ(function(JJ, ZJ) {
                return {
                  ...ZJ.settings,
                  growOnClick: JJ.growOnClick,
                  forGuns: JJ.forGuns
                }
              }(ZJ, JJ))
            },
            children: [(0, hJ.jsx)("div", {
              className: "CrosshairPresetStage",
              style: he(eJ),
              children: (0, hJ.jsx)(te.d, {
                settings: JJ.settings,
                touch: cJ,
                inPreview: !0
              })
            }), (0, hJ.jsx)("div", {
              className: "CrosshairPresetName",
              children: PJ(`crosshairSettings:preset_${JJ.id}`)
            })]
          }, JJ.id)
        }))
      })
    }
    var je = cJ(1797);

    function Ie(JJ, ZJ) {
      const [cJ, sJ] = (0, eJ.useState)(!1), nJ = () => {
        sJ(!1)
      }, [WJ, PJ] = (0, eJ.useState)(!1), xJ = (0, eJ.useRef)({
        growOnClick: JJ.growOnClick,
        forGuns: JJ.forGuns
      });
      (0, eJ.useEffect)((() => {
        const ZJ = xJ.current;
        xJ.current = {
          growOnClick: JJ.growOnClick,
          forGuns: JJ.forGuns
        }, (JJ.growOnClick && !ZJ.growOnClick || JJ.forGuns && !ZJ.forGuns) && PJ(!0)
      }), [JJ.growOnClick, JJ.forGuns]), (0, eJ.useEffect)((() => {
        if (!WJ) return;
        const JJ = setTimeout((() => {
          PJ(!1)
        }), 600);
        return () => {
          clearTimeout(JJ)
        }
      }), [WJ]);
      const FJ = cJ || WJ;
      return {
        view: {
          pressed: FJ,
          spread: FJ && JJ.forGuns && !JJ.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: JJ => {
            !JJ.target.closest(ZJ) && (0, je.e)(JJ.currentTarget, JJ.pointerId) && sJ(!0)
          },
          onPointerUp: nJ,
          onPointerCancel: nJ,
          onLostPointerCapture: nJ
        }
      }
    }

    function we(JJ) {
      let {
        settings: ZJ,
        touch: cJ,
        backdrop: eJ,
        className: sJ,
        children: WJ,
        label: PJ
      } = JJ;
      const xJ = Ie(ZJ, ".CrosshairStageControls");
      return (0, hJ.jsxs)("div", {
        className: nJ()("CrosshairStage", sJ),
        style: he(eJ),
        ...xJ.handlers,
        children: [(0, hJ.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": PJ,
          children: (0, hJ.jsx)(te.d, {
            settings: ZJ,
            touch: cJ,
            inPreview: !0,
            ...xJ.view
          })
        }), WJ]
      })
    }
    const Le = "crosshairFullScreen";

    function Ae(JJ) {
      let {
        settings: ZJ,
        touch: cJ,
        backdrop: sJ,
        onBackdrop: xJ,
        inGame: iJ,
        onChange: SJ,
        onClose: RJ
      } = JJ;
      const {
        t: CJ
      } = (0, WJ.y)(), tJ = (0, eJ.useRef)(null);
      (0, ee.r)("popup", tJ, RJ),
      function(JJ) {
        const ZJ = (0, eJ.useRef)(JJ);
        ZJ.current = JJ, (0, eJ.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [Le]: !0
          }, "");
          let JJ = !1;
          const cJ = () => {
            JJ = !0, ZJ.current()
          };
          return window.addEventListener("popstate", cJ), () => {
            var ZJ;
            window.removeEventListener("popstate", cJ), !JJ && null !== (ZJ = window.history.state) && void 0 !== ZJ && ZJ[Le] && window.history.back()
          }
        }), [])
      }(RJ);
      const gJ = (0, eJ.useRef)(RJ);
      gJ.current = RJ, (0, eJ.useEffect)((() => {
        function JJ(JJ) {
          "Escape" === JJ.key && (JJ.stopPropagation(), gJ.current())
        }
        return window.addEventListener("keydown", JJ, !0), () => {
          window.removeEventListener("keydown", JJ, !0)
        }
      }), []);
      const pJ = Ie(ZJ, ".CrosshairFullScreenPanel"),
        [qJ, jJ] = (0, eJ.useState)(!0),
        IJ = qJ && iJ;
      (0, eJ.useEffect)((() => {
        if (IJ) return bJ.d.set({
          crosshairGameView: !0
        }), () => {
          bJ.d.set({
            crosshairGameView: !1
          })
        }
      }), [IJ]);
      const [wJ, LJ] = (0, eJ.useState)(!0);
      return (0, ce.createPortal)((0, hJ.jsxs)("div", {
        ref: tJ,
        className: "CrosshairFullScreen",
        style: IJ ? void 0 : he(sJ),
        ...pJ.handlers,
        children: [(0, hJ.jsx)(te.d, {
          settings: ZJ,
          touch: cJ,
          inEditor: !0,
          ...pJ.view
        }), (0, hJ.jsxs)("div", {
          className: nJ()("CrosshairFullScreenPanel", {
            Collapsed: !wJ
          }),
          children: [(0, hJ.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, hJ.jsx)(pe, {
              backdrop: sJ,
              onChange: JJ => {
                jJ(!1), xJ(JJ)
              },
              game: iJ ? {
                selected: IJ,
                onSelect: () => {
                  jJ(!0)
                }
              } : void 0
            }), (0, hJ.jsx)(FJ.X, {
              className: "CrosshairPanelToggle",
              ariaLabel: CJ(wJ ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                LJ(!wJ)
              },
              children: (0, hJ.jsx)(PJ.e, {
                name: wJ ? "caret-up" : "pen"
              })
            }), (0, hJ.jsx)(FJ.e, {
              className: "CrosshairFullScreenDone",
              onClick: RJ,
              padDefaultFocus: !0,
              children: CJ("crosshairSettings:done")
            })]
          }), wJ && (0, hJ.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, hJ.jsx)(qe, {
              settings: ZJ,
              touch: cJ,
              backdrop: sJ,
              onChange: SJ
            }), (0, hJ.jsx)(Ze, {
              settings: ZJ,
              onChange: SJ
            })]
          })]
        })]
      }), document.body)
    }
    var be = cJ(3849),
      Ee = cJ(35446);

    function He(JJ) {
      let {
        settings: ZJ,
        onChange: cJ
      } = JJ;
      const {
        t: sJ
      } = (0, WJ.y)(), xJ = (0, Ee.i)(ZJ), [iJ, SJ] = (0, be.j)(), [RJ, CJ] = (0, eJ.useState)(!1), tJ = (0, eJ.useRef)(null), [gJ, pJ] = (0, be.j)(), [qJ, jJ] = (0, eJ.useState)(!1);
      return (0, hJ.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, hJ.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, hJ.jsxs)(FJ.X, {
            className: nJ()("CrosshairCopy", {
              ActiveSecondaryButton: iJ
            }),
            onClick: () => {
              (0, be.i)(xJ, {
                useShareSheet: !1,
                onOutcome: JJ => {
                  CJ("failed" === JJ), "copied" === JJ && SJ()
                }
              })
            },
            children: [(0, hJ.jsx)(PJ.e, {
              name: iJ ? "check" : "copy"
            }), " ", sJ(iJ ? "general:copied" : "crosshairSettings:copy")]
          }), (0, hJ.jsx)(wJ.d, {
            className: "CrosshairPaste",
            domRef: tJ,
            ariaLabel: sJ("crosshairSettings:paste"),
            placeholderText: sJ("crosshairSettings:paste"),
            onValueChange: JJ => {
              const ZJ = (0, Ee.h)(JJ);
              jJ(!ZJ && JJ.trim().length >= Ee.e), ZJ && (cJ(ZJ), tJ.current.value = "", pJ())
            }
          })]
        }), RJ && (0, hJ.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: xJ,
          "aria-label": sJ("crosshairSettings:copy"),
          onFocus: JJ => {
            JJ.currentTarget.select()
          }
        }), (0, hJ.jsxs)("div", {
          "aria-live": "polite",
          children: [qJ && (0, hJ.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: sJ("crosshairSettings:pasteInvalid")
          }), gJ && !qJ && (0, hJ.jsx)("div", {
            className: "CrosshairShareNote",
            children: sJ("crosshairSettings:applied")
          })]
        })]
      })
    }
    var ae = cJ(35454);
    let ve = "sky";

    function ze(JJ) {
      let {
        showing: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, WJ.y)(), {
        isTouchScreen: sJ,
        gameState: nJ,
        clientEscMenuOptions: xJ
      } = (0, bJ.n)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), iJ = (0, ae.g)(), [SJ, RJ] = (0, eJ.useState)(ve), CJ = JJ => {
        ve = JJ, RJ(JJ)
      }, [tJ, gJ] = (0, eJ.useState)(!1);
      return (0, eJ.useEffect)((() => {
        ZJ || gJ(!1)
      }), [ZJ]), (0, hJ.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, hJ.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, hJ.jsx)(we, {
            className: "CrosshairPreviewStage",
            settings: iJ,
            touch: sJ,
            backdrop: SJ,
            label: cJ("crosshairSettings:preview"),
            children: (0, hJ.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, hJ.jsx)(pe, {
                backdrop: SJ,
                onChange: CJ
              }), (0, hJ.jsxs)(FJ.X, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  gJ(!0)
                },
                children: [(0, hJ.jsx)(PJ.e, {
                  name: "expand"
                }), " ", cJ("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, hJ.jsx)("div", {
          className: "SettingBox",
          children: (0, hJ.jsx)(qe, {
            settings: iJ,
            touch: sJ,
            backdrop: SJ,
            onChange: ae.c
          })
        }), (0, hJ.jsx)(He, {
          settings: iJ,
          onChange: ae.c
        }), sJ && (0, hJ.jsx)(Bc.d, {
          note: (0, Dc.h)(sJ, xJ.touchActionButtons) ? cJ("crosshairSettings:touchNote") : void 0
        }), (0, hJ.jsx)(Ze, {
          settings: iJ,
          onChange: ae.c
        }), tJ && (0, hJ.jsx)(Ae, {
          settings: iJ,
          touch: sJ,
          backdrop: SJ,
          onBackdrop: CJ,
          inGame: "inGame" === nJ,
          onChange: ae.c,
          onClose: () => {
            gJ(!1)
          }
        })]
      })
    }
    var Qe = cJ(10173),
      Ve = cJ(1482),
      Ge = cJ(6001),
      ke = cJ(35456),
      de = cJ(5019),
      Me = cJ(2143),
      Ye = cJ(747);
    const ue = (0, eJ.memo)((function() {
      const {
        clientEscMenuOptions: JJ
      } = (0, bJ.n)(["clientEscMenuOptions"]), {
        recording: ZJ,
        clipping: cJ,
        hasClipBuffer: sJ
      } = (0, fZ.g)("replayRecorder"), WJ = (0, fZ.d)("connectedGame", (JJ => JJ.replay)), PJ = (0, de.i)(), xJ = !1 === (0, tJ.h)("canRecordReplays");
      (0, eJ.useEffect)((() => {
        qJ.gameBridge.send("setRecorderPrefs", {
          clipping: JJ.enableClipping,
          clipSeconds: JJ.clipDurationSeconds
        })
      }), [JJ.enableClipping, JJ.clipDurationSeconds]);
      const iJ = PJ || WJ,
        SJ = !iJ && !xJ,
        RJ = ZJ || SJ,
        CJ = SJ,
        gJ = CJ && cJ && !ZJ;

      function pJ() {
        RJ && qJ.gameBridge.send("toggleRecording", null)
      }
      return (0, hJ.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, hJ.jsxs)("div", {
          className: "SettingBox",
          children: [(0, hJ.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: ZJ ? (0, hJ.jsxs)(hJ.Fragment, {
              children: [(0, hJ.jsxs)(FJ.Q, {
                className: "ReplayViewerCategoryButton",
                onClick: pJ,
                disabled: !RJ,
                children: [(0, hJ.jsx)("span", {
                  children: "Stop Recording"
                }), (0, hJ.jsx)(Me.b, {
                  noaAction: "recordGame"
                })]
              }), (0, hJ.jsx)(ke.d, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, hJ.jsxs)(FJ.e, {
              className: "ReplayViewerCategoryButton",
              onClick: pJ,
              disabled: !RJ,
              children: [(0, hJ.jsx)("span", {
                children: "Start Recording"
              }), (0, hJ.jsx)(Me.b, {
                noaAction: "recordGame"
              })]
            })
          }), xJ && (0, hJ.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), iJ && !ZJ && (0, hJ.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, hJ.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, hJ.jsx)(AJ.b, {
            label: "Enable clipping",
            checked: JJ.enableClipping,
            disabled: !CJ,
            onClick: function(JJ) {
              CJ && bJ.d.setClientEscMenuOptions({
                enableClipping: JJ
              })
            },
            className: nJ()({
              SettingBoxDisabled: !CJ
            })
          }), (0, hJ.jsx)(AJ.f, {
            name: "Clip duration (seconds)",
            min: Ye.o,
            max: Ye.k,
            step: Ye.d,
            initValue: JJ.clipDurationSeconds,
            onChange: function(JJ) {
              bJ.d.setClientEscMenuOptions({
                clipDurationSeconds: JJ
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !CJ || !JJ.enableClipping
          })]
        }), (0, hJ.jsxs)("div", {
          className: "SettingBox",
          children: [(0, hJ.jsxs)(FJ.e, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              gJ && qJ.gameBridge.send("saveClip", null)
            },
            disabled: !gJ,
            children: [(0, hJ.jsx)("span", {
              children: "Record clip"
            }), (0, hJ.jsx)(Me.b, {
              noaAction: "recordClip"
            })]
          }), JJ.enableClipping && !sJ && CJ && !ZJ && (0, hJ.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), ZJ && (0, hJ.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, hJ.jsxs)("div", {
          className: "SettingBox",
          children: [(0, hJ.jsxs)(FJ.e, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, de.f)(!0), bJ.d.set({
                openEverythingMenuName: null
              })
            },
            disabled: PJ,
            children: [(0, hJ.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, hJ.jsx)(Me.b, {
              noaAction: "replayViewerOpen"
            })]
          }), PJ && (0, hJ.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, hJ.jsxs)("div", {
          className: "SettingBox",
          children: [(0, hJ.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, hJ.jsx)("iframe", {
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
    var Oe = cJ(2040);
    const Ke = {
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
        icon: () => (0, hJ.jsx)("svg", {
          className: "svg-inline--fa",
          viewBox: "0 0 640 512",
          "aria-hidden": "true",
          children: (0, hJ.jsx)("path", {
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
      QC: {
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

    function le() {
      return Promise.all([cJ.e(91), cJ.e(157), cJ.e(156), cJ.e(153)]).then((() => cJ(43041))).then((JJ => ({
        default: JJ.ShaderPackCategory
      })), (JJ => (console.error("Failed to load the shader pack settings", JJ), {
        default: Ne
      })))
    }

    function Ne() {
      const {
        t: JJ
      } = (0, WJ.y)();
      return (0, hJ.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: JJ("shaderPack:tabLoadFailed")
      })
    }
    var ye = cJ(1471),
      De = cJ(171);
    const Be = /party\s*voice/i;
    let re = !1;

    function me(JJ) {
      return Object.keys(JJ).some((JJ => JJ.startsWith("__reactFiber$")))
    }
    const fe = ".MenuSideBarBody, .MenuSideBarSection";

    function Xe(JJ) {
      var ZJ;
      return (null !== (ZJ = JJ.textContent) && void 0 !== ZJ ? ZJ : "").replace(/\s+/g, " ").trim()
    }

    function Ue(JJ) {
      for (const ZJ of function(JJ) {
          const ZJ = new Set;
          for (const cJ of JJ.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) ZJ.add(cJ);
          for (const cJ of [JJ, ...JJ.querySelectorAll(fe)])
            for (const JJ of cJ.children) ZJ.add(JJ);
          return [...ZJ]
        }(JJ))
        if (!me(ZJ) || !ZJ.matches(fe) && Be.test(Xe(ZJ))) return ZJ;
      return null
    }

    function Te(JJ) {
      return JJ.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const oe = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function Zs(JJ) {
      const ZJ = document.createTreeWalker(JJ, NodeFilter.SHOW_TEXT, {
        acceptNode: JJ => {
          var ZJ, cJ;
          return oe.has(null !== (ZJ = null === (cJ = JJ.parentElement) || void 0 === cJ ? void 0 : cJ.tagName.toUpperCase()) && void 0 !== ZJ ? ZJ : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let nJ = ZJ.nextNode(); null !== nJ; nJ = ZJ.nextNode()) {
        var cJ;
        const JJ = (null !== (cJ = nJ.textContent) && void 0 !== cJ ? cJ : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== JJ) {
          var eJ, sJ;
          return (null !== (eJ = null === (sJ = JJ.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === sJ ? void 0 : sJ[0]) && void 0 !== eJ ? eJ : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function cs(JJ, ZJ) {
      const cJ = Te(ZJ).slice(0, 40) || "blank";
      return `${(Te(JJ.toLowerCase())||"none").slice(0,Math.max(23,De.U-1-cJ.length))}:${cJ}`.slice(0, De.U)
    }
    const es = (0, eJ.lazy)((() => cJ.e(309).then((() => cJ(43025))).then((JJ => ({
        default: JJ.BloxdInformation
      }))))),
      ss = (0, eJ.lazy)(le);

    function ns(JJ) {
      return JJ ? "general" : "account"
    }
    const Ws = new Map,
      Ps = (0, eJ.memo)((function(JJ) {
        let {
          show: ZJ,
          setBeforeResumeCallback: cJ
        } = JJ;
        (0, gJ.b)();
        const {
          gameState: sJ,
          openSettingsCategory: nJ
        } = (0, bJ.n)(["gameState", "openSettingsCategory"]), {
          userContext: xJ
        } = (0, CJ.b)(), {
          t: iJ
        } = (0, WJ.y)(), wJ = (0, RJ.e)(), LJ = (0, tJ.h)("minChunkAddDist"), AJ = "inGame" === sJ, [EJ, vJ] = (0, eJ.useState)(ns(AJ)), [zJ, QJ] = (0, eJ.useState)(null), [VJ, GJ] = (0, eJ.useState)([]), kJ = (0, eJ.useRef)(function() {
          const JJ = new Date,
            ZJ = 6 * (JJ.getMonth() + JJ.getDate()) % QZ.y.length;
          return [...QZ.y, ...QZ.y].slice(ZJ, ZJ + 6)
        }()), dJ = (0, eJ.useRef)(null), MJ = (0, eJ.useRef)(null), YJ = (0, ec.h)(Ve.h, (0, Ve.b)()), uJ = Object.keys(Ke).filter((JJ => {
          switch (JJ) {
            case "replayViewer":
              return AJ;
            case "developerTools":
              return xJ.playerHasRank("developer") || !1;
            case "texturePack":
              return pJ.featureFlags.settings.canChangeTexturePack;
            case "QC":
              return pJ.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return pJ.featureFlags.useSocialFeatures || null !== xJ.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== aJ.siteUsed;
            case "controller":
              return pJ.featureFlags.useControllerSupport && (YJ || "controller" === EJ);
            default:
              return !0
          }
        }));
        (0, ec.f)("toggleFullCoordinateOverlay", (() => {
          const JJ = kc("showCoordinates") && kc("showChunkCoordinates") && kc("showFPS");
          dc("showCoordinates", !JJ), dc("showChunkCoordinates", !JJ), dc("showFPS", !JJ), wJ()
        })), (0, ec.f)("updatedChunkLoadDist", (() => {
          wJ()
        })), (0, eJ.useEffect)((() => {
          if (QJ(null), null === bJ.d.get("openSettingsCategory")) {
            const JJ = (0, ye.h)() ? Ws.get(AJ) : void 0;
            vJ(JJ && uJ.includes(JJ) ? JJ : ns(AJ))
          }
        }), [ZJ]), (0, eJ.useEffect)((() => {
          if (ZJ && MJ.current) return function(JJ) {
            if (re) return () => {};
            let ZJ = null,
              cJ = null;
            const eJ = () => {
                var JJ;
                null !== cJ && (clearTimeout(cJ), cJ = null), null === (JJ = ZJ) || void 0 === JJ || JJ.disconnect(), ZJ = null
              },
              sJ = () => {
                const ZJ = Ue(JJ);
                null !== ZJ && (re = !0, eJ(), (0, gZ.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: cs(window.location.hostname, Zs(ZJ))
                }))
              };
            return cJ = setTimeout((() => {
              cJ = null, sJ(), re || (ZJ = new MutationObserver(sJ), ZJ.observe(JJ, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), eJ
          }(MJ.current)
        }), [ZJ]), (0, eJ.useEffect)((() => {
          null !== nJ && (vJ(nJ), Ws.set(AJ, nJ), bJ.d.set({
            openSettingsCategory: null
          }))
        }), [nJ, AJ]), (0, eJ.useLayoutEffect)((() => {
          dJ.current && (dJ.current.scrollTop = 0)
        }), [EJ, ZJ]), (0, eJ.useEffect)((() => {
          "updateLog" === EJ && (0, IJ.c)().then(GJ)
        }), [EJ]), (0, eJ.useEffect)((() => {
          if ((0, ac.G)(LJ)) return;
          const [JJ, ZJ] = (0, Nc.c)(), [cJ, eJ] = (0, wc.h)(LJ), sJ = (0, Oe.d)(LJ[0], JJ, cJ), nJ = (0, Oe.d)(LJ[1], ZJ, eJ);
          qJ.gameBridge.send("setChunkAddDistance", {
            horizontal: sJ,
            vertical: nJ
          })
        }), [LJ]);
        const OJ = (0, eJ.useCallback)((async () => {
          zJ && (await zJ(), QJ(null))
        }), [zJ]);

        function KJ() {
          bJ.d.set({
            openEverythingMenuName: null
          })
        }
        return (0, eJ.useEffect)((() => {
          cJ((() => OJ))
        }), [OJ, cJ]), (0, hJ.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: ZJ ? {} : {
            display: "none"
          },
          children: [(0, hJ.jsx)("div", {
            ref: MJ,
            className: "MenuSideBar",
            children: (0, hJ.jsx)("div", {
              className: "MenuSideBarBody",
              children: (0, hJ.jsx)(SJ, {
                items: uJ.map((JJ => {
                  const ZJ = Ke[JJ].icon;
                  return {
                    id: JJ,
                    faIcon: "string" === typeof ZJ ? ZJ : void 0,
                    iconElement: "string" === typeof ZJ ? void 0 : (0, hJ.jsx)(ZJ, {}),
                    title: iJ(Ke[JJ].displayName),
                    redDot: !1
                  }
                })),
                selectedItemId: EJ,
                onClick: JJ => {
                  !async function(JJ) {
                    await OJ(), vJ(JJ), Ws.set(AJ, JJ)
                  }(JJ)
                }
              })
            })
          }), (0, hJ.jsxs)("div", {
            ref: dJ,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === EJ && (0, hJ.jsx)(yZ, {
              showing: ZJ,
              inGame: AJ
            }), "general" === EJ && (0, hJ.jsx)(Jc, {
              inGame: AJ
            }), "audio" === EJ && (0, hJ.jsx)(Zc, {}), "notifications" === EJ && (0, hJ.jsx)(Ic, {}), "graphics" === EJ && (0, hJ.jsx)(lc, {
              minChunkAddDist: null !== LJ && void 0 !== LJ ? LJ : [2, 2],
              getValue: kc,
              onChange: dc,
              setApplySettingsCallback: QJ
            }), "controls" === EJ && (0, hJ.jsx)(yc.h, {}), "crosshair" === EJ && (0, hJ.jsx)(ze, {
              showing: ZJ
            }), "controller" === EJ && pJ.featureFlags.useControllerSupport && (0, hJ.jsx)(Qe.e, {}), pJ.featureFlags.settings.canChangeTexturePack && "texturePack" === EJ && (0, hJ.jsx)(Ge.c, {
              setApplySettingsCallback: QJ
            }), pJ.featureFlags.settings.canUseShaderPacks && "QC" === EJ && (0, hJ.jsx)(eJ.Suspense, {
              fallback: null,
              children: (0, hJ.jsx)(ss, {
                setApplySettingsCallback: QJ
              })
            }), "updateLog" === EJ && (0, hJ.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, hJ.jsx)("div", {
                className: "UpdateLogsContainer",
                children: VJ.map(((JJ, ZJ) => (0, hJ.jsx)(jJ.c, {
                  updateLog: JJ,
                  index: ZJ,
                  close: KJ
                }, ZJ)))
              })
            }), "information" === EJ && (0, hJ.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, hJ.jsx)(eJ.Suspense, {
                fallback: null,
                children: (0, hJ.jsx)(es, {})
              })
            }), "alternativeDomains" === EJ && (0, hJ.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, hJ.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: iJ("settingsMenu:unblockedDomainsDescription")
              }), (0, hJ.jsx)("div", {
                className: "AlternativeDomainsList",
                children: kJ.current.map((JJ => (0, hJ.jsxs)(FJ.e, {
                  onClick: () => {
                    window.open(`https://${JJ}`)
                  },
                  children: [(0, hJ.jsx)(PJ.e, {
                    name: "arrow-up-right-from-square"
                  }), " ", JJ]
                }, JJ)))
              })]
            }), "replayViewer" === EJ && (0, hJ.jsx)(ue, {}), "developerTools" === EJ && (0, hJ.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, hJ.jsx)(HJ, {
                setApplySettingsCallback: QJ
              })
            }), null !== zJ && (0, hJ.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, hJ.jsx)(FJ.e, {
                className: "SettingsMenuRightFooterButton",
                onClick: OJ,
                children: iJ("general:apply")
              })
            })]
          })]
        })
      }));
    var xs = cJ(3791),
      Fs = cJ(1666),
      is = cJ(3311),
      hs = cJ(5119);
    const Ss = (0, eJ.lazy)((() => Promise.resolve().then((() => cJ(5479))).then((JJ => (JJ.needGameClientAfterPaint(), (0, xs.c)((JJ => JJ.loadCharacterCustomisationUI()), (JJ => JJ.CharacterCustomisationUI))))))),
      Rs = "openCustomisationTab";

    function Cs(JJ) {
      var ZJ, cJ, sJ;
      let {
        show: nJ
      } = JJ;
      const {
        userContext: WJ
      } = (0, CJ.b)(), PJ = (0, yJ.usePurchasesAllowed)(), xJ = (0, eJ.useRef)(null);
      var FJ, iJ;
      WJ !== vJ.NULL_USER_CONTEXT && (null === (ZJ = xJ.current) || void 0 === ZJ ? void 0 : ZJ.whamm) !== WJ.whamm && (xJ.current = {
        whamm: WJ.whamm,
        mountKey: (null !== (FJ = null === (iJ = xJ.current) || void 0 === iJ ? void 0 : iJ.mountKey) && void 0 !== FJ ? FJ : -1) + 1
      });
      const [RJ, tJ] = (0, eJ.useState)("characters");
      if ((0, ec.f)(Rs, tJ), !nJ) return null;
      const gJ = null !== (0, Fs.h)(Date.now()),
        pJ = WJ.getOwnedCosmeticPacks(),
        qJ = QZ.Sb.filter((JJ => "pet" === JJ || "aura" === JJ ? gJ || (0, is.r)(JJ).some((ZJ => ZJ !== `${JJ}_none` && (0, is.H)(JJ, ZJ, pJ))) : "cape" !== JJ && "nameColour" !== JJ || (0, uJ.e)(WJ.getPlayerRanks()) || PJ)).map((JJ => ({
          id: JJ,
          faIcon: QZ.E[JJ],
          title: QZ.H[JJ],
          redDot: !1
        })));
      return (0, hJ.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, hJ.jsx)("div", {
          className: "MenuSideBar",
          children: (0, hJ.jsx)(SJ, {
            items: qJ,
            selectedItemId: RJ,
            onClick: JJ => {
              tJ(JJ)
            }
          })
        }), (0, hJ.jsx)("div", {
          className: "MenuBody",
          children: (0, hJ.jsx)(eJ.Suspense, {
            fallback: (0, hJ.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, hJ.jsx)(LJ.d, {})
            }),
            children: (0, hJ.jsx)(Ss, {
              selectedTab: RJ,
              noWebGlFallback: gs
            }, null !== (cJ = null === (sJ = xJ.current) || void 0 === sJ ? void 0 : sJ.mountKey) && void 0 !== cJ ? cJ : 0)
          })
        })]
      })
    }

    function ts() {
      const {
        t: JJ
      } = (0, WJ.y)();
      return (0, hJ.jsx)("div", {
        className: "CharacterCustomisationNoWebGl SmallTextBold",
        children: JJ((0, hs.e)((0, hs.d)()))
      })
    }
    const gs = (0, hJ.jsx)(ts, {});
    var ps = cJ(1561),
      qs = cJ(1564),
      Is = cJ(35462),
      ws = cJ(5337),
      Ls = cJ(4745),
      As = cJ(4813),
      bs = cJ(10071),
      Es = cJ(35465),
      Hs = cJ(35476),
      as = cJ(2072),
      vs = cJ(2046),
      zs = cJ(5787),
      Qs = cJ(1294),
      Vs = cJ(1247),
      Gs = cJ(1792),
      ks = cJ(10146),
      ds = cJ(3490),
      Ms = cJ(3496);

    function Ys(JJ) {
      return JJ ? Object.keys(JJ).sort(((ZJ, cJ) => {
        var eJ, sJ, nJ, WJ;
        const PJ = (null !== (eJ = null === (sJ = JJ[cJ]) || void 0 === sJ ? void 0 : sJ.sortPriority) && void 0 !== eJ ? eJ : 0) - (null !== (nJ = null === (WJ = JJ[ZJ]) || void 0 === WJ ? void 0 : WJ.sortPriority) && void 0 !== nJ ? nJ : 0);
        return 0 !== PJ ? PJ : ZJ.localeCompare(cJ)
      })) : []
    }
    const us = [{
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

    function Os(JJ) {
      for (const {
          threshold: ZJ,
          suffix: cJ
        }
        of us)
        if (JJ >= ZJ) {
          const eJ = JJ / ZJ;
          return eJ >= 100 ? `${Math.floor(eJ)}${cJ}` : eJ >= 10 ? `${eJ.toFixed(1).replace(/\.0$/,"")}${cJ}` : `${eJ.toFixed(2).replace(/\.?0+$/,"")}${cJ}`
        } return String(JJ)
    }
    var Ks = cJ(4317);
    const ls = {
        normal: "0.8em",
        big: "1em"
      },
      Ns = (0, eJ.memo)((function(JJ) {
        let {
          item: ZJ,
          amount: cJ = 0,
          size: eJ = "normal",
          tier: sJ = null
        } = JJ;
        return (0, hJ.jsx)("div", {
          className: nJ()("SmpSlot", `SmpSlot-${eJ}`),
          children: ZJ && (0, hJ.jsx)(as.b, {
            itemName: ZJ,
            amount: cJ > 1 ? cJ : 0,
            amountFontSize: ls[eJ],
            enchantmentTier: sJ
          })
        })
      }));

    function ys(JJ) {
      let {
        amount: ZJ,
        exact: cJ = !1,
        className: eJ
      } = JJ;
      return (0, hJ.jsxs)("span", {
        className: nJ()("SmpGold", eJ),
        children: [(0, hJ.jsx)("span", {
          className: "SmpCoin",
          children: (0, hJ.jsx)(as.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), cJ ? ZJ.toLocaleString("en-US") : Os(ZJ)]
      })
    }

    function Ds(JJ) {
      let {
        count: ZJ = 5,
        grid: cJ = !1
      } = JJ;
      return (0, hJ.jsx)("div", {
        className: cJ ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: ZJ
        }, ((JJ, ZJ) => (0, hJ.jsxs)("div", {
          className: nJ()(cJ ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, hJ.jsx)("div", {
            className: nJ()("SmpSlot", cJ ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, hJ.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, hJ.jsx)("b", {}), (0, hJ.jsx)("small", {})]
          }), (0, hJ.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, ZJ)))
      })
    }

    function Bs(JJ) {
      let {
        title: ZJ,
        children: cJ
      } = JJ;
      return (0, hJ.jsxs)("div", {
        className: "SmpEmpty",
        children: [(0, hJ.jsx)("b", {
          children: ZJ
        }), cJ && (0, hJ.jsx)("small", {
          children: cJ
        })]
      })
    }

    function rs(JJ) {
      let {
        entry: ZJ
      } = JJ;
      return (0, hJ.jsx)(Bs, {
        title: (0, hJ.jsx)(vs.b, {
          text: ZJ.item.customTitle
        }),
        children: (0, hJ.jsx)(vs.b, {
          text: ZJ.item.description
        })
      })
    }

    function ms(JJ) {
      return (0, hJ.jsx)(Ks.c, {
        ...JJ,
        className: nJ()("SmpChoice", JJ.className),
        reselectable: !0
      })
    }

    function fs() {
      return (0, hJ.jsx)("span", {
        className: "SmpLoader",
        children: (0, hJ.jsx)(LJ.d, {})
      })
    }

    function Xs(JJ) {
      let {
        value: ZJ,
        onChange: cJ,
        min: sJ = 1,
        max: nJ,
        step: WJ = 1,
        label: PJ
      } = JJ;
      const xJ = (0, eJ.useRef)(null),
        FJ = (0, eJ.useRef)(ZJ);
      FJ.current = ZJ;
      const [iJ, SJ] = (0, eJ.useState)(null), RJ = JJ => Math.max(sJ, Math.min(nJ, Math.floor(JJ))), CJ = JJ => {
        const ZJ = FJ.current,
          eJ = "function" === typeof WJ ? WJ(ZJ, JJ) : WJ,
          sJ = RJ(ZJ + eJ * JJ);
        FJ.current = sJ, cJ(sJ)
      };
      (0, eJ.useEffect)((() => {
        if (null === iJ) return;
        let JJ;
        const ZJ = () => {
            SJ(null)
          },
          cJ = setTimeout((() => {
            JJ = setInterval((() => {
              CJ(iJ);
              const JJ = FJ.current;
              (iJ > 0 ? JJ >= nJ : JJ <= sJ) && ZJ()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", ZJ), window.addEventListener("pointercancel", ZJ), window.addEventListener("blur", ZJ), () => {
          clearTimeout(cJ), clearInterval(JJ), window.removeEventListener("pointerup", ZJ), window.removeEventListener("pointercancel", ZJ), window.removeEventListener("blur", ZJ)
        }
      }), [iJ]), (0, eJ.useEffect)((() => {
        const JJ = xJ.current;
        JJ && document.activeElement !== JJ && JJ.value !== String(ZJ) && (JJ.value = String(ZJ))
      }), [ZJ]), (0, eJ.useEffect)((() => {
        const JJ = xJ.current;
        if (!JJ) return;
        const ZJ = () => {
          JJ.value = String(FJ.current)
        };
        return JJ.addEventListener("blur", ZJ), () => {
          JJ.removeEventListener("blur", ZJ)
        }
      }), []);
      const tJ = JJ => (0, hJ.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${JJ>0?"More":"Less"} ${PJ}`,
        disabled: JJ > 0 ? ZJ >= nJ : ZJ <= sJ,
        onPointerDown: ZJ => {
          0 === ZJ.button && (CJ(JJ), SJ(JJ))
        },
        onKeyDown: ZJ => {
          "Enter" !== ZJ.key && " " !== ZJ.key || CJ(JJ)
        },
        onContextMenu: JJ => {
          JJ.preventDefault()
        },
        children: JJ > 0 ? "+" : "\u2212"
      });
      return (0, hJ.jsxs)("div", {
        className: "SmpStepper",
        children: [tJ(-1), (0, hJ.jsx)(wJ.d, {
          className: "SmpStepperInput",
          domRef: xJ,
          defaultValue: String(ZJ),
          ariaLabel: PJ,
          type: "text",
          blurOnEnter: !0,
          onValueChange: JJ => {
            const ZJ = JJ.replace(/[^\d]/g, "");
            xJ.current && ZJ !== JJ && (xJ.current.value = ZJ), "" !== ZJ && cJ(RJ(Number(ZJ)))
          }
        }), tJ(1)]
      })
    }

    function Us(JJ) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, JJ))) - 1))
    }
    var Ts = cJ(35483),
      os = cJ(1266);
    const Jn = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    os.s, YJ.Wc.length;
    new Map;
    var Zn = cJ(4588);

    function cn(JJ, ZJ) {
      var cJ;
      return ZJ && (null === (cJ = JJ[ZJ]) || void 0 === cJ ? void 0 : cJ.smp) || null
    }

    function en(JJ, ZJ) {
      const cJ = [];
      for (const sJ of Ys(JJ)) {
        var eJ;
        const nJ = JJ[sJ];
        (null === (eJ = nJ.smp) || void 0 === eJ ? void 0 : eJ.kind) === ZJ && cJ.push({
          key: sJ,
          item: nJ,
          meta: nJ.smp
        })
      }
      return cJ
    }

    function sn(JJ, ZJ) {
      var cJ;
      return null !== (cJ = en(JJ, ZJ)[0]) && void 0 !== cJ ? cJ : null
    }
    const nn = "50% 0% 50% 0%",
      Wn = [{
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

    function Pn(JJ) {
      const ZJ = JJ - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: cJ,
          suffix: eJ
        }
        of Wn)
        if (ZJ >= cJ) return `${Math.floor(ZJ/cJ)}${eJ}`;
      return "<1s"
    }

    function xn(JJ) {
      const ZJ = JJ.map(bs.h),
        cJ = [];
      return ZJ.forEach(((JJ, eJ) => {
        const sJ = function(JJ) {
            const ZJ = JJ.match(/\d+/);
            return ZJ ? Number(ZJ[0]) : 0
          }(JJ),
          nJ = eJ === ZJ.length - 1;
        (nJ || 1 === sJ || 10 === sJ || 100 === sJ) && cJ.push({
          label: JJ,
          quantity: sJ,
          isAll: nJ
        })
      })), cJ
    }
    let Fn = null;

    function hn(JJ, ZJ) {
      const cJ = ZJ.trim().toLowerCase();
      if (!cJ) return [];
      const eJ = JJ => {
          if (JJ === cJ) return 0;
          if (JJ.startsWith(cJ)) return 1;
          const ZJ = JJ.indexOf(cJ);
          return -1 === ZJ ? -1 : 2 + ZJ
        },
        sJ = [];
      for (const PJ of JJ) {
        const JJ = [eJ(PJ.lowerLabel), eJ(PJ.lowerName)].filter((JJ => -1 !== JJ));
        JJ.length && sJ.push({
          item: PJ,
          rank: Math.min(...JJ)
        })
      }
      if (sJ.length > 0) return sJ.sort(((JJ, ZJ) => JJ.rank - ZJ.rank)).map((JJ => JJ.item));
      const nJ = [...cJ],
        WJ = JJ => {
          let ZJ = 0;
          for (const cJ of nJ) {
            if (ZJ = JJ.indexOf(cJ, ZJ), -1 === ZJ) return !1;
            ZJ++
          }
          return !0
        };
      return JJ.filter((JJ => WJ(JJ.lowerLabel) || WJ(JJ.lowerName)))
    }

    function Sn(JJ, ZJ) {
      var cJ;
      return null !== (cJ = null === JJ || void 0 === JJ ? void 0 : JJ[ZJ]) && void 0 !== cJ ? cJ : ZJ
    }

    function Rn(JJ, ZJ) {
      const cJ = JJ.userInput;
      return void 0 !== ZJ && "dropdown" === (null === cJ || void 0 === cJ ? void 0 : cJ.type) && cJ.dropdownOptions.map(bs.h).includes(ZJ) ? ZJ : function(JJ) {
        const ZJ = JJ.userInput;
        if ("dropdown" !== (null === ZJ || void 0 === ZJ ? void 0 : ZJ.type) || 0 === ZJ.dropdownOptions.length) return null;
        const cJ = ZJ.dropdownOptions.map(bs.h);
        return ZJ.initialValue && cJ.includes(ZJ.initialValue) ? ZJ.initialValue : cJ[cJ.length - 1]
      }(JJ)
    }

    function Cn(JJ) {
      return void 0 === JJ ? "" : JSON.stringify(JJ)
    }
    const tn = (0, eJ.createContext)(null);

    function gn() {
      return (0, eJ.useContext)(tn)
    }
    var pn = cJ(3874);
    const qn = (0, eJ.memo)((function(JJ) {
        let {
          name: ZJ,
          label: cJ,
          onPick: eJ
        } = JJ;
        return (0, hJ.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: cJ,
          onClick: () => {
            eJ(ZJ)
          },
          children: [(0, hJ.jsx)(Ns, {
            item: ZJ,
            size: "big"
          }), (0, hJ.jsx)("span", {
            children: cJ
          })]
        })
      })),
      jn = (0, eJ.memo)((function(JJ) {
        let {
          items: ZJ,
          query: cJ,
          onPick: sJ
        } = JJ;
        const {
          t: nJ
        } = (0, WJ.y)(), [PJ, xJ] = (0, eJ.useState)(new Set), FJ = (0, eJ.useMemo)((() => function(JJ) {
          const ZJ = new Map;
          for (const cJ of JJ) {
            let JJ = ZJ.get(cJ.category);
            JJ || (JJ = [], ZJ.set(cJ.category, JJ)), JJ.push(cJ)
          }
          return [...Jn, "other"].filter((JJ => ZJ.has(JJ))).map((JJ => ({
            category: JJ,
            items: ZJ.get(JJ)
          })))
        }(ZJ)), [ZJ]), iJ = (0, eJ.useMemo)((() => hn(ZJ, cJ).slice(0, 60)), [ZJ, cJ]);
        return cJ.trim() ? 0 === iJ.length ? (0, hJ.jsx)(Bs, {
          title: nJ("smpShop:noItemsFound", {
            query: cJ.trim()
          }),
          children: nJ("smpShop:tryShorterName")
        }) : (0, hJ.jsx)(pn.e, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: nn,
          observerUpdateDeps: [cJ],
          children: iJ.map((JJ => (0, hJ.jsx)(qn, {
            name: JJ.name,
            label: JJ.label,
            onPick: sJ
          }, JJ.name)))
        }) : (0, hJ.jsx)(hJ.Fragment, {
          children: FJ.map((JJ => {
            let {
              category: ZJ,
              items: cJ
            } = JJ;
            const eJ = PJ.has(ZJ) || cJ.length <= 48,
              WJ = eJ ? cJ : cJ.slice(0, 48);
            return (0, hJ.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, hJ.jsxs)("h4", {
                children: [nJ("other" === ZJ ? "smpShop:otherItems" : `creativeInventory:${ZJ}`), !eJ && (0, hJ.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    xJ(new Set([...PJ, ZJ]))
                  },
                  children: nJ("smpShop:showAll", {
                    count: cJ.length
                  })
                })]
              }), (0, hJ.jsx)(pn.e, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: nn,
                observerUpdateDeps: [eJ],
                children: WJ.map((JJ => (0, hJ.jsx)(qn, {
                  name: JJ.name,
                  label: JJ.label,
                  onPick: sJ
                }, JJ.name)))
              })]
            }, ZJ)
          }))
        })
      }));

    function In(JJ, ZJ) {
      const {
        searched: cJ,
        shown: sJ,
        searchFor: nJ,
        loading: WJ
      } = function(JJ, ZJ) {
        var cJ;
        const sJ = gn(),
          [nJ, WJ] = (0, eJ.useState)(void 0),
          PJ = (0, eJ.useRef)(void 0),
          xJ = (0, eJ.useRef)(0),
          FJ = (0, eJ.useRef)(void 0),
          iJ = null !== (cJ = null === JJ || void 0 === JJ ? void 0 : JJ.meta.item) && void 0 !== cJ ? cJ : null,
          hJ = !!JJ && sJ.isPending(JJ.key);
        (0, eJ.useEffect)((() => {
          if (!JJ || hJ || !ZJ || void 0 === nJ || nJ === iJ) return;
          const cJ = nJ === PJ.current && sJ.gaveUpAt(JJ.key) > xJ.current && FJ.current !== nJ;
          (nJ !== PJ.current || cJ) && sJ.act(JJ.key, null !== nJ && void 0 !== nJ ? nJ : "*", cJ) && (cJ && (FJ.current = nJ), PJ.current = nJ, xJ.current = Date.now())
        }), [JJ, hJ, ZJ, nJ, iJ, sJ]);
        const SJ = (0, eJ.useCallback)((JJ => {
            PJ.current = void 0, FJ.current = void 0, WJ(JJ)
          }), []),
          RJ = void 0 !== nJ && nJ !== iJ && (hJ || PJ.current !== nJ);
        return {
          searched: iJ,
          shown: RJ ? nJ : iJ,
          searchFor: SJ,
          loading: RJ || hJ || null !== iJ && !ZJ
        }
      }(JJ, ZJ), PJ = (0, eJ.useMemo)((() => function() {
        var JJ;
        let ZJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const sJ = `${(0,Zn.h)()}\x1f${ZJ.join("\x1e")}\x1f${cJ.join("\x1e")}\x1f${JSON.stringify(eJ)}`;
        if ((null === (JJ = Fn) || void 0 === JJ ? void 0 : JJ.key) === sJ) return Fn.items;
        const nJ = new Set(cJ),
          WJ = new Set,
          PJ = [],
          xJ = (JJ, ZJ) => {
            var cJ;
            if (!JJ || WJ.has(JJ) || nJ.has(JJ)) return;
            WJ.add(JJ);
            const sJ = null !== (cJ = eJ[JJ]) && void 0 !== cJ ? cJ : JJ;
            PJ.push({
              name: JJ,
              label: sJ,
              lowerLabel: sJ.toLowerCase(),
              lowerName: JJ.toLowerCase(),
              category: ZJ
            })
          };
        for (const iJ of (0, Ts.creativeItemIds)()) {
          var FJ;
          (0, Ts.itemIsDisabled)(iJ, !0, !0, !1) || (0, Ts.showOnlyInCreativeSearch)(iJ) || xJ((0, Zn.g)(iJ), null !== (FJ = (0, Ts.creativeCategoryOf)(iJ)) && void 0 !== FJ ? FJ : "other")
        }
        for (const iJ of ZJ) xJ(iJ, "other");
        return Fn = {
          key: sJ,
          items: PJ
        }, PJ
      }(null === JJ || void 0 === JJ ? void 0 : JJ.meta.extra, null === JJ || void 0 === JJ ? void 0 : JJ.meta.excluded, null === JJ || void 0 === JJ ? void 0 : JJ.meta.names)), [null === JJ || void 0 === JJ ? void 0 : JJ.meta.extra, null === JJ || void 0 === JJ ? void 0 : JJ.meta.excluded, null === JJ || void 0 === JJ ? void 0 : JJ.meta.names]), [xJ, FJ] = (0, eJ.useState)(""), [iJ, hJ] = (0, eJ.useState)(0), [SJ, RJ] = (0, eJ.useState)("recent"), CJ = (0, eJ.useCallback)((JJ => {
        FJ(""), hJ((JJ => JJ + 1)), nJ(JJ)
      }), [nJ]), tJ = "browse" === SJ || "" !== xJ.trim();
      return {
        searched: cJ,
        shown: sJ,
        searchFor: nJ,
        loading: WJ,
        catalogue: PJ,
        names: null === JJ || void 0 === JJ ? void 0 : JJ.meta.names,
        query: xJ,
        setQuery: FJ,
        searchBoxKey: iJ,
        pickItem: CJ,
        setView: RJ,
        browsing: tJ
      }
    }

    function wn(JJ) {
      let {
        browser: ZJ,
        children: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, WJ.y)(), sJ = gn();
      return (0, hJ.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, hJ.jsx)("div", {
          className: "SmpSearch",
          children: (0, hJ.jsx)(wJ.d, {
            className: "SmpSearchInput",
            placeholderText: eJ("smpShop:searchPlaceholder"),
            defaultValue: ZJ.query,
            onValueChange: JJ => {
              ZJ.setQuery(JJ), ZJ.searched && JJ.trim() && ZJ.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const JJ = hn(ZJ.catalogue, ZJ.query)[0];
              JJ ? ZJ.pickItem(JJ.name) : ZJ.query.trim() && sJ.notify(eJ("smpShop:noItemsFound", {
                query: ZJ.query.trim()
              }))
            }
          }, ZJ.searchBoxKey)
        }), cJ]
      })
    }

    function Ln(JJ) {
      let {
        browser: ZJ,
        recentLabel: cJ,
        children: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, WJ.y)();
      return (0, hJ.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, hJ.jsx)(ms, {
          options: [{
            value: "recent",
            label: cJ
          }, {
            value: "browse",
            label: sJ("smpShop:browseItems")
          }],
          value: ZJ.browsing ? "browse" : "recent",
          onChange: ZJ.setView,
          ariaLabel: sJ("smpShop:show")
        }), !ZJ.browsing && eJ]
      })
    }

    function An(JJ) {
      let {
        item: ZJ,
        names: cJ,
        summary: eJ,
        onBack: sJ,
        children: nJ
      } = JJ;
      const {
        t: PJ
      } = (0, WJ.y)();
      return (0, hJ.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, hJ.jsx)(FJ.c, {
          className: "SmpBackButton",
          onClick: sJ,
          children: PJ("general:back")
        }), (0, hJ.jsx)(Ns, {
          item: ZJ,
          size: "big"
        }), (0, hJ.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, hJ.jsx)("b", {
            children: Sn(cJ, ZJ)
          }), eJ && (0, hJ.jsx)("small", {
            children: eJ
          })]
        }), nJ]
      })
    }

    function bn(JJ) {
      let {
        browser: ZJ,
        className: cJ,
        action: eJ,
        above: sJ,
        list: WJ,
        summary: PJ,
        recentLabel: xJ,
        listControls: FJ,
        onBack: iJ
      } = JJ;
      return (0, hJ.jsxs)("div", {
        className: nJ()("SmpScreen", cJ),
        children: [(0, hJ.jsx)(wn, {
          browser: ZJ,
          children: eJ
        }), ZJ.shown && (0, hJ.jsx)(An, {
          item: ZJ.shown,
          names: ZJ.names,
          summary: !ZJ.loading && PJ,
          onBack: () => {
            null === iJ || void 0 === iJ || iJ(), ZJ.searchFor(null)
          },
          children: FJ
        }), sJ, ZJ.shown ? WJ : (0, hJ.jsxs)(hJ.Fragment, {
          children: [(0, hJ.jsx)(Ln, {
            browser: ZJ,
            recentLabel: xJ,
            children: FJ
          }), ZJ.browsing ? (0, hJ.jsx)(jn, {
            items: ZJ.catalogue,
            query: ZJ.query,
            onPick: ZJ.pickItem
          }) : WJ]
        })]
      })
    }

    function En(JJ, ZJ) {
      const cJ = JJ.map((JJ => {
        let {
          meta: ZJ
        } = JJ;
        return ZJ.pricePerItem
      }));
      return "min" === ZJ ? Math.min(...cJ) : Math.max(...cJ)
    }
    var Hn = cJ(7652);
    const an = (0, eJ.memo)((function(JJ) {
      var ZJ;
      const {
        t: cJ
      } = (0, WJ.y)(), eJ = null === JJ.seller, sJ = JJ.quantity * JJ.pricePerItem;
      return (0, hJ.jsxs)("div", {
        className: JJ.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, hJ.jsx)(Ns, {
          item: JJ.item,
          amount: JJ.quantity,
          size: JJ.grid ? "big" : "normal",
          tier: JJ.tier
        }), (0, hJ.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, hJ.jsx)("b", {
            children: (0, hJ.jsx)(vs.b, {
              text: null !== (ZJ = JJ.title) && void 0 !== ZJ ? ZJ : `${JJ.quantity}x ${JJ.item}`
            })
          }), (0, hJ.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, hJ.jsx)("span", {
              children: eJ ? cJ("smpShop:you") : (0, hJ.jsx)(vs.b, {
                text: [{
                  entityName: JJ.seller
                }]
              })
            }), (0, hJ.jsx)("span", {
              children: cJ("smpShop:timeLeft", {
                time: Pn(JJ.expiresAt)
              })
            })]
          })]
        }), (0, hJ.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, hJ.jsx)(ys, {
            amount: JJ.pricePerItem
          }), (0, hJ.jsx)("small", {
            children: cJ("smpShop:each")
          })]
        }), (0, hJ.jsx)(FJ.e, {
          className: "SmpBuyButton",
          disabled: eJ || !JJ.canAfford && !JJ.busy,
          loading: JJ.busy,
          onClick: () => {
            JJ.onBuy(JJ.itemKey)
          },
          children: eJ ? cJ("smpShop:yours") : (0, hJ.jsx)(ys, {
            amount: sJ
          })
        })]
      })
    }));

    function vn(JJ) {
      let {
        view: ZJ,
        onChange: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, WJ.y)();
      return (0, hJ.jsx)(Ks.c, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: eJ("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, hJ.jsx)(PJ.e, {
            name: "list"
          }),
          ariaLabel: eJ("smpShop:listView")
        }, {
          value: "grid",
          label: (0, hJ.jsx)(PJ.e, {
            name: "grid-2"
          }),
          ariaLabel: eJ("smpShop:gridView")
        }],
        value: ZJ,
        onChange: cJ
      })
    }

    function zn(JJ) {
      let {
        entries: ZJ,
        view: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, WJ.y)(), sJ = gn(), nJ = "grid" === cJ;
      return (0, hJ.jsxs)(hJ.Fragment, {
        children: [!nJ && (0, hJ.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, hJ.jsx)("span", {}), (0, hJ.jsx)("span", {
            children: eJ("smpShop:columnItem")
          }), (0, hJ.jsx)("span", {
            children: eJ("smpShop:columnPriceEach")
          }), (0, hJ.jsx)("span", {
            children: eJ("smpShop:columnTotal")
          })]
        }), (0, hJ.jsx)(pn.e, {
          lazyLoadedClassName: nJ ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: nn,
          observerUpdateDeps: [ZJ.length],
          children: ZJ.map((JJ => {
            var ZJ, cJ;
            let {
              key: eJ,
              item: WJ,
              meta: PJ
            } = JJ;
            const xJ = PJ.quantity * PJ.pricePerItem;
            return (0, hJ.jsx)(an, {
              itemKey: eJ,
              item: PJ.item,
              title: WJ.customTitle,
              quantity: PJ.quantity,
              pricePerItem: PJ.pricePerItem,
              seller: PJ.seller,
              expiresAt: PJ.expiresAt,
              tier: null !== (ZJ = null === (cJ = WJ.enchant) || void 0 === cJ ? void 0 : cJ.tier) && void 0 !== ZJ ? ZJ : null,
              busy: sJ.isPending(eJ) || null !== PJ.seller && !1 === WJ.canBuy,
              canAfford: sJ.canAfford(WJ, xJ),
              grid: nJ,
              onBuy: sJ.act
            }, eJ)
          }))
        }, cJ)]
      })
    }
    const Qn = [1, 10, 100],
      Vn = [1, 10, 100, 999];

    function Gn(JJ) {
      var ZJ, cJ, sJ, xJ, iJ, SJ, RJ, CJ, tJ, gJ;
      const {
        t: pJ
      } = (0, WJ.y)(), qJ = gn(), {
        creator: jJ,
        mode: IJ
      } = JJ, [LJ, AJ] = (0, eJ.useState)(null !== (ZJ = null === jJ || void 0 === jJ ? void 0 : jJ.meta.item) && void 0 !== ZJ ? ZJ : null), [bJ, EJ] = (0, eJ.useState)(1), [HJ, aJ] = (0, eJ.useState)(0), [vJ, zJ] = (0, eJ.useState)(""), [QJ, VJ] = (0, eJ.useState)(0), GJ = (0, eJ.useRef)(LJ), kJ = (0, eJ.useRef)(!1), [dJ, MJ] = (0, eJ.useState)(!1), YJ = null !== (cJ = null === jJ || void 0 === jJ ? void 0 : jJ.meta.item) && void 0 !== cJ ? cJ : null, uJ = null !== (sJ = null === jJ || void 0 === jJ ? void 0 : jJ.meta.owned) && void 0 !== sJ ? sJ : 0;
      (0, eJ.useEffect)((() => {
        JJ.searching || null === YJ || YJ === GJ.current || (GJ.current = YJ, kJ.current = !1, AJ(YJ), aJ(0), EJ("list" === IJ ? Math.max(1, uJ) : 1))
      }), [YJ, JJ.searching]);
      const OJ = !!jJ && !!LJ && jJ.meta.item === LJ,
        KJ = OJ ? jJ.meta.owned : null !== (xJ = null === (iJ = JJ.inventory) || void 0 === iJ || null === (SJ = iJ.find((JJ => JJ.item === LJ))) || void 0 === SJ ? void 0 : SJ.quantity) && void 0 !== xJ ? xJ : 0,
        lJ = "list" === IJ ? Math.max(1, KJ) : 45954,
        NJ = null !== (RJ = JJ.prices[0]) && void 0 !== RJ ? RJ : null,
        yJ = JJ.prices.length ? Math.round(JJ.prices.reduce(((JJ, ZJ) => JJ + ZJ), 0) / JJ.prices.length) : null,
        DJ = null === (CJ = JJ.inventory) || void 0 === CJ || null === (tJ = CJ.find((JJ => JJ.item === LJ))) || void 0 === tJ ? void 0 : tJ.sellPrice;
      (0, eJ.useEffect)((() => {
        var JJ;
        OJ && (EJ((JJ => "list" === IJ ? Math.min(Math.max(1, JJ), Math.max(1, KJ)) : JJ)), kJ.current || aJ(null !== (JJ = null !== NJ && void 0 !== NJ ? NJ : yJ) && void 0 !== JJ ? JJ : Math.max(1, null !== DJ && void 0 !== DJ ? DJ : 1)))
      }), [OJ, KJ, LJ, NJ, yJ]);
      const BJ = JJ => {
          kJ.current = !0, aJ(JJ)
        },
        rJ = ZJ => {
          var cJ, eJ, sJ;
          GJ.current = ZJ, kJ.current = !1, MJ(!1), zJ(""), VJ((JJ => JJ + 1)), AJ(ZJ), aJ(0), EJ("list" === IJ && null !== (cJ = null === (eJ = JJ.inventory) || void 0 === eJ || null === (sJ = eJ.find((JJ => JJ.item === ZJ))) || void 0 === sJ ? void 0 : sJ.quantity) && void 0 !== cJ ? cJ : 1), (null === jJ || void 0 === jJ ? void 0 : jJ.meta.item) !== ZJ && JJ.onPickItem(ZJ)
        },
        mJ = bJ * HJ,
        fJ = "list" === IJ && null !== jJ && void 0 !== jJ && jJ.meta.fee ? function(JJ, ZJ) {
          const cJ = Math.max(0, ZJ - JJ.taxFreeAllowance);
          return Math.ceil(Math.round(cJ * JJ.rate * 1e6) / 1e6)
        }(jJ.meta.fee, mJ) : 0,
        XJ = !!jJ && qJ.isPending(jJ.key),
        UJ = OJ && !JJ.searching && bJ >= 1 && HJ >= 1 && ("order" === IJ || KJ >= bJ) && !XJ,
        TJ = !!LJ && !OJ && !JJ.searching && bJ >= 1 && HJ >= 1,
        oJ = () => {
          UJ ? qJ.act(jJ.key, `${bJ}|${HJ}`) : TJ && (JJ.onPickItem(LJ), MJ(!0))
        };
      (0, eJ.useEffect)((() => {
        dJ && OJ && !JJ.searching && (MJ(!1), oJ())
      }), [dJ, OJ, JJ.searching]);
      const JZ = !!LJ && !OJ && (JJ.searching || dJ),
        ZZ = LJ ? Sn(JJ.names, LJ) : "",
        cZ = (0, eJ.useMemo)((() => hn(JJ.catalogue, vJ).slice(0, 8)), [JJ.catalogue, vJ]),
        eZ = ("list" === IJ ? Qn.filter((JJ => JJ < KJ)) : Vn).map((JJ => ({
          value: JJ,
          label: String(JJ)
        })));
      "list" === IJ && KJ > 0 && eZ.push({
        value: KJ,
        label: pJ("smpShop:all", {
          count: KJ
        })
      });
      const sZ = [];
      return null !== NJ && (NJ > 1 && sZ.push({
        value: NJ - 1,
        label: pJ("smpShop:undercut", {
          price: Os(NJ - 1)
        })
      }), sZ.push({
        value: NJ,
        label: pJ("smpShop:lowest", {
          price: Os(NJ)
        })
      })), null !== yJ && yJ !== NJ && sZ.push({
        value: yJ,
        label: pJ("smpShop:average", {
          price: Os(yJ)
        })
      }), (0, hJ.jsxs)("div", {
        className: "SmpTradeForm",
        children: [(0, hJ.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, hJ.jsx)("b", {
            children: pJ("list" === IJ ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, hJ.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": pJ("smpShop:close"),
            onClick: JJ.onClose,
            children: (0, hJ.jsx)(PJ.e, {
              name: "xmark"
            })
          })]
        }), "list" === IJ && (0, hJ.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (gJ = JJ.inventory) && void 0 !== gJ && gJ.length ? JJ.inventory.map((JJ => {
            let {
              item: ZJ,
              quantity: cJ
            } = JJ;
            return (0, hJ.jsx)("button", {
              type: "button",
              title: ZJ,
              className: nJ()("SmpPickerSlot", {
                SmpPickerSlotOn: ZJ === LJ
              }),
              onClick: () => {
                rJ(ZJ)
              },
              children: (0, hJ.jsx)(Ns, {
                item: ZJ,
                amount: cJ
              })
            }, ZJ)
          })) : (0, hJ.jsx)("span", {
            className: "SmpMuted",
            children: pJ("smpShop:nothingToList")
          })
        }), ("list" === IJ || !LJ) && (0, hJ.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, hJ.jsx)(wJ.d, {
            className: "SmpSearchInput",
            placeholderText: pJ("list" === IJ ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: vJ,
            onValueChange: zJ,
            blurOnEnter: !0,
            onEnter: () => {
              cZ[0] && rJ(cZ[0].name)
            }
          }, QJ), cZ.length > 0 && (0, hJ.jsx)("div", {
            className: "SmpPicker",
            children: cZ.map((JJ => {
              let {
                name: ZJ
              } = JJ;
              return (0, hJ.jsx)("button", {
                type: "button",
                title: ZJ,
                className: nJ()("SmpPickerSlot", {
                  SmpPickerSlotOn: ZJ === LJ
                }),
                onClick: () => {
                  rJ(ZJ)
                },
                children: (0, hJ.jsx)(Ns, {
                  item: ZJ
                })
              }, ZJ)
            }))
          })]
        }), LJ && (0, hJ.jsxs)(hJ.Fragment, {
          children: [(0, hJ.jsxs)("div", {
            className: "SmpPickedName",
            children: [ZZ, JZ && (0, hJ.jsx)(fs, {})]
          }), (0, hJ.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, hJ.jsxs)("div", {
              className: "SmpField",
              children: [(0, hJ.jsxs)("span", {
                children: [pJ("smpShop:quantity"), "list" === IJ && OJ && (0, hJ.jsx)("small", {
                  children: pJ("smpShop:youHave", {
                    count: KJ
                  })
                })]
              }), (0, hJ.jsx)(Xs, {
                value: bJ,
                onChange: EJ,
                max: lJ,
                label: pJ("smpShop:quantity")
              }), (0, hJ.jsx)(ms, {
                options: eZ,
                value: bJ,
                onChange: EJ,
                ariaLabel: pJ("smpShop:quantity")
              })]
            }), (0, hJ.jsxs)("div", {
              className: "SmpField",
              children: [(0, hJ.jsx)("span", {
                children: pJ("smpShop:pricePerItem")
              }), (0, hJ.jsx)(Xs, {
                value: Math.max(1, HJ),
                onChange: BJ,
                max: 9999999,
                step: Us,
                label: pJ("smpShop:pricePerItem")
              }), (0, hJ.jsx)(ms, {
                options: sZ,
                value: HJ,
                onChange: BJ,
                ariaLabel: pJ("smpShop:pricePerItem")
              })]
            })]
          }), "list" === IJ && (0, hJ.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, hJ.jsxs)("span", {
              children: [pJ("smpShop:youGet"), " ", (0, hJ.jsx)(ys, {
                amount: Math.max(0, mJ - fJ),
                exact: !0
              })]
            }), (0, hJ.jsx)("small", {
              children: fJ > 0 ? pJ("smpShop:listingFee", {
                fee: fJ.toLocaleString("en-US")
              }) : pJ("smpShop:listingRules")
            })]
          }), (0, hJ.jsx)(FJ.u, {
            className: "SmpSubmit",
            disabled: !UJ && !TJ && !XJ,
            loading: XJ || JZ || OJ && JJ.searching,
            onClick: oJ,
            children: "list" === IJ ? pJ("smpShop:listButton", {
              count: bJ,
              item: ZZ
            }) : (0, hJ.jsxs)(hJ.Fragment, {
              children: [pJ("smpShop:orderButton", {
                count: bJ,
                item: ZZ
              }), " ", HJ >= 1 && (0, hJ.jsx)(ys, {
                amount: mJ
              })]
            })
          })]
        })]
      })
    }

    function kn() {
      var JJ;
      const {
        t: ZJ
      } = (0, WJ.y)(), cJ = gn(), sJ = null === (JJ = cJ.shopInfo[cJ.categoryKey]) || void 0 === JJ ? void 0 : JJ.items, nJ = sn(sJ, "search"), PJ = sn(sJ, "creator"), xJ = en(sJ, "enchantedCreator"), iJ = en(sJ, "listing"), SJ = sn(sJ, "empty"), RJ = In(nJ, iJ.length > 0 || null !== SJ), {
        searched: CJ,
        shown: tJ,
        loading: gJ
      } = RJ, [pJ, qJ] = (0, eJ.useState)(!1), [jJ, IJ] = function() {
        const [JJ, ZJ] = (0, Hn.d)("smpMarketView", "list");
        return ["grid" === JJ ? "grid" : "list", ZJ]
      }(), wJ = "grid" === jJ, LJ = (0, eJ.useMemo)((() => iJ.filter((JJ => {
        let {
          meta: ZJ
        } = JJ;
        return null !== ZJ.seller && ZJ.item === CJ
      })).map((JJ => {
        let {
          meta: ZJ
        } = JJ;
        return ZJ.pricePerItem
      })).sort(((JJ, ZJ) => JJ - ZJ))), [iJ, CJ]), AJ = (0, eJ.useMemo)((() => {
        const JJ = new Set(RJ.catalogue.map((JJ => {
          let {
            name: ZJ
          } = JJ;
          return ZJ
        })));
        return function(JJ) {
          for (const ZJ in JJ)
            if ("sell" === JJ[ZJ].smp) return en(JJ[ZJ].items, "sell").filter((JJ => {
              let {
                item: ZJ
              } = JJ;
              return !ZJ.enchant
            })).map((JJ => {
              let {
                meta: ZJ
              } = JJ;
              return {
                item: ZJ.item,
                quantity: ZJ.quantity,
                sellPrice: ZJ.pricePerItem
              }
            }));
          return []
        }(cJ.shopInfo).filter((ZJ => {
          let {
            item: cJ
          } = ZJ;
          return JJ.has(cJ)
        }))
      }), [cJ.shopInfo, RJ.catalogue]);
      return (0, hJ.jsx)(bn, {
        browser: RJ,
        className: "SmpMarketTab",
        recentLabel: ZJ("smpShop:recentlyListed"),
        action: (0, hJ.jsx)(FJ.u, {
          className: "SmpSellButton",
          onClick: () => {
            qJ((JJ => !JJ))
          },
          children: ZJ("smpShop:sell")
        }),
        above: pJ && (0, hJ.jsxs)(hJ.Fragment, {
          children: [(0, hJ.jsx)(Gn, {
            mode: "list",
            creator: PJ,
            inventory: AJ,
            catalogue: RJ.catalogue,
            names: RJ.names,
            searching: gJ,
            prices: LJ,
            onPickItem: RJ.searchFor,
            onClose: () => {
              qJ(!1)
            }
          }), xJ.length > 0 && (0, hJ.jsx)(dn, {
            entries: xJ
          })]
        }),
        listControls: (0, hJ.jsx)(vn, {
          view: jJ,
          onChange: IJ
        }),
        summary: tJ && (iJ.length > 0 ? ZJ(1 === iJ.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: iJ.length,
          price: Os(En(iJ, "min"))
        }) : ZJ("smpShop:noOneSelling", {
          item: Sn(RJ.names, tJ)
        })),
        list: gJ ? (0, hJ.jsx)(Ds, {
          grid: wJ
        }) : iJ.length > 0 ? (0, hJ.jsx)(zn, {
          entries: iJ,
          view: jJ
        }) : SJ ? (0, hJ.jsx)(rs, {
          entry: SJ
        }) : (0, hJ.jsx)(Ds, {
          count: 3,
          grid: wJ
        })
      })
    }

    function dn(JJ) {
      let {
        entries: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, WJ.y)(), sJ = gn(), [nJ, PJ] = (0, eJ.useState)({});
      return (0, hJ.jsx)("div", {
        className: "SmpList",
        children: ZJ.map((JJ => {
          var ZJ, eJ, WJ;
          let {
            key: xJ,
            item: iJ,
            meta: SJ
          } = JJ;
          const RJ = null !== (ZJ = nJ[xJ]) && void 0 !== ZJ ? ZJ : 1;
          return (0, hJ.jsxs)("div", {
            className: "SmpRow",
            children: [(0, hJ.jsx)(Ns, {
              item: SJ.item,
              amount: SJ.quantity,
              tier: null !== (eJ = null === (WJ = iJ.enchant) || void 0 === WJ ? void 0 : WJ.tier) && void 0 !== eJ ? eJ : null
            }), (0, hJ.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, hJ.jsx)("b", {
                children: (0, hJ.jsx)(vs.b, {
                  text: iJ.customTitle
                })
              }), (0, hJ.jsx)("small", {
                children: cJ("smpShop:enchantedListing")
              })]
            }), (0, hJ.jsx)(Xs, {
              value: RJ,
              onChange: JJ => {
                PJ({
                  ...nJ,
                  [xJ]: JJ
                })
              },
              max: 9999999,
              step: Us,
              label: cJ("smpShop:pricePerItem")
            }), (0, hJ.jsxs)(FJ.u, {
              loading: sJ.isPending(xJ),
              onClick: () => {
                sJ.act(xJ, String(RJ))
              },
              children: [cJ("smpShop:list"), " ", (0, hJ.jsx)(ys, {
                amount: RJ
              })]
            })]
          }, xJ)
        }))
      })
    }
    const Mn = (0, eJ.memo)((function(JJ) {
      let {
        itemKey: ZJ,
        item: cJ,
        quantity: eJ,
        pricePerItem: sJ,
        tier: WJ,
        selected: PJ,
        onSelect: xJ
      } = JJ;
      return (0, hJ.jsxs)("button", {
        type: "button",
        className: nJ()("SmpInventorySlot", {
          SmpInventorySlotOn: PJ
        }),
        title: cJ,
        onClick: () => {
          xJ(ZJ)
        },
        children: [(0, hJ.jsx)(Ns, {
          item: cJ,
          amount: eJ,
          tier: WJ
        }), (0, hJ.jsx)(ys, {
          amount: sJ
        })]
      })
    }));

    function Yn() {
      var JJ;
      const {
        t: ZJ
      } = (0, WJ.y)(), cJ = gn(), sJ = null === (JJ = cJ.shopInfo[cJ.categoryKey]) || void 0 === JJ ? void 0 : JJ.items, PJ = en(sJ, "sell"), xJ = sn(sJ, "empty"), [FJ, iJ] = (0, eJ.useState)(null), [SJ, RJ] = (0, eJ.useState)({}), CJ = PJ.find((JJ => {
        let {
          key: ZJ
        } = JJ;
        return ZJ === FJ
      }));
      return 0 === PJ.length ? (0, hJ.jsx)("div", {
        className: "SmpScreen",
        children: (0, hJ.jsx)(Bs, {
          title: xJ ? (0, hJ.jsx)(vs.b, {
            text: xJ.item.customTitle
          }) : ZJ("smpShop:nothingToSell"),
          children: xJ && (0, hJ.jsx)(vs.b, {
            text: xJ.item.description
          })
        })
      }) : (0, hJ.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, hJ.jsx)("div", {
          className: "SmpInventoryGrid",
          children: PJ.map((JJ => {
            var ZJ, cJ;
            let {
              key: eJ,
              item: sJ,
              meta: nJ
            } = JJ;
            return (0, hJ.jsx)(Mn, {
              itemKey: eJ,
              item: nJ.item,
              quantity: nJ.quantity,
              pricePerItem: nJ.pricePerItem,
              tier: null !== (ZJ = null === (cJ = sJ.enchant) || void 0 === cJ ? void 0 : cJ.tier) && void 0 !== ZJ ? ZJ : null,
              selected: eJ === FJ,
              onSelect: iJ
            }, eJ)
          }))
        }), (0, hJ.jsx)("div", {
          className: nJ()("SmpSellBar", {
            SmpSellBarIdle: !CJ
          }),
          children: CJ ? (0, hJ.jsx)(un, {
            entry: CJ,
            choice: Rn(CJ.item, SJ[CJ.key]),
            onChoose: JJ => {
              RJ({
                ...SJ,
                [CJ.key]: JJ
              })
            }
          }) : (0, hJ.jsx)("span", {
            className: "SmpMuted",
            children: ZJ("smpShop:tapToSell")
          })
        })]
      })
    }

    function un(JJ) {
      var ZJ, cJ, eJ, sJ;
      let {
        entry: nJ,
        choice: PJ,
        onChoose: xJ
      } = JJ;
      const {
        t: iJ
      } = (0, WJ.y)(), SJ = gn(), {
        key: RJ,
        item: CJ,
        meta: tJ
      } = nJ, gJ = xn("dropdown" === (null === (ZJ = CJ.userInput) || void 0 === ZJ ? void 0 : ZJ.type) ? CJ.userInput.dropdownOptions : []), pJ = null === PJ ? 0 : -(0, bs.e)(CJ, PJ);
      return (0, hJ.jsxs)(hJ.Fragment, {
        children: [(0, hJ.jsx)(Ns, {
          item: tJ.item,
          amount: tJ.quantity,
          tier: null !== (cJ = null === (eJ = CJ.enchant) || void 0 === eJ ? void 0 : eJ.tier) && void 0 !== cJ ? cJ : null
        }), (0, hJ.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, hJ.jsx)("b", {
            children: (0, hJ.jsx)(vs.b, {
              text: null !== (sJ = CJ.customTitle) && void 0 !== sJ ? sJ : tJ.item
            })
          }), (0, hJ.jsx)("small", {
            children: iJ("smpShop:sellEach", {
              count: tJ.quantity
            })
          })]
        }), (0, hJ.jsx)(ms, {
          options: gJ.map((JJ => {
            let {
              label: ZJ,
              quantity: cJ,
              isAll: eJ
            } = JJ;
            return {
              value: ZJ,
              label: eJ ? iJ("smpShop:all", {
                count: cJ
              }) : String(cJ)
            }
          })),
          value: PJ,
          onChange: xJ,
          ariaLabel: iJ("smpShop:quantity")
        }), (0, hJ.jsxs)(FJ.u, {
          loading: SJ.isPending(RJ),
          disabled: null === PJ,
          onClick: () => {
            SJ.act(RJ, PJ)
          },
          children: [iJ("smpShop:sellButton"), " ", (0, hJ.jsx)(ys, {
            amount: pJ
          })]
        })]
      })
    }

    function On() {
      var JJ;
      const {
        t: ZJ
      } = (0, WJ.y)(), cJ = gn(), eJ = null === (JJ = cJ.shopInfo[cJ.categoryKey]) || void 0 === JJ ? void 0 : JJ.items, sJ = en(eJ, "collect"), nJ = en(eJ, "myListing"), PJ = (JJ, ZJ) => cJ.isPending(JJ) || !1 === ZJ.canBuy;
      return (0, hJ.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, hJ.jsx)("h3", {
          className: "SmpSectionTitle",
          children: ZJ("smpShop:readyToCollect")
        }), sJ.length > 0 ? (0, hJ.jsx)("div", {
          className: "SmpList",
          children: sJ.map((JJ => {
            var eJ, sJ;
            let {
              key: nJ,
              item: WJ,
              meta: xJ
            } = JJ;
            return (0, hJ.jsxs)("div", {
              className: "SmpRow",
              children: [(0, hJ.jsx)(Ns, {
                item: "sold" === xJ.type ? "Gold Coin" : xJ.item,
                amount: "sold" === xJ.type ? 0 : xJ.quantity,
                tier: null !== (eJ = null === (sJ = WJ.enchant) || void 0 === sJ ? void 0 : sJ.tier) && void 0 !== eJ ? eJ : null
              }), (0, hJ.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, hJ.jsx)("b", {
                  children: (0, hJ.jsx)(vs.b, {
                    text: WJ.customTitle
                  })
                }), (0, hJ.jsx)("small", {
                  children: (0, hJ.jsx)(vs.b, {
                    text: WJ.description
                  })
                })]
              }), (0, hJ.jsx)(FJ.o, {
                loading: PJ(nJ, WJ),
                onClick: () => {
                  cJ.act(nJ)
                },
                children: ZJ("smpShop:collect")
              })]
            }, nJ)
          }))
        }) : (0, hJ.jsx)(Bs, {
          title: ZJ("smpShop:nothingToCollect"),
          children: ZJ("smpShop:nothingToCollectHint")
        }), (0, hJ.jsx)("h3", {
          className: "SmpSectionTitle",
          children: ZJ("smpShop:activeListings", {
            count: nJ.length
          })
        }), nJ.length > 0 ? (0, hJ.jsx)("div", {
          className: "SmpList",
          children: nJ.map((JJ => {
            var eJ, sJ;
            let {
              key: nJ,
              item: WJ,
              meta: xJ
            } = JJ;
            return (0, hJ.jsxs)("div", {
              className: "SmpRow",
              children: [(0, hJ.jsx)(Ns, {
                item: xJ.item,
                amount: xJ.quantity,
                tier: null !== (eJ = null === (sJ = WJ.enchant) || void 0 === sJ ? void 0 : sJ.tier) && void 0 !== eJ ? eJ : null
              }), (0, hJ.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, hJ.jsx)("b", {
                  children: (0, hJ.jsx)(vs.b, {
                    text: WJ.customTitle
                  })
                }), (0, hJ.jsx)("small", {
                  children: ZJ("smpShop:timeLeft", {
                    time: Pn(xJ.expiresAt)
                  })
                })]
              }), (0, hJ.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, hJ.jsx)(ys, {
                  amount: xJ.pricePerItem
                }), (0, hJ.jsx)("small", {
                  children: ZJ("smpShop:each")
                })]
              }), (0, hJ.jsx)(FJ.Q, {
                loading: PJ(nJ, WJ),
                onClick: () => {
                  cJ.act(nJ)
                },
                children: ZJ("smpShop:cancel")
              })]
            }, nJ)
          }))
        }) : (0, hJ.jsx)(Bs, {
          title: ZJ("smpShop:noActiveListings"),
          children: ZJ("smpShop:noActiveListingsHint")
        })]
      })
    }

    function Kn(JJ) {
      let {
        done: ZJ,
        of: cJ
      } = JJ;
      return (0, hJ.jsx)("span", {
        className: "SmpProgress",
        children: (0, hJ.jsx)("i", {
          style: {
            width: `${Math.min(100,ZJ/Math.max(1,cJ)*100)}%`
          }
        })
      })
    }

    function Nn(JJ) {
      var ZJ, cJ, eJ;
      let {
        entry: sJ,
        choice: nJ,
        onChoose: PJ
      } = JJ;
      const {
        t: xJ
      } = (0, WJ.y)(), iJ = gn(), {
        key: SJ,
        item: RJ,
        meta: CJ
      } = sJ, tJ = "dropdown" === (null === (ZJ = RJ.userInput) || void 0 === ZJ ? void 0 : ZJ.type) ? RJ.userInput.dropdownOptions : [], gJ = !0 === CJ.processing, pJ = null !== CJ.creator && (CJ.owned > 0 || gJ), qJ = pJ && CJ.owned > 0 ? xn(tJ) : [], jJ = null === nJ ? 0 : null !== (cJ = null === (eJ = qJ.find((JJ => JJ.label === nJ))) || void 0 === eJ ? void 0 : eJ.quantity) && void 0 !== cJ ? cJ : 0;
      return (0, hJ.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, hJ.jsx)(Ns, {
          item: CJ.item
        }), (0, hJ.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, hJ.jsx)("b", {
            children: (0, hJ.jsx)(vs.b, {
              text: RJ.customTitle
            })
          }), (0, hJ.jsxs)("small", {
            children: [(0, hJ.jsx)(ys, {
              amount: CJ.pricePerItem
            }), " ", xJ("smpShop:each"), " \xb7", " ", null === CJ.creator ? xJ("smpShop:you") : (0, hJ.jsx)(vs.b, {
              text: [{
                entityName: CJ.creator
              }]
            })]
          }), (0, hJ.jsx)(Kn, {
            done: CJ.delivered,
            of: CJ.wanted
          })]
        }), pJ ? (0, hJ.jsxs)(hJ.Fragment, {
          children: [(0, hJ.jsx)(ms, {
            options: qJ.map((JJ => {
              let {
                label: ZJ,
                quantity: cJ,
                isAll: eJ
              } = JJ;
              return {
                value: ZJ,
                label: eJ ? xJ("smpShop:max", {
                  count: cJ
                }) : String(cJ)
              }
            })),
            value: nJ,
            onChange: PJ,
            ariaLabel: xJ("smpShop:quantity")
          }), (0, hJ.jsxs)(FJ.u, {
            loading: iJ.isPending(SJ) || gJ,
            disabled: null === nJ,
            onClick: () => {
              iJ.act(SJ, nJ)
            },
            children: [xJ("smpShop:deliver"), " ", (0, hJ.jsx)(ys, {
              amount: jJ * CJ.pricePerItem
            })]
          })]
        }) : (0, hJ.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === CJ.creator ? xJ("smpShop:yourOrder") : xJ("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function yn() {
      var JJ;
      const {
        t: ZJ
      } = (0, WJ.y)(), cJ = gn(), sJ = null === (JJ = cJ.shopInfo[cJ.categoryKey]) || void 0 === JJ ? void 0 : JJ.items, nJ = sn(sJ, "search"), PJ = sn(sJ, "creator"), xJ = en(sJ, "order"), iJ = sn(sJ, "empty"), SJ = In(nJ, xJ.length > 0 || null !== iJ), [RJ, CJ] = (0, eJ.useState)(!1), [tJ, gJ] = (0, eJ.useState)({});
      return (0, hJ.jsx)(bn, {
        browser: SJ,
        recentLabel: ZJ("smpShop:recentOrders"),
        action: (0, hJ.jsx)(FJ.u, {
          onClick: () => {
            CJ((JJ => !JJ))
          },
          children: ZJ("smpShop:createOrder")
        }),
        above: RJ && (0, hJ.jsx)(Gn, {
          mode: "order",
          creator: PJ,
          catalogue: SJ.catalogue,
          names: SJ.names,
          searching: SJ.loading,
          prices: [],
          onPickItem: SJ.searchFor,
          onClose: () => {
            CJ(!1)
          }
        }),
        onBack: () => {
          CJ(!1)
        },
        summary: xJ.length > 0 && ZJ(1 === xJ.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: xJ.length,
          price: Os(En(xJ, "max"))
        }),
        list: SJ.loading ? (0, hJ.jsx)(Ds, {}) : xJ.length > 0 ? (0, hJ.jsx)(pn.e, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: nn,
          observerUpdateDeps: [xJ.length],
          children: xJ.map((JJ => (0, hJ.jsx)(Nn, {
            entry: JJ,
            choice: Rn(JJ.item, tJ[JJ.key]),
            onChoose: ZJ => {
              gJ({
                ...tJ,
                [JJ.key]: ZJ
              })
            }
          }, JJ.key)))
        }) : iJ ? (0, hJ.jsx)(rs, {
          entry: iJ
        }) : (0, hJ.jsx)(Ds, {
          count: 3
        })
      })
    }

    function Dn() {
      var JJ;
      const {
        t: ZJ
      } = (0, WJ.y)(), cJ = gn(), eJ = en(null === (JJ = cJ.shopInfo[cJ.categoryKey]) || void 0 === JJ ? void 0 : JJ.items, "myOrder");
      return 0 === eJ.length ? (0, hJ.jsx)("div", {
        className: "SmpScreen",
        children: (0, hJ.jsx)(Bs, {
          title: ZJ("smpShop:noOrders"),
          children: ZJ("smpShop:noOrdersHint")
        })
      }) : (0, hJ.jsx)("div", {
        className: "SmpScreen",
        children: (0, hJ.jsx)("div", {
          className: "SmpList",
          children: eJ.map((JJ => {
            let {
              key: eJ,
              item: sJ,
              meta: nJ
            } = JJ;
            const WJ = cJ.isPending(eJ) || !1 === sJ.canBuy;
            return (0, hJ.jsxs)("div", {
              className: "SmpRow",
              children: [(0, hJ.jsx)(Ns, {
                item: nJ.item,
                amount: nJ.collectable
              }), (0, hJ.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, hJ.jsx)("b", {
                  children: (0, hJ.jsx)(vs.b, {
                    text: sJ.customTitle
                  })
                }), (0, hJ.jsxs)("small", {
                  children: [(0, hJ.jsx)(ys, {
                    amount: nJ.pricePerItem
                  }), " ", ZJ("smpShop:each"), nJ.collectable > 0 && ` \xb7 ${ZJ("smpShop:readyCount",{count:nJ.collectable})}`]
                }), (0, hJ.jsx)(Kn, {
                  done: nJ.delivered,
                  of: nJ.wanted
                })]
              }), nJ.collectable > 0 ? (0, hJ.jsx)(FJ.o, {
                loading: WJ,
                onClick: () => {
                  cJ.act(eJ)
                },
                children: ZJ("smpShop:collectCount", {
                  count: nJ.collectable
                })
              }) : (0, hJ.jsx)(FJ.Q, {
                loading: WJ,
                onClick: () => {
                  cJ.act(eJ)
                },
                children: ZJ("smpShop:cancel")
              })]
            }, eJ)
          }))
        })
      })
    }
    const Bn = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      rn = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function mn(JJ, ZJ) {
      let cJ = !1;
      const eJ = {};
      for (const sJ in JJ) ZJ(sJ, JJ[sJ]) ? eJ[sJ] = JJ[sJ] : cJ = !0;
      return cJ ? eJ : JJ
    }

    function fn(JJ) {
      var ZJ, cJ, sJ, xJ;
      const {
        show: FJ,
        shopInfo: iJ,
        selectedCategoryKey: SJ
      } = JJ, {
        t: RJ
      } = (0, WJ.y)(), CJ = null !== SJ && void 0 !== SJ ? SJ : "", tJ = cn(iJ, CJ), gJ = null === (ZJ = iJ[CJ]) || void 0 === ZJ ? void 0 : ZJ.items, pJ = null !== tJ, [qJ, jJ] = (0, eJ.useState)({}), [IJ, wJ] = (0, eJ.useState)([]), [LJ, AJ] = (0, eJ.useState)(!1), [bJ, EJ] = (0, eJ.useState)(null), [, HJ] = (0, eJ.useState)(0), aJ = (0, eJ.useRef)(0), vJ = (0, eJ.useRef)({}), zJ = (0, eJ.useRef)({
        items: gJ,
        pending: qJ,
        shopInfo: iJ,
        active: pJ,
        show: FJ,
        canAfford: JJ.canAfford,
        buy: JJ.buy
      });
      zJ.current = {
        items: gJ,
        pending: qJ,
        shopInfo: iJ,
        active: pJ,
        show: FJ,
        canAfford: JJ.canAfford,
        buy: JJ.buy
      };
      const QJ = (0, eJ.useCallback)((JJ => {
        aJ.current++;
        const ZJ = aJ.current;
        wJ((cJ => [{
          id: ZJ,
          text: JJ
        }, ...cJ].slice(0, 8))), EJ(ZJ)
      }), []);
      (0, eJ.useEffect)((() => {
        if (null === bJ) return;
        const JJ = setTimeout((() => {
          EJ(null)
        }), 3e3);
        return () => {
          clearTimeout(JJ)
        }
      }), [bJ]), (0, eJ.useEffect)((() => {
        const ZJ = JJ.message;
        if (!ZJ) return;
        const {
          shopInfo: cJ,
          active: eJ,
          items: sJ
        } = zJ.current, nJ = null !== ZJ.categoryKey ? null !== cn(cJ, ZJ.categoryKey) : eJ;
        (nJ || eJ) && QJ(ZJ.text), nJ && jJ((JJ => mn(JJ, (JJ => {
          var ZJ, cJ;
          return !Bn.has(null === sJ || void 0 === sJ || null === (ZJ = sJ[JJ]) || void 0 === ZJ || null === (cJ = ZJ.smp) || void 0 === cJ ? void 0 : cJ.kind)
        }))))
      }), [JJ.message, QJ]), (0, eJ.useEffect)((() => {
        jJ((JJ => mn(JJ, ((JJ, ZJ) => Cn(null === gJ || void 0 === gJ ? void 0 : gJ[JJ]) === ZJ.snapshot))))
      }), [iJ, gJ]);
      const VJ = Object.keys(qJ).length > 0;
      (0, eJ.useEffect)((() => {
        if (!VJ) return;
        const JJ = setInterval((() => {
          const {
            pending: JJ,
            items: ZJ,
            show: cJ
          } = zJ.current;
          if (!cJ) return;
          HJ((JJ => JJ + 1));
          const eJ = Date.now(),
            sJ = Object.keys(JJ).filter((cJ => eJ - JJ[cJ].at >= 12e3 && Cn(null === ZJ || void 0 === ZJ ? void 0 : ZJ[cJ]) === JJ[cJ].snapshot));
          if (0 === sJ.length) return;
          const nJ = sJ.some((cJ => {
            var eJ, sJ;
            return "search" !== (null === ZJ || void 0 === ZJ || null === (eJ = ZJ[cJ]) || void 0 === eJ || null === (sJ = eJ.smp) || void 0 === sJ ? void 0 : sJ.kind) || JJ[cJ].resend
          }));
          for (const WJ of sJ) vJ.current[WJ] = eJ;
          jJ((JJ => mn(JJ, (JJ => !sJ.includes(JJ))))), nJ && QJ(RJ("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(JJ)
        }
      }), [VJ]), (0, eJ.useEffect)((() => {
        jJ({})
      }), [CJ]), (0, eJ.useEffect)((() => {
        FJ || AJ(!1)
      }), [FJ]);
      const GJ = (0, eJ.useCallback)((function(JJ, ZJ) {
          let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: eJ,
            pending: sJ,
            canAfford: nJ,
            buy: WJ
          } = zJ.current, PJ = null === eJ || void 0 === eJ ? void 0 : eJ[JJ];
          if (!PJ || JJ in sJ || !1 === PJ.canBuy) return !1;
          if (!nJ(PJ, (0, bs.e)(PJ, ZJ))) return !1;
          WJ(JJ, PJ, ZJ);
          const xJ = {
            snapshot: Cn(PJ),
            at: Date.now(),
            resend: cJ
          };
          return zJ.current.pending = {
            ...zJ.current.pending,
            [JJ]: xJ
          }, jJ((ZJ => ({
            ...ZJ,
            [JJ]: xJ
          }))), !0
        }), []),
        kJ = (0, eJ.useMemo)((() => ({
          shopInfo: iJ,
          categoryKey: CJ,
          canAfford: JJ.canAfford,
          isPending: JJ => JJ in qJ,
          gaveUpAt: JJ => {
            var ZJ;
            return null !== (ZJ = vJ.current[JJ]) && void 0 !== ZJ ? ZJ : 0
          },
          act: GJ,
          notify: QJ
        })), [iJ, CJ, JJ.canAfford, qJ, GJ, QJ]),
        dJ = Math.min(...Object.values(qJ).map((JJ => JJ.at))),
        MJ = VJ && Date.now() - dJ > 1500,
        YJ = IJ.length > 1,
        uJ = null !== (cJ = null === (sJ = iJ[CJ]) || void 0 === sJ ? void 0 : sJ.customTitle) && void 0 !== cJ ? cJ : CJ,
        OJ = null === (xJ = iJ[CJ]) || void 0 === xJ ? void 0 : xJ.description;
      let KJ = null;
      return "market" === tJ ? KJ = (0, hJ.jsx)(kn, {}) : "sell" === tJ ? KJ = (0, hJ.jsx)(Yn, {}) : "collect" === tJ ? KJ = (0, hJ.jsx)(On, {}) : "orders" === tJ ? KJ = (0, hJ.jsx)(yn, {}) : "myOrders" === tJ && (KJ = (0, hJ.jsx)(Dn, {})), (0, hJ.jsx)(tn.Provider, {
        value: kJ,
        children: (0, hJ.jsx)("div", {
          className: "SmpShopHost",
          hidden: !pJ,
          children: (0, hJ.jsxs)("div", {
            className: "SmpShop",
            children: [(0, hJ.jsx)("header", {
              className: "SmpHeader",
              children: (0, hJ.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, hJ.jsxs)("h2", {
                  children: [tJ && (0, hJ.jsx)(PJ.e, {
                    name: rn[tJ]
                  }), RJ(uJ)]
                }), OJ && (0, hJ.jsx)("p", {
                  children: (0, hJ.jsx)(vs.b, {
                    text: OJ
                  })
                })]
              })
            }), (0, hJ.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: FJ && KJ
            }), (0, hJ.jsxs)("button", {
              type: "button",
              className: nJ()("SmpStatus", {
                SmpStatusWaiting: VJ,
                SmpStatusFresh: !VJ && null !== bJ,
                SmpStatusHasHistory: YJ
              }),
              "aria-live": "polite",
              "aria-expanded": YJ ? LJ : void 0,
              onClick: () => {
                YJ && AJ((JJ => !JJ))
              },
              children: [VJ ? (0, hJ.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, hJ.jsx)(fs, {}), RJ(MJ ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : IJ[0] ? (0, hJ.jsx)("span", {
                className: "SmpStatusText",
                children: (0, hJ.jsx)(vs.b, {
                  text: IJ[0].text
                })
              }, IJ[0].id) : (0, hJ.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: RJ("smpShop:ready")
              }), YJ && (0, hJ.jsx)("small", {
                children: RJ("smpShop:recentMessages", {
                  count: IJ.length
                })
              })]
            }), LJ && YJ && (0, hJ.jsx)("div", {
              className: "SmpStatusHistory",
              children: IJ.map((JJ => (0, hJ.jsx)("div", {
                children: (0, hJ.jsx)(vs.b, {
                  text: JJ.text
                })
              }, JJ.id)))
            })]
          })
        })
      })
    }
    var Xn = cJ(2113),
      Un = cJ(35485);
    const Tn = "\x1floadout";

    function JW(JJ) {
      const ZJ = [];
      for (const cJ in JJ) {
        const eJ = JJ[cJ].loadout;
        eJ && ZJ.push({
          categoryKey: cJ,
          config: eJ
        })
      }
      return ZJ.sort(((JJ, ZJ) => ZW(JJ.config) - ZW(ZJ.config)))
    }

    function ZW(JJ) {
      return "gun" === JJ.slot ? 0 : JJ.tier
    }

    function cW(JJ) {
      const ZJ = [];
      for (const cJ of Ys(JJ)) JJ[cJ].loadout ? ZJ.includes(Tn) || ZJ.push(Tn) : ZJ.push(cJ);
      return ZJ
    }

    function eW(JJ, ZJ) {
      const cJ = [];
      for (const eJ in JJ) {
        const sJ = JJ[eJ].loadout;
        (null === sJ || void 0 === sJ ? void 0 : sJ.kind) === ZJ && cJ.push({
          key: eJ,
          item: JJ[eJ],
          meta: sJ
        })
      }
      return cJ.sort(((JJ, ZJ) => {
        const cJ = nW(JJ.meta) - nW(ZJ.meta);
        return 0 !== cJ ? cJ : JJ.meta.free !== ZJ.meta.free ? JJ.meta.free ? -1 : 1 : JJ.key.localeCompare(ZJ.key)
      }))
    }
    const sW = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function nW(JJ) {
      return "gun" === JJ.kind ? sW.indexOf(JJ.gunClass) : 0
    }
    const WW = ["damage", "fireRate", "accuracy"];

    function PW(JJ, ZJ) {
      var cJ, eJ, sJ;
      const nJ = Un.e[JJ];
      if (!nJ) return null;
      const WJ = {
        ...nJ,
        ...ZJ
      };
      return {
        damage: WJ.damage * (null !== (cJ = WJ.shotPelletCount) && void 0 !== cJ ? cJ : 1),
        fireRate: xW(WJ.fireRate, null !== (eJ = WJ.burstCount) && void 0 !== eJ ? eJ : 1, null !== (sJ = WJ.burstDelay) && void 0 !== sJ ? sJ : 0),
        accuracy: -(WJ.altInaccuracyStanding + WJ.altInaccuracyFromShot),
        clipSize: WJ.clipSize
      }
    }

    function xW(JJ, ZJ, cJ) {
      return 6e4 * ZJ / (6e4 / JJ + (ZJ - 1) * cJ)
    }

    function FW(JJ, ZJ, cJ, eJ) {
      if ("accuracy" !== JJ) return cJ <= 0 ? 1 : ZJ / cJ;
      const sJ = Math.sqrt(-eJ) - Math.sqrt(-cJ);
      return sJ <= 0 ? 1 : 1 - (Math.sqrt(-ZJ) - Math.sqrt(-cJ)) / sJ * .94
    }

    function iW(JJ) {
      let {
        iconName: ZJ
      } = JJ;
      return qJ.gameBridge.lookup("isItemName", ZJ) ? (0, hJ.jsx)(as.b, {
        itemName: ZJ,
        amount: 1
      }) : (0, hJ.jsx)(PJ.e, {
        name: ZJ,
        className: "2x"
      })
    }
    const hW = {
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

    function SW(JJ) {
      let {
        entry: ZJ,
        stats: cJ,
        bars: eJ,
        compared: sJ,
        buy: xJ,
        canAfford: FJ,
        currency: iJ
      } = JJ;
      const {
        t: SJ
      } = (0, WJ.y)(), {
        meta: RJ
      } = ZJ;
      return (0, hJ.jsxs)("div", {
        className: nJ()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: RJ.equipped,
          LoadoutCardLocked: !RJ.unlocked
        }),
        children: [!RJ.unlocked && (0, hJ.jsx)(PJ.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, hJ.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, hJ.jsx)(as.b, {
            itemName: RJ.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, hJ.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, hJ.jsx)("b", {
            children: ZJ.key
          }), (0, hJ.jsxs)("small", {
            children: [SJ(hW[RJ.gunClass]), cJ && (0, hJ.jsxs)(hJ.Fragment, {
              children: [" \xb7 ", SJ("loadoutShop:rounds", {
                count: cJ.clipSize
              })]
            })]
          })]
        }), cJ && eJ && (0, hJ.jsx)("div", {
          className: "LoadoutStats",
          children: WW.map((JJ => {
            const ZJ = sJ ? function(JJ, ZJ) {
              const cJ = Math.max(Math.abs(JJ), Math.abs(ZJ), 1);
              return Math.abs(JJ - ZJ) / cJ < .05 ? null : JJ > ZJ ? "better" : "worse"
            }(cJ[JJ], sJ[JJ]) : null;
            return (0, hJ.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, hJ.jsx)("span", {
                children: SJ(`loadoutShop:${JJ}`)
              }), (0, hJ.jsx)("div", {
                className: "LoadoutBar",
                children: (0, hJ.jsx)("i", {
                  className: nJ()({
                    LoadoutBarBetter: "better" === ZJ,
                    LoadoutBarWorse: "worse" === ZJ
                  }),
                  style: {
                    width: 100 * eJ[JJ] + "%"
                  }
                })
              })]
            }, JJ)
          }))
        }), (0, hJ.jsx)(CW, {
          entry: ZJ,
          buy: xJ,
          canAfford: FJ,
          currency: iJ
        })]
      })
    }

    function RW(JJ) {
      let {
        entry: ZJ,
        buy: cJ,
        canAfford: eJ,
        currency: sJ
      } = JJ;
      const {
        meta: WJ
      } = ZJ;
      return (0, hJ.jsxs)("div", {
        className: nJ()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: WJ.equipped,
          LoadoutCardLocked: !WJ.unlocked
        }),
        children: [!WJ.unlocked && (0, hJ.jsx)(PJ.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, hJ.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, hJ.jsx)(PJ.e, {
            name: WJ.icon
          })
        }), (0, hJ.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, hJ.jsx)("b", {
            children: ZJ.key
          }), (0, hJ.jsx)("small", {
            children: WJ.description
          })]
        }), (0, hJ.jsx)(CW, {
          entry: ZJ,
          buy: cJ,
          canAfford: eJ,
          currency: sJ
        })]
      })
    }

    function CW(JJ) {
      let {
        entry: ZJ,
        buy: cJ,
        canAfford: eJ,
        currency: sJ
      } = JJ;
      const {
        t: xJ
      } = (0, WJ.y)(), {
        meta: iJ,
        item: SJ
      } = ZJ, RJ = () => {
        cJ(ZJ.key, SJ)
      };
      return (0, hJ.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [iJ.equipped && (0, hJ.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, hJ.jsx)(PJ.e, {
            name: "check"
          }), xJ("loadoutShop:equipped")]
        }), iJ.unlocked && !iJ.equipped && (0, hJ.jsxs)(hJ.Fragment, {
          children: [(0, hJ.jsx)("span", {
            className: "LoadoutCardState",
            children: iJ.free ? xJ("loadoutShop:free") : xJ("loadoutShop:owned")
          }), (0, hJ.jsx)(FJ.e, {
            className: "LoadoutCardButton",
            disabled: !eJ,
            onClick: RJ,
            children: xJ("loadoutShop:equip")
          })]
        }), !iJ.unlocked && (0, hJ.jsxs)(hJ.Fragment, {
          children: [(0, hJ.jsxs)("span", {
            className: nJ()("LoadoutPrice", {
              LoadoutPriceShort: !eJ
            }),
            children: [sJ && (0, hJ.jsx)("span", {
              className: "LoadoutPriceIcon",
              style: {
                color: sJ.iconColour
              },
              children: (0, hJ.jsx)(iW, {
                iconName: sJ.icon
              })
            }), SJ.cost]
          }), (0, hJ.jsx)(FJ.o, {
            className: "LoadoutCardButton",
            disabled: !eJ,
            onClick: RJ,
            children: xJ("loadoutShop:unlock")
          })]
        })]
      })
    }

    function tW(JJ) {
      let {
        shopInfo: ZJ,
        selectedCategoryKey: cJ,
        selectCategory: sJ,
        buy: nJ,
        canAfford: PJ,
        currencyAmounts: xJ
      } = JJ;
      const {
        t: FJ
      } = (0, WJ.y)(), iJ = JW(ZJ), {
        loadout: SJ,
        items: RJ
      } = ZJ[cJ], CJ = JJ => PJ(JJ, (0, bs.e)(JJ, null)), tJ = {
        buy: (JJ, ZJ) => {
          CJ(ZJ) && nJ(JJ, ZJ)
        },
        affordable: CJ,
        currencyAmounts: xJ
      };
      return (0, hJ.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, hJ.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, hJ.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, hJ.jsx)("h2", {
              children: FJ("loadoutShop:title")
            }), (0, hJ.jsx)("p", {
              children: FJ("loadoutShop:subtitle")
            })]
          }), (0, hJ.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: iJ.map((JJ => {
              var nJ, WJ;
              const {
                config: PJ
              } = JJ;
              return (0, hJ.jsxs)(eJ.Fragment, {
                children: ["perk" === PJ.slot && (0, hJ.jsx)(pW, {
                  points: PJ.points,
                  reached: (null !== (nJ = null === xJ || void 0 === xJ || null === (WJ = xJ[PJ.pointsCurrency]) || void 0 === WJ ? void 0 : WJ.amount) && void 0 !== nJ ? nJ : 0) >= PJ.points
                }), (0, hJ.jsx)(qW, {
                  slot: JJ,
                  items: ZJ[JJ.categoryKey].items,
                  selected: JJ.categoryKey === cJ,
                  onClick: () => {
                    sJ(JJ.categoryKey)
                  }
                })]
              }, JJ.categoryKey)
            }))
          }), (0, hJ.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === SJ || void 0 === SJ ? void 0 : SJ.slot) && (0, hJ.jsx)(IW, {
              items: RJ,
              ...tJ
            }), "perk" === (null === SJ || void 0 === SJ ? void 0 : SJ.slot) && (0, hJ.jsxs)(hJ.Fragment, {
              children: [(0, hJ.jsx)("p", {
                className: "LoadoutPickerNote",
                children: FJ("loadoutShop:tierPicker", {
                  tier: SJ.tier,
                  points: SJ.points
                })
              }), (0, hJ.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: eW(RJ, "perk").map((JJ => (0, hJ.jsx)(RW, {
                  entry: JJ,
                  buy: tJ.buy,
                  canAfford: CJ(JJ.item),
                  currency: gW(xJ, JJ.item)
                }, JJ.key)))
              })]
            })]
          })]
        })
      })
    }

    function gW(JJ, ZJ) {
      return ZJ.currency ? null === JJ || void 0 === JJ ? void 0 : JJ[ZJ.currency] : void 0
    }

    function pW(JJ) {
      let {
        points: ZJ,
        reached: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, WJ.y)();
      return (0, hJ.jsxs)("div", {
        className: nJ()("LoadoutStep", {
          LoadoutStepReached: cJ
        }),
        title: eJ("loadoutShop:pointsTooltip", {
          points: ZJ
        }),
        children: [(0, hJ.jsx)(PJ.e, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, hJ.jsxs)("span", {
          children: [cJ && (0, hJ.jsx)(PJ.e, {
            name: "check"
          }), eJ("loadoutShop:points", {
            points: ZJ
          })]
        })]
      })
    }

    function qW(JJ) {
      let {
        slot: ZJ,
        items: cJ,
        selected: eJ,
        onClick: sJ
      } = JJ;
      const {
        t: xJ
      } = (0, WJ.y)(), {
        config: FJ
      } = ZJ, iJ = "gun" === FJ.slot ? jW(eW(cJ, "gun")) : jW(eW(cJ, "perk")), SJ = "gun" === FJ.slot ? xJ("loadoutShop:gun") : xJ("loadoutShop:tier", {
        tier: FJ.tier
      });
      return (0, hJ.jsxs)("button", {
        type: "button",
        className: nJ()("LoadoutSlot", {
          LoadoutSlotSelected: eJ,
          LoadoutSlotEmpty: !iJ
        }),
        "data-pad-tab": !0,
        "data-pad-selected": eJ ? "true" : void 0,
        "aria-pressed": eJ,
        onClick: sJ,
        children: [(0, hJ.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === iJ || void 0 === iJ ? void 0 : iJ.meta.kind) && (0, hJ.jsx)(as.b, {
            itemName: iJ.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === iJ || void 0 === iJ ? void 0 : iJ.meta.kind) && (0, hJ.jsx)(PJ.e, {
            name: iJ.meta.icon
          }), !iJ && (0, hJ.jsx)(PJ.e, {
            name: "plus"
          })]
        }), (0, hJ.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, hJ.jsx)("small", {
            children: SJ
          }), (0, hJ.jsx)("b", {
            children: iJ ? iJ.key : xJ("gun" === FJ.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function jW(JJ) {
      var ZJ;
      return null !== (ZJ = JJ.find((JJ => JJ.meta.equipped))) && void 0 !== ZJ ? ZJ : null
    }

    function IW(JJ) {
      let {
        items: ZJ,
        buy: cJ,
        affordable: eJ,
        currencyAmounts: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, WJ.y)(), PJ = eW(ZJ, "gun"), xJ = jW(PJ), FJ = {};
      for (const {
          meta: WJ
        }
        of PJ) {
        const JJ = Xn.b.get(`${WJ.gun}GunStats`),
          ZJ = PW(WJ.gun, JJ);
        ZJ && (FJ[WJ.gun] = ZJ)
      }
      const iJ = function(JJ) {
          const ZJ = {},
            cJ = {};
          for (const sJ of WW) {
            ZJ[sJ] = -1 / 0, cJ[sJ] = 1 / 0;
            for (const eJ in JJ) ZJ[sJ] = Math.max(ZJ[sJ], JJ[eJ][sJ]), cJ[sJ] = Math.min(cJ[sJ], JJ[eJ][sJ])
          }
          const eJ = {};
          for (const sJ in JJ) {
            eJ[sJ] = {};
            for (const nJ of WW) eJ[sJ][nJ] = Math.max(.06, FW(nJ, JJ[sJ][nJ], ZJ[nJ], cJ[nJ]))
          }
          return eJ
        }(FJ),
        SJ = xJ ? FJ[xJ.meta.gun] : void 0,
        [RJ, CJ] = nJ("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, hJ.jsxs)(hJ.Fragment, {
        children: [xJ && (0, hJ.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [RJ, (0, hJ.jsx)("b", {
            className: "LoadoutGold",
            children: xJ.key
          }), CJ]
        }), (0, hJ.jsx)("div", {
          className: "LoadoutGunGrid",
          children: PJ.map((JJ => (0, hJ.jsx)(SW, {
            entry: JJ,
            stats: FJ[JJ.meta.gun],
            bars: iJ[JJ.meta.gun],
            compared: JJ.meta.equipped ? void 0 : SJ,
            buy: cJ,
            canAfford: eJ(JJ.item),
            currency: gW(sJ, JJ.item)
          }, JJ.key)))
        })]
      })
    }
    var wW = cJ(35497),
      LW = cJ(35492);

    function AW(JJ) {
      let {
        currency: ZJ,
        info: cJ,
        smaller: sJ,
        show: WJ
      } = JJ;
      const PJ = (0, eJ.useRef)(null);
      (0, LW.g)(ZJ, PJ, WJ);
      const xJ = (0, LW.i)(ZJ, cJ.amount);
      return (0, hJ.jsxs)("div", {
        className: nJ()("ShopCurrencyDiv", {
          SmallText: sJ
        }),
        children: [(0, hJ.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, hJ.jsx)("div", {
            ref: PJ,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: cJ.iconColour
            },
            children: (0, hJ.jsx)(iW, {
              iconName: cJ.icon
            })
          }), "\xa0", (0, wW.e)(xJ, 6)]
        }), void 0 !== cJ.subtext && cJ.subtext.length > 0 && (0, hJ.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, hJ.jsx)(vs.b, {
            text: cJ.subtext
          })
        })]
      })
    }
    class bW {
      constructor(JJ) {
        this.info = JJ
      }
      static fromShopInfo(JJ) {
        const ZJ = {};
        for (const cJ in JJ) {
          const eJ = !0 === JJ[cJ].redDot && !0 !== JJ[cJ].forceRemoveRedDot;
          ZJ[cJ] = {
            redDot: eJ,
            items: {}
          };
          for (const sJ in JJ[cJ].items) {
            const eJ = JJ[cJ].items[sJ],
              nJ = !0 === eJ.redDot && !0 !== eJ.forceRemoveRedDot;
            ZJ[cJ].items[sJ] = {
              redDot: nJ
            }
          }
        }
        return new bW(ZJ)
      }
      anyCategoryHasRedDots() {
        for (const JJ in this.info)
          if (this.categoryHasRedDot(JJ)) return !0;
        return !1
      }
      doesCategoryExist(JJ) {
        return !(0, ac.G)(this.info[JJ])
      }
      categoryHasRedDot(JJ) {
        return !0 === this.info[JJ].redDot
      }
      updateCategoryRedDot(JJ, ZJ) {
        this.info[JJ].redDot = ZJ
      }
      doesItemExist(JJ, ZJ) {
        return this.doesCategoryExist(JJ) && !(0, ac.G)(this.info[JJ].items[ZJ])
      }
      itemHasRedDot(JJ, ZJ) {
        return !0 === this.info[JJ].items[ZJ].redDot
      }
      updateItemRedDot(JJ, ZJ, cJ) {
        this.info[JJ].items[ZJ].redDot = cJ
      }
      shallowCopy() {
        return new bW(this.info)
      }
    }

    function EW(JJ, ZJ) {
      return `${JJ}\x1f${ZJ}`
    }

    function HW(JJ, ZJ, cJ) {
      const eJ = bW.fromShopInfo(JJ);
      for (const PJ in JJ) {
        var sJ;
        if (cJ.doesCategoryExist(PJ)) {
          (null === (sJ = ZJ[PJ]) || void 0 === sJ ? void 0 : sJ.redDot) === JJ[PJ].redDot && eJ.updateCategoryRedDot(PJ, cJ.categoryHasRedDot(PJ));
          for (const sJ in JJ[PJ].items) {
            var nJ, WJ;
            cJ.doesItemExist(PJ, sJ) && ((null === (nJ = ZJ[PJ]) || void 0 === nJ || null === (WJ = nJ.items[sJ]) || void 0 === WJ ? void 0 : WJ.redDot) === JJ[PJ].items[sJ].redDot && eJ.updateItemRedDot(PJ, sJ, cJ.itemHasRedDot(PJ, sJ)))
          }
        }
      }
      return eJ
    }

    function aW(JJ, ZJ, cJ, eJ) {
      if (null !== ZJ && !eJ) return ZJ;
      if (null === cJ || !JJ[cJ]) {
        const ZJ = Ys(JJ);
        return ZJ.length > 0 ? ZJ[0] : null
      }
      return cJ
    }

    function vW(JJ, ZJ, cJ) {
      if ((0, ac.G)(JJ) || 0 === Object.keys(JJ).length) return {
        shopInfo: {},
        redDotInfo: bW.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: eJ,
        autoSelectCategory: sJ
      } = function(JJ) {
        const ZJ = aJ.siteUsedData[aJ.siteUsed].adConfig.showRewardedAds,
          cJ = {};
        let eJ = null;
        for (const sJ in JJ) {
          const nJ = JJ[sJ],
            WJ = {};
          let PJ = !1;
          for (const JJ in nJ.items) {
            const cJ = nJ.items[JJ];
            (0, bs.m)(cJ, ZJ) && (WJ[JJ] = cJ, PJ = !0)
          }
          PJ && (cJ[sJ] = {
            ...nJ,
            items: WJ
          }, !0 === nJ.autoSelectCategory && (eJ = sJ))
        }
        return {
          shopInfo: cJ,
          autoSelectCategory: eJ
        }
      }(JJ);
      return {
        shopInfo: eJ,
        redDotInfo: HW(eJ, ZJ.shopInfo, ZJ.redDotInfo),
        selectedCategoryKey: aW(eJ, sJ, ZJ.selectedCategoryKey, cJ)
      }
    }

    function zW(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = {},
        WJ = (JJ, ZJ, WJ, PJ) => {
          var xJ, FJ;
          const iJ = EW(JJ, ZJ),
            hJ = null !== (xJ = cJ[iJ]) && void 0 !== xJ ? xJ : cJ[ZJ];
          if (null !== (FJ = PJ.userInput) && void 0 !== FJ && FJ.type) switch (PJ.userInput.type) {
            case "dropdown": {
              var SJ;
              const JJ = !hJ || !PJ.userInput.dropdownOptions.some((JJ => (0, bs.h)(JJ) === hJ)),
                ZJ = PJ.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === WJ || void 0 === WJ || null === (SJ = WJ.userInput) || void 0 === SJ ? void 0 : SJ.type) || JSON.stringify(WJ.userInput.dropdownOptions) !== JSON.stringify(PJ.userInput.dropdownOptions)),
                cJ = PJ.userInput,
                eJ = !(0, ac.G)(cJ.initialValue) && cJ.dropdownOptions.some((JJ => (0, bs.h)(JJ) === cJ.initialValue));
              var RJ;
              if (JJ || ZJ)
                if (eJ) nJ[iJ] = null !== (RJ = PJ.userInput.initialValue) && void 0 !== RJ ? RJ : null;
                else PJ.userInput.dropdownOptions.length > 0 ? nJ[iJ] = (0, bs.h)(PJ.userInput.dropdownOptions[0]) : nJ[iJ] = null;
              else nJ[iJ] = hJ;
              return
            }
            case "text":
            case "number":
              var CJ, tJ, gJ;
              if ((null === WJ || void 0 === WJ ? void 0 : WJ.userInput) !== PJ.userInput) nJ[iJ] = null !== (CJ = null !== (tJ = PJ.userInput.initialValue) && void 0 !== tJ ? tJ : hJ) && void 0 !== CJ ? CJ : "";
              else nJ[iJ] = null !== (gJ = null !== hJ && void 0 !== hJ ? hJ : PJ.userInput.initialValue) && void 0 !== gJ ? gJ : "";
              return;
            case "color":
              var pJ, qJ, jJ;
              if ((null === WJ || void 0 === WJ ? void 0 : WJ.userInput) !== PJ.userInput) nJ[iJ] = null !== (pJ = null !== (qJ = PJ.userInput.initialValue) && void 0 !== qJ ? qJ : hJ) && void 0 !== pJ ? pJ : "#000000";
              else nJ[iJ] = null !== (jJ = null !== hJ && void 0 !== hJ ? hJ : PJ.userInput.initialValue) && void 0 !== jJ ? jJ : "#000000";
              return;
            case "player": {
              const JJ = (0, bs.l)(eJ, sJ, PJ.userInput);
              return void(hJ && JJ.includes(hJ) ? nJ[iJ] = hJ : nJ[iJ] = JJ.length > 0 ? JJ[0] : null)
            }
          }
        };
      for (const xJ in JJ)
        for (const cJ in JJ[xJ].items) {
          var PJ;
          const eJ = JJ[xJ].items[cJ];
          WJ(xJ, cJ, null === (PJ = ZJ[xJ]) || void 0 === PJ ? void 0 : PJ.items[cJ], eJ)
        }
      return nJ
    }

    function QW(JJ, ZJ) {
      return !(0, ac.G)(ZJ) && !(0, ac.G)(JJ) && ZJ in JJ
    }
    const VW = (0, eJ.memo)((function(JJ) {
      var ZJ, cJ;
      let {
        show: sJ
      } = JJ;
      const WJ = (0, fZ.d)("players", uW),
        PJ = (0, fZ.d)("players", OW),
        iJ = (0, ds.e)(),
        [RJ, CJ] = (0, eJ.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: bW.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        gJ = (0, eJ.useRef)(""),
        pJ = (0, eJ.useRef)(null),
        jJ = (0, eJ.useRef)(null),
        IJ = (0, eJ.useRef)(0),
        wJ = (0, eJ.useRef)(void 0),
        LJ = (0, eJ.useRef)(null),
        AJ = (0, eJ.useRef)(RJ),
        EJ = (0, eJ.useRef)(null),
        HJ = RJ.redDotInfo.anyCategoryHasRedDots(),
        [aJ, vJ] = (0, eJ.useState)(null),
        zJ = (0, eJ.useRef)(!1);
      let QJ = !1,
        VJ = 0,
        GJ = 0;
      if (RJ.currencyAmounts) {
        for (const JJ in RJ.currencyAmounts) {
          var kJ;
          const ZJ = RJ.currencyAmounts[JJ];
          ZJ.hidden || (VJ++, (null === (kJ = ZJ.subtext) || void 0 === kJ ? void 0 : kJ.length) > 0 && GJ++)
        }
        QJ = VJ + GJ > 4
      }(0, eJ.useEffect)((() => {
        vc.j.ph("showShopIconRedDot", HJ, !0)
      }), [HJ]), (0, eJ.useEffect)((() => {
        qJ.gameBridge.send("setShopOpen", sJ), sJ || (clearTimeout(wJ.current), CJ((JJ => JJ.awaitingPurchase ? {
          ...JJ,
          awaitingPurchase: !1
        } : JJ)))
      }), [sJ]), (0, eJ.useEffect)((() => () => {
        qJ.gameBridge.send("setShopOpen", !1), clearTimeout(wJ.current)
      }), []), (0, eJ.useEffect)((() => {
        AJ.current = RJ
      }), [RJ]), (0, eJ.useEffect)((() => {
        if (null === aJ) return;
        return (0, Gs.b)("pointerdown", (JJ => {
          const ZJ = JJ.target;
          null !== ZJ && void 0 !== ZJ && ZJ.closest(".ShopItem") || vJ(null)
        }))
      }), [aJ]);
      const dJ = JJ => {
          CJ((ZJ => ({
            ...ZJ,
            ...JJ
          })))
        },
        MJ = JJ => {
          var ZJ;
          clearTimeout(null === (ZJ = RJ.onBoughtInfo) || void 0 === ZJ ? void 0 : ZJ.timeout);
          const cJ = setTimeout((() => {
            dJ({
              onBoughtInfo: null
            })
          }), 3e3);
          gJ.current = JJ, dJ({
            onBoughtInfo: {
              text: JJ,
              timeout: cJ,
              categoryKey: pJ.current
            }
          })
        },
        uJ = JJ => {
          const ZJ = vW(JJ, RJ, !0);
          return 0 === Object.keys(ZJ.shopInfo).length && bJ.d.set({
            openEverythingMenuName: null
          }), {
            ...ZJ,
            userInputsPerItem: zW(ZJ.shopInfo, RJ.shopInfo, RJ.userInputsPerItem, WJ, PJ)
          }
        },
        OJ = () => {
          var JJ;
          return null !== (JJ = EJ.current) && void 0 !== JJ ? JJ : RJ
        },
        KJ = JJ => {
          const ZJ = OJ(),
            cJ = vW(JJ, ZJ, !1);
          EJ.current = cJ;
          const eJ = cJ.redDotInfo.anyCategoryHasRedDots();
          eJ !== ZJ.redDotInfo.anyCategoryHasRedDots() && vc.j.ph("showShopIconRedDot", eJ, !0)
        },
        lJ = () => {
          const JJ = EJ.current;
          null !== JJ && (EJ.current = null, CJ((ZJ => {
            const cJ = zW(JJ.shopInfo, ZJ.shopInfo, ZJ.userInputsPerItem, WJ, PJ);
            return {
              ...ZJ,
              ...JJ,
              userInputsPerItem: cJ
            }
          })))
        },
        NJ = (JJ, ZJ, cJ) => {
          const eJ = RJ.selectedCategoryKey,
            sJ = EW(eJ, JJ),
            nJ = null !== cJ && void 0 !== cJ ? cJ : RJ.userInputsPerItem[sJ],
            WJ = {
              categoryKey: eJ,
              itemKey: JJ,
              userInput: nJ
            };
          if (pJ.current = eJ, ZJ.isRewardedAd) {
            if (Date.now() - IJ.current < 5e3) return;
            (0, zZ.db)((() => {
              var cJ, eJ, nJ;
              console.log("bought rewarded ad");
              const PJ = EJ.current,
                xJ = (null !== PJ && void 0 !== PJ ? PJ : AJ.current).shopInfo,
                FJ = WJ.categoryKey ? null === (cJ = xJ[WJ.categoryKey]) || void 0 === cJ ? void 0 : cJ.items[JJ] : null;
              if (!FJ || !FJ.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (eJ = ZJ.userInput) || void 0 === eJ ? void 0 : eJ.type) === (null === FJ || void 0 === FJ || null === (nJ = FJ.userInput) || void 0 === nJ ? void 0 : nJ.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: iJ,
                userInputsPerItem: hJ
              } = AJ.current, SJ = BJ.current;
              WJ.userInput = (null === PJ ? hJ : zW(PJ.shopInfo, iJ, hJ, SJ.playerIds, SJ.localPlayerId))[sJ], qJ.gameBridge.send("buyShopItem", WJ), ZJ.onBoughtMessage && MJ(ZJ.onBoughtMessage)
            })), IJ.current = Date.now()
          } else {
            qJ.gameBridge.send("buyShopItem", WJ), dJ({
              awaitingPurchase: !0
            }), clearTimeout(wJ.current), wJ.current = setTimeout((() => {
              LJ.current = null, dJ({
                awaitingPurchase: !1
              })
            }), 1e3);
            const JJ = (0, bs.e)(ZJ, nJ);
            if (LJ.current = null, !isNaN(JJ) && QW(RJ.currencyAmounts, ZJ.currency)) {
              0 !== JJ && (LJ.current = {
                currency: ZJ.currency,
                amountBefore: RJ.currencyAmounts[ZJ.currency].amount
              });
              const cJ = {
                ...RJ.currencyAmounts
              };
              cJ[ZJ.currency].amount -= JJ, dJ({
                currencyAmounts: cJ
              })
            }
            ZJ.onBoughtMessage && MJ(ZJ.onBoughtMessage)
          }
        },
        yJ = (JJ, ZJ) => {
          if (null === ZJ || !JJ.shopInfo[ZJ]) return JJ;
          let cJ = JJ.redDotInfo;
          return cJ.categoryHasRedDot(ZJ) && (cJ.updateCategoryRedDot(ZJ, !1), cJ = cJ.shallowCopy()), {
            ...JJ,
            selectedCategoryKey: ZJ,
            redDotInfo: cJ
          }
        },
        DJ = JJ => {
          lJ(), CJ((ZJ => yJ(ZJ, JJ)))
        };
      (0, ec.f)(ks.h, (() => {
        lJ(), CJ((JJ => {
          const ZJ = (0, ks.l)(Ys(JJ.shopInfo), JJ.selectedCategoryKey, (ZJ => (0, ks.g)(JJ.shopInfo[ZJ].items)));
          return ZJ === JJ.selectedCategoryKey ? JJ : yJ(JJ, ZJ)
        }))
      })), (0, ec.f)("showShopFromServer", (JJ => {
        let {
          toggle: ZJ,
          aZ: cJ
        } = JJ;
        const eJ = 0 !== Object.keys(OJ().shopInfo).length;
        cJ && DJ(cJ), !eJ || ZJ && sJ ? bJ.d.set({
          openEverythingMenuName: null
        }) : bJ.d.set({
          openEverythingMenuName: QZ.o.SHOP
        })
      })), (0, ec.f)("closeShopOnDamaged", (() => {
        sJ && bJ.d.set({
          openEverythingMenuName: null
        })
      })), (0, ec.f)("overShopInfo", (JJ => {
        MJ(JJ)
      })), (0, tJ.d)("currencyAmounts", (JJ => {
        var ZJ;
        const cJ = LJ.current;
        cJ && (null === JJ || void 0 === JJ || null === (ZJ = JJ[cJ.currency]) || void 0 === ZJ ? void 0 : ZJ.amount) === cJ.amountBefore ? dJ({
          currencyAmounts: JJ
        }) : (LJ.current = null, dJ({
          currencyAmounts: JJ,
          awaitingPurchase: !1
        }))
      })), (0, tJ.d)("shopInfo", (JJ => {
        sJ ? dJ({
          ...uJ(JJ),
          awaitingPurchase: !1
        }) : KJ(JJ)
      })), (0, eJ.useLayoutEffect)((() => {
        sJ && lJ()
      }), [sJ]);
      const BJ = (0, eJ.useRef)({
        playerIds: WJ,
        localPlayerId: PJ
      });
      (0, eJ.useEffect)((() => {
        BJ.current.playerIds === WJ && BJ.current.localPlayerId === PJ || (BJ.current = {
          playerIds: WJ,
          localPlayerId: PJ
        }, sJ ? CJ((JJ => {
          const ZJ = uJ(JJ.shopInfo);
          return {
            ...JJ,
            ...ZJ
          }
        })) : KJ(OJ().shopInfo))
      }), [WJ, PJ]);
      const rJ = RJ.selectedCategoryKey,
        mJ = (JJ, ZJ) => {
          var cJ, eJ;
          return (isNaN(ZJ) || (0, ac.G)(JJ.currency) || QW(RJ.currencyAmounts, JJ.currency) && ZJ <= RJ.currencyAmounts[JJ.currency].amount) && (null === (cJ = JJ.canBuy) || void 0 === cJ || cJ) && !(null !== (eJ = JJ.hidden) && void 0 !== eJ && eJ)
        },
        fJ = (JJ, ZJ) => {
          var cJ, eJ, sJ;
          const WJ = EW(rJ, JJ),
            PJ = RJ.shopInfo[rJ].items[JJ],
            iJ = RJ.userInputsPerItem[WJ],
            SJ = (0, bs.e)(PJ, iJ),
            CJ = mJ(PJ, SJ),
            tJ = PJ.enchant,
            gJ = tJ ? (0, YJ.Bb)(null !== (cJ = PJ.customTitle) && void 0 !== cJ ? cJ : JJ, {
              colour: YJ.ub[tJ.tier]
            }) : null !== (eJ = PJ.customTitle) && void 0 !== eJ ? eJ : JJ,
            pJ = ZJ => {
              const cJ = null !== ZJ && void 0 !== ZJ ? ZJ : iJ,
                eJ = void 0 !== ZJ ? (0, bs.e)(PJ, ZJ) : SJ;
              mJ(PJ, eJ) && null !== cJ && NJ(JJ, PJ, ZJ);
              let sJ = RJ.redDotInfo;
              sJ.itemHasRedDot(rJ, JJ) && (sJ.updateItemRedDot(rJ, JJ, !1), sJ = sJ.shallowCopy()), dJ({
                redDotInfo: sJ
              })
            };
          return (0, hJ.jsxs)("div", {
            className: nJ()("ShopItem", {
              ShopItemNoInput: !PJ.userInput,
              ShopItemNoInputCanBuy: !PJ.userInput && CJ,
              ShopItemNoInputSelected: PJ.isSelected,
              ShopItemEnchant: !!tJ
            }),
            "data-pad-focusable": !PJ.userInput || void 0,
            "data-pad-unavailable": !PJ.userInput && !CJ || void 0,
            "data-pad-repeat": null !== (sJ = (0, ks.b)(PJ)) && void 0 !== sJ ? sJ : void 0,
            "data-pad-repeat-wait": RJ.awaitingPurchase || void 0,
            onClick: () => {
              if (tJ && zJ.current) {
                if (aJ !== WJ) return void vJ(WJ);
                vJ(null)
              }
              PJ.userInput || pJ()
            },
            onPointerDown: JJ => {
              tJ && (zJ.current = (0, Hs.w)(JJ))
            },
            onPointerEnter: JJ => {
              tJ && !(0, Hs.w)(JJ) && vJ(WJ)
            },
            onPointerLeave: JJ => {
              tJ && !(0, Hs.w)(JJ) && vJ((JJ => JJ === WJ ? null : JJ))
            },
            style: {
              zIndex: Object.keys(RJ.shopInfo[rJ].items).length - ZJ
            },
            children: [RJ.redDotInfo.itemHasRedDot(rJ, JJ) && (0, hJ.jsx)(xJ.b, {
              top: "-6px",
              right: "-6px"
            }), PJ.badge && (0, hJ.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, hJ.jsx)("div", {
                className: nJ()("ShopBadgeMain", PJ.badge.type),
                children: (0, hJ.jsx)(vs.b, {
                  text: PJ.badge.text
                })
              })
            }), (0, hJ.jsx)("div", {
              className: "ShopItemLeft",
              children: PJ.image && (0, hJ.jsx)(GW, {
                item: PJ,
                minWidth: 5,
                minHeight: 4.8
              })
            }), (0, hJ.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, hJ.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, hJ.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, hJ.jsx)(vs.b, {
                    text: gJ
                  })
                }), (0, hJ.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, hJ.jsx)(vs.b, {
                    text: PJ.description
                  })
                })]
              }), PJ.userInput && (0, hJ.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: JJ => {
                  JJ.stopPropagation()
                },
                children: [(0, hJ.jsx)(MW, {
                  item: PJ,
                  currInput: iJ,
                  updateInput: ZJ => {
                    ((JJ, ZJ, cJ) => {
                      const eJ = EW(JJ, ZJ),
                        sJ = {
                          ...RJ.userInputsPerItem
                        };
                      sJ[eJ] = cJ, dJ({
                        userInputsPerItem: sJ
                      })
                    })(rJ, JJ, ZJ)
                  },
                  onSubmit: JJ => {
                    pJ(JJ)
                  }
                }), ("dropdown" !== PJ.userInput.type || !PJ.userInput.autoSubmit) && (0, hJ.jsx)(FJ.e, {
                  className: "ItemCostButton",
                  disabled: !CJ && null !== iJ,
                  onClick: () => {
                    pJ()
                  },
                  children: (0, hJ.jsx)(dW, {
                    item: PJ,
                    cost: SJ,
                    currencyAmounts: RJ.currencyAmounts
                  })
                })]
              })]
            }), !PJ.userInput && (0, hJ.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, hJ.jsx)(dW, {
                item: PJ,
                cost: SJ,
                currencyAmounts: RJ.currencyAmounts
              })
            }), tJ && aJ === WJ && (0, hJ.jsxs)("div", {
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, hJ.jsx)(vs.b, {
                text: gJ
              }), (0, hJ.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, hJ.jsx)(vs.b, {
                  text: (0, Es.c)("", tJ.enchantments, tJ.enchantmentData)
                })
              })]
            })]
          }, WJ)
        },
        XJ = function(JJ) {
          for (const ZJ in JJ)
            if (JJ[ZJ].smp) return !0;
          return !1
        }(RJ.shopInfo),
        UJ = cn(RJ.shopInfo, rJ),
        TJ = function(JJ, ZJ) {
          var cJ;
          return !!ZJ && !(null === (cJ = JJ[ZJ]) || void 0 === cJ || !cJ.loadout)
        }(RJ.shopInfo, rJ),
        oJ = (0, hJ.jsx)("div", {
          className: nJ()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== RJ.onBoughtInfo
          }),
          children: (0, hJ.jsx)(vs.b, {
            text: gJ.current
          })
        });
      return (0, hJ.jsx)(Ls.c, {
        className: "Menu ShopBody",
        show: sJ,
        children: 0 !== Object.keys(RJ.shopInfo).length && (0, hJ.jsxs)(hJ.Fragment, {
          children: [(0, hJ.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, hJ.jsx)(SJ, {
              items: cW(RJ.shopInfo).map((JJ => {
                var ZJ;
                return JJ === Tn ? {
                  id: JJ,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: JJ,
                  title: null !== (ZJ = RJ.shopInfo[JJ].customTitle) && void 0 !== ZJ ? ZJ : JJ,
                  redDot: RJ.redDotInfo.categoryHasRedDot(JJ)
                }
              })),
              link: iJ ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: () => {
                  (0, Ms.e)({
                    page: (0, Ms.c)(),
                    source: "shop"
                  })
                }
              } : void 0,
              selectedItemId: TJ ? Tn : rJ,
              onClick: JJ => {
                JJ !== Tn ? DJ(JJ) : TJ || DJ(JW(RJ.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, ks.f)(rJ)
            }), (0, hJ.jsx)("div", {
              className: "MenuSideBarFooter",
              children: RJ.currencyAmounts && Object.keys(RJ.currencyAmounts).map((JJ => {
                const ZJ = RJ.currencyAmounts[JJ];
                return ZJ.hidden ? null : (0, hJ.jsx)(AW, {
                  currency: JJ,
                  info: ZJ,
                  smaller: QJ,
                  show: sJ
                }, JJ)
              }))
            })]
          }), (0, hJ.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [XJ && (0, hJ.jsx)(fn, {
              show: sJ,
              shopInfo: RJ.shopInfo,
              selectedCategoryKey: rJ,
              buy: (JJ, ZJ, cJ) => {
                NJ(JJ, ZJ, cJ)
              },
              canAfford: mJ,
              message: RJ.onBoughtInfo
            }), TJ && sJ && (0, hJ.jsxs)(hJ.Fragment, {
              children: [oJ, (0, hJ.jsx)(tW, {
                shopInfo: RJ.shopInfo,
                selectedCategoryKey: rJ,
                selectCategory: DJ,
                buy: NJ,
                canAfford: mJ,
                currencyAmounts: RJ.currencyAmounts
              })]
            }), null === UJ && !TJ && (0, hJ.jsxs)(hJ.Fragment, {
              children: [oJ, (0, hJ.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, hJ.jsxs)("div", {
                  className: "ShopItemsInner",
                  children: [(null === (ZJ = RJ.shopInfo[rJ]) || void 0 === ZJ ? void 0 : ZJ.description) && (0, hJ.jsx)("div", {
                    className: "ShopCategoryDescription",
                    children: (0, hJ.jsx)(vs.b, {
                      text: RJ.shopInfo[rJ].description
                    })
                  }), sJ && (0, hJ.jsx)("div", {
                    className: "ShopItems",
                    ref: jJ,
                    "data-pad-initial-area": !0,
                    children: Ys(null === (cJ = RJ.shopInfo[rJ]) || void 0 === cJ ? void 0 : cJ.items).map(((JJ, ZJ) => fJ(JJ, ZJ)))
                  })]
                })
              })]
            })]
          })]
        })
      })
    }));

    function GW(JJ) {
      let {
        item: ZJ,
        minWidth: cJ,
        minHeight: eJ
      } = JJ;
      const {
        image: sJ,
        schematicId: nJ,
        imageColour: WJ
      } = ZJ;
      if (nJ) return (0, hJ.jsx)("div", {
        className: "ShopSchematic",
        style: {
          width: `${cJ}rem`,
          height: `${eJ}rem`
        },
        children: (0, hJ.jsx)(zs.d, {
          game: {
            schematicId: nJ
          }
        })
      });
      var xJ, FJ;
      if ((0, as.f)(sJ)) return (0, hJ.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${cJ}rem`,
          height: "0",
          minHeight: `${eJ}rem`
        },
        children: (0, hJ.jsx)(as.b, {
          itemName: sJ,
          amount: null !== (xJ = ZJ.amount) && void 0 !== xJ ? xJ : 0,
          amountFontSize: eJ / 4 + "rem",
          enchantmentTier: null === (FJ = ZJ.enchant) || void 0 === FJ ? void 0 : FJ.tier
        })
      });
      const iJ = sJ.slice(-4);
      return ".jpg" === iJ || ".png" === iJ ? (0, hJ.jsx)(kW, {
        image: sJ,
        minWidth: cJ
      }) : (0, hJ.jsx)(PJ.e, {
        name: sJ,
        className: "SelectedItemImage",
        style: {
          color: WJ
        }
      })
    }

    function kW(JJ) {
      let {
        image: ZJ,
        minWidth: cJ
      } = JJ;
      const {
        gameNameWithVariation: eJ
      } = (0, fZ.g)("connectedGame"), sJ = ZJ.endsWith(".jpg");
      return (0, hJ.jsx)("img", {
        className: nJ()({
          ShopPixelImage: !sJ
        }),
        style: {
          width: `${sJ?1.6*cJ:cJ}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,YJ.cc)(eJ)}/${ZJ}`,
        alt: ZJ,
        draggable: !1
      })
    }

    function dW(JJ) {
      let {
        item: ZJ,
        cost: cJ,
        currencyAmounts: eJ
      } = JJ;
      const sJ = !isNaN(cJ) && 0 !== cJ && QW(eJ, ZJ.currency);
      let nJ = null;
      return ZJ.buyButtonText ? nJ = ZJ.buyButtonText : sJ ? (nJ = cJ, ZJ.sell && (nJ = -1 * cJ), nJ = nJ.toString()) : 0 === cJ ? nJ = "Free" : ZJ.isRewardedAd && (nJ = "Watch ad"), (0, ac.G)(nJ) || " " === nJ ? null : (0, hJ.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [sJ && (0, hJ.jsx)("div", {
          style: {
            color: eJ[ZJ.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, hJ.jsx)(iW, {
            iconName: eJ[ZJ.currency].icon
          })
        }), (0, hJ.jsx)("div", {
          className: "BuyItemCost",
          children: (0, hJ.jsx)(vs.b, {
            text: nJ
          })
        })]
      })
    }

    function MW(JJ) {
      let {
        item: ZJ,
        currInput: cJ,
        updateInput: sJ,
        onSubmit: nJ
      } = JJ;
      const {
        t: PJ
      } = (0, WJ.y)(), xJ = (0, eJ.useRef)(null);
      if ((0, eJ.useEffect)((() => {
          const JJ = xJ.current;
          JJ && JJ.value !== cJ && document.activeElement !== JJ && (JJ.value = null !== cJ && void 0 !== cJ ? cJ : "")
        }), [cJ]), !ZJ.userInput) return null;
      let FJ = ZJ.userInput;
      if (pJ.featureFlags.sanitizeShopInput && "text" === ZJ.userInput.type && (FJ = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === FJ.type || "number" === FJ.type) {
        var iJ, SJ;
        console.assert(void 0 !== cJ, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(ZJ)}`);
        const JJ = "text" === FJ.type && FJ.wordCharsOnly;
        return (0, hJ.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, hJ.jsx)(wJ.d, {
            className: "ShopItemUserInputText",
            placeholderText: PJ(FJ.placeholderText),
            defaultValue: cJ,
            domRef: xJ,
            onValueChange: (ZJ, cJ) => {
              !0 === JJ && (ZJ = (0, Vs.bb)(ZJ)), xJ.current.value = ZJ, sJ(ZJ)
            },
            onEnter: nJ,
            type: FJ.type
          }, (null !== (iJ = FJ.initialValue) && void 0 !== iJ ? iJ : "") + (null !== (SJ = FJ.placeholderText) && void 0 !== SJ ? SJ : ""))
        })
      }
      if ("dropdown" === FJ.type) {
        console.assert(void 0 !== cJ, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(ZJ)}`);
        const JJ = FJ.autoSubmit;
        return (0, hJ.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, hJ.jsx)(rZ.d, {
            options: FJ.dropdownOptions.map((JJ => (0, bs.h)(JJ))),
            value: cJ,
            onChange: ZJ => {
              let {
                value: cJ
              } = ZJ;
              sJ(cJ), JJ && nJ(cJ)
            }
          })
        })
      }
      return "player" === FJ.type ? (0, hJ.jsx)(YW, {
        userInput: FJ,
        currInput: cJ,
        updateInput: sJ
      }) : "color" === FJ.type ? (0, hJ.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, hJ.jsx)("input", {
          type: "color",
          value: cJ,
          onChange: JJ => {
            sJ(JJ.target.value)
          }
        })
      }) : null
    }

    function YW(JJ) {
      let {
        userInput: ZJ,
        currInput: cJ,
        updateInput: eJ
      } = JJ;
      const sJ = (0, fZ.g)("players"),
        nJ = (0, fZ.g)("hiddenPlayerNames"),
        WJ = (0, bs.l)(sJ.ids, sJ.localId, ZJ);
      return (0, hJ.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, hJ.jsx)(rZ.d, {
          options: WJ.map((JJ => {
            const {
              name: ZJ
            } = sJ.byId[JJ];
            return {
              value: JJ,
              label: null === ZJ ? "" : (0, Qs.f)(ZJ, nJ)
            }
          })),
          value: cJ,
          onChange: JJ => {
            let {
              value: ZJ
            } = JJ;
            eJ(ZJ)
          }
        })
      })
    }

    function uW(JJ) {
      let {
        ids: ZJ
      } = JJ;
      return ZJ
    }

    function OW(JJ) {
      let {
        localId: ZJ
      } = JJ;
      return ZJ
    }
    var KW = cJ(1748);
    const lW = (0, cJ(1489).f)((JJ => JJ.PadLobbyShortcuts)),
      NW = (0, eJ.lazy)((() => Promise.resolve().then((() => cJ(5479))).then((JJ => ({
        default: JJ.Lobbyleaderboard
      }))))),
      yW = (0, eJ.lazy)((() => cJ.e(254).then((() => cJ(43049))).then((JJ => ({
        default: JJ.LobbyManageView
      })))));

    function DW(JJ) {
      let {
        show: ZJ
      } = JJ;
      return ZJ ? (0, hJ.jsx)(BW, {}) : null
    }

    function BW() {
      const JJ = (0, ds.e)();
      return (0, hJ.jsxs)(hJ.Fragment, {
        children: [(0, hJ.jsx)(lW, {}), (0, hJ.jsxs)(eJ.Suspense, {
          fallback: (0, hJ.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, hJ.jsx)(LJ.d, {})
          }),
          children: [JJ && (0, hJ.jsx)(yW, {
            leaderboard: (0, hJ.jsx)(NW, {})
          }), !JJ && (0, hJ.jsx)(NW, {})]
        })]
      })
    }
    var rW = cJ(1656),
      mW = cJ(3344),
      fW = cJ(1880),
      XW = cJ(4283),
      UW = cJ(3856),
      TW = cJ(1589),
      oW = cJ(1545),
      JP = cJ(4208),
      ZP = cJ(4219),
      cP = cJ(4361),
      eP = cJ(3324);
    const sP = "storeRecentGiftRecipients",
      nP = new Map;

    function WP() {
      try {
        const JJ = Sc.k.getItem(sP);
        return Array.isArray(JJ) ? JJ.filter((JJ => "string" === typeof(null === JJ || void 0 === JJ ? void 0 : JJ.name) && JJ.name.length > 0)).map((JJ => ({
          name: JJ.name,
          cosmetics: JJ.cosmetics && "object" === typeof JJ.cosmetics ? JJ.cosmetics : null
        }))) : []
      } catch {
        return []
      }
    }

    function PP(JJ, ZJ) {
      var cJ;
      const [sJ, nJ] = (0, eJ.useState)(""), [WJ, PJ] = (0, eJ.useState)("search"), [xJ, FJ] = (0, eJ.useState)(null), [iJ, hJ] = (0, eJ.useState)(null), SJ = (0, eJ.useRef)(null), RJ = (0, eJ.useRef)(null);
      (0, eJ.useEffect)((() => () => {
        SJ.current && clearTimeout(SJ.current)
      }), []), (0, eJ.useEffect)((() => {
        ZJ || gJ()
      }), [ZJ]);
      const CJ = null !== (cJ = null === xJ || void 0 === xJ ? void 0 : xJ.name) && void 0 !== cJ ? cJ : null;

      function tJ() {
        SJ.current && (clearTimeout(SJ.current), SJ.current = null)
      }

      function gJ() {
        tJ(), nJ(""), PJ("search"), FJ(null)
      }(0, eJ.useEffect)((() => {
        if (null === CJ || JJ === vJ.NULL_USER_CONTEXT) return;
        const ZJ = CJ.toLowerCase();
        if (ZJ === JJ.getPlayerName().toLowerCase()) return void hJ({
          name: CJ,
          result: {
            giftRecipientFound: !1,
            giftRecipientError: "store:giftRecipientIsYou"
          }
        });
        const cJ = nP.get(ZJ);
        if (cJ) return void hJ({
          name: CJ,
          result: cJ
        });
        let eJ = !1;
        return async function(JJ, ZJ) {
          try {
            const cJ = await (0, vJ.postJsonWithMetricsCookiesAndJsonResponse)(`${vZ.clientSideServerUrls.indexUrl}/index/store/gift-recipient`, {
              giftRecipientName: ZJ
            }, {
              retries: 1
            }, JJ.getMetricsCookies());
            if ("boolean" !== typeof(null === cJ || void 0 === cJ ? void 0 : cJ.giftRecipientFound)) throw new Error(`Unexpected gift recipient lookup response: ${JSON.stringify(cJ)}`);
            return cJ
          } catch (cJ) {
            return console.error("Failed to look up gift recipient:", cJ), {
              giftRecipientFound: !1,
              giftRecipientError: "store:giftRecipientLookupFailed"
            }
          }
        }(JJ, CJ).catch((JJ => (console.error("Gift recipient lookup failed:", JJ), {
          giftRecipientFound: !1,
          giftRecipientError: "store:giftRecipientLookupFailed"
        }))).then((JJ => {
          !0 !== JJ.giftRecipientFound && "store:giftRecipientLookupFailed" === JJ.giftRecipientError || nP.set(ZJ, JJ), eJ || hJ({
            name: CJ,
            result: JJ
          })
        })), () => {
          eJ = !0
        }
      }), [CJ, JJ]);
      const pJ = (0, eJ.useMemo)((() => {
        const JJ = sJ.trim();
        if (!JJ) return {
          status: "none"
        };
        if (!xJ || xJ.name !== JJ || (null === iJ || void 0 === iJ ? void 0 : iJ.name) !== xJ.name) return {
          status: "pending",
          name: JJ
        };
        const ZJ = iJ.result;
        return !1 === ZJ.giftRecipientFound ? {
          status: "error",
          name: xJ.name,
          error: ZJ.giftRecipientError
        } : {
          status: "found",
          name: ZJ.giftRecipientName,
          ownedPacks: ZJ.giftRecipientOwnedPacks,
          hasSuperRank: ZJ.giftRecipientHasSuperRank,
          isSubscriber: ZJ.giftRecipientIsSubscriber
        }
      }), [sJ, xJ, iJ]);
      (0, eJ.useEffect)((() => {
        "found" === pJ.status && "typed" === (null === xJ || void 0 === xJ ? void 0 : xJ.source) && RJ.current !== pJ.name && (RJ.current = pJ.name, (0, gZ.reportAnalyticsClick)({
          id: "store.gift_recipient",
          value: "typed"
        }))
      }), [pJ, xJ]);
      const qJ = (null === iJ || void 0 === iJ ? void 0 : iJ.name) === (null === xJ || void 0 === xJ ? void 0 : xJ.name) ? null === iJ || void 0 === iJ ? void 0 : iJ.result : null,
        jJ = !0 === (null === qJ || void 0 === qJ ? void 0 : qJ.giftRecipientFound) ? qJ.giftRecipientCosmetics : null;
      return {
        query: sJ,
        via: WJ,
        recipient: pJ,
        recipientCosmetics: jJ,
        type: function(JJ) {
          nJ(JJ), PJ("search"), tJ();
          const ZJ = JJ.trim();
          ZJ ? SJ.current = setTimeout((() => {
            FJ({
              name: ZJ,
              source: "typed"
            })
          }), 400) : FJ(null)
        },
        choose: function(JJ, ZJ) {
          tJ(), nJ(JJ), PJ("typed" === ZJ ? "search" : "prefilled" === ZJ ? "prefilled" : "suggestion"), FJ({
            name: JJ,
            source: ZJ
          }), "typed" !== ZJ && "prefilled" !== ZJ && (0, gZ.reportAnalyticsClick)({
            id: "store.gift_recipient",
            value: ZJ
          })
        },
        clear: gJ,
        recordGift: function(JJ, ZJ) {
          ! function(JJ) {
            nP.delete(JJ.toLowerCase())
          }(JJ), hJ((cJ => {
            if (!cJ || cJ.name.toLowerCase() !== JJ.toLowerCase() || !0 !== cJ.result.giftRecipientFound || "superRank" === ZJ) return cJ;
            const eJ = cJ.result.giftRecipientOwnedPacks;
            return {
              ...cJ,
              result: {
                ...cJ.result,
                giftRecipientOwnedPacks: eJ.includes(ZJ) ? eJ : [...eJ, ZJ]
              }
            }
          }))
        }
      }
    }
    var xP = cJ(3319),
      FP = cJ(5495),
      iP = cJ(259),
      hP = cJ(4095);
    const SP = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var RP = cJ(3255),
      CP = cJ(631),
      tP = cJ(3380),
      gP = cJ(3768);

    function pP(JJ) {
      let {
        cosmetics: ZJ
      } = JJ;
      return (0, hJ.jsx)("span", {
        className: "StoreRecipientAvatar",
        children: (0, hJ.jsx)(tP.b, {
          cosmetics: ZJ
        })
      })
    }

    function qP(JJ, ZJ) {
      var cJ, eJ;
      const sJ = null !== (cJ = JJ.friend) && void 0 !== cJ ? cJ : {
        isError: !1,
        name: JJ.name,
        ranks: [],
        cosmetics: null !== (eJ = JJ.cosmetics) && void 0 !== eJ ? eJ : {},
        nameColour: CP.d,
        location: {
          status: "noGamePlayed"
        }
      };
      return ZJ ? {
        ...sJ,
        cosmetics: ZJ
      } : sJ
    }

    function jP(JJ) {
      let {
        pending: ZJ
      } = JJ;
      return (0, hJ.jsx)("span", {
        className: "StoreRecipientLoader",
        children: ZJ && (0, hJ.jsx)(LJ.d, {})
      })
    }

    function IP(JJ) {
      var ZJ;
      let {
        selfName: cJ,
        giftRecipient: sJ,
        suggestionsVersion: xJ,
        pulseSignal: iJ,
        disabled: SJ
      } = JJ;
      const {
        t: RJ
      } = (0, WJ.y)(), CJ = (0, mJ.l)(), tJ = (0, eJ.useRef)(null), gJ = (0, eJ.useRef)(null), {
        query: qJ,
        via: jJ,
        recipient: IJ,
        recipientCosmetics: LJ
      } = sJ, AJ = (0, eP.n)(qJ), bJ = (0, eJ.useMemo)((() => {
        const JJ = pJ.featureFlags.useSocialFeatures ? CJ.friends.filter((JJ => !JJ.isError)) : [];
        return (0, eP.i)({
          onlineFriends: (0, mJ.h)(JJ),
          recentRecipients: WP(),
          friends: JJ,
          selfName: cJ,
          max: 8
        })
      }), [CJ.friends, cJ, xJ]), EJ = qJ.trim().toLowerCase(), HJ = "search" !== jJ && EJ ? bJ.find((JJ => JJ.name.toLowerCase() === EJ)) : void 0, aJ = HJ && "prefilled" === jJ ? [HJ, ...bJ.filter((JJ => JJ !== HJ))] : bJ, vJ = "" !== EJ && !HJ, zJ = vJ ? qJ : "", QJ = aJ.length > 0;
      (0, eJ.useEffect)((() => {
        tJ.current && tJ.current.value !== zJ && (tJ.current.value = zJ)
      }), [zJ]), (0, eJ.useEffect)((() => {
        tJ.current && (tJ.current.disabled = SJ)
      }), [SJ, iJ]);
      const VJ = (0, eJ.useRef)(0);

      function kJ() {
        "self" !== AJ && (0, gZ.reportAnalyticsClick)({
          id: "store.mode",
          value: "self"
        }), sJ.clear()
      }

      function dJ(JJ) {
        var ZJ, cJ;
        if (SJ) return;
        if (" " === JJ.key || "Enter" === JJ.key) return JJ.preventDefault(), void JJ.currentTarget.click();
        const eJ = Array.from(null !== (ZJ = null === (cJ = gJ.current) || void 0 === cJ ? void 0 : cJ.querySelectorAll("[role=radio]")) && void 0 !== ZJ ? ZJ : []),
          sJ = eJ.indexOf(JJ.currentTarget);
        let nJ;
        "ArrowRight" === JJ.key || "ArrowDown" === JJ.key ? nJ = eJ[(sJ + 1) % eJ.length] : "ArrowLeft" === JJ.key || "ArrowUp" === JJ.key ? nJ = eJ[(sJ - 1 + eJ.length) % eJ.length] : "Home" === JJ.key ? nJ = eJ[0] : "End" === JJ.key && (nJ = eJ[eJ.length - 1]), nJ && (JJ.preventDefault(), nJ.focus(), nJ.click())
      }(0, eJ.useEffect)((() => {
        var JJ;
        iJ > VJ.current && !SJ && (VJ.current = iJ, null === (JJ = tJ.current) || void 0 === JJ || JJ.focus())
      }), [iJ, SJ]);
      const MJ = "self" === AJ,
        YJ = null !== (ZJ = null === HJ || void 0 === HJ ? void 0 : HJ.name) && void 0 !== ZJ ? ZJ : null,
        uJ = "error" === IJ.status ? IJ.error : null,
        OJ = "store:giftRecipientLookupFailed" === uJ;
      return (0, hJ.jsxs)("div", {
        className: nJ()("StoreRecipientStrip", {
          StoreRecipientStripDisabled: SJ,
          StoreRecipientStripNoChips: !QJ
        }),
        children: [(0, hJ.jsx)("span", {
          className: "StoreRecipientLabel",
          "aria-hidden": !0,
          children: RJ("store:buyingFor")
        }), (0, hJ.jsxs)("div", {
          ref: gJ,
          className: "StoreRecipientRadios",
          role: "radiogroup",
          "aria-label": RJ("store:whoIsItFor"),
          children: [(0, hJ.jsxs)("div", {
            role: "radio",
            "data-pad-focusable": !0,
            "aria-checked": MJ,
            tabIndex: SJ || !MJ && null !== YJ ? -1 : 0,
            className: nJ()("StoreRecipientMe", {
              StoreRecipientChecked: MJ
            }),
            onClick: () => {
              SJ || kJ()
            },
            onKeyDown: dJ,
            children: [(0, hJ.jsx)(PJ.e, {
              name: "user"
            }), " ", RJ("store:me")]
          }), QJ && (0, hJ.jsx)("div", {
            className: "StoreRecipientChips",
            children: aJ.map((JJ => {
              const ZJ = JJ === HJ;
              return (0, hJ.jsx)("div", {
                role: "radio",
                "data-pad-focusable": !0,
                "aria-checked": ZJ,
                tabIndex: !SJ && ZJ ? 0 : -1,
                title: JJ.name,
                className: nJ()("StoreRecipientChip", {
                  StoreRecipientChecked: ZJ
                }),
                onClick: () => {
                  SJ || function(JJ) {
                    "gift" !== AJ && (0, gZ.reportAnalyticsClick)({
                      id: "store.mode",
                      value: "gift"
                    }), sJ.choose(JJ.name, JJ.kind)
                  }(JJ)
                },
                onKeyDown: dJ,
                children: (0, hJ.jsx)(gP.f, {
                  playerSocialPreview: qP(JJ, ZJ ? LJ : null),
                  opensProfileCard: !1,
                  isFriend: null !== JJ.friend,
                  hideFriendBadge: !0,
                  showLocation: null !== JJ.friend,
                  status: null === JJ.friend ? null : void 0,
                  trailing: ZJ ? (0, hJ.jsx)(jP, {
                    pending: "pending" === IJ.status
                  }) : void 0
                })
              }, JJ.name)
            }))
          })]
        }), (0, hJ.jsxs)("div", {
          className: nJ()("StoreRecipientSearch", {
            StoreRecipientChecked: vJ,
            StoreRecipientSearchPulse: iJ > 0 && !vJ,
            StoreRecipientSearchError: null !== uJ && !OJ
          }),
          onClick: () => {
            var JJ;
            null === (JJ = tJ.current) || void 0 === JJ || JJ.focus()
          },
          children: [vJ && "found" === IJ.status && LJ && (0, hJ.jsx)(pP, {
            cosmetics: LJ
          }), !(vJ && "found" === IJ.status && LJ) && (0, hJ.jsx)(PJ.e, {
            name: "magnifying-glass",
            className: "StoreRecipientSearchIcon"
          }), (0, hJ.jsx)(wJ.d, {
            className: "StoreRecipientSearchInput",
            domRef: tJ,
            placeholderText: RJ("store:searchName"),
            defaultValue: zJ,
            maxLength: GJ.l,
            onValueChange: function(JJ) {
              "gift" !== AJ && JJ.trim() && (0, gZ.reportAnalyticsClick)({
                id: "store.mode",
                value: "gift"
              }), sJ.type(JJ)
            },
            onEnter: () => {
              var JJ;
              const ZJ = null === (JJ = tJ.current) || void 0 === JJ ? void 0 : JJ.value.trim();
              ZJ && sJ.choose(ZJ, "typed")
            },
            blurOnEnter: !0
          }), vJ && (0, hJ.jsx)(jP, {
            pending: "pending" === IJ.status
          }), vJ && (0, hJ.jsx)("div", {
            ...(0, FJ.cb)({
              disabled: SJ
            }),
            "aria-label": RJ("store:clearRecipient"),
            title: RJ("store:clearRecipient"),
            className: "StoreRecipientClear",
            onClick: JJ => {
              JJ.stopPropagation(), SJ || kJ()
            },
            children: (0, hJ.jsx)(PJ.e, {
              name: "xmark"
            })
          })]
        }, iJ), uJ && (0, hJ.jsx)("div", {
          className: nJ()("StoreRecipientPopover", {
            StoreRecipientPopoverSoft: OJ
          }),
          role: "status",
          children: RJ(uJ)
        })]
      })
    }
    var wP = cJ(3189),
      LP = cJ(3425),
      AP = cJ(3788),
      bP = cJ(4871),
      EP = cJ(3260),
      HP = cJ(4402),
      aP = cJ(4405),
      vP = cJ(4367);
    const zP = [CP.x.yellow, CP.x.green, CP.x.aqua, CP.x.blue, CP.x.purple, CP.x.red];

    function QP(JJ) {
      return "needsRecipient" === JJ || "lookingUp" === JJ || "gift" === JJ || "recipientOwns" === JJ || "recipientSharesOwned" === JJ || "recipientSubscribed" === JJ
    }

    function VP(JJ) {
      const {
        onKeyDown: ZJ,
        ...cJ
      } = (0, FJ.cb)();
      return {
        ...cJ,
        "aria-label": JJ,
        onKeyDown: JJ => {
          JJ.target === JJ.currentTarget && (null === ZJ || void 0 === ZJ || ZJ(JJ))
        }
      }
    }

    function GP(JJ) {
      let {
        text: ZJ
      } = JJ;
      return (0, hJ.jsx)("span", {
        className: "StoreRainbowText",
        children: Array.from(ZJ).map(((JJ, ZJ) => (0, hJ.jsx)("span", {
          style: {
            color: zP[ZJ % zP.length]
          },
          children: JJ
        }, ZJ)))
      })
    }
    const kP = {
      recipientOwns: "store:alreadyOwns",
      sharesOwned: "store:sharesOwned",
      recipientSharesOwned: "store:recipientSharesOwned",
      subscribed: "store:subscribed",
      recipientSubscribed: "store:recipientSubscribed"
    };

    function dP(JJ) {
      let {
        state: ZJ,
        item: cJ,
        price: eJ,
        busy: sJ,
        highlight: xJ = !1,
        secondary: iJ = !1,
        onAct: SJ,
        onNeedRecipient: RJ,
        onLogin: CJ
      } = JJ;
      const {
        t: tJ
      } = (0, WJ.y)(), gJ = "superRank" === cJ ? (0, OJ.A)(Date.now()).product.days : null, pJ = "superRank" === cJ && "hyper" === (0, OJ.w)(Date.now()).look ? FJ.y : FJ.o, qJ = iJ ? FJ.i : pJ, jJ = JJ => null === gJ ? tJ(JJ ? "general:gift" : "general:buy") : tJ(JJ ? "store:giftDays" : "store:buyDays", {
        days: gJ
      }), IJ = (JJ, ZJ) => {
        const cJ = (0, hJ.jsxs)(hJ.Fragment, {
          children: [null === JJ && (0, hJ.jsx)("span", {
            className: "StoreCtaLabel StoreCtaLabelPending"
          }), null !== JJ && (0, hJ.jsx)("span", {
            className: "StoreCtaLabel",
            title: JJ,
            children: JJ
          })]
        });
        return null !== gJ ? (0, hJ.jsxs)(hJ.Fragment, {
          children: [ZJ && (0, hJ.jsx)("span", {
            className: "StoreCtaIcon",
            children: ZJ
          }), cJ, (0, hJ.jsxs)("span", {
            className: "StoreCtaPrice",
            children: ["\xb7", (0, hJ.jsx)(LP.e, {
              amount: eJ
            })]
          })]
        }) : (0, hJ.jsxs)(hJ.Fragment, {
          children: [(0, hJ.jsxs)("span", {
            className: "StoreCtaLead",
            children: [cJ, "\xb7"]
          }), (0, hJ.jsxs)("span", {
            className: "StoreCtaPrice",
            children: [ZJ, (0, hJ.jsx)(LP.e, {
              amount: eJ
            })]
          })]
        })
      };
      let wJ;
      switch (ZJ) {
        case "pending":
          wJ = (0, hJ.jsx)(pJ, {
            className: "StoreCtaButton",
            disabled: !0,
            children: IJ(null)
          });
          break;
        case "login":
          wJ = (0, hJ.jsx)(qJ, {
            className: "StoreCtaButton",
            onClick: CJ,
            children: IJ(jJ(!1))
          });
          break;
        case "owned":
          wJ = (0, hJ.jsx)(FJ.i, {
            className: "StoreCtaButton",
            onClick: () => {
              (0, wP.b)("store")
            },
            children: (0, hJ.jsxs)("span", {
              className: "StoreCtaLabel",
              children: [(0, hJ.jsx)(PJ.e, {
                name: "shirt"
              }), " ", tJ("store:equip")]
            })
          });
          break;
        case "recipientOwns":
        case "sharesOwned":
        case "recipientSharesOwned":
        case "subscribed":
        case "recipientSubscribed":
          wJ = (0, hJ.jsx)(pJ, {
            className: "StoreCtaButton",
            disabled: !0,
            children: (0, hJ.jsx)("span", {
              className: "StoreCtaLabel",
              children: tJ(kP[ZJ])
            })
          });
          break;
        case "needsRecipient":
        case "lookingUp":
        case "gift":
          wJ = (0, hJ.jsx)(pJ, {
            className: "StoreCtaButton",
            disabled: "needsRecipient" === ZJ || null === eJ,
            loading: "lookingUp" === ZJ || sJ,
            onClick: SJ,
            analyticsClick: {
              id: "store.gift",
              value: cJ
            },
            children: IJ(jJ(!0), eP.d)
          });
          break;
        case "buy":
        case "recharge":
          wJ = (0, hJ.jsx)(qJ, {
            className: "StoreCtaButton",
            loading: sJ,
            disabled: null === eJ,
            onClick: SJ,
            analyticsClick: {
              id: "store.buy",
              value: cJ
            },
            children: IJ(jJ(!1))
          })
      }
      return (0, hJ.jsx)("div", {
        className: nJ()("StoreCta", {
          StoreCtaHighlight: xJ,
          StoreCtaLabelFirst: null !== gJ
        }),
        onClick: JJ => {
          JJ.stopPropagation(), "needsRecipient" === ZJ && RJ()
        },
        children: wJ
      })
    }
    const MP = {
      common: "StorePackTileCommon",
      rare: "StorePackTileRare",
      epic: "StorePackTileEpic",
      legendary: "StorePackTileLegendary",
      mythic: "StorePackTileMythic"
    };

    function YP(JJ) {
      var ZJ;
      let {
        pack: cJ,
        state: sJ,
        busy: xJ,
        onOpen: FJ,
        onAct: iJ,
        onNeedRecipient: SJ,
        onLogin: RJ
      } = JJ;
      const {
        t: CJ
      } = (0, WJ.y)(), tJ = rW.d[cJ], gJ = JP.i[cJ], pJ = (0, RP.o)(cJ), qJ = (0, eJ.useRef)(null);
      (0, HP.j)(cJ, qJ);
      const jJ = QP(sJ),
        IJ = null !== (ZJ = tJ.displayName) && void 0 !== ZJ ? ZJ : cJ,
        wJ = (0, bP.e)((() => {
          (0, AP.h)();
          const JJ = (0, HP.e)(cJ);
          void 0 !== JJ && (0, EP.f)((0, HP.d)(JJ))
        })),
        [LJ] = (0, eJ.useState)(hP.h);
      return (0, hJ.jsxs)("div", {
        className: nJ()("StoreTile StorePackTile", MP[tJ.tier], {
          StorePackTileOwned: "owned" === sJ,
          StorePackTileRecipientOwns: "recipientOwns" === sJ,
          StoreTileGift: jJ
        }),
        ...VP(IJ),
        ref: qJ,
        "data-store-item": cJ,
        onClick: FJ,
        onPointerMove: JJ => {
          "mouse" !== JJ.pointerType || 0 === JJ.movementX && 0 === JJ.movementY || LJ || wJ.start()
        },
        onPointerLeave: wJ.cancel,
        children: [gJ && (0, hJ.jsx)(gJ, {
          simple: !0
        }), (0, hJ.jsx)("div", {
          className: "StorePackCharacters",
          children: pJ.map((JJ => (0, hJ.jsx)("div", {
            className: "StorePackCharacter",
            style: {
              backgroundImage: `url(${(0,RP.j)(JJ)})`
            }
          }, JJ)))
        }), (0, hJ.jsx)("div", {
          className: "StoreTileScrim"
        }), jJ && (0, hJ.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, hJ.jsx)(vP.c, {
          pack: cJ,
          className: nJ()({
            PackAnimatedBadgeBesideRibbon: jJ
          })
        }), (0, hJ.jsxs)("div", {
          className: "StoreTileContent",
          children: [(0, hJ.jsx)("div", {
            className: "StoreTileTitle",
            children: IJ
          }), (0, hJ.jsxs)("div", {
            className: "StoreTileMeta",
            children: [(0, hJ.jsx)(aP.c, {
              tier: tJ.tier
            }), " \xb7 ", CJ("store:itemCount", {
              count: (0, is.l)(cJ)
            }), "owned" === sJ && (0, hJ.jsxs)("span", {
              className: "StoreTileOwned",
              children: [" \xb7 ", (0, hJ.jsx)(PJ.e, {
                name: "check"
              }), " ", CJ("general:owned")]
            })]
          }), (0, hJ.jsx)(dP, {
            state: sJ,
            item: cJ,
            price: (0, mW.f)(cJ),
            busy: xJ,
            onAct: iJ,
            onNeedRecipient: SJ,
            onLogin: RJ
          })]
        })]
      })
    }
    var uP = cJ(1664),
      OP = cJ(4903),
      KP = cJ(4422),
      lP = cJ(5031),
      NP = cJ(35499),
      yP = cJ(4940);
    const DP = {
      cape: uJ.g.cape
    };

    function BP(JJ) {
      var ZJ, cJ;
      let {
        wearer: sJ,
        active: PJ,
        tryOn: xJ = DP,
        framing: FJ = "store",
        glow: iJ = !0,
        turnable: SJ = !1,
        className: RJ
      } = JJ;
      const {
        t: CJ
      } = (0, WJ.y)(), tJ = (0, eJ.useRef)(null), [gJ] = (0, eJ.useState)(hP.h), pJ = function(JJ) {
        const [ZJ, cJ] = (0, eJ.useState)(!1);
        return (0, eJ.useEffect)((() => {
          const ZJ = new IntersectionObserver((JJ => {
            cJ(JJ[JJ.length - 1].isIntersecting)
          }));
          return ZJ.observe(JJ.current), () => {
            ZJ.disconnect()
          }
        }), [JJ]), ZJ
      }(tJ), qJ = (0, yP.g)("storeRank"), jJ = null !== (ZJ = sJ.name) && void 0 !== ZJ ? ZJ : CJ(sJ.gift ? "store:hyperWearerFriend" : "store:hyperWearerYou"), IJ = null !== (cJ = sJ.cosmetics) && void 0 !== cJ ? cJ : {}, wJ = `${jJ}|${JSON.stringify(IJ)}`, LJ = PJ && pJ && !gJ && !qJ, [AJ, bJ] = (0, eJ.useState)(null);
      LJ || null === AJ || bJ(null);
      const EJ = LJ && AJ === wJ;
      return (0, hJ.jsxs)("div", {
        ref: tJ,
        className: nJ()("HyperRankStage", RJ, {
          HyperRankStageDrawn: EJ
        }),
        children: [iJ && (0, hJ.jsx)("div", {
          className: "HyperRankStageGlow"
        }), (0, hJ.jsx)(OJ.e, {
          className: "HyperRankStageStandIn"
        }), LJ && (0, hJ.jsx)(rP, {
          name: jJ,
          cosmetics: IJ,
          tryOn: xJ,
          framing: FJ,
          turnable: SJ,
          onDrawn: () => {
            bJ(wJ)
          }
        }, wJ), (0, hJ.jsx)("div", {
          className: "HyperRankStageFloor"
        })]
      })
    }

    function rP(JJ) {
      let {
        name: ZJ,
        cosmetics: cJ,
        tryOn: sJ,
        framing: WJ,
        turnable: PJ,
        onDrawn: xJ
      } = JJ;
      const FJ = (0, eJ.useRef)(null),
        iJ = (0, eJ.useRef)(0),
        SJ = (0, eJ.useRef)(null),
        RJ = (0, eJ.useMemo)((() => {
          var JJ;
          return {
            name: ZJ,
            ranks: [uJ.g.rank],
            nameColour: null !== (JJ = cJ.nameColour) && void 0 !== JJ ? JJ : CP.d
          }
        }), [ZJ, cJ.nameColour]),
        CJ = JJ => {
          var ZJ;
          (null === (ZJ = SJ.current) || void 0 === ZJ ? void 0 : ZJ.pointerId) === JJ.pointerId && (SJ.current = null)
        },
        tJ = PJ ? {
          onPointerDown: JJ => {
            0 === JJ.button && (SJ.current = {
              pointerId: JJ.pointerId,
              x: JJ.clientX
            }, JJ.currentTarget.setPointerCapture(JJ.pointerId))
          },
          onPointerMove: JJ => {
            var ZJ;
            const cJ = SJ.current;
            (null === cJ || void 0 === cJ ? void 0 : cJ.pointerId) === JJ.pointerId && (iJ.current -= (JJ.clientX - cJ.x) * NP.b, cJ.x = JJ.clientX, null === (ZJ = FJ.current) || void 0 === ZJ || ZJ.turnCamera(iJ.current))
          },
          onPointerUp: CJ,
          onPointerCancel: CJ
        } : {};
      return (0, hJ.jsx)("div", {
        className: nJ()("HyperRankStageLive", {
          HyperRankStageTurnable: PJ
        }),
        ...tJ,
        children: (0, hJ.jsx)(eJ.Suspense, {
          fallback: null,
          children: (0, hJ.jsx)(AP.d, {
            ref: FJ,
            owner: "storeRank",
            framing: WJ,
            forcedCosmetics: sJ,
            nametag: RJ,
            onReady: () => {
              var JJ;
              null === (JJ = FJ.current) || void 0 === JJ || JJ.setAllCosmetics(cJ)
            },
            onDrawn: xJ
          })
        })
      })
    }
    var mP = cJ(5033);

    function fP(JJ) {
      var ZJ;
      return null !== (ZJ = (0, Fs.h)(JJ)) && void 0 !== ZJ ? ZJ : Fs.o[Fs.o.length - 1]
    }

    function XP(JJ, ZJ) {
      return JJ.tiers.flatMap((JJ => {
        var cJ;
        return null !== (cJ = JJ[ZJ]) && void 0 !== cJ ? cJ : []
      }))
    }

    function UP(JJ) {
      const ZJ = XP(JJ, "hyper");
      return ZJ.filter((JJ => "cosmetic" === JJ.kind && !(0, lP.w)(JJ, ZJ)))
    }

    function TP(JJ, ZJ) {
      const cJ = XP(JJ, ZJ).find((JJ => "xpBoost" === JJ.kind));
      return "xpBoost" === (null === cJ || void 0 === cJ ? void 0 : cJ.kind) ? cJ : null
    }

    function oP(JJ) {
      return [{
        id: "colourfulNames",
        icon: "palette",
        title: (0, hJ.jsx)(GP, {
          text: JJ("store:colourfulNames")
        }),
        detail: JJ("store:perkColourfulNamesDetail")
      }, {
        id: "capes",
        icon: "shirt",
        title: JJ("store:perkCapes"),
        detail: JJ("store:perkCapesDetail")
      }, {
        id: "nametag",
        icon: "user",
        title: JJ("store:perkNametag", {
          rank: JJ((0, OJ.r)(uJ.g.id).nameKey)
        }),
        detail: JJ("store:perkNametagDetail")
      }, {
        id: "noAdverts",
        icon: "eye-slash",
        title: JJ("store:perkNoAdverts"),
        detail: JJ("store:perkNoAdvertsDetail")
      }, {
        id: "friends",
        icon: "user-group",
        title: JJ("store:perkFriends", {
          count: (0, CZ.e)([uJ.g.rank])
        }),
        detail: JJ("store:perkFriendsDetail", {
          count: (0, CZ.e)([])
        })
      }]
    }

    function Jx() {
      const {
        t: JJ
      } = (0, WJ.y)(), ZJ = [{
        id: "battlePass",
        icon: "crown",
        title: JJ("store:perkBattlePassTrack")
      }, ...oP(JJ)];
      return (0, hJ.jsx)("ul", {
        className: "HyperRankTilePerks",
        children: ZJ.map((JJ => (0, hJ.jsxs)("li", {
          children: [(0, hJ.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, hJ.jsx)(PJ.e, {
              name: JJ.icon
            })
          }), JJ.title]
        }, JJ.id)))
      })
    }

    function Zx() {
      const {
        t: JJ
      } = (0, WJ.y)();
      return (0, hJ.jsxs)("div", {
        className: "HyperRankPerkTiles",
        children: [(0, hJ.jsx)(cx, {}), oP(JJ).map((JJ => (0, hJ.jsxs)("div", {
          className: "HyperRankPerkTile",
          children: [(0, hJ.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, hJ.jsx)(PJ.e, {
              name: JJ.icon
            })
          }), (0, hJ.jsxs)("div", {
            className: "HyperRankPerkText",
            children: [(0, hJ.jsx)("b", {
              children: JJ.title
            }), (0, hJ.jsx)("small", {
              children: JJ.detail
            })]
          })]
        }, JJ.id)))]
      })
    }

    function cx() {
      const {
        t: JJ,
        selectedLanguage: ZJ
      } = (0, WJ.y)(), cJ = fP(Date.now()), eJ = UP(cJ), sJ = function(JJ) {
        return UP(JJ).filter((JJ => null !== (0, lP.s)(JJ) || null !== (0, lP.v)(JJ))).reverse()
      }(cJ).slice(0, 4), nJ = TP(cJ, "hyper"), xJ = TP(cJ, "free"), FJ = (0, WJ.c)(ZJ.code, "store:battlePassTiersEnds", cJ.endsAtMs, {
        month: "long",
        day: "numeric"
      });
      return (0, hJ.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankBattlePassPerk",
        children: [(0, hJ.jsx)("span", {
          className: "HyperRankPerkIcon",
          children: (0, hJ.jsx)(PJ.e, {
            name: "crown"
          })
        }), (0, hJ.jsxs)("div", {
          className: "HyperRankPerkText",
          children: [(0, hJ.jsx)("b", {
            children: JJ("store:battlePassSeason", {
              season: cJ.seasonNumber
            })
          }), (0, hJ.jsx)("small", {
            children: JJ("store:battlePassTiersEnds", {
              tiers: cJ.tierCount,
              date: FJ
            })
          })]
        }), (0, hJ.jsxs)("div", {
          className: "HyperRankBattlePassRewards",
          children: [(0, hJ.jsx)("span", {
            className: "HyperRankBattlePassCount",
            children: 1 === eJ.length ? JJ("store:battlePassOneCosmetic") : JJ("store:battlePassCosmetics", {
              count: eJ.length
            })
          }), (0, hJ.jsxs)("div", {
            className: "HyperRankBattlePassFeatured",
            children: [sJ.map((ZJ => (0, hJ.jsx)("span", {
              className: "HyperRankBattlePassReward",
              title: (0, lP.h)(ZJ, JJ),
              children: (0, hJ.jsx)(mP.e, {
                reward: ZJ
              })
            }, ZJ.id))), eJ.length > sJ.length && (0, hJ.jsx)("span", {
              className: "HyperRankBattlePassReward HyperRankBattlePassMore",
              children: JJ("store:battlePassMore", {
                count: eJ.length - sJ.length
              })
            })]
          })]
        }), (0, hJ.jsxs)("ul", {
          className: "HyperRankBattlePassFacts",
          children: [nJ && xJ && (0, hJ.jsxs)("li", {
            children: [(0, hJ.jsx)(PJ.e, {
              name: "angles-up"
            }), JJ("store:battlePassXp", {
              multiplier: nJ.multiplier,
              minutes: nJ.minutes,
              freeMinutes: xJ.minutes
            })]
          }), (0, hJ.jsxs)("li", {
            children: [(0, hJ.jsx)(PJ.e, {
              name: "lock-open"
            }), JJ("store:battlePassUnlockAtOnce")]
          })]
        })]
      })
    }
    const ex = ["snowmanSet", "skis", "reindeerPet"];

    function sx() {
      const JJ = fP(Date.now()),
        ZJ = {};
      let cJ = 0;
      for (const sJ of JJ.tiers) {
        const JJ = sJ.hyper;
        var eJ;
        if ("cosmetic" === (null === JJ || void 0 === JJ ? void 0 : JJ.kind) && ex.includes(JJ.id)) Object.assign(ZJ, null === (eJ = (0, lP.o)(JJ)) || void 0 === eJ ? void 0 : eJ.cosmetics), cJ++
      }
      return cJ < ex.length && console.warn(`Hyper Rank's page wears ${cJ} of its ${ex.length} rewards: ${JJ.seasonId} lacks the others`), {
        ...ZJ,
        cape: uJ.g.cape
      }
    }

    function nx(JJ) {
      let {
        wearer: ZJ
      } = JJ;
      const cJ = (0, eJ.useMemo)(sx, []);
      return (0, hJ.jsx)(BP, {
        className: "HyperRankShowcase",
        wearer: ZJ,
        active: !0,
        tryOn: cJ,
        framing: "showcase",
        glow: !1,
        turnable: !0
      })
    }
    const Wx = cJ.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function Px() {
      (0, EP.f)(Wx, {
        lowPriority: !1
      })
    }

    function xx() {
      const {
        t: JJ
      } = (0, WJ.y)(), [ZJ, cJ] = (0, eJ.useState)("starting"), sJ = (0, eJ.useRef)(null), nJ = (0, Wc.b)(), xJ = (0, eJ.useRef)(null), iJ = (0, eJ.useCallback)((() => {
        const JJ = sJ.current;
        null !== JJ.error && JJ.load();
        const ZJ = JJ.play();
        xJ.current = ZJ, ZJ.catch((JJ => {
          (0, OP.c)("Failed to play Super Rank video", JJ), nJ.current && xJ.current === ZJ && cJ("failed")
        }))
      }), [nJ]);
      return (0, eJ.useEffect)((() => {
        const JJ = sJ.current;
        let ZJ;

        function cJ() {
          clearTimeout(ZJ), ZJ = setTimeout(iJ, 3e3)
        }
        return iJ(), JJ.addEventListener("ended", cJ), () => {
          clearTimeout(ZJ), JJ.removeEventListener("ended", cJ)
        }
      }), [iJ]), (0, hJ.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, hJ.jsx)("video", {
          ref: sJ,
          src: `${vZ.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: Wx,
          muted: !0,
          playsInline: !0,
          controls: "playing" === ZJ,
          onPlaying: () => {
            cJ("playing")
          },
          onError: () => {
            cJ("failed")
          }
        }), ("failed" === ZJ || "loading" === ZJ) && (0, hJ.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, hJ.jsx)(FJ.e, {
            ariaLabel: JJ("general:play"),
            loading: "loading" === ZJ,
            onClick: () => {
              cJ("loading"), iJ()
            },
            touchPressOn: "pointerup",
            children: (0, hJ.jsx)(PJ.e, {
              name: "play"
            })
          })
        })]
      })
    }

    function Fx(JJ) {
      let {
        tierId: ZJ,
        wearer: cJ,
        onBack: eJ,
        cta: sJ,
        recipient: PJ,
        afterCta: xJ
      } = JJ;
      const {
        t: iJ
      } = (0, WJ.y)(), SJ = "hyper" === (0, OJ.r)(ZJ).look;
      return (0, hJ.jsxs)("div", {
        className: nJ()("StoreSuperRankDetail", {
          StoreHyperRankDetail: SJ
        }),
        children: [(0, hJ.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, hJ.jsx)(FJ.c, {
            className: "StoreDetailBackButton",
            onClick: eJ,
            padBack: !0,
            children: iJ("general:back")
          }), (0, hJ.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, hJ.jsx)(OJ.m, {
              tierId: ZJ
            })
          }), PJ]
        }), (0, hJ.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [SJ && (0, hJ.jsx)(nx, {
            wearer: cJ
          }), !SJ && (0, hJ.jsx)(xx, {}), (0, hJ.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [SJ && (0, hJ.jsx)(Zx, {}), !SJ && (0, hJ.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, hJ.jsx)(KP.d, {
                tierId: ZJ
              })
            }), (0, hJ.jsxs)("div", {
              className: "StoreTileActions",
              children: [sJ, xJ]
            })]
          })]
        })]
      })
    }
    var ix = cJ(4302),
      hx = cJ(3800);

    function Sx() {
      const {
        t: JJ
      } = (0, WJ.y)();
      return (0, hJ.jsx)("div", {
        className: "SmallTextBold",
        children: JJ("payments:legalDocumentLoadFailed")
      })
    }
    const Rx = (0, eJ.lazy)((() => (0, hx.e)(Promise.all([cJ.e(146), cJ.e(712)]).then((() => cJ(7597))), (JJ => JJ.default), Sx))),
      Cx = (0, eJ.lazy)((() => (0, hx.e)(cJ.e(148).then((() => cJ(7608))), (JJ => JJ.default), Sx)));

    function tx(JJ, ZJ) {
      JJ.preventDefault(), sZ.NotificationProvider.showCustomPopup({
        body: (0, hJ.jsx)("div", {
          className: "AppLegalDocument",
          children: (0, hJ.jsx)(eJ.Suspense, {
            fallback: (0, hJ.jsx)(LJ.d, {}),
            children: (0, hJ.jsx)(ZJ, {})
          })
        }),
        middleScreenPopupClassName: "AppLegalDocumentPopup",
        unlockPointerKey: "appLegalDocument"
      })
    }

    function gx(JJ) {
      let {
        price: ZJ,
        perks: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, WJ.y)();
      return (0, hJ.jsxs)("div", {
        className: "StoreSubscriptionTerms",
        children: [cJ, (0, hJ.jsx)("div", {
          className: "SmallTextLight",
          children: eJ("payments:subscriptionRenewsMonthly", {
            price: ZJ
          })
        }), (0, hJ.jsxs)("div", {
          className: "StoreSubscriptionTermsLinks SmallTextLight",
          children: ["mobileIos" === aJ.siteUsed && (0, hJ.jsx)("a", {
            href: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
            target: "_blank",
            rel: "noreferrer",
            children: eJ("payments:appleTermsOfUse")
          }), "mobileIos" !== aJ.siteUsed && (0, hJ.jsx)("a", {
            href: "/terms-of-service",
            onClick: JJ => {
              tx(JJ, Cx)
            },
            children: eJ("homePage:termsOfService")
          }), (0, hJ.jsx)("a", {
            href: "/privacy-policy",
            onClick: JJ => {
              tx(JJ, Rx)
            },
            children: eJ("homePage:privacyPolicy")
          })]
        })]
      })
    }
    var px = cJ(4383),
      qx = cJ(4390),
      jx = cJ(4261);

    function Ix(JJ) {
      const {
        userContext: ZJ
      } = (0, CJ.b)(), {
        purchaseUnderWay: cJ,
        notice: sJ,
        subscribe: nJ
      } = (0, jx.b)(), [WJ, PJ] = (0, eJ.useState)(null), [xJ, FJ] = (0, eJ.useState)(0), iJ = (0, Wc.b)(), hJ = ZJ !== vJ.NULL_USER_CONTEXT, SJ = hJ && (ZJ.mayBuy() || (0, yJ.guestsMayBuy)()), RJ = null !== WJ && WJ.loadedFor === ZJ ? WJ.offer : null, tJ = null === sJ || void 0 === sJ ? void 0 : sJ.pendingIntentId, gJ = (0, eJ.useRef)(tJ);

      function pJ() {
        FJ((JJ => JJ + 1))
      }
      return (0, eJ.useEffect)((() => {
        void 0 !== gJ.current && void 0 === tJ && pJ(), gJ.current = tJ
      }), [tJ]), (0, eJ.useEffect)((() => {
        if (!hJ) return;
        let cJ = !1;
        return async function(JJ, ZJ) {
          const {
            offering: cJ
          } = await (0, oJ.getBillingClient)().getOfferings(JJ), eJ = null === cJ || void 0 === cJ ? void 0 : cJ.packages.find(TJ.isPricedPackage);
          return void 0 === eJ ? {
            kind: "unavailable"
          } : ZJ ? {
            kind: "loaded",
            pkg: eJ,
            preview: await (0, qx.c)(eJ.productId)
          } : {
            kind: "loaded",
            pkg: eJ,
            preview: {
              kind: "none"
            }
          }
        }(JJ, SJ).catch((ZJ => (console.error(`Billing: loading the ${JJ} subscription or its preview failed:`, ZJ), {
          kind: "loadFailed"
        }))).then((JJ => {
          cJ || PJ((cJ => "loadFailed" === JJ.kind && (null === cJ || void 0 === cJ ? void 0 : cJ.loadedFor) === ZJ ? cJ : {
            loadedFor: ZJ,
            offer: JJ
          }))
        })), () => {
          cJ = !0
        }
      }), [JJ, ZJ, hJ, SJ, xJ]), {
        offer: RJ,
        purchaseUnderWay: cJ,
        notice: sJ,
        pendingIntentId: tJ,
        mountedRef: iJ,
        checkOut: async function(JJ) {
          const cJ = await nJ(JJ);
          iJ.current && ("unknownPackage" === cJ.kind && PJ({
            loadedFor: ZJ,
            offer: {
              kind: "unavailable"
            }
          }), pJ())
        }
      }
    }

    function wx(JJ) {
      let {
        onOfferedChange: ZJ
      } = JJ;
      return (0, yJ.usePurchasesAllowed)() && (0, yJ.subscriptionsSold)() ? (0, hJ.jsx)(Lx, {
        onOfferedChange: ZJ
      }) : null
    }

    function Lx(JJ) {
      let {
        onOfferedChange: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, WJ.y)(), {
        offer: sJ,
        purchaseUnderWay: nJ,
        notice: PJ,
        pendingIntentId: xJ,
        mountedRef: iJ,
        checkOut: SJ
      } = Ix((0, OJ.r)(uJ.g.id).placementId), [RJ, CJ] = (0, eJ.useState)(!1), tJ = null === sJ || "loaded" === sJ.kind && "refused" !== sJ.preview.kind;
      if ((0, eJ.useEffect)((() => {
          ZJ(tJ)
        }), [tJ]), null === sJ || "unavailable" === sJ.kind) return null;
      if ("loadFailed" === sJ.kind) return (0, hJ.jsx)(ix.i, {
        notice: {
          kind: "error",
          key: "payments:subscriptionLoadFailed"
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const {
        pkg: gJ,
        preview: qJ
      } = sJ;
      if ("refused" === qJ.kind) return (0, hJ.jsx)(ix.i, {
        notice: {
          kind: "error",
          key: "payments:subscribeRefusedGemRank",
          values: {
            date: new Date(qJ.until).toLocaleDateString()
          }
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const jJ = (0, nZ.f)(gJ);
      return (0, hJ.jsxs)("div", {
        className: "StoreSubscribe",
        onClick: JJ => {
          JJ.stopPropagation()
        },
        children: [(0, hJ.jsx)(ix.i, {
          notice: PJ,
          className: "SmallTextBold"
        }), (0, hJ.jsx)(ix.c, {
          className: "SmallTextBold"
        }), (0, hJ.jsx)("div", {
          className: "StoreCta",
          children: (0, hJ.jsx)(FJ.y, {
            className: "StoreSubscribeButton",
            onClick: () => {
              !async function(JJ, ZJ) {
                if ("refund" === ZJ.kind) {
                  CJ(!0);
                  const JJ = await (0, px.b)(ZJ, null);
                  if (!iJ.current) return;
                  if (CJ(!1), !JJ) return
                }
                await SJ(JJ)
              }(gJ, qJ)
            },
            disabled: void 0 !== xJ,
            loading: nJ || RJ,
            analyticsClick: {
              id: "store.buy",
              value: "subscription"
            },
            children: (0, hJ.jsx)("span", {
              className: "StoreCtaLabel",
              children: cJ("payments:subscribeContinue", {
                price: jJ
              })
            })
          })
        }), (0, pJ.isMobileApp)() && (0, hJ.jsx)(gx, {
          price: jJ,
          perks: (0, hJ.jsx)(Jx, {})
        })]
      })
    }

    function Ax() {
      const {
        t: JJ
      } = (0, WJ.y)();
      return (0, hJ.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, hJ.jsxs)("li", {
          children: [(0, hJ.jsx)(PJ.e, {
            name: "check"
          }), (0, hJ.jsx)(GP, {
            text: JJ("store:colourfulNames")
          })]
        }), (0, hJ.jsxs)("li", {
          children: [(0, hJ.jsx)(PJ.e, {
            name: "check"
          }), JJ("store:perkCapes")]
        }), (0, hJ.jsxs)("li", {
          children: [(0, hJ.jsx)(PJ.e, {
            name: "check"
          }), JJ("store:perkNoAdverts")]
        }), (0, hJ.jsxs)("li", {
          children: [(0, hJ.jsx)(PJ.e, {
            name: "check"
          }), JJ("store:perkFriends", {
            count: (0, CZ.e)(["super"])
          })]
        })]
      })
    }

    function bx(JJ, ZJ) {
      return 1 === ZJ ? JJ("store:oneDayLeft") : JJ("store:daysLeft", {
        days: ZJ
      })
    }

    function Ex(JJ) {
      let {
        daysLeft: ZJ,
        totalDays: cJ,
        urgent: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, WJ.y)(), PJ = cJ > 0 ? Math.min(1, Math.max(.03, ZJ / cJ)) : 1;
      return (0, hJ.jsxs)("div", {
        className: nJ()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: eJ
        }),
        children: [(0, hJ.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: bx(sJ, ZJ)
        }), (0, hJ.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, hJ.jsx)("i", {
            style: {
              width: 100 * PJ + "%"
            }
          })
        })]
      })
    }

    function Hx(JJ) {
      var ZJ;
      let {
        state: cJ,
        urgent: sJ,
        daysLeft: PJ,
        totalDays: xJ,
        recipientHasSuperRank: FJ,
        busy: iJ,
        highlight: SJ,
        onOpen: RJ,
        onAct: tJ,
        onNeedRecipient: gJ,
        onLogin: qJ,
        wearer: jJ,
        live: IJ,
        onWake: wJ
      } = JJ;
      const {
        t: LJ
      } = (0, WJ.y)(), {
        userContext: AJ
      } = (0, CJ.b)(), bJ = Date.now(), EJ = (0, OJ.w)(bJ), HJ = "hyper" === EJ.look, aJ = HJ ? void 0 : Px, vJ = QP(cJ), zJ = (0, OJ.A)(bJ), {
        days: QJ
      } = zJ.product, VJ = LJ("store:recipientHasSuperRank", {
        giftDays: QJ
      }), GJ = null === (ZJ = SZ("subscribed" === cJ)) || void 0 === ZJ ? void 0 : ZJ.text, kJ = vJ ? null : (0, OJ.u)(AJ.superRankInfo, bJ), dJ = HJ && !vJ && "subscribed" !== cJ && "pending" !== cJ && (0, yJ.subscriptionsSold)() && !(0, pJ.isMobileApp)(), [MJ, YJ] = (0, eJ.useState)(!0);
      return (0, hJ.jsxs)("div", {
        className: nJ()("StoreTile StoreSuperRankTile", {
          StoreTileGift: vJ,
          StoreSuperRankTileUrgent: "recharge" === cJ && sJ,
          StoreSuperRankTileWithChip: FJ,
          StoreSuperRankTileGiftReady: "gift" === cJ,
          StoreHyperRankTile: HJ
        }),
        ...VP(LJ(EJ.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: aJ,
        onFocus: aJ,
        onPointerMove: JJ => {
          !HJ || IJ || "mouse" !== JJ.pointerType || 0 === JJ.movementX && 0 === JJ.movementY || wJ()
        },
        onClick: RJ,
        children: [HJ && (0, hJ.jsx)(BP, {
          className: "StoreHyperRankTileStage",
          wearer: jJ,
          active: IJ
        }), !HJ && (0, hJ.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${EJ.artUrl})`
          }
        }), vJ && (0, hJ.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, hJ.jsxs)("div", {
          className: "StoreTileContent",
          children: [FJ && (0, hJ.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: VJ,
            children: VJ
          }), (0, hJ.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, hJ.jsx)(OJ.m, {
              tierId: (0, KJ.k)(bJ).id
            })
          }), vJ && (0, hJ.jsx)("div", {
            className: "StoreTilePitch",
            children: LJ("store:giftPitch", {
              days: QJ
            })
          }), HJ && ("buy" === cJ || "login" === cJ) && null === kJ && (0, hJ.jsx)("div", {
            className: "StoreTilePitch",
            children: LJ("store:hyperHook")
          }), "recharge" === cJ && (0, hJ.jsx)(Ex, {
            daysLeft: PJ,
            totalDays: xJ,
            urgent: sJ
          }), GJ && (0, hJ.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, hJ.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: GJ
            })
          }), null !== kJ && (0, hJ.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, hJ.jsx)(NJ, {
              className: "StoreSuperRankDaysLeft",
              until: kJ
            })
          }), HJ && (0, hJ.jsx)(Jx, {}), !HJ && (0, hJ.jsx)(Ax, {}), (0, hJ.jsxs)("div", {
            className: "StoreTileActions",
            children: [dJ && (0, hJ.jsx)(wx, {
              onOfferedChange: YJ
            }), (0, uP.e)(zJ.product.tierId, bJ) && (0, hJ.jsx)(dP, {
              state: cJ,
              item: "superRank",
              price: zJ.price,
              busy: iJ,
              highlight: SJ,
              secondary: dJ && MJ,
              onAct: tJ,
              onNeedRecipient: gJ,
              onLogin: qJ
            }), "needsRecipient" === cJ && (0, hJ.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: LJ("store:pickRecipientFirst")
            }), "recharge" === cJ && sJ && (0, hJ.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === PJ ? LJ("store:endsInOneDay") : LJ("store:endsInDays", {
                days: PJ
              })
            })]
          })]
        })]
      })
    }
    var ax = cJ(1648),
      vx = cJ(1552),
      zx = cJ(4893);

    function Qx() {
      return (0, hJ.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var Vx = cJ(1418),
      Gx = cJ(1660),
      kx = cJ(35509);

    function dx(JJ) {
      let {
        character: ZJ,
        drawn: cJ,
        onDrawn: sJ
      } = JJ;
      const WJ = (0, eJ.useRef)(null),
        PJ = (0, kx.e)(ZJ);
      return (0, hJ.jsx)("div", {
        className: nJ()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: cJ
        }),
        children: (0, hJ.jsx)(eJ.Suspense, {
          fallback: null,
          children: (0, hJ.jsx)(AP.d, {
            ref: WJ,
            framing: "store",
            turntableFromYaw: cJ ? PJ.yaw : null,
            onReady: () => {
              var JJ, cJ;
              null === (JJ = WJ.current) || void 0 === JJ || JJ.setOrbit(PJ), null === (cJ = WJ.current) || void 0 === cJ || cJ.setAllCosmetics(Gx.d[ZJ].cosmetics)
            },
            onDrawn: sJ
          })
        })
      })
    }
    var Mx = cJ(4374);
    const Yx = {
        common: "StoreCharacterCardCommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic"
      },
      ux = new Set(["wildSpirits"]);

    function Ox(JJ) {
      var ZJ;
      let {
        tile: cJ,
        design: sJ,
        canGoLive: xJ,
        live: FJ,
        busy: iJ,
        highlight: SJ,
        onLiveStart: RJ,
        onLiveEnd: CJ,
        onOpen: tJ,
        onAct: gJ,
        onNeedRecipient: pJ,
        onLogin: qJ
      } = JJ;
      const {
        t: jJ
      } = (0, WJ.y)(), {
        pack: IJ,
        state: wJ
      } = cJ, LJ = rW.d[IJ], AJ = (0, rW.e)(IJ), bJ = (0, RP.n)(IJ), EJ = JP.i[bJ], HJ = ux.has(bJ), {
        tier: aJ
      } = LJ, vJ = (0, Mx.f)(IJ), zJ = "legendary" === aJ || "mythic" === aJ, QJ = (0, eJ.useRef)(null);
      (0, Vx.b)(QJ, "epic" === aJ || zJ || HJ);
      const [GJ, kJ] = (0, eJ.useState)(!1);
      return !FJ && GJ && kJ(!1), (0, hJ.jsxs)("div", {
        ref: QJ,
        className: nJ()("StoreCharacterCard", `StoreCharacterCard${sJ}`, Yx[aJ], {
          StoreCharacterCardOwned: "owned" === wJ || "recipientOwns" === wJ,
          StoreCharacterCardGift: QP(wJ),
          StoreCharacterCardItem: void 0 === AJ
        }),
        onPointerMove: JJ => {
          "mouse" !== JJ.pointerType || 0 === JJ.movementX && 0 === JJ.movementY || !xJ || FJ || void 0 === AJ || RJ()
        },
        onPointerLeave: CJ,
        children: [(0, hJ.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: EJ && (0, hJ.jsx)(EJ, {
            simple: !0
          })
        }), zJ && (0, hJ.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, hJ.jsxs)(VJ.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, ax.d)({
            kind: "pack",
            pack: IJ
          }, Date.now()),
          "data-store-item": IJ,
          onClick: JJ => {
            (0, vx.c)(JJ) && (JJ.preventDefault(), tJ())
          },
          children: [(0, hJ.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, hJ.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, hJ.jsx)("div", {
              className: nJ()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: GJ
              }),
              style: {
                backgroundImage: `url(${(0,RP.v)(IJ)})`
              }
            }), FJ && void 0 !== AJ && (0, hJ.jsx)(dx, {
              character: AJ,
              drawn: GJ,
              onDrawn: () => {
                kJ(!0)
              }
            })]
          }), (0, hJ.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (ZJ = LJ.displayName) && void 0 !== ZJ ? ZJ : IJ
          }), (0, hJ.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, hJ.jsx)(aP.c, {
              tier: aJ
            }), vJ && (0, hJ.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, hJ.jsx)(PJ.e, {
                name: "film"
              }), jJ("packPerks:badgeAnimated")]
            })]
          })]
        }), (0, hJ.jsx)("div", {
          className: "StoreCharacterScrim"
        }), HJ && (0, hJ.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, hJ.jsx)(Qx, {})
        }), (0, hJ.jsx)(vP.c, {
          pack: IJ,
          iconOnly: !0,
          className: nJ()({
            PackAnimatedBadgeBelowOwned: "owned" === wJ
          })
        }), "owned" === wJ && (0, hJ.jsx)("span", {
          className: "StoreCharacterOwned",
          title: jJ("general:owned"),
          "aria-label": jJ("general:owned"),
          children: (0, hJ.jsx)(PJ.e, {
            name: "check"
          })
        }), (0, hJ.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, hJ.jsx)(dP, {
            state: wJ,
            item: IJ,
            price: (0, mW.f)(IJ),
            busy: iJ,
            highlight: SJ,
            onAct: gJ,
            onNeedRecipient: pJ,
            onLogin: qJ
          })
        })]
      })
    }

    function Kx(JJ) {
      let {
        tiles: ZJ,
        busy: cJ,
        highlightItem: sJ,
        onOpen: nJ,
        onAct: WJ,
        onNeedRecipient: PJ,
        onLogin: xJ,
        livePack: FJ,
        setLivePack: iJ
      } = JJ;
      const SJ = (0, zx.q)("storeCharacterCardFoil"),
        RJ = (0, zx.q)("storeCharacterCardSpotlight"),
        CJ = SJ ? "Foil" : RJ ? "Spotlight" : "Showcase",
        [tJ] = (0, eJ.useState)(hP.h);
      return (0, hJ.jsx)("div", {
        className: "StoreCharacterGrid",
        children: ZJ.map((JJ => (0, hJ.jsx)(Ox, {
          tile: JJ,
          design: CJ,
          canGoLive: !tJ,
          live: FJ === JJ.pack,
          busy: cJ,
          highlight: sJ === JJ.pack,
          onLiveStart: () => {
            iJ(JJ.pack)
          },
          onLiveEnd: () => {
            iJ((ZJ => ZJ === JJ.pack ? null : ZJ))
          },
          onOpen: () => {
            nJ(JJ.pack)
          },
          onAct: () => {
            WJ(JJ.pack)
          },
          onNeedRecipient: PJ,
          onLogin: () => {
            xJ(JJ.pack)
          }
        }, JJ.pack)))
      })
    }
    var lx = cJ(35522);

    function Nx(JJ) {
      let {
        title: ZJ
      } = JJ;
      return (0, hJ.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, hJ.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: ZJ
        })
      })
    }

    function yx(JJ) {
      let {
        mountAtOnce: ZJ,
        children: cJ
      } = JJ;
      const sJ = (0, eJ.useRef)(null),
        [nJ, WJ] = (0, eJ.useState)(ZJ),
        PJ = (0, lx.c)();
      return (0, eJ.useLayoutEffect)((() => {
        const JJ = sJ.current;
        JJ && JJ.getBoundingClientRect().top < JJ.parentElement.getBoundingClientRect().bottom && WJ(!0)
      }), []), nJ || PJ ? (0, hJ.jsx)(hJ.Fragment, {
        children: cJ
      }) : (0, hJ.jsx)("div", {
        ref: sJ
      })
    }

    function Dx(JJ) {
      let {
        layout: ZJ,
        mountAtOnce: cJ,
        bundleGift: sJ,
        superRankTotalDays: nJ,
        busy: PJ,
        highlightItem: xJ,
        onOpen: FJ,
        onAct: iJ,
        onNeedRecipient: SJ,
        onLogin: RJ,
        dailyDropTile: CJ,
        dealBanner: tJ,
        rankWearer: gJ
      } = JJ;
      const {
        t: pJ
      } = (0, WJ.y)(), qJ = ZJ.packs.filter((JJ => void 0 === (0, rW.e)(JJ.pack) && !(0, rW.j)(JJ.pack))), jJ = ZJ.packs.filter((JJ => void 0 !== (0, rW.e)(JJ.pack))), IJ = ZJ.packs.filter((JJ => (0, rW.j)(JJ.pack))), [wJ, LJ] = (0, eJ.useState)(null), [AJ, EJ] = (0, eJ.useState)(!1), {
        gameState: HJ
      } = (0, bJ.n)(["gameState"]), aJ = null === wJ && (AJ || "inGame" === HJ);
      return (0, hJ.jsxs)(hJ.Fragment, {
        children: [(0, hJ.jsx)(nZ.e, {
          className: "StoreSuperGems",
          gift: sJ,
          highlightSku: xJ,
          leadingTile: CJ,
          afterLeadingTile: tJ
        }), null !== ZJ.superRank && (0, hJ.jsxs)(hJ.Fragment, {
          children: [(0, hJ.jsx)(Nx, {
            title: pJ("store:rank")
          }), (0, hJ.jsx)(Hx, {
            state: ZJ.superRank.state,
            urgent: ZJ.superRank.urgent,
            daysLeft: ZJ.superRankDaysLeft,
            totalDays: nJ,
            recipientHasSuperRank: ZJ.recipientHasSuperRank,
            wearer: gJ,
            live: aJ,
            onWake: () => {
              EJ(!0)
            },
            busy: PJ,
            highlight: "superRank" === xJ,
            onOpen: () => {
              FJ("superRank")
            },
            onAct: () => {
              iJ("superRank")
            },
            onNeedRecipient: SJ,
            onLogin: () => {
              RJ("superRank")
            }
          })]
        }), (0, hJ.jsxs)(yx, {
          mountAtOnce: cJ,
          children: [(0, hJ.jsx)(Nx, {
            title: pJ("store:bundles")
          }), (0, hJ.jsx)("div", {
            className: "StorePackGrid",
            children: qJ.map((JJ => (0, hJ.jsx)(YP, {
              pack: JJ.pack,
              state: JJ.state,
              busy: PJ,
              onOpen: () => {
                FJ(JJ.pack)
              },
              onAct: () => {
                iJ(JJ.pack)
              },
              onNeedRecipient: SJ,
              onLogin: () => {
                RJ(JJ.pack)
              }
            }, JJ.pack)))
          }), (0, hJ.jsxs)(yx, {
            mountAtOnce: cJ,
            children: [(0, hJ.jsx)(Nx, {
              title: pJ("store:characters")
            }), (0, hJ.jsx)(Kx, {
              tiles: jJ,
              busy: PJ,
              highlightItem: xJ,
              onOpen: FJ,
              onAct: iJ,
              onNeedRecipient: SJ,
              onLogin: RJ,
              livePack: wJ,
              setLivePack: LJ
            }), IJ.length > 0 && (0, hJ.jsxs)(hJ.Fragment, {
              children: [(0, hJ.jsx)(Nx, {
                title: pJ("store:premiumItems")
              }), (0, hJ.jsx)(Kx, {
                tiles: IJ,
                busy: PJ,
                highlightItem: xJ,
                onOpen: FJ,
                onAct: iJ,
                onNeedRecipient: SJ,
                onLogin: RJ,
                livePack: wJ,
                setLivePack: LJ
              })]
            })]
          })]
        })]
      })
    }

    function Bx(JJ) {
      let {
        giftName: ZJ,
        onChooseRecipient: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, WJ.y)();
      return ZJ ? (0, hJ.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: eJ("store:giftFor", {
          name: ZJ
        }),
        children: [eP.d, " ", eJ("store:giftFor", {
          name: ZJ
        })]
      }) : (0, hJ.jsxs)("div", {
        ...(0, FJ.cb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: cJ,
        children: [eP.d, " ", eJ("store:chooseRecipient")]
      })
    }

    function rx(JJ) {
      return (0, KJ.c)(Date.now()) ? (0, hJ.jsx)(fx, {
        ...JJ
      }) : (0, hJ.jsx)(mx, {
        ...JJ
      })
    }

    function mx(JJ) {
      let {
        state: ZJ,
        wearer: cJ,
        mode: eJ,
        giftName: sJ,
        busy: nJ,
        highlight: PJ,
        purchaseError: xJ,
        onBack: FJ,
        onChooseRecipient: iJ,
        onAct: SJ,
        onLogin: RJ
      } = JJ;
      const {
        t: CJ
      } = (0, WJ.y)(), tJ = SZ("gift" !== eJ);
      return (0, hJ.jsx)(Fx, {
        tierId: uJ.u.id,
        wearer: cJ,
        onBack: FJ,
        recipient: "gift" === eJ && (0, hJ.jsx)(Bx, {
          giftName: sJ,
          onChooseRecipient: iJ
        }),
        cta: (0, hJ.jsx)(dP, {
          state: ZJ,
          item: "superRank",
          price: (0, OJ.A)(Date.now()).price,
          busy: nJ,
          highlight: PJ,
          onAct: SJ,
          onNeedRecipient: iJ,
          onLogin: RJ
        }),
        afterCta: (0, hJ.jsxs)(hJ.Fragment, {
          children: [tJ && (0, hJ.jsx)("span", {
            className: "StoreTileNote",
            children: tJ.text
          }), (null === tJ || void 0 === tJ ? void 0 : tJ.manageUrl) && (0, hJ.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: tJ.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            children: CJ("payments:manageSubscription")
          }), xJ && (0, hJ.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: CJ(xJ)
          })]
        })
      })
    }

    function fx(JJ) {
      let {
        state: ZJ,
        daysLeft: cJ,
        wearer: sJ,
        mode: nJ,
        giftName: PJ,
        busy: xJ,
        highlight: FJ,
        purchaseError: iJ,
        onBack: SJ,
        onChooseRecipient: RJ,
        onAct: tJ,
        onLogin: gJ
      } = JJ;
      const {
        t: pJ
      } = (0, WJ.y)(), {
        userContext: qJ
      } = (0, CJ.b)(), jJ = Date.now(), IJ = "gift" !== nJ, wJ = IJ && "subscribed" === ZJ, LJ = IJ ? (0, OJ.u)(qJ.superRankInfo, jJ) : null, AJ = IJ && !wJ && "pending" !== ZJ && (0, yJ.subscriptionsSold)(), [bJ, EJ] = (0, eJ.useState)(!0);
      return (0, hJ.jsx)(Fx, {
        tierId: uJ.g.id,
        wearer: sJ,
        onBack: SJ,
        recipient: !IJ && (0, hJ.jsx)(Bx, {
          giftName: PJ,
          onChooseRecipient: RJ
        }),
        cta: (0, hJ.jsxs)(hJ.Fragment, {
          children: [null !== LJ && (0, hJ.jsx)(NJ, {
            className: "StoreTileNote StoreDetailNote",
            until: LJ
          }), "recharge" === ZJ && cJ > 0 && (0, hJ.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: bx(pJ, cJ)
          }), AJ && (0, hJ.jsx)(wx, {
            onOfferedChange: EJ
          }), IJ && (0, hJ.jsx)(PZ, {
            showing: !0
          }), !wJ && (0, uP.e)(uJ.g.id, jJ) && (0, hJ.jsx)(dP, {
            state: ZJ,
            item: "superRank",
            price: (0, OJ.A)(jJ).price,
            busy: xJ,
            highlight: FJ,
            secondary: AJ && bJ,
            onAct: tJ,
            onNeedRecipient: RJ,
            onLogin: gJ
          })]
        }),
        afterCta: iJ && (0, hJ.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: pJ(iJ)
        })
      })
    }

    function Xx() {}

    function Ux() {
      return "true" !== new URLSearchParams(window.location.search).get("tempSubscription") ? null : (0, hJ.jsx)("div", {
        className: "StoreTempSubscribe",
        children: (0, hJ.jsx)(wx, {
          onOfferedChange: Xx
        })
      })
    }
    var Tx = cJ(3699);

    function ox(JJ) {
      let {
        state: ZJ,
        view: cJ,
        claiming: sJ,
        onOpen: PJ
      } = JJ;
      const {
        t: iJ
      } = (0, WJ.y)(), SJ = (0, eJ.useRef)(null), RJ = "ready" === cJ.kind;
      return (0, Vx.b)(SJ, RJ), (0, hJ.jsxs)("div", {
        ref: SJ,
        className: nJ()("DailyDropTile", {
          DailyDropTileReady: RJ
        }),
        children: [RJ && (0, hJ.jsx)(xJ.b, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, hJ.jsx)("div", {
          className: "DailyDropTileTitle",
          children: iJ("dailyDrop:name")
        }), (0, hJ.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, hJ.jsx)(Tx.d, {
            className: "DailyDropTileBlock"
          }), (0, hJ.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, hJ.jsx)("span", {
              children: iJ("dailyDrop:basicItems")
            }), " ", (0, hJ.jsx)("span", {
              children: iJ("dailyDrop:collected", {
                count: ZJ.collected.length,
                total: ZJ.total
              })
            })]
          })]
        }), "ready" === cJ.kind && (0, hJ.jsx)(FJ.o, {
          className: "DailyDropTileOpen",
          onClick: PJ,
          loading: sJ,
          children: iJ("dailyDrop:open")
        }), "waiting" === cJ.kind && (0, hJ.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: iJ("dailyDrop:nextIn", {
            count: cJ.hours
          })
        })]
      })
    }
    var JF = cJ(3198);
    const ZF = Math.PI / 180;

    function cF(JJ) {
      return JJ / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function eF(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const eJ = (JJ / (2 * Math.PI / cJ) % cJ + cJ) % cJ;
      let sJ = null,
        nJ = 1 / 0;
      for (let WJ = 0; WJ < cJ; WJ++) {
        if (!ZJ[WJ]) continue;
        const JJ = Math.abs(WJ - eJ),
          PJ = Math.min(JJ, cJ - JJ);
        PJ < nJ && (sJ = WJ, nJ = PJ)
      }
      return sJ
    }

    function sF(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const eJ = eF(JJ, ZJ, cJ);
      if (null === eJ) return JJ;
      const sJ = cF(eJ, cJ) - JJ;
      return JJ + sJ - 2 * Math.PI * Math.round(sJ / (2 * Math.PI))
    }
    const nF = 32;

    function WF(JJ) {
      if (0 === JJ.width || 0 === JJ.height) return !0;
      const ZJ = document.createElement("canvas");
      ZJ.width = nF, ZJ.height = nF;
      const cJ = ZJ.getContext("2d", {
        willReadFrequently: !0
      });
      if (!cJ) return !0;
      cJ.drawImage(JJ, 0, 0, nF, nF);
      const {
        data: eJ
      } = cJ.getImageData(0, 0, nF, nF);
      for (let sJ = 3; sJ < eJ.length; sJ += 4)
        if (eJ[sJ] > 0) return !1;
      return !0
    }

    function PF(JJ) {
      JJ.width = 0, JJ.height = 0
    }

    function xF() {
      return "hidden" === document.visibilityState
    }
    async function FF(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (xF() ? new Promise((JJ => {
          const ZJ = () => {
            xF() || (document.removeEventListener("visibilitychange", ZJ), JJ())
          };
          document.addEventListener("visibilitychange", ZJ)
        })) : Promise.resolve());
        const cJ = Math.min(ZJ(), 1e3);
        if (cJ <= 0) return null;
        const eJ = await JJ.captureFrame(cJ);
        if (null !== eJ || !xF()) return null !== eJ && WF(eJ) ? (PF(eJ), null) : eJ
      }
    }
    async function iF(JJ, ZJ) {
      const cJ = performance.now();
      let eJ = 0,
        sJ = xF() ? cJ : null;
      const nJ = () => {
          xF() ? sJ ??= performance.now() : null !== sJ && (eJ += performance.now() - sJ, sJ = null)
        },
        WJ = () => {
          const JJ = performance.now();
          return 3e3 - (JJ - cJ - eJ - (null === sJ ? 0 : JJ - sJ))
        };
      document.addEventListener("visibilitychange", nJ);
      try {
        let cJ = await FF(JJ);
        for (; null === cJ && ZJ() && WJ() > 0;) cJ = await FF(JJ, WJ);
        return cJ
      } finally {
        document.removeEventListener("visibilitychange", nJ)
      }
    }

    function hF(JJ) {
      let {
        cosmetics: ZJ
      } = JJ;
      return (0, hJ.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, hJ.jsx)(tP.b, {
          cosmetics: ZJ
        })
      })
    }

    function SF(JJ) {
      let {
        worn: ZJ,
        xs: cJ,
        Fs: sJ,
        prompting: xJ,
        className: FJ
      } = JJ;
      const {
        t: iJ
      } = (0, WJ.y)(), SJ = (0, eJ.useRef)(null), [RJ, CJ] = (0, eJ.useState)(null), [tJ, gJ] = (0, eJ.useState)(!1), [pJ, qJ] = (0, eJ.useState)(!1), jJ = (0, eJ.useRef)([]), IJ = (0, eJ.useRef)(null), wJ = (0, eJ.useRef)(0), AJ = (0, eJ.useRef)(null), bJ = (0, eJ.useRef)(!0), EJ = (0, eJ.useCallback)((() => {
        const JJ = IJ.current,
          ZJ = jJ.current,
          cJ = eF(wJ.current, ZJ),
          eJ = null === cJ ? null : ZJ[cJ],
          sJ = null === JJ || void 0 === JJ ? void 0 : JJ.getContext("2d");
        JJ && eJ && sJ && (JJ.width === eJ.width && JJ.height === eJ.height || (JJ.width = eJ.width, JJ.height = eJ.height), sJ.clearRect(0, 0, JJ.width, JJ.height), sJ.drawImage(eJ, 0, 0))
      }), []);
      async function HJ(JJ, ZJ) {
        const cJ = performance.now(),
          eJ = () => SJ.current === JJ;
        let sJ = 0;
        for (const nJ of function() {
            let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const ZJ = [],
              cJ = new Set;
            for (let eJ = JJ / 2; eJ >= 1 && Number.isInteger(eJ); eJ /= 2)
              for (let sJ = 0; sJ < JJ; sJ += eJ) cJ.has(sJ) || (cJ.add(sJ), ZJ.push(sJ));
            for (let eJ = 0; eJ < JJ; eJ++) cJ.has(eJ) || ZJ.push(eJ);
            return ZJ
          }()) {
          if (!eJ()) break;
          JJ.turnCamera(cF(nJ));
          const cJ = 0 === nJ ? await iF(ZJ, eJ) : await FF(ZJ);
          if (!eJ()) {
            null !== cJ && PF(cJ);
            break
          }
          if (null !== cJ) jJ.current[nJ] = cJ, sJ++, 0 === nJ && CJ("stills");
          else if (0 === nJ) break
        }
        sJ > 0 && console.info(`Lucky Skin Block's Before: ${sJ} stills in ${Math.round(performance.now()-cJ)} ms`)
      }

      function aJ(JJ) {
        var ZJ, cJ;
        (null === (ZJ = AJ.current) || void 0 === ZJ ? void 0 : ZJ.pointerId) === JJ.pointerId && (AJ.current = null, bJ.current || (wJ.current = sF(wJ.current, jJ.current), EJ(), null === (cJ = SJ.current) || void 0 === cJ || cJ.turnCamera(wJ.current)))
      }(0, eJ.useEffect)((() => {
        "stills" === RJ && EJ()
      }), [RJ, EJ]), (0, eJ.useEffect)((() => () => {
        for (const JJ of jJ.current) JJ && PF(JJ);
        jJ.current = []
      }), []);
      const vJ = xJ && !pJ,
        zJ = vJ ? {
          onPointerDown: JJ => {
            null === AJ.current && (JJ.currentTarget.setPointerCapture(JJ.pointerId), AJ.current = {
              pointerId: JJ.pointerId,
              startX: JJ.clientX,
              startTurn: wJ.current
            })
          },
          onPointerMove: JJ => {
            const ZJ = AJ.current;
            var cJ;
            null !== ZJ && ZJ.pointerId === JJ.pointerId && (wJ.current = ZJ.startTurn - (JJ.clientX - ZJ.startX) * ZF, EJ(), bJ.current || null === (cJ = SJ.current) || void 0 === cJ || cJ.turnCamera(wJ.current))
          },
          onPointerUp: aJ,
          onPointerCancel: aJ
        } : {};
      return (0, hJ.jsxs)("div", {
        className: nJ()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: vJ
        }, FJ),
        children: [(0, hJ.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, hJ.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            ...zJ,
            children: ["stills" === RJ && (0, hJ.jsx)("canvas", {
              ref: IJ,
              className: "DailyDropRevealBeforeStill"
            }), "head" === RJ && (0, hJ.jsx)(hF, {
              cosmetics: ZJ
            }), null === RJ && (0, hJ.jsx)(LJ.d, {})]
          }), (0, hJ.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: iJ("dailyDrop:before")
          })]
        }), (0, hJ.jsx)(PJ.e, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, hJ.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, hJ.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            children: [(0, hJ.jsx)("div", {
              className: nJ()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: tJ
              }),
              children: (0, hJ.jsx)(eJ.Suspense, {
                fallback: null,
                children: (0, hJ.jsx)(AP.d, {
                  onNoWebGl: () => {
                    CJ("head"), qJ(!0)
                  },
                  ref: SJ,
                  onReady: () => {
                    var JJ, cJ;
                    null === (JJ = SJ.current) || void 0 === JJ || JJ.resetCamera(), null === (cJ = SJ.current) || void 0 === cJ || cJ.setAllCosmetics(ZJ)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const JJ = SJ.current;
                        if (!JJ) return;
                        const ZJ = JJ.getDevTools();
                        try {
                          ZJ && await HJ(JJ, ZJ)
                        } catch (nJ) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", nJ)
                        } finally {
                          bJ.current = !1
                        }
                        if (SJ.current !== JJ) return;
                        jJ.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, Fc.t)("daily_drop.before_head", "no_front_still"), CJ("head")), null === AJ.current && (wJ.current = sF(wJ.current, jJ.current)), JJ.turnCamera(wJ.current), EJ(), JJ.updateCosmetic(cJ, sJ);
                        const eJ = new Promise((JJ => {
                          setTimeout(JJ, 1e4)
                        }));
                        await Promise.race([JJ.ensureReadyForCapture(cJ), eJ]).catch((JJ => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", JJ)
                        })), SJ.current === JJ && gJ(!0)
                      }()
                    }))
                  }
                })
              })
            }), pJ && (os.I.includes(cJ) ? (0, hJ.jsx)(hF, {
              cosmetics: {
                ...ZJ,
                [cJ]: sJ
              }
            }) : (0, hJ.jsx)("img", {
              className: "DailyDropRevealAfterPiece",
              src: `/textures/charSkins/previews/${(0,JF.k)(cJ,sJ).previewTex}.png`,
              alt: "",
              draggable: !1
            })), !tJ && !pJ && (0, hJ.jsx)(LJ.d, {}), (0, hJ.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...zJ
            })]
          }), (0, hJ.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: iJ("dailyDrop:after")
          })]
        })]
      })
    }
    const RF = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      CF = {
        opening: 900,
        shrinking: 700
      };

    function tF(JJ) {
      let {
        drop: ZJ,
        onClose: cJ
      } = JJ;
      const {
        t: sJ
      } = (0, WJ.y)(), {
        userContext: xJ
      } = (0, CJ.b)(), {
        state: iJ,
        view: SJ
      } = (0, Fc.y)(), [RJ, tJ] = (0, eJ.useState)("closed"), [gJ] = (0, eJ.useState)((() => ({
        ...xJ.getPlayerCosmetics()
      }))), [pJ] = (0, eJ.useState)((() => (0, Fc.l)(ZJ, gJ))), [qJ, jJ] = (0, eJ.useState)(!1), [IJ, wJ] = (0, eJ.useState)(!1), [LJ] = (0, eJ.useState)((() => null === iJ ? Promise.resolve(null) : Cc(iJ))), [AJ, EJ] = (0, eJ.useState)(null), HJ = (0, Wc.b)(), {
        gameState: aJ
      } = (0, bJ.n)(["gameState"]);
      async function vJ() {
        const JJ = await LJ;
        HJ.current && (null === JJ ? (cJ(), async function(JJ) {
          let ZJ = null;
          try {
            const cJ = await Rc();
            null === JJ || JJ.remindersOn || null !== Sc.k.getItem(cJ) || (ZJ = cJ)
          } catch (eJ) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", eJ)
          }
          if (null === ZJ) return void await (0, ic.l)("dailyDrop");
          const cJ = ZJ;
          await (0, ic.l)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              Sc.k.setItem(cJ, !0), gc(null)
            }
          })
        }(iJ)) : ((0, ic.g)(), EJ(JJ), tJ("remind")))
      }

      function zJ(JJ) {
        null !== AJ && function(JJ, ZJ) {
          Sc.k.setItem(JJ.askedKey, !0), (0, nc.j)(), (0, Fc.t)("daily_drop.remind", ZJ ? "yes" : "no"), ZJ && gc(JJ.requester)
        }(AJ, JJ), cJ()
      }(0, eJ.useEffect)((() => {
        (0, Fc.t)("daily_drop.reveal_step", RJ)
      }), [RJ]), (0, eJ.useEffect)((() => {
        const JJ = CF[RJ];
        if (void 0 === JJ) return;
        const ZJ = setTimeout((() => {
          tJ(RF[RJ])
        }), JJ);
        return () => {
          clearTimeout(ZJ)
        }
      }), [RJ]);
      const QJ = sJ(`dailyDrop:kind_${pJ.xs}`),
        VJ = iJ && sJ("dailyDrop:collected", {
          count: iJ.collected.length,
          total: iJ.total
        }),
        GJ = "revealed" === RJ || "shrinking" === RJ,
        kJ = "equip" !== RJ && "remind" !== RJ;
      return (0, hJ.jsx)(ws.e, {
        className: "DailyDropRevealScreen",
        close: "remind" === RJ ? () => {
          zJ(!1)
        } : cJ,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, hJ.jsxs)("div", {
          className: nJ()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === RJ,
            DailyDropRevealShrinking: "shrinking" === RJ,
            DailyDropRevealFiguresShown: "shrinking" === RJ || "equip" === RJ || "remind" === RJ
          }),
          children: [(0, hJ.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, hJ.jsx)(SF, {
              className: "DailyDropRevealStageFigures",
              worn: gJ,
              xs: pJ.xs,
              Fs: pJ.Fs,
              prompting: !kJ
            }), ("closed" === RJ || "opening" === RJ) && (0, hJ.jsx)(Tx.d, {
              className: "DailyDropRevealBlock",
              open: "opening" === RJ
            }), GJ && (0, hJ.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, hJ.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,JF.k)(pJ.xs,pJ.Fs).previewTex}.png`,
                alt: QJ,
                draggable: !1
              })
            })]
          }), kJ && (0, hJ.jsxs)(hJ.Fragment, {
            children: [(0, hJ.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, hJ.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: GJ ? QJ : sJ("dailyDrop:name")
              }), "closed" === RJ && (0, hJ.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: sJ("dailyDrop:tapToOpen")
              }), "revealed" === RJ && (0, hJ.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: sJ("dailyDrop:tapToContinue")
              })]
            }), (0, hJ.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": sJ("closed" === RJ ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                tJ(RF[RJ])
              }
            })]
          }), "equip" === RJ && (0, hJ.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, hJ.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: QJ
            }), (0, hJ.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: sJ("dailyDrop:equipQuestion")
            }), (0, hJ.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, hJ.jsx)(FJ.e, {
                className: "DailyDropRevealButton",
                disabled: qJ,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, Fc.t)("daily_drop.not_now", ZJ), vJ()
                },
                children: sJ("dailyDrop:notNow")
              }), (0, hJ.jsx)(FJ.e, {
                className: "DailyDropRevealButton",
                loading: qJ,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, Fc.t)("daily_drop.equip", ZJ), jJ(!0), wJ(!1);
                    try {
                      await (0, Fc.h)(xJ, pJ.xs, pJ.Fs)
                    } catch (JJ) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", JJ), jJ(!1), void wJ(!0)
                    }
                    await vJ()
                  }()
                },
                children: sJ("dailyDrop:equip")
              })]
            }), IJ && (0, hJ.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: sJ("dailyDrop:equipFailed")
            }), !(0, bJ.f)(aJ) && (0, hJ.jsxs)("button", {
              type: "button",
              className: "DailyDropRevealCustomise",
              disabled: qJ,
              onClick: () => {
                var JJ;
                (0, Fc.t)("daily_drop.customise", ZJ), JJ = pJ.xs, vc.j.ph(Rs, JJ), bJ.d.set({
                  openEverythingMenuName: QZ.o.CUSTOMISATION
                }), cJ()
              },
              children: [sJ("dailyDrop:customise"), " ", (0, hJ.jsx)(PJ.e, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), VJ && (0, hJ.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [VJ, "waiting" === (null === SJ || void 0 === SJ ? void 0 : SJ.kind) && ` \xb7 ${sJ("dailyDrop:nextInInline",{count:SJ.hours})}`]
            })]
          }), "remind" === RJ && (0, hJ.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, hJ.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: sJ("dailyDrop:remindTitle")
            }), (0, hJ.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: sJ("dailyDrop:remindSubtitle")
            }), (0, hJ.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, hJ.jsx)(FJ.e, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  zJ(!1)
                },
                children: sJ("dailyDrop:remindNo")
              }), (0, hJ.jsx)(FJ.o, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  zJ(!0)
                },
                children: sJ("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function gF(JJ, ZJ) {
      const {
        t: cJ
      } = (0, WJ.y)(), sJ = function(JJ, ZJ) {
        const {
          state: cJ,
          view: sJ
        } = (0, Fc.y)(), [nJ, WJ] = (0, eJ.useState)(!1), [PJ, xJ] = (0, eJ.useState)(!1), [FJ, iJ] = (0, eJ.useState)(null), hJ = (0, eJ.useRef)(null), SJ = (0, eJ.useRef)(!1), RJ = ZJ && "ready" === (null === sJ || void 0 === sJ ? void 0 : sJ.kind);
        (0, eJ.useEffect)((() => {
          JJ ? RJ && !SJ.current && (SJ.current = !0, (0, Fc.t)("daily_drop.shown", "tile")) : SJ.current = !1
        }), [JJ, RJ]), (0, eJ.useEffect)((() => {
          JJ || (pJ(), xJ(!1))
        }), [JJ]);
        const CJ = JJ && null === FJ && !(0, Fc.q)(sJ);
        (0, eJ.useEffect)((() => {
          CJ && bJ.d.set({
            openEverythingMenuName: QZ.o.CUSTOMISATION
          })
        }), [CJ]);
        const tJ = (0, eJ.useRef)(!1),
          gJ = (0, eJ.useRef)(JJ);

        function pJ() {
          null !== hJ.current && (hJ.current = null, iJ(null))
        }
        return gJ.current = JJ, {
          state: cJ,
          view: sJ,
          claiming: nJ,
          claimFailed: PJ,
          reveal: FJ,
          open: async function() {
            if (!tJ.current) {
              tJ.current = !0, WJ(!0), xJ(!1);
              try {
                const {
                  state: JJ,
                  drop: ZJ
                } = await (0, Fc.d)();
                if (null === JJ || null === ZJ) return;
                if (!gJ.current) return;
                (0, Fc.t)("daily_drop.open", ZJ), hJ.current = {
                  state: JJ,
                  drop: ZJ
                }, iJ(hJ.current)
              } catch (JJ) {
                console.error("Failed to claim the Lucky Skin Block", JJ), gJ.current && xJ(!0)
              } finally {
                tJ.current = !1, WJ(!1)
              }
            }
          },
          closeReveal: pJ
        }
      }(JJ, ZJ);
      return {
        shown: (0, Fc.q)(sJ.view) || null !== sJ.reveal,
        tile: sJ.state && sJ.view && (0, hJ.jsx)(ox, {
          state: sJ.state,
          view: sJ.view,
          claiming: sJ.claiming,
          onOpen: sJ.open
        }),
        claimFailed: sJ.claimFailed && (0, hJ.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: cJ("dailyDrop:claimFailed")
        }),
        reveal: sJ.reveal && (0, hJ.jsx)(tF, {
          drop: sJ.reveal.drop,
          onClose: sJ.closeReveal
        })
      }
    }

    function pF(JJ) {
      let {
        show: ZJ
      } = JJ;
      const cJ = gF(ZJ, ZJ);
      return (0, xZ.w)(ZJ && cJ.shown, (0, xZ.x)(), (JJ => {
        (0, Fc.t)("daily_drop.store_only_open", JJ)
      })), ZJ && cJ.shown ? (0, hJ.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [cJ.claimFailed, cJ.tile && (0, hJ.jsx)("div", {
          className: "StoreDailyDropOnlyTile",
          children: cJ.tile
        }), cJ.reveal]
      }) : null
    }
    var qF = cJ(3711),
      jF = cJ(35525),
      IF = cJ(35534);

    function wF(JJ) {
      let {
        view: ZJ,
        highlight: cJ,
        scrollSignal: sJ,
        onScrolledIntoView: nJ
      } = JJ;
      const {
        t: PJ
      } = (0, WJ.y)(), {
        purchaseUnderWay: xJ,
        notice: FJ,
        needsLogin: iJ,
        buyPack: SJ
      } = (0, IF.e)("banner");
      (0, qF.P)(ZJ.arm, "banner");
      const RJ = (0, eJ.useRef)(null);
      return (0, eJ.useEffect)((() => {
        var JJ;
        sJ > 0 && (null === (JJ = RJ.current) || void 0 === JJ || JJ.scrollIntoView({
          block: "nearest"
        }), nJ())
      }), [sJ]), (0, hJ.jsxs)("div", {
        ref: RJ,
        className: "NewPlayerDealBanner",
        children: [(0, hJ.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, hJ.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: PJ("newPlayerDeal:title")
          }), (0, hJ.jsx)(jF.b, {
            endsAt: ZJ.endsAt
          })]
        }), (0, hJ.jsx)(jF.f, {
          view: ZJ,
          needsLogin: iJ,
          busy: xJ,
          highlight: cJ,
          onBuy: JJ => {
            SJ(ZJ, JJ)
          }
        }), (0, hJ.jsx)(ix.i, {
          notice: FJ,
          className: "SmallTextBold NewPlayerDealNotice"
        })]
      })
    }
    cJ(35530);
    var LF = cJ(3717);

    function AF(JJ) {
      let {
        wallet: ZJ,
        close: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, WJ.y)();
      return (0, hJ.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, hJ.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, hJ.jsx)("span", {
            children: eJ("newPlayerDeal:giftable")
          }), (0, hJ.jsx)(LP.e, {
            amount: (0, UW.c)(ZJ)
          }), (0, hJ.jsx)("span", {
            children: eJ("newPlayerDeal:ungiftable")
          }), (0, hJ.jsx)(LP.e, {
            amount: ZJ.ungiftable
          })]
        }), (0, hJ.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: eJ("newPlayerDeal:ungiftableWhy")
        }), (0, hJ.jsx)(FJ.o, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: cJ,
          children: eJ("general:ok")
        })]
      })
    }

    function bF(JJ) {
      sZ.NotificationProvider.showCustomPopup({
        body: ZJ => (0, hJ.jsx)(AF, {
          wallet: JJ,
          close: ZJ
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const EF = {
      kind: "board"
    };
    let HF = !1;

    function aF(JJ) {
      return "found" === JJ.status || "error" === JJ.status && "store:giftRecipientLookupFailed" === JJ.error ? JJ.name : null
    }(0, xZ.o)(TJ.prefetchBillingOfferings);
    const vF = (0, eJ.memo)((function(JJ) {
      var ZJ;
      let {
        show: sJ
      } = JJ;
      const {
        t: PJ
      } = (0, WJ.y)(), {
        userContext: xJ
      } = (0, CJ.b)(), FJ = (0, yJ.usePurchasesAllowed)(), iJ = xJ !== vJ.NULL_USER_CONTEXT, SJ = PP(xJ, sJ), [RJ, tJ] = (0, gJ.b)(), {
        page: pJ,
        urlMode: qJ,
        goTo: jJ
      } = (0, xP.g)(), IJ = function(JJ) {
        return "superRank" === JJ.kind ? "superRank" : "pack" === JJ.kind ? JJ.pack : null
      }(pJ), {
        openEverythingMenuName: wJ,
        gameState: LJ
      } = (0, bJ.n)(["openEverythingMenuName", "gameState"]), AJ = null !== wJ, EJ = "landingPage" === LJ;
      ! function(JJ, ZJ) {
        const [sJ] = (0, eJ.useState)(hP.h), [nJ, WJ] = (0, eJ.useState)(!1);
        sJ && ZJ && !nJ && WJ(!0);
        const PJ = (0, ye.s)(),
          xJ = sJ && nJ && JJ && !PJ;
        (0, eJ.useEffect)((() => {
          if (!xJ) return;
          let JJ = null,
            ZJ = null,
            eJ = null;
          const sJ = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, oJ.getBillingClient)().purchaseUnderWay,
            nJ = () => {
              var cJ;
              null === (cJ = eJ) || void 0 === cJ || cJ(), eJ = null, null !== JJ && (clearTimeout(JJ), JJ = null), null !== ZJ && (clearTimeout(ZJ), ZJ = null)
            },
            WJ = () => {
              (0, FP.n)(!1), (0, FP.k)(!1), nJ(), JJ = setTimeout((() => {
                JJ = null, eJ = (0, iP.d)((() => {
                  eJ = null, sJ() ? WJ() : ((0, FP.n)(!0), ZJ = setTimeout((() => {
                    ZJ = null, eJ = (0, iP.d)((() => {
                      eJ = null, sJ() ? WJ() : (0, FP.k)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => cJ(5479))).then((JJ => {
                    JJ.startBackgroundGameSetup()
                  }), (JJ => {
                    console.warn("Background game setup: its chunk failed to load", JJ)
                  })))
                }))
              }), 2e3)
            };
          for (const cJ of SP) window.addEventListener(cJ, WJ, {
            capture: !0,
            passive: !0
          });
          return WJ(), () => {
            for (const JJ of SP) window.removeEventListener(JJ, WJ, {
              capture: !0
            });
            nJ(), (0, FP.n)(!1), (0, FP.k)(!1)
          }
        }), [xJ])
      }(sJ && AJ && EJ, "pack" === pJ.kind), (0, eJ.useEffect)((() => {
        AJ && (0, TJ.prefetchBillingOfferings)()
      }), [AJ]), (0, eJ.useEffect)((() => {
        AJ && !sJ && EJ && (0, RP.x)()
      }), [AJ, sJ, EJ]);
      const [HJ, aJ] = (0, eJ.useState)(0), [zJ, QJ] = (0, eJ.useState)(null), [VJ, GJ] = (0, eJ.useState)(null), [kJ, dJ] = (0, eJ.useState)(null), [MJ, YJ] = (0, eJ.useState)(null), [uJ, lJ] = (0, eJ.useState)(0), NJ = (0, eJ.useRef)(null), DJ = (0, eJ.useRef)(null), BJ = (0, eJ.useRef)(null), rJ = (0, eJ.useRef)(!1), mJ = (0, xZ.x)(), fJ = (0, eJ.useRef)(0);

      function XJ() {
        aJ((JJ => JJ + 1))
      }(0, eJ.useEffect)((() => {
        if (sJ) {
          if (HF = !0, (0, xZ.g)(), mJ && mJ.seq !== fJ.current) {
            var JJ;
            fJ.current = mJ.seq, "loginResume" !== mJ.source && (0, xZ.t)();
            const ZJ = (0, xZ.b)(mJ);
            qJ || jJ(ZJ), YJ(null !== (JJ = mJ.highlight) && void 0 !== JJ ? JJ : null);
            const cJ = "newPlayerDeal" === mJ.source || "loginResume" === mJ.source && void 0 !== mJ.highlight && (0, qF.i)(xJ).includes(mJ.highlight);
            lJ((JJ => cJ ? JJ + 1 : 0)), GJ(null), "gift" === mJ.mode && mJ.giftRecipientName ? SJ.choose(mJ.giftRecipientName, "prefilled") : SJ.clear(), "gift" !== mJ.mode || mJ.giftRecipientName || XJ()
          }
        } else lJ(0)
      }), [sJ, mJ]), (0, xZ.w)(sJ, mJ, (JJ => {
        (0, gZ.reportAnalyticsClick)({
          id: "store.open",
          value: JJ
        })
      }));
      const UJ = (0, qF.L)(),
        JZ = null !== MJ && null === UJ && null === (0, qF.j)((0, qF.e)(xJ)) && (0, qF.i)(xJ).includes(MJ);
      (0, eJ.useEffect)((() => {
        if (!MJ) return;
        const JJ = setTimeout((() => {
          YJ(null)
        }), JZ ? 15e3 : 4e3);
        return () => {
          clearTimeout(JJ)
        }
      }), [MJ, JZ]), (0, eJ.useLayoutEffect)((() => {
        const JJ = NJ.current;
        if (!sJ || !JJ) return DJ.current = null, void(BJ.current = null);
        var ZJ;
        if (IJ) DJ.current = IJ, null === (ZJ = JJ.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === ZJ || ZJ.focus();
        else if (DJ.current) {
          const ZJ = BJ.current;
          null !== ZJ && (JJ.scrollTop = ZJ);
          const cJ = JJ.querySelector(`[data-store-item="${DJ.current}"]`);
          if (cJ) {
            const eJ = cJ.getBoundingClientRect(),
              sJ = JJ.getBoundingClientRect();
            cJ.focus({
              preventScroll: null !== ZJ && eJ.bottom > sJ.top && eJ.top < sJ.bottom
            })
          }
          DJ.current = null
        }
      }), [IJ, sJ]), (0, eJ.useEffect)((() => {
        GJ(null)
      }), [SJ.query]), (0, eJ.useEffect)((() => {
        if (!kJ) return;
        const JJ = setTimeout((() => {
          dJ(null)
        }), 8e3);
        return () => {
          clearTimeout(JJ)
        }
      }), [kJ]);
      const ZZ = xJ.superRankInfo,
        cZ = xJ.isLoggedIn() || (0, yJ.guestsMayBuy)(),
        eZ = xJ.getOwnedCosmeticPacks(),
        sZ = (0, eP.n)(SJ.query),
        nZ = (0, eP.e)({
          mode: sZ,
          loggedIn: iJ ? cZ : null,
          superRankInfo: ZZ,
          soldTierId: (0, OJ.A)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: eZ,
          packs: rW.p,
          recipient: SJ.recipient
        });
      (0, eJ.useEffect)((() => {
        if (!cZ || !sJ) return;
        const JJ = (0, qF.i)(xJ),
          ZJ = (0, xZ.t)((ZJ => !JJ.includes(ZJ.item))),
          cJ = ZJ && (0, eP.k)(ZJ, rW.p);
        ZJ && cJ && ((0, gZ.reportAnalyticsClick)({
          id: "store.login_resume",
          value: ZJ.item
        }), (0, xZ.h)(cJ))
      }), [cZ, sJ]);
      const WZ = sJ && "gift" === sZ,
        PZ = (0, eJ.useRef)(WZ);
      PZ.current = WZ;
      const FZ = "none" !== SJ.recipient.status,
        iZ = (0, eJ.useRef)(!1);
      (0, eJ.useEffect)((() => {
        WZ ? FZ && !iZ.current && (iZ.current = !0, async function(JJ) {
          var ZJ;
          if ("gift" === (null === (ZJ = (0, LF.l)()) || void 0 === ZJ ? void 0 : ZJ.show)) return void bF(LF.d);
          const cJ = await (0, UW.f)();
          null !== cJ && cJ.ungiftable > 0 && JJ() && bF(cJ)
        }((() => PZ.current))) : iZ.current = !1
      }), [WZ, FZ]);
      const hZ = (0, eP.p)({
        superRankDaysLeft: nZ.superRankDaysLeft,
        openedThisSession: HF || sJ,
        seenNewItems: (0, xZ.f)()
      });
      (0, eJ.useEffect)((() => {
        (0, xZ.p)(hZ)
      }), [hZ]);
      const SZ = "self" === sZ,
        RZ = gF(sJ, sJ && SZ && "board" === pJ.kind);
      if (!sJ || !FJ) return null;
      const CZ = tJ > RJ && RJ <= 700,
        tZ = !CZ && tJ <= 420,
        pZ = "gift" === sZ ? aF(SJ.recipient) : null,
        qZ = null !== zJ,
        jZ = "gift" === sZ ? {
          name: pZ,
          cosmetics: SJ.recipientCosmetics,
          gift: !0
        } : {
          name: iJ && xJ.getPlayerName() || null,
          cosmetics: xJ.getPlayerCosmetics(),
          gift: !1
        };

      function IZ(JJ) {
        (0, XW.d)(JJ, "gift" === sZ ? SJ.query.trim() : null)
      }

      function wZ(JJ, ZJ) {
        (0, gZ.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${ZJ?"gift":"self"}:${JJ}`
        }), ZJ && (SJ.recordGift(ZJ.name, JJ), LZ(ZJ))
      }

      function LZ(JJ) {
        ! function(JJ) {
          try {
            Sc.k.setItem(sP, (0, eP.y)(WP(), JJ))
          } catch {}
        }({
          name: JJ.name,
          cosmetics: JJ.cosmetics
        }), jJ(EF), dJ((ZJ => {
          var cJ;
          return {
            name: JJ.name,
            seq: (null !== (cJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.seq) && void 0 !== cJ ? cJ : 0) + 1
          }
        }))
      }
      async function AZ(JJ) {
        var ZJ, cJ;
        if (rJ.current) return;
        if (!cZ) return void IZ(JJ);
        GJ(null), YJ(null);
        const eJ = "gift" === sZ ? {
          name: aF(SJ.recipient),
          cosmetics: SJ.recipientCosmetics
        } : null;
        if (eJ && !eJ.name) return void XJ();
        const sJ = "superRank" === JJ ? (0, OJ.A)(Date.now()).id : (0, mW.e)(JJ);
        rJ.current = !0;
        const nJ = await (0, ZP.d)(sJ, null !== (ZJ = null === eJ || void 0 === eJ ? void 0 : eJ.name) && void 0 !== ZJ ? ZJ : null);
        if (rJ.current = !1, !nJ) return;
        QJ(JJ);
        const WJ = await UW.g.purchase(sJ, null !== (cJ = null === eJ || void 0 === eJ ? void 0 : eJ.name) && void 0 !== cJ ? cJ : null, nJ);
        QJ(null), WJ ? GJ(WJ) : (wZ(JJ, eJ), eJ && (0, cP.c)(sJ, nJ, eJ.name), eJ || (await (0, TW.flushClientAnalyticsEvents)(), (0, fW.refreshWithoutConfirmation)("superRank" === JJ ? "/super-rank-welcome" : `/pack-welcome/${JJ}`)))
      }
      const bZ = nJ()("Store", {
        StoreGift: "gift" === sZ,
        StorePortrait: CZ,
        StoreCompact: tZ
      });
      if ("pack" === pJ.kind) {
        const JJ = pJ.pack,
          ZJ = nZ.packs.find((ZJ => ZJ.pack === JJ));
        return (0, hJ.jsx)("div", {
          ref: NJ,
          className: "CosmeticShopContainer",
          children: (0, hJ.jsx)(JP.e, {
            pack: JJ,
            onBack: () => {
              jJ(EF)
            },
            onPurchased: ZJ => {
              wZ(JJ, ZJ ? {
                name: ZJ,
                cosmetics: null
              } : null)
            },
            giftCta: "gift" === sZ && pZ && ZJ && (0, hJ.jsxs)(hJ.Fragment, {
              children: [(0, hJ.jsx)(dP, {
                state: ZJ.state,
                item: JJ,
                price: (EZ = JJ, "superRank" === EZ ? (0, OJ.A)(Date.now()).price : (0, mW.f)(EZ)),
                busy: qZ,
                onAct: () => {
                  AZ(JJ)
                },
                onNeedRecipient: () => {
                  jJ(EF), XJ()
                },
                onLogin: () => {
                  IZ(JJ)
                },
                highlight: MJ === JJ
              }), VJ && (0, hJ.jsx)("span", {
                className: "CosmeticShopGiftError SmallTextBold",
                children: PJ(VJ)
              })]
            }),
            ownedPacks: eZ,
            startAsGift: "gift" === sZ,
            initialGiftRecipient: "gift" === sZ ? null !== pZ && void 0 !== pZ ? pZ : SJ.query.trim() : "",
            highlightCta: MJ === JJ
          }, JJ)
        })
      }
      var EZ;
      return "superRank" === pJ.kind && null !== nZ.superRank ? (0, hJ.jsx)("div", {
        ref: NJ,
        className: nJ()(bZ, "StoreDetailView"),
        children: (0, hJ.jsx)(rx, {
          state: nZ.superRank.state,
          daysLeft: nZ.superRankDaysLeft,
          wearer: jZ,
          mode: sZ,
          giftName: pZ,
          busy: qZ,
          highlight: "superRank" === MJ,
          purchaseError: VJ,
          onBack: () => {
            jJ(EF)
          },
          onChooseRecipient: () => {
            jJ(EF), XJ()
          },
          onAct: () => {
            AZ("superRank")
          },
          onLogin: () => {
            IZ("superRank")
          }
        })
      }) : (0, hJ.jsxs)("div", {
        ref: NJ,
        className: bZ,
        onScroll: JJ => {
          BJ.current = JJ.currentTarget.scrollTop
        },
        children: [(0, hJ.jsx)("div", {
          className: "StoreTopRow",
          children: (0, hJ.jsx)(IP, {
            selfName: iJ ? xJ.getPlayerName() : "",
            giftRecipient: SJ,
            suggestionsVersion: null !== (ZJ = null === kJ || void 0 === kJ ? void 0 : kJ.seq) && void 0 !== ZJ ? ZJ : 0,
            pulseSignal: HJ,
            disabled: qZ || !iJ
          })
        }), kJ && (0, hJ.jsxs)("div", {
          className: "StoreNotice StoreNoticeGiftSent",
          onClick: () => {
            dJ(null)
          },
          children: [(0, hJ.jsx)(oW.e, {
            showSignal: kJ.seq
          }), eP.d, " ", PJ("store:giftSent", {
            name: kJ.name
          })]
        }, kJ.seq), !kJ && VJ && (0, hJ.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: PJ(VJ)
        }), SZ && RZ.claimFailed, (0, hJ.jsx)(Dx, {
          layout: nZ,
          mountAtOnce: null !== DJ.current,
          bundleGift: "gift" === sZ ? {
            recipientName: pZ,
            lookingUp: "pending" === SJ.recipient.status,
            busy: qZ,
            onNeedRecipient: XJ,
            onSent: JJ => {
              (0, gZ.reportAnalyticsClick)({
                id: "store.purchase_done",
                value: "gift:superGems"
              }), LZ({
                name: JJ,
                cosmetics: SJ.recipientCosmetics
              })
            }
          } : null,
          superRankTotalDays: (0, eP.r)(ZZ),
          busy: qZ,
          highlightItem: MJ,
          onOpen: function(JJ) {
            (0, gZ.reportAnalyticsClick)({
              id: "store.item_open",
              value: JJ
            }), jJ((0, xZ.e)(JJ))
          },
          onAct: AZ,
          onNeedRecipient: XJ,
          onLogin: IZ,
          dailyDropTile: SZ && RZ.tile,
          rankWearer: jZ,
          dealBanner: "self" === sZ && null !== UJ && (0, hJ.jsx)(wF, {
            view: UJ,
            highlight: MJ,
            scrollSignal: uJ,
            onScrolledIntoView: () => {
              lJ(0)
            }
          })
        }), "gift" !== sZ && !(0, KJ.c)(Date.now()) && (0, hJ.jsx)(Ux, {}), RZ.reveal]
      })
    }));
    var zF = cJ(3853),
      QF = cJ(10139),
      VF = cJ(9965),
      GF = cJ(3934),
      kF = cJ(3751),
      dF = cJ(3812),
      MF = cJ(3824),
      YF = cJ(3829),
      uF = cJ(3904),
      OF = cJ(3887),
      KF = cJ(3365),
      lF = cJ(3434),
      NF = cJ(3384),
      yF = cJ(2202),
      DF = cJ(3831),
      BF = cJ(3440);

    function rF(JJ) {
      let {
        show: ZJ
      } = JJ;
      return ZJ ? (0, hJ.jsx)(mF, {}) : null
    }

    function mF() {
      const {
        t: JJ
      } = (0, WJ.y)(), {
        followsLeader: ZJ
      } = (0, kF.h)(), {
        loading: cJ,
        friends: sJ,
        requests: xJ,
        invites: iJ
      } = (0, mJ.l)(), {
        userContext: SJ
      } = (0, CJ.b)(), [RJ, tJ] = (0, eJ.useState)(BF.j);
      (0, eJ.useEffect)((() => {
        (0, BF.b)()
      }), []);
      const gJ = xJ.map((JJ => JJ.name)),
        {
          state: pJ,
          recentRequesters: qJ
        } = (0, OF.p)(),
        jJ = new Map([...("loaded" === pJ.status ? pJ.recentPlayers : []).map((JJ => [JJ.preview.name, JJ])), ...qJ.map((JJ => [JJ.name, JJ]))]),
        IJ = (0, eJ.useRef)(null),
        [AJ, bJ] = (0, eJ.useState)(""),
        [EJ, HJ] = (0, eJ.useState)("Enter"),
        [aJ, vJ] = (0, eJ.useState)(null);

      function zJ() {
        AJ && (HJ("Loading"), (0, NF.i)(AJ, "social_menu").then((JJ => {
          if (IJ.current) switch (JJ.kind) {
            case "sent":
              HJ("Success");
              break;
            case "becameFriends":
              HJ("BecameFriends");
              break;
            case "failed":
              vJ(JJ.message), HJ("Error")
          }
        })))
      }
      return (0, eJ.useEffect)((() => {
        if ("Enter" === EJ || "Loading" === EJ) return;
        const JJ = setTimeout((() => {
          IJ.current.value = "", bJ(""), HJ("Enter")
        }), "Success" === EJ ? 1e3 : 4e3);
        return () => {
          clearTimeout(JJ)
        }
      }), [EJ]), (0, hJ.jsx)("div", {
        className: "SocialMenu",
        children: (0, hJ.jsxs)("div", {
          className: "SocialMenuInner",
          children: [(0, hJ.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, hJ.jsxs)("div", {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, hJ.jsx)(YF.c, {
                label: JJ("socialBar:addFriend")
              }), (0, hJ.jsxs)("div", {
                className: "AddFriendBody",
                children: [(0, hJ.jsxs)("div", {
                  className: nJ()("AddFriendBodyOverlay", {
                    [`AddFriendBodyOverlay${EJ}`]: !0
                  }),
                  children: ["Loading" === EJ && (0, hJ.jsx)(LJ.d, {}), "Success" === EJ && (0, hJ.jsx)(PJ.e, {
                    name: "check"
                  }), "BecameFriends" === EJ && (0, hJ.jsx)(hJ.Fragment, {
                    children: JJ("socialBar:nowFriends", {
                      playerName: AJ
                    })
                  }), "Error" === EJ && aJ && (0, hJ.jsx)(hJ.Fragment, {
                    children: JJ(aJ.translationKey, aJ.params)
                  })]
                }), (0, hJ.jsxs)("div", {
                  className: "PlayerSearch",
                  children: [(0, hJ.jsx)(wJ.d, {
                    className: "PlayerSearchInput",
                    placeholderText: JJ("socialBar:enterPlayerName"),
                    domRef: IJ,
                    onValueChange: JJ => {
                      bJ((0, GJ.r)(JJ)), IJ.current.value = (0, GJ.r)(JJ)
                    },
                    onEnter: () => {
                      AJ && (0, gZ.reportAnalyticsClick)({
                        id: "social.add_friend",
                        value: "social_menu"
                      }), zJ()
                    }
                  }), (0, hJ.jsxs)(FJ.e, {
                    className: "PlayerSearchInputButton SmallTextLight",
                    onClick: () => {
                      zJ()
                    },
                    analyticsClick: {
                      id: "social.add_friend",
                      value: "social_menu"
                    },
                    children: [(0, hJ.jsx)(PJ.e, {
                      name: "user-plus"
                    }), " ", JJ("socialBar:sendRequest")]
                  })]
                })]
              }), (0, hJ.jsx)(DF.b, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), iJ.length > 0 && (0, hJ.jsxs)("div", {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, hJ.jsx)(YF.c, {
                label: JJ("socialBar:invites"),
                meta: iJ.length
              }), iJ.map((ZJ => (0, hJ.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, hJ.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, hJ.jsx)(KF.d, {
                    invite: ZJ
                  })
                }), (0, hJ.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, hJ.jsx)(KF.h, {
                    invite: ZJ
                  })
                }), (0, hJ.jsx)(FJ.o, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, lF.g)(ZJ)
                  },
                  analyticsClick: {
                    id: "social.accept_invite",
                    value: `social_menu:${ZJ.destination.kind}`
                  },
                  children: JJ("general:join")
                }), (0, hJ.jsx)(RZ.e, {
                  tooltipInner: (0, hJ.jsx)(hJ.Fragment, {
                    children: JJ("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, hJ.jsx)(FJ.i, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === RJ || void 0 === RJ ? void 0 : RJ.kind) && RJ.inviteId === ZJ.id,
                    onClick: () => {
                      mJ.e.declineInvite(ZJ.id)
                    },
                    analyticsClick: {
                      id: "social.decline_invite",
                      value: `social_menu:${ZJ.destination.kind}`
                    },
                    children: (0, hJ.jsx)(PJ.e, {
                      name: "xmark"
                    })
                  })
                })]
              }, ZJ.id)))]
            }), (0, hJ.jsxs)("div", {
              className: nJ()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !cJ && 0 === xJ.length
              }),
              children: [(0, hJ.jsx)(YF.c, {
                label: (0, hJ.jsxs)(hJ.Fragment, {
                  children: [(0, hJ.jsx)(PJ.e, {
                    name: yF.e
                  }), " ", JJ("socialBar:requests")]
                }),
                meta: (0, hJ.jsxs)(hJ.Fragment, {
                  children: [xJ.length, xJ.length === CZ.s && (0, hJ.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: JJ("socialBar:limitReached")
                  })]
                })
              }), cJ && (0, hJ.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, hJ.jsx)(LJ.d, {})
              }), !cJ && 0 === xJ.length && (0, hJ.jsx)("div", {
                className: "SocialMenuEmpty",
                children: JJ("socialBar:noFriendRequests")
              }), !cJ && xJ.length > 0 && (0, hJ.jsx)("div", {
                className: "PlayerRows",
                children: (0, hJ.jsx)(pn.e, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [xJ],
                  children: xJ.map(((ZJ, cJ) => {
                    const eJ = jJ.get(ZJ.name);
                    return (0, hJ.jsxs)(MF.d, {
                      playerSocialPreview: ZJ,
                      zIndex: xJ.length - cJ,
                      padDefaultFocus: (0, BF.h)(RJ, ZJ.name, cJ),
                      status: eJ && (0, hJ.jsx)(uF.d, {
                        gameNameWithVariation: eJ.gameNameWithVariation,
                        isPrivateLobby: eJ.isPrivateLobby
                      }),
                      children: [(0, hJ.jsx)(RZ.e, {
                        tooltipInner: (0, hJ.jsx)(hJ.Fragment, {
                          children: JJ("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, hJ.jsx)(FJ.e, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            tJ((0, BF.f)(gJ, cJ)), (0, NF.e)(ZJ.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, hJ.jsx)(PJ.e, {
                            name: "check"
                          })
                        })
                      }), (0, hJ.jsx)(RZ.e, {
                        tooltipInner: (0, hJ.jsx)(hJ.Fragment, {
                          children: JJ("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, hJ.jsx)(FJ.i, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            tJ((0, BF.f)(gJ, cJ)), (0, NF.e)(ZJ.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, hJ.jsx)(PJ.e, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${ZJ.name}_${ZJ.isError}`)
                  }))
                })
              })]
            }), (0, hJ.jsx)(uF.j, {})]
          }), (0, hJ.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, hJ.jsxs)("div", {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, hJ.jsx)(YF.c, {
                label: JJ("socialBar:party")
              }), (0, hJ.jsx)(dF.d, {})]
            }), (0, hJ.jsxs)("div", {
              className: "SocialMenuBox SocialMenuFriends",
              children: [(0, hJ.jsx)(YF.c, {
                label: (0, hJ.jsxs)(hJ.Fragment, {
                  children: [(0, hJ.jsx)(PJ.e, {
                    name: yF.c
                  }), " ", JJ("socialBar:friends")]
                }),
                meta: (0, hJ.jsxs)(hJ.Fragment, {
                  children: [sJ.length, sJ.length >= (0, CZ.e)(SJ.getPlayerRanks()) && (0, hJ.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: JJ("socialBar:limitReached")
                  })]
                })
              }), cJ && (0, hJ.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, hJ.jsx)(LJ.d, {})
              }), !cJ && 0 === sJ.length && (0, hJ.jsx)("div", {
                className: "SocialMenuEmpty",
                children: JJ("socialBar:noFriends")
              }), !cJ && sJ.length > 0 && (0, hJ.jsx)("div", {
                className: "PlayerRows",
                children: (0, hJ.jsx)(pn.e, {
                  lazyLoadedClassName: "SocialMenuFriendsLazy",
                  observerUpdateDeps: [sJ],
                  children: sJ.map(((JJ, cJ) => (0, hJ.jsx)(MF.d, {
                    playerSocialPreview: JJ,
                    isFriend: !0,
                    hideFriendBadge: !0,
                    onFriendRemoved: JJ => {
                      mJ.e.removeFriendFromState(JJ)
                    },
                    zIndex: sJ.length - cJ,
                    children: (0, hJ.jsx)(MF.c, {
                      friend: JJ,
                      followsLeader: ZJ,
                      analyticsSurface: "social_menu"
                    })
                  }, `${JJ.name}_${JJ.isError}`)))
                })
              })]
            })]
          })]
        })
      })
    }
    var fF = cJ(3659),
      XF = cJ(4953),
      UF = cJ(1986),
      TF = cJ(4946),
      oF = cJ(4955);

    function Ji(JJ) {
      let {
        count: ZJ,
        claiming: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, WJ.y)();
      return 0 === ZJ ? null : (0, hJ.jsx)(FJ.o, {
        className: "SeasonPassClaimAllButton",
        loading: cJ,
        onClick: () => {
          XF.f.claimAll().catch((JJ => {
            console.error("Failed to claim all season pass rewards", JJ)
          }))
        },
        children: eJ("seasonPass:claimAll", {
          count: ZJ
        })
      })
    }

    function Zi(JJ) {
      let {
        view: ZJ,
        claiming: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, WJ.y)(), {
        userContext: sJ
      } = (0, CJ.b)(), {
        config: nJ,
        state: xJ,
        tier: FJ,
        xpIntoTier: iJ,
        xpForNextTier: SJ
      } = ZJ, RJ = Date.now(), tJ = (0, oF.j)(ZJ, RJ), gJ = FJ >= nJ.tierCount, pJ = tJ && !gJ && SJ > 0, qJ = SJ > 0 && !gJ ? Math.min(100, iJ / SJ * 100) : 100, jJ = xJ.xpToday >= nJ.maxXpPerDay, IJ = null !== ZJ.xpBoost && ZJ.xpBoost.endsAtMs > RJ && !jJ ? ZJ.xpBoost : null;
      return (0, hJ.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, hJ.jsx)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: (0, hJ.jsx)("h1", {
            className: "SeasonPassHeaderTitle",
            children: eJ("seasonPass:title", {
              season: xJ.seasonNumber
            })
          })
        }), (0, hJ.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, hJ.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, hJ.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: eJ("seasonPass:tier"),
              "aria-label": `${eJ("seasonPass:tier")} ${FJ}`,
              children: FJ
            }), (0, hJ.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": Math.round(qJ),
              children: [(0, hJ.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${qJ}%`
                }
              }), (0, hJ.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [gJ && eJ("seasonPass:passComplete"), pJ && eJ("seasonPass:xpProgress", {
                  xp: iJ,
                  xpForNextTier: SJ
                })]
              })]
            }), pJ && (0, hJ.jsxs)(hJ.Fragment, {
              children: [(0, hJ.jsx)(PJ.e, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, hJ.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: FJ + 1
              })]
            })]
          }), (0, hJ.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [(0, hJ.jsxs)("span", {
              className: "SeasonPassHeaderTimeLeft",
              children: [(0, hJ.jsx)(PJ.e, {
                name: "hourglass"
              }), " ", tJ ? eJ("seasonPass:endsIn", {
                time: (0, TF.e)((ZJ.endsAtMs - RJ) / 6e4)
              }) : (0, lP.b)(ZJ.claimEndsAtMs, eJ, RJ)]
            }), tJ && !gJ && (0, hJ.jsx)("span", {
              className: jJ ? "SeasonPassHeaderDailyCapped" : "SeasonPassHeaderDaily",
              children: jJ ? eJ("seasonPass:dailyCapReached") : eJ("seasonPass:dailyXp", {
                xp: xJ.xpToday,
                cap: nJ.maxXpPerDay
              })
            }), tJ && !gJ && IJ && (0, hJ.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, hJ.jsx)(PJ.e, {
                name: "angles-up"
              }), " ", eJ("seasonPass:xpBoostActive", {
                multiplier: IJ.multiplier,
                time: (0, TF.e)(Math.ceil((IJ.endsAtMs - RJ) / 6e4))
              })]
            }), tJ && !gJ && !jJ && !IJ && (0, hJ.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: eJ("seasonPass:playToEarn")
            }), sJ.type === UF.c.ANONYMOUS && (0, hJ.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: eJ("seasonPass:logInToKeep")
            })]
          })]
        }), (0, hJ.jsx)(Ji, {
          count: ZJ.claimable.length,
          claiming: cJ
        })]
      })
    }
    var ci = cJ(4392),
      ei = cJ(4400);

    function si(JJ) {
      return null !== (0, lP.v)(JJ) || null !== (0, lP.o)(JJ)
    }
    let ni = null;

    function Wi() {
      var JJ;
      null === (JJ = ni) || void 0 === JJ || JJ.tearDownNotification()
    }

    function Pi(JJ) {
      let {
        reward: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, WJ.y)(), {
        userContext: eJ
      } = (0, CJ.b)(), sJ = (0, lP.v)(ZJ);
      return (0, hJ.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, hJ.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: (0, lP.h)(ZJ, cJ)
        }), null !== sJ && (0, hJ.jsx)("div", {
          className: "SeasonPassRewardPreviewProfileEffect",
          children: (0, hJ.jsx)(ci.d, {
            profileEffect: sJ,
            name: eJ.getPlayerName(),
            cosmetics: eJ.getPlayerCosmetics()
          })
        }), null === sJ && (0, hJ.jsx)(xi, {
          reward: ZJ
        })]
      })
    }

    function xi(JJ) {
      let {
        reward: ZJ
      } = JJ;
      const {
        userContext: cJ
      } = (0, CJ.b)(), sJ = (0, eJ.useRef)(null), {
        previewEmote: nJ,
        playEmote: WJ
      } = (0, ei.d)(), PJ = (0, eJ.useMemo)((() => (0, lP.o)(ZJ)), [ZJ]), xJ = PJ.emote;
      return (0, hJ.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, hJ.jsx)(eJ.Suspense, {
          fallback: (0, hJ.jsx)(LJ.d, {}),
          children: (0, hJ.jsx)(AP.d, {
            ref: sJ,
            framing: "store",
            forcedCosmetics: PJ.cosmetics,
            LP: nJ.id,
            emotePlaySeq: nJ.seq,
            onReady: () => {
              var JJ, ZJ;
              null === (JJ = sJ.current) || void 0 === JJ || JJ.resetCamera(), null === (ZJ = sJ.current) || void 0 === ZJ || ZJ.setAllCosmetics(cJ.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== xJ && WJ(xJ)
            }
          })
        })
      })
    }

    function Fi(JJ) {
      let {
        waitingCount: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, WJ.y)();
      return (0, yJ.usePurchasesAllowed)() ? (0, hJ.jsxs)("div", {
        className: "SeasonPassHyperUpsell",
        children: [ZJ > 0 && (0, hJ.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === ZJ ? cJ("seasonPass:hyperRewardWaiting") : cJ("seasonPass:hyperRewardsWaiting", {
            count: ZJ
          })
        }), (0, hJ.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, hJ.jsxs)(FJ.y, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              (0, xZ.h)({
                mode: "self",
                source: "seasonPass",
                openItem: "superRank"
              })
            },
            children: [(0, hJ.jsx)(OJ.e, {}), " ", cJ("homePage:getHyperRank")]
          }), ZJ > 0 && (0, hJ.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: ZJ
          })]
        })]
      }) : null
    }
    var ii = cJ(35538);

    function Si(JJ) {
      let {
        stub: ZJ,
        name: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, WJ.y)();
      return (0, hJ.jsxs)("span", {
        className: "SeasonPassTrackLabelName",
        children: [(0, hJ.jsx)("span", {
          className: "SeasonPassTicketStub",
          children: ZJ
        }), (0, hJ.jsxs)("span", {
          className: "SeasonPassTicketBody",
          children: [(0, hJ.jsx)("span", {
            className: "SeasonPassTicketPass",
            children: eJ("seasonPass:trackTicketPass")
          }), (0, hJ.jsx)("span", {
            className: "SeasonPassTicketName",
            children: cJ
          })]
        })]
      })
    }

    function Ri(JJ) {
      var ZJ, cJ;
      let {
        view: sJ,
        claimingKeys: nJ,
        hyperWaitingCount: xJ,
        onClaim: FJ
      } = JJ;
      const {
        t: iJ
      } = (0, WJ.y)(), SJ = (0, eJ.useRef)(null), {
        config: RJ,
        tier: CJ,
        xpIntoTier: tJ,
        xpForNextTier: gJ,
        state: pJ
      } = sJ, qJ = (0, oF.j)(sJ), jJ = (0, eJ.useRef)(!1), IJ = null !== (ZJ = null === (cJ = sJ.claimable[0]) || void 0 === cJ ? void 0 : cJ.tier) && void 0 !== ZJ ? ZJ : Math.min(CJ + 1, RJ.tierCount);
      (0, eJ.useLayoutEffect)((() => {
        if (jJ.current) return;
        const JJ = SJ.current,
          ZJ = JJ.querySelector(`[data-tier="${IJ}"]`).getBoundingClientRect(),
          cJ = JJ.getBoundingClientRect();
        JJ.scrollLeft += ZJ.left - cJ.left - .3 * JJ.clientWidth, JJ.scrollTop += ZJ.top - cJ.top - .3 * JJ.clientHeight
      }), [IJ]), (0, eJ.useEffect)((() => {
        const JJ = SJ.current;

        function ZJ(ZJ) {
          jJ.current = !0, Math.abs(ZJ.deltaY) <= Math.abs(ZJ.deltaX) || JJ.scrollWidth <= JJ.clientWidth || (ZJ.preventDefault(), JJ.scrollLeft += ZJ.deltaY)
        }
        return JJ.addEventListener("wheel", ZJ, {
          passive: !1
        }), () => {
          JJ.removeEventListener("wheel", ZJ)
        }
      }), []);
      const wJ = gJ > 0 ? tJ / gJ : 1;
      return (0, hJ.jsxs)("div", {
        className: "SeasonPassTrack",
        children: [(0, hJ.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, hJ.jsxs)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelHyper",
            children: [(0, hJ.jsx)(Si, {
              stub: (0, hJ.jsx)(OJ.e, {}),
              name: iJ("seasonPass:hyperTrack")
            }), !pJ.hasHyperRank && (0, hJ.jsx)(Fi, {
              waitingCount: xJ
            })]
          }), (0, hJ.jsxs)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: [(0, hJ.jsx)(Si, {
              stub: (0, hJ.jsx)(PJ.e, {
                name: "star"
              }),
              name: iJ("seasonPass:freeTrack")
            }), (0, hJ.jsx)("span", {
              className: "SeasonPassTrackLabelHint",
              children: iJ("seasonPass:freeTrackHint")
            })]
          })]
        }), (0, hJ.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: SJ,
          onPointerDown: () => {
            jJ.current = !0
          },
          children: (0, hJ.jsx)("div", {
            className: "SeasonPassTrackRow",
            children: RJ.tiers.map((JJ => {
              const ZJ = JJ.tier,
                cJ = function(JJ, ZJ, cJ) {
                  if (JJ <= ZJ) return "reached";
                  return cJ && JJ === ZJ + 1 ? "earning" : "locked"
                }(ZJ, CJ, qJ),
                eJ = "earning" === cJ;
              return (0, hJ.jsx)(Ci, {
                tierRewards: JJ,
                nodeState: cJ,
                progress: eJ ? wJ : 0,
                freeState: sJ.tileState({
                  tier: ZJ,
                  track: "free"
                }),
                hyperState: sJ.tileState({
                  tier: ZJ,
                  track: "hyper"
                }),
                freeClaiming: nJ.has((0, oF.k)({
                  tier: ZJ,
                  track: "free"
                })),
                hyperClaiming: nJ.has((0, oF.k)({
                  tier: ZJ,
                  track: "hyper"
                })),
                hasHyperRank: pJ.hasHyperRank,
                onClaim: FJ
              }, ZJ)
            }))
          })
        })]
      })
    }
    const Ci = (0, eJ.memo)((function(JJ) {
      let {
        tierRewards: ZJ,
        nodeState: cJ,
        progress: eJ,
        freeState: sJ,
        hyperState: WJ,
        freeClaiming: PJ,
        hyperClaiming: xJ,
        hasHyperRank: FJ,
        onClaim: iJ
      } = JJ;
      const {
        tier: SJ
      } = ZJ;
      return (0, hJ.jsxs)("div", {
        className: nJ()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnLocked: "reached" !== cJ
        }),
        "data-tier": SJ,
        children: [(0, hJ.jsx)(ti, {
          tier: SJ,
          track: "hyper",
          reward: ZJ.hyper,
          tileState: WJ,
          claiming: xJ,
          padlock: !FJ && "claimed" !== WJ,
          onClaim: iJ
        }), (0, hJ.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, hJ.jsx)("span", {
            className: nJ()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
              SeasonPassTrackRoadFilled: "reached" === cJ
            }),
            children: "earning" === cJ && (0, hJ.jsx)("span", {
              className: "SeasonPassTrackRoadProgress",
              style: {
                "--seasonPassRoadProgress": 100 * eJ + "%"
              }
            })
          }), (0, hJ.jsx)("span", {
            className: nJ()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
              SeasonPassTrackRoadFilled: "reached" === cJ
            })
          }), (0, hJ.jsx)(ii.b, {
            tier: SJ,
            state: cJ,
            progress: eJ
          })]
        }), (0, hJ.jsx)(ti, {
          tier: SJ,
          track: "free",
          reward: ZJ.free,
          tileState: sJ,
          claiming: PJ,
          padlock: !1,
          onClaim: iJ
        })]
      })
    }));

    function ti(JJ) {
      let {
        tier: ZJ,
        track: cJ,
        reward: eJ,
        tileState: sJ,
        claiming: nJ,
        padlock: WJ,
        onClaim: PJ
      } = JJ;
      return eJ ? (0, hJ.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${cJ}`,
        children: (0, hJ.jsx)(mP.g, {
          reward: eJ,
          tileState: sJ,
          track: cJ,
          size: "large",
          onClaim: () => {
            PJ({
              tier: ZJ,
              track: cJ
            })
          },
          claiming: nJ,
          padlock: WJ,
          onPreview: si(eJ) ? () => {
            ! function(JJ) {
              const ZJ = sZ.NotificationProvider.showCustomPopup({
                body: (0, hJ.jsx)(Pi, {
                  reward: JJ
                })
              });
              ni = ZJ, ZJ.getResult().finally((() => {
                ni === ZJ && (ni = null)
              }))
            }(eJ)
          } : void 0
        })
      }) : (0, hJ.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${cJ}`
      })
    }

    function gi(JJ) {
      let {
        show: ZJ
      } = JJ;
      return ZJ ? (0, hJ.jsx)(qi, {}) : null
    }

    function qi() {
      const {
        t: JJ
      } = (0, WJ.y)(), ZJ = (0, XF.i)();
      return (0, eJ.useEffect)((() => Wi), []), (0, hJ.jsxs)("div", {
        className: "SeasonPassScreen",
        children: ["loading" === ZJ.status && (0, hJ.jsx)(LJ.d, {}), "error" === ZJ.status && (0, hJ.jsxs)("div", {
          className: "SeasonPassScreenNotice",
          children: [(0, hJ.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: JJ("seasonPass:errorLoad")
          }), (0, hJ.jsx)(FJ.e, {
            className: "SeasonPassScreenRetry",
            onClick: () => {
              XF.f.retry()
            },
            children: JJ("seasonPass:retry")
          })]
        }), "noSeason" === ZJ.status && (0, hJ.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, hJ.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, lP.e)(JJ)
          })
        }), "loaded" === ZJ.status && (0, hJ.jsx)(ji, {
          view: ZJ.view,
          claimingKeys: ZJ.claimingKeys
        })]
      })
    }

    function ji(JJ) {
      let {
        view: ZJ,
        claimingKeys: cJ
      } = JJ;
      const eJ = ZJ.config.tiers.filter((JJ => "needsHyper" === ZJ.tileState({
          tier: JJ.tier,
          track: "hyper"
        }))).length,
        sJ = cJ.size > 0;
      return (0, hJ.jsxs)("div", {
        className: "SeasonPassScreenLoaded",
        children: [(0, hJ.jsx)(Zi, {
          view: ZJ,
          claiming: sJ
        }), (0, hJ.jsx)(Ri, {
          view: ZJ,
          claimingKeys: cJ,
          hyperWaitingCount: eJ,
          onClaim: Ii
        }), (0, hJ.jsxs)("div", {
          className: "SeasonPassScreenActions",
          children: [(0, hJ.jsx)(Ji, {
            count: ZJ.claimable.length,
            claiming: sJ
          }), !ZJ.state.hasHyperRank && (0, hJ.jsx)(Fi, {
            waitingCount: eJ
          })]
        })]
      })
    }

    function Ii(JJ) {
      XF.f.claim(JJ).catch((JJ => {
        console.error("Failed to claim season pass reward", JJ)
      }))
    }
    var wi = cJ(5576);
    var Li = cJ(4143);
    const Ai = JJ => {
        let {
          action: ZJ,
          padAction: cJ
        } = JJ;
        const {
          isTouchScreen: eJ
        } = (0, bJ.n)(["isTouchScreen"]), sJ = (0, ye.s)();
        return eJ && !sJ ? null : (0, hJ.jsx)(Me.b, {
          className: "EverythingMenuTabKey",
          noaAction: ZJ,
          padHidesKey: !0,
          padMenuShortcut: cJ
        })
      },
      bi = (0, eJ.memo)((function() {
        const {
          t: JJ
        } = (0, WJ.y)(), {
          gameState: ZJ,
          openEverythingMenuName: cJ,
          crosshairGameView: sJ,
          everythingMenuOverLoadingScreen: PJ
        } = (0, bJ.n)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: xJ
        } = (0, CJ.b)(), iJ = (0, Fs.h)(Date.now()), SJ = (0, yJ.usePurchasesAllowed)(), RJ = (0, xZ.B)(), {
          view: tJ
        } = (0, Fc.y)(), gJ = "dot" === RJ || null === RJ && "ready" === (null === tJ || void 0 === tJ ? void 0 : tJ.kind), qJ = (JJ, ZJ) => (0, hJ.jsx)(Ai, {
          action: JJ,
          padAction: ZJ
        }), [jJ, IJ] = (0, eJ.useState)(null), wJ = (0, eJ.useRef)(null), LJ = (0, eJ.useRef)(null);
        (0, eJ.useEffect)((() => {
          var JJ;
          const ZJ = null === (JJ = LJ.current) || void 0 === JJ ? void 0 : JJ.querySelector(".EverythingMenuTabActive");
          null === ZJ || void 0 === ZJ || ZJ.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [cJ]);
        const AJ = {
            ..."inGame" === ZJ ? {} : (0, FJ.cb)({
              focusOnClick: !1
            }),
            ...ps.e
          },
          EJ = JJ => {
            const ZJ = (0, qs.g)((ZJ => {
              (0, FJ.ab)(ZJ.currentTarget), bJ.d.set({
                openEverythingMenuName: JJ
              })
            }), "pointerup");
            return {
              ...AJ,
              onPointerDown: JJ => {
                AJ.onPointerDown(JJ), ZJ.onPointerDown(JJ)
              },
              onPointerUp: JJ => {
                AJ.onPointerUp(JJ), ZJ.onPointerUp(JJ)
              },
              onClick: ZJ.onClick
            }
          },
          HJ = null !== cJ;
        (0, eJ.useEffect)((() => {
          cJ === QZ.o.CUSTOMISATION ? (0, gZ.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, wP.f)()
          }) : null === cJ && bJ.d.get("everythingMenuOverLoadingScreen") && bJ.d.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [cJ]);
        const vJ = cJ !== QZ.o.COSMETIC_SHOP && !sJ;
        async function zJ() {
          await async function() {
            if (!jJ) return;
            await jJ(), IJ(null)
          }(), bJ.d.set({
            openEverythingMenuName: null
          })
        }
        const QJ = (0, eJ.useRef)(null),
          VJ = (0, eJ.useCallback)((() => null !== QJ.current && (0, VF.g)(QJ.current)), []);

        function GJ() {
          VJ() || zJ()
        }(0, eJ.useEffect)((() => (0, KW.n)(VJ)), [VJ]);
        const kJ = (0, eJ.useMemo)((() => "inGame" === ZJ ? {
            text: JJ("settingsMenu:exitGame"),
            onClick: () => {
              (0, QF.d)()
            }
          } : (0, aJ.isDiscordClient)() ? {
            text: JJ("settingsMenu:exitGame"),
            onClick: () => {
              zZ.l.discordActivity().then((JJ => {
                JJ.exit("User exited the game")
              }))
            }
          } : null), [ZJ, JJ]),
          dJ = HJ && !sJ,
          MJ = "inGame" !== ZJ,
          YJ = dJ && MJ;
        (0, eJ.useLayoutEffect)((() => {
          if (YJ) return bJ.d.set({
            menuCoversPage: !0
          }), () => {
            bJ.d.set({
              menuCoversPage: !1
            })
          }
        }), [YJ]);
        const uJ = (0, eJ.useRef)(null);
        ! function(JJ, ZJ) {
          (0, eJ.useEffect)((() => {
            var cJ;
            const eJ = (0, wi.f)();
            if (!ZJ || null === eJ || !(0, wi.e)({
                site: aJ.siteUsed,
                isMobileApp: (0, pJ.isMobileApp)(),
                isTouchScreen: bJ.d.get("isTouchScreen")
              })) return;
            const sJ = null === (cJ = JJ.current) || void 0 === cJ ? void 0 : cJ.querySelector(".EverythingMenuBackButton");
            return sJ ? eJ(sJ) : void 0
          }), [JJ, ZJ])
        }(uJ, dJ && !(0, KW.j)(cJ) && "inGame" === ZJ);
        const OJ = (0, hJ.jsx)("div", {
          className: "EverythingMenuCloseButtonClickZone",
          onClick: GJ,
          children: (0, hJ.jsx)(FJ.m, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, hJ.jsx)(Is.e, {
          showing: HJ,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: cJ === QZ.o.SHOP,
          doGameplayStartStopOnShow: "inGame" === ZJ,
          children: (0, hJ.jsx)(Ls.c, {
            className: nJ()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: PJ
            }),
            show: dJ,
            children: (0, hJ.jsx)(ws.e, {
              close: GJ,
              togglePointerLock: !1,
              children: (0, hJ.jsxs)("div", {
                className: "EverythingMenu",
                ref: uJ,
                children: [!(0, KW.j)(cJ) && (0, hJ.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, hJ.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [kJ && (0, hJ.jsx)(FJ.c, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: () => {
                        kJ.onClick()
                      },
                      children: kJ.text
                    }), HJ && SJ && (0, hJ.jsx)("div", {
                      ...AJ,
                      className: "EverythingMenuWallet",
                      title: JJ("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, xZ.h)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, hJ.jsx)(zF.g, {})
                    })]
                  }), (0, hJ.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: LJ,
                    "data-pad-tabs": "1",
                    children: [(0, hJ.jsxs)("div", {
                      ...EJ(QZ.o.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": cJ === QZ.o.SETTINGS ? "true" : void 0,
                      className: nJ()("EverythingMenuTab", {
                        EverythingMenuTabActive: cJ === QZ.o.SETTINGS
                      }),
                      children: [JJ("general:settings"), qJ("OpenSettings", "pause")]
                    }), (0, hJ.jsxs)("div", {
                      ...EJ(QZ.o.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": cJ === QZ.o.CUSTOMISATION ? "true" : void 0,
                      className: nJ()("EverythingMenuTab", {
                        EverythingMenuTabActive: cJ === QZ.o.CUSTOMISATION
                      }),
                      children: [JJ("general:player"), qJ("OpenCharacterCustomization")]
                    }), pJ.featureFlags.useSocialFeatures && (0, hJ.jsxs)("div", {
                      ...EJ(QZ.o.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": cJ === QZ.o.SOCIAL ? "true" : void 0,
                      className: nJ()("EverythingMenuTab", {
                        EverythingMenuTabActive: cJ === QZ.o.SOCIAL
                      }),
                      ...(0, gZ.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, cJ === QZ.o.SOCIAL),
                      children: [JJ("socialBar:social"), (0, hJ.jsx)(fF.c, {})]
                    }), iJ && (0, hJ.jsx)("div", {
                      ...EJ(QZ.o.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": cJ === QZ.o.SEASON_PASS ? "true" : void 0,
                      className: nJ()("EverythingMenuTab", {
                        EverythingMenuTabActive: cJ === QZ.o.SEASON_PASS
                      }),
                      children: JJ("seasonPass:title", {
                        season: iJ.seasonNumber
                      })
                    }), (0, Fc.q)(tJ) && (0, hJ.jsxs)("div", {
                      ...EJ(QZ.o.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": cJ === QZ.o.COSMETIC_SHOP ? "true" : void 0,
                      className: nJ()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: cJ === QZ.o.COSMETIC_SHOP
                      }),
                      children: [(0, hJ.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: JJ("store:title")
                      }), "new" === RJ && (0, hJ.jsx)(Qx, {}), gJ && (0, hJ.jsx)("span", {
                        className: "EverythingMenuTabStoreBadge EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === ZJ && (0, hJ.jsxs)("div", {
                      ...EJ(QZ.o.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": cJ === QZ.o.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: nJ()("EverythingMenuTab", {
                        EverythingMenuTabActive: cJ === QZ.o.LOBBY_LEADERBOARD
                      }),
                      children: [JJ("general:lobby"), qJ("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, hJ.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: OJ
                  })]
                }), (0, KW.j)(cJ) && OJ, (0, hJ.jsxs)("div", {
                  ref: QJ,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  style: {
                    "--everythingMenuBodyBackgroundOpacity": MJ ? "1" : "0.85"
                  },
                  children: [(0, hJ.jsx)(Ps, {
                    show: cJ === QZ.o.SETTINGS,
                    setBeforeResumeCallback: IJ
                  }), (0, hJ.jsx)(Cs, {
                    show: cJ === QZ.o.CUSTOMISATION
                  }), (0, hJ.jsx)(eJ.Suspense, {
                    fallback: null,
                    children: (0, hJ.jsx)(VW, {
                      show: cJ === QZ.o.SHOP
                    })
                  }), (0, hJ.jsx)(DW, {
                    show: cJ === QZ.o.LOBBY_LEADERBOARD
                  }), SJ && (0, hJ.jsx)(vF, {
                    show: cJ === QZ.o.COSMETIC_SHOP
                  }), !SJ && (0, hJ.jsx)(pF, {
                    show: cJ === QZ.o.COSMETIC_SHOP
                  }), (0, hJ.jsx)(rF, {
                    show: cJ === QZ.o.SOCIAL
                  }), (0, hJ.jsx)(gi, {
                    show: cJ === QZ.o.SEASON_PASS
                  })]
                }), !(0, pJ.isMobileApp)() && (0, Li.f)() && (0, As.f)(xJ.getPlayerRanks()) && (0, hJ.jsx)(Ls.c, {
                  ref: wJ,
                  className: "EverythingMenuBannerDiv",
                  show: vJ,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, hJ.jsx)(GF.d, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: wJ
                    },
                    showing: HJ && vJ,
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
  35465: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ
    });
    var eJ = cJ(378),
      sJ = cJ(35470);

    function nJ(JJ, ZJ, cJ) {
      const nJ = Object.entries(ZJ).sort(((JJ, ZJ) => ZJ[1] - JJ[1])),
        WJ = (0, eJ.Bb)(JJ);
      WJ.push(JJ ? "\n\n" : "\n");
      for (const [sJ, CJ] of nJ) {
        var PJ, xJ, FJ;
        const JJ = null !== (PJ = null === cJ || void 0 === cJ || null === (xJ = cJ[sJ]) || void 0 === xJ ? void 0 : xJ.icon) && void 0 !== PJ ? PJ : `${sJ} Enchantment`;
        WJ.push({
          icon: JJ,
          style: {
            fontSize: "1.5rem"
          }
        }), WJ.push({
          str: `${sJ} ${null!==(FJ=(0,eJ.S)(CJ))&&void 0!==FJ?FJ:CJ}\n`
        })
      }
      WJ.push({
        str: "\n"
      });
      for (const [eJ, CJ] of nJ) {
        var iJ, hJ, SJ, RJ;
        const JJ = null !== (iJ = null === cJ || void 0 === cJ || null === (hJ = cJ[eJ]) || void 0 === hJ ? void 0 : hJ.icon) && void 0 !== iJ ? iJ : `${eJ} Enchantment`,
          ZJ = null !== (SJ = null === cJ || void 0 === cJ || null === (RJ = cJ[eJ]) || void 0 === RJ ? void 0 : RJ.description) && void 0 !== SJ ? SJ : (0, sJ.l)(eJ);
        WJ.push({
          icon: JJ,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), WJ.push({
          str: ZJ,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), WJ.push({
          str: "\n"
        })
      }
      return WJ
    }
  },
  35476: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      B: () => hJ,
      e: () => FJ,
      h: () => qJ,
      l: () => gJ,
      m: () => xJ,
      q: () => pJ,
      u: () => iJ,
      w: () => SJ,
      x: () => tJ
    });
    var eJ = cJ(365),
      sJ = cJ(640),
      nJ = cJ(378),
      WJ = cJ(3016),
      PJ = cJ(35465);

    function xJ(JJ, ZJ) {
      var cJ;
      let {
        player: eJ,
        chestOrCreative: sJ
      } = JJ;
      var nJ;
      return ZJ < eJ.length ? null !== (nJ = eJ[ZJ]) && void 0 !== nJ ? nJ : null : null !== (cJ = sJ[ZJ - eJ.length]) && void 0 !== cJ ? cJ : null
    }

    function FJ(JJ) {
      var ZJ;
      return null !== (ZJ = JJ.amount) && void 0 !== ZJ ? ZJ : 0
    }

    function iJ(JJ) {
      return 0 === JJ.button || void 0 === JJ.button
    }

    function hJ(JJ) {
      return !!JJ.shiftKey
    }

    function SJ(JJ) {
      return "touches" in JJ || "touch" === JJ.pointerType || "pen" === JJ.pointerType
    }
    const RJ = new Set,
      CJ = 50;

    function tJ(JJ, ZJ) {
      var cJ;
      const eJ = null === (cJ = JJ[ZJ]) || void 0 === cJ ? void 0 : cJ.displayName;
      return (0, sJ.G)(eJ) ? "string" !== typeof ZJ ? "" : (!RJ.has(ZJ) && RJ.size < CJ && (RJ.add(ZJ), console.warn(`No item called "${ZJ}", so its hover shows the name as given`)), ZJ) : eJ
    }

    function gJ(JJ, ZJ, cJ) {
      var xJ, FJ, iJ, hJ, SJ, RJ, CJ, gJ, pJ, qJ, jJ, IJ, wJ, LJ;
      const AJ = JJ.attributes,
        bJ = null !== (xJ = null === (FJ = ZJ[JJ.name]) || void 0 === FJ ? void 0 : FJ.rootName) && void 0 !== xJ ? xJ : JJ.name,
        EJ = null !== (iJ = null !== (hJ = AJ.customDisplayName) && void 0 !== hJ ? hJ : null === (SJ = ZJ[JJ.name]) || void 0 === SJ ? void 0 : SJ.displayName) && void 0 !== iJ ? iJ : tJ(ZJ, bJ);
      let HJ = EJ;
      const aJ = null === (RJ = AJ.customAttributes) || void 0 === RJ ? void 0 : RJ.enchantmentTier;
      aJ && (HJ = (0, nJ.Bb)(EJ, {
        colour: nJ.ub[aJ]
      }));
      const vJ = null !== (CJ = null !== (gJ = null !== (pJ = function(JJ, ZJ) {
        var cJ;
        if (void 0 === JJ || null !== (cJ = ZJ.customAttributes) && void 0 !== cJ && cJ.author) return JJ;
        const sJ = (0, eJ.ic)(JJ);
        return sJ.every((JJ => "string" === typeof JJ)) ? JJ : sJ.map((JJ => "string" === typeof JJ ? JJ : {
          icon: JJ.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(AJ.customDescription, AJ)) && void 0 !== pJ ? pJ : null === (qJ = ZJ[JJ.name]) || void 0 === qJ ? void 0 : qJ.description) && void 0 !== gJ ? gJ : null === (jJ = ZJ[bJ]) || void 0 === jJ ? void 0 : jJ.description) && void 0 !== CJ ? CJ : "";
      let zJ = vJ;
      if (null !== (IJ = AJ.customAttributes) && void 0 !== IJ && IJ.enchantments) zJ = (0, PJ.c)(vJ, AJ.customAttributes.enchantments, AJ.customAttributes.enchantmentData);
      else if (cJ[bJ]) zJ = (0, nJ.Bb)(vJ), zJ.push({
        str: "\n"
      }), zJ.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (wJ = AJ.customAttributes) && void 0 !== wJ && wJ.mobSettings) {
        var QJ, VJ;
        const JJ = AJ.customAttributes.mobSettings;
        var GJ, kJ;
        if (zJ = [], (0, sJ.G)(AJ.customAttributes.health) || (zJ.push({
            str: "\n"
          }), zJ.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), zJ.push({
            str: " "
          }), zJ.push({
            str: AJ.customAttributes.health.toString()
          }), (0, sJ.G)(JJ.maxHealth) || (zJ.push({
            str: "/"
          }), zJ.push({
            str: JJ.maxHealth.toString()
          }))), !(0, sJ.G)(JJ.attackDamage) && JJ.attackDamage > 0 && (zJ.push({
            str: "\n"
          }), zJ.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), zJ.push({
            str: " "
          }), zJ.push({
            str: JJ.attackDamage.toString()
          })), !(0, sJ.G)(JJ.secondaryAttackDamage) && JJ.secondaryAttackDamage > 0 && (zJ.push({
            str: "\n"
          }), zJ.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), zJ.push({
            str: " "
          }), zJ.push({
            str: JJ.secondaryAttackDamage.toString()
          })), (0, sJ.G)(JJ.baseRunningSpeed) || (zJ.push({
            str: "\n"
          }), zJ.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), zJ.push({
            str: " "
          }), zJ.push({
            str: JJ.baseRunningSpeed.toFixed(2)
          })), "Saddled" === JJ.metaInfo) zJ.push({
          str: "\n"
        }), zJ.push({
          str: {
            translationKey: "general:has"
          }
        }), zJ.push({
          str: " "
        }), zJ.push({
          icon: null !== (GJ = null === (kJ = JJ.tameInfo) || void 0 === kJ ? void 0 : kJ.saddleItemName) && void 0 !== GJ ? GJ : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (zJ.push({
            str: "\n"
          }), zJ.push({
            str: "\n"
          }), JJ.petInfo && null !== (QJ = JJ.tameInfo) && void 0 !== QJ && QJ.supportsFriendship) {
          const ZJ = WJ.b.getIconsFromFriendshipPoints(JJ.petInfo.friendshipPoints);
          for (const JJ of ZJ) zJ.push({
            icon: JJ,
            style: {
              fontSize: "1.5em"
            }
          });
          zJ.push({
            str: "\n"
          });
          const cJ = WJ.b.getMobHungerLevel(JJ.petInfo.lastFedAt);
          for (const JJ of WJ.b.hungerLevelIcons[cJ]) zJ.push({
            icon: JJ,
            style: {
              fontSize: "1.5em"
            }
          });
          zJ.push({
            str: " "
          }), zJ.push({
            str: WJ.b.hungerLevelTranslations[cJ],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (JJ.tameInfo && null !== (VJ = JJ.tameInfo) && void 0 !== VJ && VJ.supportsFriendship) {
          var dJ, MJ;
          let ZJ = null !== (dJ = JJ.tameInfo.likedFoods) && void 0 !== dJ ? dJ : [];
          zJ.push({
            str: "\n"
          }), zJ.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: WJ.b.feedTextColours[WJ.b.MobFoodType.Superliked]
            }
          }), zJ.push({
            str: " "
          }), null !== (MJ = JJ.petInfo) && void 0 !== MJ && MJ.superlikedFoodKnown ? (zJ.push({
            icon: JJ.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), ZJ = ZJ.filter((ZJ => ZJ !== JJ.petInfo.superlikedFood))) : zJ.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), zJ.push({
            str: "\n"
          }), zJ.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: WJ.b.feedTextColours[WJ.b.MobFoodType.Liked]
            }
          }), zJ.push({
            str: " "
          });
          for (const JJ of ZJ) zJ.push({
            icon: JJ,
            style: {
              fontSize: "1.5em"
            }
          });
          zJ.push({
            str: "\n"
          }), zJ.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: WJ.b.feedTextColours[WJ.b.MobFoodType.Neutral]
            }
          }), zJ.push({
            str: " "
          });
          for (const cJ of null !== (YJ = JJ.tameInfo.neutralFoods) && void 0 !== YJ ? YJ : []) {
            var YJ;
            zJ.push({
              icon: cJ,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          zJ.push({
            str: "\n"
          }), zJ.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: WJ.b.feedTextColours[WJ.b.MobFoodType.Disliked]
            }
          }), zJ.push({
            str: " "
          });
          for (const cJ of null !== (uJ = JJ.tameInfo.dislikedFoods) && void 0 !== uJ ? uJ : []) {
            var uJ;
            zJ.push({
              icon: cJ,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        zJ.length > 0 ? (zJ.shift(), zJ.unshift(...(0, nJ.Bb)(vJ))) : zJ = (0, nJ.Bb)(vJ)
      }
      return {
        name: HJ,
        desc: zJ,
        fontStyle: null !== (LJ = AJ.customAttributes) && void 0 !== LJ && LJ.author ? "italic" : "normal"
      }
    }

    function pJ(JJ, ZJ, cJ, eJ) {
      const sJ = xJ(JJ, cJ),
        nJ = xJ(JJ, eJ);
      if (!sJ) return !1;
      const WJ = ZJ[sJ.name].armourReduction,
        PJ = ZJ[nJ.name].armourReduction;
      if (PJ === WJ) {
        var FJ, iJ, hJ, SJ;
        const JJ = null !== (FJ = null === (iJ = sJ.attributes.customAttributes) || void 0 === iJ ? void 0 : iJ.enchantmentTier) && void 0 !== FJ ? FJ : "Tier 0",
          ZJ = null !== (hJ = null === (SJ = nJ.attributes.customAttributes) || void 0 === SJ ? void 0 : SJ.enchantmentTier) && void 0 !== hJ ? hJ : "Tier 0";
        return parseInt(JJ.replace("Tier ", "")) >= parseInt(ZJ.replace("Tier ", ""))
      }
      return WJ > PJ
    }

    function qJ(JJ) {
      let ZJ;
      if ("number" === typeof JJ) {
        const cJ = document.querySelector(`[data-inven-idx="${JJ}"]`);
        if (!cJ) return null;
        ZJ = cJ.getBoundingClientRect()
      } else ZJ = JJ.getBoundingClientRect();
      return {
        x: ZJ.left + ZJ.width / 2,
        y: ZJ.top + ZJ.height / 2
      }
    }
  },
  35365: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => gJ,
      h: () => pJ,
      k: () => qJ
    });
    var eJ = cJ(45),
      sJ = cJ(5122),
      nJ = cJ(1201),
      WJ = cJ(3849),
      PJ = cJ(1536),
      xJ = cJ(1317);

    function FJ(JJ) {
      let {
        text: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, nJ.y)(), [eJ, FJ] = (0, WJ.j)();
      return (0, xJ.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, xJ.jsx)("div", {
          className: "CopyTextRowText",
          children: ZJ
        }), (0, xJ.jsx)(PJ.e, {
          className: "CopyTextRowButton",
          onClick: () => {
            (0, sJ.e)(ZJ).catch((JJ => {
              console.error("Failed to copy text:", JJ)
            })), FJ()
          },
          disabled: eJ,
          children: cJ(eJ ? "general:copied" : "general:copy")
        })]
      })
    }
    var iJ = cJ(1377),
      hJ = cJ(5337),
      SJ = cJ(3368),
      RJ = cJ(80),
      CJ = cJ(2132),
      tJ = cJ(1400);

    function gJ(JJ) {
      let {
        show: ZJ,
        onClose: cJ
      } = JJ;
      const {
        requestedGameNameWithVariation: eJ,
        lobbyName: sJ,
        shownLobbyName: nJ
      } = (0, CJ.g)("connectedGame"), WJ = (0, SJ.e)(eJ, sJ, !1);
      return RJ.featureFlags.canUseInviteLinks && (0, xJ.jsx)(hJ.e, {
        show: ZJ,
        close: cJ,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, xJ.jsxs)("div", {
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, xJ.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, xJ.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, xJ.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === WJ ? (0, xJ.jsx)(tJ.d, {}) : WJ, (0, xJ.jsx)("br", {}), "Lobby Name: ", nJ, (0, xJ.jsx)("br", {}), (0, xJ.jsx)("br", {}), (0, xJ.jsx)("br", {}), (0, xJ.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, xJ.jsx)(pJ, {})]
        })
      })
    }

    function pJ() {
      var JJ;
      const ZJ = null !== (JJ = qJ(RJ.featureFlags.canUseInviteLinks)) && void 0 !== JJ ? JJ : "Loading Link...";
      return RJ.featureFlags.canUseInviteLinks && (0, xJ.jsx)(FJ, {
        text: ZJ
      })
    }

    function qJ(JJ) {
      const [ZJ, cJ] = (0, eJ.useState)(null);
      return (0, eJ.useEffect)((() => {
        if (!JJ) return;
        let ZJ = !0;
        return (0, iJ.A)().then((JJ => {
          ZJ && cJ(JJ)
        })).catch((JJ => {
          console.error("Failed to get invite link:", JJ)
        })), () => {
          ZJ = !1
        }
      }), [JJ]), ZJ
    }
  },
  35525: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => CJ,
      f: () => gJ
    });
    cJ(35530);
    var eJ = cJ(45),
      sJ = cJ(1116),
      nJ = cJ.n(sJ),
      WJ = cJ(1201),
      PJ = cJ(1536),
      xJ = cJ(3732),
      FJ = cJ(1409),
      iJ = cJ(3425),
      hJ = cJ(4294),
      SJ = cJ(3255),
      RJ = cJ(1317);

    function CJ(JJ) {
      let {
        endsAt: ZJ,
        className: cJ
      } = JJ;
      return (0, RJ.jsxs)("span", {
        className: nJ()("NewPlayerDealClock", cJ),
        children: [(0, RJ.jsx)(FJ.e, {
          name: "hourglass"
        }), (0, RJ.jsx)(xJ.c, {
          toTime: ZJ
        })]
      })
    }

    function tJ(JJ) {
      let {
        offered: ZJ,
        needsLogin: cJ,
        busy: eJ,
        highlight: sJ,
        onBuy: xJ
      } = JJ;
      const {
        t: FJ
      } = (0, WJ.y)(), {
        pack: CJ
      } = ZJ, tJ = (0, hJ.f)(ZJ.package);
      return (0, RJ.jsxs)("div", {
        className: nJ()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: sJ
        }),
        children: [(0, RJ.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [(0, RJ.jsx)("img", {
            src: SJ.e[ZJ.tier],
            alt: "",
            draggable: !1
          }), (0, RJ.jsx)("span", {
            className: "NewPlayerDealTag",
            children: FJ("newPlayerDeal:tag")
          })]
        }), (0, RJ.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, RJ.jsx)(iJ.e, {
            className: "NewPlayerDealPackAmount",
            amount: CJ.gems
          }), (0, RJ.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: FJ("newPlayerDeal:split", {
              usual: CJ.usualGems.toLocaleString(),
              bonus: (CJ.gems - CJ.usualGems).toLocaleString()
            })
          })]
        }), (0, RJ.jsx)(PJ.o, {
          className: "NewPlayerDealBuy",
          loading: eJ,
          onClick: xJ,
          ariaLabel: FJ("newPlayerDeal:buyLabel", {
            amount: CJ.gems.toLocaleString(),
            price: tJ
          }),
          children: FJ(cJ ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: tJ
          })
        })]
      })
    }

    function gJ(JJ) {
      let {
        view: ZJ,
        needsLogin: cJ,
        busy: sJ,
        highlight: PJ,
        onBuy: xJ
      } = JJ;
      const {
        t: FJ
      } = (0, WJ.y)();
      return (0, RJ.jsxs)("div", {
        className: nJ()("NewPlayerDealPacks", ZJ.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [ZJ.packs.map(((JJ, ZJ) => (0, RJ.jsxs)(eJ.Fragment, {
          children: [ZJ > 0 && (0, RJ.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, RJ.jsx)("i", {})
          }), (0, RJ.jsx)(tJ, {
            offered: JJ,
            needsLogin: cJ,
            busy: sJ,
            highlight: PJ === JJ.pack.packageId,
            onBuy: () => {
              xJ(JJ)
            }
          })]
        }, JJ.pack.packageId))), (0, RJ.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, RJ.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: FJ("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  35534: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => EJ,
      e: () => aJ
    });
    cJ(35530);
    var eJ = cJ(4291),
      sJ = cJ(1572),
      nJ = cJ(3237),
      WJ = cJ(4283),
      PJ = cJ(4261),
      xJ = cJ(4285),
      FJ = cJ(4241),
      iJ = cJ(1201),
      hJ = cJ(1427),
      SJ = cJ(1138),
      RJ = cJ(1536),
      CJ = cJ(1409),
      tJ = cJ(3425),
      gJ = cJ(3856),
      pJ = cJ(3711),
      qJ = cJ(3717),
      jJ = cJ(3719),
      IJ = cJ(1317);
    const wJ = new xJ.d(FJ.getBillingClient, FJ.addPurchaseRecordListener);
    let LJ = !1;

    function AJ(JJ, ZJ) {
      null !== JJ && (0, pJ.q)(JJ) || ((0, sJ.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${ZJ.pack.packageId}`
      }), null !== JJ && (0, pJ.w)(JJ), EJ(ZJ.pack.gems))
    }

    function bJ(JJ, ZJ, cJ) {
      const sJ = (0, pJ.e)(ZJ);
      switch (JJ.kind) {
        case "completed":
          AJ(sJ, cJ);
          break;
        case "pending":
          nJ = JJ.intentId, WJ = () => {
            gJ.g.refresh(), AJ(sJ, cJ)
          }, LJ || (LJ = !0, wJ.listen()), wJ.follow(nJ, WJ);
          break;
        case "unknownPackage":
          (0, pJ.J)(ZJ, null);
          break;
        case "failed":
          JJ.errorKey === eJ.d.newPlayerDealUnavailable && (0, pJ.J)(ZJ, null)
      }
      var nJ, WJ
    }

    function EJ(JJ) {
      hJ.NotificationProvider.showCustomPopup({
        body: ZJ => (0, IJ.jsx)(HJ, {
          gems: JJ,
          close: ZJ
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function HJ(JJ) {
      let {
        gems: ZJ,
        close: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, iJ.y)();
      return (0, IJ.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, IJ.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, IJ.jsx)(CJ.e, {
            name: "circle-check"
          }), (0, IJ.jsx)(tJ.e, {
            amount: ZJ
          }), (0, IJ.jsx)("span", {
            children: eJ("newPlayerDeal:added")
          })]
        }), (0, IJ.jsx)(RJ.o, {
          className: "NewPlayerDealAddedOk",
          onClick: cJ,
          children: eJ("general:ok")
        })]
      })
    }

    function aJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WJ.d;
      const {
        userContext: cJ
      } = (0, SJ.b)(), {
        purchaseUnderWay: eJ,
        notice: sJ,
        buy: xJ
      } = (0, PJ.b)(ZJ), FJ = (0, qJ.l)(), iJ = cJ.mayBuy() || (0, nJ.guestsMayBuy)(), hJ = null === FJ ? !iJ : FJ.guest && !cJ.isLoggedIn();
      return {
        purchaseUnderWay: eJ,
        notice: sJ,
        needsLogin: hJ,
        buyPack: function(eJ, sJ) {
          (0, pJ.C)("new_player_deal.buy", (0, jJ.b)(eJ.arm, JJ, sJ.pack.packageId)), null === FJ ? xJ(function(JJ) {
            return {
              sku: JJ.pack.packageId,
              tier: JJ.tier,
              amount: JJ.pack.gems,
              bonusPercent: 0,
              package: JJ.package
            }
          }(sJ), null, {
            followPending: !1
          }).then((JJ => {
            bJ(JJ, cJ, sJ)
          })) : hJ ? ZJ(sJ.pack.packageId, null) : AJ((0, pJ.e)(cJ), sJ)
        }
      }
    }
  },
  35456: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => FJ
    });
    var eJ = cJ(45),
      sJ = cJ(1116),
      nJ = cJ.n(sJ),
      WJ = cJ(2132),
      PJ = cJ(1317);

    function xJ(JJ) {
      const ZJ = Math.floor(JJ / 3600),
        cJ = Math.floor(JJ % 3600 / 60),
        eJ = Math.floor(JJ % 60),
        sJ = `${cJ.toString().padStart(2,"0")}:${eJ.toString().padStart(2,"0")}`;
      return ZJ > 0 ? `${ZJ}:${sJ}` : sJ
    }
    const FJ = (0, eJ.memo)((function(JJ) {
      let {
        className: ZJ
      } = JJ;
      const {
        recording: cJ,
        clipping: eJ,
        seconds: sJ
      } = (0, WJ.g)("replayRecorder");
      return cJ || eJ ? (0, PJ.jsxs)("div", {
        className: nJ()("RecordingIndicator", {
          RecordingIndicatorClipping: !cJ
        }, ZJ),
        "data-camera-keeper": "",
        children: [(0, PJ.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, PJ.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: cJ ? "REC" : "CLIP"
        }), cJ && (0, PJ.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: xJ(sJ)
        })]
      }) : null
    }))
  },
  35538: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => xJ
    });
    var eJ = cJ(1116),
      sJ = cJ.n(eJ),
      nJ = cJ(1317);
    const WJ = 21,
      PJ = 2 * Math.PI * WJ;

    function xJ(JJ) {
      let {
        tier: ZJ,
        state: cJ,
        progress: eJ,
        size: xJ = "large"
      } = JJ;
      const FJ = sJ()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === xJ,
        SeasonPassTierNodeLarge: "large" === xJ,
        SeasonPassTierNodeReached: "reached" === cJ,
        SeasonPassTierNodeEarning: "earning" === cJ
      });
      if ("earning" !== cJ || "large" === xJ) return (0, nJ.jsx)("span", {
        className: FJ,
        children: (0, nJ.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: ZJ
        })
      });
      const iJ = Math.max(0, Math.min(1, eJ));
      return (0, nJ.jsxs)("span", {
        className: FJ,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * iJ),
        children: [(0, nJ.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, nJ.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, nJ.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: WJ
          }), (0, nJ.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: WJ,
            strokeDasharray: `${iJ*PJ} ${PJ}`,
            transform: "rotate(-90 28 28)"
          }), (0, nJ.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, nJ.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: ZJ
        })]
      })
    }
  },
  5760: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => gJ
    });
    var eJ = cJ(1116),
      sJ = cJ.n(eJ),
      nJ = cJ(5451),
      WJ = cJ(1201),
      PJ = cJ(1409),
      xJ = cJ(1536),
      FJ = cJ(1591),
      iJ = cJ(1427),
      hJ = cJ(3629),
      SJ = cJ(1317);
    const RJ = {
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

    function CJ(JJ) {
      let {
        platform: ZJ
      } = JJ;
      const cJ = "youtube" === ZJ;
      return (0, SJ.jsxs)("span", {
        className: sJ()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: cJ
        }),
        children: [cJ && (0, SJ.jsx)(hJ.d, {
          variant: "white"
        }), !cJ && (0, SJ.jsx)(PJ.e, {
          name: RJ[ZJ].icon,
          kit: "brands"
        })]
      })
    }

    function tJ(JJ) {
      let {
        platform: ZJ,
        link: cJ,
        editable: eJ,
        userContext: sJ,
        onLinksUpdated: hJ
      } = JJ;
      const {
        t: tJ
      } = (0, WJ.y)(), gJ = RJ[ZJ];
      if (!cJ && !eJ) return null;

      function pJ() {
        var JJ;
        if (!sJ || !hJ) return;
        iJ.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: gJ.name
            }
          },
          prefixText: nJ.z[ZJ],
          placeholderText: "playBloxd",
          initialValue: null !== (JJ = null === cJ || void 0 === cJ ? void 0 : cJ.handle) && void 0 !== JJ ? JJ : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: cJ ? "general:remove" : void 0
        }).getResult().then((async JJ => {
          if ("notificationTornDown" !== JJ && null !== JJ) try {
            "submit" === JJ.type ? await FJ.b.setSocialLink(sJ, ZJ, JJ.value) : await FJ.b.clearSocialLink(sJ, ZJ), hJ()
          } catch (cJ) {
            console.error("Failed to update social link", cJ), iJ.NotificationProvider.showAlertPopup({
              title: cJ.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (cJ) {
        const JJ = `@${cJ.handle}`;
        return (0, SJ.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: gJ.color
          },
          href: cJ.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, SJ.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, SJ.jsx)(CJ, {
              platform: ZJ
            }), (0, SJ.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, SJ.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: JJ
              })
            })]
          }), eJ && (0, SJ.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, xJ.cb)({
              stopPropagation: !0
            }),
            onClick: JJ => {
              JJ.stopPropagation(), JJ.preventDefault(), pJ()
            },
            children: (0, SJ.jsx)(PJ.e, {
              name: "pen-to-square"
            })
          }), !eJ && (0, SJ.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, SJ.jsx)(PJ.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, SJ.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: gJ.color
        },
        ...(0, xJ.cb)(),
        onClick: () => {
          pJ()
        },
        children: [(0, SJ.jsx)(CJ, {
          platform: ZJ
        }), (0, SJ.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, SJ.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: gJ.name
          }), (0, SJ.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: tJ("homePage:profileSocialLinkAdd")
          })]
        }), (0, SJ.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, SJ.jsx)(PJ.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function gJ(JJ) {
      let {
        socialLinks: ZJ,
        editable: cJ = !1,
        userContext: eJ,
        onLinksUpdated: sJ
      } = JJ;
      if (!cJ && 0 === ZJ.length) return null;
      const WJ = new Map(ZJ.map((JJ => [JJ.platform, JJ]))),
        PJ = cJ ? nJ.v : ZJ.map((JJ => JJ.platform));
      return (0, SJ.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, SJ.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: PJ.map((JJ => (0, SJ.jsx)(tJ, {
            platform: JJ,
            link: WJ.get(JJ),
            editable: cJ,
            userContext: eJ,
            onLinksUpdated: sJ
          }, JJ)))
        })
      })
    }
  },
  35462: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ
    });
    var eJ = cJ(5345),
      sJ = cJ(5353);

    function nJ(JJ) {
      let {
        children: ZJ,
        showing: cJ,
        globallyUniqueKey: nJ,
        alwaysMountChildren: WJ = !1,
        doGameplayStartStopOnShow: PJ = !0,
        keepsMovement: xJ = !1
      } = JJ;
      return (0, sJ.c)(!0, cJ, nJ, xJ), (0, eJ.d)(PJ, cJ), cJ || WJ ? ZJ : null
    }
  },
  35522: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ
    });
    var eJ = cJ(45),
      sJ = cJ(4764);

    function nJ() {
      const [JJ, ZJ] = (0, eJ.useState)(!1);
      return (0, eJ.useLayoutEffect)((() => {
        let JJ = !0;
        return (0, sJ.f)().then((() => {
          JJ && ZJ(!0)
        })), () => {
          JJ = !1
        }
      }), []), JJ
    }
  },
  7652: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ
    });
    var eJ = cJ(45),
      sJ = cJ(31);

    function nJ(JJ, ZJ) {
      var cJ;
      const [nJ, WJ] = (0, eJ.useState)(null !== (cJ = sJ.k.getItem(JJ)) && void 0 !== cJ ? cJ : ZJ);
      return [nJ, ZJ => {
        sJ.k.setItem(JJ, ZJ), WJ(ZJ)
      }]
    }
  },
  35442: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => tJ,
      h: () => CJ
    });
    cJ(35444);
    var eJ = cJ(1116),
      sJ = cJ.n(eJ),
      nJ = cJ(45),
      WJ = cJ(35436);

    function PJ(JJ, ZJ) {
      return Math.max(1, Math.round(JJ * ZJ))
    }

    function xJ(JJ, ZJ) {
      const cJ = ZJ * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        eJ = function(JJ, ZJ) {
          if (JJ.lines) return PJ(JJ.lineThickness, ZJ) % 2;
          if (JJ.dot) return PJ(JJ.dotSize, ZJ) % 2;
          return FJ(JJ, ZJ) % 2
        }(JJ, ZJ),
        sJ = iJ(JJ.lineThickness * cJ, eJ),
        nJ = PJ(JJ.lineLength, cJ),
        WJ = Math.round(JJ.gap * cJ),
        xJ = JJ.outline > 0 ? PJ(JJ.outline, cJ) : 0,
        SJ = [];
      if (JJ.lines && (SJ.push({
          x: sJ + WJ,
          y: 0,
          w: nJ,
          h: sJ,
          arm: "right"
        }), SJ.push({
          x: -WJ - nJ,
          y: 0,
          w: nJ,
          h: sJ,
          arm: "left"
        }), SJ.push({
          x: 0,
          y: sJ + WJ,
          w: sJ,
          h: nJ,
          arm: "down"
        }), JJ.tStyle || SJ.push({
          x: 0,
          y: -WJ - nJ,
          w: sJ,
          h: nJ,
          arm: "up"
        }), 0 === WJ && SJ.push({
          x: 0,
          y: 0,
          w: sJ,
          h: sJ
        })), JJ.dot) {
        const ZJ = iJ(JJ.dotSize * cJ, eJ),
          nJ = JJ.lines && 0 === WJ && JJ.dotSize > JJ.lineThickness ? Math.max(ZJ, sJ + 2) : ZJ,
          PJ = (sJ - nJ) / 2;
        SJ.push({
          x: PJ,
          y: PJ,
          w: nJ,
          h: nJ
        })
      }
      const RJ = SJ.map((JJ => ({
        ...JJ,
        x: JJ.x - xJ,
        y: JJ.y - xJ,
        w: JJ.w + 2 * xJ,
        h: JJ.h + 2 * xJ
      })));
      let CJ = null,
        tJ = null;
      if (JJ.circle) {
        const ZJ = PJ(JJ.circleThickness, cJ),
          nJ = function(JJ, ZJ) {
            return JJ + (JJ % 2 === ZJ ? 0 : 1)
          }(FJ(JJ, cJ), eJ),
          WJ = (sJ - nJ) / 2;
        CJ = hJ(WJ, nJ, ZJ), xJ > 0 && (tJ = hJ(WJ - xJ, nJ + 2 * xJ, ZJ + 2 * xJ))
      }
      return {
        cell: sJ,
        fills: SJ,
        outlines: xJ > 0 ? RJ : [],
        ring: CJ,
        ringOutline: tJ
      }
    }

    function FJ(JJ, ZJ) {
      return Math.round(JJ.circleRadius * ZJ * 2 + PJ(JJ.circleThickness, ZJ))
    }

    function iJ(JJ, ZJ) {
      return Math.max(2 - ZJ, 2 * Math.round((JJ - ZJ) / 2) + ZJ)
    }

    function hJ(JJ, ZJ, cJ) {
      const eJ = 2 * cJ >= ZJ - 1;
      return {
        x: JJ,
        y: JJ,
        size: ZJ,
        border: Math.min(cJ, Math.floor(ZJ / 2)),
        filled: eJ
      }
    }
    var SJ = cJ(1317);
    const RJ = 1.4;

    function CJ(JJ, ZJ) {
      return JJ && ZJ ? `scale(${RJ})` : "scale(1)"
    }

    function tJ(JJ) {
      return "classic" === JJ.settings.style ? (0, SJ.jsx)(qJ, {
        ...JJ
      }) : (0, SJ.jsx)(EJ, {
        ...JJ
      })
    }
    const gJ = .125;

    function pJ(JJ, ZJ) {
      const cJ = {};
      if (JJ.color !== WJ.e.color && (cJ.color = (0, WJ.l)(JJ.color)), JJ.opacity !== WJ.e.opacity && (cJ.opacity = JJ.opacity / 100), JJ.outline !== WJ.e.outline || JJ.outlineColor !== WJ.e.outlineColor) {
        const ZJ = JJ.outline,
          eJ = (0, WJ.l)(JJ.outlineColor);
        cJ.textShadow = ZJ > 0 ? `-${ZJ}px 0 ${eJ}, 0 ${ZJ}px ${eJ}, ${ZJ}px 0 ${eJ}, 0 -${ZJ}px ${eJ}` : "none"
      }
      if (JJ.size !== WJ.e.size) {
        const eJ = JJ.size / 100;
        cJ.fontSize = ZJ ? `calc(max(1.3rem, 18px) * ${eJ})` : `calc(1.3rem * ${eJ})`, cJ.marginTop = `-${gJ}em`, cJ.transformOrigin = `50% calc(50% + ${gJ}em)`
      }
      return cJ
    }

    function qJ(JJ) {
      let {
        settings: ZJ,
        touch: cJ,
        inPreview: eJ,
        inEditor: nJ,
        pressed: WJ = !1,
        pressRef: PJ
      } = JJ;
      return (0, SJ.jsx)("div", {
        className: sJ()("Crosshair", {
          Touch: cJ,
          CrosshairInPreview: eJ,
          CrosshairInEditor: nJ || eJ
        }),
        ref: PJ,
        style: {
          transform: CJ(WJ, ZJ.growOnClick),
          ...pJ(ZJ, cJ)
        },
        children: "+"
      })
    }

    function jJ(JJ, ZJ) {
      return JJ / ZJ + "px"
    }

    function IJ(JJ, ZJ, cJ, eJ) {
      return {
        ...AJ(JJ, ZJ, cJ),
        width: jJ(JJ.w, cJ),
        height: jJ(JJ.h, cJ),
        background: eJ
      }
    }

    function wJ(JJ, ZJ, cJ) {
      return {
        left: jJ(JJ.x, ZJ),
        top: jJ(JJ.y, ZJ),
        width: jJ(JJ.size, ZJ),
        height: jJ(JJ.size, ZJ),
        borderWidth: jJ(JJ.border, ZJ),
        borderColor: cJ,
        background: JJ.filled ? cJ : void 0
      }
    }
    const LJ = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function AJ(JJ, ZJ, cJ) {
      const [eJ, sJ] = JJ.arm ? LJ[JJ.arm] : [0, 0], nJ = Math.round(ZJ * cJ);
      return {
        left: jJ(JJ.x + eJ * nJ, cJ),
        top: jJ(JJ.y + sJ * nJ, cJ)
      }
    }

    function bJ(JJ) {
      return JJ.arm ? {
        "data-arm": JJ.arm,
        "data-x": JJ.x,
        "data-y": JJ.y
      } : {}
    }

    function EJ(JJ) {
      let {
        settings: ZJ,
        inPreview: cJ,
        inEditor: eJ,
        pressed: PJ = !1,
        spread: FJ,
        spreadRef: iJ
      } = JJ;
      const hJ = (0, nJ.useRef)(null),
        {
          box: CJ,
          dpr: tJ
        } = function(JJ) {
          const [ZJ, cJ] = (0, nJ.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, nJ.useLayoutEffect)((() => {
            const ZJ = JJ.current;
            if (!ZJ) return;
            const eJ = () => {
              const JJ = ZJ.getBoundingClientRect(),
                eJ = window.devicePixelRatio || 1;
              cJ((ZJ => ZJ.dpr === eJ && ZJ.box.left === JJ.left && ZJ.box.top === JJ.top && ZJ.box.width === JJ.width && ZJ.box.height === JJ.height ? ZJ : {
                box: {
                  left: JJ.left,
                  top: JJ.top,
                  width: JJ.width,
                  height: JJ.height
                },
                dpr: eJ
              }))
            };
            eJ();
            const sJ = new ResizeObserver(eJ);
            return sJ.observe(ZJ), window.addEventListener("resize", eJ), window.addEventListener("scroll", eJ, !0), () => {
              sJ.disconnect(), window.removeEventListener("resize", eJ), window.removeEventListener("scroll", eJ, !0)
            }
          }), [JJ]), ZJ
        }(hJ),
        gJ = (0, nJ.useRef)(tJ);
      gJ.current = tJ;
      const pJ = xJ(ZJ, tJ, PJ && ZJ.growOnClick ? RJ : 1),
        qJ = function(JJ, ZJ, cJ) {
          const eJ = Math.round((JJ.left + JJ.width / 2) * cJ - ZJ / 2),
            sJ = Math.round((JJ.top + JJ.height / 2) * cJ - ZJ / 2);
          return {
            x: eJ / cJ - JJ.left,
            y: sJ / cJ - JJ.top
          }
        }(CJ, pJ.cell, tJ),
        jJ = (0, WJ.l)(ZJ.color),
        LJ = (0, WJ.l)(ZJ.outlineColor),
        EJ = (0, nJ.useRef)(0);
      (0, nJ.useLayoutEffect)((() => {
        if (iJ) return iJ.current = JJ => {
          var ZJ;
          EJ.current = JJ, null === (ZJ = hJ.current) || void 0 === ZJ || ZJ.querySelectorAll("[data-arm]").forEach((ZJ => {
            Object.assign(ZJ.style, AJ(function(JJ) {
              return {
                x: Number(JJ.dataset.x),
                y: Number(JJ.dataset.y),
                arm: JJ.dataset.arm
              }
            }(ZJ), JJ, gJ.current))
          }))
        }, () => {
          iJ.current = null
        }
      }), [iJ]);
      const HJ = null !== FJ && void 0 !== FJ ? FJ : EJ.current;
      return (0, SJ.jsx)("div", {
        ref: hJ,
        className: sJ()("CrosshairShapes", {
          CrosshairInPreview: cJ,
          CrosshairInEditor: eJ || cJ,
          CrosshairSpreads: void 0 !== iJ
        }),
        children: (0, SJ.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: qJ.x,
            top: qJ.y,
            opacity: ZJ.opacity / 100
          },
          children: (0, SJ.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [pJ.ringOutline && (0, SJ.jsx)("div", {
              className: "CrosshairRing",
              style: wJ(pJ.ringOutline, tJ, LJ)
            }), pJ.outlines.map(((JJ, ZJ) => (0, SJ.jsx)("div", {
              className: "CrosshairPart",
              ...bJ(JJ),
              style: IJ(JJ, HJ, tJ, LJ)
            }, `o${ZJ}`))), pJ.ring && (0, SJ.jsx)("div", {
              className: "CrosshairRing",
              style: wJ(pJ.ring, tJ, jJ)
            }), pJ.fills.map(((JJ, ZJ) => (0, SJ.jsx)("div", {
              className: "CrosshairPart",
              ...bJ(JJ),
              style: IJ(JJ, HJ, tJ, jJ)
            }, `f${ZJ}`)))]
          })
        })
      })
    }
  },
  35446: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => iJ,
      h: () => gJ,
      i: () => tJ
    });
    var eJ = cJ(35436);
    const sJ = "XH1-",
      nJ = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      WJ = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      PJ = ["color", "outlineColor"],
      xJ = 1 + 3 * PJ.length + WJ.length + 1,
      FJ = Math.ceil(8 * xJ / Math.log2(62)),
      iJ = sJ.length + FJ;

    function hJ(JJ) {
      let ZJ = 90;
      for (const cJ of JJ) ZJ = 31 * ZJ + cJ & 255;
      return ZJ
    }
    const SJ = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      RJ = BigInt(SJ.length);

    function CJ(JJ, ZJ) {
      let cJ = 0n;
      for (const sJ of JJ) {
        const JJ = SJ.indexOf(sJ);
        if (JJ < 0) return null;
        cJ = cJ * RJ + BigInt(JJ)
      }
      if (cJ >> BigInt(8 * ZJ) !== 0n) return null;
      const eJ = [];
      for (let sJ = 0; sJ < ZJ; sJ++) eJ.unshift(Number(0xffn & cJ)), cJ >>= 8n;
      return eJ
    }

    function tJ(JJ) {
      let ZJ = "shapes" === JJ.style ? 1 : 0;
      nJ.forEach(((cJ, eJ) => {
        JJ[cJ] && (ZJ |= 1 << eJ + 1)
      }));
      const cJ = [ZJ];
      for (const sJ of PJ) {
        const ZJ = (0, eJ.h)(sJ, JJ[sJ]);
        cJ.push(ZJ >> 16 & 255, ZJ >> 8 & 255, 255 & ZJ)
      }
      for (const sJ of WJ) {
        const {
          min: ZJ,
          step: nJ
        } = eJ.c[sJ];
        cJ.push(Math.round(((0, eJ.h)(sJ, JJ[sJ]) - ZJ) / nJ))
      }
      return cJ.push(hJ(cJ)), sJ + function(JJ, ZJ) {
        let cJ = 0n;
        for (const sJ of JJ) cJ = cJ << 8n | BigInt(sJ);
        let eJ = "";
        for (let sJ = 0; sJ < ZJ; sJ++) eJ = SJ[Number(cJ % RJ)] + eJ, cJ /= RJ;
        return eJ
      }(cJ, FJ)
    }

    function gJ(JJ) {
      for (const ZJ of JJ.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${FJ}})`, "gi"))) {
        const JJ = pJ(CJ(ZJ[1], xJ));
        if (JJ) return JJ
      }
      return null
    }

    function pJ(JJ) {
      if (!JJ || JJ.length !== xJ || hJ(JJ.slice(0, -1)) !== JJ[JJ.length - 1]) return null;
      const ZJ = JJ[0],
        cJ = {
          ...eJ.e,
          style: 1 & ZJ ? "shapes" : "classic"
        };
      nJ.forEach(((JJ, eJ) => {
        cJ[JJ] = 0 !== (ZJ & 1 << eJ + 1)
      }));
      let sJ = 1;
      for (const eJ of PJ) cJ[eJ] = JJ[sJ] << 16 | JJ[sJ + 1] << 8 | JJ[sJ + 2], sJ += 3;
      for (const nJ of WJ) {
        const {
          min: ZJ,
          step: WJ
        } = eJ.c[nJ];
        cJ[nJ] = (0, eJ.h)(nJ, ZJ + JJ[sJ] * WJ), sJ++
      }
      return cJ
    }
  },
  35436: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ,
      e: () => sJ,
      h: () => nJ,
      l: () => FJ,
      o: () => xJ,
      p: () => iJ,
      t: () => PJ,
      v: () => WJ
    });
    const eJ = {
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
      sJ = Object.freeze({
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

    function nJ(JJ, ZJ) {
      var cJ;
      const {
        min: nJ,
        max: WJ,
        step: PJ
      } = eJ[JJ];
      if (!Number.isFinite(ZJ)) return sJ[JJ];
      const xJ = (null !== (cJ = String(PJ).split(".")[1]) && void 0 !== cJ ? cJ : "").length,
        FJ = Number((Math.round(ZJ / PJ) * PJ).toFixed(xJ));
      return Math.min(WJ, Math.max(nJ, FJ))
    }

    function WJ(JJ, ZJ, cJ) {
      const eJ = "number" === typeof cJ ? nJ(ZJ, cJ) : cJ;
      return {
        ...JJ,
        [ZJ]: eJ
      }
    }

    function PJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(sJ).every((eJ => cJ.includes(eJ) || JJ[eJ] === ZJ[eJ]))
    }

    function xJ(JJ) {
      return PJ(JJ, sJ)
    }

    function FJ(JJ) {
      return `#${JJ.toString(16).padStart(6,"0")}`
    }

    function iJ(JJ) {
      const ZJ = /^#?([0-9a-f]{6})$/i.exec(JJ.trim());
      return ZJ ? parseInt(ZJ[1], 16) : null
    }
  },
  35454: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => hJ,
      g: () => SJ
    });
    var eJ = cJ(45),
      sJ = cJ(31),
      nJ = cJ(35446),
      WJ = cJ(35436);
    const PJ = "crosshairCode";
    let xJ = null;
    const FJ = new Set;

    function iJ() {
      if (null === xJ) {
        var JJ;
        const ZJ = sJ.k.getItem(PJ);
        xJ = null !== (JJ = "string" === typeof ZJ ? (0, nJ.h)(ZJ) : null) && void 0 !== JJ ? JJ : WJ.e
      }
      return xJ
    }

    function hJ(JJ) {
      xJ = JJ, (0, WJ.o)(JJ) ? sJ.k.removeItem(PJ) : sJ.k.setItem(PJ, (0, nJ.i)(JJ));
      for (const ZJ of FJ) ZJ()
    }

    function SJ() {
      const [JJ, ZJ] = (0, eJ.useState)(iJ);
      return (0, eJ.useEffect)((() => {
        const JJ = () => {
          ZJ(iJ())
        };
        return JJ(), cJ = JJ, FJ.add(cJ), () => {
          FJ.delete(cJ)
        };
        var cJ
      }), []), JJ
    }
  },
  35492: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ,
      g: () => WJ,
      i: () => nJ
    });
    var eJ = cJ(45);
    const sJ = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(JJ) {
        var ZJ;
        return null !== (ZJ = this.inFlight.get(JJ)) && void 0 !== ZJ ? ZJ : 0
      }
      setInFlight(JJ, ZJ) {
        this.getInFlight(JJ) !== ZJ && (this.inFlight.set(JJ, ZJ), this.notify())
      }
      subscribe(JJ) {
        return this.listeners.add(JJ), () => {
          this.listeners.delete(JJ)
        }
      }
      getLanding(JJ) {
        var ZJ, cJ;
        return null !== (ZJ = null === (cJ = this.landings.get(JJ)) || void 0 === cJ ? void 0 : cJ.at(-1)) && void 0 !== ZJ ? ZJ : null
      }
      hasLanding(JJ, ZJ) {
        var cJ, eJ;
        return null !== (cJ = null === (eJ = this.landings.get(JJ)) || void 0 === eJ ? void 0 : eJ.includes(ZJ)) && void 0 !== cJ && cJ
      }
      addLanding(JJ, ZJ) {
        var cJ;
        const eJ = null !== (cJ = this.landings.get(JJ)) && void 0 !== cJ ? cJ : [];
        return this.landings.set(JJ, [...eJ, ZJ]), this.notify(), () => {
          this.landings.set(JJ, this.landings.get(JJ).filter((JJ => JJ !== ZJ))), this.notify()
        }
      }
      notify() {
        for (const JJ of this.listeners) JJ()
      }
    };

    function nJ(JJ, ZJ) {
      const [cJ, nJ] = (0, eJ.useState)((() => sJ.getInFlight(JJ)));
      return (0, eJ.useLayoutEffect)((() => {
        const ZJ = () => {
          nJ(sJ.getInFlight(JJ))
        };
        return ZJ(), sJ.subscribe(ZJ)
      }), [JJ]), Math.max(0, ZJ - cJ)
    }

    function WJ(JJ, ZJ) {
      let cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, eJ.useLayoutEffect)((() => {
        if (cJ) return sJ.addLanding(JJ, ZJ.current)
      }), [JJ, ZJ, cJ])
    }
  },
  35379: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ,
      d: () => eJ
    });
    const eJ = "image/jpeg",
      sJ = "jpg"
  },
  35385: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => xJ,
      i: () => FJ,
      j: () => iJ
    });
    var eJ = cJ(1813),
      sJ = cJ(4517),
      nJ = cJ(80),
      WJ = cJ(1892),
      PJ = cJ(35379);

    function xJ() {
      return !(0, nJ.isMobileApp)() || eJ.e.supports("photos")
    }
    async function FJ(JJ) {
      var ZJ, cJ;
      if ((0, nJ.isMobileApp)()) {
        const {
          saved: ZJ
        } = await eJ.e.request("photos.save", {
          data: await (0, sJ.f)(JJ),
          mimeType: PJ.d
        });
        return ZJ ? "saved" : "denied"
      }
      return (0, nJ.isIOS)() && null !== (ZJ = (cJ = navigator).canShare) && void 0 !== ZJ && ZJ.call(cJ, {
        files: [JJ]
      }) ? iJ(JJ) : ((0, WJ.b)(JJ, JJ.name), "saved")
    }
    async function iJ(JJ) {
      try {
        return await navigator.share({
          files: [JJ]
        }), "shared"
      } catch (ZJ) {
        if (ZJ instanceof DOMException && "AbortError" === ZJ.name) return "QJ";
        if (ZJ instanceof DOMException && "NotAllowedError" === ZJ.name) return "needsTap";
        throw ZJ
      }
    }
  },
  35373: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => CJ,
      f: () => tJ,
      i: () => gJ,
      j: () => pJ
    });
    var eJ = cJ(16),
      sJ = cJ(35347),
      nJ = cJ(1748),
      WJ = cJ(35376);
    const PJ = 64,
      xJ = 8;
    async function FJ(JJ) {
      try {
        const ZJ = await createImageBitmap(JJ, {
          resizeWidth: PJ,
          resizeHeight: PJ,
          resizeQuality: "high"
        });
        try {
          const JJ = document.createElement("canvas");
          JJ.width = PJ, JJ.height = PJ;
          const cJ = JJ.getContext("2d", {
            willReadFrequently: !0
          });
          return cJ.drawImage(ZJ, 0, 0, PJ, PJ),
            function(JJ) {
              for (let ZJ = 0; ZJ < JJ.length; ZJ += 4)
                if (JJ[ZJ] > xJ || JJ[ZJ + 1] > xJ || JJ[ZJ + 2] > xJ) return !1;
              return !0
            }(cJ.getImageData(0, 0, PJ, PJ).data)
        } finally {
          ZJ.close()
        }
      } catch (ZJ) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", ZJ), !1
      }
    }
    var iJ = cJ(35379);
    const hJ = 8294400,
      SJ = .92,
      RJ = 3;
    class CJ extends Error {
      constructor(JJ) {
        super(`The photo came out blank ${JJ} times`), this.name = "BlankPhotoError"
      }
    }

    function tJ() {
      (0, nJ.f)(), eJ.d.set({
        screenshotMode: !0
      })
    }

    function gJ() {
      eJ.d.set({
        screenshotMode: !1
      })
    }
    async function pJ() {
      const JJ = performance.now(),
        ZJ = await async function(JJ, ZJ) {
          let cJ = 0;
          for (; cJ < RJ;) {
            let sJ;
            try {
              sJ = await JJ()
            } catch (eJ) {
              if (0 === cJ) throw eJ;
              return {
                outcome: "failed",
                error: eJ,
                blanks: cJ
              }
            }
            if (!await ZJ(sJ)) return {
              outcome: "saved",
              blob: sJ,
              blanks: cJ
            };
            cJ++
          }
          return {
            outcome: "refused",
            blanks: cJ
          }
        }((async () => {
          const {
            width: JJ,
            height: ZJ,
            scale: cJ
          } = function(JJ, ZJ, cJ) {
            const eJ = Math.max(1, JJ),
              sJ = Math.max(1, ZJ),
              nJ = Math.min(Math.max(1, cJ), Math.sqrt(hJ / (eJ * sJ)));
            return {
              width: Math.round(eJ * nJ),
              height: Math.round(sJ * nJ),
              scale: nJ
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await sJ.devTools.capturePhoto(JJ, ZJ, {
            scale: cJ,
            type: iJ.d,
            quality: SJ
          })).blob
        }), FJ);
      if (ZJ.blanks > 0) {
        const eJ = (0, WJ.d)();
        cJ.e(310).then((() => cJ(43037))).then((cJ => {
          let {
            reportBlankPhoto: sJ
          } = cJ;
          sJ(ZJ.blanks, ZJ.outcome, JJ, eJ)
        })).catch((JJ => {
          console.warn("Screenshot mode: couldn't report a blank photo", JJ)
        }))
      }
      switch (ZJ.outcome) {
        case "saved":
          return new File([ZJ.blob], function(JJ) {
            const ZJ = JJ => String(JJ).padStart(2, "0"),
              cJ = `${JJ.getFullYear()}${ZJ(JJ.getMonth()+1)}${ZJ(JJ.getDate())}`,
              eJ = `${ZJ(JJ.getHours())}${ZJ(JJ.getMinutes())}${ZJ(JJ.getSeconds())}`;
            return `bloxd-${cJ}-${eJ}.${iJ.c}`
          }(new Date), {
            type: iJ.d
          });
        case "refused":
          throw new CJ(ZJ.blanks);
        case "failed":
          throw ZJ.error
      }
    }
  },
  35427: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ,
      h: () => sJ
    });
    var eJ = cJ(16);

    function sJ(JJ, ZJ) {
      return JJ && !ZJ
    }

    function nJ() {
      return sJ(eJ.d.get("isTouchScreen"), eJ.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  5576: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => WJ,
      f: () => nJ,
      g: () => sJ
    });
    let eJ = null;

    function sJ(JJ) {
      eJ = JJ
    }

    function nJ() {
      return eJ
    }

    function WJ(JJ) {
      return "bloxd" === JJ.site && !JJ.isMobileApp && !JJ.isTouchScreen
    }
  },
  35354: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ
    });
    const eJ = new Set(["chunkBorders"])
  },
  35347: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      ALL_DEV_TOOLS: () => WJ,
      coreDevTools: () => FJ,
      devTools: () => xJ
    });
    var eJ = cJ(676),
      sJ = cJ(1332),
      nJ = cJ(35354);
    const WJ = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function PJ() {
      const {
        noaDevTools: JJ
      } = await cJ.e(270).then((() => cJ(43033)));
      return JJ
    }
    const xJ = new class {
        constructor() {
          this.loadHost = PJ, this.tools = WJ
        }
        setHost(JJ) {
          this.tools = null === JJ ? WJ : JJ.tools, this.loadHost = null === JJ ? PJ : async () => JJ
        }
        supports(JJ) {
          return this.tools.has(JJ)
        }
        async downloadScene(JJ, ZJ) {
          const cJ = await this.loadHost();
          await cJ.downloadScene(JJ, ZJ)
        }
        async setAmbientLightIntensity(JJ) {
          const ZJ = await this.loadHost();
          await ZJ.setAmbientLightIntensity(JJ)
        }
        async capturePhoto(JJ, ZJ, cJ) {
          return (await this.loadHost()).capturePhoto(JJ, ZJ, cJ)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      FJ = {
        tools: nJ.e,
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
    eJ.E && xJ.setHost(FJ), (0, sJ.E)((() => {
      xJ.setHost(FJ)
    }))
  },
  35516: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => PJ,
      d: () => sJ,
      h: () => hJ
    });
    var eJ = cJ(1660);

    function sJ(JJ) {
      var ZJ;
      return {
        ...PJ.store,
        yaw: PJ.store.yaw + (null !== (ZJ = eJ.d[JJ].previewYaw) && void 0 !== ZJ ? ZJ : 0)
      }
    }
    const nJ = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      WJ = {
        ...nJ,
        radius: 33,
        target: [0, 3.9, 0]
      },
      PJ = {
        player: nJ,
        store: WJ,
        showcase: {
          ...WJ,
          target: [0, 1.9, 0]
        }
      };

    function xJ(JJ, ZJ) {
      JJ instanceof Promise ? JJ.then(ZJ).catch((JJ => {
        console.error("Couldn't open the preview", JJ)
      })) : ZJ(JJ)
    }
    class FJ {
      constructor(JJ) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, xJ(JJ, (JJ => {
          this.closed ? JJ.close() : (this.opened = JJ, null !== this.size && JJ.resize(this.size.width, this.size.height), null !== this.view && JJ.show(this.view))
        }))
      }
      show(JJ) {
        var ZJ;
        this.view = JJ, null === (ZJ = this.opened) || void 0 === ZJ || ZJ.show(JJ)
      }
      resize(JJ, ZJ) {
        var cJ;
        this.size = {
          width: JJ,
          height: ZJ
        }, null === (cJ = this.opened) || void 0 === cJ || cJ.resize(JJ, ZJ)
      }
      close() {
        var JJ;
        this.closed = !0, null === (JJ = this.opened) || void 0 === JJ || JJ.close(), this.opened = null
      }
    }
    class iJ {
      constructor(JJ) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(JJ).then((JJ => JJ.ready)), xJ(JJ, (JJ => {
          this.closed ? JJ.close() : (this.opened = JJ, null !== this.size && JJ.resize(this.size.width, this.size.height))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var JJ, ZJ;
        return null !== (JJ = null === (ZJ = this.opened) || void 0 === ZJ ? void 0 : ZJ.isReady()) && void 0 !== JJ && JJ
      }
      setCosmetic(JJ, ZJ) {
        var cJ;
        null === (cJ = this.opened) || void 0 === cJ || cJ.setCosmetic(JJ, ZJ)
      }
      setNametag(JJ) {
        var ZJ;
        null === (ZJ = this.opened) || void 0 === ZJ || ZJ.setNametag(JJ)
      }
      playEmote(JJ) {
        var ZJ;
        null === (ZJ = this.opened) || void 0 === ZJ || ZJ.playEmote(JJ)
      }
      setOrbit(JJ) {
        var ZJ;
        null === (ZJ = this.opened) || void 0 === ZJ || ZJ.setOrbit(JJ)
      }
      resetCamera() {
        var JJ;
        null === (JJ = this.opened) || void 0 === JJ || JJ.resetCamera()
      }
      async untilDrawn(JJ) {
        var ZJ;
        await this.ready, await (null === (ZJ = this.opened) || void 0 === ZJ ? void 0 : ZJ.untilDrawn(JJ))
      }
      resize(JJ, ZJ) {
        var cJ;
        this.size = {
          width: JJ,
          height: ZJ
        }, null === (cJ = this.opened) || void 0 === cJ || cJ.resize(JJ, ZJ)
      }
      close() {
        var JJ;
        this.closed = !0, null === (JJ = this.opened) || void 0 === JJ || JJ.close(), this.opened = null
      }
    }
    const hJ = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(JJ) {
        this.host = JJ
      }
      setDefaultHost(JJ) {
        this.makeDefault = JJ
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(JJ) {
        return new FJ(this.current().openMob(JJ))
      }
      openPet(JJ) {
        return new FJ(this.current().openPet(JJ))
      }
      openMobLineup(JJ) {
        return new FJ(this.current().openMobLineup(JJ))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(JJ, ZJ) {
        return new iJ(this.current().openCharacter(JJ, ZJ))
      }
    }
  },
  35509: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ.b,
      e: () => eJ.d,
      f: () => eJ.h
    });
    var eJ = cJ(35516);
    class sJ {
      constructor(JJ) {
        this.load = JJ, this.loaded = null, this.loading = null
      }
      run(JJ) {
        return null !== this.loaded ? JJ(this.loaded) : (this.loading ??= this.load().then((JJ => (this.loaded = JJ, JJ)), (JJ => {
          throw this.loading = null, JJ
        })), this.loading.then(JJ))
      }
    }
    class nJ {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new sJ((() => Promise.all([cJ.e(85), cJ.e(265), cJ.e(264), cJ.e(290), cJ.e(113), cJ.e(291), cJ.e(89), cJ.e(86), cJ.e(288), cJ.e(87), cJ.e(88), cJ.e(298), cJ.e(292), cJ.e(297), cJ.e(295), cJ.e(287), cJ.e(312), cJ.e(261), cJ.e(279), cJ.e(293), cJ.e(296), cJ.e(91), cJ.e(253), cJ.e(267), cJ.e(112), cJ.e(124), cJ.e(258), cJ.e(142), cJ.e(90), cJ.e(122), cJ.e(311)]).then((() => cJ(43051))))), this.characterScene = new sJ((() => Promise.all([cJ.e(85), cJ.e(265), cJ.e(264), cJ.e(290), cJ.e(113), cJ.e(291), cJ.e(89), cJ.e(86), cJ.e(288), cJ.e(87), cJ.e(88), cJ.e(298), cJ.e(292), cJ.e(297), cJ.e(295), cJ.e(287), cJ.e(312), cJ.e(177), cJ.e(261), cJ.e(279), cJ.e(293), cJ.e(296), cJ.e(91), cJ.e(225), cJ.e(253), cJ.e(267), cJ.e(112), cJ.e(124), cJ.e(258), cJ.e(142), cJ.e(90), cJ.e(122), cJ.e(280), cJ.e(184)]).then((() => cJ(43166)))))
      }
      openMob(JJ) {
        return this.mobScene.run((ZJ => ZJ.openMobPreview(JJ)))
      }
      openPet(JJ) {
        return this.mobScene.run((ZJ => ZJ.openPetPreview(JJ)))
      }
      openMobLineup(JJ) {
        return this.mobScene.run((ZJ => ZJ.openMobLineupPreview(JJ)))
      }
      openCharacter(JJ, ZJ) {
        return this.characterScene.run((cJ => cJ.openCharacterPreview(JJ, ZJ)))
      }
    }
    eJ.h.setDefaultHost((() => new nJ))
  },
  7729: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ,
      f: () => nJ
    });
    var eJ = cJ(31);
    const sJ = "shaderPack";
    async function nJ() {
      var JJ;
      let ZJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (JJ = await eJ.h.getItem(sJ, ZJ)) && void 0 !== JJ ? JJ : null
    }
  },
  35394: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ) {
      return JJ && !ZJ
    }
    cJ.d(ZJ, {
      e: () => eJ
    })
  },
  35413: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ
    });
    var eJ = cJ(1334);

    function sJ() {
      var JJ, ZJ;
      return null !== (JJ = null === (ZJ = screen.orientation) || void 0 === ZJ ? void 0 : ZJ.type) && void 0 !== JJ ? JJ : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const nJ = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && sJ() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = sJ(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, eJ.ft)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const JJ of this.resizers) JJ()
          }
        }), 1e3)
      }
      heldSizer(JJ) {
        let ZJ = !1;
        return () => {
          if (ZJ && this.isHeld()) return null;
          const cJ = JJ();
          return ZJ ||= null !== cJ, cJ
        }
      }
      onRelease(JJ) {
        return this.resizers.add(JJ), () => {
          this.resizers.delete(JJ)
        }
      }
    }
  },
  35363: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => qJ,
      i: () => FJ,
      l: () => tJ,
      o: () => CJ
    });
    var eJ = cJ(150),
      sJ = cJ(1297),
      nJ = cJ(1215),
      WJ = cJ(1140),
      PJ = cJ(1877);
    const xJ = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function FJ(JJ) {
      return xJ[JJ]
    }

    function iJ(JJ) {
      return (0, PJ.c)(JJ) ? "outdated" : JJ instanceof eJ.b ? 429 === JJ.httpCode ? "busy" : "server" : "offline"
    }

    function hJ(JJ, ZJ, cJ) {
      return (0, WJ.postJsonWithMetricsCookiesAndJsonResponse)(`${nJ.clientSideServerUrls.indexUrl}${ZJ}`, cJ, {
        retries: 3
      }, JJ.getMetricsCookies()).catch((JJ => (console.error("Bad response from the server when trying to change name:", ZJ, JJ), {
        outcome: "failed",
        failure: iJ(JJ)
      })))
    }

    function SJ(JJ) {
      return "outcome" in JJ && "failed" === JJ.outcome
    }

    function RJ(JJ) {
      return console.error("Error when trying to get with new name from DB", JJ), {
        outcome: "refused",
        message: JJ
      }
    }
    async function CJ(JJ) {
      const ZJ = await hJ(JJ, "/index/name/random", {});
      return SJ(ZJ) ? ZJ : "err" in ZJ ? RJ(ZJ.err) : (JJ.setPlayerName(ZJ.name), {
        outcome: "changed",
        name: ZJ.name
      })
    }
    async function tJ(JJ, ZJ) {
      const cJ = await hJ(JJ, "/index/name/update", {
        name: ZJ
      });
      return SJ(cJ) ? cJ : "err" in cJ ? RJ(cJ.err) : cJ.nameExists ? {
        outcome: "taken"
      } : (JJ.setPlayerName(ZJ), {
        outcome: "changed",
        name: ZJ
      })
    }

    function gJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const eJ = 1 === ZJ ? 1 : 10 ** (ZJ - 1),
        nJ = String(eJ + Math.floor(cJ() * (10 ** ZJ - eJ)));
      return `${JJ.slice(0,sJ.l-ZJ)}${nJ}`
    }
    const pJ = [1, 2, 3, 4];
    async function qJ(JJ, ZJ) {
      const cJ = await tJ(JJ, ZJ);
      if ("taken" !== cJ.outcome) return cJ;
      for (const eJ of pJ) {
        const cJ = gJ(ZJ, eJ),
          sJ = await tJ(JJ, cJ);
        if ("taken" !== sJ.outcome) return sJ
      }
      return {
        outcome: "taken"
      }
    }
  },
  35376: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ,
      g: () => sJ
    });
    let eJ = null;

    function sJ() {
      eJ = performance.now()
    }

    function nJ() {
      return eJ
    }
  },
  35397: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => PJ,
      f: () => xJ
    });
    var eJ = cJ(16);
    const sJ = 24,
      nJ = "farNametags",
      WJ = 1e5;

    function PJ() {
      var JJ;
      return null === (JJ = eJ.d.get("showDistantNametags")) || void 0 === JJ || JJ
    }

    function xJ() {
      var JJ;
      return null !== (JJ = function() {
        const JJ = new URLSearchParams(window.location.search).get(nJ),
          ZJ = null === JJ || "" === JJ ? NaN : Number(JJ);
        return Number.isFinite(ZJ) && ZJ >= 0 ? Math.min(ZJ, WJ) : null
      }()) && void 0 !== JJ ? JJ : PJ() ? 0 : sJ
    }
  },
  35499: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ,
      d: () => iJ
    });
    const eJ = .01,
      sJ = .08,
      nJ = .01,
      WJ = 5,
      PJ = 100,
      xJ = 40,
      FJ = 800;

    function iJ(JJ) {
      const {
        canvas: ZJ
      } = JJ;
      let cJ = null;
      const iJ = JJ => {
          var eJ;
          cJ = {
            pointer: JJ.pointerId,
            x: JJ.clientX,
            y: JJ.clientY
          }, null === (eJ = ZJ.setPointerCapture) || void 0 === eJ || eJ.call(ZJ, JJ.pointerId)
        },
        hJ = ZJ => {
          var sJ;
          const WJ = JJ.orbit;
          if ((null === (sJ = cJ) || void 0 === sJ ? void 0 : sJ.pointer) !== ZJ.pointerId || null === WJ) return;
          const PJ = ZJ.clientX - cJ.x,
            xJ = ZJ.clientY - cJ.y;
          cJ = {
            ...cJ,
            x: ZJ.clientX,
            y: ZJ.clientY
          }, JJ.setOrbit({
            alpha: WJ.alpha - PJ * eJ,
            beta: Math.min(Math.PI - nJ, Math.max(nJ, WJ.beta - xJ * eJ)),
            radius: WJ.radius
          })
        },
        SJ = JJ => {
          var ZJ;
          (null === (ZJ = cJ) || void 0 === ZJ ? void 0 : ZJ.pointer) === JJ.pointerId && (cJ = null)
        },
        RJ = ZJ => {
          const cJ = JJ.orbit;
          if (null === cJ) return;
          ZJ.preventDefault();
          const eJ = ZJ.deltaY * (ZJ.deltaMode === WheelEvent.DOM_DELTA_LINE ? xJ : ZJ.deltaMode === WheelEvent.DOM_DELTA_PAGE ? FJ : 1),
            nJ = Math.min(PJ, Math.max(WJ, cJ.radius + eJ * sJ));
          JJ.setOrbit({
            ...cJ,
            radius: nJ
          })
        };
      return ZJ.style.touchAction = "none", ZJ.addEventListener("pointerdown", iJ), ZJ.addEventListener("pointermove", hJ), ZJ.addEventListener("pointerup", SJ), ZJ.addEventListener("pointercancel", SJ), ZJ.addEventListener("wheel", RJ, {
        passive: !1
      }), () => {
        ZJ.removeEventListener("pointerdown", iJ), ZJ.removeEventListener("pointermove", hJ), ZJ.removeEventListener("pointerup", SJ), ZJ.removeEventListener("pointercancel", SJ), ZJ.removeEventListener("wheel", RJ)
      }
    }
  },
  35421: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => FJ,
      f: () => hJ,
      h: () => iJ
    });
    var eJ = cJ(280),
      sJ = cJ(80),
      nJ = cJ(110),
      WJ = cJ(107),
      PJ = cJ(667);
    const xJ = new Set(["mali_bifrost"]);

    function FJ() {
      if (PJ.i) return;
      const JJ = (0, sJ.pageOperatingSystem)();
      if ("android" !== JJ && "windows" !== JJ || (0, PJ.e)("webgl_default")) return;
      if ("windows" === JJ) return JJ => "qualcomm" === (0, sJ.normaliseGpuVendor)((0, WJ.c)(JJ).vendor);
      const ZJ = (0, nJ.o)(),
        cJ = null === ZJ ? (0, eJ.u)() : (0, eJ.k)(ZJ.vendor, ZJ.renderer);
      return null !== cJ && xJ.has(cJ) ? JJ => (0, eJ.p)((0, WJ.c)(JJ).vendor, cJ) : void 0
    }

    function iJ(JJ, ZJ) {
      return JJ ? () => !0 : ZJ()
    }
    async function hJ(JJ) {
      try {
        const ZJ = iJ(JJ, FJ),
          cJ = navigator.gpu;
        if (void 0 === ZJ || void 0 === cJ) return !1;
        const eJ = await (0, WJ.q)(cJ, {
          seed: !1,
          compatibility: ZJ
        });
        return "string" !== typeof eJ && eJ.compatibility && !(0, WJ.i)(eJ.adapter)
      } catch (ZJ) {
        return console.error("WebGPU compatibility-mode adapter request failed.", ZJ), !1
      }
    }
  },
  35497: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ,
      g: () => WJ
    });
    const eJ = [{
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

    function sJ(JJ) {
      let ZJ, cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof JJ) {
        if (!Number.isFinite(JJ)) return "0";
        if (Math.abs(JJ) < 100) {
          const ZJ = JJ < 0 ? "-" : "",
            cJ = Math.abs(JJ);
          return cJ >= 10 ? `${ZJ}${cJ.toFixed(1).replace(/\.0$/,"")}` : `${ZJ}${cJ.toFixed(2).replace(/\.?0+$/,"")}`
        }
        ZJ = BigInt(Math.floor(JJ))
      } else ZJ = JJ;
      const sJ = ZJ < 0n ? -ZJ : ZJ,
        nJ = ZJ < 0n ? "-" : "",
        WJ = sJ.toString();
      if (WJ.length <= cJ) return `${nJ}${WJ}`;
      const PJ = 3 * Math.floor((WJ.length - 1) / 3);
      if (PJ < 3) return `${nJ}${WJ}`;
      if (PJ > 3 * eJ.length) {
        const JJ = WJ[0],
          ZJ = WJ.slice(1, 3).replace(/0+$/, "");
        return `${nJ}${ZJ?`${JJ}.${ZJ}`:JJ}e${WJ.length-1}`
      }
      const {
        threshold: xJ,
        suffix: FJ
      } = eJ[eJ.length - PJ / 3], iJ = sJ / xJ, hJ = Number(1000n * (sJ % xJ) / xJ), SJ = Number(iJ) + hJ / 1e3;
      let RJ;
      return RJ = SJ >= 100 ? Math.floor(SJ).toString() : SJ >= 10 ? SJ.toFixed(1).replace(/\.0$/, "") : SJ.toFixed(2).replace(/\.?0+$/, ""), `${nJ}${RJ}${FJ}`
    }
    const nJ = eJ.map((JJ => {
      let {
        threshold: ZJ,
        suffix: cJ
      } = JJ;
      return {
        threshold: Number(ZJ),
        suffix: cJ
      }
    })).filter((JJ => {
      let {
        threshold: ZJ
      } = JJ;
      return Number.isFinite(ZJ)
    }));

    function WJ(JJ) {
      const ZJ = Math.abs(JJ),
        cJ = JJ < 0 ? "-" : "";
      for (const {
          threshold: eJ,
          suffix: sJ
        }
        of nJ)
        if (ZJ >= eJ) {
          const JJ = ZJ / eJ;
          if (JJ >= 1e3) return `${cJ}${ZJ.toExponential(2).replace("e+","e")}`;
          let nJ;
          return nJ = JJ >= 100 ? Math.floor(JJ).toString() : JJ >= 10 ? JJ.toFixed(1).replace(/\.0$/, "") : JJ.toFixed(2).replace(/\.?0+$/, ""), `${cJ}${nJ}${sJ}`
        } return `${cJ}${ZJ}`
    }
  },
  35470: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => iJ,
      g: () => SJ,
      i: () => hJ,
      l: () => WJ,
      p: () => FJ,
      r: () => xJ
    });
    var eJ = cJ(378);
    const sJ = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      nJ = {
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

    function WJ(JJ) {
      var ZJ;
      return null !== (ZJ = nJ[JJ]) && void 0 !== ZJ ? ZJ : {
        translationKey: ""
      }
    }
    const PJ = {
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

    function xJ(JJ) {
      return sJ.includes(JJ)
    }

    function FJ(JJ) {
      var ZJ;
      return !0 === (null === JJ || void 0 === JJ || null === (ZJ = JJ.customAttributes) || void 0 === ZJ ? void 0 : ZJ.cannotEnchant)
    }

    function iJ(JJ, ZJ) {
      const {
        max: cJ
      } = PJ[JJ].at(-1);
      return ZJ <= cJ
    }

    function hJ(JJ) {
      const ZJ = Math.sin(JJ / 80),
        cJ = JJ => {
          if (JJ <= 0) return 0;
          if (JJ > 1) return 1;
          let ZJ = 0;
          const cJ = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let eJ = 0; eJ < cJ.length; eJ++) {
            ZJ += (eJ % 2 === 0 ? 1 : -1) * cJ[eJ] * Math.pow(JJ, 2 + eJ) / (2 + eJ)
          }
          return 72 * ZJ
        },
        eJ = .3 - .78 * ZJ,
        sJ = .5 - .78 * ZJ,
        nJ = .6 - .7 * ZJ,
        WJ = .8 - .6 * ZJ;
      let PJ = cJ(eJ),
        xJ = cJ(sJ) - PJ,
        FJ = cJ(nJ) - xJ - PJ,
        iJ = cJ(WJ) - FJ - xJ - PJ;
      eJ < .041 && (xJ /= 1 - PJ, FJ /= 1 - PJ, iJ /= 1 - PJ, PJ = 0), sJ < .041 && (PJ /= 1 - xJ, FJ /= 1 - xJ, iJ /= 1 - xJ, xJ = 0), nJ < .041 && (PJ /= 1 - FJ, xJ /= 1 - FJ, iJ /= 1 - FJ, FJ = 0), WJ < .041 && (PJ /= 1 - iJ, xJ /= 1 - iJ, FJ /= 1 - iJ, iJ = 0);
      return {
        commonProb: PJ,
        uncommonProb: xJ,
        rareProb: FJ,
        epicProb: iJ,
        legendaryProb: 1 - (iJ + FJ + xJ + PJ)
      }
    }

    function SJ(JJ, ZJ) {
      const {
        min: cJ,
        max: sJ
      } = PJ[JJ][ZJ], nJ = eJ.e.sampleUniformIntDistribution(cJ, sJ, "includeMax");
      return {
        ...hJ(nJ),
        level: nJ
      }
    }
  },
  35444: () => {},
  35530: () => {},
  13960: JJ => {
    JJ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAaUlEQVR4AWyOQQ6AIAwECwGNr/HkYzz4Hy9+WEkq01BDDCRDy3ZbGo9rU2c/V+1Bj9JOeW7RokaTBO0zpDxJXmYJKXjdohlwOqbWi4YaJFIgcYEIaGAT+JvHCDNQ8El9ziQz/BdzE00vAAAA//+cTXaSAAAABklEQVQDAHI9N5g1NM74AAAAAElFTkSuQmCC"
  },
  15107: JJ => {
    JJ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAGBJREFUGJVNjjEOxEAIA+dW22Rpk2+nSndPZFtMewU6FBdIjJHx536+ABARUl7XCbjvyV9mJqX7BtY6RkS0t9bRc0op5ZuaGTAqtPZCpfG+AqSs8FFlulh7s6j7rh9d9wclFjd0V4Z2HAAAAABJRU5ErkJggg=="
  },
  16617: JJ => {
    JJ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAbUlEQVR4nESOSwqAMAxEow0pive/gIcTBBdSsZh+NG20DlnkM8MLhnXuzHSnAwBaI8LIV2RXOiIkaGfMKfXGyByZparbyQZpGNUV/KaHGrWowZKVgSx8Qr8vzdXgAkYFCIn9mZP7E8pQ1Q9fzAMAAP//PTNTFgAAAAZJREFUAwAk1D9dXrbJngAAAABJRU5ErkJggg=="
  },
  17137: JJ => {
    JJ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAE1JREFUGJVNjsEOwDAIQp/GZv3/j+xx5zVbsh0wZFxEImCsc88RRwHsB5OaI8SA636hjwosNXSUWuRTphxp5iahHX+pozQs+Yt0rU1SPg0CIfgDMgomAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);