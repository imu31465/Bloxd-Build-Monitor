export const id = 93;
export const ids = [93];
export const modules = {
  35690: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      EverythingMenu: () => Uc
    });
    var oC = lC(81),
      aC = lC(1214),
      PC = lC.n(aC),
      AC = lC(1312),
      KC = lC(1581),
      LC = lC(2384),
      vC = lC(1700),
      bC = lC(1223),
      cC = lC(1431);

    function hC(CC) {
      return !!CC.iconElement || !!CC.faIcon
    }

    function kC(CC) {
      var DC;
      let {
        items: lC,
        link: oC,
        onClick: aC,
        selectedItemId: kC,
        className: QC,
        padStartsOnTab: rC = !0
      } = CC;
      const {
        t: yC
      } = (0, AC.E)(), iC = (0, bC.g)(), XC = [];
      for (const PC of lC) {
        var RC;
        const CC = XC[XC.length - 1];
        var EC;
        if (CC && CC.title === (null !== (RC = PC.section) && void 0 !== RC ? RC : null)) CC.items.push(PC);
        else XC.push({
          title: null !== (EC = PC.section) && void 0 !== EC ? EC : null,
          items: [PC]
        })
      }
      const xC = iC && lC.every(hC);
      return (0, cC.jsxs)("div", {
        className: PC()("MenuSideBarBody", QC),
        "data-pad-tabs": "2",
        children: [XC.map(((CC, DC) => {
          var lC;
          return (0, cC.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [CC.title && (0, cC.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: yC(CC.title)
            }), CC.items.map((CC => {
              var DC;
              const lC = hC(CC);
              return (0, cC.jsxs)("div", {
                "data-pad-tab": !0,
                "data-pad-selected": kC === CC.id ? "true" : void 0,
                "data-pad-default-focus": rC && kC === CC.id || void 0,
                className: PC()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: kC === CC.id
                }),
                onClick: () => {
                  aC(CC.id)
                },
                children: [lC && (0, cC.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (DC = CC.iconElement) && void 0 !== DC ? DC : (0, cC.jsx)(KC.b, {
                    name: CC.faIcon
                  })
                }), (!iC || !lC) && (0, cC.jsx)("div", {
                  children: yC(CC.title)
                }), CC.redDot && (0, cC.jsx)(LC.d, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, CC.id)
            }))]
          }, null !== (lC = CC.title) && void 0 !== lC ? lC : DC)
        })), oC && (0, cC.jsxs)("div", {
          ...(0, vC.V)(),
          "data-pad-destructive": null === (DC = oC.padDestructive) || void 0 === DC || DC || void 0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": xC ? yC(oC.title) : void 0,
          title: xC ? yC(oC.title) : void 0,
          onClick: oC.onClick,
          children: [(0, cC.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, cC.jsx)(KC.b, {
              name: oC.faIcon
            })
          }), !xC && (0, cC.jsx)("div", {
            children: yC(oC.title)
          }), !xC && (0, cC.jsx)(KC.b, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var QC = lC(3192),
      rC = lC(1228),
      yC = lC(3564),
      iC = lC(4542),
      XC = lC(125),
      RC = lC(2215),
      EC = lC(3443),
      xC = lC(3449),
      nC = lC(1929),
      wC = lC(1572),
      uC = lC(6157),
      jC = lC(22),
      SC = lC(35694);

    function BC(CC) {
      let {
        setApplySettingsCallback: DC
      } = CC;
      const {
        clientEscMenuOptions: lC
      } = (0, jC.n)(["clientEscMenuOptions"]), [aC, PC] = (0, oC.useState)(!1), [AC, KC] = (0, oC.useState)(!1), [LC, bC] = (0, oC.useState)(6400), [hC, kC] = (0, oC.useState)(3600), [QC, rC] = (0, oC.useState)(!1), [yC, iC] = (0, oC.useState)(!1);

      function XC(CC) {
        const DC = "screenshot" === CC ? KC : PC;
        DC(!0);
        const lC = QC ? "normals" : yC ? "depth" : null;
        SC.devTools.downloadScene(CC, {
          width: LC,
          height: hC,
          colouring: lC
        }).catch((CC => {
          console.error("Couldn't download the scene", CC)
        })).finally((() => {
          DC(!1)
        }))
      }
      return (0, cC.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, cC.jsx)(uC.c, {
          label: "Disable Ambient Occlusion",
          checked: lC.disableAmbientOcclusion,
          onClick: CC => {
            jC.e.setClientEscMenuOptions({
              disableAmbientOcclusion: CC
            }), DC((() => uC.g))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), SC.devTools.supports("ambientLight") && (0, cC.jsx)(uC.f, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: lC.ambientLightIntensity,
          onChange: CC => {
            SC.devTools.setAmbientLightIntensity(CC).then((() => {
              jC.e.setClientEscMenuOptions({
                ambientLightIntensity: CC
              })
            })).catch((CC => {
              console.error("Couldn't set the ambient light", CC)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), SC.devTools.supports("weaponRaycasts") && (0, cC.jsx)(uC.c, {
          label: "Show Weapon Raycasts",
          checked: lC.showWeaponRaycasts,
          onClick: CC => {
            jC.e.setClientEscMenuOptions({
              showWeaponRaycasts: CC
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), SC.devTools.supports("sceneDownload") && (0, cC.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, cC.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, cC.jsx)(uC.c, {
              label: "Apply normal-based coloring",
              checked: QC,
              onClick: CC => {
                rC(CC), CC && iC(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, cC.jsx)(uC.c, {
              label: "Apply depth-based coloring",
              checked: yC,
              onClick: CC => {
                iC(CC), CC && rC(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, cC.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, cC.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, cC.jsx)(nC.c, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (CC, DC) => {
                  const lC = parseInt(CC) || 6400;
                  bC(lC)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: LC.toString()
              }), (0, cC.jsx)("span", {
                children: "X"
              }), (0, cC.jsx)(nC.c, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (CC, DC) => {
                  const lC = parseInt(CC) || 3600;
                  kC(lC)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: hC.toString()
              })]
            }), (0, cC.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, cC.jsxs)(vC.f, {
                onClick: () => {
                  XC("screenshot")
                },
                disabled: AC,
                children: [AC && (0, cC.jsx)(wC.e, {}), "Download Screenshot"]
              }), (0, cC.jsxs)(vC.f, {
                onClick: () => {
                  XC("glb")
                },
                disabled: aC,
                children: [aC && (0, cC.jsx)(wC.e, {}), "Download GLB"]
              })]
            })]
          }), (0, cC.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var sC = lC(157),
      ZC = lC(1237),
      UC = lC(35702),
      TC = lC(4315),
      dC = lC(1763),
      MC = lC(1404),
      IC = lC(1363),
      eC = lC(2343),
      qC = lC(1750),
      tC = lC(382),
      FC = lC(673),
      JC = lC(3221),
      OC = lC(3285);
    const VC = "store:retiredRankEnds";

    function HC(CC) {
      let {
        until: DC,
        className: lC
      } = CC;
      const {
        t: oC,
        selectedLanguage: aC
      } = (0, AC.E)(), PC = new Date(DC).toLocaleDateString((0, AC.o)(aC.code, VC), {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      return (0, cC.jsx)("span", {
        className: lC,
        children: oC(VC, {
          date: PC
        })
      })
    }
    var WC = lC(3200),
      mC = lC(4346),
      fC = lC(3209),
      GC = lC(1907),
      gC = lC(4339);
    const zC = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function YC(CC, DC) {
      return null !== DC && void 0 !== DC ? DC : mC.n[CC]
    }

    function NC(CC, DC) {
      let {
        store: lC,
        managementUrl: oC
      } = CC;
      if (!(0, mC.i)(lC)) return null;
      return {
        store: lC,
        url: lC === DC || !(0, fC.b)(DC) ? YC(lC, oC) : null
      }
    }
    async function pC() {
      try {
        return function(CC) {
          const DC = new Map;
          for (const {
              store: lC,
              status: oC,
              autoRenewStatus: aC,
              managementUrl: PC
            }
            of Object.values(CC.subscriptions)) !(0, mC.i)(lC) || (0, mC.j)(oC) || "willNotRenew" === aC || DC.has(lC) || DC.set(lC, YC(lC, PC));
          return Array.from(DC, (CC => {
            let [DC, lC] = CC;
            return {
              store: DC,
              managementUrl: lC
            }
          }))
        }(await (0, GC.j)((0, gC.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (CC) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", CC), null
      }
    }
    var CD = lC(4351),
      DD = lC(235),
      lD = lC(1887),
      oD = lC(1386),
      aD = lC(4364);

    function PD(CC, DC, lC) {
      const oC = FC.q[(0, FC.k)(FC.q, DC)],
        aC = void 0 === oC ? void 0 : (0, DD.d)(CC.entitlements, oC.entitlementId);
      return void 0 === aC || null === aC.expiresAt || (0, mC.e)(aC) <= lC ? null : aC.willRenew && null === aC.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(aC.expiresAt, lC)
      } : {
        renews: !1,
        at: (0, mC.e)(aC)
      }
    }
    var AD = lC(4336);
    const KD = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function LD(CC) {
      return CC instanceof CD.e && "storeUnavailable" === CC.code ? (console.warn("Billing: the store didn't take a subscription change:", CC), "store:subscriptionStoreUnavailable") : CC instanceof CD.e && "subscriptionActionUnavailable" === CC.code ? (console.warn("Billing: a subscription action billing no longer offers:", CC), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", CC), "store:subscriptionChangeFailed")
    }
    async function vD() {
      try {
        var CC;
        const {
          offering: DC
        } = await (0, gC.getBillingClient)().getOfferings((0, JC.j)(FC.e.id).placementId);
        return null !== (CC = null === DC || void 0 === DC ? void 0 : DC.packages.find(AD.isPricedPackage)) && void 0 !== CC ? CC : null
      } catch (DC) {
        return console.warn("Billing: loading the rank plan's price failed:", DC), null
      }
    }

    function bD(CC) {
      const {
        userContext: DC
      } = (0, rC.b)(), {
        superRankInfo: lC
      } = DC, aC = (0, WC.usePurchasesAllowed)(), PC = (0, tC.Lc)(lC), AC = CC && aC && (PC || DC.ranksMayChange), [KC, LC] = (0, oC.useState)(null), [vC, bC] = (0, oC.useState)(!1), [cC, hC] = (0, oC.useState)(!1), [kC, QC] = (0, oC.useState)(null);
      (0, oC.useEffect)((() => {
        if (!AC) return;
        let CC = !1;
        const lC = () => {
          Promise.all([(0, gC.getBillingClient)().getSubscriptions(), vD()]).then((lC => {
            let [oC, aC] = lC;
            CC || (LC({
              for: DC,
              answer: oC,
              pkg: aC
            }), bC(!1))
          }), (DC => {
            console.error("Billing: loading the player's subscriptions failed:", DC), CC || bC(!0)
          }))
        };
        lC();
        const oC = lD.d.addRefetchListener("billing", lC);
        return () => {
          CC = !0, oC()
        }
      }), [AC, DC]);
      const yC = AC && PC && null !== KC && KC.for === DC ? function(CC, DC, lC, oC) {
        var aC;
        const {
          customerInfo: PC,
          actions: AC
        } = CC, KC = FC.q[(0, FC.k)(FC.q, DC)], LC = void 0 === KC ? void 0 : (0, DD.d)(PC.entitlements, KC.entitlementId), vC = PD(PC, DC, oC);
        if (void 0 === LC || null === vC) return null;
        const bC = Object.entries(PC.subscriptions).find((CC => {
          let [, DC] = CC;
          return DC.productId === LC.productId && DC.store === LC.store && !(0, mC.j)(DC.status)
        }));
        if (void 0 === bC) return null;
        const [cC, hC] = bC, kC = (0, WC.getBillingStore)(), QC = (null === lC || void 0 === lC ? void 0 : lC.productId) === hC.productId && hC.store === kC;
        return {
          key: cC,
          tierId: DC,
          info: hC,
          actions: null !== (aC = (0, DD.d)(AC, cC)) && void 0 !== aC ? aC : KD,
          date: vC,
          pkg: QC ? lC : null,
          storePage: NC(hC, kC)
        }
      }(KC.answer, lC.tier, KC.pkg, Date.now()) : null;
      return {
        subscription: yC,
        loadFailed: AC && PC && vC,
        busy: cC,
        errorKey: kC,
        change: async function(CC) {
          if (null === yC || cC) return;
          hC(!0), QC(null);
          const lC = (0, gC.getBillingClient)();
          try {
            const oC = await ("cancel" === CC ? lC.cancelSubscription(yC.key) : lC.resumeSubscription(yC.key));
            LC({
              for: DC,
              answer: oC,
              pkg: yC.pkg
            }), (0, aD.f)()
          } catch (oC) {
            QC(LD(oC))
          } finally {
            hC(!1)
          }
        },
        openManagePage: async function() {
          if (null === yC || cC) return;
          const CC = window.open("", "_blank");
          hC(!0), QC(null);
          try {
            const DC = await (0, gC.getBillingClient)().subscriptionManagementUrl(yC.key, oD.e.get().getCurrentLanguageCode());
            null === CC ? window.open(DC, "_blank", "noopener") : (CC.opener = null, CC.location.href = DC)
          } catch (DC) {
            null === CC || void 0 === CC || CC.close(), QC(LD(DC))
          } finally {
            hC(!1)
          }
        }
      }
    }
    var cD = lC(1607),
      hD = lC(4395);

    function kD(CC, DC) {
      return new Date(CC).toLocaleDateString(DC, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function QD(CC) {
      var DC;
      let {
        showing: lC,
        className: oC
      } = CC;
      const {
        t: aC,
        selectedLanguage: LC
      } = (0, AC.E)(), {
        subscription: bC,
        loadFailed: hC,
        busy: kC,
        errorKey: QC,
        change: rC,
        openManagePage: yC
      } = bD(lC);
      if (hC) return (0, cC.jsx)("div", {
        className: PC()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", oC),
        children: aC("store:subscriptionLoadFailed")
      });
      if (null === bC) return null;
      const {
        date: iC,
        info: XC,
        actions: RC,
        pkg: EC,
        storePage: xC
      } = bC, nC = iC.renews ? "store:renewsOn" : "store:endsOn", wC = kD(iC.at, (0, AC.o)(LC.code, nC)), uC = aC((0, JC.j)(bC.tierId).nameKey), jC = null !== XC.billingIssueDetectedAt, SC = null === xC ? null : aC("store:manageInStore", {
        store: zC[xC.store]
      }), BC = null !== (DC = null === xC || void 0 === xC ? void 0 : xC.url) && void 0 !== DC ? DC : null;
      return (0, cC.jsxs)("div", {
        className: PC()("RankSubscriptionManage", oC),
        children: [(0, cC.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [aC(nC, {
            date: wC
          }), iC.renews && null !== EC && (0, WC.subscriptionsSold)() && (0, cC.jsxs)(cC.Fragment, {
            children: [" \xb7 ", aC("store:pricePerMonth", {
              price: (0, hD.e)(EC)
            })]
          })]
        }), jC && (0, cC.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, cC.jsx)(KC.b, {
            name: "triangle-exclamation"
          }), " ", aC("store:paymentFailing", {
            rank: uC
          })]
        }), null !== SC && null === BC && (0, cC.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: SC
        }), (0, cC.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== BC && (0, cC.jsx)(vC.h, {
            onClick: () => {
              window.open(BC, "_blank", "noopener")
            },
            children: SC
          }), RC.manage && (0, cC.jsx)(vC.h, {
            disabled: kC,
            onClick: () => {
              yC()
            },
            children: aC(jC ? "store:updatePayment" : "payments:manageSubscription")
          }), RC.resume && (0, cC.jsx)(vC.f, {
            loading: kC,
            onClick: () => {
              rC("resume")
            },
            children: aC("store:resumeSubscription")
          }), RC.cancel && (0, cC.jsx)(vC.J, {
            loading: kC,
            onClick: () => {
              (async function(CC, DC, lC) {
                const oC = Date.now() >= CC.info.currentPeriodEnd;
                return !0 === await cD.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: oC ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: DC
                    },
                    subtitle: {
                      rank: DC,
                      date: lC
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              })(bC, uC, kD(XC.currentPeriodEnd, (0, AC.o)(LC.code, "store:cancelKeepsUntil"))).then((CC => {
                CC && rC("cancel")
              }))
            },
            children: aC("store:cancelSubscription")
          })]
        }), null !== QC && (0, cC.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: aC(QC)
        })]
      })
    }
    var rD = lC(3308),
      yD = lC(3844);

    function iD(CC) {
      const {
        t: DC,
        selectedLanguage: lC
      } = (0, AC.E)(), {
        userContext: aC
      } = (0, rC.b)(), {
        superRankInfo: PC
      } = aC, KC = (0, WC.usePurchasesAllowed)(), LC = CC && ((0, tC.Lc)(PC) || aC.ranksMayChange) && KC, {
        accountId: vC,
        data: bC
      } = (0, yD.g)(aD.c, LC);
      if ((0, oC.useEffect)((() => {
          if (LC) return aD.c.watchAccount(), lD.d.addRefetchListener("billing", (CC => {
            "reconnected" === CC ? aD.c.refreshAfterReconnect() : aD.c.refresh()
          }))
        }), [LC]), !LC || !(0, tC.Lc)(PC) || null === bC || vC !== aC.whamm) return null;
      const cC = PD(bC, PC.tier, Date.now());
      if (null === cC) return null;
      const hC = cC.renews ? "store:renewsOn" : "store:endsOn",
        kC = (0, AC.f)(lC.code, hC, cC.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        QC = (0, WC.getBillingStore)(),
        yC = null !== QC && (0, mC.i)(QC) ? function(CC, DC) {
          const lC = Object.values(CC.subscriptions).find((CC => CC.store === DC && !(0, mC.j)(CC.status)));
          return void 0 === lC ? null : YC(DC, lC.managementUrl)
        }(bC, QC) : null;
      return {
        text: DC(hC, {
          date: kC
        }),
        manageUrl: yC
      }
    }
    var XD = lC(1621),
      RD = lC(1340),
      ED = lC(6023),
      xD = lC(1727),
      nD = lC(5209),
      wD = lC(3507);

    function uD(CC) {
      let {
        showing: DC
      } = CC;
      const {
        t: lC
      } = (0, AC.E)(), {
        data: oC,
        failed: aC
      } = (0, yD.g)(nD.e, DC);
      return 0 === (null === oC || void 0 === oC ? void 0 : oC.length) || null === oC && !aC ? null : (0, cC.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, cC.jsx)("div", {
          className: "AccountSettingsLabel",
          children: lC("paymentHistory:title")
        }), null === oC && aC && (0, cC.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: lC("paymentHistory:loadFailed")
        }), null !== oC && (0, cC.jsx)("ul", {
          className: "PaymentHistoryList",
          children: oC.map((CC => (0, cC.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, cC.jsx)(wD.b, {
              entry: CC
            }), (0, cC.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, cC.jsx)("div", {
                children: (0, wD.g)(lC, CC)
              }), (0, cC.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(CC.at).toLocaleDateString(), "number" === typeof CC.orderId && ` \xb7 ${lC("paymentHistory:order",{orderId:CC.orderId})}`]
              })]
            })]
          }, (0, nD.c)(CC))))
        })]
      })
    }
    var jD = lC(2439);

    function SD() {
      (0, jD.c)({
        titleKey: "payments:logInToRestore"
      })
    }

    function BD(CC) {
      let {
        status: DC
      } = CC;
      switch (DC) {
        case "restored":
          return (0, aD.f)(), {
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

    function sD() {
      const CC = (0, gC.usePageBillingClient)(),
        {
          userContext: DC
        } = (0, rC.b)(),
        [lC, aC] = (0, oC.useState)(!1),
        [PC, AC] = (0, oC.useState)(null);
      return {
        restoring: lC,
        notice: PC,
        restore: () => {
          DC.isLoggedIn() ? (aC(!0), AC(null), CC.restorePurchases().then(BD, (CC => CC instanceof CD.e && "loginRequired" === CC.code ? (SD(), null) : function(CC) {
            return CC instanceof CD.e && "storeBusy" === CC.code ? {
              key: "payments:storeBusy",
              failed: !0
            } : (console.error("Billing: restoring purchases failed:", CC), (0, aD.f)(), {
              key: "payments:restoreFailed",
              failed: !0
            })
          }(CC))).then(AC).finally((() => {
            aC(!1)
          }))) : SD()
        }
      }
    }

    function ZD(CC) {
      let {
        restoring: DC,
        notice: lC,
        restore: aC
      } = CC;
      const {
        t: KC
      } = (0, AC.E)(), LC = (0, WC.usePurchasesAllowed)(), bC = (0, WC.getBillingStore)(), hC = (0, oC.useRef)(null);
      return (0, oC.useEffect)((() => {
        var CC;
        null === (CC = hC.current) || void 0 === CC || CC.scrollIntoView({
          block: "nearest"
        })
      }), [lC]), LC && (0, fC.b)(bC) ? (0, cC.jsxs)("div", {
        className: "AccountSettingsRestorePurchases",
        children: [(0, cC.jsx)(vC.h, {
          className: "AccountSettingsRestorePurchasesButton",
          loading: DC,
          onClick: aC,
          children: KC("payments:restorePurchases")
        }), null !== lC && (0, cC.jsx)("div", {
          ref: hC,
          className: PC()("AccountSettingsRestorePurchasesNotice SmallTextBold", {
            AccountSettingsRestorePurchasesFailed: lC.failed
          }),
          children: KC(lC.key)
        })]
      }) : null
    }
    var UD = lC(2171),
      TD = lC(1378),
      dD = lC(1321),
      MD = lC(1523),
      ID = lC(368),
      eD = lC(3703);
    const qD = {
      appStore: {
        name: zC.appStore,
        ...ID.Wb.appStore
      },
      googlePlay: {
        name: zC.googlePlay,
        ...ID.Wb.googlePlay
      },
      discord: {
        name: zC.discord,
        ...ID.Wb.discord
      }
    };

    function tD(CC) {
      let {
        warning: DC,
        subscriptions: lC
      } = CC;
      const {
        t: oC
      } = (0, AC.E)();
      return null !== lC && 0 === lC.length ? (0, cC.jsx)(cC.Fragment, {
        children: oC(DC)
      }) : (0, cC.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [oC(DC), null === lC && (0, cC.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: oC("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== lC && (0, cC.jsxs)(cC.Fragment, {
          children: [(0, cC.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: oC("auth:deleteAccountStoreSubscriptions")
          }), (0, cC.jsx)(eD.c, {
            className: "DeleteAccountSubtitleLinks",
            links: lC.map((CC => {
              let {
                store: DC,
                managementUrl: lC
              } = CC;
              return {
                ...qD[DC],
                url: lC
              }
            }))
          })]
        })]
      })
    }
    var FD = lC(5737);

    function JD(CC) {
      let {
        showing: DC
      } = CC;
      const {
        userContext: lC,
        isUserContextUpdating: aC
      } = (0, rC.b)(), {
        t: PC
      } = (0, AC.E)(), [KC, LC] = (0, oC.useState)(!1), [bC, hC] = (0, oC.useState)(null), kC = (0, oC.useRef)(DC);
      (0, oC.useEffect)((() => (kC.current = DC, () => {
        kC.current = !1
      })), [DC]);
      const QC = aC || KC;
      return (0, cC.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, cC.jsxs)(vC.J, {
          onClick: async function() {
            if (!KC) {
              LC(!0);
              try {
                const CC = await async function() {
                  const [CC, DC] = await Promise.all([(0, UD.c)(lC.availableUserContextTypes) ? pC() : [], VD(lC)]);
                  if (!kC.current) return TD.d.ok();
                  const oC = (0, MC.d)(lC.getPlayerName(), !XC.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await cD.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: oC
                        }
                      },
                      subtitle: (0, cC.jsx)(tD, {
                        warning: OD(lC.isLoggedIn(), DC),
                        subscriptions: CC
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: DC ? PC("auth:deleteAccountTypedConfirm", {
                        playerName: oC
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return TD.d.ok();
                  const aC = await (0, ZC.postJsonWithMetricsCookiesAndJsonResponse)(`${dD.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: jC.e.get("gameState")
                  }, {
                    retries: 3
                  }, lC.getMetricsCookies());
                  if (aC.error) return TD.d.error(aC.error);
                  (0, sC.isDiscordClient)() && (await MD.j.discordActivity()).exit("User deleted their account");
                  return FD.e.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), (0, ZC.forgetStoredGuestAccount)(lC.whamm), (0, ZC.forceGlobalSignOut)(!0), TD.d.ok()
                }(), DC = CC.isError() ? CC.asError().message : null;
                hC(DC)
              } catch (CC) {
                console.error("Failed to delete account:", CC), hC(PC("auth:genericDeleteAccountError"))
              }
              LC(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: QC,
          children: [QC && (0, cC.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, cC.jsx)(wC.e, {})
          }), PC("auth:deleteAccount")]
        }), bC && (0, cC.jsx)("div", {
          className: "DeleteAccountError",
          children: bC
        })]
      })
    }

    function OD(CC, DC) {
      return (0, sC.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : CC ? "auth:deleteAccountLossWarning" : DC ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function VD(CC) {
      try {
        const {
          accountCreatedAt: DC
        } = await (0, GC.j)(qC.e.getPlayerProfile(CC, {
          lowerCaseName: CC.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== DC && Date.now() - DC >= 7 * tC.k
      } catch (DC) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", DC), !0
      }
    }
    var HD = lC(5132),
      WD = lC(5148),
      mD = lC(5145);

    function fD(CC) {
      let {
        showing: DC
      } = CC;
      const {
        t: lC
      } = (0, AC.E)(), {
        data: oC,
        failed: aC
      } = (0, yD.g)(HD.e, DC), PC = null === oC ? null : (0, HD.g)(oC);
      return (0, cC.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, cC.jsx)("div", {
          className: "AccountSettingsLabel",
          children: lC("settingsMenu:blockedAndIgnoredPlayers")
        }), null === PC && !aC && (0, cC.jsx)(wC.e, {}), null === PC && aC && (0, cC.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [lC("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, cC.jsx)(vC.f, {
            className: "SmallTextLight",
            onClick: () => {
              HD.e.refresh()
            },
            children: lC("general:tryAgain")
          })]
        }), 0 === (null === PC || void 0 === PC ? void 0 : PC.length) && (0, cC.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: lC("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== PC && PC.length > 0 && (0, cC.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: PC.map((CC => {
            let {
              name: DC,
              exclusion: oC
            } = CC;
            const aC = mD.e[oC];
            return (0, cC.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, cC.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: DC
              }), (0, cC.jsx)(vC.h, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, WD.i)(aC, DC, {
                    chatMessage: null
                  })
                },
                children: lC(mD.g[aC].text)
              })]
            }, DC)
          }))
        })]
      })
    }
    const GD = (0, oC.memo)((function(CC) {
      var DC, lC;
      let {
        showing: aC,
        inGame: LC
      } = CC;
      const {
        t: bC,
        selectedLanguage: hC
      } = (0, AC.E)(), {
        hideSocialLocationFrom: kC
      } = (0, jC.n)(["hideSocialLocationFrom"]), yC = (0, WC.usePurchasesAllowed)(), iC = sD(), RC = (0, QC.e)(), {
        userContext: EC,
        isUserContextUpdating: xC
      } = (0, rC.b)(), [SC, BC] = (0, oC.useState)(null !== (DC = EC.getPlayerName()) && void 0 !== DC ? DC : ""), [VC, mC] = (0, oC.useState)(null), {
        purchasing: fC,
        outcome: GC,
        purchase: gC
      } = (0, TC.c)("/super-rank-welcome"), zC = (0, tC.pc)((0, AC.o)(hC.code, "general:timeLeft"), EC.superRankInfo), YC = null === (lC = iD(aC)) || void 0 === lC ? void 0 : lC.text, NC = Date.now(), pC = (0, OC.j)(NC), CD = (0, JC.s)(NC), DD = (0, OC.g)(NC), lD = (0, JC.j)(pC.id), oD = DD && (0, cC.jsxs)(vC.k, {
        className: "AccountSettingsSuperRankProlong",
        onClick: () => {
          (0, rD.l)({
            mode: "gift",
            source: "accountSettings",
            openItem: "superRank"
          })
        },
        children: [(0, cC.jsx)(KC.b, {
          name: "bolt"
        }), bC(lD.giftKey)]
      }), aD = (0, JC.f)(EC.getPlayerRanks(), NC), PD = (0, JC.n)(EC.superRankInfo, NC), AD = pC.id !== FC.r.id || (0, tC.Lc)(EC.superRankInfo), KD = AD && !aD && (0, tC.Lc)(EC.superRankInfo) ? EC.superRankInfo : null, LD = zC ? bC("general:timeLeft", {
        time: zC
      }) : !(AD && yC) && YC, [vD, bD] = (0, oC.useState)(!1), [cD, hD] = (0, oC.useState)(!1), kD = (0, oC.useRef)(null), yD = (0, oC.useRef)(null), nD = (0, eC.f)({
        showProgressUpdateMessage: !0,
        enabled: !0
      }), wD = null === nD, jD = null !== nD && void 0 !== nD ? nD : [], SD = EC !== ZC.NULL_USER_CONTEXT && !EC.isLoggedIn(), BD = SD && 0 !== (null === nD || void 0 === nD ? void 0 : nD.length), [UD, TD] = (0, oC.useState)([]), [dD, MD] = (0, oC.useState)(!1), ID = EC.playerHasRank("youtuber"), eD = (0, oC.useCallback)((() => qC.e.getPlayerProfile(EC, {
        lowerCaseName: EC.getPlayerName().toLowerCase()
      }).then((CC => {
        TD(CC.socialLinks)
      })).catch((CC => {
        console.error("Failed to refresh social links", CC)
      }))), [EC]);

      function qD(CC) {
        CC !== SC && ((0, MC.l)(CC) ? (CC = (0, MC.m)(CC), mC(bC("homePage:nameCharacters"))) : mC(null), kD.current && (kD.current.value = CC), BC(CC))
      }
      return (0, oC.useEffect)((() => (!0 === aC ? (clearInterval(yD.current), yD.current = setInterval(RC, 1e3)) : clearInterval(yD.current), () => {
        clearInterval(yD.current)
      })), [aC, RC]), (0, oC.useEffect)((() => {
        var CC;
        BC(null !== (CC = EC.getPlayerName()) && void 0 !== CC ? CC : "")
      }), [EC]), (0, oC.useEffect)((() => {
        if (!aC || !ID || xC) return;
        let CC = !1;
        return MD(!0), TD([]), qC.e.getPlayerProfile(EC, {
          lowerCaseName: EC.getPlayerName().toLowerCase()
        }).then((DC => {
          CC || TD(DC.socialLinks)
        })).catch((CC => {
          console.error("Failed to load social links", CC)
        })).finally((() => {
          CC || MD(!1)
        })), () => {
          CC = !0
        }
      }), [aC, ID, xC, EC]), (0, cC.jsxs)("div", {
        className: PC()("SettingsMenuRightInner AccountSettings", {
          AccountSettingsLocked: LC
        }),
        children: [LC && (0, cC.jsx)("div", {
          className: "AccountSettingsInGameWarning",
          children: bC("settingsMenu:accountSettingsInGameWarning")
        }), (0, cC.jsxs)("div", {
          className: "SettingBox SetAccountNameDiv SmallTextLight",
          children: [(0, cC.jsxs)("div", {
            className: "AccountSettingsLabel AccountSettingsNameLabel",
            children: [bC("homePage:discordNamePopupTitle"), (0, cC.jsxs)(dC.LinkPreserveSearch, {
              className: "AccountSettingsViewProfile",
              to: (0, IC.k)({
                name: EC.getPlayerName()
              }),
              onClick: () => {
                jC.e.set({
                  openEverythingMenuName: null
                })
              },
              children: [(0, cC.jsx)(KC.b, {
                name: "arrow-up-right-from-square"
              }), " ", bC("profileCard:viewProfile")]
            })]
          }), (0, cC.jsxs)("div", {
            className: "EnterAccNameDivWrapper",
            "data-pad-initial-area": !0,
            children: [(0, cC.jsxs)("div", {
              className: "EnterAccNameInputRow",
              children: [XC.featureFlags.canChangeName && (0, cC.jsx)(nC.c, {
                className: "EnterName",
                placeholderText: bC("homePage:enterName"),
                maxLength: MC.j,
                defaultValue: SC,
                onValueChange: CC => {
                  qD(CC)
                },
                forcedText: vD || !XC.featureFlags.canChangeName ? SC : null,
                blurOnEnter: !0,
                domRef: kD
              }), (0, cC.jsx)(vC.f, {
                className: "ChooseRandomNameButton",
                onClick: () => {
                  qD((0, MC.f)())
                },
                children: (0, cC.jsx)(KC.b, {
                  name: "dice",
                  className: "ChooseRandomNameIcon"
                })
              }), !XC.featureFlags.canChangeName && (0, cC.jsx)("div", {
                className: "EnterName NoInput",
                children: (0, MC.d)(SC, !XC.featureFlags.canSeeRealPlayerNames)
              })]
            }), (0, cC.jsx)(vC.f, {
              className: "ChooseNameButton",
              disabled: vD || SC === EC.getPlayerName(),
              onClick: () => {
                SC.length < MC.k ? mC(bC("homePage:changeNameMinLengthError", {
                  length: MC.k
                })) : SC.length > MC.j ? mC(bC("homePage:changeNameMaxLengthError", {
                  length: MC.j
                })) : (bD(!0), mC(null), (0, UC.e)(EC, SC).then((CC => {
                  bD(!1), "taken" === CC.outcome ? mC(bC("homePage:nameTaken")) : "refused" === CC.outcome ? mC(CC.message) : "failed" === CC.outcome && mC(bC((0, UC.d)(CC.failure)))
                })))
              },
              children: bC("general:choose")
            })]
          }), VC && (0, cC.jsx)("div", {
            className: "ChooseAccNameError",
            children: VC
          })]
        }), (0, cC.jsx)(uC.c, {
          label: (() => {
            if ((0, RD.o)(kC)) {
              const CC = (0, AC.o)(hC.code, "general:timeLeft"),
                DC = (0, tC._)(CC, Date.now(), kC + RD.k);
              return `${bC("settingsMenu:hideSocialLocation")} (${bC("general:timeLeft",{time:DC})})`
            }
            return bC("settingsMenu:hideSocialLocation")
          })(),
          onClick: () => {
            const CC = !(0, RD.o)(kC);
            (0, xD.reportAnalyticsClick)({
              id: "social.hide_location",
              value: CC ? "on" : "off"
            }), hD(!0), qC.e.setHideSocialLocation(EC, CC).then((() => {
              jC.e.set({
                hideSocialLocationFrom: CC ? Date.now() : null
              })
            })).finally((() => {
              hD(!1)
            }))
          },
          checked: (0, RD.o)(kC),
          disabled: cD
        }), ID && (0, cC.jsxs)("div", {
          className: "SettingBox AccountSettingsSocialLinks",
          children: [(0, cC.jsx)("div", {
            className: "AccountSettingsLabel",
            children: bC("settingsMenu:socialLinks")
          }), dD && (0, cC.jsx)(wC.e, {}), !dD && (0, cC.jsx)(ED.d, {
            socialLinks: UD,
            editable: !0,
            userContext: EC,
            onLinksUpdated: eD
          })]
        }), (0, cC.jsxs)("div", {
          className: "SettingBox",
          children: [(0, cC.jsx)("div", {
            className: "AccountSettingsLabel",
            children: bC(BD ? "auth:loginOrSwitchAccount" : "auth:login")
          }), wD && (0, cC.jsx)(wC.e, {}), !wD && 0 === jD.length && (0, cC.jsx)("div", {
            className: "NoLoginOptions",
            children: bC("auth:noLoginOptions")
          }), !wD && jD.length > 0 && "crazygames" !== sC.siteUsed && (0, cC.jsx)("div", {
            className: "AccountSettingsLoginButtons",
            children: jD
          }), !wD && jD.length > 0 && "crazygames" === sC.siteUsed && (0, cC.jsxs)("div", {
            className: "AccountSettingsLoginButtons",
            children: [jD[0], jD.length > 1 && (0, cC.jsxs)(cC.Fragment, {
              children: [(0, cC.jsxs)("div", {
                className: "LegacyLoginOptionsHeader",
                children: [(0, cC.jsx)("span", {
                  className: "LegacyLoginOptionsTitle",
                  children: bC("auth:legacyLoginOptions")
                }), (0, cC.jsx)(XD.d, {
                  className: "LegacyLoginOptionsInfoIcon",
                  hoverInfo: bC("auth:legacyLoginOptionsInfo")
                })]
              }), (0, cC.jsx)("div", {
                className: "LegacyAccountSettingsLoginButtons",
                children: jD.slice(1)
              })]
            })]
          }), XC.featureFlags.useLogin && (null !== EC.loggedInInfo || EC.isLoggedIn()) && (0, cC.jsxs)(cC.Fragment, {
            children: [(0, cC.jsx)("div", {
              className: "AccountSettingsLoginDivider"
            }), (0, cC.jsxs)(vC.J, {
              onClick: () => {
                (0, ZC.forceGlobalSignOut)()
              },
              className: "AccountSettingsSignedInButton",
              children: [(0, cC.jsx)(KC.b, {
                name: "right-from-bracket"
              }), bC("auth:signOut")]
            })]
          })]
        }), null !== KD && (0, cC.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, cC.jsx)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: (0, cC.jsx)(JC.e, {
              tierId: KD.tier
            })
          }), (0, cC.jsx)(QD, {
            showing: aC
          })]
        }), !aD && yC && (0, cC.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, cC.jsx)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: (0, cC.jsx)(JC.e, {
              tierId: pC.id
            })
          }), null !== PD && (0, cC.jsx)(HC, {
            className: "AccountSettingsSuperRankRetired SmallTextBold",
            until: PD
          }), (0, cC.jsxs)("div", {
            className: "AccountSettingsSuperRankProlongContainer",
            children: [(0, cC.jsxs)(vC.k, {
              className: "AccountSettingsSuperRankProlong",
              onClick: () => {
                (0, rD.l)({
                  mode: "self",
                  source: "accountSettings",
                  openItem: "superRank"
                })
              },
              children: [(0, cC.jsx)(KC.b, {
                name: "bolt"
              }), bC(null !== PD ? "store:upgradeToHyperRank" : lD.getKey)]
            }), oD]
          }), (0, cC.jsx)(ZD, {
            ...iC
          })]
        }), aD && (0, cC.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, cC.jsxs)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: [(0, cC.jsx)(JC.e, {
              tierId: pC.id
            }), LD && (0, cC.jsxs)("div", {
              className: "AccountSettingsSuperRankTimeLeft",
              children: ["(", LD, ")"]
            })]
          }), AD && (0, cC.jsx)(QD, {
            showing: aC
          }), yC && DD && (0, cC.jsxs)("div", {
            className: "AccountSettingsSuperRankProlongContainer",
            children: [!(0, tC.Lc)(EC.superRankInfo) && (0, cC.jsxs)(vC.k, {
              className: "AccountSettingsSuperRankProlong",
              loading: fC,
              onClick: () => {
                gC(CD.id, null)
              },
              children: [(0, cC.jsx)(KC.b, {
                name: "bolt"
              }), bC("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
                days: CD.product.days,
                price: CD.price
              })]
            }), oD]
          }), GC && (0, cC.jsx)("div", {
            className: "AccountSettingsSuperRankProlongError SmallTextBold",
            children: bC(GC.translationKey)
          }), (0, cC.jsx)(ZD, {
            ...iC
          })]
        }), (0, cC.jsx)(uD, {
          showing: aC
        }), XC.featureFlags.useSocialFeatures && (0, cC.jsx)(fD, {
          showing: aC
        }), (0, cC.jsxs)("div", {
          className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
          children: [(0, cC.jsxs)("div", {
            className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
            children: [(0, cC.jsx)("div", {
              className: "AccountSettingsDeleteAccountButtonTitle",
              children: bC(gD(SD, BD))
            }), (0, sC.isDiscordClient)() && (0, cC.jsx)("div", {
              className: "AccountSettingsDeleteAccountButtonTitle",
              children: bC("auth:discordActivityKickWarning")
            }), (0, cC.jsx)(JD, {
              showing: aC
            })]
          }), (0, cC.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: bC(SD ? "auth:deleteGuestAccountWarning" : "auth:deleteAccountLossWarning")
          })]
        })]
      })
    }));

    function gD(CC, DC) {
      return CC ? DC ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountWarning" : "auth:deleteAccountButtonTitle"
    }
    var zD = lC(35711),
      YD = lC(4563),
      ND = lC(1676),
      pD = lC(2256),
      Cl = lC(10270),
      Dl = lC(35718);

    function ll() {
      const {
        t: CC
      } = (0, AC.E)();
      return (0, pD.g)("localPlayerAlive") ? (0, cC.jsx)(Cl.d, {
        icon: "camera-alt",
        title: CC("screenshotMode:title"),
        sub: CC("screenshotMode:entrySub"),
        onClick: Dl.e
      }) : null
    }
    var ol = lC(35737);
    const al = (0, oC.memo)((function(CC) {
        let {
          inGame: DC
        } = CC;
        const {
          t: lC,
          selectedLanguage: oC
        } = (0, AC.E)(), {
          clientEscMenuOptions: aC,
          showDebugOverlay: PC,
          isTouchScreen: KC
        } = (0, jC.n)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), LC = (0, yC.h)("hideCoordinates");
        let vC = "settingsMenu:showCoordinates",
          bC = "settingsMenu:showChunkCoordinates";

        function hC(CC) {
          const DC = new Intl.DisplayNames([CC], {
            type: "language"
          }).of(CC);
          return DC.charAt(0).toUpperCase() + DC.slice(1)
        }
        return LC && (vC = "settingsMenu:showCoordinatesHidden", bC = "settingsMenu:showChunkCoordinatesHidden"), (0, cC.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [DC && XC.featureFlags.canUseInviteLinks && (0, cC.jsxs)("div", {
            className: "SettingBox",
            children: [(0, cC.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: lC("settingsMenu:inviteLink")
            }), (0, cC.jsx)(zD.e, {})]
          }), (0, cC.jsxs)("div", {
            className: "SettingBox",
            children: [(0, cC.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: lC("settingsMenu:language")
            }), (0, cC.jsx)(YD.b, {
              options: Object.entries(AC.k).map((CC => {
                let [DC, lC] = CC;
                return {
                  label: (0, cC.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, cC.jsx)("img", {
                      src: lC.flagImg,
                      alt: "flag"
                    }), (0, cC.jsxs)("span", {
                      children: [hC(DC), " ", (0, cC.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", DC, ")"]
                      })]
                    })]
                  }),
                  value: DC
                }
              })),
              value: oC.code,
              onChange: CC => {
                oD.e.get().setCurrentLanguage(CC.value)
              }
            })]
          }), DC && KC && (0, ol.b)() && (0, cC.jsx)(ll, {}), !(0, XC.isMobileApp)() && (0, ND.k)() && XC.featureFlags.useForceRotateForceFullscreenOverlay && (0, cC.jsx)(uC.c, {
            label: lC("settingsMenu:disableFullscreenMode"),
            checked: aC.disableFullscreen,
            onClick: CC => {
              jC.e.setClientEscMenuOptions({
                disableFullscreen: CC
              })
            }
          }), (0, cC.jsx)(uC.c, {
            label: lC(vC),
            checked: aC.showCoordinates,
            onClick: CC => {
              jC.e.setClientEscMenuOptions({
                showCoordinates: CC
              })
            },
            disabled: LC
          }), (0, cC.jsx)(uC.c, {
            label: lC(bC),
            checked: aC.showChunkCoordinates,
            onClick: CC => {
              jC.e.setClientEscMenuOptions({
                showChunkCoordinates: CC
              })
            },
            disabled: LC
          }), (0, cC.jsx)(uC.c, {
            label: lC("settingsMenu:showFps"),
            checked: aC.showFPS,
            onClick: CC => {
              jC.e.setClientEscMenuOptions({
                showFPS: CC
              })
            }
          }), (0, cC.jsx)(uC.c, {
            label: lC("settingsMenu:disableBunnyHopping"),
            checked: aC.disableBunnyHopping,
            onClick: CC => {
              jC.e.setClientEscMenuOptions({
                disableBunnyHopping: CC
              })
            }
          }), (0, MD.z)() && (0, cC.jsx)(uC.c, {
            label: lC("settingsMenu:showChat"),
            checked: aC.showChat,
            onClick: CC => {
              jC.e.setClientEscMenuOptions({
                showChat: CC
              })
            }
          }), (0, cC.jsx)(uC.c, {
            label: lC("settingsMenu:showDebugOverlay"),
            checked: PC,
            onClick: CC => {
              jC.e.set({
                showDebugOverlay: CC
              })
            }
          }), XC.featureFlags.useSocialFeatures && (0, cC.jsx)(uC.c, {
            label: lC("settingsMenu:showFriendOnlineToasts"),
            checked: aC.showFriendOnlineToasts,
            onClick: CC => {
              jC.e.setClientEscMenuOptions({
                showFriendOnlineToasts: CC
              })
            }
          }), (0, cC.jsx)(uC.c, {
            label: lC("settingsMenu:showNewItemIndicator"),
            checked: aC.showNewItemIndicator,
            onClick: CC => {
              jC.e.setClientEscMenuOptions({
                showNewItemIndicator: CC
              })
            }
          }), (0, cC.jsx)(uC.c, {
            label: lC("settingsMenu:showTeamSymbols"),
            checked: aC.showTeamSymbols,
            onClick: CC => {
              jC.e.setClientEscMenuOptions({
                showTeamSymbols: CC
              })
            },
            circleInfoText: lC("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      Pl = (0, oC.memo)((function() {
        const {
          t: CC
        } = (0, AC.E)(), {
          soundVolume: DC,
          musicVolume: lC,
          clientEscMenuOptions: oC
        } = (0, jC.n)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, cC.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, cC.jsx)(uC.f, {
            name: CC("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: lC,
            onChange: CC => {
              jC.e.set({
                musicVolume: Math.round(100 * CC) / 100
              })
            },
            format: CC => CC.toFixed(2)
          }), (0, cC.jsx)(uC.f, {
            name: CC("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: DC,
            onChange: CC => {
              jC.e.set({
                soundVolume: Math.round(100 * CC) / 100
              })
            },
            format: CC => CC.toFixed(2)
          }), (0, cC.jsx)(uC.c, {
            label: CC("settingsMenu:showSoundDirections"),
            checked: oC.showSoundDirections,
            onClick: CC => {
              jC.e.setClientEscMenuOptions({
                showSoundDirections: CC
              })
            },
            circleInfoText: CC("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var Al = lC(805),
      Kl = lC(1692),
      Ll = lC(3500),
      vl = lC(3491),
      bl = lC(5021);
    const cl = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function hl() {
      const {
        t: CC
      } = (0, AC.E)(), DC = (0, bl.c)(), {
        mobilePushNotificationsCanAsk: lC
      } = (0, jC.n)(["mobilePushNotificationsCanAsk"]), [aC, PC] = (0, oC.useState)(null), [KC, LC] = (0, oC.useState)(!1), [bC, hC] = (0, oC.useState)(null), [kC, QC] = (0, oC.useState)(!1), rC = (0, oC.useCallback)((() => {
        (0, Ll.b)().then((CC => {
          DC.current && (PC(CC), LC(!1))
        })).catch((CC => {
          console.error("Failed to load push notification targets:", CC), DC.current && LC(!0)
        }))
      }), [DC]), yC = (0, oC.useCallback)((() => {
        (0, vl.e)().then((CC => {
          DC.current && hC((() => CC))
        }))
      }), [DC]);
      (0, oC.useEffect)((() => {
        rC()
      }), [rC]), (0, oC.useEffect)((() => {
        yC()
      }), [yC, lC]), (0, Kl.h)(Ll.h, rC);
      const iC = null === aC ? [] : Object.keys(cl).filter((CC => aC[CC] > 0));
      return (0, cC.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, cC.jsx)("div", {
          className: "SliderText",
          children: CC("notificationSettings:pushNotifications")
        }), null === aC && KC && (0, cC.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: CC("notificationSettings:pushTargetsLoadFailed")
        }), null !== aC && 0 === iC.length && (0, cC.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: CC("notificationSettings:pushTargetsNone")
        }), iC.length > 0 && (0, cC.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: iC.map((DC => {
            var lC;
            return (0, cC.jsx)("li", {
              children: CC(cl[DC], {
                count: null !== (lC = null === aC || void 0 === aC ? void 0 : aC[DC]) && void 0 !== lC ? lC : 0
              })
            }, DC)
          }))
        }), null !== bC && (0, cC.jsx)(vC.f, {
          className: "PushNotificationSettingsButton",
          loading: kC,
          onClick: () => {
            QC(!0), bC().catch((CC => {
              console.error("Failed to turn on push notifications:", CC)
            })).finally((() => {
              DC.current && (QC(!1), yC())
            }))
          },
          children: CC("notificationSettings:pushTurnOn")
        })]
      })
    }
    var kl = lC(3750),
      Ql = lC(3485),
      rl = lC(2139),
      yl = lC(46);
    async function il() {
      return "dailyDropReminderAsked_" + (await ZC.userContextManager.getCurrentUserContext()).whamm
    }

    function Xl(CC) {
      return async function(CC) {
        if (CC.remindersOn || (0, jC.f)(jC.e.get("gameState"))) return null;
        const DC = await il();
        if (null !== yl.i.getItem(DC)) return null;
        const [lC, oC] = await Promise.all([(0, vl.e)().catch((CC => (console.error("Couldn't tell whether this device can take push notifications:", CC), null))), Rl()]);
        if (null === lC && !oC) return null;
        if (null !== lC && ((0, Ql.e)() || (0, vl.f)())) return null;
        return {
          askedKey: DC,
          requester: lC
        }
      }(CC).catch((CC => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", CC), null)))
    }

    function Rl() {
      return (0, Ll.b)().then((CC => CC.app + CC.browser + CC.msnPlay > 0), (CC => (console.error("Couldn't tell where push notifications reach this account:", CC), !0)))
    }
    async function El(CC) {
      const DC = (0, kl.r)({
          remindersOn: !0
        }),
        lC = null === CC ? Promise.resolve() : CC(),
        [oC, aC] = await Promise.allSettled([DC, lC]);
      "rejected" === oC.status && console.error("Failed to turn on Lucky Skin Block reminders:", oC.reason), "rejected" === aC.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", aC.reason), "rejected" !== oC.status && "rejected" !== aC.status || rl.k.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const xl = {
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
      nl = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function wl(CC) {
      let {
        setting: DC,
        value: lC
      } = CC;
      const {
        t: aC
      } = (0, AC.E)(), KC = (0, bl.c)(), [LC, vC] = (0, oC.useState)(null), [bC, hC] = (0, oC.useState)(!1), [kC, QC] = (0, oC.useState)(null);
      return (0, oC.useEffect)((() => {
        "remindersOn" === DC && (0, vl.e)().then((CC => {
          KC.current && QC((() => CC))
        }), (CC => {
          console.error("Couldn't tell whether this device can take push notifications:", CC)
        }))
      }), [DC, KC]), (0, cC.jsx)(uC.c, {
        className: PC()({
          DailyDropSettingFailed: bC
        }),
        label: aC(nl[DC].label),
        checked: null !== LC && void 0 !== LC ? LC : lC,
        note: bC ? aC("dailyDrop:settingFailed") : void 0,
        onClick: CC => {
          null === LC && (vC(CC), hC(!1), CC && null !== kC && kC().catch((CC => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", CC)
          })), (0, kl.q)("daily_drop.setting", `${nl[DC].reportAs}_${CC?"on":"off"}`), "remindersOn" === DC && il().then((CC => {
            yl.i.setItem(CC, !0)
          }), (CC => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", CC)
          })), (0, kl.r)("hidden" === DC ? {
            hidden: CC
          } : {
            remindersOn: CC
          }).catch((CC => {
            console.error(`Failed to save the Lucky Skin Block's ${DC} setting:`, CC), KC.current && hC(!0)
          })).finally((() => {
            KC.current && vC(null)
          })))
        }
      })
    }
    const ul = (0, oC.memo)((function() {
      const {
        t: CC
      } = (0, AC.E)(), {
        clientEscMenuOptions: DC
      } = (0, jC.n)(["clientEscMenuOptions"]), {
        userContext: lC
      } = (0, rC.b)(), oC = lC.dailyDrop;
      return (0, cC.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [XC.featureFlags.useSocialFeatures && (0, cC.jsx)(uC.d, {
          label: CC("notificationSettings:friendRequests"),
          options: Al.b.map((DC => ({
            value: DC,
            label: CC(xl[DC].label)
          }))),
          value: DC.friendRequestNotifications,
          onChange: CC => {
            jC.e.setClientEscMenuOptions({
              friendRequestNotifications: CC
            })
          },
          circleInfoText: (0, cC.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: Al.b.map((DC => (0, cC.jsxs)("div", {
              children: [(0, cC.jsx)("b", {
                children: CC(xl[DC].label)
              }), ": ", CC(xl[DC].info)]
            }, DC)))
          })
        }), null !== oC && (0, cC.jsxs)(cC.Fragment, {
          children: [(0, cC.jsx)(wl, {
            setting: "remindersOn",
            value: oC.remindersOn
          }), (0, cC.jsx)(wl, {
            setting: "hidden",
            value: oC.hidden
          })]
        }), (0, cC.jsx)(hl, {})]
      })
    }));
    var jl = lC(5560),
      Sl = lC(226),
      Bl = lC(359),
      sl = lC(7893),
      Zl = lC(4965),
      Ul = lC(35741),
      Tl = lC(702),
      dl = lC(29),
      Ml = lC(839),
      Il = lC(853),
      el = lC(845);

    function ql() {
      const {
        t: CC
      } = (0, AC.E)(), {
        clientEscMenuOptions: DC
      } = (0, jC.n)(["clientEscMenuOptions"]), lC = (0, el.k)(Ml.y), aC = (0, oC.useRef)({
        landscape: !1,
        portrait: !1
      });
      aC.current.landscape ||= (0, Il.e)(), aC.current.portrait ||= (0, Il.f)();
      const PC = function(CC, DC, lC) {
        return CC ? DC ? ["portrait", "landscape"] : ["portrait"] : lC ? ["landscape", "portrait"] : ["landscape"]
      }(lC, aC.current.landscape, aC.current.portrait);
      return (0, cC.jsx)(cC.Fragment, {
        children: PC.map((lC => {
          const oC = function(CC) {
              return "portrait" === CC ? "cameraFOVPortrait" : "cameraFOV"
            }(lC),
            aC = "portrait" === lC || PC.length > 1,
            AC = CC("portrait" === lC ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, cC.jsx)(uC.f, {
            name: aC ? `${CC("settingsMenu:fieldOfView")} (${AC})` : CC("settingsMenu:fieldOfView"),
            min: Ml.i,
            max: Ml.g,
            step: 1,
            initValue: DC[oC],
            onChange: CC => {
              jC.e.setClientEscMenuOptions("cameraFOVPortrait" === oC ? {
                cameraFOVPortrait: CC
              } : {
                cameraFOV: CC
              })
            }
          }, lC)
        }))
      })
    }
    var tl = lC(728),
      Fl = lC(5387);
    const Jl = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function Ol(CC) {
      return Jl.has(CC) ? RC.gameBridge.lookup("WE", null) : null
    }

    function Vl(CC) {
      if (!(0, Tl.O)(jC.e.get("clientEscMenuOptions")[CC])) return jC.e.get("clientEscMenuOptions")[CC];
      const DC = Ol(CC);
      return null !== DC ? DC[Jl.get(CC)] : yl.i.getItem(CC)
    }

    function Hl(CC, DC) {
      if ("useTouchControls" === CC) return void(0, Fl.c)(DC);
      CC in jC.e.get("clientEscMenuOptions") && jC.e.setClientEscMenuOptions({
        [CC]: DC
      });
      const lC = Ol(CC);
      null !== lC && RC.gameBridge.send("setChunkAddDistance", {
        ...lC,
        [Jl.get(CC)]: DC
      }), yl.i.setItem(CC, DC)
    }
    var Wl = lC(5474),
      ml = lC(35750);

    function fl() {
      var CC;
      const {
        t: DC
      } = (0, AC.E)(), {
        clientEscMenuOptions: lC
      } = (0, jC.n)(["clientEscMenuOptions"]), [aC, PC] = (0, oC.useState)(!1), [KC, LC] = (0, oC.useState)(!1), vC = () => {
        PC((0, ml.q)()), LC((0, Wl.f)("pixelScale"))
      };
      let bC;
      return (0, oC.useEffect)((() => (vC(), (0, ml.w)(vC))), []), (0, Kl.h)("appManagerUpdated|clientEscMenuOptions", vC), tl.I && (bC = KC && lC.pixelSmoothing ? (0, cC.jsx)(Gl, {}) : null), (0, cC.jsx)(uC.f, {
        name: DC("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (CC = lC.pixelScale) && void 0 !== CC ? CC : 1,
        onChange: CC => {
          const DC = CC !== jC.e.get("clientEscMenuOptions").pixelScale || (0, ml.m)();
          DC && (0, Wl.j)("pixelScale"), jC.e.setClientEscMenuOptions({
            pixelScale: CC
          }), DC && (0, ml.d)()
        },
        circleInfoText: DC("settingsMenu:pixelScaleInfo"),
        note: aC ? DC("settingsMenu:pixelScaleLowered") : void 0,
        format: CC => `${CC}x`,
        labelAction: bC
      })
    }

    function Gl() {
      const {
        t: CC
      } = (0, AC.E)();
      return (0, cC.jsx)(vC.P, {
        ariaLabel: CC("settingsMenu:pixelScaleAutoLabel"),
        onClick: () => {
          (0, Wl.e)("pixelScale"), jC.e.setClientEscMenuOptions({
            pixelScale: (0, XC.getDeviceDefaultPixelScale)()
          }), (0, ml.d)()
        },
        children: CC("settingsMenu:pixelScaleAuto")
      })
    }
    var gl = lC(35759),
      zl = lC(5551),
      Yl = lC(35763);

    function Nl(CC) {
      let {
        hitFreeze: DC,
        hitFreezeFull: lC
      } = CC;
      return DC ? lC ? "full" : "light" : "off"
    }

    function pl(CC) {
      var DC, aC, KC;
      let {
        minChunkAddDist: LC,
        getValue: vC,
        onChange: bC,
        setApplySettingsCallback: hC
      } = CC;
      const {
        t: kC
      } = (0, AC.E)(), {
        clientEscMenuOptions: QC
      } = (0, jC.n)(["clientEscMenuOptions", "showDistantNametags"]), rC = (0, oC.useRef)(vC("showFog")), iC = (0, oC.useRef)(QC.antiAliasing), RC = (0, oC.useRef)(QC.useWebGpu), [EC, xC] = (0, oC.useState)(null), [nC, wC] = (0, oC.useState)(!1), [BC, sC] = (0, oC.useState)((() => (0, Zl.h)(XC.featureFlags.settings.canUseShaderPacks))), [ZC] = (0, oC.useState)((() => jC.e.isWebGpuDefaultOff())), [UC] = (0, oC.useState)(Bl.o), [TC] = (0, oC.useState)((() => !0 === yl.i.getItem(ID.nc))), [dC] = (0, oC.useState)((() => jC.e.isWebGpuOnStored()));
      (0, oC.useEffect)((() => {
        let CC = !1;
        return (0, XC.hasUsableWebGpuAdapter)().then((async DC => {
          const lC = TC || dC,
            oC = !DC && tl.I && await (0, Yl.d)(lC);
          CC || (xC(DC || oC), wC(oC))
        })), (0, Zl.n)(XC.featureFlags.settings.canUseShaderPacks) && (0, sl.h)().then((async DC => {
          const oC = null !== DC && await async function(CC) {
            const [{
              isShaderPackActive: DC
            }, {
              loadPageShaderPackCompiler: oC
            }] = await Promise.all([lC.e(156).then((() => lC(7886))), Promise.all([lC.e(92), lC.e(153), lC.e(155)]).then((() => lC(7851)))]);
            return DC(CC, await oC())
          }(DC);
          CC || sC(oC)
        })), () => {
          CC = !0
        }
      }), [TC, dC]);
      const MC = (!(BC && !TC) || !nC) && EC,
        IC = function(CC, DC, lC, oC, aC) {
          return (0, Ul.e)(lC, oC) && !0 === DC ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== DC ? "settingsMenu:newWebGpu" : aC ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: CC && !1 !== DC,
            disabled: !0 !== DC
          }
        }(QC.useWebGpu, MC, BC, ZC, UC),
        eC = (QC.useWebGpu || (0, Ul.e)(BC, ZC)) && BC && !0 === MC,
        qC = (0, yC.h)("lightingOverride"),
        tC = !(0, Tl.O)(qC);
      let FC = "settingsMenu:enableLighting";
      tC && (FC = qC ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const JC = CC => {
          var DC, lC, oC;
          const aC = null !== (DC = CC.showFog) && void 0 !== DC ? DC : vC("showFog"),
            PC = null !== (lC = CC.antiAliasing) && void 0 !== lC ? lC : QC.antiAliasing,
            AC = null !== (oC = CC.useWebGpu) && void 0 !== oC ? oC : QC.useWebGpu,
            KC = !tl.I && aC !== rC.current || PC !== iC.current || AC !== RC.current;
          hC(KC ? () => uC.g : null)
        },
        OC = (0, yC.h)("fogChunkDistanceOverride"),
        VC = (0, yC.h)("fogBlockDistanceOverride"),
        HC = !(0, Tl.O)(OC) || !(0, Tl.O)(VC),
        WC = HC ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [mC, fC] = (0, jl.e)(LC),
        [GC, gC] = (0, zl.i)(LC),
        zC = kC("settingsMenu:chunkLoadDistanceDeviceLimit"),
        YC = GC < mC,
        NC = Math.min(null !== (DC = vC("chunkHorizAddDist")) && void 0 !== DC ? DC : LC[0], GC),
        pC = !HC && function(CC, DC) {
          return !0 === CC.showFog && CC.fogChunkDistance > DC
        }(QC, NC);
      return (0, cC.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, cC.jsx)(uC.f, {
          name: kC("settingsMenu:horizontalChunkLoadDistance"),
          min: LC[0],
          max: mC,
          selectableMax: GC,
          cappedNote: zC,
          step: 1,
          initValue: NC,
          onChange: CC => {
            !0 === vC("showFog") && CC < vC("fogChunkDistance") && bC("fogChunkDistance", CC), bC("chunkHorizAddDist", CC), dl.h.zb("updatedChunkLoadDist")
          },
          circleInfoText: kC("settingsMenu:chunkLoadDistanceInfo")
        }), (0, cC.jsx)(uC.f, {
          name: kC("settingsMenu:verticalChunkLoadDistance"),
          min: LC[1],
          max: fC,
          selectableMax: gC,
          cappedNote: YC ? void 0 : zC,
          step: 1,
          initValue: Math.min(null !== (aC = vC("chunkVertAddDist")) && void 0 !== aC ? aC : LC[1], gC),
          onChange: CC => {
            bC("chunkVertAddDist", CC), dl.h.zb("updatedChunkLoadDist")
          },
          circleInfoText: kC("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, cC.jsx)(uC.c, {
          label: kC("settingsMenu:chunkFadeIn"),
          checked: QC.chunkFadeIn,
          onClick: CC => {
            jC.e.setClientEscMenuOptions({
              chunkFadeIn: CC
            })
          },
          circleInfoText: kC("settingsMenu:chunkFadeInInfo")
        }), SC.devTools.supports("chunkBorders") && (0, cC.jsx)(uC.c, {
          label: kC("settingsMenu:showChunkBorders"),
          checked: QC.showChunkBorders,
          onClick: CC => {
            jC.e.setClientEscMenuOptions({
              showChunkBorders: CC
            })
          },
          circleInfoText: kC("settingsMenu:showChunkBordersInfo")
        }), (0, cC.jsx)(uC.c, {
          label: kC(FC),
          checked: QC.enableLighting,
          onClick: CC => {
            jC.e.setClientEscMenuOptions({
              enableLighting: CC
            })
          },
          disabled: tC
        }), (0, cC.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, cC.jsx)(uC.c, {
            label: kC(WC),
            checked: QC.showFog,
            onClick: CC => {
              JC({
                showFog: CC
              }), jC.e.setClientEscMenuOptions({
                showFog: CC
              })
            },
            disabled: HC,
            className: PC()({
              SettingBoxWarning: pC
            })
          }), (0, cC.jsx)(uC.f, {
            name: kC("settingsMenu:fogChunkDistance"),
            min: LC[0],
            max: Sl.c.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (KC = QC.fogChunkDistance) && void 0 !== KC ? KC : LC[0],
            onChange: CC => {
              jC.e.setClientEscMenuOptions({
                fogChunkDistance: CC
              }), dl.h.zb("fogChunkDistanceChanged", CC)
            },
            circleInfoText: kC("settingsMenu:fogChunkDistanceInfo"),
            disabled: HC || !1 === vC("showFog"),
            className: PC()({
              SettingBoxWarning: pC
            })
          }), pC && (0, cC.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: kC("settingsMenu:fogChunkDistanceInfo")
          })]
        }), !tl.I && (0, cC.jsx)(uC.c, {
          label: kC(eC ? "settingsMenu:disableBlockTextureAtlasUnavailableWithShaderPack" : "settingsMenu:disableBlockTextureAtlas"),
          checked: !eC && QC.disableTexAtlas,
          onClick: CC => {
            jC.e.setClientEscMenuOptions({
              disableTexAtlas: CC
            })
          },
          circleInfoText: kC("settingsMenu:disableBlockTextureAtlasInfo"),
          disabled: eC
        }), (0, cC.jsx)(ql, {}), (0, cC.jsx)(uC.c, {
          label: kC("settingsMenu:disableViewBobbing"),
          checked: QC.disableBobbing,
          onClick: CC => {
            jC.e.setClientEscMenuOptions({
              disableBobbing: CC
            })
          },
          circleInfoText: kC("settingsMenu:disableViewBobbingInfo")
        }), tl.I && (0, cC.jsx)(uC.d, {
          label: kC("settingsMenu:hitFreeze"),
          options: [{
            value: "off",
            label: kC("general:off")
          }, {
            value: "light",
            label: kC("settingsMenu:hitFreezeLight")
          }, {
            value: "full",
            label: kC("settingsMenu:hitFreezeFull")
          }],
          value: Nl(QC),
          onChange: CC => {
            jC.e.setClientEscMenuOptions({
              hitFreeze: "off" !== CC,
              hitFreezeFull: "full" === CC
            })
          },
          circleInfoText: kC("settingsMenu:hitFreezeInfo")
        }), (0, cC.jsx)(uC.c, {
          label: kC("settingsMenu:antiAliasing"),
          checked: QC.antiAliasing,
          onClick: CC => {
            JC({
              antiAliasing: CC
            }), (0, Wl.j)("antiAliasing"), jC.e.setClientEscMenuOptions({
              antiAliasing: CC
            })
          },
          circleInfoText: kC("settingsMenu:antiAliasingInfo")
        }), (0, cC.jsx)(fl, {}), (0, cC.jsx)(uC.c, {
          label: kC("settingsMenu:pixelSmoothing"),
          checked: QC.pixelSmoothing,
          onClick: CC => {
            jC.e.setClientEscMenuOptions({
              pixelSmoothing: CC
            })
          },
          circleInfoText: kC("settingsMenu:pixelSmoothingInfo")
        }), tl.I && (0, cC.jsx)(uC.c, {
          label: kC("settingsMenu:distantNametags"),
          checked: (0, gl.b)(),
          onClick: CC => {
            jC.e.set({
              showDistantNametags: CC
            })
          },
          circleInfoText: kC("settingsMenu:distantNametagsInfo")
        }), (0, cC.jsx)(uC.c, {
          label: kC(IC.translationKey),
          checked: IC.checked,
          onClick: CC => {
            JC({
              useWebGpu: CC
            }), jC.e.setClientEscMenuOptions({
              useWebGpu: CC
            })
          },
          circleInfoText: kC("settingsMenu:newWebGpuInfo"),
          disabled: IC.disabled
        })]
      })
    }
    var Co = lC(5466),
      Do = lC(10250),
      oo = lC(35772),
      ao = lC(10256),
      Po = lC(10304),
      Ao = lC(35775);
    const Ko = {
        color: 16777215,
        name: "white"
      },
      Lo = {
        color: 0,
        name: "black"
      },
      vo = [Ko, {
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
      }, Lo],
      bo = [Lo, Ko];

    function co(CC) {
      return `${CC} px`
    }

    function ho(CC) {
      return `${CC}%`
    }

    function ko(CC) {
      let {
        settings: DC,
        onChange: lC
      } = CC;
      const {
        t: oC
      } = (0, AC.E)(), aC = (CC, oC) => {
        lC((0, Ao.v)(DC, CC, oC))
      }, PC = function(CC, lC) {
        let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : co;
        const {
          min: PC,
          max: AC,
          step: KC
        } = Ao.e[CC];
        return (0, cC.jsx)(uC.f, {
          name: lC,
          min: PC,
          max: AC,
          step: KC,
          initValue: DC[CC],
          format: oC,
          onChange: DC => {
            aC(CC, DC)
          }
        }, CC)
      }, KC = (CC, lC, PC) => (0, cC.jsx)(Po.b, {
        label: CC,
        value: (0, Ao.k)(DC[lC]),
        swatches: PC.map((CC => {
          let {
            color: DC,
            name: lC
          } = CC;
          return {
            colour: (0, Ao.k)(DC),
            label: oC(`crosshairSettings:color_${lC}`)
          }
        })),
        customLabel: oC("crosshairSettings:customColor"),
        onChange: CC => {
          const DC = (0, Ao.r)(CC);
          null !== DC && aC(lC, DC)
        }
      }), LC = ["lines", "dot", "circle"].filter((CC => DC[CC])), vC = (CC, lC, oC) => (0, cC.jsx)(uC.c, {
        label: lC,
        checked: DC[CC],
        disabled: 1 === LC.length && LC[0] === CC,
        circleInfoText: oC,
        onClick: DC => {
          aC(CC, DC)
        }
      }, CC), bC = "shapes" === DC.style;
      return (0, cC.jsxs)(cC.Fragment, {
        children: [(0, cC.jsx)(uC.d, {
          label: oC("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: oC("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: oC("crosshairSettings:styleShapes")
          }],
          value: DC.style,
          onChange: CC => {
            aC("style", CC)
          }
        }), KC(oC("crosshairSettings:color"), "color", vo), PC("opacity", oC("crosshairSettings:opacity"), ho), !bC && PC("size", oC("crosshairSettings:size"), ho), bC && (0, cC.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [vC("lines", oC("crosshairSettings:lines")), DC.lines && PC("lineLength", oC("crosshairSettings:lineLength")), DC.lines && PC("lineThickness", oC("crosshairSettings:lineThickness")), DC.lines && PC("gap", oC("crosshairSettings:gap")), DC.lines && vC("tStyle", oC("crosshairSettings:tStyle"))]
        }), bC && (0, cC.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [vC("dot", oC("crosshairSettings:dot")), DC.dot && PC("dotSize", oC("crosshairSettings:dotSize"))]
        }), bC && (0, cC.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [vC("circle", oC("crosshairSettings:circle")), DC.circle && PC("circleRadius", oC("crosshairSettings:circleRadius")), DC.circle && PC("circleThickness", oC("crosshairSettings:circleThickness"))]
        }), (0, cC.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [PC("outline", oC("crosshairSettings:outline"), (CC => CC > 0 ? co(CC) : oC("crosshairSettings:off"))), DC.outline > 0 && KC(oC("crosshairSettings:outlineColor"), "outlineColor", bo)]
        }), vC("growOnClick", oC("crosshairSettings:growOnClick")), bC && vC("forGuns", oC("crosshairSettings:forGuns"), oC("crosshairSettings:forGunsInfo"))]
      })
    }
    var Qo = lC(100),
      ro = lC(1413),
      yo = lC(14301),
      io = lC(15510),
      Xo = lC(16995),
      Ro = lC(17508);
    const Eo = ["sky", "grass", "stone", "sand", "snow", "night"],
      xo = "4rem";

    function no(CC) {
      return {
        backgroundImage: `url(${CC})`,
        backgroundSize: `${xo} ${xo}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function wo(CC) {
      return {
        ...(() => {
          switch (CC) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return no(yo);
            case "stone":
              return no(io);
            case "sand":
              return no(Xo);
            case "snow":
              return no(Ro);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function uo(CC) {
      return Object.freeze({
        ...Ao.h,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...CC
      })
    }
    const jo = [{
        id: "default",
        settings: Ao.h
      }, {
        id: "cross",
        settings: uo({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: uo({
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
        settings: uo({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: uo({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: uo({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: uo({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: uo({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      So = ["growOnClick", "forGuns"];
    var Bo = lC(35778);

    function so(CC) {
      let {
        label: DC,
        selected: lC,
        onClick: oC,
        className: aC,
        style: AC,
        children: KC
      } = CC;
      return (0, cC.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": lC,
        title: DC,
        "aria-label": DC,
        "data-pad-focusable": !0,
        className: PC()("CrosshairBackdropSwatch", aC, {
          Selected: lC
        }),
        style: AC,
        onClick: oC,
        children: KC
      })
    }

    function Zo(CC) {
      let {
        backdrop: DC,
        onChange: lC,
        game: oC
      } = CC;
      const {
        t: aC
      } = (0, AC.E)();
      return (0, cC.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": aC("crosshairSettings:background"),
        children: [oC && (0, cC.jsx)(so, {
          label: aC("crosshairSettings:bg_game"),
          selected: oC.selected,
          onClick: oC.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, cC.jsx)(KC.b, {
            name: "cube"
          })
        }), Eo.map((CC => (0, cC.jsx)(so, {
          label: aC(`crosshairSettings:bg_${CC}`),
          selected: !(null !== oC && void 0 !== oC && oC.selected) && CC === DC,
          style: wo(CC),
          onClick: () => {
            lC(CC)
          }
        }, CC)))]
      })
    }

    function Uo(CC) {
      let {
        settings: DC,
        touch: lC,
        backdrop: oC,
        onChange: aC
      } = CC;
      const {
        t: KC
      } = (0, AC.E)(), LC = function(CC) {
        var DC;
        return null !== (DC = jo.find((DC => (0, Ao.u)(DC.settings, CC, So)))) && void 0 !== DC ? DC : null
      }(DC);
      return (0, cC.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": KC("crosshairSettings:presets"),
        children: jo.map((CC => {
          const AC = (null === LC || void 0 === LC ? void 0 : LC.id) === CC.id;
          return (0, cC.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": AC,
            "data-pad-focusable": !0,
            className: PC()("CrosshairPreset", {
              Selected: AC
            }),
            onClick: () => {
              aC(function(CC, DC) {
                return {
                  ...DC.settings,
                  growOnClick: CC.growOnClick,
                  forGuns: CC.forGuns
                }
              }(DC, CC))
            },
            children: [(0, cC.jsx)("div", {
              className: "CrosshairPresetStage",
              style: wo(oC),
              children: (0, cC.jsx)(Bo.c, {
                settings: CC.settings,
                touch: lC,
                inPreview: !0
              })
            }), (0, cC.jsx)("div", {
              className: "CrosshairPresetName",
              children: KC(`crosshairSettings:preset_${CC.id}`)
            })]
          }, CC.id)
        }))
      })
    }
    var To = lC(1925);

    function Mo(CC, DC) {
      const [lC, aC] = (0, oC.useState)(!1), PC = () => {
        aC(!1)
      }, [AC, KC] = (0, oC.useState)(!1), LC = (0, oC.useRef)({
        growOnClick: CC.growOnClick,
        forGuns: CC.forGuns
      });
      (0, oC.useEffect)((() => {
        const DC = LC.current;
        LC.current = {
          growOnClick: CC.growOnClick,
          forGuns: CC.forGuns
        }, (CC.growOnClick && !DC.growOnClick || CC.forGuns && !DC.forGuns) && KC(!0)
      }), [CC.growOnClick, CC.forGuns]), (0, oC.useEffect)((() => {
        if (!AC) return;
        const CC = setTimeout((() => {
          KC(!1)
        }), 600);
        return () => {
          clearTimeout(CC)
        }
      }), [AC]);
      const vC = lC || AC;
      return {
        view: {
          pressed: vC,
          spread: vC && CC.forGuns && !CC.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: CC => {
            !CC.target.closest(DC) && (0, To.b)(CC.currentTarget, CC.pointerId) && aC(!0)
          },
          onPointerUp: PC,
          onPointerCancel: PC,
          onLostPointerCapture: PC
        }
      }
    }

    function Io(CC) {
      let {
        settings: DC,
        touch: lC,
        backdrop: oC,
        className: aC,
        children: AC,
        label: KC
      } = CC;
      const LC = Mo(DC, ".CrosshairStageControls");
      return (0, cC.jsxs)("div", {
        className: PC()("CrosshairStage", aC),
        style: wo(oC),
        ...LC.handlers,
        children: [(0, cC.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": KC,
          children: (0, cC.jsx)(Bo.c, {
            settings: DC,
            touch: lC,
            inPreview: !0,
            ...LC.view
          })
        }), AC]
      })
    }
    const eo = "crosshairFullScreen";

    function qo(CC) {
      let {
        settings: DC,
        touch: lC,
        backdrop: aC,
        onBackdrop: LC,
        inGame: bC,
        onChange: hC,
        onClose: kC
      } = CC;
      const {
        t: QC
      } = (0, AC.E)(), rC = (0, oC.useRef)(null);
      (0, ro.r)("popup", rC, kC),
      function(CC) {
        const DC = (0, oC.useRef)(CC);
        DC.current = CC, (0, oC.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [eo]: !0
          }, "");
          let CC = !1;
          const lC = () => {
            CC = !0, DC.current()
          };
          return window.addEventListener("popstate", lC), () => {
            var DC;
            window.removeEventListener("popstate", lC), !CC && null !== (DC = window.history.state) && void 0 !== DC && DC[eo] && window.history.back()
          }
        }), [])
      }(kC);
      const yC = (0, oC.useRef)(kC);
      yC.current = kC, (0, oC.useEffect)((() => {
        function CC(CC) {
          "Escape" === CC.key && (CC.stopPropagation(), yC.current())
        }
        return window.addEventListener("keydown", CC, !0), () => {
          window.removeEventListener("keydown", CC, !0)
        }
      }), []);
      const iC = Mo(DC, ".CrosshairFullScreenPanel"),
        [XC, RC] = (0, oC.useState)(!0),
        EC = XC && bC;
      (0, oC.useEffect)((() => {
        if (EC) return jC.e.set({
          crosshairGameView: !0
        }), () => {
          jC.e.set({
            crosshairGameView: !1
          })
        }
      }), [EC]);
      const [xC, nC] = (0, oC.useState)(!0);
      return (0, Qo.createPortal)((0, cC.jsxs)("div", {
        ref: rC,
        className: "CrosshairFullScreen",
        style: EC ? void 0 : wo(aC),
        ...iC.handlers,
        children: [(0, cC.jsx)(Bo.c, {
          settings: DC,
          touch: lC,
          inEditor: !0,
          ...iC.view
        }), (0, cC.jsxs)("div", {
          className: PC()("CrosshairFullScreenPanel", {
            Collapsed: !xC
          }),
          children: [(0, cC.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, cC.jsx)(Zo, {
              backdrop: aC,
              onChange: CC => {
                RC(!1), LC(CC)
              },
              game: bC ? {
                selected: EC,
                onSelect: () => {
                  RC(!0)
                }
              } : void 0
            }), (0, cC.jsx)(vC.P, {
              className: "CrosshairPanelToggle",
              ariaLabel: QC(xC ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                nC(!xC)
              },
              children: (0, cC.jsx)(KC.b, {
                name: xC ? "caret-up" : "pen"
              })
            }), (0, cC.jsx)(vC.f, {
              className: "CrosshairFullScreenDone",
              onClick: kC,
              padDefaultFocus: !0,
              children: QC("crosshairSettings:done")
            })]
          }), xC && (0, cC.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, cC.jsx)(Uo, {
              settings: DC,
              touch: lC,
              backdrop: aC,
              onChange: hC
            }), (0, cC.jsx)(ko, {
              settings: DC,
              onChange: hC
            })]
          })]
        })]
      }), document.body)
    }
    var to = lC(3963),
      Fo = lC(35788);

    function Jo(CC) {
      let {
        settings: DC,
        onChange: lC
      } = CC;
      const {
        t: aC
      } = (0, AC.E)(), LC = (0, Fo.i)(DC), [bC, hC] = (0, to.g)(), [kC, QC] = (0, oC.useState)(!1), rC = (0, oC.useRef)(null), [yC, iC] = (0, to.g)(), [XC, RC] = (0, oC.useState)(!1);
      return (0, cC.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, cC.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, cC.jsxs)(vC.P, {
            className: PC()("CrosshairCopy", {
              ActiveSecondaryButton: bC
            }),
            onClick: () => {
              (0, to.d)(LC, {
                useShareSheet: !1,
                onOutcome: CC => {
                  QC("failed" === CC), "copied" === CC && hC()
                }
              })
            },
            children: [(0, cC.jsx)(KC.b, {
              name: bC ? "check" : "copy"
            }), " ", aC(bC ? "general:copied" : "crosshairSettings:copy")]
          }), (0, cC.jsx)(nC.c, {
            className: "CrosshairPaste",
            domRef: rC,
            ariaLabel: aC("crosshairSettings:paste"),
            placeholderText: aC("crosshairSettings:paste"),
            onValueChange: CC => {
              const DC = (0, Fo.h)(CC);
              RC(!DC && CC.trim().length >= Fo.e), DC && (lC(DC), rC.current.value = "", iC())
            }
          })]
        }), kC && (0, cC.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: LC,
          "aria-label": aC("crosshairSettings:copy"),
          onFocus: CC => {
            CC.currentTarget.select()
          }
        }), (0, cC.jsxs)("div", {
          "aria-live": "polite",
          children: [XC && (0, cC.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: aC("crosshairSettings:pasteInvalid")
          }), yC && !XC && (0, cC.jsx)("div", {
            className: "CrosshairShareNote",
            children: aC("crosshairSettings:applied")
          })]
        })]
      })
    }
    var Oo = lC(35797);
    let Vo = "sky";

    function Ho(CC) {
      let {
        showing: DC
      } = CC;
      const {
        t: lC
      } = (0, AC.E)(), {
        isTouchScreen: aC,
        gameState: PC,
        clientEscMenuOptions: LC
      } = (0, jC.n)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), bC = (0, Oo.h)(), [hC, kC] = (0, oC.useState)(Vo), QC = CC => {
        Vo = CC, kC(CC)
      }, [rC, yC] = (0, oC.useState)(!1);
      return (0, oC.useEffect)((() => {
        DC || yC(!1)
      }), [DC]), (0, cC.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, cC.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, cC.jsx)(Io, {
            className: "CrosshairPreviewStage",
            settings: bC,
            touch: aC,
            backdrop: hC,
            label: lC("crosshairSettings:preview"),
            children: (0, cC.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, cC.jsx)(Zo, {
                backdrop: hC,
                onChange: QC
              }), (0, cC.jsxs)(vC.P, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  yC(!0)
                },
                children: [(0, cC.jsx)(KC.b, {
                  name: "expand"
                }), " ", lC("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, cC.jsx)("div", {
          className: "SettingBox",
          children: (0, cC.jsx)(Uo, {
            settings: bC,
            touch: aC,
            backdrop: hC,
            onChange: Oo.d
          })
        }), (0, cC.jsx)(Jo, {
          settings: bC,
          onChange: Oo.d
        }), aC && (0, cC.jsx)(ao.c, {
          note: (0, oo.d)(aC, LC.touchActionButtons) ? lC("crosshairSettings:touchNote") : void 0
        }), (0, cC.jsx)(ko, {
          settings: bC,
          onChange: Oo.d
        }), rC && (0, cC.jsx)(qo, {
          settings: bC,
          touch: aC,
          backdrop: hC,
          onBackdrop: QC,
          inGame: "inGame" === PC,
          onChange: Oo.d,
          onClose: () => {
            yC(!1)
          }
        })]
      })
    }
    var Wo = lC(10253),
      mo = lC(1647),
      fo = lC(6152),
      Go = lC(35802),
      go = lC(5218),
      zo = lC(2267),
      Yo = lC(812);
    const No = (0, oC.memo)((function() {
      const {
        clientEscMenuOptions: CC
      } = (0, jC.n)(["clientEscMenuOptions"]), {
        recording: DC,
        clipping: lC,
        hasClipBuffer: aC
      } = (0, pD.g)("replayRecorder"), AC = (0, pD.e)("connectedGame", (CC => CC.replay)), KC = (0, go.l)(), LC = !1 === (0, yC.h)("canRecordReplays");
      (0, oC.useEffect)((() => {
        RC.gameBridge.send("setRecorderPrefs", {
          clipping: CC.enableClipping,
          clipSeconds: CC.clipDurationSeconds
        })
      }), [CC.enableClipping, CC.clipDurationSeconds]);
      const bC = KC || AC,
        hC = !bC && !LC,
        kC = DC || hC,
        QC = hC,
        rC = QC && lC && !DC;

      function iC() {
        kC && RC.gameBridge.send("toggleRecording", null)
      }
      return (0, cC.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, cC.jsxs)("div", {
          className: "SettingBox",
          children: [(0, cC.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: DC ? (0, cC.jsxs)(cC.Fragment, {
              children: [(0, cC.jsxs)(vC.J, {
                className: "ReplayViewerCategoryButton",
                onClick: iC,
                disabled: !kC,
                children: [(0, cC.jsx)("span", {
                  children: "Stop Recording"
                }), (0, cC.jsx)(zo.d, {
                  noaAction: "recordGame"
                })]
              }), (0, cC.jsx)(Go.d, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, cC.jsxs)(vC.f, {
              className: "ReplayViewerCategoryButton",
              onClick: iC,
              disabled: !kC,
              children: [(0, cC.jsx)("span", {
                children: "Start Recording"
              }), (0, cC.jsx)(zo.d, {
                noaAction: "recordGame"
              })]
            })
          }), LC && (0, cC.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), bC && !DC && (0, cC.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, cC.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, cC.jsx)(uC.c, {
            label: "Enable clipping",
            checked: CC.enableClipping,
            disabled: !QC,
            onClick: function(CC) {
              QC && jC.e.setClientEscMenuOptions({
                enableClipping: CC
              })
            },
            className: PC()({
              SettingBoxDisabled: !QC
            })
          }), (0, cC.jsx)(uC.f, {
            name: "Clip duration (seconds)",
            min: Yo.k,
            max: Yo.g,
            step: Yo.b,
            initValue: CC.clipDurationSeconds,
            onChange: function(CC) {
              jC.e.setClientEscMenuOptions({
                clipDurationSeconds: CC
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !QC || !CC.enableClipping
          })]
        }), (0, cC.jsxs)("div", {
          className: "SettingBox",
          children: [(0, cC.jsxs)(vC.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              rC && RC.gameBridge.send("saveClip", null)
            },
            disabled: !rC,
            children: [(0, cC.jsx)("span", {
              children: "Record clip"
            }), (0, cC.jsx)(zo.d, {
              noaAction: "recordClip"
            })]
          }), CC.enableClipping && !aC && QC && !DC && (0, cC.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), DC && (0, cC.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, cC.jsxs)("div", {
          className: "SettingBox",
          children: [(0, cC.jsxs)(vC.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, go.i)(!0), jC.e.set({
                openEverythingMenuName: null
              })
            },
            disabled: KC,
            children: [(0, cC.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, cC.jsx)(zo.d, {
              noaAction: "replayViewerOpen"
            })]
          }), KC && (0, cC.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, cC.jsxs)("div", {
          className: "SettingBox",
          children: [(0, cC.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, cC.jsx)("iframe", {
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
    var po = lC(2178);
    const Ca = {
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
        icon: () => (0, cC.jsx)("svg", {
          className: "svg-inline--fa",
          viewBox: "0 0 640 512",
          "aria-hidden": "true",
          children: (0, cC.jsx)("path", {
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
      yQ: {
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

    function Da() {
      return Promise.all([lC.e(92), lC.e(153), lC.e(152), lC.e(148)]).then((() => lC(43405))).then((CC => ({
        default: CC.ShaderPackCategory
      })), (CC => (console.error("Failed to load the shader pack settings", CC), {
        default: la
      })))
    }

    function la() {
      const {
        t: CC
      } = (0, AC.E)();
      return (0, cC.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: CC("shaderPack:tabLoadFailed")
      })
    }
    var oa = lC(1642),
      aa = lC(216);
    const Pa = /party\s*voice/i;
    let Aa = !1;

    function Ka(CC) {
      return Object.keys(CC).some((CC => CC.startsWith("__reactFiber$")))
    }
    const La = ".MenuSideBarBody, .MenuSideBarSection";

    function va(CC) {
      var DC;
      return (null !== (DC = CC.textContent) && void 0 !== DC ? DC : "").replace(/\s+/g, " ").trim()
    }

    function ba(CC) {
      for (const DC of function(CC) {
          const DC = new Set;
          for (const lC of CC.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) DC.add(lC);
          for (const lC of [CC, ...CC.querySelectorAll(La)])
            for (const CC of lC.children) DC.add(CC);
          return [...DC]
        }(CC))
        if (!Ka(DC) || !DC.matches(La) && Pa.test(va(DC))) return DC;
      return null
    }

    function ca(CC) {
      return CC.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const ha = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function ka(CC) {
      const DC = document.createTreeWalker(CC, NodeFilter.SHOW_TEXT, {
        acceptNode: CC => {
          var DC, lC;
          return ha.has(null !== (DC = null === (lC = CC.parentElement) || void 0 === lC ? void 0 : lC.tagName.toUpperCase()) && void 0 !== DC ? DC : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let PC = DC.nextNode(); null !== PC; PC = DC.nextNode()) {
        var lC;
        const CC = (null !== (lC = PC.textContent) && void 0 !== lC ? lC : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== CC) {
          var oC, aC;
          return (null !== (oC = null === (aC = CC.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === aC ? void 0 : aC[0]) && void 0 !== oC ? oC : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function Qa(CC, DC) {
      const lC = ca(DC).slice(0, 40) || "blank";
      return `${(ca(CC.toLowerCase())||"none").slice(0,Math.max(23,aa.cb-1-lC.length))}:${lC}`.slice(0, aa.cb)
    }
    const ra = ["bug", "feedback"],
      ya = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      ia = ["idea", "balance", "like", "dislike", "other"],
      Xa = {
        bug: ya,
        feedback: ia
      },
      Ra = ["minor", "moderate", "urgent"],
      Ea = ["image/png", "image/jpeg", "image/webp"],
      xa = [...Ea, "video/mp4", "video/webm"];
    const na = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      wa = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var ua = lC(35807),
      ja = lC(191),
      Sa = lC(1331);
    const Ba = 1024 * Number.parseInt("32KB", 10),
      sa = ["recentErrors", "deviceLines"];

    function Za(CC) {
      var DC;
      return (new TextEncoder).encode(null !== (DC = JSON.stringify(CC)) && void 0 !== DC ? DC : "").length
    }

    function Ua(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var CC, DC;
          const lC = null !== (CC = null === (DC = ZC.userContextManager.peekCurrentUserContext()) || void 0 === DC ? void 0 : DC.getMetricsCookies()) && void 0 !== CC ? CC : null;
          return Ba - (null === lC ? 4096 : Za(lC) + 512)
        }(),
        lC = CC;
      for (const oC of sa) {
        if (Za(lC) <= DC) break;
        const CC = {
          ...lC.context
        };
        delete CC[oC], lC = {
          ...lC,
          context: CC
        }
      }
      return lC
    }
    var Ta = lC(710),
      da = lC(1355),
      Ma = lC(1731),
      Ia = lC(1941),
      ea = lC(4296),
      qa = lC(1541),
      ta = lC(759);
    async function Fa(CC, DC) {
      let lC;
      const oC = new Promise((CC => {
        lC = setTimeout((() => {
          CC(!1)
        }), DC)
      }));
      try {
        return await Promise.race([CC.then((() => !0)), oC])
      } finally {
        clearTimeout(lC)
      }
    }
    var Ja = lC(748),
      Oa = lC(1550),
      Va = lC(2055);
    async function Ha(CC) {
      const DC = na,
        oC = (0, ta.g)(),
        aC = {
          build: "" === oC ? String(Ta.c) : `${Ta.c}+${oC}`,
          client: tl.y.client,
          site: sC.siteUsed,
          userAgent: navigator.userAgent.slice(0, DC.userAgentLength),
          language: oD.e.get().getCurrentLanguageCode()
        },
        PC = (0, Ja.peekVisitSessionId)();
      null !== PC && (aC.visitSessionId = PC);
      const AC = (0, Ma.b)().route.slice(0, DC.routeLength);
      "" !== AC && (aC.route = AC);
      const KC = (0, ea.l)();
      null !== KC && (aC.replayRecordingId = KC);
      const LC = Ia.d.appHello;
      if (LC) {
        aC.app = {
          platform: LC.platform
        };
        const CC = [LC.appVersion, "" === LC.build ? "" : `(${LC.build})`].filter(Boolean).join(" ");
        "" !== CC && (aC.app.version = CC.slice(0, DC.stringLength))
      }
      const vC = (0, Oa.j)();
      null !== vC.renderBackend && (aC.renderBackend = vC.renderBackend.slice(0, DC.stringLength));
      const bC = (0, qa.e)();
      if (null !== bC.gameNameWithVariation) {
        aC.game = bC.gameNameWithVariation, null !== bC.lobbyName && (aC.lobby = (0, da.E)(bC.lobbyName) ? String(bC.lobbyName) : "private");
        const CC = function(CC) {
          if (null !== CC) try {
            return new URL(CC).host || void 0
          } catch {
            return
          }
        }(bC.websocketUrl);
        void 0 !== CC && (aC.serverId = CC.slice(0, DC.stringLength)), null !== vC.fps && (aC.fps = Math.round(10 * vC.fps) / 10), null !== vC.pingMs && (aC.pingMs = Math.round(vC.pingMs))
      } else void 0 !== CC && "" !== CC && (aC.game = CC.slice(0, DC.stringLength));
      const cC = function() {
        const CC = na.recentErrorFieldLength;
        return (0, Va.n)().slice(-na.recentErrors).map((DC => {
          let {
            atMs: lC,
            kind: oC,
            code: aC,
            message: PC,
            fingerprint: AC
          } = DC;
          const KC = {
            atMs: Math.round(lC),
            kind: oC.slice(0, CC),
            code: aC.slice(0, CC),
            message: PC
          };
          return null !== AC && (KC.fingerprint = AC), KC
        }))
      }();
      cC.length > 0 && (aC.recentErrors = cC);
      const hC = await async function() {
        let CC;
        return await Fa((async () => {
          const DC = await lC.e(35).then((() => lC(35686)));
          await Fa(DC.clientHintsRead, 300), CC = DC.debugDeviceLines().slice(0, na.deviceLines).map((CC => CC.slice(0, na.deviceLineLength)))
        })().catch((CC => {
          console.warn("The player report's device lines didn't load", CC)
        })), 1500), CC
      }();
      return void 0 !== hC && (aC.deviceLines = hC), aC
    }
    var Wa = lC(341),
      ma = lC(5315);
    let fa = null,
      Ga = !1,
      ga = null,
      za = 0;
    const Ya = new Set;

    function Na() {
      return !0 === fa && !Ga
    }

    function pa() {
      for (const DC of [...Ya]) try {
        DC()
      } catch (CC) {
        console.warn("A player report listener threw", CC)
      }
    }

    function CP() {
      return null !== ga || null !== fa || performance.now() < za || (ga = (0, ma.h)(Wa.x).catch((CC => (console.warn("The player reports flag couldn't be read", CC), null))).then((CC => {
        if (ga = null, null === CC) return void(za = performance.now() + 6e4);
        const DC = Na();
        fa = CC, Na() !== DC && pa()
      }))), Na()
    }

    function DP(CC) {
      const {
        maxAttachments: DC,
        contentTypes: lC
      } = function(CC) {
        return CC ? {
          maxAttachments: 2,
          contentTypes: Ea
        } : {
          maxAttachments: 5,
          contentTypes: xa
        }
      }(CC);
      return {
        maxFiles: DC,
        contentTypes: lC,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function lP() {
      return DP(function() {
        var CC;
        const DC = null === (CC = ZC.userContextManager.peekCurrentUserContext()) || void 0 === CC ? void 0 : CC.signedInAccountId();
        return void 0 === DC || null === DC
      }())
    }
    async function oP(CC, DC) {
      const lC = new Set,
        oC = new Set;
      return await Promise.all(CC.map((async CC => {
        const aC = DC[CC.index];
        void 0 === aC || oC.has(CC.index) || (oC.add(CC.index), await async function(CC, DC) {
          try {
            const lC = await fetch(CC.uploadUrl, {
                method: "PUT",
                headers: CC.headers,
                body: DC,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, Sa.u)(ua.o + (0, ua.q)(DC.size))
              }),
              oC = lC.ok || 412 === lC.status;
            return oC || console.warn(`A player report attachment's upload was answered ${lC.status}`), oC
          } catch (lC) {
            return console.warn("A player report attachment didn't upload", lC instanceof Error ? lC.name : ""), !1
          }
        }(CC, aC) && lC.add(CC.index))
      }))), DC.flatMap(((CC, DC) => lC.has(DC) ? [] : [DC]))
    }

    function aP(CC) {
      if (!(CC instanceof ja.e)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === CC.httpCode) {
        const DC = CC.responseBody,
          lC = function(CC) {
            return "string" === typeof CC && wa.includes(CC)
          }(null === DC || void 0 === DC ? void 0 : DC.reason) ? DC.reason : "invalid";
        return "disabled" === lC ? (function() {
          const CC = Na();
          Ga = !0, CC && pa()
        }(), {
          ok: !1,
          reason: lC
        }) : "rateLimited" === lC ? {
          ok: !1,
          reason: lC
        } : {
          ok: !1,
          reason: "refused",
          refusal: lC
        }
      }
      return 429 === CC.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === CC.httpCode || 400 === CC.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function PP(CC) {
      return (0, ZC.postJsonWithMetricsCookiesAndJsonResponse)(`${dD.clientSideServerUrls.indexUrl}/index/player-report/submit`, CC, {
        retries: 0
      })
    }
    async function AP(CC) {
      try {
        if (!1 === fa || Ga) return {
          ok: !1,
          reason: "disabled"
        };
        const lC = {
            ...CC,
            text: CC.text.trim(),
            files: [...CC.files]
          },
          oC = function(CC, DC) {
            let {
              kind: lC,
              category: oC,
              severity: aC,
              text: PC,
              files: AC
            } = CC;
            if (!(lC in Xa)) return "invalid";
            if (!Xa[lC].includes(oC)) return "badCategory";
            if ("bug" === lC && (void 0 === aC || !Ra.includes(aC))) return "badSeverity";
            if (PC.length < DC.minTextLength) return "textTooShort";
            if (PC.length > DC.maxTextLength) return "textTooLong";
            if (AC.length > DC.maxFiles) return "tooManyAttachments";
            for (const KC of AC) {
              if (!DC.contentTypes.includes(KC.type)) return "attachmentTypeNotAllowed";
              if (KC.size < 1) return "invalid";
              if (KC.size > DC.maxFileBytes) return "attachmentTooLarge"
            }
            return null
          }(lC, lP());
        if (null !== oC) return {
          ok: !1,
          reason: "refused",
          refusal: oC
        };
        const aC = lC.files.map((CC => ({
            contentType: CC.type,
            byteLength: CC.size
          }))),
          PC = await Ha(lC.game).catch((CC => (console.warn("A player report's context couldn't be read", CC), {}))),
          AC = {
            kind: lC.kind,
            category: lC.category,
            text: lC.text,
            attachments: aC,
            context: PC
          };
        let KC;
        "bug" === lC.kind && (AC.severity = lC.severity);
        try {
          KC = await async function(CC) {
            const DC = Ua(CC);
            try {
              return await PP(DC)
            } catch (lC) {
              const oC = Ua(CC, 0);
              if (!(lC instanceof ja.e) || 413 !== lC.httpCode || JSON.stringify(oC) === JSON.stringify(DC)) throw lC;
              return await PP(oC)
            }
          }(AC)
        } catch (DC) {
          return aP(DC)
        }
        const LC = !0 === KC.attachmentsRefused,
          vC = LC ? [] : await oP(Array.isArray(KC.uploads) ? KC.uploads : [], lC.files);
        return {
          ok: !0,
          reportId: String(KC.reportId),
          attachmentsFailed: vC.length,
          attachmentsRefused: LC
        }
      } catch (lC) {
        return console.warn("A player report couldn't be sent", lC instanceof Error ? lC.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var KP = lC(1615),
      LP = lC(4426);
    const vP = {
      kind: "bug",
      categories: {
        bug: null,
        feedback: null
      },
      severity: "minor",
      text: "",
      game: ""
    };
    let bP = vP,
      cP = null,
      hP = 0;

    function kP() {
      var CC;
      const DC = ZC.userContextManager.peekCurrentUserContextOwner();
      return null === DC ? null : null !== (CC = DC.signedInAccountId()) && void 0 !== CC ? CC : "guest"
    }

    function QP(CC, DC) {
      return CC.kind === DC.kind && CC.categories.bug === DC.categories.bug && CC.categories.feedback === DC.categories.feedback && CC.severity === DC.severity && CC.text === DC.text && CC.game === DC.game
    }

    function rP() {
      const CC = kP();
      return null !== CC && null !== cP && CC !== cP && iP(), {
        opened: bP,
        owner: null !== CC && void 0 !== CC ? CC : cP,
        confirmedSends: hP
      }
    }

    function yP(CC, DC) {
      bP = function(CC) {
        let {
          categories: DC,
          text: lC,
          game: oC
        } = CC;
        return null === DC.bug && null === DC.feedback && "" === lC && "" === oC
      }(CC) ? vP : CC, cP = null !== DC && void 0 !== DC ? DC : kP()
    }

    function iP() {
      bP = vP, cP = null
    }
    const XP = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      RP = {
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
      EP = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      xP = {
        minor: "feedback:severityMinor",
        moderate: "feedback:severityModerate",
        urgent: "feedback:severityUrgent"
      },
      nP = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      wP = 1048576;

    function uP(CC) {
      return CC.contentTypes.some((CC => CC.startsWith("video/")))
    }

    function jP(CC) {
      return {
        min: String(CC.minTextLength),
        max: String(CC.maxFiles),
        size: String(Math.floor(CC.maxFileBytes / wP))
      }
    }
    const SP = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function BP(CC, DC) {
      return "attachmentTypeNotAllowed" !== CC || uP(DC) ? SP[CC] : "feedback:fileTypeImages"
    }
    var sP = lC(4573);
    const ZP = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function UP(CC) {
      var DC;
      const lC = null === (DC = /\.([a-z0-9]+)$/i.exec(CC.name)) || void 0 === DC ? void 0 : DC[1].toLowerCase(),
        oC = "" === CC.type && void 0 !== lC ? ZP[lC] : void 0;
      return void 0 === oC ? CC : new File([CC], CC.name, {
        type: oC,
        lastModified: CC.lastModified
      })
    }

    function TP(CC, DC) {
      return CC.contentTypes.some((CC => CC === DC))
    }

    function dP(CC) {
      let {
        files: DC,
        onChange: lC,
        limits: aC,
        disabled: PC
      } = CC;
      const {
        t: LC
      } = (0, AC.E)(), bC = (0, oC.useRef)(null), [hC, kC] = (0, oC.useState)(null), QC = jP(aC);
      return (0, cC.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, cC.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, cC.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [uP(aC) && LC("feedback:attachHintClips", QC), !uP(aC) && LC("feedback:attachHintImages", QC)]
          }), (0, cC.jsx)("input", {
            ref: bC,
            type: "file",
            accept: aC.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: CC => {
              var oC;
              const PC = Array.from(null !== (oC = CC.target.files) && void 0 !== oC ? oC : []);
              CC.target.value = "";
              const AC = function(CC, DC, lC) {
                const oC = [...CC];
                let aC = null;
                for (const PC of DC.map(UP)) {
                  let CC = null;
                  TP(lC, PC.type) ? 0 === PC.size ? CC = "invalid" : PC.size > lC.maxFileBytes ? CC = "attachmentTooLarge" : oC.length >= lC.maxFiles && (CC = "tooManyAttachments") : CC = "attachmentTypeNotAllowed", null === CC ? oC.push(PC) : aC ??= CC
                }
                return {
                  files: oC,
                  refusal: aC
                }
              }(DC, PC, aC);
              kC(AC.refusal), lC(AC.files)
            }
          }), (0, cC.jsx)(vC.f, {
            className: "PlayerFeedbackAttachButton",
            disabled: PC || DC.length >= aC.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, sP.h)(bC.current)
            },
            children: LC("feedback:attach")
          })]
        }), DC.length > 0 && (0, cC.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: DC.map(((CC, oC) => {
            return (0, cC.jsxs)("li", {
              className: "PlayerFeedbackFile",
              children: [(0, cC.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: CC.name
              }), (0, cC.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (aC = CC.size, aC >= wP ? `${(aC/wP).toFixed(1)} MB` : `${Math.max(1,Math.round(aC/1024))} KB`)
              }), (0, cC.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": LC("feedback:removeFile", {
                  name: CC.name
                }),
                onClick: () => {
                  kC(null), lC(DC.filter(((CC, DC) => DC !== oC)))
                },
                children: (0, cC.jsx)(KC.b, {
                  name: "xmark"
                })
              })]
            }, `${oC}:${CC.name}`);
            var aC
          }))
        }), null !== hC && (0, cC.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: LC(BP(hC, aC), QC)
        })]
      })
    }

    function MP(CC, DC) {
      return CC.attachmentsRefused && DC > 0 ? "feedback:sentWithoutAttachments" : CC.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : "feedback:sent"
    }

    function IP(CC) {
      let {
        close: DC
      } = CC;
      const {
        t: lC
      } = (0, AC.E)(), {
        gameState: aC
      } = (0, jC.n)(["gameState"]), PC = lP(), [KC] = (0, oC.useState)(rP), {
        opened: LC
      } = KC, [vC, bC] = (0, oC.useState)(LC.kind), [hC, kC] = (0, oC.useState)(LC.categories), [QC, rC] = (0, oC.useState)(LC.severity), [yC, iC] = (0, oC.useState)(LC.text), [RC, EC] = (0, oC.useState)(LC.game), [xC, wC] = (0, oC.useState)([]), [uC, SC] = (0, oC.useState)(!1), [BC, sC] = (0, oC.useState)(null), ZC = (0, oC.useRef)(!0), UC = (0, oC.useRef)(!1), TC = (0, oC.useRef)(LC);
      TC.current = {
        kind: vC,
        categories: hC,
        severity: QC,
        text: yC,
        game: RC
      }, (0, oC.useEffect)((() => () => {
        ZC.current = !1, UC.current || function(CC, DC) {
          DC.confirmedSends !== hP && QP(CC, DC.opened) || yP(CC, DC.owner)
        }(TC.current, KC)
      }), [KC]);
      const dC = "bug" === vC,
        MC = hC[vC],
        IC = yC.trim(),
        eC = IC.length >= PC.minTextLength,
        qC = null !== MC && eC && !uC,
        tC = "inGame" !== aC,
        FC = !(0, XC.isMobileApp)(),
        JC = jP(PC),
        OC = async () => {
          if (null === MC || !qC) return;
          SC(!0), sC(null);
          const CC = RC.trim(),
            lC = {
              kind: vC,
              category: MC,
              ...dC ? {
                severity: QC
              } : {},
              text: IC,
              files: xC,
              ...tC && "" !== CC ? {
                game: CC
              } : {}
            },
            oC = TC.current;
          let aC;
          UC.current = !0, yP(oC, KC.owner);
          try {
            aC = await AP(lC)
          } catch (LC) {
            console.warn("The feedback form's report threw", LC), aC = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === aC.ok) return hP++, QP(bP, oC) && iP(), rl.k.showMessage({
            translationKey: MP(aC, xC.length)
          }), void DC();
          if (!ZC.current) {
            const CC = "disabled" === aC.reason ? "feedback:disabled" : function(CC) {
              const DC = kP();
              return QP(bP, CC) && (null === DC || null === cP || DC === cP)
            }(oC) ? "feedback:failedKept" : "feedback:failed";
            return void rl.k.showMessage({
              translationKey: CC
            })
          }
          const AC = function(CC, DC) {
            switch (CC.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return BP(CC.refusal, DC);
              default:
                return "feedback:failed"
            }
          }(aC, PC);
          UC.current = !1, SC(!1), sC(AC)
        }, VC = dC ? ya.map((CC => ({
          value: CC,
          label: lC(RP[CC])
        }))) : ia.map((CC => ({
          value: CC,
          label: lC(EP[CC])
        })));
      return (0, cC.jsxs)(KP.h, {
        className: "PlayerFeedbackForm",
        title: "feedback:title",
        confirm: {
          text: "feedback:send",
          onClick: () => {
            OC()
          },
          disabled: !qC,
          loading: uC
        },
        cancel: {
          text: "feedback:close",
          onClick: DC
        },
        padStartsOn: "content",
        children: [(0, cC.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: uC,
          children: (0, cC.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, cC.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, cC.jsx)(LP.b, {
                className: "PlayerFeedbackKind",
                ariaLabel: lC("feedback:title"),
                options: ra.map((CC => ({
                  value: CC,
                  label: lC(XP[CC])
                }))),
                value: vC,
                onChange: bC,
                padTabs: "1"
              })
            }), (0, cC.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, cC.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: lC("feedback:type")
              }), (0, cC.jsx)(YD.b, {
                options: VC,
                value: null !== MC && void 0 !== MC ? MC : "",
                placeholder: lC("feedback:chooseType"),
                disabled: uC,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: CC => {
                  kC(dC ? {
                    ...hC,
                    bug: CC.value
                  } : {
                    ...hC,
                    feedback: CC.value
                  })
                }
              }, vC)]
            }), dC && (0, cC.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, cC.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: lC("feedback:howBad")
              }), (0, cC.jsx)(LP.b, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: lC("feedback:howBad"),
                options: Ra.map((CC => ({
                  value: CC,
                  label: lC(xP[CC])
                }))),
                value: QC,
                onChange: rC
              })]
            }), tC && (0, cC.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, cC.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: lC("general:game")
              }), (0, cC.jsx)(nC.c, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: LC.game,
                placeholderText: lC("feedback:gamePlaceholder"),
                ariaLabel: lC("feedback:gamePlaceholder"),
                onValueChange: EC
              })]
            }), (0, cC.jsx)(nC.c, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: PC.maxTextLength,
              defaultValue: LC.text,
              placeholderText: lC(nP[vC]),
              ariaLabel: lC(nP[vC]),
              onValueChange: iC
            }), (0, cC.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, cC.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!eC && lC("feedback:tooShort", JC), eC && null === MC && lC("feedback:chooseTypeToSend")]
              }), (0, cC.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${yC.length} / ${PC.maxTextLength}`
              })]
            }), FC && (0, cC.jsx)(dP, {
              files: xC,
              onChange: wC,
              limits: PC,
              disabled: uC
            }), dC && (0, cC.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: lC("feedback:playerReportNote")
            })]
          })
        }), null !== BC && (0, cC.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: lC(BC, JC)
        })]
      })
    }

    function eP() {
      const [CC, DC] = (0, oC.useState)(CP);
      return (0, oC.useEffect)((() => {
        const CC = () => {
          DC(CP())
        };
        return CC(), lC = CC, Ya.add(lC), () => {
          Ya.delete(lC)
        };
        var lC
      }), []), CC
    }

    function qP() {
      cD.NotificationProvider.showCustomPopup({
        body: CC => (0, cC.jsx)(IP, {
          close: CC
        }),
        middleScreenPopupClassName: "PlayerFeedbackPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        unlockPointerKey: "playerFeedbackForm"
      })
    }
    const tP = (0, oC.lazy)((() => lC.e(314).then((() => lC(43392))).then((CC => ({
        default: CC.BloxdInformation
      }))))),
      FP = (0, oC.lazy)(Da);

    function JP(CC) {
      return CC ? "general" : "account"
    }
    const OP = new Map,
      VP = (0, oC.memo)((function(CC) {
        let {
          show: DC,
          setBeforeResumeCallback: lC
        } = CC;
        (0, iC.b)();
        const {
          gameState: aC,
          openSettingsCategory: PC
        } = (0, jC.n)(["gameState", "openSettingsCategory"]), {
          userContext: LC
        } = (0, rC.b)(), {
          t: bC
        } = (0, AC.E)(), hC = (0, QC.e)(), nC = function() {
          if (eP()) return {
            faIcon: "bug",
            title: "feedback:entry",
            onClick: qP,
            padDestructive: !1
          }
        }(), wC = (0, yC.h)("minChunkAddDist"), uC = "inGame" === aC, [SC, ZC] = (0, oC.useState)(JP(uC)), [UC, TC] = (0, oC.useState)(null), [dC, MC] = (0, oC.useState)([]), IC = (0, oC.useRef)(function() {
          const CC = new Date,
            DC = 6 * (CC.getMonth() + CC.getDate()) % ID.x.length;
          return [...ID.x, ...ID.x].slice(DC, DC + 6)
        }()), eC = (0, oC.useRef)(null), qC = (0, oC.useRef)(null), tC = (0, Kl.k)(mo.i, (0, mo.e)()), FC = Object.keys(Ca).filter((CC => {
          switch (CC) {
            case "replayViewer":
              return uC;
            case "developerTools":
              return LC.playerHasRank("developer") || !1;
            case "texturePack":
              return XC.featureFlags.settings.canChangeTexturePack;
            case "yQ":
              return XC.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return XC.featureFlags.useSocialFeatures || null !== LC.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== sC.siteUsed;
            case "controller":
              return XC.featureFlags.useControllerSupport && (tC || "controller" === SC);
            default:
              return !0
          }
        }));
        (0, Kl.h)("toggleFullCoordinateOverlay", (() => {
          const CC = Vl("showCoordinates") && Vl("showChunkCoordinates") && Vl("showFPS");
          Hl("showCoordinates", !CC), Hl("showChunkCoordinates", !CC), Hl("showFPS", !CC), hC()
        })), (0, Kl.h)("updatedChunkLoadDist", (() => {
          hC()
        })), (0, oC.useEffect)((() => {
          if (TC(null), null === jC.e.get("openSettingsCategory")) {
            const CC = (0, oa.i)() ? OP.get(uC) : void 0;
            ZC(CC && FC.includes(CC) ? CC : JP(uC))
          }
        }), [DC]), (0, oC.useEffect)((() => {
          if (DC && qC.current) return function(CC) {
            if (Aa) return () => {};
            let DC = null,
              lC = null;
            const oC = () => {
                var CC;
                null !== lC && (clearTimeout(lC), lC = null), null === (CC = DC) || void 0 === CC || CC.disconnect(), DC = null
              },
              aC = () => {
                const DC = ba(CC);
                null !== DC && (Aa = !0, oC(), (0, xD.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: Qa(window.location.hostname, ka(DC))
                }))
              };
            return lC = setTimeout((() => {
              lC = null, aC(), Aa || (DC = new MutationObserver(aC), DC.observe(CC, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), oC
          }(qC.current)
        }), [DC]), (0, oC.useEffect)((() => {
          null !== PC && (ZC(PC), OP.set(uC, PC), jC.e.set({
            openSettingsCategory: null
          }))
        }), [PC, uC]), (0, oC.useLayoutEffect)((() => {
          eC.current && (eC.current.scrollTop = 0)
        }), [SC, DC]), (0, oC.useEffect)((() => {
          "updateLog" === SC && (0, xC.b)().then(MC)
        }), [SC]), (0, oC.useEffect)((() => {
          if ((0, Tl.O)(wC)) return;
          const [CC, DC] = (0, Co.h)(), [lC, oC] = (0, jl.e)(wC), aC = (0, po.g)(wC[0], CC, lC), PC = (0, po.g)(wC[1], DC, oC);
          RC.gameBridge.send("setChunkAddDistance", {
            horizontal: aC,
            vertical: PC
          })
        }), [wC]);
        const JC = (0, oC.useCallback)((async () => {
          UC && (await UC(), TC(null))
        }), [UC]);

        function OC() {
          jC.e.set({
            openEverythingMenuName: null
          })
        }
        return (0, oC.useEffect)((() => {
          lC((() => JC))
        }), [JC, lC]), (0, cC.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: DC ? {} : {
            display: "none"
          },
          children: [(0, cC.jsx)("div", {
            ref: qC,
            className: "MenuSideBar",
            children: (0, cC.jsx)("div", {
              className: "MenuSideBarBody",
              children: (0, cC.jsx)(kC, {
                items: FC.map((CC => {
                  const DC = Ca[CC].icon;
                  return {
                    id: CC,
                    faIcon: "string" === typeof DC ? DC : void 0,
                    iconElement: "string" === typeof DC ? void 0 : (0, cC.jsx)(DC, {}),
                    title: bC(Ca[CC].displayName),
                    redDot: !1
                  }
                })),
                link: nC,
                selectedItemId: SC,
                onClick: CC => {
                  !async function(CC) {
                    await JC(), ZC(CC), OP.set(uC, CC)
                  }(CC)
                }
              })
            })
          }), (0, cC.jsxs)("div", {
            ref: eC,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === SC && (0, cC.jsx)(GD, {
              showing: DC,
              inGame: uC
            }), "general" === SC && (0, cC.jsx)(al, {
              inGame: uC
            }), "audio" === SC && (0, cC.jsx)(Pl, {}), "notifications" === SC && (0, cC.jsx)(ul, {}), "graphics" === SC && (0, cC.jsx)(pl, {
              minChunkAddDist: null !== wC && void 0 !== wC ? wC : [2, 2],
              getValue: Vl,
              onChange: Hl,
              setApplySettingsCallback: TC
            }), "controls" === SC && (0, cC.jsx)(Do.e, {}), "crosshair" === SC && (0, cC.jsx)(Ho, {
              showing: DC
            }), "controller" === SC && XC.featureFlags.useControllerSupport && (0, cC.jsx)(Wo.e, {}), XC.featureFlags.settings.canChangeTexturePack && "texturePack" === SC && (0, cC.jsx)(fo.c, {
              setApplySettingsCallback: TC
            }), XC.featureFlags.settings.canUseShaderPacks && "yQ" === SC && (0, cC.jsx)(oC.Suspense, {
              fallback: null,
              children: (0, cC.jsx)(FP, {
                setApplySettingsCallback: TC
              })
            }), "updateLog" === SC && (0, cC.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, cC.jsx)("div", {
                className: "UpdateLogsContainer",
                children: dC.map(((CC, DC) => (0, cC.jsx)(EC.d, {
                  updateLog: CC,
                  index: DC,
                  close: OC
                }, DC)))
              })
            }), "information" === SC && (0, cC.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, cC.jsx)(oC.Suspense, {
                fallback: null,
                children: (0, cC.jsx)(tP, {})
              })
            }), "alternativeDomains" === SC && (0, cC.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, cC.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: bC("settingsMenu:unblockedDomainsDescription")
              }), (0, cC.jsx)("div", {
                className: "AlternativeDomainsList",
                children: IC.current.map((CC => (0, cC.jsxs)(vC.f, {
                  onClick: () => {
                    window.open(`https://${CC}`)
                  },
                  children: [(0, cC.jsx)(KC.b, {
                    name: "arrow-up-right-from-square"
                  }), " ", CC]
                }, CC)))
              })]
            }), "replayViewer" === SC && (0, cC.jsx)(No, {}), "developerTools" === SC && (0, cC.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, cC.jsx)(BC, {
                setApplySettingsCallback: TC
              })
            }), null !== UC && (0, cC.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, cC.jsx)(vC.f, {
                className: "SettingsMenuRightFooterButton",
                onClick: JC,
                children: bC("general:apply")
              })
            })]
          })]
        })
      }));
    var HP = lC(3899),
      WP = lC(1822),
      mP = lC(3268),
      fP = lC(5369);
    const GP = (0, oC.lazy)((() => Promise.resolve().then((() => lC(5722))).then((CC => (CC.needGameClientAfterPaint(), (0, HP.b)((CC => CC.loadCharacterCustomisationUI()), (CC => CC.CharacterCustomisationUI))))))),
      gP = "openCustomisationTab";

    function zP(CC) {
      var DC, lC, aC;
      let {
        show: PC
      } = CC;
      const {
        userContext: AC
      } = (0, rC.b)(), KC = (0, WC.usePurchasesAllowed)(), LC = (0, oC.useRef)(null);
      var vC, bC;
      AC !== ZC.NULL_USER_CONTEXT && (null === (DC = LC.current) || void 0 === DC ? void 0 : DC.whamm) !== AC.whamm && (LC.current = {
        whamm: AC.whamm,
        mountKey: (null !== (vC = null === (bC = LC.current) || void 0 === bC ? void 0 : bC.mountKey) && void 0 !== vC ? vC : -1) + 1
      });
      const [hC, QC] = (0, oC.useState)("characters");
      if ((0, Kl.h)(gP, QC), !PC) return null;
      const yC = null !== (0, WP.h)(Date.now()),
        iC = AC.getOwnedCosmeticPacks(),
        XC = ID.Ob.filter((CC => "pet" === CC || "aura" === CC ? yC || (0, mP.p)(CC).some((DC => DC !== `${CC}_none` && (0, mP.G)(CC, DC, iC))) : "cape" !== CC && "nameColour" !== CC || (0, FC.c)(AC.getPlayerRanks()) || KC)).map((CC => ({
          id: CC,
          faIcon: ID.E[CC],
          title: ID.G[CC],
          redDot: !1
        })));
      return (0, cC.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, cC.jsx)("div", {
          className: "MenuSideBar",
          children: (0, cC.jsx)(kC, {
            items: XC,
            selectedItemId: hC,
            onClick: CC => {
              QC(CC)
            }
          })
        }), (0, cC.jsx)("div", {
          className: "MenuBody",
          children: (0, cC.jsx)(oC.Suspense, {
            fallback: (0, cC.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, cC.jsx)(wC.e, {})
            }),
            children: (0, cC.jsx)(GP, {
              selectedTab: hC,
              noWebGlFallback: NP
            }, null !== (lC = null === (aC = LC.current) || void 0 === aC ? void 0 : aC.mountKey) && void 0 !== lC ? lC : 0)
          })
        })]
      })
    }

    function YP() {
      const {
        t: CC
      } = (0, AC.E)();
      return (0, cC.jsx)("div", {
        className: "CharacterCustomisationNoWebGl SmallTextBold",
        children: CC((0, fP.g)((0, fP.d)()))
      })
    }
    const NP = (0, cC.jsx)(YP, {});
    var pP = lC(1713),
      CA = lC(1721),
      DA = lC(35823),
      lA = lC(5584),
      oA = lC(4894),
      aA = lC(5014),
      PA = lC(10159),
      AA = lC(35825),
      KA = lC(35840),
      LA = lC(2203),
      vA = lC(2186),
      bA = lC(6051),
      cA = lC(1396),
      hA = lC(1920),
      kA = lC(10232),
      QA = lC(3579),
      rA = lC(3582);

    function yA(CC) {
      return CC ? Object.keys(CC).sort(((DC, lC) => {
        var oC, aC, PC, AC;
        const KC = (null !== (oC = null === (aC = CC[lC]) || void 0 === aC ? void 0 : aC.sortPriority) && void 0 !== oC ? oC : 0) - (null !== (PC = null === (AC = CC[DC]) || void 0 === AC ? void 0 : AC.sortPriority) && void 0 !== PC ? PC : 0);
        return 0 !== KC ? KC : DC.localeCompare(lC)
      })) : []
    }
    const iA = [{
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

    function XA(CC) {
      for (const {
          threshold: DC,
          suffix: lC
        }
        of iA)
        if (CC >= DC) {
          const oC = CC / DC;
          return oC >= 100 ? `${Math.floor(oC)}${lC}` : oC >= 10 ? `${oC.toFixed(1).replace(/\.0$/,"")}${lC}` : `${oC.toFixed(2).replace(/\.?0+$/,"")}${lC}`
        } return String(CC)
    }
    const RA = {
        normal: "0.8em",
        big: "1em"
      },
      EA = (0, oC.memo)((function(CC) {
        let {
          item: DC,
          amount: lC = 0,
          size: oC = "normal",
          tier: aC = null
        } = CC;
        return (0, cC.jsx)("div", {
          className: PC()("SmpSlot", `SmpSlot-${oC}`),
          children: DC && (0, cC.jsx)(LA.c, {
            itemName: DC,
            amount: lC > 1 ? lC : 0,
            amountFontSize: RA[oC],
            enchantmentTier: aC
          })
        })
      }));

    function xA(CC) {
      let {
        amount: DC,
        exact: lC = !1,
        className: oC
      } = CC;
      return (0, cC.jsxs)("span", {
        className: PC()("SmpGold", oC),
        children: [(0, cC.jsx)("span", {
          className: "SmpCoin",
          children: (0, cC.jsx)(LA.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), lC ? DC.toLocaleString("en-US") : XA(DC)]
      })
    }

    function nA(CC) {
      let {
        count: DC = 5,
        grid: lC = !1
      } = CC;
      return (0, cC.jsx)("div", {
        className: lC ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: DC
        }, ((CC, DC) => (0, cC.jsxs)("div", {
          className: PC()(lC ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, cC.jsx)("div", {
            className: PC()("SmpSlot", lC ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, cC.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, cC.jsx)("b", {}), (0, cC.jsx)("small", {})]
          }), (0, cC.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, DC)))
      })
    }

    function wA(CC) {
      let {
        title: DC,
        children: lC
      } = CC;
      return (0, cC.jsxs)("div", {
        className: "SmpEmpty",
        children: [(0, cC.jsx)("b", {
          children: DC
        }), lC && (0, cC.jsx)("small", {
          children: lC
        })]
      })
    }

    function uA(CC) {
      let {
        entry: DC
      } = CC;
      return (0, cC.jsx)(wA, {
        title: (0, cC.jsx)(vA.b, {
          text: DC.item.customTitle
        }),
        children: (0, cC.jsx)(vA.b, {
          text: DC.item.description
        })
      })
    }

    function jA(CC) {
      return (0, cC.jsx)(LP.b, {
        ...CC,
        className: PC()("SmpChoice", CC.className),
        reselectable: !0
      })
    }

    function SA() {
      return (0, cC.jsx)("span", {
        className: "SmpLoader",
        children: (0, cC.jsx)(wC.e, {})
      })
    }

    function BA(CC) {
      let {
        value: DC,
        onChange: lC,
        min: aC = 1,
        max: PC,
        step: AC = 1,
        label: KC
      } = CC;
      const LC = (0, oC.useRef)(null),
        vC = (0, oC.useRef)(DC);
      vC.current = DC;
      const [bC, hC] = (0, oC.useState)(null), kC = CC => Math.max(aC, Math.min(PC, Math.floor(CC))), QC = CC => {
        const DC = vC.current,
          oC = "function" === typeof AC ? AC(DC, CC) : AC,
          aC = kC(DC + oC * CC);
        vC.current = aC, lC(aC)
      };
      (0, oC.useEffect)((() => {
        if (null === bC) return;
        let CC;
        const DC = () => {
            hC(null)
          },
          lC = setTimeout((() => {
            CC = setInterval((() => {
              QC(bC);
              const CC = vC.current;
              (bC > 0 ? CC >= PC : CC <= aC) && DC()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", DC), window.addEventListener("pointercancel", DC), window.addEventListener("blur", DC), () => {
          clearTimeout(lC), clearInterval(CC), window.removeEventListener("pointerup", DC), window.removeEventListener("pointercancel", DC), window.removeEventListener("blur", DC)
        }
      }), [bC]), (0, oC.useEffect)((() => {
        const CC = LC.current;
        CC && document.activeElement !== CC && CC.value !== String(DC) && (CC.value = String(DC))
      }), [DC]), (0, oC.useEffect)((() => {
        const CC = LC.current;
        if (!CC) return;
        const DC = () => {
          CC.value = String(vC.current)
        };
        return CC.addEventListener("blur", DC), () => {
          CC.removeEventListener("blur", DC)
        }
      }), []);
      const rC = CC => (0, cC.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${CC>0?"More":"Less"} ${KC}`,
        disabled: CC > 0 ? DC >= PC : DC <= aC,
        onPointerDown: DC => {
          0 === DC.button && (QC(CC), hC(CC))
        },
        onKeyDown: DC => {
          "Enter" !== DC.key && " " !== DC.key || QC(CC)
        },
        onContextMenu: CC => {
          CC.preventDefault()
        },
        children: CC > 0 ? "+" : "\u2212"
      });
      return (0, cC.jsxs)("div", {
        className: "SmpStepper",
        children: [rC(-1), (0, cC.jsx)(nC.c, {
          className: "SmpStepperInput",
          domRef: LC,
          defaultValue: String(DC),
          ariaLabel: KC,
          type: "text",
          blurOnEnter: !0,
          onValueChange: CC => {
            const DC = CC.replace(/[^\d]/g, "");
            LC.current && DC !== CC && (LC.current.value = DC), "" !== DC && lC(kC(Number(DC)))
          }
        }), rC(1)]
      })
    }

    function sA(CC) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, CC))) - 1))
    }
    var ZA = lC(35846),
      UA = lC(1370);
    const TA = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    UA.z, tC.Tc.length;
    new Map;
    var dA = lC(4738);

    function MA(CC, DC) {
      var lC;
      return DC && (null === (lC = CC[DC]) || void 0 === lC ? void 0 : lC.smp) || null
    }

    function IA(CC, DC) {
      const lC = [];
      for (const aC of yA(CC)) {
        var oC;
        const PC = CC[aC];
        (null === (oC = PC.smp) || void 0 === oC ? void 0 : oC.kind) === DC && lC.push({
          key: aC,
          item: PC,
          meta: PC.smp
        })
      }
      return lC
    }

    function eA(CC, DC) {
      var lC;
      return null !== (lC = IA(CC, DC)[0]) && void 0 !== lC ? lC : null
    }
    const qA = "50% 0% 50% 0%",
      tA = [{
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

    function FA(CC) {
      const DC = CC - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: lC,
          suffix: oC
        }
        of tA)
        if (DC >= lC) return `${Math.floor(DC/lC)}${oC}`;
      return "<1s"
    }

    function JA(CC) {
      const DC = CC.map(PA.h),
        lC = [];
      return DC.forEach(((CC, oC) => {
        const aC = function(CC) {
            const DC = CC.match(/\d+/);
            return DC ? Number(DC[0]) : 0
          }(CC),
          PC = oC === DC.length - 1;
        (PC || 1 === aC || 10 === aC || 100 === aC) && lC.push({
          label: CC,
          quantity: aC,
          isAll: PC
        })
      })), lC
    }
    let OA = null;

    function VA(CC, DC) {
      const lC = DC.trim().toLowerCase();
      if (!lC) return [];
      const oC = CC => {
          if (CC === lC) return 0;
          if (CC.startsWith(lC)) return 1;
          const DC = CC.indexOf(lC);
          return -1 === DC ? -1 : 2 + DC
        },
        aC = [];
      for (const KC of CC) {
        const CC = [oC(KC.lowerLabel), oC(KC.lowerName)].filter((CC => -1 !== CC));
        CC.length && aC.push({
          item: KC,
          rank: Math.min(...CC)
        })
      }
      if (aC.length > 0) return aC.sort(((CC, DC) => CC.rank - DC.rank)).map((CC => CC.item));
      const PC = [...lC],
        AC = CC => {
          let DC = 0;
          for (const lC of PC) {
            if (DC = CC.indexOf(lC, DC), -1 === DC) return !1;
            DC++
          }
          return !0
        };
      return CC.filter((CC => AC(CC.lowerLabel) || AC(CC.lowerName)))
    }

    function HA(CC, DC) {
      var lC;
      return null !== (lC = null === CC || void 0 === CC ? void 0 : CC[DC]) && void 0 !== lC ? lC : DC
    }

    function WA(CC, DC) {
      const lC = CC.userInput;
      return void 0 !== DC && "dropdown" === (null === lC || void 0 === lC ? void 0 : lC.type) && lC.dropdownOptions.map(PA.h).includes(DC) ? DC : function(CC) {
        const DC = CC.userInput;
        if ("dropdown" !== (null === DC || void 0 === DC ? void 0 : DC.type) || 0 === DC.dropdownOptions.length) return null;
        const lC = DC.dropdownOptions.map(PA.h);
        return DC.initialValue && lC.includes(DC.initialValue) ? DC.initialValue : lC[lC.length - 1]
      }(CC)
    }

    function mA(CC) {
      return void 0 === CC ? "" : JSON.stringify(CC)
    }
    const fA = (0, oC.createContext)(null);

    function GA() {
      return (0, oC.useContext)(fA)
    }
    var gA = lC(3971);
    const zA = (0, oC.memo)((function(CC) {
        let {
          name: DC,
          label: lC,
          onPick: oC
        } = CC;
        return (0, cC.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: lC,
          onClick: () => {
            oC(DC)
          },
          children: [(0, cC.jsx)(EA, {
            item: DC,
            size: "big"
          }), (0, cC.jsx)("span", {
            children: lC
          })]
        })
      })),
      YA = (0, oC.memo)((function(CC) {
        let {
          items: DC,
          query: lC,
          onPick: aC
        } = CC;
        const {
          t: PC
        } = (0, AC.E)(), [KC, LC] = (0, oC.useState)(new Set), vC = (0, oC.useMemo)((() => function(CC) {
          const DC = new Map;
          for (const lC of CC) {
            let CC = DC.get(lC.category);
            CC || (CC = [], DC.set(lC.category, CC)), CC.push(lC)
          }
          return [...TA, "other"].filter((CC => DC.has(CC))).map((CC => ({
            category: CC,
            items: DC.get(CC)
          })))
        }(DC)), [DC]), bC = (0, oC.useMemo)((() => VA(DC, lC).slice(0, 60)), [DC, lC]);
        return lC.trim() ? 0 === bC.length ? (0, cC.jsx)(wA, {
          title: PC("smpShop:noItemsFound", {
            query: lC.trim()
          }),
          children: PC("smpShop:tryShorterName")
        }) : (0, cC.jsx)(gA.b, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: qA,
          observerUpdateDeps: [lC],
          children: bC.map((CC => (0, cC.jsx)(zA, {
            name: CC.name,
            label: CC.label,
            onPick: aC
          }, CC.name)))
        }) : (0, cC.jsx)(cC.Fragment, {
          children: vC.map((CC => {
            let {
              category: DC,
              items: lC
            } = CC;
            const oC = KC.has(DC) || lC.length <= 48,
              AC = oC ? lC : lC.slice(0, 48);
            return (0, cC.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, cC.jsxs)("h4", {
                children: [PC("other" === DC ? "smpShop:otherItems" : `creativeInventory:${DC}`), !oC && (0, cC.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    LC(new Set([...KC, DC]))
                  },
                  children: PC("smpShop:showAll", {
                    count: lC.length
                  })
                })]
              }), (0, cC.jsx)(gA.b, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: qA,
                observerUpdateDeps: [oC],
                children: AC.map((CC => (0, cC.jsx)(zA, {
                  name: CC.name,
                  label: CC.label,
                  onPick: aC
                }, CC.name)))
              })]
            }, DC)
          }))
        })
      }));

    function NA(CC, DC) {
      const {
        searched: lC,
        shown: aC,
        searchFor: PC,
        loading: AC
      } = function(CC, DC) {
        var lC;
        const aC = GA(),
          [PC, AC] = (0, oC.useState)(void 0),
          KC = (0, oC.useRef)(void 0),
          LC = (0, oC.useRef)(0),
          vC = (0, oC.useRef)(void 0),
          bC = null !== (lC = null === CC || void 0 === CC ? void 0 : CC.meta.item) && void 0 !== lC ? lC : null,
          cC = !!CC && aC.isPending(CC.key);
        (0, oC.useEffect)((() => {
          if (!CC || cC || !DC || void 0 === PC || PC === bC) return;
          const lC = PC === KC.current && aC.gaveUpAt(CC.key) > LC.current && vC.current !== PC;
          (PC !== KC.current || lC) && aC.act(CC.key, null !== PC && void 0 !== PC ? PC : "*", lC) && (lC && (vC.current = PC), KC.current = PC, LC.current = Date.now())
        }), [CC, cC, DC, PC, bC, aC]);
        const hC = (0, oC.useCallback)((CC => {
            KC.current = void 0, vC.current = void 0, AC(CC)
          }), []),
          kC = void 0 !== PC && PC !== bC && (cC || KC.current !== PC);
        return {
          searched: bC,
          shown: kC ? PC : bC,
          searchFor: hC,
          loading: kC || cC || null !== bC && !DC
        }
      }(CC, DC), KC = (0, oC.useMemo)((() => function() {
        var CC;
        let DC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const aC = `${(0,dA.i)()}\x1f${DC.join("\x1e")}\x1f${lC.join("\x1e")}\x1f${JSON.stringify(oC)}`;
        if ((null === (CC = OA) || void 0 === CC ? void 0 : CC.key) === aC) return OA.items;
        const PC = new Set(lC),
          AC = new Set,
          KC = [],
          LC = (CC, DC) => {
            var lC;
            if (!CC || AC.has(CC) || PC.has(CC)) return;
            AC.add(CC);
            const aC = null !== (lC = oC[CC]) && void 0 !== lC ? lC : CC;
            KC.push({
              name: CC,
              label: aC,
              lowerLabel: aC.toLowerCase(),
              lowerName: CC.toLowerCase(),
              category: DC
            })
          };
        for (const bC of (0, ZA.creativeItemIds)()) {
          var vC;
          (0, ZA.itemIsDisabled)(bC, !0, !0, !1) || (0, ZA.showOnlyInCreativeSearch)(bC) || LC((0, dA.g)(bC), null !== (vC = (0, ZA.creativeCategoryOf)(bC)) && void 0 !== vC ? vC : "other")
        }
        for (const bC of DC) LC(bC, "other");
        return OA = {
          key: aC,
          items: KC
        }, KC
      }(null === CC || void 0 === CC ? void 0 : CC.meta.extra, null === CC || void 0 === CC ? void 0 : CC.meta.excluded, null === CC || void 0 === CC ? void 0 : CC.meta.names)), [null === CC || void 0 === CC ? void 0 : CC.meta.extra, null === CC || void 0 === CC ? void 0 : CC.meta.excluded, null === CC || void 0 === CC ? void 0 : CC.meta.names]), [LC, vC] = (0, oC.useState)(""), [bC, cC] = (0, oC.useState)(0), [hC, kC] = (0, oC.useState)("recent"), QC = (0, oC.useCallback)((CC => {
        vC(""), cC((CC => CC + 1)), PC(CC)
      }), [PC]), rC = "browse" === hC || "" !== LC.trim();
      return {
        searched: lC,
        shown: aC,
        searchFor: PC,
        loading: AC,
        catalogue: KC,
        names: null === CC || void 0 === CC ? void 0 : CC.meta.names,
        query: LC,
        setQuery: vC,
        searchBoxKey: bC,
        pickItem: QC,
        setView: kC,
        browsing: rC
      }
    }

    function pA(CC) {
      let {
        browser: DC,
        children: lC
      } = CC;
      const {
        t: oC
      } = (0, AC.E)(), aC = GA();
      return (0, cC.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, cC.jsx)("div", {
          className: "SmpSearch",
          children: (0, cC.jsx)(nC.c, {
            className: "SmpSearchInput",
            placeholderText: oC("smpShop:searchPlaceholder"),
            defaultValue: DC.query,
            onValueChange: CC => {
              DC.setQuery(CC), DC.searched && CC.trim() && DC.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const CC = VA(DC.catalogue, DC.query)[0];
              CC ? DC.pickItem(CC.name) : DC.query.trim() && aC.notify(oC("smpShop:noItemsFound", {
                query: DC.query.trim()
              }))
            }
          }, DC.searchBoxKey)
        }), lC]
      })
    }

    function CK(CC) {
      let {
        browser: DC,
        recentLabel: lC,
        children: oC
      } = CC;
      const {
        t: aC
      } = (0, AC.E)();
      return (0, cC.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, cC.jsx)(jA, {
          options: [{
            value: "recent",
            label: lC
          }, {
            value: "browse",
            label: aC("smpShop:browseItems")
          }],
          value: DC.browsing ? "browse" : "recent",
          onChange: DC.setView,
          ariaLabel: aC("smpShop:show")
        }), !DC.browsing && oC]
      })
    }

    function DK(CC) {
      let {
        item: DC,
        names: lC,
        summary: oC,
        onBack: aC,
        children: PC
      } = CC;
      const {
        t: KC
      } = (0, AC.E)();
      return (0, cC.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, cC.jsx)(vC.c, {
          className: "SmpBackButton",
          onClick: aC,
          children: KC("general:back")
        }), (0, cC.jsx)(EA, {
          item: DC,
          size: "big"
        }), (0, cC.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, cC.jsx)("b", {
            children: HA(lC, DC)
          }), oC && (0, cC.jsx)("small", {
            children: oC
          })]
        }), PC]
      })
    }

    function lK(CC) {
      let {
        browser: DC,
        className: lC,
        action: oC,
        above: aC,
        list: AC,
        summary: KC,
        recentLabel: LC,
        listControls: vC,
        onBack: bC
      } = CC;
      return (0, cC.jsxs)("div", {
        className: PC()("SmpScreen", lC),
        children: [(0, cC.jsx)(pA, {
          browser: DC,
          children: oC
        }), DC.shown && (0, cC.jsx)(DK, {
          item: DC.shown,
          names: DC.names,
          summary: !DC.loading && KC,
          onBack: () => {
            null === bC || void 0 === bC || bC(), DC.searchFor(null)
          },
          children: vC
        }), aC, DC.shown ? AC : (0, cC.jsxs)(cC.Fragment, {
          children: [(0, cC.jsx)(CK, {
            browser: DC,
            recentLabel: LC,
            children: vC
          }), DC.browsing ? (0, cC.jsx)(YA, {
            items: DC.catalogue,
            query: DC.query,
            onPick: DC.pickItem
          }) : AC]
        })]
      })
    }

    function oK(CC, DC) {
      const lC = CC.map((CC => {
        let {
          meta: DC
        } = CC;
        return DC.pricePerItem
      }));
      return "min" === DC ? Math.min(...lC) : Math.max(...lC)
    }
    var aK = lC(7811);
    const PK = (0, oC.memo)((function(CC) {
      var DC;
      const {
        t: lC
      } = (0, AC.E)(), oC = null === CC.seller, aC = CC.quantity * CC.pricePerItem;
      return (0, cC.jsxs)("div", {
        className: CC.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, cC.jsx)(EA, {
          item: CC.item,
          amount: CC.quantity,
          size: CC.grid ? "big" : "normal",
          tier: CC.tier
        }), (0, cC.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, cC.jsx)("b", {
            children: (0, cC.jsx)(vA.b, {
              text: null !== (DC = CC.title) && void 0 !== DC ? DC : `${CC.quantity}x ${CC.item}`
            })
          }), (0, cC.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, cC.jsx)("span", {
              children: oC ? lC("smpShop:you") : (0, cC.jsx)(vA.b, {
                text: [{
                  entityName: CC.seller
                }]
              })
            }), (0, cC.jsx)("span", {
              children: lC("smpShop:timeLeft", {
                time: FA(CC.expiresAt)
              })
            })]
          })]
        }), (0, cC.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, cC.jsx)(xA, {
            amount: CC.pricePerItem
          }), (0, cC.jsx)("small", {
            children: lC("smpShop:each")
          })]
        }), (0, cC.jsx)(vC.f, {
          className: "SmpBuyButton",
          disabled: oC || !CC.canAfford && !CC.busy,
          loading: CC.busy,
          onClick: () => {
            CC.onBuy(CC.itemKey)
          },
          children: oC ? lC("smpShop:yours") : (0, cC.jsx)(xA, {
            amount: aC
          })
        })]
      })
    }));

    function AK(CC) {
      let {
        view: DC,
        onChange: lC
      } = CC;
      const {
        t: oC
      } = (0, AC.E)();
      return (0, cC.jsx)(LP.b, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: oC("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, cC.jsx)(KC.b, {
            name: "list"
          }),
          ariaLabel: oC("smpShop:listView")
        }, {
          value: "grid",
          label: (0, cC.jsx)(KC.b, {
            name: "grid-2"
          }),
          ariaLabel: oC("smpShop:gridView")
        }],
        value: DC,
        onChange: lC
      })
    }

    function KK(CC) {
      let {
        entries: DC,
        view: lC
      } = CC;
      const {
        t: oC
      } = (0, AC.E)(), aC = GA(), PC = "grid" === lC;
      return (0, cC.jsxs)(cC.Fragment, {
        children: [!PC && (0, cC.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, cC.jsx)("span", {}), (0, cC.jsx)("span", {
            children: oC("smpShop:columnItem")
          }), (0, cC.jsx)("span", {
            children: oC("smpShop:columnPriceEach")
          }), (0, cC.jsx)("span", {
            children: oC("smpShop:columnTotal")
          })]
        }), (0, cC.jsx)(gA.b, {
          lazyLoadedClassName: PC ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: qA,
          observerUpdateDeps: [DC.length],
          children: DC.map((CC => {
            var DC, lC;
            let {
              key: oC,
              item: AC,
              meta: KC
            } = CC;
            const LC = KC.quantity * KC.pricePerItem;
            return (0, cC.jsx)(PK, {
              itemKey: oC,
              item: KC.item,
              title: AC.customTitle,
              quantity: KC.quantity,
              pricePerItem: KC.pricePerItem,
              seller: KC.seller,
              expiresAt: KC.expiresAt,
              tier: null !== (DC = null === (lC = AC.enchant) || void 0 === lC ? void 0 : lC.tier) && void 0 !== DC ? DC : null,
              busy: aC.isPending(oC) || null !== KC.seller && !1 === AC.canBuy,
              canAfford: aC.canAfford(AC, LC),
              grid: PC,
              onBuy: aC.act
            }, oC)
          }))
        }, lC)]
      })
    }
    const LK = [1, 10, 100],
      vK = [1, 10, 100, 999];

    function bK(CC) {
      var DC, lC, aC, LC, bC, hC, kC, QC, rC, yC;
      const {
        t: iC
      } = (0, AC.E)(), XC = GA(), {
        creator: RC,
        mode: EC
      } = CC, [xC, wC] = (0, oC.useState)(null !== (DC = null === RC || void 0 === RC ? void 0 : RC.meta.item) && void 0 !== DC ? DC : null), [uC, jC] = (0, oC.useState)(1), [SC, BC] = (0, oC.useState)(0), [sC, ZC] = (0, oC.useState)(""), [UC, TC] = (0, oC.useState)(0), dC = (0, oC.useRef)(xC), MC = (0, oC.useRef)(!1), [IC, eC] = (0, oC.useState)(!1), qC = null !== (lC = null === RC || void 0 === RC ? void 0 : RC.meta.item) && void 0 !== lC ? lC : null, tC = null !== (aC = null === RC || void 0 === RC ? void 0 : RC.meta.owned) && void 0 !== aC ? aC : 0;
      (0, oC.useEffect)((() => {
        CC.searching || null === qC || qC === dC.current || (dC.current = qC, MC.current = !1, wC(qC), BC(0), jC("list" === EC ? Math.max(1, tC) : 1))
      }), [qC, CC.searching]);
      const FC = !!RC && !!xC && RC.meta.item === xC,
        JC = FC ? RC.meta.owned : null !== (LC = null === (bC = CC.inventory) || void 0 === bC || null === (hC = bC.find((CC => CC.item === xC))) || void 0 === hC ? void 0 : hC.quantity) && void 0 !== LC ? LC : 0,
        OC = "list" === EC ? Math.max(1, JC) : 45954,
        VC = null !== (kC = CC.prices[0]) && void 0 !== kC ? kC : null,
        HC = CC.prices.length ? Math.round(CC.prices.reduce(((CC, DC) => CC + DC), 0) / CC.prices.length) : null,
        WC = null === (QC = CC.inventory) || void 0 === QC || null === (rC = QC.find((CC => CC.item === xC))) || void 0 === rC ? void 0 : rC.sellPrice;
      (0, oC.useEffect)((() => {
        var CC;
        FC && (jC((CC => "list" === EC ? Math.min(Math.max(1, CC), Math.max(1, JC)) : CC)), MC.current || BC(null !== (CC = null !== VC && void 0 !== VC ? VC : HC) && void 0 !== CC ? CC : Math.max(1, null !== WC && void 0 !== WC ? WC : 1)))
      }), [FC, JC, xC, VC, HC]);
      const mC = CC => {
          MC.current = !0, BC(CC)
        },
        fC = DC => {
          var lC, oC, aC;
          dC.current = DC, MC.current = !1, eC(!1), ZC(""), TC((CC => CC + 1)), wC(DC), BC(0), jC("list" === EC && null !== (lC = null === (oC = CC.inventory) || void 0 === oC || null === (aC = oC.find((CC => CC.item === DC))) || void 0 === aC ? void 0 : aC.quantity) && void 0 !== lC ? lC : 1), (null === RC || void 0 === RC ? void 0 : RC.meta.item) !== DC && CC.onPickItem(DC)
        },
        GC = uC * SC,
        gC = "list" === EC && null !== RC && void 0 !== RC && RC.meta.fee ? function(CC, DC) {
          const lC = Math.max(0, DC - CC.taxFreeAllowance);
          return Math.ceil(Math.round(lC * CC.rate * 1e6) / 1e6)
        }(RC.meta.fee, GC) : 0,
        zC = !!RC && XC.isPending(RC.key),
        YC = FC && !CC.searching && uC >= 1 && SC >= 1 && ("order" === EC || JC >= uC) && !zC,
        NC = !!xC && !FC && !CC.searching && uC >= 1 && SC >= 1,
        pC = () => {
          YC ? XC.act(RC.key, `${uC}|${SC}`) : NC && (CC.onPickItem(xC), eC(!0))
        };
      (0, oC.useEffect)((() => {
        IC && FC && !CC.searching && (eC(!1), pC())
      }), [IC, FC, CC.searching]);
      const CD = !!xC && !FC && (CC.searching || IC),
        DD = xC ? HA(CC.names, xC) : "",
        lD = (0, oC.useMemo)((() => VA(CC.catalogue, sC).slice(0, 8)), [CC.catalogue, sC]),
        oD = ("list" === EC ? LK.filter((CC => CC < JC)) : vK).map((CC => ({
          value: CC,
          label: String(CC)
        })));
      "list" === EC && JC > 0 && oD.push({
        value: JC,
        label: iC("smpShop:all", {
          count: JC
        })
      });
      const aD = [];
      return null !== VC && (VC > 1 && aD.push({
        value: VC - 1,
        label: iC("smpShop:undercut", {
          price: XA(VC - 1)
        })
      }), aD.push({
        value: VC,
        label: iC("smpShop:lowest", {
          price: XA(VC)
        })
      })), null !== HC && HC !== VC && aD.push({
        value: HC,
        label: iC("smpShop:average", {
          price: XA(HC)
        })
      }), (0, cC.jsxs)("div", {
        className: "SmpTradeForm",
        children: [(0, cC.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, cC.jsx)("b", {
            children: iC("list" === EC ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, cC.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": iC("smpShop:close"),
            onClick: CC.onClose,
            children: (0, cC.jsx)(KC.b, {
              name: "xmark"
            })
          })]
        }), "list" === EC && (0, cC.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (yC = CC.inventory) && void 0 !== yC && yC.length ? CC.inventory.map((CC => {
            let {
              item: DC,
              quantity: lC
            } = CC;
            return (0, cC.jsx)("button", {
              type: "button",
              title: DC,
              className: PC()("SmpPickerSlot", {
                SmpPickerSlotOn: DC === xC
              }),
              onClick: () => {
                fC(DC)
              },
              children: (0, cC.jsx)(EA, {
                item: DC,
                amount: lC
              })
            }, DC)
          })) : (0, cC.jsx)("span", {
            className: "SmpMuted",
            children: iC("smpShop:nothingToList")
          })
        }), ("list" === EC || !xC) && (0, cC.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, cC.jsx)(nC.c, {
            className: "SmpSearchInput",
            placeholderText: iC("list" === EC ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: sC,
            onValueChange: ZC,
            blurOnEnter: !0,
            onEnter: () => {
              lD[0] && fC(lD[0].name)
            }
          }, UC), lD.length > 0 && (0, cC.jsx)("div", {
            className: "SmpPicker",
            children: lD.map((CC => {
              let {
                name: DC
              } = CC;
              return (0, cC.jsx)("button", {
                type: "button",
                title: DC,
                className: PC()("SmpPickerSlot", {
                  SmpPickerSlotOn: DC === xC
                }),
                onClick: () => {
                  fC(DC)
                },
                children: (0, cC.jsx)(EA, {
                  item: DC
                })
              }, DC)
            }))
          })]
        }), xC && (0, cC.jsxs)(cC.Fragment, {
          children: [(0, cC.jsxs)("div", {
            className: "SmpPickedName",
            children: [DD, CD && (0, cC.jsx)(SA, {})]
          }), (0, cC.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, cC.jsxs)("div", {
              className: "SmpField",
              children: [(0, cC.jsxs)("span", {
                children: [iC("smpShop:quantity"), "list" === EC && FC && (0, cC.jsx)("small", {
                  children: iC("smpShop:youHave", {
                    count: JC
                  })
                })]
              }), (0, cC.jsx)(BA, {
                value: uC,
                onChange: jC,
                max: OC,
                label: iC("smpShop:quantity")
              }), (0, cC.jsx)(jA, {
                options: oD,
                value: uC,
                onChange: jC,
                ariaLabel: iC("smpShop:quantity")
              })]
            }), (0, cC.jsxs)("div", {
              className: "SmpField",
              children: [(0, cC.jsx)("span", {
                children: iC("smpShop:pricePerItem")
              }), (0, cC.jsx)(BA, {
                value: Math.max(1, SC),
                onChange: mC,
                max: 9999999,
                step: sA,
                label: iC("smpShop:pricePerItem")
              }), (0, cC.jsx)(jA, {
                options: aD,
                value: SC,
                onChange: mC,
                ariaLabel: iC("smpShop:pricePerItem")
              })]
            })]
          }), "list" === EC && (0, cC.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, cC.jsxs)("span", {
              children: [iC("smpShop:youGet"), " ", (0, cC.jsx)(xA, {
                amount: Math.max(0, GC - gC),
                exact: !0
              })]
            }), (0, cC.jsx)("small", {
              children: gC > 0 ? iC("smpShop:listingFee", {
                fee: gC.toLocaleString("en-US")
              }) : iC("smpShop:listingRules")
            })]
          }), (0, cC.jsx)(vC.r, {
            className: "SmpSubmit",
            disabled: !YC && !NC && !zC,
            loading: zC || CD || FC && CC.searching,
            onClick: pC,
            children: "list" === EC ? iC("smpShop:listButton", {
              count: uC,
              item: DD
            }) : (0, cC.jsxs)(cC.Fragment, {
              children: [iC("smpShop:orderButton", {
                count: uC,
                item: DD
              }), " ", SC >= 1 && (0, cC.jsx)(xA, {
                amount: GC
              })]
            })
          })]
        })]
      })
    }

    function cK() {
      var CC;
      const {
        t: DC
      } = (0, AC.E)(), lC = GA(), aC = null === (CC = lC.shopInfo[lC.categoryKey]) || void 0 === CC ? void 0 : CC.items, PC = eA(aC, "search"), KC = eA(aC, "creator"), LC = IA(aC, "enchantedCreator"), bC = IA(aC, "listing"), hC = eA(aC, "empty"), kC = NA(PC, bC.length > 0 || null !== hC), {
        searched: QC,
        shown: rC,
        loading: yC
      } = kC, [iC, XC] = (0, oC.useState)(!1), [RC, EC] = function() {
        const [CC, DC] = (0, aK.e)("smpMarketView", "list");
        return ["grid" === CC ? "grid" : "list", DC]
      }(), xC = "grid" === RC, nC = (0, oC.useMemo)((() => bC.filter((CC => {
        let {
          meta: DC
        } = CC;
        return null !== DC.seller && DC.item === QC
      })).map((CC => {
        let {
          meta: DC
        } = CC;
        return DC.pricePerItem
      })).sort(((CC, DC) => CC - DC))), [bC, QC]), wC = (0, oC.useMemo)((() => {
        const CC = new Set(kC.catalogue.map((CC => {
          let {
            name: DC
          } = CC;
          return DC
        })));
        return function(CC) {
          for (const DC in CC)
            if ("sell" === CC[DC].smp) return IA(CC[DC].items, "sell").filter((CC => {
              let {
                item: DC
              } = CC;
              return !DC.enchant
            })).map((CC => {
              let {
                meta: DC
              } = CC;
              return {
                item: DC.item,
                quantity: DC.quantity,
                sellPrice: DC.pricePerItem
              }
            }));
          return []
        }(lC.shopInfo).filter((DC => {
          let {
            item: lC
          } = DC;
          return CC.has(lC)
        }))
      }), [lC.shopInfo, kC.catalogue]);
      return (0, cC.jsx)(lK, {
        browser: kC,
        className: "SmpMarketTab",
        recentLabel: DC("smpShop:recentlyListed"),
        action: (0, cC.jsx)(vC.r, {
          className: "SmpSellButton",
          onClick: () => {
            XC((CC => !CC))
          },
          children: DC("smpShop:sell")
        }),
        above: iC && (0, cC.jsxs)(cC.Fragment, {
          children: [(0, cC.jsx)(bK, {
            mode: "list",
            creator: KC,
            inventory: wC,
            catalogue: kC.catalogue,
            names: kC.names,
            searching: yC,
            prices: nC,
            onPickItem: kC.searchFor,
            onClose: () => {
              XC(!1)
            }
          }), LC.length > 0 && (0, cC.jsx)(hK, {
            entries: LC
          })]
        }),
        listControls: (0, cC.jsx)(AK, {
          view: RC,
          onChange: EC
        }),
        summary: rC && (bC.length > 0 ? DC(1 === bC.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: bC.length,
          price: XA(oK(bC, "min"))
        }) : DC("smpShop:noOneSelling", {
          item: HA(kC.names, rC)
        })),
        list: yC ? (0, cC.jsx)(nA, {
          grid: xC
        }) : bC.length > 0 ? (0, cC.jsx)(KK, {
          entries: bC,
          view: RC
        }) : hC ? (0, cC.jsx)(uA, {
          entry: hC
        }) : (0, cC.jsx)(nA, {
          count: 3,
          grid: xC
        })
      })
    }

    function hK(CC) {
      let {
        entries: DC
      } = CC;
      const {
        t: lC
      } = (0, AC.E)(), aC = GA(), [PC, KC] = (0, oC.useState)({});
      return (0, cC.jsx)("div", {
        className: "SmpList",
        children: DC.map((CC => {
          var DC, oC, AC;
          let {
            key: LC,
            item: bC,
            meta: hC
          } = CC;
          const kC = null !== (DC = PC[LC]) && void 0 !== DC ? DC : 1;
          return (0, cC.jsxs)("div", {
            className: "SmpRow",
            children: [(0, cC.jsx)(EA, {
              item: hC.item,
              amount: hC.quantity,
              tier: null !== (oC = null === (AC = bC.enchant) || void 0 === AC ? void 0 : AC.tier) && void 0 !== oC ? oC : null
            }), (0, cC.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, cC.jsx)("b", {
                children: (0, cC.jsx)(vA.b, {
                  text: bC.customTitle
                })
              }), (0, cC.jsx)("small", {
                children: lC("smpShop:enchantedListing")
              })]
            }), (0, cC.jsx)(BA, {
              value: kC,
              onChange: CC => {
                KC({
                  ...PC,
                  [LC]: CC
                })
              },
              max: 9999999,
              step: sA,
              label: lC("smpShop:pricePerItem")
            }), (0, cC.jsxs)(vC.r, {
              loading: aC.isPending(LC),
              onClick: () => {
                aC.act(LC, String(kC))
              },
              children: [lC("smpShop:list"), " ", (0, cC.jsx)(xA, {
                amount: kC
              })]
            })]
          }, LC)
        }))
      })
    }
    const kK = (0, oC.memo)((function(CC) {
      let {
        itemKey: DC,
        item: lC,
        quantity: oC,
        pricePerItem: aC,
        tier: AC,
        selected: KC,
        onSelect: LC
      } = CC;
      return (0, cC.jsxs)("button", {
        type: "button",
        className: PC()("SmpInventorySlot", {
          SmpInventorySlotOn: KC
        }),
        title: lC,
        onClick: () => {
          LC(DC)
        },
        children: [(0, cC.jsx)(EA, {
          item: lC,
          amount: oC,
          tier: AC
        }), (0, cC.jsx)(xA, {
          amount: aC
        })]
      })
    }));

    function QK() {
      var CC;
      const {
        t: DC
      } = (0, AC.E)(), lC = GA(), aC = null === (CC = lC.shopInfo[lC.categoryKey]) || void 0 === CC ? void 0 : CC.items, KC = IA(aC, "sell"), LC = eA(aC, "empty"), [vC, bC] = (0, oC.useState)(null), [hC, kC] = (0, oC.useState)({}), QC = KC.find((CC => {
        let {
          key: DC
        } = CC;
        return DC === vC
      }));
      return 0 === KC.length ? (0, cC.jsx)("div", {
        className: "SmpScreen",
        children: (0, cC.jsx)(wA, {
          title: LC ? (0, cC.jsx)(vA.b, {
            text: LC.item.customTitle
          }) : DC("smpShop:nothingToSell"),
          children: LC && (0, cC.jsx)(vA.b, {
            text: LC.item.description
          })
        })
      }) : (0, cC.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, cC.jsx)("div", {
          className: "SmpInventoryGrid",
          children: KC.map((CC => {
            var DC, lC;
            let {
              key: oC,
              item: aC,
              meta: PC
            } = CC;
            return (0, cC.jsx)(kK, {
              itemKey: oC,
              item: PC.item,
              quantity: PC.quantity,
              pricePerItem: PC.pricePerItem,
              tier: null !== (DC = null === (lC = aC.enchant) || void 0 === lC ? void 0 : lC.tier) && void 0 !== DC ? DC : null,
              selected: oC === vC,
              onSelect: bC
            }, oC)
          }))
        }), (0, cC.jsx)("div", {
          className: PC()("SmpSellBar", {
            SmpSellBarIdle: !QC
          }),
          children: QC ? (0, cC.jsx)(rK, {
            entry: QC,
            choice: WA(QC.item, hC[QC.key]),
            onChoose: CC => {
              kC({
                ...hC,
                [QC.key]: CC
              })
            }
          }) : (0, cC.jsx)("span", {
            className: "SmpMuted",
            children: DC("smpShop:tapToSell")
          })
        })]
      })
    }

    function rK(CC) {
      var DC, lC, oC, aC;
      let {
        entry: PC,
        choice: KC,
        onChoose: LC
      } = CC;
      const {
        t: bC
      } = (0, AC.E)(), hC = GA(), {
        key: kC,
        item: QC,
        meta: rC
      } = PC, yC = JA("dropdown" === (null === (DC = QC.userInput) || void 0 === DC ? void 0 : DC.type) ? QC.userInput.dropdownOptions : []), iC = null === KC ? 0 : -(0, PA.d)(QC, KC);
      return (0, cC.jsxs)(cC.Fragment, {
        children: [(0, cC.jsx)(EA, {
          item: rC.item,
          amount: rC.quantity,
          tier: null !== (lC = null === (oC = QC.enchant) || void 0 === oC ? void 0 : oC.tier) && void 0 !== lC ? lC : null
        }), (0, cC.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, cC.jsx)("b", {
            children: (0, cC.jsx)(vA.b, {
              text: null !== (aC = QC.customTitle) && void 0 !== aC ? aC : rC.item
            })
          }), (0, cC.jsx)("small", {
            children: bC("smpShop:sellEach", {
              count: rC.quantity
            })
          })]
        }), (0, cC.jsx)(jA, {
          options: yC.map((CC => {
            let {
              label: DC,
              quantity: lC,
              isAll: oC
            } = CC;
            return {
              value: DC,
              label: oC ? bC("smpShop:all", {
                count: lC
              }) : String(lC)
            }
          })),
          value: KC,
          onChange: LC,
          ariaLabel: bC("smpShop:quantity")
        }), (0, cC.jsxs)(vC.r, {
          loading: hC.isPending(kC),
          disabled: null === KC,
          onClick: () => {
            hC.act(kC, KC)
          },
          children: [bC("smpShop:sellButton"), " ", (0, cC.jsx)(xA, {
            amount: iC
          })]
        })]
      })
    }
    var yK = lC(3329),
      iK = lC(35848),
      XK = lC(3306);

    function RK(CC) {
      let {
        count: DC
      } = CC;
      const {
        t: lC
      } = (0, AC.E)(), oC = (0, rC.b)().userContext.getPlayerRanks().includes(FC.e.rank), aC = (0, iK.d)(), PC = oC ? yK.i : yK.e;
      return (0, cC.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [DC > PC ? lC("smpShop:listingsKept", {
          count: DC
        }) : lC("smpShop:activeListingsOfLimit", {
          count: DC,
          limit: PC
        }), !oC && aC && (0, cC.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, XK.m)("smpListings", "hyperLimit")
          },
          children: [(0, cC.jsx)(JC.b, {}), " ", lC("smpShop:hyperRankUpTo", {
            count: yK.i
          })]
        })]
      })
    }

    function EK() {
      var CC;
      const {
        t: DC
      } = (0, AC.E)(), lC = GA(), oC = null === (CC = lC.shopInfo[lC.categoryKey]) || void 0 === CC ? void 0 : CC.items, aC = IA(oC, "collect"), PC = IA(oC, "myListing"), KC = (CC, DC) => lC.isPending(CC) || !1 === DC.canBuy;
      return (0, cC.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, cC.jsx)("h3", {
          className: "SmpSectionTitle",
          children: DC("smpShop:readyToCollect")
        }), aC.length > 0 ? (0, cC.jsx)("div", {
          className: "SmpList",
          children: aC.map((CC => {
            var oC, aC;
            let {
              key: PC,
              item: AC,
              meta: LC
            } = CC;
            return (0, cC.jsxs)("div", {
              className: "SmpRow",
              children: [(0, cC.jsx)(EA, {
                item: "sold" === LC.type ? "Gold Coin" : LC.item,
                amount: "sold" === LC.type ? 0 : LC.quantity,
                tier: null !== (oC = null === (aC = AC.enchant) || void 0 === aC ? void 0 : aC.tier) && void 0 !== oC ? oC : null
              }), (0, cC.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, cC.jsx)("b", {
                  children: (0, cC.jsx)(vA.b, {
                    text: AC.customTitle
                  })
                }), (0, cC.jsx)("small", {
                  children: (0, cC.jsx)(vA.b, {
                    text: AC.description
                  })
                })]
              }), (0, cC.jsx)(vC.k, {
                loading: KC(PC, AC),
                onClick: () => {
                  lC.act(PC)
                },
                children: DC("smpShop:collect")
              })]
            }, PC)
          }))
        }) : (0, cC.jsx)(wA, {
          title: DC("smpShop:nothingToCollect"),
          children: DC("smpShop:nothingToCollectHint")
        }), (0, cC.jsx)(RK, {
          count: PC.length
        }), PC.length > 0 ? (0, cC.jsx)("div", {
          className: "SmpList",
          children: PC.map((CC => {
            var oC, aC;
            let {
              key: PC,
              item: AC,
              meta: LC
            } = CC;
            return (0, cC.jsxs)("div", {
              className: "SmpRow",
              children: [(0, cC.jsx)(EA, {
                item: LC.item,
                amount: LC.quantity,
                tier: null !== (oC = null === (aC = AC.enchant) || void 0 === aC ? void 0 : aC.tier) && void 0 !== oC ? oC : null
              }), (0, cC.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, cC.jsx)("b", {
                  children: (0, cC.jsx)(vA.b, {
                    text: AC.customTitle
                  })
                }), (0, cC.jsx)("small", {
                  children: DC("smpShop:timeLeft", {
                    time: FA(LC.expiresAt)
                  })
                })]
              }), (0, cC.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, cC.jsx)(xA, {
                  amount: LC.pricePerItem
                }), (0, cC.jsx)("small", {
                  children: DC("smpShop:each")
                })]
              }), (0, cC.jsx)(vC.J, {
                loading: KC(PC, AC),
                onClick: () => {
                  lC.act(PC)
                },
                children: DC("smpShop:cancel")
              })]
            }, PC)
          }))
        }) : (0, cC.jsx)(wA, {
          title: DC("smpShop:noActiveListings"),
          children: DC("smpShop:noActiveListingsHint")
        })]
      })
    }

    function xK(CC) {
      let {
        done: DC,
        of: lC
      } = CC;
      return (0, cC.jsx)("span", {
        className: "SmpProgress",
        children: (0, cC.jsx)("i", {
          style: {
            width: `${Math.min(100,DC/Math.max(1,lC)*100)}%`
          }
        })
      })
    }

    function nK(CC) {
      var DC, lC, oC;
      let {
        entry: aC,
        choice: PC,
        onChoose: KC
      } = CC;
      const {
        t: LC
      } = (0, AC.E)(), bC = GA(), {
        key: hC,
        item: kC,
        meta: QC
      } = aC, rC = "dropdown" === (null === (DC = kC.userInput) || void 0 === DC ? void 0 : DC.type) ? kC.userInput.dropdownOptions : [], yC = !0 === QC.processing, iC = null !== QC.creator && (QC.owned > 0 || yC), XC = iC && QC.owned > 0 ? JA(rC) : [], RC = null === PC ? 0 : null !== (lC = null === (oC = XC.find((CC => CC.label === PC))) || void 0 === oC ? void 0 : oC.quantity) && void 0 !== lC ? lC : 0;
      return (0, cC.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, cC.jsx)(EA, {
          item: QC.item
        }), (0, cC.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, cC.jsx)("b", {
            children: (0, cC.jsx)(vA.b, {
              text: kC.customTitle
            })
          }), (0, cC.jsxs)("small", {
            children: [(0, cC.jsx)(xA, {
              amount: QC.pricePerItem
            }), " ", LC("smpShop:each"), " \xb7", " ", null === QC.creator ? LC("smpShop:you") : (0, cC.jsx)(vA.b, {
              text: [{
                entityName: QC.creator
              }]
            })]
          }), (0, cC.jsx)(xK, {
            done: QC.delivered,
            of: QC.wanted
          })]
        }), iC ? (0, cC.jsxs)(cC.Fragment, {
          children: [(0, cC.jsx)(jA, {
            options: XC.map((CC => {
              let {
                label: DC,
                quantity: lC,
                isAll: oC
              } = CC;
              return {
                value: DC,
                label: oC ? LC("smpShop:max", {
                  count: lC
                }) : String(lC)
              }
            })),
            value: PC,
            onChange: KC,
            ariaLabel: LC("smpShop:quantity")
          }), (0, cC.jsxs)(vC.r, {
            loading: bC.isPending(hC) || yC,
            disabled: null === PC,
            onClick: () => {
              bC.act(hC, PC)
            },
            children: [LC("smpShop:deliver"), " ", (0, cC.jsx)(xA, {
              amount: RC * QC.pricePerItem
            })]
          })]
        }) : (0, cC.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === QC.creator ? LC("smpShop:yourOrder") : LC("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function wK() {
      var CC;
      const {
        t: DC
      } = (0, AC.E)(), lC = GA(), aC = null === (CC = lC.shopInfo[lC.categoryKey]) || void 0 === CC ? void 0 : CC.items, PC = eA(aC, "search"), KC = eA(aC, "creator"), LC = IA(aC, "order"), bC = eA(aC, "empty"), hC = NA(PC, LC.length > 0 || null !== bC), [kC, QC] = (0, oC.useState)(!1), [rC, yC] = (0, oC.useState)({});
      return (0, cC.jsx)(lK, {
        browser: hC,
        recentLabel: DC("smpShop:recentOrders"),
        action: (0, cC.jsx)(vC.r, {
          onClick: () => {
            QC((CC => !CC))
          },
          children: DC("smpShop:createOrder")
        }),
        above: kC && (0, cC.jsx)(bK, {
          mode: "order",
          creator: KC,
          catalogue: hC.catalogue,
          names: hC.names,
          searching: hC.loading,
          prices: [],
          onPickItem: hC.searchFor,
          onClose: () => {
            QC(!1)
          }
        }),
        onBack: () => {
          QC(!1)
        },
        summary: LC.length > 0 && DC(1 === LC.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: LC.length,
          price: XA(oK(LC, "max"))
        }),
        list: hC.loading ? (0, cC.jsx)(nA, {}) : LC.length > 0 ? (0, cC.jsx)(gA.b, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: qA,
          observerUpdateDeps: [LC.length],
          children: LC.map((CC => (0, cC.jsx)(nK, {
            entry: CC,
            choice: WA(CC.item, rC[CC.key]),
            onChoose: DC => {
              yC({
                ...rC,
                [CC.key]: DC
              })
            }
          }, CC.key)))
        }) : bC ? (0, cC.jsx)(uA, {
          entry: bC
        }) : (0, cC.jsx)(nA, {
          count: 3
        })
      })
    }

    function uK() {
      var CC;
      const {
        t: DC
      } = (0, AC.E)(), lC = GA(), oC = IA(null === (CC = lC.shopInfo[lC.categoryKey]) || void 0 === CC ? void 0 : CC.items, "myOrder");
      return 0 === oC.length ? (0, cC.jsx)("div", {
        className: "SmpScreen",
        children: (0, cC.jsx)(wA, {
          title: DC("smpShop:noOrders"),
          children: DC("smpShop:noOrdersHint")
        })
      }) : (0, cC.jsx)("div", {
        className: "SmpScreen",
        children: (0, cC.jsx)("div", {
          className: "SmpList",
          children: oC.map((CC => {
            let {
              key: oC,
              item: aC,
              meta: PC
            } = CC;
            const AC = lC.isPending(oC) || !1 === aC.canBuy;
            return (0, cC.jsxs)("div", {
              className: "SmpRow",
              children: [(0, cC.jsx)(EA, {
                item: PC.item,
                amount: PC.collectable
              }), (0, cC.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, cC.jsx)("b", {
                  children: (0, cC.jsx)(vA.b, {
                    text: aC.customTitle
                  })
                }), (0, cC.jsxs)("small", {
                  children: [(0, cC.jsx)(xA, {
                    amount: PC.pricePerItem
                  }), " ", DC("smpShop:each"), PC.collectable > 0 && ` \xb7 ${DC("smpShop:readyCount",{count:PC.collectable})}`]
                }), (0, cC.jsx)(xK, {
                  done: PC.delivered,
                  of: PC.wanted
                })]
              }), PC.collectable > 0 ? (0, cC.jsx)(vC.k, {
                loading: AC,
                onClick: () => {
                  lC.act(oC)
                },
                children: DC("smpShop:collectCount", {
                  count: PC.collectable
                })
              }) : (0, cC.jsx)(vC.J, {
                loading: AC,
                onClick: () => {
                  lC.act(oC)
                },
                children: DC("smpShop:cancel")
              })]
            }, oC)
          }))
        })
      })
    }
    const jK = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      SK = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function BK(CC, DC) {
      let lC = !1;
      const oC = {};
      for (const aC in CC) DC(aC, CC[aC]) ? oC[aC] = CC[aC] : lC = !0;
      return lC ? oC : CC
    }

    function sK(CC) {
      var DC, lC, aC, LC;
      const {
        show: vC,
        shopInfo: bC,
        selectedCategoryKey: hC
      } = CC, {
        t: kC
      } = (0, AC.E)(), QC = null !== hC && void 0 !== hC ? hC : "", rC = MA(bC, QC), yC = null === (DC = bC[QC]) || void 0 === DC ? void 0 : DC.items, iC = null !== rC, [XC, RC] = (0, oC.useState)({}), [EC, xC] = (0, oC.useState)([]), [nC, wC] = (0, oC.useState)(!1), [uC, jC] = (0, oC.useState)(null), [, SC] = (0, oC.useState)(0), BC = (0, oC.useRef)(0), sC = (0, oC.useRef)({}), ZC = (0, oC.useRef)({
        items: yC,
        pending: XC,
        shopInfo: bC,
        active: iC,
        show: vC,
        canAfford: CC.canAfford,
        buy: CC.buy
      });
      ZC.current = {
        items: yC,
        pending: XC,
        shopInfo: bC,
        active: iC,
        show: vC,
        canAfford: CC.canAfford,
        buy: CC.buy
      };
      const UC = (0, oC.useCallback)((CC => {
        BC.current++;
        const DC = BC.current;
        xC((lC => [{
          id: DC,
          text: CC
        }, ...lC].slice(0, 8))), jC(DC)
      }), []);
      (0, oC.useEffect)((() => {
        if (null === uC) return;
        const CC = setTimeout((() => {
          jC(null)
        }), 3e3);
        return () => {
          clearTimeout(CC)
        }
      }), [uC]), (0, oC.useEffect)((() => {
        const DC = CC.message;
        if (!DC) return;
        const {
          shopInfo: lC,
          active: oC,
          items: aC
        } = ZC.current, PC = null !== DC.categoryKey ? null !== MA(lC, DC.categoryKey) : oC;
        (PC || oC) && UC(DC.text), PC && RC((CC => BK(CC, (CC => {
          var DC, lC;
          return !jK.has(null === aC || void 0 === aC || null === (DC = aC[CC]) || void 0 === DC || null === (lC = DC.smp) || void 0 === lC ? void 0 : lC.kind)
        }))))
      }), [CC.message, UC]), (0, oC.useEffect)((() => {
        RC((CC => BK(CC, ((CC, DC) => mA(null === yC || void 0 === yC ? void 0 : yC[CC]) === DC.snapshot))))
      }), [bC, yC]);
      const TC = Object.keys(XC).length > 0;
      (0, oC.useEffect)((() => {
        if (!TC) return;
        const CC = setInterval((() => {
          const {
            pending: CC,
            items: DC,
            show: lC
          } = ZC.current;
          if (!lC) return;
          SC((CC => CC + 1));
          const oC = Date.now(),
            aC = Object.keys(CC).filter((lC => oC - CC[lC].at >= 12e3 && mA(null === DC || void 0 === DC ? void 0 : DC[lC]) === CC[lC].snapshot));
          if (0 === aC.length) return;
          const PC = aC.some((lC => {
            var oC, aC;
            return "search" !== (null === DC || void 0 === DC || null === (oC = DC[lC]) || void 0 === oC || null === (aC = oC.smp) || void 0 === aC ? void 0 : aC.kind) || CC[lC].resend
          }));
          for (const AC of aC) sC.current[AC] = oC;
          RC((CC => BK(CC, (CC => !aC.includes(CC))))), PC && UC(kC("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(CC)
        }
      }), [TC]), (0, oC.useEffect)((() => {
        RC({})
      }), [QC]), (0, oC.useEffect)((() => {
        vC || wC(!1)
      }), [vC]);
      const dC = (0, oC.useCallback)((function(CC, DC) {
          let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: oC,
            pending: aC,
            canAfford: PC,
            buy: AC
          } = ZC.current, KC = null === oC || void 0 === oC ? void 0 : oC[CC];
          if (!KC || CC in aC || !1 === KC.canBuy) return !1;
          if (!PC(KC, (0, PA.d)(KC, DC))) return !1;
          AC(CC, KC, DC);
          const LC = {
            snapshot: mA(KC),
            at: Date.now(),
            resend: lC
          };
          return ZC.current.pending = {
            ...ZC.current.pending,
            [CC]: LC
          }, RC((DC => ({
            ...DC,
            [CC]: LC
          }))), !0
        }), []),
        MC = (0, oC.useMemo)((() => ({
          shopInfo: bC,
          categoryKey: QC,
          canAfford: CC.canAfford,
          isPending: CC => CC in XC,
          gaveUpAt: CC => {
            var DC;
            return null !== (DC = sC.current[CC]) && void 0 !== DC ? DC : 0
          },
          act: dC,
          notify: UC
        })), [bC, QC, CC.canAfford, XC, dC, UC]),
        IC = Math.min(...Object.values(XC).map((CC => CC.at))),
        eC = TC && Date.now() - IC > 1500,
        qC = EC.length > 1,
        tC = null !== (lC = null === (aC = bC[QC]) || void 0 === aC ? void 0 : aC.customTitle) && void 0 !== lC ? lC : QC,
        FC = null === (LC = bC[QC]) || void 0 === LC ? void 0 : LC.description;
      let JC = null;
      return "market" === rC ? JC = (0, cC.jsx)(cK, {}) : "sell" === rC ? JC = (0, cC.jsx)(QK, {}) : "collect" === rC ? JC = (0, cC.jsx)(EK, {}) : "orders" === rC ? JC = (0, cC.jsx)(wK, {}) : "myOrders" === rC && (JC = (0, cC.jsx)(uK, {})), (0, cC.jsx)(fA.Provider, {
        value: MC,
        children: (0, cC.jsx)("div", {
          className: "SmpShopHost",
          hidden: !iC,
          children: (0, cC.jsxs)("div", {
            className: "SmpShop",
            children: [(0, cC.jsx)("header", {
              className: "SmpHeader",
              children: (0, cC.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, cC.jsxs)("h2", {
                  children: [rC && (0, cC.jsx)(KC.b, {
                    name: SK[rC]
                  }), kC(tC)]
                }), FC && (0, cC.jsx)("p", {
                  children: (0, cC.jsx)(vA.b, {
                    text: FC
                  })
                })]
              })
            }), (0, cC.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: vC && JC
            }), (0, cC.jsxs)("button", {
              type: "button",
              className: PC()("SmpStatus", {
                SmpStatusWaiting: TC,
                SmpStatusFresh: !TC && null !== uC,
                SmpStatusHasHistory: qC
              }),
              "aria-live": "polite",
              "aria-expanded": qC ? nC : void 0,
              onClick: () => {
                qC && wC((CC => !CC))
              },
              children: [TC ? (0, cC.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, cC.jsx)(SA, {}), kC(eC ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : EC[0] ? (0, cC.jsx)("span", {
                className: "SmpStatusText",
                children: (0, cC.jsx)(vA.b, {
                  text: EC[0].text
                })
              }, EC[0].id) : (0, cC.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: kC("smpShop:ready")
              }), qC && (0, cC.jsx)("small", {
                children: kC("smpShop:recentMessages", {
                  count: EC.length
                })
              })]
            }), nC && qC && (0, cC.jsx)("div", {
              className: "SmpStatusHistory",
              children: EC.map((CC => (0, cC.jsx)("div", {
                children: (0, cC.jsx)(vA.b, {
                  text: CC.text
                })
              }, CC.id)))
            })]
          })
        })
      })
    }
    var ZK = lC(2238),
      UK = lC(35852);
    const TK = "\x1floadout";

    function dK(CC) {
      const DC = [];
      for (const lC in CC) {
        const oC = CC[lC].loadout;
        oC && DC.push({
          categoryKey: lC,
          config: oC
        })
      }
      return DC.sort(((CC, DC) => MK(CC.config) - MK(DC.config)))
    }

    function MK(CC) {
      return "gun" === CC.slot ? 0 : CC.tier
    }

    function IK(CC) {
      const DC = [];
      for (const lC of yA(CC)) CC[lC].loadout ? DC.includes(TK) || DC.push(TK) : DC.push(lC);
      return DC
    }

    function eK(CC, DC) {
      const lC = [];
      for (const oC in CC) {
        const aC = CC[oC].loadout;
        (null === aC || void 0 === aC ? void 0 : aC.kind) === DC && lC.push({
          key: oC,
          item: CC[oC],
          meta: aC
        })
      }
      return lC.sort(((CC, DC) => {
        const lC = tK(CC.meta) - tK(DC.meta);
        return 0 !== lC ? lC : CC.meta.free !== DC.meta.free ? CC.meta.free ? -1 : 1 : CC.key.localeCompare(DC.key)
      }))
    }
    const qK = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function tK(CC) {
      return "gun" === CC.kind ? qK.indexOf(CC.gunClass) : 0
    }
    const FK = ["damage", "fireRate", "accuracy"];

    function JK(CC, DC) {
      var lC, oC, aC;
      const PC = UK.d[CC];
      if (!PC) return null;
      const AC = {
        ...PC,
        ...DC
      };
      return {
        damage: AC.damage * (null !== (lC = AC.shotPelletCount) && void 0 !== lC ? lC : 1),
        fireRate: OK(AC.fireRate, null !== (oC = AC.burstCount) && void 0 !== oC ? oC : 1, null !== (aC = AC.burstDelay) && void 0 !== aC ? aC : 0),
        accuracy: -(AC.altInaccuracyStanding + AC.altInaccuracyFromShot),
        clipSize: AC.clipSize
      }
    }

    function OK(CC, DC, lC) {
      return 6e4 * DC / (6e4 / CC + (DC - 1) * lC)
    }

    function VK(CC, DC, lC, oC) {
      if ("accuracy" !== CC) return lC <= 0 ? 1 : DC / lC;
      const aC = Math.sqrt(-oC) - Math.sqrt(-lC);
      return aC <= 0 ? 1 : 1 - (Math.sqrt(-DC) - Math.sqrt(-lC)) / aC * .94
    }

    function HK(CC) {
      let {
        iconName: DC
      } = CC;
      return RC.gameBridge.lookup("isItemName", DC) ? (0, cC.jsx)(LA.c, {
        itemName: DC,
        amount: 1
      }) : (0, cC.jsx)(KC.b, {
        name: DC,
        className: "2x"
      })
    }
    const WK = {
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

    function mK(CC) {
      let {
        entry: DC,
        stats: lC,
        bars: oC,
        compared: aC,
        buy: LC,
        canAfford: vC,
        currency: bC
      } = CC;
      const {
        t: hC
      } = (0, AC.E)(), {
        meta: kC
      } = DC;
      return (0, cC.jsxs)("div", {
        className: PC()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: kC.equipped,
          LoadoutCardLocked: !kC.unlocked
        }),
        children: [!kC.unlocked && (0, cC.jsx)(KC.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, cC.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, cC.jsx)(LA.c, {
            itemName: kC.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, cC.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, cC.jsx)("b", {
            children: DC.key
          }), (0, cC.jsxs)("small", {
            children: [hC(WK[kC.gunClass]), lC && (0, cC.jsxs)(cC.Fragment, {
              children: [" \xb7 ", hC("loadoutShop:rounds", {
                count: lC.clipSize
              })]
            })]
          })]
        }), lC && oC && (0, cC.jsx)("div", {
          className: "LoadoutStats",
          children: FK.map((CC => {
            const DC = aC ? function(CC, DC) {
              const lC = Math.max(Math.abs(CC), Math.abs(DC), 1);
              return Math.abs(CC - DC) / lC < .05 ? null : CC > DC ? "better" : "worse"
            }(lC[CC], aC[CC]) : null;
            return (0, cC.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, cC.jsx)("span", {
                children: hC(`loadoutShop:${CC}`)
              }), (0, cC.jsx)("div", {
                className: "LoadoutBar",
                children: (0, cC.jsx)("i", {
                  className: PC()({
                    LoadoutBarBetter: "better" === DC,
                    LoadoutBarWorse: "worse" === DC
                  }),
                  style: {
                    width: 100 * oC[CC] + "%"
                  }
                })
              })]
            }, CC)
          }))
        }), (0, cC.jsx)(GK, {
          entry: DC,
          buy: LC,
          canAfford: vC,
          currency: bC
        })]
      })
    }

    function fK(CC) {
      let {
        entry: DC,
        buy: lC,
        canAfford: oC,
        currency: aC
      } = CC;
      const {
        meta: AC
      } = DC;
      return (0, cC.jsxs)("div", {
        className: PC()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: AC.equipped,
          LoadoutCardLocked: !AC.unlocked
        }),
        children: [!AC.unlocked && (0, cC.jsx)(KC.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, cC.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, cC.jsx)(KC.b, {
            name: AC.icon
          })
        }), (0, cC.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, cC.jsx)("b", {
            children: DC.key
          }), (0, cC.jsx)("small", {
            children: AC.description
          })]
        }), (0, cC.jsx)(GK, {
          entry: DC,
          buy: lC,
          canAfford: oC,
          currency: aC
        })]
      })
    }

    function GK(CC) {
      let {
        entry: DC,
        buy: lC,
        canAfford: oC,
        currency: aC
      } = CC;
      const {
        t: LC
      } = (0, AC.E)(), {
        meta: bC,
        item: hC
      } = DC, kC = () => {
        lC(DC.key, hC)
      };
      return (0, cC.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [bC.equipped && (0, cC.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, cC.jsx)(KC.b, {
            name: "check"
          }), LC("loadoutShop:equipped")]
        }), bC.unlocked && !bC.equipped && (0, cC.jsxs)(cC.Fragment, {
          children: [(0, cC.jsx)("span", {
            className: "LoadoutCardState",
            children: bC.free ? LC("loadoutShop:free") : LC("loadoutShop:owned")
          }), (0, cC.jsx)(vC.f, {
            className: "LoadoutCardButton",
            disabled: !oC,
            onClick: kC,
            children: LC("loadoutShop:equip")
          })]
        }), !bC.unlocked && (0, cC.jsxs)(cC.Fragment, {
          children: [(0, cC.jsxs)("span", {
            className: PC()("LoadoutPrice", {
              LoadoutPriceShort: !oC
            }),
            children: [aC && (0, cC.jsx)("span", {
              className: "LoadoutPriceIcon",
              style: {
                color: aC.iconColour
              },
              children: (0, cC.jsx)(HK, {
                iconName: aC.icon
              })
            }), hC.cost]
          }), (0, cC.jsx)(vC.k, {
            className: "LoadoutCardButton",
            disabled: !oC,
            onClick: kC,
            children: LC("loadoutShop:unlock")
          })]
        })]
      })
    }

    function gK(CC) {
      let {
        shopInfo: DC,
        selectedCategoryKey: lC,
        selectCategory: aC,
        buy: PC,
        canAfford: KC,
        currencyAmounts: LC
      } = CC;
      const {
        t: vC
      } = (0, AC.E)(), bC = dK(DC), {
        loadout: hC,
        items: kC
      } = DC[lC], QC = CC => KC(CC, (0, PA.d)(CC, null)), rC = {
        buy: (CC, DC) => {
          QC(DC) && PC(CC, DC)
        },
        affordable: QC,
        currencyAmounts: LC
      };
      return (0, cC.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, cC.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, cC.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, cC.jsx)("h2", {
              children: vC("loadoutShop:title")
            }), (0, cC.jsx)("p", {
              children: vC("loadoutShop:subtitle")
            })]
          }), (0, cC.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: bC.map((CC => {
              var PC, AC;
              const {
                config: KC
              } = CC;
              return (0, cC.jsxs)(oC.Fragment, {
                children: ["perk" === KC.slot && (0, cC.jsx)(YK, {
                  points: KC.points,
                  reached: (null !== (PC = null === LC || void 0 === LC || null === (AC = LC[KC.pointsCurrency]) || void 0 === AC ? void 0 : AC.amount) && void 0 !== PC ? PC : 0) >= KC.points
                }), (0, cC.jsx)(NK, {
                  slot: CC,
                  items: DC[CC.categoryKey].items,
                  selected: CC.categoryKey === lC,
                  onClick: () => {
                    aC(CC.categoryKey)
                  }
                })]
              }, CC.categoryKey)
            }))
          }), (0, cC.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === hC || void 0 === hC ? void 0 : hC.slot) && (0, cC.jsx)(CL, {
              items: kC,
              ...rC
            }), "perk" === (null === hC || void 0 === hC ? void 0 : hC.slot) && (0, cC.jsxs)(cC.Fragment, {
              children: [(0, cC.jsx)("p", {
                className: "LoadoutPickerNote",
                children: vC("loadoutShop:tierPicker", {
                  tier: hC.tier,
                  points: hC.points
                })
              }), (0, cC.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: eK(kC, "perk").map((CC => (0, cC.jsx)(fK, {
                  entry: CC,
                  buy: rC.buy,
                  canAfford: QC(CC.item),
                  currency: zK(LC, CC.item)
                }, CC.key)))
              })]
            })]
          })]
        })
      })
    }

    function zK(CC, DC) {
      return DC.currency ? null === CC || void 0 === CC ? void 0 : CC[DC.currency] : void 0
    }

    function YK(CC) {
      let {
        points: DC,
        reached: lC
      } = CC;
      const {
        t: oC
      } = (0, AC.E)();
      return (0, cC.jsxs)("div", {
        className: PC()("LoadoutStep", {
          LoadoutStepReached: lC
        }),
        title: oC("loadoutShop:pointsTooltip", {
          points: DC
        }),
        children: [(0, cC.jsx)(KC.b, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, cC.jsxs)("span", {
          children: [lC && (0, cC.jsx)(KC.b, {
            name: "check"
          }), oC("loadoutShop:points", {
            points: DC
          })]
        })]
      })
    }

    function NK(CC) {
      let {
        slot: DC,
        items: lC,
        selected: oC,
        onClick: aC
      } = CC;
      const {
        t: LC
      } = (0, AC.E)(), {
        config: vC
      } = DC, bC = "gun" === vC.slot ? pK(eK(lC, "gun")) : pK(eK(lC, "perk")), hC = "gun" === vC.slot ? LC("loadoutShop:gun") : LC("loadoutShop:tier", {
        tier: vC.tier
      });
      return (0, cC.jsxs)("button", {
        type: "button",
        className: PC()("LoadoutSlot", {
          LoadoutSlotSelected: oC,
          LoadoutSlotEmpty: !bC
        }),
        "data-pad-tab": !0,
        "data-pad-selected": oC ? "true" : void 0,
        "aria-pressed": oC,
        onClick: aC,
        children: [(0, cC.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === bC || void 0 === bC ? void 0 : bC.meta.kind) && (0, cC.jsx)(LA.c, {
            itemName: bC.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === bC || void 0 === bC ? void 0 : bC.meta.kind) && (0, cC.jsx)(KC.b, {
            name: bC.meta.icon
          }), !bC && (0, cC.jsx)(KC.b, {
            name: "plus"
          })]
        }), (0, cC.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, cC.jsx)("small", {
            children: hC
          }), (0, cC.jsx)("b", {
            children: bC ? bC.key : LC("gun" === vC.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function pK(CC) {
      var DC;
      return null !== (DC = CC.find((CC => CC.meta.equipped))) && void 0 !== DC ? DC : null
    }

    function CL(CC) {
      let {
        items: DC,
        buy: lC,
        affordable: oC,
        currencyAmounts: aC
      } = CC;
      const {
        t: PC
      } = (0, AC.E)(), KC = eK(DC, "gun"), LC = pK(KC), vC = {};
      for (const {
          meta: AC
        }
        of KC) {
        const CC = ZK.d.get(`${AC.gun}GunStats`),
          DC = JK(AC.gun, CC);
        DC && (vC[AC.gun] = DC)
      }
      const bC = function(CC) {
          const DC = {},
            lC = {};
          for (const aC of FK) {
            DC[aC] = -1 / 0, lC[aC] = 1 / 0;
            for (const oC in CC) DC[aC] = Math.max(DC[aC], CC[oC][aC]), lC[aC] = Math.min(lC[aC], CC[oC][aC])
          }
          const oC = {};
          for (const aC in CC) {
            oC[aC] = {};
            for (const PC of FK) oC[aC][PC] = Math.max(.06, VK(PC, CC[aC][PC], DC[PC], lC[PC]))
          }
          return oC
        }(vC),
        hC = LC ? vC[LC.meta.gun] : void 0,
        [kC, QC] = PC("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, cC.jsxs)(cC.Fragment, {
        children: [LC && (0, cC.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [kC, (0, cC.jsx)("b", {
            className: "LoadoutGold",
            children: LC.key
          }), QC]
        }), (0, cC.jsx)("div", {
          className: "LoadoutGunGrid",
          children: KC.map((CC => (0, cC.jsx)(mK, {
            entry: CC,
            stats: vC[CC.meta.gun],
            bars: bC[CC.meta.gun],
            compared: CC.meta.equipped ? void 0 : hC,
            buy: lC,
            canAfford: oC(CC.item),
            currency: zK(aC, CC.item)
          }, CC.key)))
        })]
      })
    }
    var DL = lC(35868),
      lL = lC(35860);

    function oL(CC) {
      let {
        currency: DC,
        info: lC,
        smaller: aC,
        show: AC
      } = CC;
      const KC = (0, oC.useRef)(null);
      (0, lL.f)(DC, KC, AC);
      const LC = (0, lL.h)(DC, lC.amount);
      return (0, cC.jsxs)("div", {
        className: PC()("ShopCurrencyDiv", {
          SmallText: aC
        }),
        children: [(0, cC.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, cC.jsx)("div", {
            ref: KC,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: lC.iconColour
            },
            children: (0, cC.jsx)(HK, {
              iconName: lC.icon
            })
          }), "\xa0", (0, DL.d)(LC, 6)]
        }), void 0 !== lC.subtext && lC.subtext.length > 0 && (0, cC.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, cC.jsx)(vA.b, {
            text: lC.subtext
          })
        })]
      })
    }
    class aL {
      constructor(CC) {
        this.info = CC
      }
      static fromShopInfo(CC) {
        const DC = {};
        for (const lC in CC) {
          const oC = !0 === CC[lC].redDot && !0 !== CC[lC].forceRemoveRedDot;
          DC[lC] = {
            redDot: oC,
            items: {}
          };
          for (const aC in CC[lC].items) {
            const oC = CC[lC].items[aC],
              PC = !0 === oC.redDot && !0 !== oC.forceRemoveRedDot;
            DC[lC].items[aC] = {
              redDot: PC
            }
          }
        }
        return new aL(DC)
      }
      anyCategoryHasRedDots() {
        for (const CC in this.info)
          if (this.categoryHasRedDot(CC)) return !0;
        return !1
      }
      doesCategoryExist(CC) {
        return !(0, Tl.O)(this.info[CC])
      }
      categoryHasRedDot(CC) {
        return !0 === this.info[CC].redDot
      }
      updateCategoryRedDot(CC, DC) {
        this.info[CC].redDot = DC
      }
      doesItemExist(CC, DC) {
        return this.doesCategoryExist(CC) && !(0, Tl.O)(this.info[CC].items[DC])
      }
      itemHasRedDot(CC, DC) {
        return !0 === this.info[CC].items[DC].redDot
      }
      updateItemRedDot(CC, DC, lC) {
        this.info[CC].items[DC].redDot = lC
      }
      shallowCopy() {
        return new aL(this.info)
      }
    }

    function PL(CC, DC) {
      return `${CC}\x1f${DC}`
    }

    function AL(CC, DC, lC) {
      const oC = aL.fromShopInfo(CC);
      for (const KC in CC) {
        var aC;
        if (lC.doesCategoryExist(KC)) {
          (null === (aC = DC[KC]) || void 0 === aC ? void 0 : aC.redDot) === CC[KC].redDot && oC.updateCategoryRedDot(KC, lC.categoryHasRedDot(KC));
          for (const aC in CC[KC].items) {
            var PC, AC;
            lC.doesItemExist(KC, aC) && ((null === (PC = DC[KC]) || void 0 === PC || null === (AC = PC.items[aC]) || void 0 === AC ? void 0 : AC.redDot) === CC[KC].items[aC].redDot && oC.updateItemRedDot(KC, aC, lC.itemHasRedDot(KC, aC)))
          }
        }
      }
      return oC
    }

    function KL(CC, DC, lC, oC) {
      if (null !== DC && !oC) return DC;
      if (null === lC || !CC[lC]) {
        const DC = yA(CC);
        return DC.length > 0 ? DC[0] : null
      }
      return lC
    }

    function LL(CC, DC, lC) {
      if ((0, Tl.O)(CC) || 0 === Object.keys(CC).length) return {
        shopInfo: {},
        redDotInfo: aL.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: oC,
        autoSelectCategory: aC
      } = function(CC) {
        const DC = sC.siteUsedData[sC.siteUsed].adConfig.showRewardedAds,
          lC = {};
        let oC = null;
        for (const aC in CC) {
          const PC = CC[aC],
            AC = {};
          let KC = !1;
          for (const CC in PC.items) {
            const lC = PC.items[CC];
            (0, PA.n)(lC, DC) && (AC[CC] = lC, KC = !0)
          }
          KC && (lC[aC] = {
            ...PC,
            items: AC
          }, !0 === PC.autoSelectCategory && (oC = aC))
        }
        return {
          shopInfo: lC,
          autoSelectCategory: oC
        }
      }(CC);
      return {
        shopInfo: oC,
        redDotInfo: AL(oC, DC.shopInfo, DC.redDotInfo),
        selectedCategoryKey: KL(oC, aC, DC.selectedCategoryKey, lC)
      }
    }

    function vL(CC, DC, lC, oC, aC) {
      const PC = {},
        AC = (CC, DC, AC, KC) => {
          var LC, vC;
          const bC = PL(CC, DC),
            cC = null !== (LC = lC[bC]) && void 0 !== LC ? LC : lC[DC];
          if (null !== (vC = KC.userInput) && void 0 !== vC && vC.type) switch (KC.userInput.type) {
            case "dropdown": {
              var hC;
              const CC = !cC || !KC.userInput.dropdownOptions.some((CC => (0, PA.h)(CC) === cC)),
                DC = KC.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === AC || void 0 === AC || null === (hC = AC.userInput) || void 0 === hC ? void 0 : hC.type) || JSON.stringify(AC.userInput.dropdownOptions) !== JSON.stringify(KC.userInput.dropdownOptions)),
                lC = KC.userInput,
                oC = !(0, Tl.O)(lC.initialValue) && lC.dropdownOptions.some((CC => (0, PA.h)(CC) === lC.initialValue));
              var kC;
              if (CC || DC)
                if (oC) PC[bC] = null !== (kC = KC.userInput.initialValue) && void 0 !== kC ? kC : null;
                else KC.userInput.dropdownOptions.length > 0 ? PC[bC] = (0, PA.h)(KC.userInput.dropdownOptions[0]) : PC[bC] = null;
              else PC[bC] = cC;
              return
            }
            case "text":
            case "number":
              var QC, rC, yC;
              if ((null === AC || void 0 === AC ? void 0 : AC.userInput) !== KC.userInput) PC[bC] = null !== (QC = null !== (rC = KC.userInput.initialValue) && void 0 !== rC ? rC : cC) && void 0 !== QC ? QC : "";
              else PC[bC] = null !== (yC = null !== cC && void 0 !== cC ? cC : KC.userInput.initialValue) && void 0 !== yC ? yC : "";
              return;
            case "color":
              var iC, XC, RC;
              if ((null === AC || void 0 === AC ? void 0 : AC.userInput) !== KC.userInput) PC[bC] = null !== (iC = null !== (XC = KC.userInput.initialValue) && void 0 !== XC ? XC : cC) && void 0 !== iC ? iC : "#000000";
              else PC[bC] = null !== (RC = null !== cC && void 0 !== cC ? cC : KC.userInput.initialValue) && void 0 !== RC ? RC : "#000000";
              return;
            case "player": {
              const CC = (0, PA.l)(oC, aC, KC.userInput);
              return void(cC && CC.includes(cC) ? PC[bC] = cC : PC[bC] = CC.length > 0 ? CC[0] : null)
            }
          }
        };
      for (const LC in CC)
        for (const lC in CC[LC].items) {
          var KC;
          const oC = CC[LC].items[lC];
          AC(LC, lC, null === (KC = DC[LC]) || void 0 === KC ? void 0 : KC.items[lC], oC)
        }
      return PC
    }

    function bL(CC, DC) {
      return !(0, Tl.O)(DC) && !(0, Tl.O)(CC) && DC in CC
    }
    const cL = (0, oC.memo)((function(CC) {
      var DC, lC;
      let {
        show: aC
      } = CC;
      const AC = (0, pD.e)("players", iL),
        KC = (0, pD.e)("players", XL),
        bC = (0, QA.e)(),
        [hC, QC] = (0, oC.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: aL.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        rC = (0, oC.useRef)(""),
        iC = (0, oC.useRef)(null),
        XC = (0, oC.useRef)(null),
        EC = (0, oC.useRef)(0),
        xC = (0, oC.useRef)(void 0),
        nC = (0, oC.useRef)(null),
        wC = (0, oC.useRef)(hC),
        uC = (0, oC.useRef)(null),
        SC = hC.redDotInfo.anyCategoryHasRedDots(),
        [BC, sC] = (0, oC.useState)(null),
        ZC = (0, oC.useRef)(!1);
      let UC = !1,
        TC = 0,
        dC = 0;
      if (hC.currencyAmounts) {
        for (const CC in hC.currencyAmounts) {
          var MC;
          const DC = hC.currencyAmounts[CC];
          DC.hidden || (TC++, (null === (MC = DC.subtext) || void 0 === MC ? void 0 : MC.length) > 0 && dC++)
        }
        UC = TC + dC > 4
      }(0, oC.useEffect)((() => {
        dl.h.zb("showShopIconRedDot", SC, !0)
      }), [SC]), (0, oC.useEffect)((() => {
        RC.gameBridge.send("setShopOpen", aC), aC || (clearTimeout(xC.current), QC((CC => CC.awaitingPurchase ? {
          ...CC,
          awaitingPurchase: !1
        } : CC)))
      }), [aC]), (0, oC.useEffect)((() => () => {
        RC.gameBridge.send("setShopOpen", !1), clearTimeout(xC.current)
      }), []), (0, oC.useEffect)((() => {
        wC.current = hC
      }), [hC]), (0, oC.useEffect)((() => {
        if (null === BC) return;
        return (0, hA.d)("pointerdown", (CC => {
          const DC = CC.target;
          null !== DC && void 0 !== DC && DC.closest(".ShopItem") || sC(null)
        }))
      }), [BC]);
      const IC = CC => {
          QC((DC => ({
            ...DC,
            ...CC
          })))
        },
        eC = CC => {
          var DC;
          clearTimeout(null === (DC = hC.onBoughtInfo) || void 0 === DC ? void 0 : DC.timeout);
          const lC = setTimeout((() => {
            IC({
              onBoughtInfo: null
            })
          }), 3e3);
          rC.current = CC, IC({
            onBoughtInfo: {
              text: CC,
              timeout: lC,
              categoryKey: iC.current
            }
          })
        },
        qC = CC => {
          const DC = LL(CC, hC, !0);
          return 0 === Object.keys(DC.shopInfo).length && jC.e.set({
            openEverythingMenuName: null
          }), {
            ...DC,
            userInputsPerItem: vL(DC.shopInfo, hC.shopInfo, hC.userInputsPerItem, AC, KC)
          }
        },
        FC = () => {
          var CC;
          return null !== (CC = uC.current) && void 0 !== CC ? CC : hC
        },
        JC = CC => {
          const DC = FC(),
            lC = LL(CC, DC, !1);
          uC.current = lC;
          const oC = lC.redDotInfo.anyCategoryHasRedDots();
          oC !== DC.redDotInfo.anyCategoryHasRedDots() && dl.h.zb("showShopIconRedDot", oC, !0)
        },
        OC = () => {
          const CC = uC.current;
          null !== CC && (uC.current = null, QC((DC => {
            const lC = vL(CC.shopInfo, DC.shopInfo, DC.userInputsPerItem, AC, KC);
            return {
              ...DC,
              ...CC,
              userInputsPerItem: lC
            }
          })))
        },
        VC = (CC, DC, lC) => {
          const oC = hC.selectedCategoryKey,
            aC = PL(oC, CC),
            PC = null !== lC && void 0 !== lC ? lC : hC.userInputsPerItem[aC],
            AC = {
              categoryKey: oC,
              itemKey: CC,
              userInput: PC
            };
          if (iC.current = oC, DC.isRewardedAd) {
            if (Date.now() - EC.current < 5e3) return;
            (0, MD.ab)((() => {
              var lC, oC, PC;
              console.log("bought rewarded ad");
              const KC = uC.current,
                LC = (null !== KC && void 0 !== KC ? KC : wC.current).shopInfo,
                vC = AC.categoryKey ? null === (lC = LC[AC.categoryKey]) || void 0 === lC ? void 0 : lC.items[CC] : null;
              if (!vC || !vC.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (oC = DC.userInput) || void 0 === oC ? void 0 : oC.type) === (null === vC || void 0 === vC || null === (PC = vC.userInput) || void 0 === PC ? void 0 : PC.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: bC,
                userInputsPerItem: cC
              } = wC.current, hC = mC.current;
              AC.userInput = (null === KC ? cC : vL(KC.shopInfo, bC, cC, hC.playerIds, hC.localPlayerId))[aC], RC.gameBridge.send("buyShopItem", AC), DC.onBoughtMessage && eC(DC.onBoughtMessage)
            })), EC.current = Date.now()
          } else {
            RC.gameBridge.send("buyShopItem", AC), IC({
              awaitingPurchase: !0
            }), clearTimeout(xC.current), xC.current = setTimeout((() => {
              nC.current = null, IC({
                awaitingPurchase: !1
              })
            }), 1e3);
            const CC = (0, PA.d)(DC, PC);
            if (nC.current = null, !isNaN(CC) && bL(hC.currencyAmounts, DC.currency)) {
              0 !== CC && (nC.current = {
                currency: DC.currency,
                amountBefore: hC.currencyAmounts[DC.currency].amount
              });
              const lC = {
                ...hC.currencyAmounts
              };
              lC[DC.currency].amount -= CC, IC({
                currencyAmounts: lC
              })
            }
            DC.onBoughtMessage && eC(DC.onBoughtMessage)
          }
        },
        HC = (CC, DC) => {
          if (null === DC || !CC.shopInfo[DC]) return CC;
          let lC = CC.redDotInfo;
          return lC.categoryHasRedDot(DC) && (lC.updateCategoryRedDot(DC, !1), lC = lC.shallowCopy()), {
            ...CC,
            selectedCategoryKey: DC,
            redDotInfo: lC
          }
        },
        WC = CC => {
          OC(), QC((DC => HC(DC, CC)))
        };
      (0, Kl.h)(kA.m, (() => {
        OC(), QC((CC => {
          const DC = (0, kA.q)(yA(CC.shopInfo), CC.selectedCategoryKey, (DC => (0, kA.j)(CC.shopInfo[DC].items)));
          return DC === CC.selectedCategoryKey ? CC : HC(CC, DC)
        }))
      })), (0, Kl.h)("showShopFromServer", (CC => {
        let {
          toggle: DC,
          pP: lC
        } = CC;
        const oC = 0 !== Object.keys(FC().shopInfo).length;
        lC && WC(lC), !oC || DC && aC ? jC.e.set({
          openEverythingMenuName: null
        }) : jC.e.set({
          openEverythingMenuName: ID.n.SHOP
        })
      })), (0, Kl.h)("closeShopOnDamaged", (() => {
        aC && jC.e.set({
          openEverythingMenuName: null
        })
      })), (0, Kl.h)("overShopInfo", (CC => {
        eC(CC)
      })), (0, yC.f)("currencyAmounts", (CC => {
        var DC;
        const lC = nC.current;
        lC && (null === CC || void 0 === CC || null === (DC = CC[lC.currency]) || void 0 === DC ? void 0 : DC.amount) === lC.amountBefore ? IC({
          currencyAmounts: CC
        }) : (nC.current = null, IC({
          currencyAmounts: CC,
          awaitingPurchase: !1
        }))
      })), (0, yC.f)("shopInfo", (CC => {
        aC ? IC({
          ...qC(CC),
          awaitingPurchase: !1
        }) : JC(CC)
      })), (0, oC.useLayoutEffect)((() => {
        aC && OC()
      }), [aC]);
      const mC = (0, oC.useRef)({
        playerIds: AC,
        localPlayerId: KC
      });
      (0, oC.useEffect)((() => {
        mC.current.playerIds === AC && mC.current.localPlayerId === KC || (mC.current = {
          playerIds: AC,
          localPlayerId: KC
        }, aC ? QC((CC => {
          const DC = qC(CC.shopInfo);
          return {
            ...CC,
            ...DC
          }
        })) : JC(FC().shopInfo))
      }), [AC, KC]);
      const fC = hC.selectedCategoryKey,
        GC = (0, iK.d)(),
        gC = (CC, DC) => {
          var lC, oC;
          return (isNaN(DC) || (0, Tl.O)(CC.currency) || bL(hC.currencyAmounts, CC.currency) && DC <= hC.currencyAmounts[CC.currency].amount) && (null === (lC = CC.canBuy) || void 0 === lC || lC) && !(null !== (oC = CC.hidden) && void 0 !== oC && oC)
        },
        zC = (CC, DC) => {
          var lC, oC, aC;
          const AC = PL(fC, CC),
            KC = hC.shopInfo[fC].items[CC],
            bC = GC ? KC : function(CC) {
              var DC, lC, oC, aC;
              const PC = CC.ifHyperRankUnsold;
              if (!PC) return CC;
              return {
                ...CC,
                canBuy: null !== (DC = PC.canBuy) && void 0 !== DC ? DC : CC.canBuy,
                buyButtonText: null !== (lC = PC.buyButtonText) && void 0 !== lC ? lC : CC.buyButtonText,
                customTitle: null !== (oC = PC.customTitle) && void 0 !== oC ? oC : CC.customTitle,
                description: null !== (aC = PC.description) && void 0 !== aC ? aC : CC.description
              }
            }(KC),
            kC = hC.userInputsPerItem[AC],
            QC = (0, PA.d)(bC, kC),
            rC = gC(bC, QC),
            yC = bC.enchant,
            iC = yC ? (0, tC.xb)(null !== (lC = bC.customTitle) && void 0 !== lC ? lC : CC, {
              colour: tC.qb[yC.tier]
            }) : null !== (oC = bC.customTitle) && void 0 !== oC ? oC : CC,
            XC = DC => {
              const lC = null !== DC && void 0 !== DC ? DC : kC,
                oC = void 0 !== DC ? (0, PA.d)(bC, DC) : QC;
              gC(bC, oC) && null !== lC && VC(CC, bC, DC);
              let aC = hC.redDotInfo;
              aC.itemHasRedDot(fC, CC) && (aC.updateItemRedDot(fC, CC, !1), aC = aC.shallowCopy()), IC({
                redDotInfo: aC
              })
            };
          return (0, cC.jsxs)("div", {
            className: PC()("ShopItem", {
              ShopItemNoInput: !bC.userInput,
              ShopItemNoInputCanBuy: !bC.userInput && rC,
              ShopItemNoInputSelected: bC.isSelected,
              ShopItemEnchant: !!yC
            }),
            "data-pad-focusable": !bC.userInput || void 0,
            "data-pad-unavailable": !bC.userInput && !rC || void 0,
            "data-pad-repeat": null !== (aC = (0, kA.c)(bC)) && void 0 !== aC ? aC : void 0,
            "data-pad-repeat-wait": hC.awaitingPurchase || void 0,
            onClick: () => {
              if (yC && ZC.current) {
                if (BC !== AC) return void sC(AC);
                sC(null)
              }
              bC.userInput || XC()
            },
            onPointerDown: CC => {
              yC && (ZC.current = (0, KA.q)(CC))
            },
            onPointerEnter: CC => {
              yC && !(0, KA.q)(CC) && sC(AC)
            },
            onPointerLeave: CC => {
              yC && !(0, KA.q)(CC) && sC((CC => CC === AC ? null : CC))
            },
            style: {
              zIndex: Object.keys(hC.shopInfo[fC].items).length - DC
            },
            children: [hC.redDotInfo.itemHasRedDot(fC, CC) && (0, cC.jsx)(LC.d, {
              top: "-6px",
              right: "-6px"
            }), bC.badge && (0, cC.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, cC.jsx)("div", {
                className: PC()("ShopBadgeMain", bC.badge.type),
                children: (0, cC.jsx)(vA.b, {
                  text: bC.badge.text
                })
              })
            }), (0, cC.jsx)("div", {
              className: "ShopItemLeft",
              children: bC.image && (0, cC.jsx)(hL, {
                item: bC,
                minWidth: 5,
                minHeight: 4.8
              })
            }), (0, cC.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, cC.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, cC.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, cC.jsx)(vA.b, {
                    text: iC
                  })
                }), (0, cC.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, cC.jsx)(vA.b, {
                    text: bC.description
                  })
                })]
              }), bC.userInput && (0, cC.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: CC => {
                  CC.stopPropagation()
                },
                children: [(0, cC.jsx)(rL, {
                  item: bC,
                  currInput: kC,
                  updateInput: DC => {
                    ((CC, DC, lC) => {
                      const oC = PL(CC, DC),
                        aC = {
                          ...hC.userInputsPerItem
                        };
                      aC[oC] = lC, IC({
                        userInputsPerItem: aC
                      })
                    })(fC, CC, DC)
                  },
                  onSubmit: CC => {
                    XC(CC)
                  }
                }), ("dropdown" !== bC.userInput.type || !bC.userInput.autoSubmit) && (0, cC.jsx)(vC.f, {
                  className: "ItemCostButton",
                  disabled: !rC && null !== kC,
                  onClick: () => {
                    XC()
                  },
                  children: (0, cC.jsx)(QL, {
                    item: bC,
                    cost: QC,
                    currencyAmounts: hC.currencyAmounts
                  })
                })]
              })]
            }), !bC.userInput && (0, cC.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, cC.jsx)(QL, {
                item: bC,
                cost: QC,
                currencyAmounts: hC.currencyAmounts
              })
            }), yC && BC === AC && (0, cC.jsxs)("div", {
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, cC.jsx)(vA.b, {
                text: iC
              }), (0, cC.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, cC.jsx)(vA.b, {
                  text: (0, AA.e)("", yC.enchantments, yC.enchantmentData)
                })
              })]
            })]
          }, AC)
        },
        YC = function(CC) {
          for (const DC in CC)
            if (CC[DC].smp) return !0;
          return !1
        }(hC.shopInfo),
        NC = MA(hC.shopInfo, fC),
        pC = function(CC, DC) {
          var lC;
          return !!DC && !(null === (lC = CC[DC]) || void 0 === lC || !lC.loadout)
        }(hC.shopInfo, fC),
        CD = (0, cC.jsx)("div", {
          className: PC()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== hC.onBoughtInfo
          }),
          children: (0, cC.jsx)(vA.b, {
            text: rC.current
          })
        });
      return (0, cC.jsx)(oA.c, {
        className: "Menu ShopBody",
        show: aC,
        children: 0 !== Object.keys(hC.shopInfo).length && (0, cC.jsxs)(cC.Fragment, {
          children: [(0, cC.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, cC.jsx)(kC, {
              items: IK(hC.shopInfo).map((CC => {
                var DC;
                return CC === TK ? {
                  id: CC,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: CC,
                  title: null !== (DC = hC.shopInfo[CC].customTitle) && void 0 !== DC ? DC : CC,
                  redDot: hC.redDotInfo.categoryHasRedDot(CC)
                }
              })),
              link: bC ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: () => {
                  (0, rA.d)({
                    page: (0, rA.b)(),
                    source: "shop"
                  })
                }
              } : void 0,
              selectedItemId: pC ? TK : fC,
              onClick: CC => {
                CC !== TK ? WC(CC) : pC || WC(dK(hC.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, kA.g)(fC)
            }), (0, cC.jsx)("div", {
              className: "MenuSideBarFooter",
              children: hC.currencyAmounts && Object.keys(hC.currencyAmounts).map((CC => {
                const DC = hC.currencyAmounts[CC];
                return DC.hidden ? null : (0, cC.jsx)(oL, {
                  currency: CC,
                  info: DC,
                  smaller: UC,
                  show: aC
                }, CC)
              }))
            })]
          }), (0, cC.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [YC && (0, cC.jsx)(sK, {
              show: aC,
              shopInfo: hC.shopInfo,
              selectedCategoryKey: fC,
              buy: (CC, DC, lC) => {
                VC(CC, DC, lC)
              },
              canAfford: gC,
              message: hC.onBoughtInfo
            }), pC && aC && (0, cC.jsxs)(cC.Fragment, {
              children: [CD, (0, cC.jsx)(gK, {
                shopInfo: hC.shopInfo,
                selectedCategoryKey: fC,
                selectCategory: WC,
                buy: VC,
                canAfford: gC,
                currencyAmounts: hC.currencyAmounts
              })]
            }), null === NC && !pC && (0, cC.jsxs)(cC.Fragment, {
              children: [CD, (0, cC.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, cC.jsxs)("div", {
                  className: "ShopItemsInner",
                  children: [(null === (DC = hC.shopInfo[fC]) || void 0 === DC ? void 0 : DC.description) && (0, cC.jsx)("div", {
                    className: "ShopCategoryDescription",
                    children: (0, cC.jsx)(vA.b, {
                      text: hC.shopInfo[fC].description
                    })
                  }), aC && (0, cC.jsx)("div", {
                    className: "ShopItems",
                    ref: XC,
                    "data-pad-initial-area": !0,
                    children: yA(null === (lC = hC.shopInfo[fC]) || void 0 === lC ? void 0 : lC.items).map(((CC, DC) => zC(CC, DC)))
                  })]
                })
              })]
            })]
          })]
        })
      })
    }));

    function hL(CC) {
      let {
        item: DC,
        minWidth: lC,
        minHeight: oC
      } = CC;
      const {
        image: aC,
        schematicId: PC,
        imageColour: AC
      } = DC;
      if (PC) return (0, cC.jsx)("div", {
        className: "ShopSchematic",
        style: {
          width: `${lC}rem`,
          height: `${oC}rem`
        },
        children: (0, cC.jsx)(bA.d, {
          game: {
            schematicId: PC
          }
        })
      });
      var LC, vC;
      if ((0, LA.d)(aC)) return (0, cC.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${lC}rem`,
          height: "0",
          minHeight: `${oC}rem`
        },
        children: (0, cC.jsx)(LA.c, {
          itemName: aC,
          amount: null !== (LC = DC.amount) && void 0 !== LC ? LC : 0,
          amountFontSize: oC / 4 + "rem",
          enchantmentTier: null === (vC = DC.enchant) || void 0 === vC ? void 0 : vC.tier
        })
      });
      const bC = aC.slice(-4);
      return ".jpg" === bC || ".png" === bC ? (0, cC.jsx)(kL, {
        image: aC,
        minWidth: lC
      }) : (0, cC.jsx)(KC.b, {
        name: aC,
        className: "SelectedItemImage",
        style: {
          color: AC
        }
      })
    }

    function kL(CC) {
      let {
        image: DC,
        minWidth: lC
      } = CC;
      const {
        gameNameWithVariation: oC
      } = (0, pD.g)("connectedGame"), aC = DC.endsWith(".jpg");
      return (0, cC.jsx)("img", {
        className: PC()({
          ShopPixelImage: !aC
        }),
        style: {
          width: `${aC?1.6*lC:lC}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,tC._b)(oC)}/${DC}`,
        alt: DC,
        draggable: !1
      })
    }

    function QL(CC) {
      let {
        item: DC,
        cost: lC,
        currencyAmounts: oC
      } = CC;
      const aC = !isNaN(lC) && 0 !== lC && bL(oC, DC.currency);
      let PC = null;
      return DC.buyButtonText ? PC = DC.buyButtonText : aC ? (PC = lC, DC.sell && (PC = -1 * lC), PC = PC.toString()) : 0 === lC ? PC = "Free" : DC.isRewardedAd && (PC = "Watch ad"), (0, Tl.O)(PC) || " " === PC ? null : (0, cC.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [aC && (0, cC.jsx)("div", {
          style: {
            color: oC[DC.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, cC.jsx)(HK, {
            iconName: oC[DC.currency].icon
          })
        }), (0, cC.jsx)("div", {
          className: "BuyItemCost",
          children: (0, cC.jsx)(vA.b, {
            text: PC
          })
        })]
      })
    }

    function rL(CC) {
      let {
        item: DC,
        currInput: lC,
        updateInput: aC,
        onSubmit: PC
      } = CC;
      const {
        t: KC
      } = (0, AC.E)(), LC = (0, oC.useRef)(null);
      if ((0, oC.useEffect)((() => {
          const CC = LC.current;
          CC && CC.value !== lC && document.activeElement !== CC && (CC.value = null !== lC && void 0 !== lC ? lC : "")
        }), [lC]), !DC.userInput) return null;
      let vC = DC.userInput;
      if (XC.featureFlags.sanitizeShopInput && "text" === DC.userInput.type && (vC = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === vC.type || "number" === vC.type) {
        var bC, hC;
        console.assert(void 0 !== lC, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(DC)}`);
        const CC = "text" === vC.type && vC.wordCharsOnly;
        return (0, cC.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, cC.jsx)(nC.c, {
            className: "ShopItemUserInputText",
            placeholderText: KC(vC.placeholderText),
            defaultValue: lC,
            domRef: LC,
            onValueChange: (DC, lC) => {
              !0 === CC && (DC = (0, da.db)(DC)), LC.current.value = DC, aC(DC)
            },
            onEnter: PC,
            type: vC.type
          }, (null !== (bC = vC.initialValue) && void 0 !== bC ? bC : "") + (null !== (hC = vC.placeholderText) && void 0 !== hC ? hC : ""))
        })
      }
      if ("dropdown" === vC.type) {
        console.assert(void 0 !== lC, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(DC)}`);
        const CC = vC.autoSubmit;
        return (0, cC.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, cC.jsx)(YD.b, {
            options: vC.dropdownOptions.map((CC => (0, PA.h)(CC))),
            value: lC,
            onChange: DC => {
              let {
                value: lC
              } = DC;
              aC(lC), CC && PC(lC)
            }
          })
        })
      }
      return "player" === vC.type ? (0, cC.jsx)(yL, {
        userInput: vC,
        currInput: lC,
        updateInput: aC
      }) : "color" === vC.type ? (0, cC.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, cC.jsx)("input", {
          type: "color",
          value: lC,
          onChange: CC => {
            aC(CC.target.value)
          }
        })
      }) : null
    }

    function yL(CC) {
      let {
        userInput: DC,
        currInput: lC,
        updateInput: oC
      } = CC;
      const aC = (0, pD.g)("players"),
        PC = (0, pD.g)("hiddenPlayerNames"),
        AC = (0, PA.l)(aC.ids, aC.localId, DC);
      return (0, cC.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, cC.jsx)(YD.b, {
          options: AC.map((CC => {
            const {
              name: DC
            } = aC.byId[CC];
            return {
              value: CC,
              label: null === DC ? "" : (0, cA.f)(DC, PC)
            }
          })),
          value: lC,
          onChange: CC => {
            let {
              value: DC
            } = CC;
            oC(DC)
          }
        })
      })
    }

    function iL(CC) {
      let {
        ids: DC
      } = CC;
      return DC
    }

    function XL(CC) {
      let {
        localId: DC
      } = CC;
      return DC
    }
    var RL = lC(1885);
    const EL = (0, lC(1654).e)((CC => CC.PadLobbyShortcuts)),
      xL = (0, oC.lazy)((() => Promise.resolve().then((() => lC(5722))).then((CC => ({
        default: CC.Lobbyleaderboard
      }))))),
      nL = (0, oC.lazy)((() => lC.e(263).then((() => lC(43414))).then((CC => ({
        default: CC.LobbyManageView
      })))));

    function wL(CC) {
      let {
        show: DC
      } = CC;
      return DC ? (0, cC.jsx)(uL, {}) : null
    }

    function uL() {
      const CC = (0, QA.e)();
      return (0, cC.jsxs)(cC.Fragment, {
        children: [(0, cC.jsx)(EL, {}), (0, cC.jsxs)(oC.Suspense, {
          fallback: (0, cC.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, cC.jsx)(wC.e, {})
          }),
          children: [CC && (0, cC.jsx)(nL, {
            leaderboard: (0, cC.jsx)(xL, {})
          }), !CC && (0, cC.jsx)(xL, {})]
        })]
      })
    }
    var jL = lC(1803),
      SL = lC(3290),
      BL = lC(2004),
      sL = lC(4373),
      ZL = lC(3842),
      UL = lC(1744),
      TL = lC(1708),
      dL = lC(4313),
      ML = lC(4323),
      IL = lC(4472),
      eL = lC(3316);
    const qL = "storeRecentGiftRecipients",
      tL = new Map;

    function FL() {
      try {
        const CC = yl.i.getItem(qL);
        return Array.isArray(CC) ? CC.filter((CC => "string" === typeof(null === CC || void 0 === CC ? void 0 : CC.name) && CC.name.length > 0)).map((CC => ({
          name: CC.name,
          cosmetics: CC.cosmetics && "object" === typeof CC.cosmetics ? CC.cosmetics : null
        }))) : []
      } catch {
        return []
      }
    }

    function JL(CC, DC) {
      var lC;
      const [aC, PC] = (0, oC.useState)(""), [AC, KC] = (0, oC.useState)("search"), [LC, vC] = (0, oC.useState)(null), [bC, cC] = (0, oC.useState)(null), hC = (0, oC.useRef)(null), kC = (0, oC.useRef)(null);
      (0, oC.useEffect)((() => () => {
        hC.current && clearTimeout(hC.current)
      }), []), (0, oC.useEffect)((() => {
        DC || yC()
      }), [DC]);
      const QC = null !== (lC = null === LC || void 0 === LC ? void 0 : LC.name) && void 0 !== lC ? lC : null;

      function rC() {
        hC.current && (clearTimeout(hC.current), hC.current = null)
      }

      function yC() {
        rC(), PC(""), KC("search"), vC(null)
      }(0, oC.useEffect)((() => {
        if (null === QC || CC === ZC.NULL_USER_CONTEXT) return;
        const DC = QC.toLowerCase();
        if (DC === CC.getPlayerName().toLowerCase()) return void cC({
          name: QC,
          result: {
            giftRecipientFound: !1,
            giftRecipientError: "store:giftRecipientIsYou"
          }
        });
        const lC = tL.get(DC);
        if (lC) return void cC({
          name: QC,
          result: lC
        });
        let oC = !1;
        return async function(CC, DC) {
          try {
            const lC = await (0, ZC.postJsonWithMetricsCookiesAndJsonResponse)(`${dD.clientSideServerUrls.indexUrl}/index/store/gift-recipient`, {
              giftRecipientName: DC
            }, {
              retries: 1
            }, CC.getMetricsCookies());
            if ("boolean" !== typeof(null === lC || void 0 === lC ? void 0 : lC.giftRecipientFound)) throw new Error(`Unexpected gift recipient lookup response: ${JSON.stringify(lC)}`);
            return lC
          } catch (lC) {
            return console.error("Failed to look up gift recipient:", lC), {
              giftRecipientFound: !1,
              giftRecipientError: "store:giftRecipientLookupFailed"
            }
          }
        }(CC, QC).catch((CC => (console.error("Gift recipient lookup failed:", CC), {
          giftRecipientFound: !1,
          giftRecipientError: "store:giftRecipientLookupFailed"
        }))).then((CC => {
          !0 !== CC.giftRecipientFound && "store:giftRecipientLookupFailed" === CC.giftRecipientError || tL.set(DC, CC), oC || cC({
            name: QC,
            result: CC
          })
        })), () => {
          oC = !0
        }
      }), [QC, CC]);
      const iC = (0, oC.useMemo)((() => {
        const CC = aC.trim();
        if (!CC) return {
          status: "none"
        };
        if (!LC || LC.name !== CC || (null === bC || void 0 === bC ? void 0 : bC.name) !== LC.name) return {
          status: "pending",
          name: CC
        };
        const DC = bC.result;
        return !1 === DC.giftRecipientFound ? {
          status: "error",
          name: LC.name,
          error: DC.giftRecipientError
        } : {
          status: "found",
          name: DC.giftRecipientName,
          ownedPacks: DC.giftRecipientOwnedPacks,
          hasSuperRank: DC.giftRecipientHasSuperRank,
          isSubscriber: DC.giftRecipientIsSubscriber
        }
      }), [aC, LC, bC]);
      (0, oC.useEffect)((() => {
        "found" === iC.status && "typed" === (null === LC || void 0 === LC ? void 0 : LC.source) && kC.current !== iC.name && (kC.current = iC.name, (0, xD.reportAnalyticsClick)({
          id: "store.gift_recipient",
          value: "typed"
        }))
      }), [iC, LC]);
      const XC = (null === bC || void 0 === bC ? void 0 : bC.name) === (null === LC || void 0 === LC ? void 0 : LC.name) ? null === bC || void 0 === bC ? void 0 : bC.result : null,
        RC = !0 === (null === XC || void 0 === XC ? void 0 : XC.giftRecipientFound) ? XC.giftRecipientCosmetics : null;
      return {
        query: aC,
        via: AC,
        recipient: iC,
        recipientCosmetics: RC,
        type: function(CC) {
          PC(CC), KC("search"), rC();
          const DC = CC.trim();
          DC ? hC.current = setTimeout((() => {
            vC({
              name: DC,
              source: "typed"
            })
          }), 400) : vC(null)
        },
        choose: function(CC, DC) {
          rC(), PC(CC), KC("typed" === DC ? "search" : "prefilled" === DC ? "prefilled" : "suggestion"), vC({
            name: CC,
            source: DC
          }), "typed" !== DC && "prefilled" !== DC && (0, xD.reportAnalyticsClick)({
            id: "store.gift_recipient",
            value: DC
          })
        },
        clear: yC,
        recordGift: function(CC, DC) {
          ! function(CC) {
            tL.delete(CC.toLowerCase())
          }(CC), cC((lC => {
            if (!lC || lC.name.toLowerCase() !== CC.toLowerCase() || !0 !== lC.result.giftRecipientFound || "superRank" === DC) return lC;
            const oC = lC.result.giftRecipientOwnedPacks;
            return {
              ...lC,
              result: {
                ...lC.result,
                giftRecipientOwnedPacks: oC.includes(DC) ? oC : [...oC, DC]
              }
            }
          }))
        }
      }
    }
    var OL = lC(3312),
      VL = lC(5733),
      HL = lC(284),
      WL = lC(4172);
    const mL = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var fL = lC(3229),
      GL = lC(682),
      gL = lC(3468),
      zL = lC(3877);

    function YL(CC) {
      let {
        cosmetics: DC
      } = CC;
      return (0, cC.jsx)("span", {
        className: "StoreRecipientAvatar",
        children: (0, cC.jsx)(gL.c, {
          cosmetics: DC
        })
      })
    }

    function NL(CC, DC) {
      var lC, oC;
      const aC = null !== (lC = CC.friend) && void 0 !== lC ? lC : {
        isError: !1,
        name: CC.name,
        ranks: [],
        cosmetics: null !== (oC = CC.cosmetics) && void 0 !== oC ? oC : {},
        nameColour: GL.b,
        location: {
          status: "noGamePlayed"
        }
      };
      return DC ? {
        ...aC,
        cosmetics: DC
      } : aC
    }

    function pL(CC) {
      let {
        pending: DC
      } = CC;
      return (0, cC.jsx)("span", {
        className: "StoreRecipientLoader",
        children: DC && (0, cC.jsx)(wC.e, {})
      })
    }

    function Cv(CC) {
      var DC;
      let {
        selfName: lC,
        giftRecipient: aC,
        suggestionsVersion: LC,
        pulseSignal: bC,
        disabled: hC
      } = CC;
      const {
        t: kC
      } = (0, AC.E)(), QC = (0, lD.i)(), rC = (0, oC.useRef)(null), yC = (0, oC.useRef)(null), {
        query: iC,
        via: RC,
        recipient: EC,
        recipientCosmetics: xC
      } = aC, wC = (0, eL.n)(iC), uC = (0, oC.useMemo)((() => {
        const CC = XC.featureFlags.useSocialFeatures ? QC.friends.filter((CC => !CC.isError)) : [];
        return (0, eL.i)({
          onlineFriends: (0, lD.f)(CC),
          recentRecipients: FL(),
          friends: CC,
          selfName: lC,
          max: 8
        })
      }), [QC.friends, lC, LC]), jC = iC.trim().toLowerCase(), SC = "search" !== RC && jC ? uC.find((CC => CC.name.toLowerCase() === jC)) : void 0, BC = SC && "prefilled" === RC ? [SC, ...uC.filter((CC => CC !== SC))] : uC, sC = "" !== jC && !SC, ZC = sC ? iC : "", UC = BC.length > 0;
      (0, oC.useEffect)((() => {
        rC.current && rC.current.value !== ZC && (rC.current.value = ZC)
      }), [ZC]), (0, oC.useEffect)((() => {
        rC.current && (rC.current.disabled = hC)
      }), [hC, bC]);
      const TC = (0, oC.useRef)(0);

      function dC() {
        "self" !== wC && (0, xD.reportAnalyticsClick)({
          id: "store.mode",
          value: "self"
        }), aC.clear()
      }

      function IC(CC) {
        var DC, lC;
        if (hC) return;
        if (" " === CC.key || "Enter" === CC.key) return CC.preventDefault(), void CC.currentTarget.click();
        const oC = Array.from(null !== (DC = null === (lC = yC.current) || void 0 === lC ? void 0 : lC.querySelectorAll("[role=radio]")) && void 0 !== DC ? DC : []),
          aC = oC.indexOf(CC.currentTarget);
        let PC;
        "ArrowRight" === CC.key || "ArrowDown" === CC.key ? PC = oC[(aC + 1) % oC.length] : "ArrowLeft" === CC.key || "ArrowUp" === CC.key ? PC = oC[(aC - 1 + oC.length) % oC.length] : "Home" === CC.key ? PC = oC[0] : "End" === CC.key && (PC = oC[oC.length - 1]), PC && (CC.preventDefault(), PC.focus(), PC.click())
      }(0, oC.useEffect)((() => {
        var CC;
        bC > TC.current && !hC && (TC.current = bC, null === (CC = rC.current) || void 0 === CC || CC.focus())
      }), [bC, hC]);
      const eC = "self" === wC,
        qC = null !== (DC = null === SC || void 0 === SC ? void 0 : SC.name) && void 0 !== DC ? DC : null,
        tC = "error" === EC.status ? EC.error : null,
        FC = "store:giftRecipientLookupFailed" === tC;
      return (0, cC.jsxs)("div", {
        className: PC()("StoreRecipientStrip", {
          StoreRecipientStripDisabled: hC,
          StoreRecipientStripNoChips: !UC
        }),
        children: [(0, cC.jsx)("span", {
          className: "StoreRecipientLabel",
          "aria-hidden": !0,
          children: kC("store:buyingFor")
        }), (0, cC.jsxs)("div", {
          ref: yC,
          className: "StoreRecipientRadios",
          role: "radiogroup",
          "aria-label": kC("store:whoIsItFor"),
          children: [(0, cC.jsxs)("div", {
            role: "radio",
            "data-pad-focusable": !0,
            "aria-checked": eC,
            tabIndex: hC || !eC && null !== qC ? -1 : 0,
            className: PC()("StoreRecipientMe", {
              StoreRecipientChecked: eC
            }),
            onClick: () => {
              hC || dC()
            },
            onKeyDown: IC,
            children: [(0, cC.jsx)(KC.b, {
              name: "user"
            }), " ", kC("store:me")]
          }), UC && (0, cC.jsx)("div", {
            className: "StoreRecipientChips",
            children: BC.map((CC => {
              const DC = CC === SC;
              return (0, cC.jsx)("div", {
                role: "radio",
                "data-pad-focusable": !0,
                "aria-checked": DC,
                tabIndex: !hC && DC ? 0 : -1,
                title: CC.name,
                className: PC()("StoreRecipientChip", {
                  StoreRecipientChecked: DC
                }),
                onClick: () => {
                  hC || function(CC) {
                    "gift" !== wC && (0, xD.reportAnalyticsClick)({
                      id: "store.mode",
                      value: "gift"
                    }), aC.choose(CC.name, CC.kind)
                  }(CC)
                },
                onKeyDown: IC,
                children: (0, cC.jsx)(zL.g, {
                  playerSocialPreview: NL(CC, DC ? xC : null),
                  opensProfileCard: !1,
                  isFriend: null !== CC.friend,
                  hideFriendBadge: !0,
                  showLocation: null !== CC.friend,
                  status: null === CC.friend ? null : void 0,
                  trailing: DC ? (0, cC.jsx)(pL, {
                    pending: "pending" === EC.status
                  }) : void 0
                })
              }, CC.name)
            }))
          })]
        }), (0, cC.jsxs)("div", {
          className: PC()("StoreRecipientSearch", {
            StoreRecipientChecked: sC,
            StoreRecipientSearchPulse: bC > 0 && !sC,
            StoreRecipientSearchError: null !== tC && !FC
          }),
          onClick: () => {
            var CC;
            null === (CC = rC.current) || void 0 === CC || CC.focus()
          },
          children: [sC && "found" === EC.status && xC && (0, cC.jsx)(YL, {
            cosmetics: xC
          }), !(sC && "found" === EC.status && xC) && (0, cC.jsx)(KC.b, {
            name: "magnifying-glass",
            className: "StoreRecipientSearchIcon"
          }), (0, cC.jsx)(nC.c, {
            className: "StoreRecipientSearchInput",
            domRef: rC,
            placeholderText: kC("store:searchName"),
            defaultValue: ZC,
            maxLength: MC.j,
            onValueChange: function(CC) {
              "gift" !== wC && CC.trim() && (0, xD.reportAnalyticsClick)({
                id: "store.mode",
                value: "gift"
              }), aC.type(CC)
            },
            onEnter: () => {
              var CC;
              const DC = null === (CC = rC.current) || void 0 === CC ? void 0 : CC.value.trim();
              DC && aC.choose(DC, "typed")
            },
            blurOnEnter: !0
          }), sC && (0, cC.jsx)(pL, {
            pending: "pending" === EC.status
          }), sC && (0, cC.jsx)("div", {
            ...(0, vC.V)({
              disabled: hC
            }),
            "aria-label": kC("store:clearRecipient"),
            title: kC("store:clearRecipient"),
            className: "StoreRecipientClear",
            onClick: CC => {
              CC.stopPropagation(), hC || dC()
            },
            children: (0, cC.jsx)(KC.b, {
              name: "xmark"
            })
          })]
        }, bC), tC && (0, cC.jsx)("div", {
          className: PC()("StoreRecipientPopover", {
            StoreRecipientPopoverSoft: FC
          }),
          role: "status",
          children: kC(tC)
        })]
      })
    }
    var Dv = lC(35871),
      lv = lC(1814),
      ov = lC(5127),
      av = lC(4546),
      Pv = lC(5229),
      Av = lC(35877),
      Kv = lC(5157),
      Lv = lC(3894);
    const vv = {
      cape: FC.e.cape
    };

    function bv(CC) {
      var DC, lC;
      let {
        wearer: aC,
        active: KC,
        tryOn: LC = vv,
        framing: vC = "store",
        glow: bC = !0,
        turnable: hC = !1,
        className: kC
      } = CC;
      const {
        t: QC
      } = (0, AC.E)(), rC = (0, oC.useRef)(null), [yC] = (0, oC.useState)(WL.k), iC = function(CC) {
        const [DC, lC] = (0, oC.useState)(!1);
        return (0, oC.useEffect)((() => {
          const DC = new IntersectionObserver((CC => {
            lC(CC[CC.length - 1].isIntersecting)
          }));
          return DC.observe(CC.current), () => {
            DC.disconnect()
          }
        }), [CC]), DC
      }(rC), XC = (0, Kv.f)("storeRank"), RC = null !== (DC = aC.name) && void 0 !== DC ? DC : QC(aC.gift ? "store:hyperWearerFriend" : "store:hyperWearerYou"), EC = null !== (lC = aC.cosmetics) && void 0 !== lC ? lC : {}, xC = `${RC}|${JSON.stringify(EC)}`, nC = KC && iC && !yC && !XC, [wC, uC] = (0, oC.useState)(null);
      nC || null === wC || uC(null);
      const jC = nC && wC === xC;
      return (0, cC.jsxs)("div", {
        ref: rC,
        className: PC()("HyperRankStage", kC, {
          HyperRankStageDrawn: jC
        }),
        children: [bC && (0, cC.jsx)("div", {
          className: "HyperRankStageGlow"
        }), (0, cC.jsx)(JC.b, {
          className: "HyperRankStageStandIn"
        }), nC && (0, cC.jsx)(cv, {
          name: RC,
          cosmetics: EC,
          tryOn: LC,
          framing: vC,
          turnable: hC,
          onDrawn: () => {
            uC(xC)
          }
        }, xC), (0, cC.jsx)("div", {
          className: "HyperRankStageFloor"
        })]
      })
    }

    function cv(CC) {
      let {
        name: DC,
        cosmetics: lC,
        tryOn: aC,
        framing: AC,
        turnable: KC,
        onDrawn: LC
      } = CC;
      const vC = (0, oC.useRef)(null),
        bC = (0, oC.useRef)(0),
        hC = (0, oC.useRef)(null),
        kC = (0, oC.useMemo)((() => {
          var CC;
          return {
            name: DC,
            ranks: [FC.e.rank],
            nameColour: null !== (CC = lC.nameColour) && void 0 !== CC ? CC : GL.b
          }
        }), [DC, lC.nameColour]),
        QC = CC => {
          var DC;
          (null === (DC = hC.current) || void 0 === DC ? void 0 : DC.pointerId) === CC.pointerId && (hC.current = null)
        },
        rC = KC ? {
          onPointerDown: CC => {
            0 === CC.button && (hC.current = {
              pointerId: CC.pointerId,
              x: CC.clientX
            }, CC.currentTarget.setPointerCapture(CC.pointerId))
          },
          onPointerMove: CC => {
            var DC;
            const lC = hC.current;
            (null === lC || void 0 === lC ? void 0 : lC.pointerId) === CC.pointerId && (bC.current -= (CC.clientX - lC.x) * Av.b, lC.x = CC.clientX, null === (DC = vC.current) || void 0 === DC || DC.turnCamera(bC.current))
          },
          onPointerUp: QC,
          onPointerCancel: QC
        } : {};
      return (0, cC.jsx)("div", {
        className: PC()("HyperRankStageLive", {
          HyperRankStageTurnable: KC
        }),
        ...rC,
        children: (0, cC.jsx)(oC.Suspense, {
          fallback: null,
          children: (0, cC.jsx)(Lv.e, {
            ref: vC,
            owner: "storeRank",
            framing: AC,
            forcedCosmetics: aC,
            nametag: kC,
            onReady: () => {
              var CC;
              null === (CC = vC.current) || void 0 === CC || CC.setAllCosmetics(lC)
            },
            onDrawn: LC
          })
        })
      })
    }
    var hv = lC(35881);
    const kv = ["snowmanSet", "skis", "reindeerPet"];

    function Qv() {
      const CC = (0, hv.i)(Date.now()),
        DC = {};
      let lC = 0;
      for (const aC of CC.tiers) {
        const CC = aC.hyper;
        var oC;
        if ("cosmetic" === (null === CC || void 0 === CC ? void 0 : CC.kind) && kv.includes(CC.id)) Object.assign(DC, null === (oC = (0, Pv.q)(CC)) || void 0 === oC ? void 0 : oC.cosmetics), lC++
      }
      return lC < kv.length && console.warn(`Hyper Rank's page wears ${lC} of its ${kv.length} rewards: ${CC.seasonId} lacks the others`), {
        ...DC,
        cape: FC.e.cape
      }
    }

    function rv(CC) {
      let {
        wearer: DC
      } = CC;
      const lC = (0, oC.useMemo)(Qv, []);
      return (0, cC.jsx)(bv, {
        className: "HyperRankShowcase",
        wearer: DC,
        active: !0,
        tryOn: lC,
        framing: "showcase",
        glow: !1,
        turnable: !0
      })
    }
    var yv = lC(3237);
    const iv = lC.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function Xv() {
      (0, yv.l)(iv, {
        lowPriority: !1
      })
    }

    function Rv() {
      const {
        t: CC
      } = (0, AC.E)(), [DC, lC] = (0, oC.useState)("starting"), aC = (0, oC.useRef)(null), PC = (0, bl.c)(), LC = (0, oC.useRef)(null), bC = (0, oC.useCallback)((() => {
        const CC = aC.current;
        null !== CC.error && CC.load();
        const DC = CC.play();
        LC.current = DC, DC.catch((CC => {
          (0, ov.d)("Failed to play Super Rank video", CC), PC.current && LC.current === DC && lC("failed")
        }))
      }), [PC]);
      return (0, oC.useEffect)((() => {
        const CC = aC.current;
        let DC;

        function lC() {
          clearTimeout(DC), DC = setTimeout(bC, 3e3)
        }
        return bC(), CC.addEventListener("ended", lC), () => {
          clearTimeout(DC), CC.removeEventListener("ended", lC)
        }
      }), [bC]), (0, cC.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, cC.jsx)("video", {
          ref: aC,
          src: `${dD.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: iv,
          muted: !0,
          playsInline: !0,
          controls: "playing" === DC,
          onPlaying: () => {
            lC("playing")
          },
          onError: () => {
            lC("failed")
          }
        }), ("failed" === DC || "loading" === DC) && (0, cC.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, cC.jsx)(vC.f, {
            ariaLabel: CC("general:play"),
            loading: "loading" === DC,
            onClick: () => {
              lC("loading"), bC()
            },
            touchPressOn: "pointerup",
            children: (0, cC.jsx)(KC.b, {
              name: "play"
            })
          })
        })]
      })
    }

    function Ev(CC) {
      let {
        tierId: DC,
        wearer: lC,
        onBack: oC,
        cta: aC,
        recipient: KC,
        afterCta: LC
      } = CC;
      const {
        t: bC
      } = (0, AC.E)(), hC = "hyper" === (0, JC.j)(DC).look;
      return (0, cC.jsxs)("div", {
        className: PC()("StoreSuperRankDetail", {
          StoreHyperRankDetail: hC
        }),
        children: [(0, cC.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, cC.jsx)(vC.c, {
            className: "StoreDetailBackButton",
            onClick: oC,
            padBack: !0,
            children: bC("general:back")
          }), (0, cC.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, cC.jsx)(JC.e, {
              tierId: DC
            })
          }), KC]
        }), (0, cC.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [hC && (0, cC.jsx)(rv, {
            wearer: lC
          }), !hC && (0, cC.jsx)(Rv, {}), (0, cC.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [hC && (0, cC.jsx)(hv.b, {}), !hC && (0, cC.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, cC.jsx)(av.d, {
                tierId: DC
              })
            }), (0, cC.jsxs)("div", {
              className: "StoreTileActions",
              children: [aC, LC]
            })]
          })]
        })]
      })
    }
    var xv = lC(35894);

    function nv() {
      const {
        t: CC
      } = (0, AC.E)();
      return (0, cC.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, cC.jsxs)("li", {
          children: [(0, cC.jsx)(KC.b, {
            name: "check"
          }), (0, cC.jsx)(Dv.h, {
            text: CC("store:colourfulNames")
          })]
        }), (0, cC.jsxs)("li", {
          children: [(0, cC.jsx)(KC.b, {
            name: "check"
          }), CC("store:perkCapes")]
        }), (0, cC.jsxs)("li", {
          children: [(0, cC.jsx)(KC.b, {
            name: "check"
          }), CC("store:perkNoAdverts")]
        }), (0, cC.jsxs)("li", {
          children: [(0, cC.jsx)(KC.b, {
            name: "check"
          }), CC("store:perkFriends", {
            count: (0, RD.d)(["super"])
          })]
        })]
      })
    }

    function wv(CC, DC) {
      return 1 === DC ? CC("store:oneDayLeft") : CC("store:daysLeft", {
        days: DC
      })
    }

    function uv(CC) {
      let {
        daysLeft: DC,
        totalDays: lC,
        urgent: oC
      } = CC;
      const {
        t: aC
      } = (0, AC.E)(), KC = lC > 0 ? Math.min(1, Math.max(.03, DC / lC)) : 1;
      return (0, cC.jsxs)("div", {
        className: PC()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: oC
        }),
        children: [(0, cC.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: wv(aC, DC)
        }), (0, cC.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, cC.jsx)("i", {
            style: {
              width: 100 * KC + "%"
            }
          })
        })]
      })
    }

    function jv(CC) {
      var DC;
      let {
        state: lC,
        urgent: aC,
        daysLeft: KC,
        totalDays: LC,
        recipientHasSuperRank: vC,
        busy: bC,
        highlight: hC,
        onOpen: kC,
        onAct: QC,
        onNeedRecipient: yC,
        onLogin: iC,
        wearer: RC,
        live: EC,
        onWake: xC
      } = CC;
      const {
        t: nC
      } = (0, AC.E)(), {
        userContext: wC
      } = (0, rC.b)(), uC = Date.now(), jC = (0, JC.r)(uC), SC = "hyper" === jC.look, BC = SC ? void 0 : Xv, sC = (0, Dv.s)(lC), ZC = (0, JC.s)(uC), {
        days: UC
      } = ZC.product, TC = nC("store:recipientHasSuperRank", {
        giftDays: UC
      }), dC = null === (DC = iD("subscribed" === lC)) || void 0 === DC ? void 0 : DC.text, MC = sC ? null : (0, JC.n)(wC.superRankInfo, uC), IC = SC && !sC && "subscribed" !== lC && "pending" !== lC && (0, WC.subscriptionsSold)() && !(0, XC.isMobileApp)(), [eC, qC] = (0, oC.useState)(!0);
      return (0, cC.jsxs)("div", {
        className: PC()("StoreTile StoreSuperRankTile", {
          StoreTileGift: sC,
          StoreSuperRankTileUrgent: "recharge" === lC && aC,
          StoreSuperRankTileWithChip: vC,
          StoreSuperRankTileGiftReady: "gift" === lC,
          StoreHyperRankTile: SC
        }),
        ...(0, Dv.p)(nC(jC.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: BC,
        onFocus: BC,
        onPointerMove: CC => {
          !SC || EC || "mouse" !== CC.pointerType || 0 === CC.movementX && 0 === CC.movementY || xC()
        },
        onClick: kC,
        children: [SC && (0, cC.jsx)(bv, {
          className: "StoreHyperRankTileStage",
          wearer: RC,
          active: EC
        }), !SC && (0, cC.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${jC.artUrl})`
          }
        }), sC && (0, cC.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, cC.jsxs)("div", {
          className: "StoreTileContent",
          children: [vC && (0, cC.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: TC,
            children: TC
          }), (0, cC.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, cC.jsx)(JC.e, {
              tierId: (0, OC.j)(uC).id
            })
          }), sC && (0, cC.jsx)("div", {
            className: "StoreTilePitch",
            children: nC("store:giftPitch", {
              days: UC
            })
          }), SC && ("buy" === lC || "login" === lC) && null === MC && (0, cC.jsx)("div", {
            className: "StoreTilePitch",
            children: nC("store:hyperHook")
          }), "recharge" === lC && (0, cC.jsx)(uv, {
            daysLeft: KC,
            totalDays: LC,
            urgent: aC
          }), dC && (0, cC.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, cC.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: dC
            })
          }), null !== MC && (0, cC.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, cC.jsx)(HC, {
              className: "StoreSuperRankDaysLeft",
              until: MC
            })
          }), SC && (0, cC.jsx)(hv.e, {}), !SC && (0, cC.jsx)(nv, {}), (0, cC.jsxs)("div", {
            className: "StoreTileActions",
            children: [IC && (0, cC.jsx)(xv.e, {
              onOfferedChange: qC
            }), (0, lv.e)(ZC.product.tierId, uC) && (0, cC.jsx)(Dv.l, {
              state: lC,
              item: "superRank",
              price: ZC.price,
              busy: bC,
              highlight: hC,
              secondary: IC && eC,
              onAct: QC,
              onNeedRecipient: yC,
              onLogin: iC
            }), "needsRecipient" === lC && (0, cC.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: nC("store:pickRecipientFirst")
            }), "recharge" === lC && aC && (0, cC.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === KC ? nC("store:endsInOneDay") : nC("store:endsInDays", {
                days: KC
              })
            })]
          })]
        })]
      })
    }
    var Sv = lC(1799),
      Bv = lC(1711),
      sv = lC(5118);

    function Zv() {
      return (0, cC.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var Uv = lC(1602),
      Tv = lC(1811),
      dv = lC(35897);

    function Mv(CC) {
      let {
        character: DC,
        drawn: lC,
        onDrawn: aC
      } = CC;
      const AC = (0, oC.useRef)(null),
        KC = (0, dv.g)(DC);
      return (0, cC.jsx)("div", {
        className: PC()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: lC
        }),
        children: (0, cC.jsx)(oC.Suspense, {
          fallback: null,
          children: (0, cC.jsx)(Lv.e, {
            ref: AC,
            framing: "store",
            turntableFromYaw: lC ? KC.yaw : null,
            onReady: () => {
              var CC, lC;
              null === (CC = AC.current) || void 0 === CC || CC.setOrbit(KC), null === (lC = AC.current) || void 0 === lC || lC.setAllCosmetics(Tv.d[DC].cosmetics)
            },
            onDrawn: aC
          })
        })
      })
    }
    var Iv = lC(4534),
      ev = lC(4479),
      qv = lC(4486);
    const tv = {
        common: "StoreCharacterCardCommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic"
      },
      Fv = new Set(["wildSpirits"]);

    function Jv(CC) {
      var DC;
      let {
        tile: lC,
        design: aC,
        canGoLive: LC,
        live: vC,
        busy: bC,
        highlight: hC,
        onLiveStart: kC,
        onLiveEnd: QC,
        onOpen: rC,
        onAct: yC,
        onNeedRecipient: iC,
        onLogin: XC
      } = CC;
      const {
        t: RC
      } = (0, AC.E)(), {
        pack: EC,
        state: xC
      } = lC, nC = jL.e[EC], wC = (0, jL.g)(EC), uC = (0, fL.k)(EC), jC = dL.p[uC], SC = Fv.has(uC), {
        tier: BC
      } = nC, sC = (0, qv.g)(EC), ZC = "legendary" === BC || "mythic" === BC, UC = (0, oC.useRef)(null);
      (0, Uv.c)(UC, "epic" === BC || ZC || SC);
      const [TC, MC] = (0, oC.useState)(!1);
      return !vC && TC && MC(!1), (0, cC.jsxs)("div", {
        ref: UC,
        className: PC()("StoreCharacterCard", `StoreCharacterCard${aC}`, tv[BC], {
          StoreCharacterCardOwned: "owned" === xC || "recipientOwns" === xC,
          StoreCharacterCardGift: (0, Dv.s)(xC),
          StoreCharacterCardItem: void 0 === wC
        }),
        onPointerMove: CC => {
          "mouse" !== CC.pointerType || 0 === CC.movementX && 0 === CC.movementY || !LC || vC || void 0 === wC || kC()
        },
        onPointerLeave: QC,
        children: [(0, cC.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: jC && (0, cC.jsx)(jC, {
            simple: !0
          })
        }), ZC && (0, cC.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, cC.jsxs)(dC.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, Sv.h)({
            kind: "pack",
            pack: EC
          }, Date.now()),
          "data-store-item": EC,
          onClick: CC => {
            (0, Bv.b)(CC) && (CC.preventDefault(), rC())
          },
          children: [(0, cC.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, cC.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, cC.jsx)("div", {
              className: PC()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: TC
              }),
              style: {
                backgroundImage: `url(${(0,fL.o)(EC)})`
              }
            }), vC && void 0 !== wC && (0, cC.jsx)(Mv, {
              character: wC,
              drawn: TC,
              onDrawn: () => {
                MC(!0)
              }
            })]
          }), (0, cC.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (DC = nC.displayName) && void 0 !== DC ? DC : EC
          }), (0, cC.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, cC.jsx)(Iv.e, {
              tier: BC
            }), sC && (0, cC.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, cC.jsx)(KC.b, {
                name: "film"
              }), RC("packPerks:badgeAnimated")]
            })]
          })]
        }), (0, cC.jsx)("div", {
          className: "StoreCharacterScrim"
        }), SC && (0, cC.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, cC.jsx)(Zv, {})
        }), (0, cC.jsx)(ev.d, {
          pack: EC,
          iconOnly: !0,
          className: PC()({
            PackAnimatedBadgeBelowOwned: "owned" === xC
          })
        }), "owned" === xC && (0, cC.jsx)("span", {
          className: "StoreCharacterOwned",
          title: RC("general:owned"),
          "aria-label": RC("general:owned"),
          children: (0, cC.jsx)(KC.b, {
            name: "check"
          })
        }), (0, cC.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, cC.jsx)(Dv.l, {
            state: xC,
            item: EC,
            price: (0, SL.e)(EC),
            busy: bC,
            highlight: hC,
            onAct: yC,
            onNeedRecipient: iC,
            onLogin: XC
          })
        })]
      })
    }

    function Ov(CC) {
      let {
        tiles: DC,
        busy: lC,
        highlightItem: aC,
        onOpen: PC,
        onAct: AC,
        onNeedRecipient: KC,
        onLogin: LC,
        livePack: vC,
        setLivePack: bC
      } = CC;
      const hC = (0, sv.o)("storeCharacterCardFoil"),
        kC = (0, sv.o)("storeCharacterCardSpotlight"),
        QC = hC ? "Foil" : kC ? "Spotlight" : "Showcase",
        [rC] = (0, oC.useState)(WL.k);
      return (0, cC.jsx)("div", {
        className: "StoreCharacterGrid",
        children: DC.map((CC => (0, cC.jsx)(Jv, {
          tile: CC,
          design: QC,
          canGoLive: !rC,
          live: vC === CC.pack,
          busy: lC,
          highlight: aC === CC.pack,
          onLiveStart: () => {
            bC(CC.pack)
          },
          onLiveEnd: () => {
            bC((DC => DC === CC.pack ? null : DC))
          },
          onOpen: () => {
            PC(CC.pack)
          },
          onAct: () => {
            AC(CC.pack)
          },
          onNeedRecipient: KC,
          onLogin: () => {
            LC(CC.pack)
          }
        }, CC.pack)))
      })
    }
    var Vv = lC(35905);

    function Hv(CC) {
      let {
        title: DC
      } = CC;
      return (0, cC.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, cC.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: DC
        })
      })
    }

    function Wv(CC) {
      let {
        mountAtOnce: DC,
        children: lC
      } = CC;
      const aC = (0, oC.useRef)(null),
        [PC, AC] = (0, oC.useState)(DC),
        KC = (0, Vv.d)();
      return (0, oC.useLayoutEffect)((() => {
        const CC = aC.current;
        CC && CC.getBoundingClientRect().top < CC.parentElement.getBoundingClientRect().bottom && AC(!0)
      }), []), PC || KC ? (0, cC.jsx)(cC.Fragment, {
        children: lC
      }) : (0, cC.jsx)("div", {
        ref: aC
      })
    }

    function mv(CC) {
      let {
        layout: DC,
        mountAtOnce: lC,
        bundleGift: aC,
        superRankTotalDays: PC,
        busy: KC,
        highlightItem: LC,
        onOpen: vC,
        onAct: bC,
        onNeedRecipient: hC,
        onLogin: kC,
        dailyDropTile: QC,
        dealBanner: rC,
        rankWearer: yC
      } = CC;
      const {
        t: iC
      } = (0, AC.E)(), XC = DC.packs.filter((CC => void 0 === (0, jL.g)(CC.pack) && !(0, jL.j)(CC.pack))), RC = DC.packs.filter((CC => void 0 !== (0, jL.g)(CC.pack))), EC = DC.packs.filter((CC => (0, jL.j)(CC.pack))), [xC, nC] = (0, oC.useState)(null), [wC, uC] = (0, oC.useState)(!1), {
        gameState: SC
      } = (0, jC.n)(["gameState"]), BC = null === xC && (wC || "inGame" === SC);
      return (0, cC.jsxs)(cC.Fragment, {
        children: [(0, cC.jsx)(hD.d, {
          className: "StoreSuperGems",
          gift: aC,
          highlightSku: LC,
          leadingTile: QC,
          afterLeadingTile: rC
        }), null !== DC.superRank && (0, cC.jsxs)(cC.Fragment, {
          children: [(0, cC.jsx)(Hv, {
            title: iC("store:rank")
          }), (0, cC.jsx)(jv, {
            state: DC.superRank.state,
            urgent: DC.superRank.urgent,
            daysLeft: DC.superRankDaysLeft,
            totalDays: PC,
            recipientHasSuperRank: DC.recipientHasSuperRank,
            wearer: yC,
            live: BC,
            onWake: () => {
              uC(!0)
            },
            busy: KC,
            highlight: "superRank" === LC,
            onOpen: () => {
              vC("superRank")
            },
            onAct: () => {
              bC("superRank")
            },
            onNeedRecipient: hC,
            onLogin: () => {
              kC("superRank")
            }
          })]
        }), (0, cC.jsxs)(Wv, {
          mountAtOnce: lC,
          children: [(0, cC.jsx)(Hv, {
            title: iC("store:bundles")
          }), (0, cC.jsx)("div", {
            className: "StorePackGrid",
            children: XC.map((CC => (0, cC.jsx)(Dv.d, {
              pack: CC.pack,
              state: CC.state,
              busy: KC,
              onOpen: () => {
                vC(CC.pack)
              },
              onAct: () => {
                bC(CC.pack)
              },
              onNeedRecipient: hC,
              onLogin: () => {
                kC(CC.pack)
              }
            }, CC.pack)))
          }), (0, cC.jsxs)(Wv, {
            mountAtOnce: lC,
            children: [(0, cC.jsx)(Hv, {
              title: iC("store:characters")
            }), (0, cC.jsx)(Ov, {
              tiles: RC,
              busy: KC,
              highlightItem: LC,
              onOpen: vC,
              onAct: bC,
              onNeedRecipient: hC,
              onLogin: kC,
              livePack: xC,
              setLivePack: nC
            }), EC.length > 0 && (0, cC.jsxs)(cC.Fragment, {
              children: [(0, cC.jsx)(Hv, {
                title: iC("store:premiumItems")
              }), (0, cC.jsx)(Ov, {
                tiles: EC,
                busy: KC,
                highlightItem: LC,
                onOpen: vC,
                onAct: bC,
                onNeedRecipient: hC,
                onLogin: kC,
                livePack: xC,
                setLivePack: nC
              })]
            })]
          })]
        })]
      })
    }

    function fv(CC) {
      let {
        giftName: DC,
        onChooseRecipient: lC
      } = CC;
      const {
        t: oC
      } = (0, AC.E)();
      return DC ? (0, cC.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: oC("store:giftFor", {
          name: DC
        }),
        children: [eL.d, " ", oC("store:giftFor", {
          name: DC
        })]
      }) : (0, cC.jsxs)("div", {
        ...(0, vC.V)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: lC,
        children: [eL.d, " ", oC("store:chooseRecipient")]
      })
    }

    function Gv(CC) {
      return (0, OC.e)(Date.now()) ? (0, cC.jsx)(zv, {
        ...CC
      }) : (0, cC.jsx)(gv, {
        ...CC
      })
    }

    function gv(CC) {
      let {
        state: DC,
        wearer: lC,
        mode: oC,
        giftName: aC,
        busy: PC,
        highlight: KC,
        purchaseError: LC,
        onBack: vC,
        onChooseRecipient: bC,
        onAct: hC,
        onLogin: kC
      } = CC;
      const {
        t: QC
      } = (0, AC.E)(), rC = iD("gift" !== oC);
      return (0, cC.jsx)(Ev, {
        tierId: FC.r.id,
        wearer: lC,
        onBack: vC,
        recipient: "gift" === oC && (0, cC.jsx)(fv, {
          giftName: aC,
          onChooseRecipient: bC
        }),
        cta: (0, cC.jsx)(Dv.l, {
          state: DC,
          item: "superRank",
          price: (0, JC.s)(Date.now()).price,
          busy: PC,
          highlight: KC,
          onAct: hC,
          onNeedRecipient: bC,
          onLogin: kC
        }),
        afterCta: (0, cC.jsxs)(cC.Fragment, {
          children: [rC && (0, cC.jsx)("span", {
            className: "StoreTileNote",
            children: rC.text
          }), (null === rC || void 0 === rC ? void 0 : rC.manageUrl) && (0, cC.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: rC.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            children: QC("payments:manageSubscription")
          }), LC && (0, cC.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: QC(LC)
          })]
        })
      })
    }

    function zv(CC) {
      let {
        state: DC,
        daysLeft: lC,
        wearer: aC,
        mode: PC,
        giftName: KC,
        busy: LC,
        highlight: vC,
        purchaseError: bC,
        onBack: hC,
        onChooseRecipient: kC,
        onAct: QC,
        onLogin: yC
      } = CC;
      const {
        t: iC
      } = (0, AC.E)(), {
        userContext: XC
      } = (0, rC.b)(), RC = Date.now(), EC = "gift" !== PC, xC = EC && "subscribed" === DC, nC = EC ? (0, JC.n)(XC.superRankInfo, RC) : null, wC = EC && !xC && "pending" !== DC && (0, WC.subscriptionsSold)(), [uC, jC] = (0, oC.useState)(!0);
      return (0, cC.jsx)(Ev, {
        tierId: FC.e.id,
        wearer: aC,
        onBack: hC,
        recipient: !EC && (0, cC.jsx)(fv, {
          giftName: KC,
          onChooseRecipient: kC
        }),
        cta: (0, cC.jsxs)(cC.Fragment, {
          children: [null !== nC && (0, cC.jsx)(HC, {
            className: "StoreTileNote StoreDetailNote",
            until: nC
          }), "recharge" === DC && lC > 0 && (0, cC.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: wv(iC, lC)
          }), wC && (0, cC.jsx)(xv.e, {
            onOfferedChange: jC
          }), EC && (0, cC.jsx)(QD, {
            showing: !0
          }), !xC && (0, lv.e)(FC.e.id, RC) && (0, cC.jsx)(Dv.l, {
            state: DC,
            item: "superRank",
            price: (0, JC.s)(RC).price,
            busy: LC,
            highlight: vC,
            secondary: wC && uC,
            onAct: QC,
            onNeedRecipient: kC,
            onLogin: yC
          })]
        }),
        afterCta: bC && (0, cC.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: iC(bC)
        })
      })
    }

    function Yv() {}

    function Nv() {
      const {
        userContext: CC
      } = (0, rC.b)();
      return "true" === new URLSearchParams(window.location.search).get("tempSubscription") && CC.playerHasRank("developer") ? (0, cC.jsx)("div", {
        className: "StoreTempSubscribe",
        children: (0, cC.jsx)(xv.e, {
          onOfferedChange: Yv
        })
      }) : null
    }
    var pv = lC(3775);

    function Cb(CC) {
      let {
        state: DC,
        view: lC,
        claiming: aC,
        onOpen: KC
      } = CC;
      const {
        t: bC
      } = (0, AC.E)(), hC = (0, oC.useRef)(null), kC = "ready" === lC.kind;
      return (0, Uv.c)(hC, kC), (0, cC.jsxs)("div", {
        ref: hC,
        className: PC()("DailyDropTile", {
          DailyDropTileReady: kC
        }),
        children: [kC && (0, cC.jsx)(LC.d, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, cC.jsx)("div", {
          className: "DailyDropTileTitle",
          children: bC("dailyDrop:name")
        }), (0, cC.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, cC.jsx)(pv.d, {
            className: "DailyDropTileBlock"
          }), (0, cC.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, cC.jsx)("span", {
              children: bC("dailyDrop:basicItems")
            }), " ", (0, cC.jsx)("span", {
              children: bC("dailyDrop:collected", {
                count: DC.collected.length,
                total: DC.total
              })
            })]
          })]
        }), "ready" === lC.kind && (0, cC.jsx)(vC.k, {
          className: "DailyDropTileOpen",
          onClick: KC,
          loading: aC,
          children: bC("dailyDrop:open")
        }), "waiting" === lC.kind && (0, cC.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: bC("dailyDrop:nextIn", {
            count: lC.hours
          })
        })]
      })
    }
    var Db = lC(3271);
    const lb = Math.PI / 180;

    function ob(CC) {
      return CC / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function ab(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const oC = (CC / (2 * Math.PI / lC) % lC + lC) % lC;
      let aC = null,
        PC = 1 / 0;
      for (let AC = 0; AC < lC; AC++) {
        if (!DC[AC]) continue;
        const CC = Math.abs(AC - oC),
          KC = Math.min(CC, lC - CC);
        KC < PC && (aC = AC, PC = KC)
      }
      return aC
    }

    function Pb(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const oC = ab(CC, DC, lC);
      if (null === oC) return CC;
      const aC = ob(oC, lC) - CC;
      return CC + aC - 2 * Math.PI * Math.round(aC / (2 * Math.PI))
    }
    const Ab = 32;

    function Kb(CC) {
      if (0 === CC.width || 0 === CC.height) return !0;
      const DC = document.createElement("canvas");
      DC.width = Ab, DC.height = Ab;
      const lC = DC.getContext("2d", {
        willReadFrequently: !0
      });
      if (!lC) return !0;
      lC.drawImage(CC, 0, 0, Ab, Ab);
      const {
        data: oC
      } = lC.getImageData(0, 0, Ab, Ab);
      for (let aC = 3; aC < oC.length; aC += 4)
        if (oC[aC] > 0) return !1;
      return !0
    }

    function Lb(CC) {
      CC.width = 0, CC.height = 0
    }

    function vb() {
      return "hidden" === document.visibilityState
    }
    async function bb(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (vb() ? new Promise((CC => {
          const DC = () => {
            vb() || (document.removeEventListener("visibilitychange", DC), CC())
          };
          document.addEventListener("visibilitychange", DC)
        })) : Promise.resolve());
        const lC = Math.min(DC(), 1e3);
        if (lC <= 0) return null;
        const oC = await CC.captureFrame(lC);
        if (null !== oC || !vb()) return null !== oC && Kb(oC) ? (Lb(oC), null) : oC
      }
    }
    async function cb(CC, DC) {
      const lC = performance.now();
      let oC = 0,
        aC = vb() ? lC : null;
      const PC = () => {
          vb() ? aC ??= performance.now() : null !== aC && (oC += performance.now() - aC, aC = null)
        },
        AC = () => {
          const CC = performance.now();
          return 3e3 - (CC - lC - oC - (null === aC ? 0 : CC - aC))
        };
      document.addEventListener("visibilitychange", PC);
      try {
        let lC = await bb(CC);
        for (; null === lC && DC() && AC() > 0;) lC = await bb(CC, AC);
        return lC
      } finally {
        document.removeEventListener("visibilitychange", PC)
      }
    }

    function hb(CC) {
      let {
        cosmetics: DC
      } = CC;
      return (0, cC.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, cC.jsx)(gL.c, {
          cosmetics: DC
        })
      })
    }

    function kb(CC) {
      let {
        worn: DC,
        BD: lC,
        sD: aC,
        prompting: LC,
        className: vC
      } = CC;
      const {
        t: bC
      } = (0, AC.E)(), hC = (0, oC.useRef)(null), [kC, QC] = (0, oC.useState)(null), [rC, yC] = (0, oC.useState)(!1), [iC, XC] = (0, oC.useState)(!1), RC = (0, oC.useRef)([]), EC = (0, oC.useRef)(null), xC = (0, oC.useRef)(0), nC = (0, oC.useRef)(null), uC = (0, oC.useRef)(!0), jC = (0, oC.useCallback)((() => {
        const CC = EC.current,
          DC = RC.current,
          lC = ab(xC.current, DC),
          oC = null === lC ? null : DC[lC],
          aC = null === CC || void 0 === CC ? void 0 : CC.getContext("2d");
        CC && oC && aC && (CC.width === oC.width && CC.height === oC.height || (CC.width = oC.width, CC.height = oC.height), aC.clearRect(0, 0, CC.width, CC.height), aC.drawImage(oC, 0, 0))
      }), []);
      async function SC(CC, DC) {
        const lC = performance.now(),
          oC = () => hC.current === CC;
        let aC = 0;
        for (const PC of function() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const DC = [],
              lC = new Set;
            for (let oC = CC / 2; oC >= 1 && Number.isInteger(oC); oC /= 2)
              for (let aC = 0; aC < CC; aC += oC) lC.has(aC) || (lC.add(aC), DC.push(aC));
            for (let oC = 0; oC < CC; oC++) lC.has(oC) || DC.push(oC);
            return DC
          }()) {
          if (!oC()) break;
          CC.turnCamera(ob(PC));
          const lC = 0 === PC ? await cb(DC, oC) : await bb(DC);
          if (!oC()) {
            null !== lC && Lb(lC);
            break
          }
          if (null !== lC) RC.current[PC] = lC, aC++, 0 === PC && QC("stills");
          else if (0 === PC) break
        }
        aC > 0 && console.info(`Lucky Skin Block's Before: ${aC} stills in ${Math.round(performance.now()-lC)} ms`)
      }

      function BC(CC) {
        var DC, lC;
        (null === (DC = nC.current) || void 0 === DC ? void 0 : DC.pointerId) === CC.pointerId && (nC.current = null, uC.current || (xC.current = Pb(xC.current, RC.current), jC(), null === (lC = hC.current) || void 0 === lC || lC.turnCamera(xC.current)))
      }(0, oC.useEffect)((() => {
        "stills" === kC && jC()
      }), [kC, jC]), (0, oC.useEffect)((() => () => {
        for (const CC of RC.current) CC && Lb(CC);
        RC.current = []
      }), []);
      const sC = LC && !iC,
        ZC = sC ? {
          onPointerDown: CC => {
            null === nC.current && (CC.currentTarget.setPointerCapture(CC.pointerId), nC.current = {
              pointerId: CC.pointerId,
              startX: CC.clientX,
              startTurn: xC.current
            })
          },
          onPointerMove: CC => {
            const DC = nC.current;
            var lC;
            null !== DC && DC.pointerId === CC.pointerId && (xC.current = DC.startTurn - (CC.clientX - DC.startX) * lb, jC(), uC.current || null === (lC = hC.current) || void 0 === lC || lC.turnCamera(xC.current))
          },
          onPointerUp: BC,
          onPointerCancel: BC
        } : {};
      return (0, cC.jsxs)("div", {
        className: PC()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: sC
        }, vC),
        children: [(0, cC.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, cC.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            ...ZC,
            children: ["stills" === kC && (0, cC.jsx)("canvas", {
              ref: EC,
              className: "DailyDropRevealBeforeStill"
            }), "head" === kC && (0, cC.jsx)(hb, {
              cosmetics: DC
            }), null === kC && (0, cC.jsx)(wC.e, {})]
          }), (0, cC.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: bC("dailyDrop:before")
          })]
        }), (0, cC.jsx)(KC.b, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, cC.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, cC.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            children: [(0, cC.jsx)("div", {
              className: PC()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: rC
              }),
              children: (0, cC.jsx)(oC.Suspense, {
                fallback: null,
                children: (0, cC.jsx)(Lv.e, {
                  onNoWebGl: () => {
                    QC("head"), XC(!0)
                  },
                  ref: hC,
                  onReady: () => {
                    var CC, lC;
                    null === (CC = hC.current) || void 0 === CC || CC.resetCamera(), null === (lC = hC.current) || void 0 === lC || lC.setAllCosmetics(DC)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const CC = hC.current;
                        if (!CC) return;
                        const DC = CC.getDevTools();
                        try {
                          DC && await SC(CC, DC)
                        } catch (PC) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", PC)
                        } finally {
                          uC.current = !1
                        }
                        if (hC.current !== CC) return;
                        RC.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, kl.q)("daily_drop.before_head", "no_front_still"), QC("head")), null === nC.current && (xC.current = Pb(xC.current, RC.current)), CC.turnCamera(xC.current), jC(), CC.updateCosmetic(lC, aC);
                        const oC = new Promise((CC => {
                          setTimeout(CC, 1e4)
                        }));
                        await Promise.race([CC.ensureReadyForCapture(lC), oC]).catch((CC => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", CC)
                        })), hC.current === CC && yC(!0)
                      }()
                    }))
                  }
                })
              })
            }), iC && (UA.R.includes(lC) ? (0, cC.jsx)(hb, {
              cosmetics: {
                ...DC,
                [lC]: aC
              }
            }) : (0, cC.jsx)("img", {
              className: "DailyDropRevealAfterPiece",
              src: `/textures/charSkins/previews/${(0,Db.k)(lC,aC).previewTex}.png`,
              alt: "",
              draggable: !1
            })), !rC && !iC && (0, cC.jsx)(wC.e, {}), (0, cC.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...ZC
            })]
          }), (0, cC.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: bC("dailyDrop:after")
          })]
        })]
      })
    }
    const Qb = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      rb = {
        opening: 900,
        shrinking: 700
      };

    function yb(CC) {
      let {
        drop: DC,
        onClose: lC
      } = CC;
      const {
        t: aC
      } = (0, AC.E)(), {
        userContext: LC
      } = (0, rC.b)(), {
        state: bC,
        view: hC
      } = (0, kl.u)(), [kC, QC] = (0, oC.useState)("closed"), [yC] = (0, oC.useState)((() => ({
        ...LC.getPlayerCosmetics()
      }))), [iC] = (0, oC.useState)((() => (0, kl.f)(DC, yC))), [XC, RC] = (0, oC.useState)(!1), [EC, xC] = (0, oC.useState)(!1), [nC] = (0, oC.useState)((() => null === bC ? Promise.resolve(null) : Xl(bC))), [wC, uC] = (0, oC.useState)(null), SC = (0, bl.c)(), {
        gameState: BC
      } = (0, jC.n)(["gameState"]);
      async function sC() {
        const CC = await nC;
        SC.current && (null === CC ? (lC(), async function(CC) {
          let DC = null;
          try {
            const lC = await il();
            null === CC || CC.remindersOn || null !== yl.i.getItem(lC) || (DC = lC)
          } catch (oC) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", oC)
          }
          if (null === DC) return void await (0, Ql.n)("dailyDrop");
          const lC = DC;
          await (0, Ql.n)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              yl.i.setItem(lC, !0), El(null)
            }
          })
        }(bC)) : ((0, Ql.g)(), uC(CC), QC("remind")))
      }

      function ZC(CC) {
        null !== wC && function(CC, DC) {
          yl.i.setItem(CC.askedKey, !0), (0, vl.i)(), (0, kl.q)("daily_drop.remind", DC ? "yes" : "no"), DC && El(CC.requester)
        }(wC, CC), lC()
      }(0, oC.useEffect)((() => {
        (0, kl.q)("daily_drop.reveal_step", kC)
      }), [kC]), (0, oC.useEffect)((() => {
        const CC = rb[kC];
        if (void 0 === CC) return;
        const DC = setTimeout((() => {
          QC(Qb[kC])
        }), CC);
        return () => {
          clearTimeout(DC)
        }
      }), [kC]);
      const UC = aC(`dailyDrop:kind_${iC.BD}`),
        TC = bC && aC("dailyDrop:collected", {
          count: bC.collected.length,
          total: bC.total
        }),
        dC = "revealed" === kC || "shrinking" === kC,
        MC = "equip" !== kC && "remind" !== kC;
      return (0, cC.jsx)(lA.e, {
        className: "DailyDropRevealScreen",
        close: "remind" === kC ? () => {
          ZC(!1)
        } : lC,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, cC.jsxs)("div", {
          className: PC()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === kC,
            DailyDropRevealShrinking: "shrinking" === kC,
            DailyDropRevealFiguresShown: "shrinking" === kC || "equip" === kC || "remind" === kC
          }),
          children: [(0, cC.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, cC.jsx)(kb, {
              className: "DailyDropRevealStageFigures",
              worn: yC,
              BD: iC.BD,
              sD: iC.sD,
              prompting: !MC
            }), ("closed" === kC || "opening" === kC) && (0, cC.jsx)(pv.d, {
              className: "DailyDropRevealBlock",
              open: "opening" === kC
            }), dC && (0, cC.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, cC.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,Db.k)(iC.BD,iC.sD).previewTex}.png`,
                alt: UC,
                draggable: !1
              })
            })]
          }), MC && (0, cC.jsxs)(cC.Fragment, {
            children: [(0, cC.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, cC.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: dC ? UC : aC("dailyDrop:name")
              }), "closed" === kC && (0, cC.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: aC("dailyDrop:tapToOpen")
              }), "revealed" === kC && (0, cC.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: aC("dailyDrop:tapToContinue")
              })]
            }), (0, cC.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": aC("closed" === kC ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                QC(Qb[kC])
              }
            })]
          }), "equip" === kC && (0, cC.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, cC.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: UC
            }), (0, cC.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: aC("dailyDrop:equipQuestion")
            }), (0, cC.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, cC.jsx)(vC.f, {
                className: "DailyDropRevealButton",
                disabled: XC,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, kl.q)("daily_drop.not_now", DC), sC()
                },
                children: aC("dailyDrop:notNow")
              }), (0, cC.jsx)(vC.f, {
                className: "DailyDropRevealButton",
                loading: XC,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, kl.q)("daily_drop.equip", DC), RC(!0), xC(!1);
                    try {
                      await (0, kl.d)(LC, iC.BD, iC.sD)
                    } catch (CC) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", CC), RC(!1), void xC(!0)
                    }
                    await sC()
                  }()
                },
                children: aC("dailyDrop:equip")
              })]
            }), EC && (0, cC.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: aC("dailyDrop:equipFailed")
            }), !(0, jC.f)(BC) && (0, cC.jsxs)("button", {
              type: "button",
              className: "DailyDropRevealCustomise",
              disabled: XC,
              onClick: () => {
                var CC;
                (0, kl.q)("daily_drop.customise", DC), CC = iC.BD, dl.h.zb(gP, CC), jC.e.set({
                  openEverythingMenuName: ID.n.CUSTOMISATION
                }), lC()
              },
              children: [aC("dailyDrop:customise"), " ", (0, cC.jsx)(KC.b, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), TC && (0, cC.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [TC, "waiting" === (null === hC || void 0 === hC ? void 0 : hC.kind) && ` \xb7 ${aC("dailyDrop:nextInInline",{count:hC.hours})}`]
            })]
          }), "remind" === kC && (0, cC.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, cC.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: aC("dailyDrop:remindTitle")
            }), (0, cC.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: aC("dailyDrop:remindSubtitle")
            }), (0, cC.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, cC.jsx)(vC.f, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  ZC(!1)
                },
                children: aC("dailyDrop:remindNo")
              }), (0, cC.jsx)(vC.k, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  ZC(!0)
                },
                children: aC("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function ib(CC, DC) {
      const {
        t: lC
      } = (0, AC.E)(), aC = function(CC, DC) {
        const {
          state: lC,
          view: aC
        } = (0, kl.u)(), [PC, AC] = (0, oC.useState)(!1), [KC, LC] = (0, oC.useState)(!1), [vC, bC] = (0, oC.useState)(null), cC = (0, oC.useRef)(null), hC = (0, oC.useRef)(!1), kC = DC && "ready" === (null === aC || void 0 === aC ? void 0 : aC.kind);
        (0, oC.useEffect)((() => {
          CC ? kC && !hC.current && (hC.current = !0, (0, kl.q)("daily_drop.shown", "tile")) : hC.current = !1
        }), [CC, kC]), (0, oC.useEffect)((() => {
          CC || (iC(), LC(!1))
        }), [CC]);
        const QC = CC && null === vC && !(0, kl.n)(aC);
        (0, oC.useEffect)((() => {
          QC && jC.e.set({
            openEverythingMenuName: ID.n.CUSTOMISATION
          })
        }), [QC]);
        const rC = (0, oC.useRef)(!1),
          yC = (0, oC.useRef)(CC);

        function iC() {
          null !== cC.current && (cC.current = null, bC(null))
        }
        return yC.current = CC, {
          state: lC,
          view: aC,
          claiming: PC,
          claimFailed: KC,
          reveal: vC,
          open: async function() {
            if (!rC.current) {
              rC.current = !0, AC(!0), LC(!1);
              try {
                const {
                  state: CC,
                  drop: DC
                } = await (0, kl.b)();
                if (null === CC || null === DC) return;
                if (!yC.current) return;
                (0, kl.q)("daily_drop.open", DC), cC.current = {
                  state: CC,
                  drop: DC
                }, bC(cC.current)
              } catch (CC) {
                console.error("Failed to claim the Lucky Skin Block", CC), yC.current && LC(!0)
              } finally {
                rC.current = !1, AC(!1)
              }
            }
          },
          closeReveal: iC
        }
      }(CC, DC);
      return {
        shown: (0, kl.n)(aC.view) || null !== aC.reveal,
        tile: aC.state && aC.view && (0, cC.jsx)(Cb, {
          state: aC.state,
          view: aC.view,
          claiming: aC.claiming,
          onOpen: aC.open
        }),
        claimFailed: aC.claimFailed && (0, cC.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: lC("dailyDrop:claimFailed")
        }),
        reveal: aC.reveal && (0, cC.jsx)(yb, {
          drop: aC.reveal.drop,
          onClose: aC.closeReveal
        })
      }
    }

    function Xb(CC) {
      let {
        show: DC
      } = CC;
      const lC = ib(DC, DC);
      return (0, rD.A)(DC && lC.shown, (0, rD.C)(), (CC => {
        (0, kl.q)("daily_drop.store_only_open", CC)
      })), DC && lC.shown ? (0, cC.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [lC.claimFailed, lC.tile && (0, cC.jsx)("div", {
          className: "StoreDailyDropOnlyTile",
          children: lC.tile
        }), lC.reveal]
      }) : null
    }
    var Rb = lC(3789),
      Eb = lC(4410),
      xb = lC(35908),
      nb = lC(35917);

    function wb(CC) {
      let {
        view: DC,
        highlight: lC,
        scrollSignal: aC,
        onScrolledIntoView: PC
      } = CC;
      const {
        t: KC
      } = (0, AC.E)(), {
        purchaseUnderWay: LC,
        notice: vC,
        needsLogin: bC,
        buyPack: hC
      } = (0, nb.h)("banner");
      (0, Rb.T)(DC.arm, "banner");
      const kC = (0, oC.useRef)(null);
      return (0, oC.useEffect)((() => {
        var CC;
        aC > 0 && (null === (CC = kC.current) || void 0 === CC || CC.scrollIntoView({
          block: "nearest"
        }), PC())
      }), [aC]), (0, cC.jsxs)("div", {
        ref: kC,
        className: "NewPlayerDealBanner",
        children: [(0, cC.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, cC.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: KC("newPlayerDeal:title")
          }), (0, cC.jsx)(xb.b, {
            endsAt: DC.endsAt
          })]
        }), (0, cC.jsx)(xb.d, {
          view: DC,
          needsLogin: bC,
          busy: LC,
          highlight: lC,
          onBuy: CC => {
            hC(DC, CC)
          }
        }), (0, cC.jsx)(Eb.j, {
          notice: vC,
          className: "SmallTextBold NewPlayerDealNotice"
        })]
      })
    }
    lC(35911);
    var ub = lC(3511),
      jb = lC(3796);

    function Sb(CC) {
      let {
        wallet: DC,
        close: lC
      } = CC;
      const {
        t: oC
      } = (0, AC.E)();
      return (0, cC.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, cC.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, cC.jsx)("span", {
            children: oC("newPlayerDeal:giftable")
          }), (0, cC.jsx)(ub.b, {
            amount: (0, ZL.d)(DC)
          }), (0, cC.jsx)("span", {
            children: oC("newPlayerDeal:ungiftable")
          }), (0, cC.jsx)(ub.b, {
            amount: DC.ungiftable
          })]
        }), (0, cC.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: oC("newPlayerDeal:ungiftableWhy")
        }), (0, cC.jsx)(vC.k, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: lC,
          children: oC("general:ok")
        })]
      })
    }

    function Bb(CC) {
      cD.NotificationProvider.showCustomPopup({
        body: DC => (0, cC.jsx)(Sb, {
          wallet: CC,
          close: DC
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const sb = {
      kind: "board"
    };
    let Zb = !1;

    function Ub(CC) {
      return "found" === CC.status || "error" === CC.status && "store:giftRecipientLookupFailed" === CC.error ? CC.name : null
    }(0, rD.r)(AD.prefetchBillingOfferings);
    const Tb = (0, oC.memo)((function(CC) {
      var DC;
      let {
        show: aC
      } = CC;
      const {
        t: KC
      } = (0, AC.E)(), {
        userContext: LC
      } = (0, rC.b)(), vC = (0, WC.usePurchasesAllowed)(), bC = LC !== ZC.NULL_USER_CONTEXT, hC = JL(LC, aC), [kC, QC] = (0, iC.b)(), {
        page: yC,
        urlMode: XC,
        goTo: RC
      } = (0, OL.h)(), EC = function(CC) {
        return "superRank" === CC.kind ? "superRank" : "pack" === CC.kind ? CC.pack : null
      }(yC), {
        openEverythingMenuName: xC,
        gameState: nC
      } = (0, jC.n)(["openEverythingMenuName", "gameState"]), wC = null !== xC, uC = "landingPage" === nC;
      ! function(CC, DC) {
        const [aC] = (0, oC.useState)(WL.k), [PC, AC] = (0, oC.useState)(!1);
        aC && DC && !PC && AC(!0);
        const KC = (0, oa.t)(),
          LC = aC && PC && CC && !KC;
        (0, oC.useEffect)((() => {
          if (!LC) return;
          let CC = null,
            DC = null,
            oC = null;
          const aC = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, gC.getBillingClient)().purchaseUnderWay,
            PC = () => {
              var lC;
              null === (lC = oC) || void 0 === lC || lC(), oC = null, null !== CC && (clearTimeout(CC), CC = null), null !== DC && (clearTimeout(DC), DC = null)
            },
            AC = () => {
              (0, VL.q)(!1), (0, VL.n)(!1), PC(), CC = setTimeout((() => {
                CC = null, oC = (0, HL.e)((() => {
                  oC = null, aC() ? AC() : ((0, VL.q)(!0), DC = setTimeout((() => {
                    DC = null, oC = (0, HL.e)((() => {
                      oC = null, aC() ? AC() : (0, VL.n)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => lC(5722))).then((CC => {
                    CC.startBackgroundGameSetup()
                  }), (CC => {
                    console.warn("Background game setup: its chunk failed to load", CC)
                  })))
                }))
              }), 2e3)
            };
          for (const lC of mL) window.addEventListener(lC, AC, {
            capture: !0,
            passive: !0
          });
          return AC(), () => {
            for (const CC of mL) window.removeEventListener(CC, AC, {
              capture: !0
            });
            PC(), (0, VL.q)(!1), (0, VL.n)(!1)
          }
        }), [LC])
      }(aC && wC && uC, "pack" === yC.kind), (0, oC.useEffect)((() => {
        wC && (0, AD.prefetchBillingOfferings)()
      }), [wC]), (0, oC.useEffect)((() => {
        wC && !aC && uC && (0, fL.s)()
      }), [wC, aC, uC]);
      const [SC, BC] = (0, oC.useState)(0), [sC, UC] = (0, oC.useState)(null), [TC, dC] = (0, oC.useState)(null), [MC, IC] = (0, oC.useState)(null), [eC, qC] = (0, oC.useState)(null), [tC, FC] = (0, oC.useState)(0), VC = (0, oC.useRef)(null), HC = (0, oC.useRef)(null), mC = (0, oC.useRef)(null), fC = (0, oC.useRef)(!1), GC = (0, rD.C)(), zC = (0, oC.useRef)(0);

      function YC() {
        BC((CC => CC + 1))
      }(0, oC.useEffect)((() => {
        if (aC) {
          if (Zb = !0, (0, rD.j)(), GC && GC.seq !== zC.current) {
            var CC;
            zC.current = GC.seq, "loginResume" !== GC.source && (0, rD.z)();
            const DC = (0, rD.e)(GC);
            XC || RC(DC), qC(null !== (CC = GC.highlight) && void 0 !== CC ? CC : null);
            const lC = "newPlayerDeal" === GC.source || "loginResume" === GC.source && void 0 !== GC.highlight && (0, Rb.f)(LC).includes(GC.highlight);
            FC((CC => lC ? CC + 1 : 0)), dC(null), "gift" === GC.mode && GC.giftRecipientName ? hC.choose(GC.giftRecipientName, "prefilled") : hC.clear(), "gift" !== GC.mode || GC.giftRecipientName || YC()
          }
        } else FC(0)
      }), [aC, GC]), (0, rD.A)(aC, GC, (CC => {
        (0, xD.reportAnalyticsClick)({
          id: "store.open",
          value: CC
        })
      }));
      const NC = (0, Rb.P)(),
        pC = null !== eC && null === NC && null === (0, Rb.h)((0, Rb.b)(LC)) && (0, Rb.f)(LC).includes(eC);
      (0, oC.useEffect)((() => {
        if (!eC) return;
        const CC = setTimeout((() => {
          qC(null)
        }), pC ? 15e3 : 4e3);
        return () => {
          clearTimeout(CC)
        }
      }), [eC, pC]), (0, oC.useLayoutEffect)((() => {
        const CC = VC.current;
        if (!aC || !CC) return HC.current = null, void(mC.current = null);
        var DC;
        if (EC) HC.current = EC, null === (DC = CC.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === DC || DC.focus();
        else if (HC.current) {
          const DC = mC.current;
          null !== DC && (CC.scrollTop = DC);
          const lC = CC.querySelector(`[data-store-item="${HC.current}"]`);
          if (lC) {
            const oC = lC.getBoundingClientRect(),
              aC = CC.getBoundingClientRect();
            lC.focus({
              preventScroll: null !== DC && oC.bottom > aC.top && oC.top < aC.bottom
            })
          }
          HC.current = null
        }
      }), [EC, aC]), (0, oC.useEffect)((() => {
        dC(null)
      }), [hC.query]), (0, oC.useEffect)((() => {
        if (!MC) return;
        const CC = setTimeout((() => {
          IC(null)
        }), 8e3);
        return () => {
          clearTimeout(CC)
        }
      }), [MC]);
      const CD = LC.superRankInfo,
        DD = LC.isLoggedIn() || (0, WC.guestsMayBuy)(),
        lD = LC.getOwnedCosmeticPacks(),
        oD = (0, eL.n)(hC.query),
        aD = (0, eL.e)({
          mode: oD,
          loggedIn: bC ? DD : null,
          superRankInfo: CD,
          soldTierId: (0, JC.s)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: lD,
          packs: jL.t,
          recipient: hC.recipient
        });
      (0, oC.useEffect)((() => {
        if (!DD || !aC) return;
        const CC = (0, Rb.f)(LC),
          DC = (0, rD.z)((DC => !CC.includes(DC.item))),
          lC = DC && (0, eL.m)(DC, jL.t);
        DC && lC && ((0, xD.reportAnalyticsClick)({
          id: "store.login_resume",
          value: DC.item
        }), (0, rD.l)(lC))
      }), [DD, aC]);
      const PD = aC && "gift" === oD,
        KD = (0, oC.useRef)(PD);
      KD.current = PD;
      const LD = "none" !== hC.recipient.status,
        vD = (0, oC.useRef)(!1);
      (0, oC.useEffect)((() => {
        PD ? LD && !vD.current && (vD.current = !0, async function(CC) {
          var DC;
          if ("gift" === (null === (DC = (0, jb.o)()) || void 0 === DC ? void 0 : DC.show)) return void Bb(jb.e);
          const lC = await (0, ZL.e)();
          null !== lC && lC.ungiftable > 0 && CC() && Bb(lC)
        }((() => KD.current))) : vD.current = !1
      }), [PD, LD]);
      const bD = (0, eL.p)({
        superRankDaysLeft: aD.superRankDaysLeft,
        openedThisSession: Zb || aC,
        seenNewItems: (0, rD.g)()
      });
      (0, oC.useEffect)((() => {
        (0, rD.v)(bD)
      }), [bD]);
      const cD = "self" === oD,
        hD = ib(aC, aC && cD && "board" === yC.kind);
      if (!aC || !vC) return null;
      const kD = QC > kC && kC <= 700,
        QD = !kD && QC <= 420,
        yD = "gift" === oD ? Ub(hC.recipient) : null,
        iD = null !== sC,
        XD = "gift" === oD ? {
          name: yD,
          cosmetics: hC.recipientCosmetics,
          gift: !0
        } : {
          name: bC && LC.getPlayerName() || null,
          cosmetics: LC.getPlayerCosmetics(),
          gift: !1
        };

      function RD(CC) {
        (0, sL.b)(CC, "gift" === oD ? hC.query.trim() : null)
      }

      function ED(CC, DC) {
        (0, xD.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${DC?"gift":"self"}:${CC}`
        }), DC && (hC.recordGift(DC.name, CC), nD(DC))
      }

      function nD(CC) {
        ! function(CC) {
          try {
            yl.i.setItem(qL, (0, eL.w)(FL(), CC))
          } catch {}
        }({
          name: CC.name,
          cosmetics: CC.cosmetics
        }), RC(sb), IC((DC => {
          var lC;
          return {
            name: CC.name,
            seq: (null !== (lC = null === DC || void 0 === DC ? void 0 : DC.seq) && void 0 !== lC ? lC : 0) + 1
          }
        }))
      }
      async function wD(CC) {
        var DC, lC;
        if (fC.current) return;
        if (!DD) return void RD(CC);
        dC(null), qC(null);
        const oC = "gift" === oD ? {
          name: Ub(hC.recipient),
          cosmetics: hC.recipientCosmetics
        } : null;
        if (oC && !oC.name) return void YC();
        const aC = "superRank" === CC ? (0, JC.s)(Date.now()).id : (0, SL.b)(CC);
        fC.current = !0;
        const PC = await (0, ML.d)(aC, null !== (DC = null === oC || void 0 === oC ? void 0 : oC.name) && void 0 !== DC ? DC : null);
        if (fC.current = !1, !PC) return;
        UC(CC);
        const AC = await ZL.i.purchase(aC, null !== (lC = null === oC || void 0 === oC ? void 0 : oC.name) && void 0 !== lC ? lC : null, PC);
        UC(null), AC ? dC(AC) : (ED(CC, oC), oC && (0, IL.f)(aC, PC, oC.name), oC || (await (0, UL.flushClientAnalyticsEvents)(), (0, BL.refreshWithoutConfirmation)("superRank" === CC ? "/super-rank-welcome" : `/pack-welcome/${CC}`)))
      }
      const uD = PC()("Store", {
        StoreGift: "gift" === oD,
        StorePortrait: kD,
        StoreCompact: QD
      });
      if ("pack" === yC.kind) {
        const CC = yC.pack,
          DC = aD.packs.find((DC => DC.pack === CC));
        return (0, cC.jsx)("div", {
          ref: VC,
          className: "CosmeticShopContainer",
          children: (0, cC.jsx)(dL.i, {
            pack: CC,
            onBack: () => {
              RC(sb)
            },
            onPurchased: DC => {
              ED(CC, DC ? {
                name: DC,
                cosmetics: null
              } : null)
            },
            giftCta: "gift" === oD && yD && DC && (0, cC.jsxs)(cC.Fragment, {
              children: [(0, cC.jsx)(Dv.l, {
                state: DC.state,
                item: CC,
                price: (jD = CC, "superRank" === jD ? (0, JC.s)(Date.now()).price : (0, SL.e)(jD)),
                busy: iD,
                onAct: () => {
                  wD(CC)
                },
                onNeedRecipient: () => {
                  RC(sb), YC()
                },
                onLogin: () => {
                  RD(CC)
                },
                highlight: eC === CC
              }), TC && (0, cC.jsx)("span", {
                className: "CosmeticShopGiftError SmallTextBold",
                children: KC(TC)
              })]
            }),
            ownedPacks: lD,
            startAsGift: "gift" === oD,
            initialGiftRecipient: "gift" === oD ? null !== yD && void 0 !== yD ? yD : hC.query.trim() : "",
            highlightCta: eC === CC
          }, CC)
        })
      }
      var jD;
      return "superRank" === yC.kind && null !== aD.superRank ? (0, cC.jsx)("div", {
        ref: VC,
        className: PC()(uD, "StoreDetailView"),
        children: (0, cC.jsx)(Gv, {
          state: aD.superRank.state,
          daysLeft: aD.superRankDaysLeft,
          wearer: XD,
          mode: oD,
          giftName: yD,
          busy: iD,
          highlight: "superRank" === eC,
          purchaseError: TC,
          onBack: () => {
            RC(sb)
          },
          onChooseRecipient: () => {
            RC(sb), YC()
          },
          onAct: () => {
            wD("superRank")
          },
          onLogin: () => {
            RD("superRank")
          }
        })
      }) : (0, cC.jsxs)("div", {
        ref: VC,
        className: uD,
        onScroll: CC => {
          mC.current = CC.currentTarget.scrollTop
        },
        children: [(0, cC.jsx)("div", {
          className: "StoreTopRow",
          children: (0, cC.jsx)(Cv, {
            selfName: bC ? LC.getPlayerName() : "",
            giftRecipient: hC,
            suggestionsVersion: null !== (DC = null === MC || void 0 === MC ? void 0 : MC.seq) && void 0 !== DC ? DC : 0,
            pulseSignal: SC,
            disabled: iD || !bC
          })
        }), MC && (0, cC.jsxs)("div", {
          className: "StoreNotice StoreNoticeGiftSent",
          onClick: () => {
            IC(null)
          },
          children: [(0, cC.jsx)(TL.b, {
            showSignal: MC.seq
          }), eL.d, " ", KC("store:giftSent", {
            name: MC.name
          })]
        }, MC.seq), !MC && TC && (0, cC.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: KC(TC)
        }), cD && hD.claimFailed, (0, cC.jsx)(mv, {
          layout: aD,
          mountAtOnce: null !== HC.current,
          bundleGift: "gift" === oD ? {
            recipientName: yD,
            lookingUp: "pending" === hC.recipient.status,
            busy: iD,
            onNeedRecipient: YC,
            onSent: CC => {
              (0, xD.reportAnalyticsClick)({
                id: "store.purchase_done",
                value: "gift:superGems"
              }), nD({
                name: CC,
                cosmetics: hC.recipientCosmetics
              })
            }
          } : null,
          superRankTotalDays: (0, eL.t)(CD),
          busy: iD,
          highlightItem: eC,
          onOpen: function(CC) {
            (0, xD.reportAnalyticsClick)({
              id: "store.item_open",
              value: CC
            }), RC((0, rD.f)(CC))
          },
          onAct: wD,
          onNeedRecipient: YC,
          onLogin: RD,
          dailyDropTile: cD && hD.tile,
          rankWearer: XD,
          dealBanner: "self" === oD && null !== NC && (0, cC.jsx)(wb, {
            view: NC,
            highlight: eC,
            scrollSignal: tC,
            onScrolledIntoView: () => {
              FC(0)
            }
          })
        }), "gift" !== oD && !(0, OC.e)(Date.now()) && (0, cC.jsx)(Nv, {}), hD.reveal]
      })
    }));
    var db = lC(3838),
      Mb = lC(10226),
      Ib = lC(10064),
      eb = lC(4032),
      qb = lC(3828),
      tb = lC(3920),
      Fb = lC(3930),
      Jb = lC(3935),
      Ob = lC(3939),
      Vb = lC(3991),
      Hb = lC(3978),
      Wb = lC(3456),
      mb = lC(3517),
      fb = lC(3471),
      Gb = lC(2336),
      gb = lC(3948),
      zb = lC(3525),
      Yb = lC(894);

    function Nb(CC) {
      let {
        show: DC
      } = CC;
      return DC ? (0, cC.jsx)(pb, {}) : null
    }

    function pb() {
      const {
        t: CC
      } = (0, AC.E)(), {
        followsLeader: DC
      } = (0, qb.e)(), {
        loading: lC,
        friends: aC,
        requests: LC,
        invites: bC,
        sameNetwork: hC
      } = (0, lD.i)(), {
        userContext: kC
      } = (0, rC.b)(), {
        hideSocialLocationFrom: QC
      } = (0, jC.n)(["hideSocialLocationFrom"]), yC = Yb.i && (0, RD.o)(QC), [iC, XC] = (0, oC.useState)(zb.q);
      (0, oC.useEffect)((() => {
        (0, zb.e)()
      }), []);
      const RC = LC.map((CC => CC.name)),
        {
          state: EC,
          recentRequesters: xC
        } = (0, Hb.j)(),
        uC = new Map([...("loaded" === EC.status ? EC.recentPlayers : []).map((CC => [CC.preview.name, CC])), ...xC.map((CC => [CC.name, CC]))]),
        SC = (0, oC.useRef)(null),
        [BC, sC] = (0, oC.useState)(""),
        [ZC, UC] = (0, oC.useState)("Enter"),
        [TC, dC] = (0, oC.useState)(null);

      function IC() {
        BC && (UC("Loading"), (0, fb.k)(BC, "social_menu").then((CC => {
          if (SC.current) switch (CC.kind) {
            case "sent":
              UC("Success");
              break;
            case "becameFriends":
              UC("BecameFriends");
              break;
            case "failed":
              dC(CC.message), UC("Error")
          }
        })))
      }
      return (0, oC.useEffect)((() => {
        if ("Enter" === ZC || "Loading" === ZC) return;
        const CC = setTimeout((() => {
          SC.current.value = "", sC(""), UC("Enter")
        }), "Success" === ZC ? 1e3 : 4e3);
        return () => {
          clearTimeout(CC)
        }
      }), [ZC]), (0, cC.jsx)("div", {
        className: "SocialMenu",
        children: (0, cC.jsxs)("div", {
          className: "SocialMenuInner",
          children: [(0, cC.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, cC.jsxs)("div", {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, cC.jsx)(Ob.c, {
                label: CC("socialBar:addFriend")
              }), (0, cC.jsxs)("div", {
                className: "AddFriendBody",
                children: [(0, cC.jsxs)("div", {
                  className: PC()("AddFriendBodyOverlay", {
                    [`AddFriendBodyOverlay${ZC}`]: !0
                  }),
                  children: ["Loading" === ZC && (0, cC.jsx)(wC.e, {}), "Success" === ZC && (0, cC.jsx)(KC.b, {
                    name: "check"
                  }), "BecameFriends" === ZC && (0, cC.jsx)(cC.Fragment, {
                    children: CC("socialBar:nowFriends", {
                      playerName: BC
                    })
                  }), "Error" === ZC && TC && (0, cC.jsx)(cC.Fragment, {
                    children: CC(TC.translationKey, TC.params)
                  })]
                }), (0, cC.jsxs)("div", {
                  className: "PlayerSearch",
                  children: [(0, cC.jsx)(nC.c, {
                    className: "PlayerSearchInput",
                    placeholderText: CC("socialBar:enterPlayerName"),
                    domRef: SC,
                    onValueChange: CC => {
                      sC((0, MC.m)(CC)), SC.current.value = (0, MC.m)(CC)
                    },
                    onEnter: () => {
                      BC && (0, xD.reportAnalyticsClick)({
                        id: "social.add_friend",
                        value: "social_menu"
                      }), IC()
                    }
                  }), (0, cC.jsxs)(vC.f, {
                    className: "PlayerSearchInputButton SmallTextLight",
                    onClick: () => {
                      IC()
                    },
                    analyticsClick: {
                      id: "social.add_friend",
                      value: "social_menu"
                    },
                    children: [(0, cC.jsx)(KC.b, {
                      name: "user-plus"
                    }), " ", CC("socialBar:sendRequest")]
                  })]
                })]
              }), (0, cC.jsx)(gb.d, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), bC.length > 0 && (0, cC.jsxs)("div", {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, cC.jsx)(Ob.c, {
                label: CC("socialBar:invites"),
                meta: bC.length
              }), bC.map((DC => (0, cC.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, cC.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, cC.jsx)(Wb.d, {
                    invite: DC
                  })
                }), (0, cC.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, cC.jsx)(Wb.h, {
                    invite: DC
                  })
                }), (0, cC.jsx)(vC.k, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, mb.d)(DC)
                  },
                  analyticsClick: {
                    id: "social.accept_invite",
                    value: `social_menu:${DC.destination.kind}`
                  },
                  children: CC("general:join")
                }), (0, cC.jsx)(XD.f, {
                  tooltipInner: (0, cC.jsx)(cC.Fragment, {
                    children: CC("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, cC.jsx)(vC.h, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === iC || void 0 === iC ? void 0 : iC.kind) && iC.inviteId === DC.id,
                    onClick: () => {
                      lD.d.declineInvite(DC.id)
                    },
                    analyticsClick: {
                      id: "social.decline_invite",
                      value: `social_menu:${DC.destination.kind}`
                    },
                    children: (0, cC.jsx)(KC.b, {
                      name: "xmark"
                    })
                  })
                })]
              }, DC.id)))]
            }), (0, cC.jsxs)("div", {
              className: PC()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !lC && 0 === LC.length
              }),
              children: [(0, cC.jsx)(Ob.c, {
                label: (0, cC.jsxs)(cC.Fragment, {
                  children: [(0, cC.jsx)(KC.b, {
                    name: Gb.c
                  }), " ", CC("socialBar:requests")]
                }),
                meta: (0, cC.jsxs)(cC.Fragment, {
                  children: [LC.length, LC.length === RD.r && (0, cC.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: CC("socialBar:limitReached")
                  })]
                })
              }), lC && (0, cC.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, cC.jsx)(wC.e, {})
              }), !lC && 0 === LC.length && (0, cC.jsx)("div", {
                className: "SocialMenuEmpty",
                children: CC("socialBar:noFriendRequests")
              }), !lC && LC.length > 0 && (0, cC.jsx)("div", {
                className: "PlayerRows",
                children: (0, cC.jsx)(gA.b, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [LC],
                  children: LC.map(((DC, lC) => {
                    const oC = uC.get(DC.name);
                    return (0, cC.jsxs)(Fb.d, {
                      playerSocialPreview: DC,
                      zIndex: LC.length - lC,
                      padDefaultFocus: (0, zb.m)(iC, DC.name, lC),
                      status: oC && (0, cC.jsx)(Vb.d, {
                        gameNameWithVariation: oC.gameNameWithVariation,
                        isPrivateLobby: oC.isPrivateLobby
                      }),
                      children: [(0, cC.jsx)(XD.f, {
                        tooltipInner: (0, cC.jsx)(cC.Fragment, {
                          children: CC("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, cC.jsx)(vC.f, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            XC((0, zb.i)(RC, lC)), (0, fb.h)(DC.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, cC.jsx)(KC.b, {
                            name: "check"
                          })
                        })
                      }), (0, cC.jsx)(XD.f, {
                        tooltipInner: (0, cC.jsx)(cC.Fragment, {
                          children: CC("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, cC.jsx)(vC.h, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            XC((0, zb.i)(RC, lC)), (0, fb.h)(DC.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, cC.jsx)(KC.b, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${DC.name}_${DC.isError}`)
                  }))
                })
              })]
            }), (0, cC.jsx)(Vb.f, {})]
          }), (0, cC.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, cC.jsxs)("div", {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, cC.jsx)(Ob.c, {
                label: CC("socialBar:party")
              }), (0, cC.jsx)(tb.c, {})]
            }), Yb.i && !lC && hC.length > 0 && (0, cC.jsxs)("div", {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, cC.jsx)(Ob.c, {
                label: (0, cC.jsxs)(cC.Fragment, {
                  children: [(0, cC.jsx)(KC.b, {
                    name: "wifi"
                  }), " ", CC("socialBar:sameNetwork")]
                }),
                meta: hC.length
              }), (0, cC.jsx)(Jb.e, {
                players: hC,
                friends: aC,
                followsLeader: DC
              })]
            }), (0, cC.jsxs)("div", {
              className: "SocialMenuBox SocialMenuFriends",
              children: [yC && (0, cC.jsxs)("div", {
                className: "SocialMenuHiddenLocationWarning",
                children: [(0, cC.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningIcon",
                  children: (0, cC.jsx)(KC.b, {
                    name: "info-circle"
                  })
                }), (0, cC.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningText",
                  children: CC("socialBar:locationIsHidden")
                })]
              }), (0, cC.jsx)(Ob.c, {
                label: (0, cC.jsxs)(cC.Fragment, {
                  children: [(0, cC.jsx)(KC.b, {
                    name: Gb.b
                  }), " ", CC("socialBar:friends")]
                }),
                meta: (0, cC.jsxs)(cC.Fragment, {
                  children: [aC.length, aC.length >= (0, RD.d)(kC.getPlayerRanks()) && (0, cC.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: CC("socialBar:limitReached")
                  })]
                })
              }), lC && (0, cC.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, cC.jsx)(wC.e, {})
              }), !lC && 0 === aC.length && (0, cC.jsx)("div", {
                className: "SocialMenuEmpty",
                children: CC("socialBar:noFriends")
              }), !lC && aC.length > 0 && (0, cC.jsx)("div", {
                className: "PlayerRows",
                children: (0, cC.jsx)(gA.b, {
                  lazyLoadedClassName: "SocialMenuFriendsLazy",
                  observerUpdateDeps: [aC],
                  children: aC.map(((CC, lC) => (0, cC.jsx)(Fb.d, {
                    playerSocialPreview: CC,
                    isFriend: !0,
                    hideFriendBadge: !0,
                    onFriendRemoved: CC => {
                      lD.d.removeFriendFromState(CC)
                    },
                    zIndex: aC.length - lC,
                    children: (0, cC.jsx)(Fb.b, {
                      friend: CC,
                      followsLeader: DC,
                      analyticsSurface: "social_menu"
                    })
                  }, `${CC.name}_${CC.isError}`)))
                })
              })]
            })]
          })]
        })
      })
    }
    var Cc = lC(3734),
      Dc = lC(5166),
      lc = lC(1301),
      oc = lC(5162),
      ac = lC(5169);

    function Pc(CC) {
      let {
        count: DC,
        claiming: lC
      } = CC;
      const {
        t: oC
      } = (0, AC.E)();
      return 0 === DC ? null : (0, cC.jsx)(vC.k, {
        className: "SeasonPassClaimAllButton",
        loading: lC,
        onClick: () => {
          Dc.e.claimAll().catch((CC => {
            console.error("Failed to claim all season pass rewards", CC)
          }))
        },
        children: oC("seasonPass:claimAll", {
          count: DC
        })
      })
    }

    function Ac(CC) {
      let {
        view: DC,
        claiming: lC
      } = CC;
      const {
        t: oC
      } = (0, AC.E)(), {
        userContext: aC
      } = (0, rC.b)(), {
        config: PC,
        state: LC,
        tier: vC,
        xpIntoTier: bC,
        xpForNextTier: hC
      } = DC, kC = Date.now(), QC = (0, ac.h)(DC, kC), yC = vC >= PC.tierCount, iC = QC && !yC && hC > 0, XC = hC > 0 && !yC ? Math.min(100, bC / hC * 100) : 100, RC = LC.xpToday >= PC.maxXpPerDay, EC = null !== DC.xpBoost && DC.xpBoost.endsAtMs > kC && !RC ? DC.xpBoost : null;
      return (0, cC.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, cC.jsx)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: (0, cC.jsx)("h1", {
            className: "SeasonPassHeaderTitle",
            children: oC("seasonPass:titleSeason", {
              season: LC.seasonNumber
            })
          })
        }), (0, cC.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, cC.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, cC.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: oC("seasonPass:tier"),
              "aria-label": `${oC("seasonPass:tier")} ${vC}`,
              children: vC
            }), (0, cC.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": Math.round(XC),
              children: [(0, cC.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${XC}%`
                }
              }), (0, cC.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [yC && oC("seasonPass:passComplete"), iC && oC("seasonPass:xpProgress", {
                  xp: bC,
                  xpForNextTier: hC
                })]
              })]
            }), iC && (0, cC.jsxs)(cC.Fragment, {
              children: [(0, cC.jsx)(KC.b, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, cC.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: vC + 1
              })]
            })]
          }), (0, cC.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [(0, cC.jsxs)("span", {
              className: "SeasonPassHeaderTimeLeft",
              children: [(0, cC.jsx)(KC.b, {
                name: "hourglass"
              }), " ", QC ? oC("seasonPass:endsIn", {
                time: (0, oc.c)((DC.endsAtMs - kC) / 6e4)
              }) : (0, Pv.e)(DC.claimEndsAtMs, oC, kC)]
            }), QC && !yC && (0, cC.jsx)("span", {
              className: RC ? "SeasonPassHeaderDailyCapped" : "SeasonPassHeaderDaily",
              children: RC ? oC("seasonPass:dailyCapReached") : oC("seasonPass:dailyXp", {
                xp: LC.xpToday,
                cap: PC.maxXpPerDay
              })
            }), QC && !yC && EC && (0, cC.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, cC.jsx)(KC.b, {
                name: "angles-up"
              }), " ", oC("seasonPass:xpBoostActive", {
                multiplier: EC.multiplier,
                time: (0, oc.c)(Math.ceil((EC.endsAtMs - kC) / 6e4))
              })]
            }), QC && !yC && !RC && !EC && (0, cC.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: oC("seasonPass:playToEarn")
            }), aC.type === lc.c.ANONYMOUS && (0, cC.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: oC("seasonPass:logInToKeep")
            })]
          })]
        }), (0, cC.jsx)(Pc, {
          count: DC.claimable.length,
          claiming: lC
        })]
      })
    }
    var Kc = lC(5236),
      Lc = lC(4509),
      vc = lC(4517);

    function bc(CC) {
      return null !== (0, Pv.u)(CC) || null !== (0, Pv.q)(CC)
    }
    let cc = null;

    function hc() {
      var CC;
      null === (CC = cc) || void 0 === CC || CC.tearDownNotification()
    }

    function kc(CC) {
      let {
        reward: DC
      } = CC;
      const {
        t: lC
      } = (0, AC.E)(), {
        userContext: oC
      } = (0, rC.b)(), aC = (0, Pv.u)(DC);
      return (0, cC.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, cC.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: (0, Pv.j)(DC, lC)
        }), null !== aC && (0, cC.jsx)("div", {
          className: "SeasonPassRewardPreviewProfileEffect",
          children: (0, cC.jsx)(Lc.d, {
            profileEffect: aC,
            name: oC.getPlayerName(),
            cosmetics: oC.getPlayerCosmetics()
          })
        }), null === aC && (0, cC.jsx)(Qc, {
          reward: DC
        })]
      })
    }

    function Qc(CC) {
      let {
        reward: DC
      } = CC;
      const {
        userContext: lC
      } = (0, rC.b)(), aC = (0, oC.useRef)(null), {
        previewEmote: PC,
        playEmote: AC
      } = (0, vc.d)(), KC = (0, oC.useMemo)((() => (0, Pv.q)(DC)), [DC]), LC = KC.emote;
      return (0, cC.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, cC.jsx)(oC.Suspense, {
          fallback: (0, cC.jsx)(wC.e, {}),
          children: (0, cC.jsx)(Lv.e, {
            ref: aC,
            framing: "store",
            forcedCosmetics: KC.cosmetics,
            cA: PC.id,
            emotePlaySeq: PC.seq,
            onReady: () => {
              var CC, DC;
              null === (CC = aC.current) || void 0 === CC || CC.resetCamera(), null === (DC = aC.current) || void 0 === DC || DC.setAllCosmetics(lC.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== LC && AC(LC)
            }
          })
        })
      })
    }

    function rc(CC) {
      let {
        waitingCount: DC
      } = CC;
      const {
        t: lC
      } = (0, AC.E)();
      return (0, WC.usePurchasesAllowed)() ? (0, cC.jsxs)("div", {
        className: "SeasonPassHyperUpsell",
        children: [DC > 0 && (0, cC.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === DC ? lC("seasonPass:hyperRewardWaiting") : lC("seasonPass:hyperRewardsWaiting", {
            count: DC
          })
        }), (0, cC.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, cC.jsxs)(vC.s, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              (0, rD.l)({
                mode: "self",
                source: "seasonPass",
                openItem: "superRank"
              })
            },
            children: [(0, cC.jsx)(JC.b, {}), " ", lC("homePage:getHyperRank")]
          }), DC > 0 && (0, cC.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: DC
          })]
        })]
      }) : null
    }
    var yc = lC(35919);

    function ic(CC) {
      let {
        stub: DC,
        name: lC
      } = CC;
      const {
        t: oC
      } = (0, AC.E)();
      return (0, cC.jsxs)("span", {
        className: "SeasonPassTrackLabelName",
        children: [(0, cC.jsx)("span", {
          className: "SeasonPassTicketStub",
          children: DC
        }), (0, cC.jsxs)("span", {
          className: "SeasonPassTicketBody",
          children: [(0, cC.jsx)("span", {
            className: "SeasonPassTicketPass",
            children: oC("seasonPass:trackTicketPass")
          }), (0, cC.jsx)("span", {
            className: "SeasonPassTicketName",
            children: lC
          })]
        })]
      })
    }

    function Xc(CC) {
      var DC, lC;
      let {
        view: aC,
        claimingKeys: PC,
        hyperWaitingCount: LC,
        onClaim: vC
      } = CC;
      const {
        t: bC
      } = (0, AC.E)(), hC = (0, oC.useRef)(null), kC = (0, oC.useRef)(null);
      (0, Uv.c)(kC);
      const {
        config: QC,
        tier: rC,
        xpIntoTier: yC,
        xpForNextTier: iC,
        state: XC
      } = aC, RC = (0, ac.h)(aC), EC = (0, oC.useRef)(!1), xC = null !== (DC = null === (lC = aC.claimable[0]) || void 0 === lC ? void 0 : lC.tier) && void 0 !== DC ? DC : Math.min(rC + 1, QC.tierCount);
      (0, oC.useLayoutEffect)((() => {
        if (EC.current) return;
        const CC = hC.current,
          DC = CC.querySelector(`[data-tier="${xC}"]`).getBoundingClientRect(),
          lC = CC.getBoundingClientRect();
        CC.scrollLeft += DC.left - lC.left - .3 * CC.clientWidth, CC.scrollTop += DC.top - lC.top - .3 * CC.clientHeight
      }), [xC]), (0, oC.useEffect)((() => {
        const CC = hC.current;

        function DC(DC) {
          EC.current = !0, Math.abs(DC.deltaY) <= Math.abs(DC.deltaX) || CC.scrollWidth <= CC.clientWidth || (DC.preventDefault(), CC.scrollLeft += DC.deltaY)
        }
        return CC.addEventListener("wheel", DC, {
          passive: !1
        }), () => {
          CC.removeEventListener("wheel", DC)
        }
      }), []);
      const nC = iC > 0 ? yC / iC : 1;
      return (0, cC.jsxs)("div", {
        className: "SeasonPassTrack",
        children: [(0, cC.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, cC.jsxs)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelHyper",
            ref: kC,
            children: [(0, cC.jsx)(ic, {
              stub: (0, cC.jsx)(JC.b, {}),
              name: bC("seasonPass:hyperTrack")
            }), !XC.hasHyperRank && (0, cC.jsx)(rc, {
              waitingCount: LC
            })]
          }), (0, cC.jsxs)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: [(0, cC.jsx)(ic, {
              stub: (0, cC.jsx)(KC.b, {
                name: "star"
              }),
              name: bC("seasonPass:freeTrack")
            }), (0, cC.jsx)("span", {
              className: "SeasonPassTrackLabelHint",
              children: bC("seasonPass:freeTrackHint")
            })]
          })]
        }), (0, cC.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: hC,
          onPointerDown: () => {
            EC.current = !0
          },
          children: (0, cC.jsx)("div", {
            className: "SeasonPassTrackRow",
            children: QC.tiers.map((CC => {
              const DC = CC.tier,
                lC = function(CC, DC, lC) {
                  if (CC <= DC) return "reached";
                  return lC && CC === DC + 1 ? "earning" : "locked"
                }(DC, rC, RC),
                oC = "earning" === lC;
              return (0, cC.jsx)(Rc, {
                tierRewards: CC,
                nodeState: lC,
                progress: oC ? nC : 0,
                freeState: aC.tileState({
                  tier: DC,
                  track: "free"
                }),
                hyperState: aC.tileState({
                  tier: DC,
                  track: "hyper"
                }),
                freeClaiming: PC.has((0, ac.l)({
                  tier: DC,
                  track: "free"
                })),
                hyperClaiming: PC.has((0, ac.l)({
                  tier: DC,
                  track: "hyper"
                })),
                hasHyperRank: XC.hasHyperRank,
                onClaim: vC
              }, DC)
            }))
          })
        })]
      })
    }
    const Rc = (0, oC.memo)((function(CC) {
      let {
        tierRewards: DC,
        nodeState: lC,
        progress: oC,
        freeState: aC,
        hyperState: AC,
        freeClaiming: KC,
        hyperClaiming: LC,
        hasHyperRank: vC,
        onClaim: bC
      } = CC;
      const {
        tier: hC
      } = DC;
      return (0, cC.jsxs)("div", {
        className: PC()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnLocked: "reached" !== lC
        }),
        "data-tier": hC,
        children: [(0, cC.jsx)(Ec, {
          tier: hC,
          track: "hyper",
          reward: DC.hyper,
          tileState: AC,
          claiming: LC,
          padlock: !vC && "claimed" !== AC,
          onClaim: bC
        }), (0, cC.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, cC.jsx)("span", {
            className: PC()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
              SeasonPassTrackRoadFilled: "reached" === lC
            }),
            children: "earning" === lC && (0, cC.jsx)("span", {
              className: "SeasonPassTrackRoadProgress",
              style: {
                "--seasonPassRoadProgress": 100 * oC + "%"
              }
            })
          }), (0, cC.jsx)("span", {
            className: PC()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
              SeasonPassTrackRoadFilled: "reached" === lC
            })
          }), (0, cC.jsx)(yc.e, {
            tier: hC,
            state: lC,
            progress: oC
          })]
        }), (0, cC.jsx)(Ec, {
          tier: hC,
          track: "free",
          reward: DC.free,
          tileState: aC,
          claiming: KC,
          padlock: !1,
          onClaim: bC
        })]
      })
    }));

    function Ec(CC) {
      let {
        tier: DC,
        track: lC,
        reward: oC,
        tileState: aC,
        claiming: PC,
        padlock: AC,
        onClaim: KC
      } = CC;
      return oC ? (0, cC.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${lC}`,
        children: (0, cC.jsx)(Kc.d, {
          reward: oC,
          tileState: aC,
          track: lC,
          size: "large",
          onClaim: () => {
            KC({
              tier: DC,
              track: lC
            })
          },
          claiming: PC,
          padlock: AC,
          onPreview: bc(oC) ? () => {
            ! function(CC) {
              const DC = cD.NotificationProvider.showCustomPopup({
                body: (0, cC.jsx)(kc, {
                  reward: CC
                })
              });
              cc = DC, DC.getResult().finally((() => {
                cc === DC && (cc = null)
              }))
            }(oC)
          } : void 0
        })
      }) : (0, cC.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${lC}`
      })
    }

    function xc(CC) {
      let {
        show: DC
      } = CC;
      return DC ? (0, cC.jsx)(nc, {}) : null
    }

    function nc() {
      const {
        t: CC
      } = (0, AC.E)(), DC = (0, Dc.i)();
      return (0, oC.useEffect)((() => hc), []), (0, cC.jsxs)("div", {
        className: "SeasonPassScreen",
        children: ["loading" === DC.status && (0, cC.jsx)(wC.e, {}), "error" === DC.status && (0, cC.jsxs)("div", {
          className: "SeasonPassScreenNotice",
          children: [(0, cC.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: CC("seasonPass:errorLoad")
          }), (0, cC.jsx)(vC.f, {
            className: "SeasonPassScreenRetry",
            onClick: () => {
              Dc.e.retry()
            },
            children: CC("seasonPass:retry")
          })]
        }), "noSeason" === DC.status && (0, cC.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, cC.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, Pv.i)(CC)
          })
        }), "loaded" === DC.status && (0, cC.jsx)(wc, {
          view: DC.view,
          claimingKeys: DC.claimingKeys
        })]
      })
    }

    function wc(CC) {
      let {
        view: DC,
        claimingKeys: lC
      } = CC;
      const oC = DC.config.tiers.filter((CC => "needsHyper" === DC.tileState({
          tier: CC.tier,
          track: "hyper"
        }))).length,
        aC = lC.size > 0;
      return (0, cC.jsxs)("div", {
        className: "SeasonPassScreenLoaded",
        children: [(0, cC.jsx)(Ac, {
          view: DC,
          claiming: aC
        }), (0, cC.jsx)(Xc, {
          view: DC,
          claimingKeys: lC,
          hyperWaitingCount: oC,
          onClaim: uc
        }), (0, cC.jsxs)("div", {
          className: "SeasonPassScreenActions",
          children: [(0, cC.jsx)(Pc, {
            count: DC.claimable.length,
            claiming: aC
          }), !DC.state.hasHyperRank && (0, cC.jsx)(rc, {
            waitingCount: oC
          })]
        })]
      })
    }

    function uc(CC) {
      Dc.e.claim(CC).catch((CC => {
        console.error("Failed to claim season pass reward", CC)
      }))
    }
    var jc = lC(3427),
      Sc = lC(5817);
    var Bc = lC(4227),
      sc = lC(35923);
    const Zc = CC => {
        let {
          action: DC,
          padAction: lC
        } = CC;
        const {
          isTouchScreen: oC
        } = (0, jC.n)(["isTouchScreen"]), aC = (0, oa.t)();
        return oC && !aC ? null : (0, cC.jsx)(zo.d, {
          className: "EverythingMenuTabKey",
          noaAction: DC,
          padHidesKey: !0,
          padMenuShortcut: lC
        })
      },
      Uc = (0, oC.memo)((function() {
        const {
          t: CC
        } = (0, AC.E)(), {
          gameState: DC,
          openEverythingMenuName: lC,
          crosshairGameView: aC,
          everythingMenuOverLoadingScreen: LC
        } = (0, jC.n)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: bC
        } = (0, rC.b)(), hC = (0, WP.h)(Date.now()), kC = (0, WC.usePurchasesAllowed)(), QC = (0, rD.D)(), {
          view: yC
        } = (0, kl.u)(), iC = "dot" === QC || null === QC && "ready" === (null === yC || void 0 === yC ? void 0 : yC.kind), RC = (CC, DC) => (0, cC.jsx)(Zc, {
          action: CC,
          padAction: DC
        }), [EC, xC] = (0, oC.useState)(null), nC = (0, oC.useRef)(null), wC = (0, oC.useRef)(null);
        (0, oC.useEffect)((() => {
          var CC;
          const DC = null === (CC = wC.current) || void 0 === CC ? void 0 : CC.querySelector(".EverythingMenuTabActive");
          null === DC || void 0 === DC || DC.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [lC]);
        const uC = {
            ..."inGame" === DC ? {} : (0, vC.V)({
              focusOnClick: !1
            }),
            ...pP.h
          },
          SC = CC => {
            const DC = (0, CA.f)((DC => {
              (0, vC.T)(DC.currentTarget), jC.e.set({
                openEverythingMenuName: CC
              })
            }), "pointerup");
            return {
              ...uC,
              onPointerDown: CC => {
                uC.onPointerDown(CC), DC.onPointerDown(CC)
              },
              onPointerUp: CC => {
                uC.onPointerUp(CC), DC.onPointerUp(CC)
              },
              onClick: DC.onClick
            }
          },
          BC = null !== lC;
        (0, oC.useEffect)((() => {
          lC === ID.n.CUSTOMISATION ? (0, xD.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, jc.d)()
          }) : null === lC && jC.e.get("everythingMenuOverLoadingScreen") && jC.e.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [lC]);
        const ZC = lC !== ID.n.COSMETIC_SHOP && !aC;
        async function UC() {
          await async function() {
            if (!EC) return;
            await EC(), xC(null)
          }(), jC.e.set({
            openEverythingMenuName: null
          })
        }
        const TC = (0, oC.useRef)(null),
          dC = (0, oC.useCallback)((() => null !== TC.current && (0, Ib.h)(TC.current)), []);

        function MC() {
          dC() || UC()
        }(0, oC.useEffect)((() => (0, RL.E)(dC)), [dC]);
        const IC = (0, oC.useMemo)((() => "inGame" === DC ? {
            text: CC("settingsMenu:exitGame"),
            onClick: () => {
              (0, Mb.d)()
            }
          } : (0, sC.isDiscordClient)() ? {
            text: CC("settingsMenu:exitGame"),
            onClick: () => {
              MD.j.discordActivity().then((CC => {
                CC.exit("User exited the game")
              }))
            }
          } : null), [DC, CC]),
          eC = BC && !aC,
          qC = "inGame" !== DC,
          tC = eC && qC;
        (0, oC.useLayoutEffect)((() => {
          if (tC) return jC.e.set({
            menuCoversPage: !0
          }), () => {
            jC.e.set({
              menuCoversPage: !1
            })
          }
        }), [tC]);
        const FC = (0, oC.useRef)(null);
        ! function(CC, DC) {
          (0, oC.useEffect)((() => {
            var lC;
            const oC = (0, Sc.f)();
            if (!DC || null === oC || !(0, Sc.b)({
                site: sC.siteUsed,
                isMobileApp: (0, XC.isMobileApp)(),
                isTouchScreen: jC.e.get("isTouchScreen")
              })) return;
            const aC = null === (lC = CC.current) || void 0 === lC ? void 0 : lC.querySelector(".EverythingMenuBackButton");
            return aC ? oC(aC) : void 0
          }), [CC, DC])
        }(FC, eC && !(0, RL.h)(lC) && "inGame" === DC);
        const JC = (0, cC.jsx)("div", {
          className: "EverythingMenuCloseButtonClickZone",
          onClick: MC,
          children: (0, cC.jsx)(vC.i, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, cC.jsx)(DA.e, {
          showing: BC,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: lC === ID.n.SHOP,
          doGameplayStartStopOnShow: "inGame" === DC,
          children: (0, cC.jsx)(oA.c, {
            className: PC()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: LC
            }),
            show: eC,
            children: (0, cC.jsx)(lA.e, {
              close: MC,
              togglePointerLock: !1,
              children: (0, cC.jsxs)("div", {
                className: "EverythingMenu",
                ref: FC,
                children: [!(0, RL.h)(lC) && (0, cC.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, cC.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [IC && (0, cC.jsx)(vC.c, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: () => {
                        IC.onClick()
                      },
                      children: IC.text
                    }), BC && kC && (0, cC.jsx)("div", {
                      ...uC,
                      className: "EverythingMenuWallet",
                      title: CC("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, rD.l)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, cC.jsx)(db.e, {})
                    })]
                  }), (0, cC.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: wC,
                    "data-pad-tabs": "1",
                    children: [(0, cC.jsxs)("div", {
                      ...SC(ID.n.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": lC === ID.n.SETTINGS ? "true" : void 0,
                      className: PC()("EverythingMenuTab", {
                        EverythingMenuTabActive: lC === ID.n.SETTINGS
                      }),
                      children: [CC("general:settings"), RC("OpenSettings", "pause")]
                    }), (0, cC.jsxs)("div", {
                      ...SC(ID.n.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": lC === ID.n.CUSTOMISATION ? "true" : void 0,
                      className: PC()("EverythingMenuTab", {
                        EverythingMenuTabActive: lC === ID.n.CUSTOMISATION
                      }),
                      children: [CC("general:player"), RC("OpenCharacterCustomization")]
                    }), XC.featureFlags.useSocialFeatures && (0, cC.jsxs)("div", {
                      ...SC(ID.n.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": lC === ID.n.SOCIAL ? "true" : void 0,
                      className: PC()("EverythingMenuTab", {
                        EverythingMenuTabActive: lC === ID.n.SOCIAL
                      }),
                      ...(0, xD.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, lC === ID.n.SOCIAL),
                      children: [CC("socialBar:social"), (0, cC.jsx)(Cc.d, {})]
                    }), hC && (0, cC.jsxs)("div", {
                      ...SC(ID.n.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": lC === ID.n.SEASON_PASS ? "true" : void 0,
                      className: PC()("EverythingMenuTab", {
                        EverythingMenuTabActive: lC === ID.n.SEASON_PASS
                      }),
                      children: [(0, cC.jsx)(KC.b, {
                        name: "ticket-perforated"
                      }), CC("seasonPass:title")]
                    }), (0, kl.n)(yC) && (0, cC.jsxs)("div", {
                      ...SC(ID.n.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": lC === ID.n.COSMETIC_SHOP ? "true" : void 0,
                      className: PC()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: lC === ID.n.COSMETIC_SHOP
                      }),
                      children: [(0, cC.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: CC("store:title")
                      }), "new" === QC && (0, cC.jsx)(Zv, {}), iC && (0, cC.jsx)("span", {
                        className: "EverythingMenuTabStoreBadge EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === DC && (0, cC.jsxs)("div", {
                      ...SC(ID.n.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": lC === ID.n.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: PC()("EverythingMenuTab", {
                        EverythingMenuTabActive: lC === ID.n.LOBBY_LEADERBOARD
                      }),
                      children: [CC("general:lobby"), RC("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, cC.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: JC
                  })]
                }), (0, RL.h)(lC) && JC, (0, cC.jsxs)("div", {
                  ref: TC,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  style: {
                    "--everythingMenuBodyBackgroundOpacity": qC ? "1" : "0.85"
                  },
                  children: [(0, cC.jsx)(VP, {
                    show: lC === ID.n.SETTINGS,
                    setBeforeResumeCallback: xC
                  }), (0, cC.jsx)(zP, {
                    show: lC === ID.n.CUSTOMISATION
                  }), (0, cC.jsx)(oC.Suspense, {
                    fallback: null,
                    children: (0, cC.jsx)(cL, {
                      show: lC === ID.n.SHOP
                    })
                  }), (0, cC.jsx)(wL, {
                    show: lC === ID.n.LOBBY_LEADERBOARD
                  }), kC && (0, cC.jsx)(Tb, {
                    show: lC === ID.n.COSMETIC_SHOP
                  }), !kC && (0, cC.jsx)(Xb, {
                    show: lC === ID.n.COSMETIC_SHOP
                  }), (0, cC.jsx)(Nb, {
                    show: lC === ID.n.SOCIAL
                  }), (0, cC.jsx)(xc, {
                    show: lC === ID.n.SEASON_PASS
                  })]
                }), (0, cC.jsx)(oC.Suspense, {
                  fallback: null,
                  children: (0, cC.jsx)(sc.f, {})
                }), !(0, XC.isMobileApp)() && (0, Bc.j)() && (0, aA.f)(bC.getPlayerRanks()) && (0, cC.jsx)(oA.c, {
                  ref: nC,
                  className: "EverythingMenuBannerDiv",
                  show: ZC,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, cC.jsx)(eb.c, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: nC
                    },
                    showing: BC && ZC,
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
  35908: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => QC,
      d: () => yC
    });
    lC(35911);
    var oC = lC(81),
      aC = lC(1214),
      PC = lC.n(aC),
      AC = lC(1312),
      KC = lC(1700),
      LC = lC(3820),
      vC = lC(1581),
      bC = lC(3511),
      cC = lC(4395),
      hC = lC(3229),
      kC = lC(1431);

    function QC(CC) {
      let {
        endsAt: DC,
        className: lC
      } = CC;
      return (0, kC.jsxs)("span", {
        className: PC()("NewPlayerDealClock", lC),
        children: [(0, kC.jsx)(vC.b, {
          name: "hourglass"
        }), (0, kC.jsx)(LC.f, {
          toTime: DC
        })]
      })
    }

    function rC(CC) {
      let {
        offered: DC,
        needsLogin: lC,
        busy: oC,
        highlight: aC,
        onBuy: LC
      } = CC;
      const {
        t: vC
      } = (0, AC.E)(), {
        pack: QC
      } = DC, rC = (0, cC.e)(DC.package);
      return (0, kC.jsxs)("div", {
        className: PC()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: aC
        }),
        children: [(0, kC.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [(0, kC.jsx)("img", {
            src: hC.c[DC.tier],
            alt: "",
            draggable: !1
          }), (0, kC.jsx)("span", {
            className: "NewPlayerDealTag",
            children: vC("newPlayerDeal:tag")
          })]
        }), (0, kC.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, kC.jsx)(bC.b, {
            className: "NewPlayerDealPackAmount",
            amount: QC.gems
          }), (0, kC.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: vC("newPlayerDeal:split", {
              usual: QC.usualGems.toLocaleString(),
              bonus: (QC.gems - QC.usualGems).toLocaleString()
            })
          })]
        }), (0, kC.jsx)(KC.k, {
          className: "NewPlayerDealBuy",
          loading: oC,
          onClick: LC,
          ariaLabel: vC("newPlayerDeal:buyLabel", {
            amount: QC.gems.toLocaleString(),
            price: rC
          }),
          children: vC(lC ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: rC
          })
        })]
      })
    }

    function yC(CC) {
      let {
        view: DC,
        needsLogin: lC,
        busy: aC,
        highlight: KC,
        onBuy: LC
      } = CC;
      const {
        t: vC
      } = (0, AC.E)();
      return (0, kC.jsxs)("div", {
        className: PC()("NewPlayerDealPacks", DC.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [DC.packs.map(((CC, DC) => (0, kC.jsxs)(oC.Fragment, {
          children: [DC > 0 && (0, kC.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, kC.jsx)("i", {})
          }), (0, kC.jsx)(rC, {
            offered: CC,
            needsLogin: lC,
            busy: aC,
            highlight: KC === CC.pack.packageId,
            onBuy: () => {
              LC(CC)
            }
          })]
        }, CC.pack.packageId))), (0, kC.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, kC.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: vC("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  35917: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => jC,
      h: () => BC
    });
    lC(35911);
    var oC = lC(4388),
      aC = lC(1727),
      PC = lC(3200),
      AC = lC(4373),
      KC = lC(4360),
      LC = lC(4382),
      vC = lC(4339),
      bC = lC(1312),
      cC = lC(1607),
      hC = lC(1228),
      kC = lC(1700),
      QC = lC(1581),
      rC = lC(3511),
      yC = lC(3842),
      iC = lC(3789),
      XC = lC(3796),
      RC = lC(3803),
      EC = lC(1431);
    const xC = new LC.b(vC.getBillingClient, vC.addPurchaseRecordListener);
    let nC = !1;

    function wC(CC, DC) {
      null !== CC && (0, iC.n)(CC) || ((0, aC.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${DC.pack.packageId}`
      }), null !== CC && (0, iC.q)(CC), jC(DC.pack.gems))
    }

    function uC(CC, DC, lC) {
      const aC = (0, iC.b)(DC);
      switch (CC.kind) {
        case "completed":
          wC(aC, lC);
          break;
        case "pending":
          PC = CC.intentId, AC = () => {
            yC.i.refresh(), wC(aC, lC)
          }, nC || (nC = !0, xC.listen()), xC.follow(PC, AC);
          break;
        case "unknownPackage":
          (0, iC.J)(DC, null);
          break;
        case "failed":
          CC.errorKey === oC.b.newPlayerDealUnavailable && (0, iC.J)(DC, null)
      }
      var PC, AC
    }

    function jC(CC) {
      cC.NotificationProvider.showCustomPopup({
        body: DC => (0, EC.jsx)(SC, {
          gems: CC,
          close: DC
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function SC(CC) {
      let {
        gems: DC,
        close: lC
      } = CC;
      const {
        t: oC
      } = (0, bC.E)();
      return (0, EC.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, EC.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, EC.jsx)(QC.b, {
            name: "circle-check"
          }), (0, EC.jsx)(rC.b, {
            amount: DC
          }), (0, EC.jsx)("span", {
            children: oC("newPlayerDeal:added")
          })]
        }), (0, EC.jsx)(kC.k, {
          className: "NewPlayerDealAddedOk",
          onClick: lC,
          children: oC("general:ok")
        })]
      })
    }

    function BC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AC.b;
      const {
        userContext: lC
      } = (0, hC.b)(), {
        purchaseUnderWay: oC,
        notice: aC,
        buy: LC
      } = (0, KC.d)(DC), vC = (0, XC.o)(), bC = lC.mayBuy() || (0, PC.guestsMayBuy)(), cC = null === vC ? !bC : vC.guest && !lC.isLoggedIn();
      return {
        purchaseUnderWay: oC,
        notice: aC,
        needsLogin: cC,
        buyPack: function(oC, aC) {
          (0, iC.A)("new_player_deal.buy", (0, RC.b)(oC.arm, CC, aC.pack.packageId)), null === vC ? LC(function(CC) {
            return {
              sku: CC.pack.packageId,
              tier: CC.tier,
              amount: CC.pack.gems,
              bonusPercent: 0,
              package: CC.package
            }
          }(aC), null, {
            followPending: !1
          }).then((CC => {
            uC(CC, lC, aC)
          })) : cC ? DC(aC.pack.packageId, null) : wC((0, iC.b)(lC), aC)
        }
      }
    }
  },
  6023: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => yC
    });
    var oC = lC(1214),
      aC = lC.n(oC),
      PC = lC(5683),
      AC = lC(1312),
      KC = lC(1581),
      LC = lC(1700),
      vC = lC(1750),
      bC = lC(1607),
      cC = lC(3707),
      hC = lC(1431);
    const kC = {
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

    function QC(CC) {
      let {
        platform: DC
      } = CC;
      const lC = "youtube" === DC;
      return (0, hC.jsxs)("span", {
        className: aC()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: lC
        }),
        children: [lC && (0, hC.jsx)(cC.d, {
          variant: "white"
        }), !lC && (0, hC.jsx)(KC.b, {
          name: kC[DC].icon,
          kit: "brands"
        })]
      })
    }

    function rC(CC) {
      let {
        platform: DC,
        link: lC,
        editable: oC,
        userContext: aC,
        onLinksUpdated: cC
      } = CC;
      const {
        t: rC
      } = (0, AC.E)(), yC = kC[DC];
      if (!lC && !oC) return null;

      function iC() {
        var CC;
        if (!aC || !cC) return;
        bC.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: yC.name
            }
          },
          prefixText: PC.p[DC],
          placeholderText: "playBloxd",
          initialValue: null !== (CC = null === lC || void 0 === lC ? void 0 : lC.handle) && void 0 !== CC ? CC : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: lC ? "general:remove" : void 0
        }).getResult().then((async CC => {
          if ("notificationTornDown" !== CC && null !== CC) try {
            "submit" === CC.type ? await vC.e.setSocialLink(aC, DC, CC.value) : await vC.e.clearSocialLink(aC, DC), cC()
          } catch (lC) {
            console.error("Failed to update social link", lC), bC.NotificationProvider.showAlertPopup({
              title: lC.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (lC) {
        const CC = `@${lC.handle}`;
        return (0, hC.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: yC.color
          },
          href: lC.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, hC.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, hC.jsx)(QC, {
              platform: DC
            }), (0, hC.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, hC.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: CC
              })
            })]
          }), oC && (0, hC.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, LC.V)({
              stopPropagation: !0
            }),
            onClick: CC => {
              CC.stopPropagation(), CC.preventDefault(), iC()
            },
            children: (0, hC.jsx)(KC.b, {
              name: "pen-to-square"
            })
          }), !oC && (0, hC.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, hC.jsx)(KC.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, hC.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: yC.color
        },
        ...(0, LC.V)(),
        onClick: () => {
          iC()
        },
        children: [(0, hC.jsx)(QC, {
          platform: DC
        }), (0, hC.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, hC.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: yC.name
          }), (0, hC.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: rC("homePage:profileSocialLinkAdd")
          })]
        }), (0, hC.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, hC.jsx)(KC.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function yC(CC) {
      let {
        socialLinks: DC,
        editable: lC = !1,
        userContext: oC,
        onLinksUpdated: aC
      } = CC;
      if (!lC && 0 === DC.length) return null;
      const AC = new Map(DC.map((CC => [CC.platform, CC]))),
        KC = lC ? PC.n : DC.map((CC => CC.platform));
      return (0, hC.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, hC.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: KC.map((CC => (0, hC.jsx)(rC, {
            platform: CC,
            link: AC.get(CC),
            editable: lC,
            userContext: oC,
            onLinksUpdated: aC
          }, CC)))
        })
      })
    }
  },
  35905: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC
    });
    var oC = lC(81),
      aC = lC(4928);

    function PC() {
      const [CC, DC] = (0, oC.useState)(!1);
      return (0, oC.useLayoutEffect)((() => {
        let CC = !0;
        return (0, aC.f)().then((() => {
          CC && DC(!0)
        })), () => {
          CC = !1
        }
      }), []), CC
    }
  },
  35778: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => rC,
      d: () => QC
    });
    lC(35784);
    var oC = lC(1214),
      aC = lC.n(oC),
      PC = lC(81),
      AC = lC(35775);

    function KC(CC, DC) {
      return Math.max(1, Math.round(CC * DC))
    }

    function LC(CC, DC) {
      const lC = DC * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        oC = function(CC, DC) {
          if (CC.lines) return KC(CC.lineThickness, DC) % 2;
          if (CC.dot) return KC(CC.dotSize, DC) % 2;
          return vC(CC, DC) % 2
        }(CC, DC),
        aC = bC(CC.lineThickness * lC, oC),
        PC = KC(CC.lineLength, lC),
        AC = Math.round(CC.gap * lC),
        LC = CC.outline > 0 ? KC(CC.outline, lC) : 0,
        hC = [];
      if (CC.lines && (hC.push({
          x: aC + AC,
          y: 0,
          w: PC,
          h: aC,
          arm: "right"
        }), hC.push({
          x: -AC - PC,
          y: 0,
          w: PC,
          h: aC,
          arm: "left"
        }), hC.push({
          x: 0,
          y: aC + AC,
          w: aC,
          h: PC,
          arm: "down"
        }), CC.tStyle || hC.push({
          x: 0,
          y: -AC - PC,
          w: aC,
          h: PC,
          arm: "up"
        }), 0 === AC && hC.push({
          x: 0,
          y: 0,
          w: aC,
          h: aC
        })), CC.dot) {
        const DC = bC(CC.dotSize * lC, oC),
          PC = CC.lines && 0 === AC && CC.dotSize > CC.lineThickness ? Math.max(DC, aC + 2) : DC,
          KC = (aC - PC) / 2;
        hC.push({
          x: KC,
          y: KC,
          w: PC,
          h: PC
        })
      }
      const kC = hC.map((CC => ({
        ...CC,
        x: CC.x - LC,
        y: CC.y - LC,
        w: CC.w + 2 * LC,
        h: CC.h + 2 * LC
      })));
      let QC = null,
        rC = null;
      if (CC.circle) {
        const DC = KC(CC.circleThickness, lC),
          PC = function(CC, DC) {
            return CC + (CC % 2 === DC ? 0 : 1)
          }(vC(CC, lC), oC),
          AC = (aC - PC) / 2;
        QC = cC(AC, PC, DC), LC > 0 && (rC = cC(AC - LC, PC + 2 * LC, DC + 2 * LC))
      }
      return {
        cell: aC,
        fills: hC,
        outlines: LC > 0 ? kC : [],
        ring: QC,
        ringOutline: rC
      }
    }

    function vC(CC, DC) {
      return Math.round(CC.circleRadius * DC * 2 + KC(CC.circleThickness, DC))
    }

    function bC(CC, DC) {
      return Math.max(2 - DC, 2 * Math.round((CC - DC) / 2) + DC)
    }

    function cC(CC, DC, lC) {
      const oC = 2 * lC >= DC - 1;
      return {
        x: CC,
        y: CC,
        size: DC,
        border: Math.min(lC, Math.floor(DC / 2)),
        filled: oC
      }
    }
    var hC = lC(1431);
    const kC = 1.4;

    function QC(CC, DC) {
      return CC && DC ? `scale(${kC})` : "scale(1)"
    }

    function rC(CC) {
      return "classic" === CC.settings.style ? (0, hC.jsx)(XC, {
        ...CC
      }) : (0, hC.jsx)(jC, {
        ...CC
      })
    }
    const yC = .125;

    function iC(CC, DC) {
      const lC = {};
      if (CC.color !== AC.h.color && (lC.color = (0, AC.k)(CC.color)), CC.opacity !== AC.h.opacity && (lC.opacity = CC.opacity / 100), CC.outline !== AC.h.outline || CC.outlineColor !== AC.h.outlineColor) {
        const DC = CC.outline,
          oC = (0, AC.k)(CC.outlineColor);
        lC.textShadow = DC > 0 ? `-${DC}px 0 ${oC}, 0 ${DC}px ${oC}, ${DC}px 0 ${oC}, 0 -${DC}px ${oC}` : "none"
      }
      if (CC.size !== AC.h.size) {
        const oC = CC.size / 100;
        lC.fontSize = DC ? `calc(max(1.3rem, 18px) * ${oC})` : `calc(1.3rem * ${oC})`, lC.marginTop = `-${yC}em`, lC.transformOrigin = `50% calc(50% + ${yC}em)`
      }
      return lC
    }

    function XC(CC) {
      let {
        settings: DC,
        touch: lC,
        inPreview: oC,
        inEditor: PC,
        pressed: AC = !1,
        pressRef: KC
      } = CC;
      return (0, hC.jsx)("div", {
        className: aC()("Crosshair", {
          Touch: lC,
          CrosshairInPreview: oC,
          CrosshairInEditor: PC || oC
        }),
        ref: KC,
        style: {
          transform: QC(AC, DC.growOnClick),
          ...iC(DC, lC)
        },
        children: "+"
      })
    }

    function RC(CC, DC) {
      return CC / DC + "px"
    }

    function EC(CC, DC, lC, oC) {
      return {
        ...wC(CC, DC, lC),
        width: RC(CC.w, lC),
        height: RC(CC.h, lC),
        background: oC
      }
    }

    function xC(CC, DC, lC) {
      return {
        left: RC(CC.x, DC),
        top: RC(CC.y, DC),
        width: RC(CC.size, DC),
        height: RC(CC.size, DC),
        borderWidth: RC(CC.border, DC),
        borderColor: lC,
        background: CC.filled ? lC : void 0
      }
    }
    const nC = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function wC(CC, DC, lC) {
      const [oC, aC] = CC.arm ? nC[CC.arm] : [0, 0], PC = Math.round(DC * lC);
      return {
        left: RC(CC.x + oC * PC, lC),
        top: RC(CC.y + aC * PC, lC)
      }
    }

    function uC(CC) {
      return CC.arm ? {
        "data-arm": CC.arm,
        "data-x": CC.x,
        "data-y": CC.y
      } : {}
    }

    function jC(CC) {
      let {
        settings: DC,
        inPreview: lC,
        inEditor: oC,
        pressed: KC = !1,
        spread: vC,
        spreadRef: bC
      } = CC;
      const cC = (0, PC.useRef)(null),
        {
          box: QC,
          dpr: rC
        } = function(CC) {
          const [DC, lC] = (0, PC.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, PC.useLayoutEffect)((() => {
            const DC = CC.current;
            if (!DC) return;
            const oC = () => {
              const CC = DC.getBoundingClientRect(),
                oC = window.devicePixelRatio || 1;
              lC((DC => DC.dpr === oC && DC.box.left === CC.left && DC.box.top === CC.top && DC.box.width === CC.width && DC.box.height === CC.height ? DC : {
                box: {
                  left: CC.left,
                  top: CC.top,
                  width: CC.width,
                  height: CC.height
                },
                dpr: oC
              }))
            };
            oC();
            const aC = new ResizeObserver(oC);
            return aC.observe(DC), window.addEventListener("resize", oC), window.addEventListener("scroll", oC, !0), () => {
              aC.disconnect(), window.removeEventListener("resize", oC), window.removeEventListener("scroll", oC, !0)
            }
          }), [CC]), DC
        }(cC),
        yC = (0, PC.useRef)(rC);
      yC.current = rC;
      const iC = LC(DC, rC, KC && DC.growOnClick ? kC : 1),
        XC = function(CC, DC, lC) {
          const oC = Math.round((CC.left + CC.width / 2) * lC - DC / 2),
            aC = Math.round((CC.top + CC.height / 2) * lC - DC / 2);
          return {
            x: oC / lC - CC.left,
            y: aC / lC - CC.top
          }
        }(QC, iC.cell, rC),
        RC = (0, AC.k)(DC.color),
        nC = (0, AC.k)(DC.outlineColor),
        jC = (0, PC.useRef)(0);
      (0, PC.useLayoutEffect)((() => {
        if (bC) return bC.current = CC => {
          var DC;
          jC.current = CC, null === (DC = cC.current) || void 0 === DC || DC.querySelectorAll("[data-arm]").forEach((DC => {
            Object.assign(DC.style, wC(function(CC) {
              return {
                x: Number(CC.dataset.x),
                y: Number(CC.dataset.y),
                arm: CC.dataset.arm
              }
            }(DC), CC, yC.current))
          }))
        }, () => {
          bC.current = null
        }
      }), [bC]);
      const SC = null !== vC && void 0 !== vC ? vC : jC.current;
      return (0, hC.jsx)("div", {
        ref: cC,
        className: aC()("CrosshairShapes", {
          CrosshairInPreview: lC,
          CrosshairInEditor: oC || lC,
          CrosshairSpreads: void 0 !== bC
        }),
        children: (0, hC.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: XC.x,
            top: XC.y,
            opacity: DC.opacity / 100
          },
          children: (0, hC.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [iC.ringOutline && (0, hC.jsx)("div", {
              className: "CrosshairRing",
              style: xC(iC.ringOutline, rC, nC)
            }), iC.outlines.map(((CC, DC) => (0, hC.jsx)("div", {
              className: "CrosshairPart",
              ...uC(CC),
              style: EC(CC, SC, rC, nC)
            }, `o${DC}`))), iC.ring && (0, hC.jsx)("div", {
              className: "CrosshairRing",
              style: xC(iC.ring, rC, RC)
            }), iC.fills.map(((CC, DC) => (0, hC.jsx)("div", {
              className: "CrosshairPart",
              ...uC(CC),
              style: EC(CC, SC, rC, RC)
            }, `f${DC}`)))]
          })
        })
      })
    }
  },
  35788: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => bC,
      h: () => yC,
      i: () => rC
    });
    var oC = lC(35775);
    const aC = "XH1-",
      PC = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      AC = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      KC = ["color", "outlineColor"],
      LC = 1 + 3 * KC.length + AC.length + 1,
      vC = Math.ceil(8 * LC / Math.log2(62)),
      bC = aC.length + vC;

    function cC(CC) {
      let DC = 90;
      for (const lC of CC) DC = 31 * DC + lC & 255;
      return DC
    }
    const hC = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      kC = BigInt(hC.length);

    function QC(CC, DC) {
      let lC = 0n;
      for (const aC of CC) {
        const CC = hC.indexOf(aC);
        if (CC < 0) return null;
        lC = lC * kC + BigInt(CC)
      }
      if (lC >> BigInt(8 * DC) !== 0n) return null;
      const oC = [];
      for (let aC = 0; aC < DC; aC++) oC.unshift(Number(0xffn & lC)), lC >>= 8n;
      return oC
    }

    function rC(CC) {
      let DC = "shapes" === CC.style ? 1 : 0;
      PC.forEach(((lC, oC) => {
        CC[lC] && (DC |= 1 << oC + 1)
      }));
      const lC = [DC];
      for (const aC of KC) {
        const DC = (0, oC.j)(aC, CC[aC]);
        lC.push(DC >> 16 & 255, DC >> 8 & 255, 255 & DC)
      }
      for (const aC of AC) {
        const {
          min: DC,
          step: PC
        } = oC.e[aC];
        lC.push(Math.round(((0, oC.j)(aC, CC[aC]) - DC) / PC))
      }
      return lC.push(cC(lC)), aC + function(CC, DC) {
        let lC = 0n;
        for (const aC of CC) lC = lC << 8n | BigInt(aC);
        let oC = "";
        for (let aC = 0; aC < DC; aC++) oC = hC[Number(lC % kC)] + oC, lC /= kC;
        return oC
      }(lC, vC)
    }

    function yC(CC) {
      for (const DC of CC.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${vC}})`, "gi"))) {
        const CC = iC(QC(DC[1], LC));
        if (CC) return CC
      }
      return null
    }

    function iC(CC) {
      if (!CC || CC.length !== LC || cC(CC.slice(0, -1)) !== CC[CC.length - 1]) return null;
      const DC = CC[0],
        lC = {
          ...oC.h,
          style: 1 & DC ? "shapes" : "classic"
        };
      PC.forEach(((CC, oC) => {
        lC[CC] = 0 !== (DC & 1 << oC + 1)
      }));
      let aC = 1;
      for (const oC of KC) lC[oC] = CC[aC] << 16 | CC[aC + 1] << 8 | CC[aC + 2], aC += 3;
      for (const PC of AC) {
        const {
          min: DC,
          step: AC
        } = oC.e[PC];
        lC[PC] = (0, oC.j)(PC, DC + CC[aC] * AC), aC++
      }
      return lC
    }
  },
  35775: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC,
      h: () => aC,
      j: () => PC,
      k: () => vC,
      n: () => LC,
      r: () => bC,
      u: () => KC,
      v: () => AC
    });
    const oC = {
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
      aC = Object.freeze({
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

    function PC(CC, DC) {
      var lC;
      const {
        min: PC,
        max: AC,
        step: KC
      } = oC[CC];
      if (!Number.isFinite(DC)) return aC[CC];
      const LC = (null !== (lC = String(KC).split(".")[1]) && void 0 !== lC ? lC : "").length,
        vC = Number((Math.round(DC / KC) * KC).toFixed(LC));
      return Math.min(AC, Math.max(PC, vC))
    }

    function AC(CC, DC, lC) {
      const oC = "number" === typeof lC ? PC(DC, lC) : lC;
      return {
        ...CC,
        [DC]: oC
      }
    }

    function KC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(aC).every((oC => lC.includes(oC) || CC[oC] === DC[oC]))
    }

    function LC(CC) {
      return KC(CC, aC)
    }

    function vC(CC) {
      return `#${CC.toString(16).padStart(6,"0")}`
    }

    function bC(CC) {
      const DC = /^#?([0-9a-f]{6})$/i.exec(CC.trim());
      return DC ? parseInt(DC[1], 16) : null
    }
  },
  35797: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => cC,
      h: () => hC
    });
    var oC = lC(81),
      aC = lC(46),
      PC = lC(35788),
      AC = lC(35775);
    const KC = "crosshairCode";
    let LC = null;
    const vC = new Set;

    function bC() {
      if (null === LC) {
        var CC;
        const DC = aC.i.getItem(KC);
        LC = null !== (CC = "string" === typeof DC ? (0, PC.h)(DC) : null) && void 0 !== CC ? CC : AC.h
      }
      return LC
    }

    function cC(CC) {
      LC = CC, (0, AC.n)(CC) ? aC.i.removeItem(KC) : aC.i.setItem(KC, (0, PC.i)(CC));
      for (const DC of vC) DC()
    }

    function hC() {
      const [CC, DC] = (0, oC.useState)(bC);
      return (0, oC.useEffect)((() => {
        const CC = () => {
          DC(bC())
        };
        return CC(), lC = CC, vC.add(lC), () => {
          vC.delete(lC)
        };
        var lC
      }), []), CC
    }
  },
  35860: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC,
      f: () => AC,
      h: () => PC
    });
    var oC = lC(81);
    const aC = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(CC) {
        var DC;
        return null !== (DC = this.inFlight.get(CC)) && void 0 !== DC ? DC : 0
      }
      setInFlight(CC, DC) {
        this.getInFlight(CC) !== DC && (this.inFlight.set(CC, DC), this.notify())
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      getLanding(CC) {
        var DC, lC;
        return null !== (DC = null === (lC = this.landings.get(CC)) || void 0 === lC ? void 0 : lC.at(-1)) && void 0 !== DC ? DC : null
      }
      hasLanding(CC, DC) {
        var lC, oC;
        return null !== (lC = null === (oC = this.landings.get(CC)) || void 0 === oC ? void 0 : oC.includes(DC)) && void 0 !== lC && lC
      }
      addLanding(CC, DC) {
        var lC;
        const oC = null !== (lC = this.landings.get(CC)) && void 0 !== lC ? lC : [];
        return this.landings.set(CC, [...oC, DC]), this.notify(), () => {
          this.landings.set(CC, this.landings.get(CC).filter((CC => CC !== DC))), this.notify()
        }
      }
      notify() {
        for (const CC of this.listeners) CC()
      }
    };

    function PC(CC, DC) {
      const [lC, PC] = (0, oC.useState)((() => aC.getInFlight(CC)));
      return (0, oC.useLayoutEffect)((() => {
        const DC = () => {
          PC(aC.getInFlight(CC))
        };
        return DC(), aC.subscribe(DC)
      }), [CC]), Math.max(0, DC - lC)
    }

    function AC(CC, DC) {
      let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, oC.useLayoutEffect)((() => {
        if (lC) return aC.addLanding(CC, DC.current)
      }), [CC, DC, lC])
    }
  },
  35934: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC,
      g: () => PC
    });
    var oC = lC(10340);
    let aC = {
      open: async () => {
        throw new Error(oC.d.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function PC(CC) {
      aC = CC
    }

    function AC() {
      return aC
    }
  },
  10340: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC,
      h: () => vC,
      k: () => bC,
      n: () => LC
    });
    var oC = lC(29);
    const aC = 1500,
      PC = 1e3,
      AC = {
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
      KC = new Set(Object.values(AC).filter((CC => "Error" === CC.type)).map((CC => CC.text)));

    function LC(CC) {
      return CC instanceof Error && KC.has(CC.message) ? CC.message : void 0
    }

    function vC(CC) {
      oC.h.zb("hideBottomMessage", CC.text)
    }

    function bC(CC) {
      var DC;
      const lC = null !== (DC = CC.timeoutMs) && void 0 !== DC ? DC : "Error" === CC.type ? aC : PC;
      oC.h.zb("showBottomMessage", {
        message: CC.text,
        timeoutLength: lC,
        type: CC.type
      })
    }
  },
  35772: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => PC,
      d: () => aC
    });
    var oC = lC(22);

    function aC(CC, DC) {
      return CC && !DC
    }

    function PC() {
      return aC(oC.e.get("isTouchScreen"), oC.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  5817: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => AC,
      f: () => PC,
      g: () => aC
    });
    let oC = null;

    function aC(CC) {
      oC = CC
    }

    function PC() {
      return oC
    }

    function AC(CC) {
      return "bloxd" === CC.site && !CC.isMobileApp && !CC.isTouchScreen
    }
  },
  35741: (CC, DC, lC) => {
    function oC(CC, DC) {
      return CC && !DC
    }
    lC.d(DC, {
      e: () => oC
    })
  },
  35755: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC
    });
    var oC = lC(1458);

    function aC() {
      var CC, DC;
      return null !== (CC = null === (DC = screen.orientation) || void 0 === DC ? void 0 : DC.type) && void 0 !== CC ? CC : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const PC = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && aC() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = aC(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, oC.sr)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const CC of this.resizers) CC()
          }
        }), 1e3)
      }
      heldSizer(CC) {
        let DC = !1;
        return () => {
          if (DC && this.isHeld()) return null;
          const lC = CC();
          return DC ||= null !== lC, lC
        }
      }
      onRelease(CC) {
        return this.resizers.add(CC), () => {
          this.resizers.delete(CC)
        }
      }
    }
  },
  35702: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => XC,
      d: () => vC,
      e: () => rC,
      g: () => QC
    });
    var oC = lC(191),
      aC = lC(1404),
      PC = lC(1321),
      AC = lC(1237),
      KC = lC(2002);
    const LC = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function vC(CC) {
      return LC[CC]
    }

    function bC(CC) {
      return (0, KC.d)(CC) ? "outdated" : CC instanceof oC.e ? 429 === CC.httpCode ? "busy" : "server" : "offline"
    }

    function cC(CC, DC, lC) {
      return (0, AC.postJsonWithMetricsCookiesAndJsonResponse)(`${PC.clientSideServerUrls.indexUrl}${DC}`, lC, {
        retries: 3
      }, CC.getMetricsCookies()).catch((CC => (console.error("Bad response from the server when trying to change name:", DC, CC), {
        outcome: "failed",
        failure: bC(CC)
      })))
    }

    function hC(CC) {
      return "outcome" in CC && "failed" === CC.outcome
    }

    function kC(CC) {
      return console.error("Error when trying to get with new name from DB", CC), {
        outcome: "refused",
        message: CC
      }
    }
    async function QC(CC) {
      const DC = await cC(CC, "/index/name/random", {});
      return hC(DC) ? DC : "err" in DC ? kC(DC.err) : (CC.setPlayerName(DC.name), {
        outcome: "changed",
        name: DC.name
      })
    }
    async function rC(CC, DC) {
      const lC = await cC(CC, "/index/name/update", {
        name: DC
      });
      return hC(lC) ? lC : "err" in lC ? kC(lC.err) : lC.nameExists ? {
        outcome: "taken"
      } : (CC.setPlayerName(DC), {
        outcome: "changed",
        name: DC
      })
    }

    function yC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const oC = 1 === DC ? 1 : 10 ** (DC - 1),
        PC = String(oC + Math.floor(lC() * (10 ** DC - oC)));
      return `${CC.slice(0,aC.j-DC)}${PC}`
    }
    const iC = [1, 2, 3, 4];
    async function XC(CC, DC) {
      const lC = await rC(CC, DC);
      if ("taken" !== lC.outcome) return lC;
      for (const oC of iC) {
        const lC = yC(DC, oC),
          aC = await rC(CC, lC);
        if ("taken" !== aC.outcome) return aC
      }
      return {
        outcome: "taken"
      }
    }
  },
  35759: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => KC,
      e: () => LC
    });
    var oC = lC(22);
    const aC = 24,
      PC = "farNametags",
      AC = 1e5;

    function KC() {
      var CC;
      return null === (CC = oC.e.get("showDistantNametags")) || void 0 === CC || CC
    }

    function LC() {
      var CC;
      return null !== (CC = function() {
        const CC = new URLSearchParams(window.location.search).get(PC),
          DC = null === CC || "" === CC ? NaN : Number(CC);
        return Number.isFinite(DC) && DC >= 0 ? Math.min(DC, AC) : null
      }()) && void 0 !== CC ? CC : KC() ? 0 : aC
    }
  },
  35877: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC,
      f: () => cC,
      j: () => bC
    });
    const oC = .01,
      aC = .08,
      PC = .01,
      AC = 5,
      KC = 100,
      LC = 40,
      vC = 800;

    function bC(CC, DC, lC) {
      return {
        ...CC,
        alpha: CC.alpha - DC * oC,
        beta: Math.min(Math.PI - PC, Math.max(PC, CC.beta - lC * oC))
      }
    }

    function cC(CC) {
      const {
        canvas: DC
      } = CC;
      let lC = null;
      const oC = CC => {
          var oC;
          lC = {
            pointer: CC.pointerId,
            x: CC.clientX,
            y: CC.clientY
          }, null === (oC = DC.setPointerCapture) || void 0 === oC || oC.call(DC, CC.pointerId)
        },
        PC = DC => {
          var oC;
          const aC = CC.orbit;
          if ((null === (oC = lC) || void 0 === oC ? void 0 : oC.pointer) !== DC.pointerId || null === aC) return;
          const PC = DC.clientX - lC.x,
            AC = DC.clientY - lC.y;
          lC = {
            ...lC,
            x: DC.clientX,
            y: DC.clientY
          }, CC.setOrbit({
            ...bC(aC, PC, AC),
            radius: aC.radius
          })
        },
        cC = CC => {
          var DC;
          (null === (DC = lC) || void 0 === DC ? void 0 : DC.pointer) === CC.pointerId && (lC = null)
        },
        hC = DC => {
          const lC = CC.orbit;
          if (null === lC) return;
          DC.preventDefault();
          const oC = DC.deltaY * (DC.deltaMode === WheelEvent.DOM_DELTA_LINE ? LC : DC.deltaMode === WheelEvent.DOM_DELTA_PAGE ? vC : 1),
            PC = Math.min(KC, Math.max(AC, lC.radius + oC * aC));
          CC.setOrbit({
            ...lC,
            radius: PC
          })
        };
      return DC.style.touchAction = "none", DC.addEventListener("pointerdown", oC), DC.addEventListener("pointermove", PC), DC.addEventListener("pointerup", cC), DC.addEventListener("pointercancel", cC), DC.addEventListener("wheel", hC, {
        passive: !1
      }), () => {
        DC.removeEventListener("pointerdown", oC), DC.removeEventListener("pointermove", PC), DC.removeEventListener("pointerup", cC), DC.removeEventListener("pointercancel", cC), DC.removeEventListener("wheel", hC)
      }
    }
  },
  35763: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => vC,
      d: () => cC,
      e: () => bC
    });
    var oC = lC(299),
      aC = lC(125),
      PC = lC(152),
      AC = lC(146),
      KC = lC(723);
    const LC = new Set(["mali_bifrost"]);

    function vC() {
      if (KC.e) return;
      const CC = (0, aC.pageOperatingSystem)();
      if ("android" !== CC && "windows" !== CC || (0, KC.c)("webgl_default")) return;
      if ("windows" === CC) return CC => "qualcomm" === (0, aC.normaliseGpuVendor)((0, AC.c)(CC).vendor);
      const DC = (0, PC.p)(),
        lC = null === DC ? (0, oC.p)() : (0, oC.j)(DC.vendor, DC.renderer);
      return null !== lC && LC.has(lC) ? CC => (0, oC.m)((0, AC.c)(CC).vendor, lC) : void 0
    }

    function bC(CC, DC) {
      return CC ? () => !0 : DC()
    }
    async function cC(CC) {
      try {
        const DC = bC(CC, vC),
          lC = navigator.gpu;
        if (void 0 === DC || void 0 === lC) return !1;
        const oC = await (0, AC.m)(lC, {
          seed: !1,
          compatibility: DC
        });
        return "string" !== typeof oC && oC.compatibility && !(0, AC.h)(oC.adapter)
      } catch (DC) {
        return console.error("WebGPU compatibility-mode adapter request failed.", DC), !1
      }
    }
  },
  35868: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC,
      f: () => AC
    });
    const oC = [{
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

    function aC(CC) {
      let DC, lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof CC) {
        if (!Number.isFinite(CC)) return "0";
        if (Math.abs(CC) < 100) {
          const DC = CC < 0 ? "-" : "",
            lC = Math.abs(CC);
          return lC >= 10 ? `${DC}${lC.toFixed(1).replace(/\.0$/,"")}` : `${DC}${lC.toFixed(2).replace(/\.?0+$/,"")}`
        }
        DC = BigInt(Math.floor(CC))
      } else DC = CC;
      const aC = DC < 0n ? -DC : DC,
        PC = DC < 0n ? "-" : "",
        AC = aC.toString();
      if (AC.length <= lC) return `${PC}${AC}`;
      const KC = 3 * Math.floor((AC.length - 1) / 3);
      if (KC < 3) return `${PC}${AC}`;
      if (KC > 3 * oC.length) {
        const CC = AC[0],
          DC = AC.slice(1, 3).replace(/0+$/, "");
        return `${PC}${DC?`${CC}.${DC}`:CC}e${AC.length-1}`
      }
      const {
        threshold: LC,
        suffix: vC
      } = oC[oC.length - KC / 3], bC = aC / LC, cC = Number(1000n * (aC % LC) / LC), hC = Number(bC) + cC / 1e3;
      let kC;
      return kC = hC >= 100 ? Math.floor(hC).toString() : hC >= 10 ? hC.toFixed(1).replace(/\.0$/, "") : hC.toFixed(2).replace(/\.?0+$/, ""), `${PC}${kC}${vC}`
    }
    const PC = oC.map((CC => {
      let {
        threshold: DC,
        suffix: lC
      } = CC;
      return {
        threshold: Number(DC),
        suffix: lC
      }
    })).filter((CC => {
      let {
        threshold: DC
      } = CC;
      return Number.isFinite(DC)
    }));

    function AC(CC) {
      const DC = Math.abs(CC),
        lC = CC < 0 ? "-" : "";
      for (const {
          threshold: oC,
          suffix: aC
        }
        of PC)
        if (DC >= oC) {
          const CC = DC / oC;
          if (CC >= 1e3) return `${lC}${DC.toExponential(2).replace("e+","e")}`;
          let PC;
          return PC = CC >= 100 ? Math.floor(CC).toString() : CC >= 10 ? CC.toFixed(1).replace(/\.0$/, "") : CC.toFixed(2).replace(/\.?0+$/, ""), `${lC}${PC}${aC}`
        } return `${lC}${DC}`
    }
  },
  35833: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => bC,
      f: () => hC,
      h: () => cC,
      l: () => AC,
      p: () => vC,
      s: () => LC
    });
    var oC = lC(382);
    const aC = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      PC = {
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

    function AC(CC) {
      var DC;
      return null !== (DC = PC[CC]) && void 0 !== DC ? DC : {
        translationKey: ""
      }
    }
    const KC = {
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

    function LC(CC) {
      return aC.includes(CC)
    }

    function vC(CC) {
      var DC;
      return !0 === (null === CC || void 0 === CC || null === (DC = CC.customAttributes) || void 0 === DC ? void 0 : DC.cannotEnchant)
    }

    function bC(CC, DC) {
      const {
        max: lC
      } = KC[CC].at(-1);
      return DC <= lC
    }

    function cC(CC) {
      const DC = Math.sin(CC / 80),
        lC = CC => {
          if (CC <= 0) return 0;
          if (CC > 1) return 1;
          let DC = 0;
          const lC = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let oC = 0; oC < lC.length; oC++) {
            DC += (oC % 2 === 0 ? 1 : -1) * lC[oC] * Math.pow(CC, 2 + oC) / (2 + oC)
          }
          return 72 * DC
        },
        oC = .3 - .78 * DC,
        aC = .5 - .78 * DC,
        PC = .6 - .7 * DC,
        AC = .8 - .6 * DC;
      let KC = lC(oC),
        LC = lC(aC) - KC,
        vC = lC(PC) - LC - KC,
        bC = lC(AC) - vC - LC - KC;
      oC < .041 && (LC /= 1 - KC, vC /= 1 - KC, bC /= 1 - KC, KC = 0), aC < .041 && (KC /= 1 - LC, vC /= 1 - LC, bC /= 1 - LC, LC = 0), PC < .041 && (KC /= 1 - vC, LC /= 1 - vC, bC /= 1 - vC, vC = 0), AC < .041 && (KC /= 1 - bC, LC /= 1 - bC, vC /= 1 - bC, bC = 0);
      return {
        commonProb: KC,
        uncommonProb: LC,
        rareProb: vC,
        epicProb: bC,
        legendaryProb: 1 - (bC + vC + LC + KC)
      }
    }

    function hC(CC, DC) {
      const {
        min: lC,
        max: aC
      } = KC[CC][DC], PC = oC.d.sampleUniformIntDistribution(lC, aC, "includeMax");
      return {
        ...cC(PC),
        level: PC
      }
    }
  },
  35814: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC,
      i: () => aC,
      l: () => KC,
      o: () => PC,
      r: () => AC
    });
    const oC = 4194304,
      aC = 16777216,
      PC = 25,
      AC = 4096,
      KC = 8192
  },
  35807: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC,
      g: () => LC,
      h: () => aC,
      j: () => KC,
      k: () => AC,
      n: () => bC,
      o: () => vC,
      q: () => cC
    });
    var oC = lC(35814);
    const aC = "/v1/part",
      PC = "/v1/finish",
      AC = "/v1/release",
      KC = "/v1/relay",
      LC = oC.e,
      vC = 6e4,
      bC = 15e3;

    function cC(CC) {
      return Math.ceil(CC / 16384 * 1e3)
    }
  },
  35784: () => {},
  35911: () => {},
  14301: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAaUlEQVR4AWyOQQ6AIAwECwGNr/HkYzz4Hy9+WEkq01BDDCRDy3ZbGo9rU2c/V+1Bj9JOeW7RokaTBO0zpDxJXmYJKXjdohlwOqbWi4YaJFIgcYEIaGAT+JvHCDNQ8El9ziQz/BdzE00vAAAA//+cTXaSAAAABklEQVQDAHI9N5g1NM74AAAAAElFTkSuQmCC"
  },
  15510: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAGBJREFUGJVNjjEOxEAIA+dW22Rpk2+nSndPZFtMewU6FBdIjJHx536+ABARUl7XCbjvyV9mJqX7BtY6RkS0t9bRc0op5ZuaGTAqtPZCpfG+AqSs8FFlulh7s6j7rh9d9wclFjd0V4Z2HAAAAABJRU5ErkJggg=="
  },
  16995: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAbUlEQVR4nESOSwqAMAxEow0pive/gIcTBBdSsZh+NG20DlnkM8MLhnXuzHSnAwBaI8LIV2RXOiIkaGfMKfXGyByZparbyQZpGNUV/KaHGrWowZKVgSx8Qr8vzdXgAkYFCIn9mZP7E8pQ1Q9fzAMAAP//PTNTFgAAAAZJREFUAwAk1D9dXrbJngAAAABJRU5ErkJggg=="
  },
  17508: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAE1JREFUGJVNjsEOwDAIQp/GZv3/j+xx5zVbsh0wZFxEImCsc88RRwHsB5OaI8SA636hjwosNXSUWuRTphxp5iahHX+pozQs+Yt0rU1SPg0CIfgDMgomAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);