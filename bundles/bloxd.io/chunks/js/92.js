export const id = 92;
export const ids = [92, 220, 221];
export const modules = {
  35363: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      EverythingMenu: () => Jc
    });
    var fX = CX(58),
      aX = CX(1189),
      nX = CX.n(aX),
      AX = CX(1275),
      oX = CX(1482),
      iX = CX(2298),
      LX = CX(1590),
      cX = CX(1200),
      dX = CX(1373);

    function hX(XX) {
      let {
        items: RX,
        link: CX,
        onClick: fX,
        selectedItemId: aX,
        className: hX,
        padStartsOnTab: PX = !0
      } = XX;
      const {
        t: GX
      } = (0, AX.E)(), NX = (0, cX.i)(), eX = [];
      for (const nX of RX) {
        var bX;
        const XX = eX[eX.length - 1];
        var QX;
        if (XX && XX.title === (null !== (bX = nX.section) && void 0 !== bX ? bX : null)) XX.items.push(nX);
        else eX.push({
          title: null !== (QX = nX.section) && void 0 !== QX ? QX : null,
          items: [nX]
        })
      }
      return (0, dX.jsxs)("div", {
        className: nX()("MenuSideBarBody", hX),
        "data-pad-tabs": "2",
        children: [eX.map(((XX, RX) => {
          var CX;
          return (0, dX.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [XX.title && (0, dX.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: GX(XX.title)
            }), XX.items.map((XX => {
              var RX;
              const CX = !!XX.iconElement || !!XX.faIcon;
              return (0, dX.jsxs)("div", {
                "data-pad-tab": !0,
                "data-pad-selected": aX === XX.id ? "true" : void 0,
                "data-pad-default-focus": PX && aX === XX.id || void 0,
                className: nX()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: aX === XX.id
                }),
                onClick: () => {
                  fX(XX.id)
                },
                children: [CX && (0, dX.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (RX = XX.iconElement) && void 0 !== RX ? RX : (0, dX.jsx)(oX.c, {
                    name: XX.faIcon
                  })
                }), (!NX || !CX) && (0, dX.jsx)("div", {
                  children: GX(XX.title)
                }), XX.redDot && (0, dX.jsx)(iX.d, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, XX.id)
            }))]
          }, null !== (CX = XX.title) && void 0 !== CX ? CX : RX)
        })), CX && (0, dX.jsxs)("div", {
          ...(0, LX.X)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: CX.onClick,
          children: [(0, dX.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, dX.jsx)(oX.c, {
              name: CX.faIcon
            })
          }), (0, dX.jsx)("div", {
            children: GX(CX.title)
          }), (0, dX.jsx)(oX.c, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var PX = CX(3059),
      GX = CX(1213),
      NX = CX(3460),
      eX = CX(4334),
      bX = CX(104),
      QX = CX(2140),
      TX = CX(3219),
      uX = CX(3221),
      jX = CX(1860),
      SX = CX(1479),
      zX = CX(5869),
      WX = CX(23),
      ZX = CX(35369);

    function JX(XX) {
      let {
        setApplySettingsCallback: RX
      } = XX;
      const {
        clientEscMenuOptions: CX
      } = (0, WX.n)(["clientEscMenuOptions"]), [aX, nX] = (0, fX.useState)(!1), [AX, oX] = (0, fX.useState)(!1), [iX, cX] = (0, fX.useState)(6400), [hX, PX] = (0, fX.useState)(3600), [GX, NX] = (0, fX.useState)(!1), [eX, bX] = (0, fX.useState)(!1);

      function QX(XX) {
        const RX = "screenshot" === XX ? oX : nX;
        RX(!0);
        const CX = GX ? "normals" : eX ? "depth" : null;
        ZX.devTools.downloadScene(XX, {
          width: iX,
          height: hX,
          colouring: CX
        }).catch((XX => {
          console.error("Couldn't download the scene", XX)
        })).finally((() => {
          RX(!1)
        }))
      }
      return (0, dX.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, dX.jsx)(zX.e, {
          label: "Disable Ambient Occlusion",
          checked: CX.disableAmbientOcclusion,
          onClick: XX => {
            WX.d.setClientEscMenuOptions({
              disableAmbientOcclusion: XX
            }), RX((() => zX.l))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), ZX.devTools.supports("ambientLight") && (0, dX.jsx)(zX.k, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: CX.ambientLightIntensity,
          onChange: XX => {
            ZX.devTools.setAmbientLightIntensity(XX).then((() => {
              WX.d.setClientEscMenuOptions({
                ambientLightIntensity: XX
              })
            })).catch((XX => {
              console.error("Couldn't set the ambient light", XX)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), ZX.devTools.supports("weaponRaycasts") && (0, dX.jsx)(zX.e, {
          label: "Show Weapon Raycasts",
          checked: CX.showWeaponRaycasts,
          onClick: XX => {
            WX.d.setClientEscMenuOptions({
              showWeaponRaycasts: XX
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), ZX.devTools.supports("sceneDownload") && (0, dX.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, dX.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, dX.jsx)(zX.e, {
              label: "Apply normal-based coloring",
              checked: GX,
              onClick: XX => {
                NX(XX), XX && bX(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, dX.jsx)(zX.e, {
              label: "Apply depth-based coloring",
              checked: eX,
              onClick: XX => {
                bX(XX), XX && NX(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, dX.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, dX.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, dX.jsx)(jX.c, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (XX, RX) => {
                  const CX = parseInt(XX) || 6400;
                  cX(CX)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: iX.toString()
              }), (0, dX.jsx)("span", {
                children: "X"
              }), (0, dX.jsx)(jX.c, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (XX, RX) => {
                  const CX = parseInt(XX) || 3600;
                  PX(CX)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: hX.toString()
              })]
            }), (0, dX.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, dX.jsxs)(LX.d, {
                onClick: () => {
                  QX("screenshot")
                },
                disabled: AX,
                children: [AX && (0, dX.jsx)(SX.c, {}), "Download Screenshot"]
              }), (0, dX.jsxs)(LX.d, {
                onClick: () => {
                  QX("glb")
                },
                disabled: aX,
                children: [aX && (0, dX.jsx)(SX.c, {}), "Download GLB"]
              })]
            })]
          }), (0, dX.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var pX = CX(148),
      BX = CX(1216),
      VX = CX(35377),
      MX = CX(4140),
      UX = CX(1665),
      FX = CX(1348),
      xX = CX(1323),
      yX = CX(2264),
      kX = CX(1649),
      mX = CX(395),
      vX = CX(658),
      KX = CX(3326),
      qX = CX(3333);
    const lX = "store:retiredRankEnds";

    function YX(XX) {
      let {
        until: RX,
        className: CX
      } = XX;
      const {
        t: fX,
        selectedLanguage: aX
      } = (0, AX.E)(), nX = new Date(RX).toLocaleDateString((0, AX.p)(aX.code, lX), {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      return (0, dX.jsx)("span", {
        className: CX,
        children: fX(lX, {
          date: nX
        })
      })
    }
    var DX = CX(3228),
      IX = CX(4164),
      wX = CX(4159),
      HX = CX(219),
      sX = CX(1812),
      OX = CX(1335),
      gX = CX(4175);

    function EX(XX, RX, CX) {
      const fX = vX.q[(0, vX.n)(vX.q, RX)],
        aX = void 0 === fX ? void 0 : (0, HX.d)(XX.entitlements, fX.entitlementId);
      return void 0 === aX || null === aX.expiresAt || (0, wX.e)(aX) <= CX ? null : aX.willRenew && null === aX.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(aX.expiresAt, CX)
      } : {
        renews: !1,
        at: (0, wX.e)(aX)
      }
    }
    var tX = CX(4151),
      rX = CX(4153);
    const XR = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function RR(XX) {
      return XX instanceof IX.d && "storeUnavailable" === XX.code ? (console.warn("Billing: the store didn't take a subscription change:", XX), "store:subscriptionStoreUnavailable") : XX instanceof IX.d && "subscriptionActionUnavailable" === XX.code ? (console.warn("Billing: a subscription action billing no longer offers:", XX), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", XX), "store:subscriptionChangeFailed")
    }
    async function CR() {
      try {
        var XX;
        const {
          offering: RX
        } = await (0, rX.getBillingClient)().getOfferings((0, KX.j)(vX.g.id).placementId);
        return null !== (XX = null === RX || void 0 === RX ? void 0 : RX.packages.find(tX.isPricedPackage)) && void 0 !== XX ? XX : null
      } catch (RX) {
        return console.warn("Billing: loading the rank plan's price failed:", RX), null
      }
    }

    function fR(XX) {
      const {
        userContext: RX
      } = (0, GX.e)(), {
        superRankInfo: CX
      } = RX, aX = (0, DX.usePurchasesAllowed)(), nX = (0, mX.Wc)(CX), AX = XX && aX && (nX || RX.ranksMayChange), [oX, iX] = (0, fX.useState)(null), [LX, cX] = (0, fX.useState)(!1), [dX, hX] = (0, fX.useState)(!1), [PX, NX] = (0, fX.useState)(null);
      (0, fX.useEffect)((() => {
        if (!AX) return;
        let XX = !1;
        const CX = () => {
          Promise.all([(0, rX.getBillingClient)().getSubscriptions(), CR()]).then((CX => {
            let [fX, aX] = CX;
            XX || (iX({
              for: RX,
              answer: fX,
              pkg: aX
            }), cX(!1))
          }), (RX => {
            console.error("Billing: loading the player's subscriptions failed:", RX), XX || cX(!0)
          }))
        };
        CX();
        const fX = sX.e.addRefetchListener("billing", CX);
        return () => {
          XX = !0, fX()
        }
      }), [AX, RX]);
      const eX = AX && nX && null !== oX && oX.for === RX ? function(XX, RX, CX, fX) {
        var aX;
        const {
          customerInfo: nX,
          actions: AX
        } = XX, oX = vX.q[(0, vX.n)(vX.q, RX)], iX = void 0 === oX ? void 0 : (0, HX.d)(nX.entitlements, oX.entitlementId), LX = EX(nX, RX, fX);
        if (void 0 === iX || null === LX) return null;
        const cX = Object.entries(nX.subscriptions).find((XX => {
          let [, RX] = XX;
          return RX.productId === iX.productId && RX.store === iX.store && !(0, wX.k)(RX.status)
        }));
        if (void 0 === cX) return null;
        const [dX, hX] = cX, PX = (null === CX || void 0 === CX ? void 0 : CX.productId) === hX.productId && hX.store === (0, DX.getBillingStore)();
        return {
          key: dX,
          tierId: RX,
          info: hX,
          actions: null !== (aX = (0, HX.d)(AX, dX)) && void 0 !== aX ? aX : XR,
          date: LX,
          pkg: PX ? CX : null
        }
      }(oX.answer, CX.tier, oX.pkg, Date.now()) : null;
      return {
        subscription: eX,
        loadFailed: AX && nX && LX,
        busy: dX,
        errorKey: PX,
        change: async function(XX) {
          if (null === eX || dX) return;
          hX(!0), NX(null);
          const CX = (0, rX.getBillingClient)();
          try {
            const fX = await ("cancel" === XX ? CX.cancelSubscription(eX.key) : CX.resumeSubscription(eX.key));
            iX({
              for: RX,
              answer: fX,
              pkg: eX.pkg
            }), (0, gX.e)()
          } catch (fX) {
            NX(RR(fX))
          } finally {
            hX(!1)
          }
        },
        openManagePage: async function() {
          if (null === eX || dX) return;
          const XX = window.open("", "_blank");
          hX(!0), NX(null);
          try {
            const RX = await (0, rX.getBillingClient)().subscriptionManagementUrl(eX.key, OX.d.get().getCurrentLanguageCode());
            null === XX ? window.open(RX, "_blank", "noopener") : (XX.opener = null, XX.location.href = RX)
          } catch (RX) {
            null === XX || void 0 === XX || XX.close(), NX(RR(RX))
          } finally {
            hX(!1)
          }
        }
      }
    }
    var aR = CX(1503),
      nR = CX(4200);

    function AR(XX, RX) {
      return new Date(XX).toLocaleDateString(RX, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function oR(XX) {
      let {
        showing: RX,
        className: CX
      } = XX;
      const {
        t: fX,
        selectedLanguage: aX
      } = (0, AX.E)(), {
        subscription: iX,
        loadFailed: cX,
        busy: hX,
        errorKey: PX,
        change: GX,
        openManagePage: NX
      } = fR(RX);
      if (cX) return (0, dX.jsx)("div", {
        className: nX()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", CX),
        children: fX("store:subscriptionLoadFailed")
      });
      if (null === iX) return null;
      const {
        date: eX,
        info: bX,
        actions: QX,
        pkg: TX
      } = iX, uX = eX.renews ? "store:renewsOn" : "store:endsOn", jX = AR(eX.at, (0, AX.p)(aX.code, uX)), SX = fX((0, KX.j)(iX.tierId).nameKey), zX = null !== bX.billingIssueDetectedAt;
      return (0, dX.jsxs)("div", {
        className: nX()("RankSubscriptionManage", CX),
        children: [(0, dX.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [fX(uX, {
            date: jX
          }), eX.renews && null !== TX && (0, DX.subscriptionsSold)() && (0, dX.jsxs)(dX.Fragment, {
            children: [" \xb7 ", fX("store:pricePerMonth", {
              price: (0, nR.f)(TX)
            })]
          })]
        }), zX && (0, dX.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, dX.jsx)(oX.c, {
            name: "triangle-exclamation"
          }), " ", fX("store:paymentFailing", {
            rank: SX
          })]
        }), (0, dX.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [QX.manage && (0, dX.jsx)(LX.h, {
            disabled: hX,
            onClick: () => {
              NX()
            },
            children: fX(zX ? "store:updatePayment" : "payments:manageSubscription")
          }), QX.resume && (0, dX.jsx)(LX.d, {
            loading: hX,
            onClick: () => {
              GX("resume")
            },
            children: fX("store:resumeSubscription")
          }), QX.cancel && (0, dX.jsx)(LX.I, {
            loading: hX,
            onClick: () => {
              (async function(XX, RX, CX) {
                const fX = Date.now() >= XX.info.currentPeriodEnd;
                return !0 === await aR.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: fX ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: RX
                    },
                    subtitle: {
                      rank: RX,
                      date: CX
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              })(iX, SX, AR(bX.currentPeriodEnd, (0, AX.p)(aX.code, "store:cancelKeepsUntil"))).then((XX => {
                XX && GX("cancel")
              }))
            },
            children: fX("store:cancelSubscription")
          })]
        }), null !== PX && (0, dX.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: fX(PX)
        })]
      })
    }
    var iR = CX(3224),
      LR = CX(3784),
      cR = CX(1837);
    async function dR() {
      try {
        return function(XX) {
          const RX = new Map;
          for (const {
              store: CX,
              status: fX,
              autoRenewStatus: aX,
              managementUrl: nX
            }
            of Object.values(XX.subscriptions)) !(0, wX.g)(CX) || (0, wX.k)(fX) || "willNotRenew" === aX || RX.has(CX) || RX.set(CX, null !== nX && void 0 !== nX ? nX : wX.n[CX]);
          return Array.from(RX, (XX => {
            let [RX, CX] = XX;
            return {
              store: RX,
              managementUrl: CX
            }
          }))
        }(await (0, cR.j)((0, rX.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (XX) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", XX), null
      }
    }

    function hR(XX) {
      const {
        t: RX,
        selectedLanguage: CX
      } = (0, AX.E)(), {
        userContext: aX
      } = (0, GX.e)(), {
        superRankInfo: nX
      } = aX, oX = (0, DX.usePurchasesAllowed)(), iX = XX && ((0, mX.Wc)(nX) || aX.ranksMayChange) && oX, {
        accountId: LX,
        data: cX
      } = (0, LR.j)(gX.d, iX);
      if ((0, fX.useEffect)((() => {
          if (iX) return gX.d.watchAccount(), sX.e.addRefetchListener("billing", (XX => {
            "reconnected" === XX ? gX.d.refreshAfterReconnect() : gX.d.refresh()
          }))
        }), [iX]), !iX || !(0, mX.Wc)(nX) || null === cX || LX !== aX.whamm) return null;
      const dX = EX(cX, nX.tier, Date.now());
      if (null === dX) return null;
      const hX = dX.renews ? "store:renewsOn" : "store:endsOn",
        PX = (0, AX.f)(CX.code, hX, dX.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        NX = (0, DX.getBillingStore)(),
        eX = null !== NX && (0, wX.g)(NX) ? function(XX, RX) {
          var CX;
          const fX = Object.values(XX.subscriptions).find((XX => XX.store === RX && !(0, wX.k)(XX.status)));
          return void 0 === fX ? null : null !== (CX = fX.managementUrl) && void 0 !== CX ? CX : wX.n[RX]
        }(cX, NX) : null;
      return {
        text: RX(hX, {
          date: PX
        }),
        manageUrl: eX
      }
    }
    var PR = CX(1517),
      GR = CX(1303),
      NR = CX(5623),
      eR = CX(1619),
      bR = CX(4886),
      QR = CX(3417);

    function TR(XX) {
      let {
        showing: RX
      } = XX;
      const {
        t: CX
      } = (0, AX.E)(), {
        data: fX,
        failed: aX
      } = (0, LR.j)(bR.f, RX);
      return 0 === (null === fX || void 0 === fX ? void 0 : fX.length) || null === fX && !aX ? null : (0, dX.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, dX.jsx)("div", {
          className: "AccountSettingsLabel",
          children: CX("paymentHistory:title")
        }), null === fX && aX && (0, dX.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: CX("paymentHistory:loadFailed")
        }), null !== fX && (0, dX.jsx)("ul", {
          className: "PaymentHistoryList",
          children: fX.map((XX => (0, dX.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, dX.jsx)(QR.d, {
              entry: XX
            }), (0, dX.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, dX.jsx)("div", {
                children: (0, QR.g)(CX, XX)
              }), (0, dX.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(XX.at).toLocaleDateString(), "number" === typeof XX.orderId && ` \xb7 ${CX("paymentHistory:order",{orderId:XX.orderId})}`]
              })]
            })]
          }, (0, bR.e)(XX))))
        })]
      })
    }
    var uR = CX(3232),
      jR = CX(2348);

    function SR() {
      (0, jR.c)({
        titleKey: "payments:logInToRestore"
      })
    }

    function zR(XX) {
      let {
        status: RX
      } = XX;
      switch (RX) {
        case "restored":
          return (0, gX.e)(), {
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

    function WR() {
      const XX = (0, rX.usePageBillingClient)(),
        {
          userContext: RX
        } = (0, GX.e)(),
        [CX, aX] = (0, fX.useState)(!1),
        [nX, AX] = (0, fX.useState)(null);
      return {
        restoring: CX,
        notice: nX,
        restore: () => {
          RX.isLoggedIn() ? (aX(!0), AX(null), XX.restorePurchases().then(zR, (XX => XX instanceof IX.d && "loginRequired" === XX.code ? (SR(), null) : function(XX) {
            return XX instanceof IX.d && "storeBusy" === XX.code ? {
              key: "payments:storeBusy",
              failed: !0
            } : (console.error("Billing: restoring purchases failed:", XX), (0, gX.e)(), {
              key: "payments:restoreFailed",
              failed: !0
            })
          }(XX))).then(AX).finally((() => {
            aX(!1)
          }))) : SR()
        }
      }
    }

    function ZR(XX) {
      let {
        restoring: RX,
        notice: CX,
        restore: aX
      } = XX;
      const {
        t: oX
      } = (0, AX.E)(), iX = (0, DX.usePurchasesAllowed)(), cX = (0, DX.getBillingStore)(), hX = (0, fX.useRef)(null);
      return (0, fX.useEffect)((() => {
        var XX;
        null === (XX = hX.current) || void 0 === XX || XX.scrollIntoView({
          block: "nearest"
        })
      }), [CX]), iX && (0, uR.d)(cX) ? (0, dX.jsxs)("div", {
        className: "AccountSettingsRestorePurchases",
        children: [(0, dX.jsx)(LX.h, {
          className: "AccountSettingsRestorePurchasesButton",
          loading: RX,
          onClick: aX,
          children: oX("payments:restorePurchases")
        }), null !== CX && (0, dX.jsx)("div", {
          ref: hX,
          className: nX()("AccountSettingsRestorePurchasesNotice SmallTextBold", {
            AccountSettingsRestorePurchasesFailed: CX.failed
          }),
          children: oX(CX.key)
        })]
      }) : null
    }
    var JR = CX(2105),
      pR = CX(1332),
      BR = CX(1288),
      VR = CX(1445),
      MR = CX(381),
      UR = CX(3587);
    const FR = {
      appStore: {
        name: "App Store",
        ...MR.gc.appStore
      },
      googlePlay: {
        name: "Google Play",
        ...MR.gc.googlePlay
      },
      discord: {
        name: "Discord",
        ...MR.gc.discord
      }
    };

    function xR(XX) {
      let {
        warning: RX,
        subscriptions: CX
      } = XX;
      const {
        t: fX
      } = (0, AX.E)();
      return null !== CX && 0 === CX.length ? (0, dX.jsx)(dX.Fragment, {
        children: fX(RX)
      }) : (0, dX.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [fX(RX), null === CX && (0, dX.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: fX("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== CX && (0, dX.jsxs)(dX.Fragment, {
          children: [(0, dX.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: fX("auth:deleteAccountStoreSubscriptions")
          }), (0, dX.jsx)(UR.b, {
            className: "DeleteAccountSubtitleLinks",
            links: CX.map((XX => {
              let {
                store: RX,
                managementUrl: CX
              } = XX;
              return {
                ...FR[RX],
                url: CX
              }
            }))
          })]
        })]
      })
    }
    var yR = CX(5379);

    function kR(XX) {
      let {
        showing: RX
      } = XX;
      const {
        userContext: CX,
        isUserContextUpdating: aX
      } = (0, GX.e)(), {
        t: nX
      } = (0, AX.E)(), [oX, iX] = (0, fX.useState)(!1), [cX, hX] = (0, fX.useState)(null), PX = (0, fX.useRef)(RX);
      (0, fX.useEffect)((() => (PX.current = RX, () => {
        PX.current = !1
      })), [RX]);
      const NX = aX || oX;
      return (0, dX.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, dX.jsxs)(LX.I, {
          onClick: async function() {
            if (!oX) {
              iX(!0);
              try {
                const XX = await async function() {
                  const [XX, RX] = await Promise.all([(0, JR.b)(CX.availableUserContextTypes) ? dR() : [], vR(CX)]);
                  if (!PX.current) return pR.d.ok();
                  const fX = (0, FX.d)(CX.getPlayerName(), !bX.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await aR.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: fX
                        }
                      },
                      subtitle: (0, dX.jsx)(xR, {
                        warning: mR(CX.isLoggedIn(), RX),
                        subscriptions: XX
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: RX ? nX("auth:deleteAccountTypedConfirm", {
                        playerName: fX
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return pR.d.ok();
                  const aX = await (0, BX.postJsonWithMetricsCookiesAndJsonResponse)(`${BR.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: WX.d.get("gameState")
                  }, {
                    retries: 3
                  }, CX.getMetricsCookies());
                  if (aX.error) return pR.d.error(aX.error);
                  (0, pX.isDiscordClient)() && (await VR.i.discordActivity()).exit("User deleted their account");
                  return yR.d.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), (0, BX.forgetStoredGuestAccount)(CX.whamm), (0, BX.forceGlobalSignOut)(!0), pR.d.ok()
                }(), RX = XX.isError() ? XX.asError().message : null;
                hX(RX)
              } catch (XX) {
                console.error("Failed to delete account:", XX), hX(nX("auth:genericDeleteAccountError"))
              }
              iX(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: NX,
          children: [NX && (0, dX.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, dX.jsx)(SX.c, {})
          }), nX("auth:deleteAccount")]
        }), cX && (0, dX.jsx)("div", {
          className: "DeleteAccountError",
          children: cX
        })]
      })
    }

    function mR(XX, RX) {
      return (0, pX.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : XX ? "auth:deleteAccountLossWarning" : RX ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function vR(XX) {
      try {
        const {
          accountCreatedAt: RX
        } = await (0, cR.j)(kX.b.getPlayerProfile(XX, {
          lowerCaseName: XX.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== RX && Date.now() - RX >= 7 * mX.k
      } catch (RX) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", RX), !0
      }
    }
    var KR = CX(4825),
      qR = CX(4839),
      lR = CX(4833);

    function YR(XX) {
      let {
        showing: RX
      } = XX;
      const {
        t: CX
      } = (0, AX.E)(), {
        data: fX,
        failed: aX
      } = (0, LR.j)(KR.d, RX), nX = null === fX ? null : (0, KR.e)(fX);
      return (0, dX.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, dX.jsx)("div", {
          className: "AccountSettingsLabel",
          children: CX("settingsMenu:blockedAndIgnoredPlayers")
        }), null === nX && !aX && (0, dX.jsx)(SX.c, {}), null === nX && aX && (0, dX.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [CX("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, dX.jsx)(LX.d, {
            className: "SmallTextLight",
            onClick: () => {
              KR.d.refresh()
            },
            children: CX("general:tryAgain")
          })]
        }), 0 === (null === nX || void 0 === nX ? void 0 : nX.length) && (0, dX.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: CX("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== nX && nX.length > 0 && (0, dX.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: nX.map((XX => {
            let {
              name: RX,
              exclusion: fX
            } = XX;
            const aX = lR.f[fX];
            return (0, dX.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, dX.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: RX
              }), (0, dX.jsx)(LX.h, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, qR.e)(aX, RX, {
                    chatMessage: null
                  })
                },
                children: CX(lR.i[aX].text)
              })]
            }, RX)
          }))
        })]
      })
    }
    const DR = (0, fX.memo)((function(XX) {
      var RX, CX;
      let {
        showing: aX,
        inGame: iX
      } = XX;
      const {
        t: cX,
        selectedLanguage: hX
      } = (0, AX.E)(), {
        hideSocialLocationFrom: NX
      } = (0, WX.n)(["hideSocialLocationFrom"]), eX = (0, DX.usePurchasesAllowed)(), QX = WR(), TX = (0, PX.b)(), {
        userContext: uX,
        isUserContextUpdating: ZX
      } = (0, GX.e)(), [JX, lX] = (0, fX.useState)(null !== (RX = uX.getPlayerName()) && void 0 !== RX ? RX : ""), [IX, wX] = (0, fX.useState)(null), {
        purchasing: HX,
        outcome: sX,
        purchase: OX
      } = (0, MX.e)("/super-rank-welcome"), gX = (0, mX.zc)((0, AX.p)(hX.code, "general:timeLeft"), uX.superRankInfo), EX = null === (CX = hR(aX)) || void 0 === CX ? void 0 : CX.text, tX = Date.now(), rX = (0, qX.g)(tX), XR = (0, KX.t)(tX), RR = (0, qX.e)(tX), CR = (0, KX.j)(rX.id), fR = RR && (0, dX.jsxs)(LX.n, {
        className: "AccountSettingsSuperRankProlong",
        onClick: () => {
          (0, iR.p)({
            mode: "gift",
            source: "accountSettings",
            openItem: "superRank"
          })
        },
        children: [(0, dX.jsx)(oX.c, {
          name: "bolt"
        }), cX(CR.giftKey)]
      }), aR = (0, KX.g)(uX.getPlayerRanks(), tX), nR = (0, KX.m)(uX.superRankInfo, tX), AR = rX.id !== vX.r.id, LR = AR && !aR && (0, mX.Wc)(uX.superRankInfo) ? uX.superRankInfo : null, cR = gX ? cX("general:timeLeft", {
        time: gX
      }) : !(AR && eX) && EX, [dR, bR] = (0, fX.useState)(!1), [QR, uR] = (0, fX.useState)(!1), jR = (0, fX.useRef)(null), SR = (0, fX.useRef)(null), zR = (0, yX.i)({
        showProgressUpdateMessage: !0,
        enabled: !0
      }), JR = null === zR, pR = null !== zR && void 0 !== zR ? zR : [], BR = uX !== BX.NULL_USER_CONTEXT && !uX.isLoggedIn(), VR = BR && 0 !== (null === zR || void 0 === zR ? void 0 : zR.length), [MR, UR] = (0, fX.useState)([]), [FR, xR] = (0, fX.useState)(!1), yR = uX.playerHasRank("youtuber"), mR = (0, fX.useCallback)((() => kX.b.getPlayerProfile(uX, {
        lowerCaseName: uX.getPlayerName().toLowerCase()
      }).then((XX => {
        UR(XX.socialLinks)
      })).catch((XX => {
        console.error("Failed to refresh social links", XX)
      }))), [uX]);

      function vR(XX) {
        XX !== JX && ((0, FX.n)(XX) ? (XX = (0, FX.r)(XX), wX(cX("homePage:nameCharacters"))) : wX(null), jR.current && (jR.current.value = XX), lX(XX))
      }
      return (0, fX.useEffect)((() => (!0 === aX ? (clearInterval(SR.current), SR.current = setInterval(TX, 1e3)) : clearInterval(SR.current), () => {
        clearInterval(SR.current)
      })), [aX, TX]), (0, fX.useEffect)((() => {
        var XX;
        lX(null !== (XX = uX.getPlayerName()) && void 0 !== XX ? XX : "")
      }), [uX]), (0, fX.useEffect)((() => {
        if (!aX || !yR || ZX) return;
        let XX = !1;
        return xR(!0), UR([]), kX.b.getPlayerProfile(uX, {
          lowerCaseName: uX.getPlayerName().toLowerCase()
        }).then((RX => {
          XX || UR(RX.socialLinks)
        })).catch((XX => {
          console.error("Failed to load social links", XX)
        })).finally((() => {
          XX || xR(!1)
        })), () => {
          XX = !0
        }
      }), [aX, yR, ZX, uX]), (0, dX.jsxs)("div", {
        className: nX()("SettingsMenuRightInner AccountSettings", {
          AccountSettingsLocked: iX
        }),
        children: [iX && (0, dX.jsx)("div", {
          className: "AccountSettingsInGameWarning",
          children: cX("settingsMenu:accountSettingsInGameWarning")
        }), (0, dX.jsxs)("div", {
          className: "SettingBox SetAccountNameDiv SmallTextLight",
          children: [(0, dX.jsxs)("div", {
            className: "AccountSettingsLabel AccountSettingsNameLabel",
            children: [cX("homePage:discordNamePopupTitle"), (0, dX.jsxs)(UX.LinkPreserveSearch, {
              className: "AccountSettingsViewProfile",
              to: (0, xX.i)({
                name: uX.getPlayerName()
              }),
              onClick: () => {
                WX.d.set({
                  openEverythingMenuName: null
                })
              },
              children: [(0, dX.jsx)(oX.c, {
                name: "arrow-up-right-from-square"
              }), " ", cX("profileCard:viewProfile")]
            })]
          }), (0, dX.jsxs)("div", {
            className: "EnterAccNameDivWrapper",
            "data-pad-initial-area": !0,
            children: [(0, dX.jsxs)("div", {
              className: "EnterAccNameInputRow",
              children: [bX.featureFlags.canChangeName && (0, dX.jsx)(jX.c, {
                className: "EnterName",
                placeholderText: cX("homePage:enterName"),
                maxLength: FX.j,
                defaultValue: JX,
                onValueChange: XX => {
                  vR(XX)
                },
                forcedText: dR || !bX.featureFlags.canChangeName ? JX : null,
                blurOnEnter: !0,
                domRef: jR
              }), (0, dX.jsx)(LX.d, {
                className: "ChooseRandomNameButton",
                onClick: () => {
                  vR((0, FX.h)())
                },
                children: (0, dX.jsx)(oX.c, {
                  name: "dice",
                  className: "ChooseRandomNameIcon"
                })
              }), !bX.featureFlags.canChangeName && (0, dX.jsx)("div", {
                className: "EnterName NoInput",
                children: (0, FX.d)(JX, !bX.featureFlags.canSeeRealPlayerNames)
              })]
            }), (0, dX.jsx)(LX.d, {
              className: "ChooseNameButton",
              disabled: dR || JX === uX.getPlayerName(),
              onClick: () => {
                JX.length < FX.m ? wX(cX("homePage:changeNameMinLengthError", {
                  length: FX.m
                })) : JX.length > FX.j ? wX(cX("homePage:changeNameMaxLengthError", {
                  length: FX.j
                })) : (bR(!0), wX(null), (0, VX.i)(uX, JX).then((XX => {
                  bR(!1), "taken" === XX.outcome ? wX(cX("homePage:nameTaken")) : "refused" === XX.outcome ? wX(XX.message) : "failed" === XX.outcome && wX(cX((0, VX.f)(XX.failure)))
                })))
              },
              children: cX("general:choose")
            })]
          }), IX && (0, dX.jsx)("div", {
            className: "ChooseAccNameError",
            children: IX
          })]
        }), (0, dX.jsx)(zX.e, {
          label: (() => {
            if ((0, GR.n)(NX)) {
              const XX = (0, AX.p)(hX.code, "general:timeLeft"),
                RX = (0, mX.qb)(XX, Date.now(), NX + GR.j);
              return `${cX("settingsMenu:hideSocialLocation")} (${cX("general:timeLeft",{time:RX})})`
            }
            return cX("settingsMenu:hideSocialLocation")
          })(),
          onClick: () => {
            const XX = !(0, GR.n)(NX);
            (0, eR.reportAnalyticsClick)({
              id: "social.hide_location",
              value: XX ? "on" : "off"
            }), uR(!0), kX.b.setHideSocialLocation(uX, XX).then((() => {
              WX.d.set({
                hideSocialLocationFrom: XX ? Date.now() : null
              })
            })).finally((() => {
              uR(!1)
            }))
          },
          checked: (0, GR.n)(NX),
          disabled: QR
        }), yR && (0, dX.jsxs)("div", {
          className: "SettingBox AccountSettingsSocialLinks",
          children: [(0, dX.jsx)("div", {
            className: "AccountSettingsLabel",
            children: cX("settingsMenu:socialLinks")
          }), FR && (0, dX.jsx)(SX.c, {}), !FR && (0, dX.jsx)(NR.c, {
            socialLinks: MR,
            editable: !0,
            userContext: uX,
            onLinksUpdated: mR
          })]
        }), (0, dX.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dX.jsx)("div", {
            className: "AccountSettingsLabel",
            children: cX(VR ? "auth:loginOrSwitchAccount" : "auth:login")
          }), JR && (0, dX.jsx)(SX.c, {}), !JR && 0 === pR.length && (0, dX.jsx)("div", {
            className: "NoLoginOptions",
            children: cX("auth:noLoginOptions")
          }), !JR && pR.length > 0 && "crazygames" !== pX.siteUsed && (0, dX.jsx)("div", {
            className: "AccountSettingsLoginButtons",
            children: pR
          }), !JR && pR.length > 0 && "crazygames" === pX.siteUsed && (0, dX.jsxs)("div", {
            className: "AccountSettingsLoginButtons",
            children: [pR[0], pR.length > 1 && (0, dX.jsxs)(dX.Fragment, {
              children: [(0, dX.jsxs)("div", {
                className: "LegacyLoginOptionsHeader",
                children: [(0, dX.jsx)("span", {
                  className: "LegacyLoginOptionsTitle",
                  children: cX("auth:legacyLoginOptions")
                }), (0, dX.jsx)(PR.c, {
                  className: "LegacyLoginOptionsInfoIcon",
                  hoverInfo: cX("auth:legacyLoginOptionsInfo")
                })]
              }), (0, dX.jsx)("div", {
                className: "LegacyAccountSettingsLoginButtons",
                children: pR.slice(1)
              })]
            })]
          }), bX.featureFlags.useLogin && (null !== uX.loggedInInfo || uX.isLoggedIn()) && (0, dX.jsxs)(dX.Fragment, {
            children: [(0, dX.jsx)("div", {
              className: "AccountSettingsLoginDivider"
            }), (0, dX.jsxs)(LX.I, {
              onClick: () => {
                (0, BX.forceGlobalSignOut)()
              },
              className: "AccountSettingsSignedInButton",
              children: [(0, dX.jsx)(oX.c, {
                name: "right-from-bracket"
              }), cX("auth:signOut")]
            })]
          })]
        }), null !== LR && (0, dX.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, dX.jsx)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: (0, dX.jsx)(KX.f, {
              tierId: LR.tier
            })
          }), (0, dX.jsx)(oR, {
            showing: aX
          })]
        }), !aR && eX && (0, dX.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, dX.jsx)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: (0, dX.jsx)(KX.f, {
              tierId: rX.id
            })
          }), null !== nR && (0, dX.jsx)(YX, {
            className: "AccountSettingsSuperRankRetired SmallTextBold",
            until: nR
          }), (0, dX.jsxs)("div", {
            className: "AccountSettingsSuperRankProlongContainer",
            children: [(0, dX.jsxs)(LX.n, {
              className: "AccountSettingsSuperRankProlong",
              onClick: () => {
                (0, iR.p)({
                  mode: "self",
                  source: "accountSettings",
                  openItem: "superRank"
                })
              },
              children: [(0, dX.jsx)(oX.c, {
                name: "bolt"
              }), cX(null !== nR ? "store:upgradeToHyperRank" : CR.getKey)]
            }), fR]
          }), (0, dX.jsx)(ZR, {
            ...QX
          })]
        }), aR && (0, dX.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, dX.jsxs)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: [(0, dX.jsx)(KX.f, {
              tierId: rX.id
            }), cR && (0, dX.jsxs)("div", {
              className: "AccountSettingsSuperRankTimeLeft",
              children: ["(", cR, ")"]
            })]
          }), AR && (0, dX.jsx)(oR, {
            showing: aX
          }), eX && RR && (0, dX.jsxs)("div", {
            className: "AccountSettingsSuperRankProlongContainer",
            children: [!(0, mX.Wc)(uX.superRankInfo) && (0, dX.jsxs)(LX.n, {
              className: "AccountSettingsSuperRankProlong",
              loading: HX,
              onClick: () => {
                OX(XR.id, null)
              },
              children: [(0, dX.jsx)(oX.c, {
                name: "bolt"
              }), cX("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
                days: XR.product.days,
                price: XR.price
              })]
            }), fR]
          }), sX && (0, dX.jsx)("div", {
            className: "AccountSettingsSuperRankProlongError SmallTextBold",
            children: cX(sX.translationKey)
          }), (0, dX.jsx)(ZR, {
            ...QX
          })]
        }), (0, dX.jsx)(TR, {
          showing: aX
        }), bX.featureFlags.useSocialFeatures && (0, dX.jsx)(YR, {
          showing: aX
        }), (0, dX.jsxs)("div", {
          className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
          children: [(0, dX.jsxs)("div", {
            className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
            children: [(0, dX.jsx)("div", {
              className: "AccountSettingsDeleteAccountButtonTitle",
              children: cX(IR(BR, VR))
            }), (0, pX.isDiscordClient)() && (0, dX.jsx)("div", {
              className: "AccountSettingsDeleteAccountButtonTitle",
              children: cX("auth:discordActivityKickWarning")
            }), (0, dX.jsx)(kR, {
              showing: aX
            })]
          }), (0, dX.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: cX(BR ? "auth:deleteGuestAccountWarning" : "auth:deleteAccountLossWarning")
          })]
        })]
      })
    }));

    function IR(XX, RX) {
      return XX ? RX ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountWarning" : "auth:deleteAccountButtonTitle"
    }
    var wR = CX(35380),
      HR = CX(4354),
      sR = CX(1573),
      OR = CX(2188),
      gR = CX(10075),
      ER = CX(35385);

    function tR() {
      const {
        t: XX
      } = (0, AX.E)();
      return (0, OR.h)("localPlayerAlive") ? (0, dX.jsx)(gR.e, {
        icon: "camera-alt",
        title: XX("screenshotMode:title"),
        sub: XX("screenshotMode:entrySub"),
        onClick: ER.h
      }) : null
    }
    var rR = CX(35404);
    const XC = (0, fX.memo)((function(XX) {
        let {
          inGame: RX
        } = XX;
        const {
          t: CX,
          selectedLanguage: fX
        } = (0, AX.E)(), {
          clientEscMenuOptions: aX,
          showDebugOverlay: nX,
          isTouchScreen: oX
        } = (0, WX.n)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), iX = (0, NX.k)("hideCoordinates");
        let LX = "settingsMenu:showCoordinates",
          cX = "settingsMenu:showChunkCoordinates";

        function hX(XX) {
          const RX = new Intl.DisplayNames([XX], {
            type: "language"
          }).of(XX);
          return RX.charAt(0).toUpperCase() + RX.slice(1)
        }
        return iX && (LX = "settingsMenu:showCoordinatesHidden", cX = "settingsMenu:showChunkCoordinatesHidden"), (0, dX.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [RX && bX.featureFlags.canUseInviteLinks && (0, dX.jsxs)("div", {
            className: "SettingBox",
            children: [(0, dX.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: CX("settingsMenu:inviteLink")
            }), (0, dX.jsx)(wR.i, {})]
          }), (0, dX.jsxs)("div", {
            className: "SettingBox",
            children: [(0, dX.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: CX("settingsMenu:language")
            }), (0, dX.jsx)(HR.d, {
              options: Object.entries(AX.j).map((XX => {
                let [RX, CX] = XX;
                return {
                  label: (0, dX.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, dX.jsx)("img", {
                      src: CX.flagImg,
                      alt: "flag"
                    }), (0, dX.jsxs)("span", {
                      children: [hX(RX), " ", (0, dX.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", RX, ")"]
                      })]
                    })]
                  }),
                  value: RX
                }
              })),
              value: fX.code,
              onChange: XX => {
                OX.d.get().setCurrentLanguage(XX.value)
              }
            })]
          }), RX && oX && (0, rR.c)() && (0, dX.jsx)(tR, {}), !(0, bX.isMobileApp)() && (0, sR.h)() && bX.featureFlags.useForceRotateForceFullscreenOverlay && (0, dX.jsx)(zX.e, {
            label: CX("settingsMenu:disableFullscreenMode"),
            checked: aX.disableFullscreen,
            onClick: XX => {
              WX.d.setClientEscMenuOptions({
                disableFullscreen: XX
              })
            }
          }), (0, dX.jsx)(zX.e, {
            label: CX(LX),
            checked: aX.showCoordinates,
            onClick: XX => {
              WX.d.setClientEscMenuOptions({
                showCoordinates: XX
              })
            },
            disabled: iX
          }), (0, dX.jsx)(zX.e, {
            label: CX(cX),
            checked: aX.showChunkCoordinates,
            onClick: XX => {
              WX.d.setClientEscMenuOptions({
                showChunkCoordinates: XX
              })
            },
            disabled: iX
          }), (0, dX.jsx)(zX.e, {
            label: CX("settingsMenu:showFps"),
            checked: aX.showFPS,
            onClick: XX => {
              WX.d.setClientEscMenuOptions({
                showFPS: XX
              })
            }
          }), (0, dX.jsx)(zX.e, {
            label: CX("settingsMenu:disableBunnyHopping"),
            checked: aX.disableBunnyHopping,
            onClick: XX => {
              WX.d.setClientEscMenuOptions({
                disableBunnyHopping: XX
              })
            }
          }), (0, VR.B)() && (0, dX.jsx)(zX.e, {
            label: CX("settingsMenu:showChat"),
            checked: aX.showChat,
            onClick: XX => {
              WX.d.setClientEscMenuOptions({
                showChat: XX
              })
            }
          }), (0, dX.jsx)(zX.e, {
            label: CX("settingsMenu:showDebugOverlay"),
            checked: nX,
            onClick: XX => {
              WX.d.set({
                showDebugOverlay: XX
              })
            }
          }), bX.featureFlags.useSocialFeatures && (0, dX.jsx)(zX.e, {
            label: CX("settingsMenu:showFriendOnlineToasts"),
            checked: aX.showFriendOnlineToasts,
            onClick: XX => {
              WX.d.setClientEscMenuOptions({
                showFriendOnlineToasts: XX
              })
            }
          }), (0, dX.jsx)(zX.e, {
            label: CX("settingsMenu:showNewItemIndicator"),
            checked: aX.showNewItemIndicator,
            onClick: XX => {
              WX.d.setClientEscMenuOptions({
                showNewItemIndicator: XX
              })
            }
          }), (0, dX.jsx)(zX.e, {
            label: CX("settingsMenu:showTeamSymbols"),
            checked: aX.showTeamSymbols,
            onClick: XX => {
              WX.d.setClientEscMenuOptions({
                showTeamSymbols: XX
              })
            },
            circleInfoText: CX("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      RC = (0, fX.memo)((function() {
        const {
          t: XX
        } = (0, AX.E)(), {
          soundVolume: RX,
          musicVolume: CX,
          clientEscMenuOptions: fX
        } = (0, WX.n)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, dX.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, dX.jsx)(zX.k, {
            name: XX("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: CX,
            onChange: XX => {
              WX.d.set({
                musicVolume: Math.round(100 * XX) / 100
              })
            },
            format: XX => XX.toFixed(2)
          }), (0, dX.jsx)(zX.k, {
            name: XX("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: RX,
            onChange: XX => {
              WX.d.set({
                soundVolume: Math.round(100 * XX) / 100
              })
            },
            format: XX => XX.toFixed(2)
          }), (0, dX.jsx)(zX.e, {
            label: XX("settingsMenu:showSoundDirections"),
            checked: fX.showSoundDirections,
            onClick: XX => {
              WX.d.setClientEscMenuOptions({
                showSoundDirections: XX
              })
            },
            circleInfoText: XX("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var CC = CX(785),
      fC = CX(1585),
      aC = CX(3414),
      nC = CX(3406),
      AC = CX(4731);
    const oC = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function iC() {
      const {
        t: XX
      } = (0, AX.E)(), RX = (0, AC.b)(), {
        mobilePushNotificationsCanAsk: CX
      } = (0, WX.n)(["mobilePushNotificationsCanAsk"]), [aX, nX] = (0, fX.useState)(null), [oX, iX] = (0, fX.useState)(!1), [cX, hX] = (0, fX.useState)(null), [PX, GX] = (0, fX.useState)(!1), NX = (0, fX.useCallback)((() => {
        (0, aC.b)().then((XX => {
          RX.current && (nX(XX), iX(!1))
        })).catch((XX => {
          console.error("Failed to load push notification targets:", XX), RX.current && iX(!0)
        }))
      }), [RX]), eX = (0, fX.useCallback)((() => {
        (0, nC.f)().then((XX => {
          RX.current && hX((() => XX))
        }))
      }), [RX]);
      (0, fX.useEffect)((() => {
        NX()
      }), [NX]), (0, fX.useEffect)((() => {
        eX()
      }), [eX, CX]), (0, fC.c)(aC.f, NX);
      const bX = null === aX ? [] : Object.keys(oC).filter((XX => aX[XX] > 0));
      return (0, dX.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, dX.jsx)("div", {
          className: "SliderText",
          children: XX("notificationSettings:pushNotifications")
        }), null === aX && oX && (0, dX.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: XX("notificationSettings:pushTargetsLoadFailed")
        }), null !== aX && 0 === bX.length && (0, dX.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: XX("notificationSettings:pushTargetsNone")
        }), bX.length > 0 && (0, dX.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: bX.map((RX => {
            var CX;
            return (0, dX.jsx)("li", {
              children: XX(oC[RX], {
                count: null !== (CX = null === aX || void 0 === aX ? void 0 : aX[RX]) && void 0 !== CX ? CX : 0
              })
            }, RX)
          }))
        }), null !== cX && (0, dX.jsx)(LX.d, {
          className: "PushNotificationSettingsButton",
          loading: PX,
          onClick: () => {
            GX(!0), cX().catch((XX => {
              console.error("Failed to turn on push notifications:", XX)
            })).finally((() => {
              RX.current && (GX(!1), eX())
            }))
          },
          children: XX("notificationSettings:pushTurnOn")
        })]
      })
    }
    var LC = CX(3628),
      cC = CX(3396),
      dC = CX(2070),
      hC = CX(34);
    async function PC() {
      return "dailyDropReminderAsked_" + (await BX.userContextManager.getCurrentUserContext()).whamm
    }

    function GC(XX) {
      return async function(XX) {
        if (XX.remindersOn || (0, WX.f)(WX.d.get("gameState"))) return null;
        const RX = await PC();
        if (null !== hC.k.getItem(RX)) return null;
        const [CX, fX] = await Promise.all([(0, nC.f)().catch((XX => (console.error("Couldn't tell whether this device can take push notifications:", XX), null))), NC()]);
        if (null === CX && !fX) return null;
        if (null !== CX && ((0, cC.e)() || (0, nC.j)())) return null;
        return {
          askedKey: RX,
          requester: CX
        }
      }(XX).catch((XX => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", XX), null)))
    }

    function NC() {
      return (0, aC.b)().then((XX => XX.app + XX.browser + XX.msnPlay > 0), (XX => (console.error("Couldn't tell where push notifications reach this account:", XX), !0)))
    }
    async function eC(XX) {
      const RX = (0, LC.r)({
          remindersOn: !0
        }),
        CX = null === XX ? Promise.resolve() : XX(),
        [fX, aX] = await Promise.allSettled([RX, CX]);
      "rejected" === fX.status && console.error("Failed to turn on Lucky Skin Block reminders:", fX.reason), "rejected" === aX.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", aX.reason), "rejected" !== fX.status && "rejected" !== aX.status || dC.j.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const bC = {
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
      QC = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function TC(XX) {
      let {
        setting: RX,
        value: CX
      } = XX;
      const {
        t: aX
      } = (0, AX.E)(), oX = (0, AC.b)(), [iX, LX] = (0, fX.useState)(null), [cX, hX] = (0, fX.useState)(!1), [PX, GX] = (0, fX.useState)(null);
      return (0, fX.useEffect)((() => {
        "remindersOn" === RX && (0, nC.f)().then((XX => {
          oX.current && GX((() => XX))
        }), (XX => {
          console.error("Couldn't tell whether this device can take push notifications:", XX)
        }))
      }), [RX, oX]), (0, dX.jsx)(zX.e, {
        className: nX()({
          DailyDropSettingFailed: cX
        }),
        label: aX(QC[RX].label),
        checked: null !== iX && void 0 !== iX ? iX : CX,
        note: cX ? aX("dailyDrop:settingFailed") : void 0,
        onClick: XX => {
          null === iX && (LX(XX), hX(!1), XX && null !== PX && PX().catch((XX => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", XX)
          })), (0, LC.n)("daily_drop.setting", `${QC[RX].reportAs}_${XX?"on":"off"}`), "remindersOn" === RX && PC().then((XX => {
            hC.k.setItem(XX, !0)
          }), (XX => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", XX)
          })), (0, LC.r)("hidden" === RX ? {
            hidden: XX
          } : {
            remindersOn: XX
          }).catch((XX => {
            console.error(`Failed to save the Lucky Skin Block's ${RX} setting:`, XX), oX.current && hX(!0)
          })).finally((() => {
            oX.current && LX(null)
          })))
        }
      })
    }
    const uC = (0, fX.memo)((function() {
      const {
        t: XX
      } = (0, AX.E)(), {
        clientEscMenuOptions: RX
      } = (0, WX.n)(["clientEscMenuOptions"]), {
        userContext: CX
      } = (0, GX.e)(), fX = CX.dailyDrop;
      return (0, dX.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [bX.featureFlags.useSocialFeatures && (0, dX.jsx)(zX.i, {
          label: XX("notificationSettings:friendRequests"),
          options: CC.d.map((RX => ({
            value: RX,
            label: XX(bC[RX].label)
          }))),
          value: RX.friendRequestNotifications,
          onChange: XX => {
            WX.d.setClientEscMenuOptions({
              friendRequestNotifications: XX
            })
          },
          circleInfoText: (0, dX.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: CC.d.map((RX => (0, dX.jsxs)("div", {
              children: [(0, dX.jsx)("b", {
                children: XX(bC[RX].label)
              }), ": ", XX(bC[RX].info)]
            }, RX)))
          })
        }), null !== fX && (0, dX.jsxs)(dX.Fragment, {
          children: [(0, dX.jsx)(TC, {
            setting: "remindersOn",
            value: fX.remindersOn
          }), (0, dX.jsx)(TC, {
            setting: "hidden",
            value: fX.hidden
          })]
        }), (0, dX.jsx)(iC, {})]
      })
    }));
    var jC = CX(5205),
      SC = CX(210),
      zC = CX(369),
      WC = CX(7642),
      ZC = CX(4694),
      JC = CX(35411),
      pC = CX(685),
      BC = CX(27);
    var VC = CX(710),
      MC = CX(5030);
    const UC = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function FC(XX) {
      return UC.has(XX) ? QX.gameBridge.lookup("pW", null) : null
    }

    function xC(XX) {
      if (!(0, pC.E)(WX.d.get("clientEscMenuOptions")[XX])) return WX.d.get("clientEscMenuOptions")[XX];
      const RX = FC(XX);
      return null !== RX ? RX[UC.get(XX)] : hC.k.getItem(XX)
    }

    function yC(XX, RX) {
      if ("useTouchControls" === XX) return void(0, MC.d)(RX);
      XX in WX.d.get("clientEscMenuOptions") && WX.d.setClientEscMenuOptions({
        [XX]: RX
      });
      const CX = FC(XX);
      null !== CX && QX.gameBridge.send("setChunkAddDistance", {
        ...CX,
        [UC.get(XX)]: RX
      }), hC.k.setItem(XX, RX)
    }
    var kC = CX(5102),
      mC = CX(35414),
      vC = CX(35421),
      KC = CX(5196),
      qC = CX(35444);

    function lC(XX) {
      var RX, aX, oX, iX;
      let {
        minChunkAddDist: LX,
        getValue: cX,
        onChange: hX,
        setApplySettingsCallback: PX
      } = XX;
      const {
        t: GX
      } = (0, AX.E)(), {
        clientEscMenuOptions: eX
      } = (0, WX.n)(["clientEscMenuOptions", "showDistantNametags"]), QX = (0, fX.useRef)(cX("showFog")), TX = (0, fX.useRef)(eX.antiAliasing), uX = (0, fX.useRef)(eX.useWebGpu), [jX, SX] = (0, fX.useState)(null), [JX, pX] = (0, fX.useState)(!1), [BX, VX] = (0, fX.useState)((() => (0, ZC.h)(bX.featureFlags.settings.canUseShaderPacks))), [MX] = (0, fX.useState)((() => WX.d.isWebGpuDefaultOff())), [UX] = (0, fX.useState)(zC.h), [FX, xX] = (0, fX.useState)(!1);
      (0, fX.useEffect)((() => {
        const XX = () => {
          xX((0, vC.s)())
        };
        return XX(), (0, vC.C)(XX)
      }), []), (0, fC.c)("appManagerUpdated|clientEscMenuOptions", (() => {
        xX((0, vC.s)())
      }));
      const [yX] = (0, fX.useState)((() => !0 === hC.k.getItem(MR.tc))), [kX] = (0, fX.useState)((() => WX.d.isWebGpuOnStored()));
      (0, fX.useEffect)((() => {
        let XX = !1;
        return (0, bX.hasUsableWebGpuAdapter)().then((async RX => {
          const CX = yX || kX,
            fX = !RX && VC.I && await (0, qC.i)(CX);
          XX || (SX(RX || fX), pX(fX))
        })), (0, ZC.n)(bX.featureFlags.settings.canUseShaderPacks) && (0, WC.f)().then((async RX => {
          const fX = null !== RX && await async function(XX) {
            const [{
              isShaderPackActive: RX
            }, {
              loadPageShaderPackCompiler: fX
            }] = await Promise.all([CX.e(160).then((() => CX(7633))), Promise.all([CX.e(91), CX.e(157), CX.e(159)]).then((() => CX(7582)))]);
            return RX(XX, await fX())
          }(RX);
          XX || VX(fX)
        })), () => {
          XX = !0
        }
      }), [yX, kX]);
      const mX = (!(BX && !yX) || !JX) && jX,
        vX = function(XX, RX, CX, fX, aX) {
          return (0, JC.c)(CX, fX) && !0 === RX ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== RX ? "settingsMenu:newWebGpu" : aX ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: XX && !1 !== RX,
            disabled: !0 !== RX
          }
        }(eX.useWebGpu, mX, BX, MX, UX),
        KX = (eX.useWebGpu || (0, JC.c)(BX, MX)) && BX && !0 === mX,
        qX = (0, NX.k)("lightingOverride"),
        lX = !(0, pC.E)(qX);
      let YX = "settingsMenu:enableLighting";
      lX && (YX = qX ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const DX = XX => {
          var RX, CX, fX;
          const aX = null !== (RX = XX.showFog) && void 0 !== RX ? RX : cX("showFog"),
            nX = null !== (CX = XX.antiAliasing) && void 0 !== CX ? CX : eX.antiAliasing,
            AX = null !== (fX = XX.useWebGpu) && void 0 !== fX ? fX : eX.useWebGpu,
            oX = !VC.I && aX !== QX.current || nX !== TX.current || AX !== uX.current;
          PX(oX ? () => zX.l : null)
        },
        IX = (0, NX.k)("fogChunkDistanceOverride"),
        wX = (0, NX.k)("fogBlockDistanceOverride"),
        HX = !(0, pC.E)(IX) || !(0, pC.E)(wX),
        sX = HX ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [OX, gX] = (0, jC.g)(LX),
        [EX, tX] = (0, KC.h)(LX),
        rX = GX("settingsMenu:chunkLoadDistanceDeviceLimit"),
        XR = EX < OX,
        RR = Math.min(null !== (RX = cX("chunkHorizAddDist")) && void 0 !== RX ? RX : LX[0], EX),
        CR = !HX && function(XX, RX) {
          return !0 === XX.showFog && XX.fogChunkDistance > RX
        }(eX, RR);
      return (0, dX.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, dX.jsx)(zX.k, {
          name: GX("settingsMenu:horizontalChunkLoadDistance"),
          min: LX[0],
          max: OX,
          selectableMax: EX,
          cappedNote: rX,
          step: 1,
          initValue: RR,
          onChange: XX => {
            !0 === cX("showFog") && XX < cX("fogChunkDistance") && hX("fogChunkDistance", XX), hX("chunkHorizAddDist", XX), BC.j.ed("updatedChunkLoadDist")
          },
          circleInfoText: GX("settingsMenu:chunkLoadDistanceInfo")
        }), (0, dX.jsx)(zX.k, {
          name: GX("settingsMenu:verticalChunkLoadDistance"),
          min: LX[1],
          max: gX,
          selectableMax: tX,
          cappedNote: XR ? void 0 : rX,
          step: 1,
          initValue: Math.min(null !== (aX = cX("chunkVertAddDist")) && void 0 !== aX ? aX : LX[1], tX),
          onChange: XX => {
            hX("chunkVertAddDist", XX), BC.j.ed("updatedChunkLoadDist")
          },
          circleInfoText: GX("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, dX.jsx)(zX.e, {
          label: GX("settingsMenu:chunkFadeIn"),
          checked: eX.chunkFadeIn,
          onClick: XX => {
            WX.d.setClientEscMenuOptions({
              chunkFadeIn: XX
            })
          },
          circleInfoText: GX("settingsMenu:chunkFadeInInfo")
        }), ZX.devTools.supports("chunkBorders") && (0, dX.jsx)(zX.e, {
          label: GX("settingsMenu:showChunkBorders"),
          checked: eX.showChunkBorders,
          onClick: XX => {
            WX.d.setClientEscMenuOptions({
              showChunkBorders: XX
            })
          },
          circleInfoText: GX("settingsMenu:showChunkBordersInfo")
        }), (0, dX.jsx)(zX.e, {
          label: GX(YX),
          checked: eX.enableLighting,
          onClick: XX => {
            WX.d.setClientEscMenuOptions({
              enableLighting: XX
            })
          },
          disabled: lX
        }), (0, dX.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, dX.jsx)(zX.e, {
            label: GX(sX),
            checked: eX.showFog,
            onClick: XX => {
              DX({
                showFog: XX
              }), WX.d.setClientEscMenuOptions({
                showFog: XX
              })
            },
            disabled: HX,
            className: nX()({
              SettingBoxWarning: CR
            })
          }), (0, dX.jsx)(zX.k, {
            name: GX("settingsMenu:fogChunkDistance"),
            min: LX[0],
            max: SC.d.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (oX = eX.fogChunkDistance) && void 0 !== oX ? oX : LX[0],
            onChange: XX => {
              WX.d.setClientEscMenuOptions({
                fogChunkDistance: XX
              }), BC.j.ed("fogChunkDistanceChanged", XX)
            },
            circleInfoText: GX("settingsMenu:fogChunkDistanceInfo"),
            disabled: HX || !1 === cX("showFog"),
            className: nX()({
              SettingBoxWarning: CR
            })
          }), CR && (0, dX.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: GX("settingsMenu:fogChunkDistanceInfo")
          })]
        }), !VC.I && (0, dX.jsx)(zX.e, {
          label: GX(KX ? "settingsMenu:disableBlockTextureAtlasUnavailableWithShaderPack" : "settingsMenu:disableBlockTextureAtlas"),
          checked: !KX && eX.disableTexAtlas,
          onClick: XX => {
            WX.d.setClientEscMenuOptions({
              disableTexAtlas: XX
            })
          },
          circleInfoText: GX("settingsMenu:disableBlockTextureAtlasInfo"),
          disabled: KX
        }), (0, dX.jsx)(zX.k, {
          name: GX("settingsMenu:fieldOfView"),
          min: 50,
          max: 160,
          step: 1,
          initValue: eX.cameraFOV,
          onChange: XX => {
            WX.d.setClientEscMenuOptions({
              cameraFOV: XX
            })
          }
        }), (0, dX.jsx)(zX.e, {
          label: GX("settingsMenu:disableViewBobbing"),
          checked: eX.disableBobbing,
          onClick: XX => {
            WX.d.setClientEscMenuOptions({
              disableBobbing: XX
            })
          },
          circleInfoText: GX("settingsMenu:disableViewBobbingInfo")
        }), (0, dX.jsx)(zX.e, {
          label: GX("settingsMenu:antiAliasing"),
          checked: eX.antiAliasing,
          onClick: XX => {
            DX({
              antiAliasing: XX
            }), (0, kC.e)("antiAliasing"), WX.d.setClientEscMenuOptions({
              antiAliasing: XX
            })
          },
          circleInfoText: GX("settingsMenu:antiAliasingInfo")
        }), (0, dX.jsx)(zX.k, {
          name: GX("settingsMenu:pixelScale"),
          min: 1,
          max: 8,
          step: 1,
          initValue: null !== (iX = eX.pixelScale) && void 0 !== iX ? iX : 1,
          onChange: XX => {
            (XX !== WX.d.get("clientEscMenuOptions").pixelScale || (0, vC.p)()) && (0, kC.e)("pixelScale"), WX.d.setClientEscMenuOptions({
              pixelScale: XX
            })
          },
          circleInfoText: GX("settingsMenu:pixelScaleInfo"),
          note: FX ? GX("settingsMenu:pixelScaleLowered") : void 0,
          format: XX => `${XX}x`
        }), (0, dX.jsx)(zX.e, {
          label: GX("settingsMenu:pixelSmoothing"),
          checked: eX.pixelSmoothing,
          onClick: XX => {
            WX.d.setClientEscMenuOptions({
              pixelSmoothing: XX
            })
          },
          circleInfoText: GX("settingsMenu:pixelSmoothingInfo")
        }), VC.I && (0, dX.jsx)(zX.e, {
          label: GX("settingsMenu:distantNametags"),
          checked: (0, mC.d)(),
          onClick: XX => {
            WX.d.set({
              showDistantNametags: XX
            })
          },
          circleInfoText: GX("settingsMenu:distantNametagsInfo")
        }), (0, dX.jsx)(zX.e, {
          label: GX(vX.translationKey),
          checked: vX.checked,
          onClick: XX => {
            DX({
              useWebGpu: XX
            }), WX.d.setClientEscMenuOptions({
              useWebGpu: XX
            })
          },
          circleInfoText: GX("settingsMenu:newWebGpuInfo"),
          disabled: vX.disabled
        })]
      })
    }
    var YC = CX(5100),
      DC = CX(10047),
      IC = CX(35451),
      wC = CX(10057),
      HC = CX(10121),
      sC = CX(35454);
    const OC = {
        color: 16777215,
        name: "white"
      },
      gC = {
        color: 0,
        name: "black"
      },
      EC = [OC, {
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
      }, gC],
      tC = [gC, OC];

    function rC(XX) {
      return `${XX} px`
    }

    function Xf(XX) {
      return `${XX}%`
    }

    function Rf(XX) {
      let {
        settings: RX,
        onChange: CX
      } = XX;
      const {
        t: fX
      } = (0, AX.E)(), aX = (XX, fX) => {
        CX((0, sC.r)(RX, XX, fX))
      }, nX = function(XX, CX) {
        let fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rC;
        const {
          min: nX,
          max: AX,
          step: oX
        } = sC.c[XX];
        return (0, dX.jsx)(zX.k, {
          name: CX,
          min: nX,
          max: AX,
          step: oX,
          initValue: RX[XX],
          format: fX,
          onChange: RX => {
            aX(XX, RX)
          }
        }, XX)
      }, oX = (XX, CX, nX) => (0, dX.jsx)(HC.d, {
        label: XX,
        value: (0, sC.l)(RX[CX]),
        swatches: nX.map((XX => {
          let {
            color: RX,
            name: CX
          } = XX;
          return {
            colour: (0, sC.l)(RX),
            label: fX(`crosshairSettings:color_${CX}`)
          }
        })),
        customLabel: fX("crosshairSettings:customColor"),
        onChange: XX => {
          const RX = (0, sC.p)(XX);
          null !== RX && aX(CX, RX)
        }
      }), iX = ["lines", "dot", "circle"].filter((XX => RX[XX])), LX = (XX, CX, fX) => (0, dX.jsx)(zX.e, {
        label: CX,
        checked: RX[XX],
        disabled: 1 === iX.length && iX[0] === XX,
        circleInfoText: fX,
        onClick: RX => {
          aX(XX, RX)
        }
      }, XX), cX = "shapes" === RX.style;
      return (0, dX.jsxs)(dX.Fragment, {
        children: [(0, dX.jsx)(zX.i, {
          label: fX("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: fX("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: fX("crosshairSettings:styleShapes")
          }],
          value: RX.style,
          onChange: XX => {
            aX("style", XX)
          }
        }), oX(fX("crosshairSettings:color"), "color", EC), nX("opacity", fX("crosshairSettings:opacity"), Xf), !cX && nX("size", fX("crosshairSettings:size"), Xf), cX && (0, dX.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [LX("lines", fX("crosshairSettings:lines")), RX.lines && nX("lineLength", fX("crosshairSettings:lineLength")), RX.lines && nX("lineThickness", fX("crosshairSettings:lineThickness")), RX.lines && nX("gap", fX("crosshairSettings:gap")), RX.lines && LX("tStyle", fX("crosshairSettings:tStyle"))]
        }), cX && (0, dX.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [LX("dot", fX("crosshairSettings:dot")), RX.dot && nX("dotSize", fX("crosshairSettings:dotSize"))]
        }), cX && (0, dX.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [LX("circle", fX("crosshairSettings:circle")), RX.circle && nX("circleRadius", fX("crosshairSettings:circleRadius")), RX.circle && nX("circleThickness", fX("crosshairSettings:circleThickness"))]
        }), (0, dX.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [nX("outline", fX("crosshairSettings:outline"), (XX => XX > 0 ? rC(XX) : fX("crosshairSettings:off"))), RX.outline > 0 && oX(fX("crosshairSettings:outlineColor"), "outlineColor", tC)]
        }), LX("growOnClick", fX("crosshairSettings:growOnClick")), cX && LX("forGuns", fX("crosshairSettings:forGuns"), fX("crosshairSettings:forGunsInfo"))]
      })
    }
    var Cf = CX(82),
      ff = CX(1356),
      af = CX(13880),
      nf = CX(15040),
      Af = CX(16578),
      of = CX(17094);
    const Lf = ["sky", "grass", "stone", "sand", "snow", "night"],
      df = "4rem";

    function hf(XX) {
      return {
        backgroundImage: `url(${XX})`,
        backgroundSize: `${df} ${df}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function Pf(XX) {
      return {
        ...(() => {
          switch (XX) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return hf(af);
            case "stone":
              return hf(nf);
            case "sand":
              return hf(Af);
            case "snow":
              return hf(of);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function Gf(XX) {
      return Object.freeze({
        ...sC.g,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...XX
      })
    }
    const Nf = [{
        id: "default",
        settings: sC.g
      }, {
        id: "cross",
        settings: Gf({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: Gf({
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
        settings: Gf({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: Gf({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: Gf({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: Gf({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: Gf({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      ef = ["growOnClick", "forGuns"];
    var bf = CX(35462);

    function Qf(XX) {
      let {
        label: RX,
        selected: CX,
        onClick: fX,
        className: aX,
        style: AX,
        children: oX
      } = XX;
      return (0, dX.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": CX,
        title: RX,
        "aria-label": RX,
        "data-pad-focusable": !0,
        className: nX()("CrosshairBackdropSwatch", aX, {
          Selected: CX
        }),
        style: AX,
        onClick: fX,
        children: oX
      })
    }

    function Tf(XX) {
      let {
        backdrop: RX,
        onChange: CX,
        game: fX
      } = XX;
      const {
        t: aX
      } = (0, AX.E)();
      return (0, dX.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": aX("crosshairSettings:background"),
        children: [fX && (0, dX.jsx)(Qf, {
          label: aX("crosshairSettings:bg_game"),
          selected: fX.selected,
          onClick: fX.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, dX.jsx)(oX.c, {
            name: "cube"
          })
        }), Lf.map((XX => (0, dX.jsx)(Qf, {
          label: aX(`crosshairSettings:bg_${XX}`),
          selected: !(null !== fX && void 0 !== fX && fX.selected) && XX === RX,
          style: Pf(XX),
          onClick: () => {
            CX(XX)
          }
        }, XX)))]
      })
    }

    function uf(XX) {
      let {
        settings: RX,
        touch: CX,
        backdrop: fX,
        onChange: aX
      } = XX;
      const {
        t: oX
      } = (0, AX.E)(), iX = function(XX) {
        var RX;
        return null !== (RX = Nf.find((RX => (0, sC.q)(RX.settings, XX, ef)))) && void 0 !== RX ? RX : null
      }(RX);
      return (0, dX.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": oX("crosshairSettings:presets"),
        children: Nf.map((XX => {
          const AX = (null === iX || void 0 === iX ? void 0 : iX.id) === XX.id;
          return (0, dX.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": AX,
            "data-pad-focusable": !0,
            className: nX()("CrosshairPreset", {
              Selected: AX
            }),
            onClick: () => {
              aX(function(XX, RX) {
                return {
                  ...RX.settings,
                  growOnClick: XX.growOnClick,
                  forGuns: XX.forGuns
                }
              }(RX, XX))
            },
            children: [(0, dX.jsx)("div", {
              className: "CrosshairPresetStage",
              style: Pf(fX),
              children: (0, dX.jsx)(bf.b, {
                settings: XX.settings,
                touch: CX,
                inPreview: !0
              })
            }), (0, dX.jsx)("div", {
              className: "CrosshairPresetName",
              children: oX(`crosshairSettings:preset_${XX.id}`)
            })]
          }, XX.id)
        }))
      })
    }
    var jf = CX(1854);

    function Sf(XX, RX) {
      const [CX, aX] = (0, fX.useState)(!1), nX = () => {
        aX(!1)
      }, [AX, oX] = (0, fX.useState)(!1), iX = (0, fX.useRef)({
        growOnClick: XX.growOnClick,
        forGuns: XX.forGuns
      });
      (0, fX.useEffect)((() => {
        const RX = iX.current;
        iX.current = {
          growOnClick: XX.growOnClick,
          forGuns: XX.forGuns
        }, (XX.growOnClick && !RX.growOnClick || XX.forGuns && !RX.forGuns) && oX(!0)
      }), [XX.growOnClick, XX.forGuns]), (0, fX.useEffect)((() => {
        if (!AX) return;
        const XX = setTimeout((() => {
          oX(!1)
        }), 600);
        return () => {
          clearTimeout(XX)
        }
      }), [AX]);
      const LX = CX || AX;
      return {
        view: {
          pressed: LX,
          spread: LX && XX.forGuns && !XX.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: XX => {
            !XX.target.closest(RX) && (0, jf.c)(XX.currentTarget, XX.pointerId) && aX(!0)
          },
          onPointerUp: nX,
          onPointerCancel: nX,
          onLostPointerCapture: nX
        }
      }
    }

    function zf(XX) {
      let {
        settings: RX,
        touch: CX,
        backdrop: fX,
        className: aX,
        children: AX,
        label: oX
      } = XX;
      const iX = Sf(RX, ".CrosshairStageControls");
      return (0, dX.jsxs)("div", {
        className: nX()("CrosshairStage", aX),
        style: Pf(fX),
        ...iX.handlers,
        children: [(0, dX.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": oX,
          children: (0, dX.jsx)(bf.b, {
            settings: RX,
            touch: CX,
            inPreview: !0,
            ...iX.view
          })
        }), AX]
      })
    }
    const Wf = "crosshairFullScreen";

    function Zf(XX) {
      let {
        settings: RX,
        touch: CX,
        backdrop: aX,
        onBackdrop: iX,
        inGame: cX,
        onChange: hX,
        onClose: PX
      } = XX;
      const {
        t: GX
      } = (0, AX.E)(), NX = (0, fX.useRef)(null);
      (0, ff.q)("popup", NX, PX),
      function(XX) {
        const RX = (0, fX.useRef)(XX);
        RX.current = XX, (0, fX.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [Wf]: !0
          }, "");
          let XX = !1;
          const CX = () => {
            XX = !0, RX.current()
          };
          return window.addEventListener("popstate", CX), () => {
            var RX;
            window.removeEventListener("popstate", CX), !XX && null !== (RX = window.history.state) && void 0 !== RX && RX[Wf] && window.history.back()
          }
        }), [])
      }(PX);
      const eX = (0, fX.useRef)(PX);
      eX.current = PX, (0, fX.useEffect)((() => {
        function XX(XX) {
          "Escape" === XX.key && (XX.stopPropagation(), eX.current())
        }
        return window.addEventListener("keydown", XX, !0), () => {
          window.removeEventListener("keydown", XX, !0)
        }
      }), []);
      const bX = Sf(RX, ".CrosshairFullScreenPanel"),
        [QX, TX] = (0, fX.useState)(!0),
        uX = QX && cX;
      (0, fX.useEffect)((() => {
        if (uX) return WX.d.set({
          crosshairGameView: !0
        }), () => {
          WX.d.set({
            crosshairGameView: !1
          })
        }
      }), [uX]);
      const [jX, SX] = (0, fX.useState)(!0);
      return (0, Cf.createPortal)((0, dX.jsxs)("div", {
        ref: NX,
        className: "CrosshairFullScreen",
        style: uX ? void 0 : Pf(aX),
        ...bX.handlers,
        children: [(0, dX.jsx)(bf.b, {
          settings: RX,
          touch: CX,
          inEditor: !0,
          ...bX.view
        }), (0, dX.jsxs)("div", {
          className: nX()("CrosshairFullScreenPanel", {
            Collapsed: !jX
          }),
          children: [(0, dX.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, dX.jsx)(Tf, {
              backdrop: aX,
              onChange: XX => {
                TX(!1), iX(XX)
              },
              game: cX ? {
                selected: uX,
                onSelect: () => {
                  TX(!0)
                }
              } : void 0
            }), (0, dX.jsx)(LX.R, {
              className: "CrosshairPanelToggle",
              ariaLabel: GX(jX ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                SX(!jX)
              },
              children: (0, dX.jsx)(oX.c, {
                name: jX ? "caret-up" : "pen"
              })
            }), (0, dX.jsx)(LX.d, {
              className: "CrosshairFullScreenDone",
              onClick: PX,
              padDefaultFocus: !0,
              children: GX("crosshairSettings:done")
            })]
          }), jX && (0, dX.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, dX.jsx)(uf, {
              settings: RX,
              touch: CX,
              backdrop: aX,
              onChange: hX
            }), (0, dX.jsx)(Rf, {
              settings: RX,
              onChange: hX
            })]
          })]
        })]
      }), document.body)
    }
    var Jf = CX(3764),
      pf = CX(35474);

    function Bf(XX) {
      let {
        settings: RX,
        onChange: CX
      } = XX;
      const {
        t: aX
      } = (0, AX.E)(), iX = (0, pf.i)(RX), [cX, hX] = (0, Jf.g)(), [PX, GX] = (0, fX.useState)(!1), NX = (0, fX.useRef)(null), [eX, bX] = (0, Jf.g)(), [QX, TX] = (0, fX.useState)(!1);
      return (0, dX.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, dX.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, dX.jsxs)(LX.R, {
            className: nX()("CrosshairCopy", {
              ActiveSecondaryButton: cX
            }),
            onClick: () => {
              (0, Jf.d)(iX, {
                useShareSheet: !1,
                onOutcome: XX => {
                  GX("failed" === XX), "copied" === XX && hX()
                }
              })
            },
            children: [(0, dX.jsx)(oX.c, {
              name: cX ? "check" : "copy"
            }), " ", aX(cX ? "general:copied" : "crosshairSettings:copy")]
          }), (0, dX.jsx)(jX.c, {
            className: "CrosshairPaste",
            domRef: NX,
            ariaLabel: aX("crosshairSettings:paste"),
            placeholderText: aX("crosshairSettings:paste"),
            onValueChange: XX => {
              const RX = (0, pf.f)(XX);
              TX(!RX && XX.trim().length >= pf.c), RX && (CX(RX), NX.current.value = "", bX())
            }
          })]
        }), PX && (0, dX.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: iX,
          "aria-label": aX("crosshairSettings:copy"),
          onFocus: XX => {
            XX.currentTarget.select()
          }
        }), (0, dX.jsxs)("div", {
          "aria-live": "polite",
          children: [QX && (0, dX.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: aX("crosshairSettings:pasteInvalid")
          }), eX && !QX && (0, dX.jsx)("div", {
            className: "CrosshairShareNote",
            children: aX("crosshairSettings:applied")
          })]
        })]
      })
    }
    var Vf = CX(35482);
    let Mf = "sky";

    function Uf(XX) {
      let {
        showing: RX
      } = XX;
      const {
        t: CX
      } = (0, AX.E)(), {
        isTouchScreen: aX,
        gameState: nX,
        clientEscMenuOptions: iX
      } = (0, WX.n)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), cX = (0, Vf.e)(), [hX, PX] = (0, fX.useState)(Mf), GX = XX => {
        Mf = XX, PX(XX)
      }, [NX, eX] = (0, fX.useState)(!1);
      return (0, fX.useEffect)((() => {
        RX || eX(!1)
      }), [RX]), (0, dX.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, dX.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, dX.jsx)(zf, {
            className: "CrosshairPreviewStage",
            settings: cX,
            touch: aX,
            backdrop: hX,
            label: CX("crosshairSettings:preview"),
            children: (0, dX.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, dX.jsx)(Tf, {
                backdrop: hX,
                onChange: GX
              }), (0, dX.jsxs)(LX.R, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  eX(!0)
                },
                children: [(0, dX.jsx)(oX.c, {
                  name: "expand"
                }), " ", CX("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, dX.jsx)("div", {
          className: "SettingBox",
          children: (0, dX.jsx)(uf, {
            settings: cX,
            touch: aX,
            backdrop: hX,
            onChange: Vf.b
          })
        }), (0, dX.jsx)(Bf, {
          settings: cX,
          onChange: Vf.b
        }), aX && (0, dX.jsx)(wC.e, {
          note: (0, IC.g)(aX, iX.touchActionButtons) ? CX("crosshairSettings:touchNote") : void 0
        }), (0, dX.jsx)(Rf, {
          settings: cX,
          onChange: Vf.b
        }), NX && (0, dX.jsx)(Zf, {
          settings: cX,
          touch: aX,
          backdrop: hX,
          onBackdrop: GX,
          inGame: "inGame" === nX,
          onChange: Vf.b,
          onClose: () => {
            eX(!1)
          }
        })]
      })
    }
    var Ff = CX(10053),
      xf = CX(1547),
      yf = CX(5867),
      kf = CX(35484),
      mf = CX(4904),
      vf = CX(2204),
      Kf = CX(792);
    const qf = (0, fX.memo)((function() {
      const {
        clientEscMenuOptions: XX
      } = (0, WX.n)(["clientEscMenuOptions"]), {
        recording: RX,
        clipping: CX,
        hasClipBuffer: aX
      } = (0, OR.h)("replayRecorder"), AX = (0, OR.g)("connectedGame", (XX => XX.replay)), oX = (0, mf.i)(), iX = !1 === (0, NX.k)("canRecordReplays");
      (0, fX.useEffect)((() => {
        QX.gameBridge.send("setRecorderPrefs", {
          clipping: XX.enableClipping,
          clipSeconds: XX.clipDurationSeconds
        })
      }), [XX.enableClipping, XX.clipDurationSeconds]);
      const cX = oX || AX,
        hX = !cX && !iX,
        PX = RX || hX,
        GX = hX,
        eX = GX && CX && !RX;

      function bX() {
        PX && QX.gameBridge.send("toggleRecording", null)
      }
      return (0, dX.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, dX.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dX.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: RX ? (0, dX.jsxs)(dX.Fragment, {
              children: [(0, dX.jsxs)(LX.I, {
                className: "ReplayViewerCategoryButton",
                onClick: bX,
                disabled: !PX,
                children: [(0, dX.jsx)("span", {
                  children: "Stop Recording"
                }), (0, dX.jsx)(vf.b, {
                  noaAction: "recordGame"
                })]
              }), (0, dX.jsx)(kf.d, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, dX.jsxs)(LX.d, {
              className: "ReplayViewerCategoryButton",
              onClick: bX,
              disabled: !PX,
              children: [(0, dX.jsx)("span", {
                children: "Start Recording"
              }), (0, dX.jsx)(vf.b, {
                noaAction: "recordGame"
              })]
            })
          }), iX && (0, dX.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), cX && !RX && (0, dX.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, dX.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, dX.jsx)(zX.e, {
            label: "Enable clipping",
            checked: XX.enableClipping,
            disabled: !GX,
            onClick: function(XX) {
              GX && WX.d.setClientEscMenuOptions({
                enableClipping: XX
              })
            },
            className: nX()({
              SettingBoxDisabled: !GX
            })
          }), (0, dX.jsx)(zX.k, {
            name: "Clip duration (seconds)",
            min: Kf.k,
            max: Kf.j,
            step: Kf.c,
            initValue: XX.clipDurationSeconds,
            onChange: function(XX) {
              WX.d.setClientEscMenuOptions({
                clipDurationSeconds: XX
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !GX || !XX.enableClipping
          })]
        }), (0, dX.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dX.jsxs)(LX.d, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              eX && QX.gameBridge.send("saveClip", null)
            },
            disabled: !eX,
            children: [(0, dX.jsx)("span", {
              children: "Record clip"
            }), (0, dX.jsx)(vf.b, {
              noaAction: "recordClip"
            })]
          }), XX.enableClipping && !aX && GX && !RX && (0, dX.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), RX && (0, dX.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, dX.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dX.jsxs)(LX.d, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, mf.g)(!0), WX.d.set({
                openEverythingMenuName: null
              })
            },
            disabled: oX,
            children: [(0, dX.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, dX.jsx)(vf.b, {
              noaAction: "replayViewerOpen"
            })]
          }), oX && (0, dX.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, dX.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dX.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, dX.jsx)("iframe", {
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
    var lf = CX(2110);
    const Yf = {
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
        icon: () => (0, dX.jsx)("svg", {
          className: "svg-inline--fa",
          viewBox: "0 0 640 512",
          "aria-hidden": "true",
          children: (0, dX.jsx)("path", {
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
      VG: {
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

    function Df() {
      return Promise.all([CX.e(91), CX.e(157), CX.e(156), CX.e(153)]).then((() => CX(43077))).then((XX => ({
        default: XX.ShaderPackCategory
      })), (XX => (console.error("Failed to load the shader pack settings", XX), {
        default: If
      })))
    }

    function If() {
      const {
        t: XX
      } = (0, AX.E)();
      return (0, dX.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: XX("shaderPack:tabLoadFailed")
      })
    }
    var wf = CX(1539),
      Hf = CX(202);
    const sf = /party\s*voice/i;
    let Of = !1;

    function gf(XX) {
      return Object.keys(XX).some((XX => XX.startsWith("__reactFiber$")))
    }
    const Ef = ".MenuSideBarBody, .MenuSideBarSection";

    function tf(XX) {
      var RX;
      return (null !== (RX = XX.textContent) && void 0 !== RX ? RX : "").replace(/\s+/g, " ").trim()
    }

    function rf(XX) {
      for (const RX of function(XX) {
          const RX = new Set;
          for (const CX of XX.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) RX.add(CX);
          for (const CX of [XX, ...XX.querySelectorAll(Ef)])
            for (const XX of CX.children) RX.add(XX);
          return [...RX]
        }(XX))
        if (!gf(RX) || !RX.matches(Ef) && sf.test(tf(RX))) return RX;
      return null
    }

    function Xa(XX) {
      return XX.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const Ra = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function Ca(XX) {
      const RX = document.createTreeWalker(XX, NodeFilter.SHOW_TEXT, {
        acceptNode: XX => {
          var RX, CX;
          return Ra.has(null !== (RX = null === (CX = XX.parentElement) || void 0 === CX ? void 0 : CX.tagName.toUpperCase()) && void 0 !== RX ? RX : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let nX = RX.nextNode(); null !== nX; nX = RX.nextNode()) {
        var CX;
        const XX = (null !== (CX = nX.textContent) && void 0 !== CX ? CX : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== XX) {
          var fX, aX;
          return (null !== (fX = null === (aX = XX.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === aX ? void 0 : aX[0]) && void 0 !== fX ? fX : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function fa(XX, RX) {
      const CX = Xa(RX).slice(0, 40) || "blank";
      return `${(Xa(XX.toLowerCase())||"none").slice(0,Math.max(23,Hf.cb-1-CX.length))}:${CX}`.slice(0, Hf.cb)
    }
    const aa = (0, fX.lazy)((() => CX.e(309).then((() => CX(43061))).then((XX => ({
        default: XX.BloxdInformation
      }))))),
      na = (0, fX.lazy)(Df);

    function Aa(XX) {
      return XX ? "general" : "account"
    }
    const oa = new Map,
      ia = (0, fX.memo)((function(XX) {
        let {
          show: RX,
          setBeforeResumeCallback: CX
        } = XX;
        (0, eX.b)();
        const {
          gameState: aX,
          openSettingsCategory: nX
        } = (0, WX.n)(["gameState", "openSettingsCategory"]), {
          userContext: iX
        } = (0, GX.e)(), {
          t: cX
        } = (0, AX.E)(), jX = (0, PX.b)(), SX = (0, NX.k)("minChunkAddDist"), zX = "inGame" === aX, [ZX, BX] = (0, fX.useState)(Aa(zX)), [VX, MX] = (0, fX.useState)(null), [UX, FX] = (0, fX.useState)([]), xX = (0, fX.useRef)(function() {
          const XX = new Date,
            RX = 6 * (XX.getMonth() + XX.getDate()) % MR.y.length;
          return [...MR.y, ...MR.y].slice(RX, RX + 6)
        }()), yX = (0, fX.useRef)(null), kX = (0, fX.useRef)(null), mX = (0, fC.d)(xf.i, (0, xf.d)()), vX = Object.keys(Yf).filter((XX => {
          switch (XX) {
            case "replayViewer":
              return zX;
            case "developerTools":
              return iX.playerHasRank("developer") || !1;
            case "texturePack":
              return bX.featureFlags.settings.canChangeTexturePack;
            case "VG":
              return bX.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return bX.featureFlags.useSocialFeatures || null !== iX.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== pX.siteUsed;
            case "controller":
              return bX.featureFlags.useControllerSupport && (mX || "controller" === ZX);
            default:
              return !0
          }
        }));
        (0, fC.c)("toggleFullCoordinateOverlay", (() => {
          const XX = xC("showCoordinates") && xC("showChunkCoordinates") && xC("showFPS");
          yC("showCoordinates", !XX), yC("showChunkCoordinates", !XX), yC("showFPS", !XX), jX()
        })), (0, fC.c)("updatedChunkLoadDist", (() => {
          jX()
        })), (0, fX.useEffect)((() => {
          if (MX(null), null === WX.d.get("openSettingsCategory")) {
            const XX = (0, wf.m)() ? oa.get(zX) : void 0;
            BX(XX && vX.includes(XX) ? XX : Aa(zX))
          }
        }), [RX]), (0, fX.useEffect)((() => {
          if (RX && kX.current) return function(XX) {
            if (Of) return () => {};
            let RX = null,
              CX = null;
            const fX = () => {
                var XX;
                null !== CX && (clearTimeout(CX), CX = null), null === (XX = RX) || void 0 === XX || XX.disconnect(), RX = null
              },
              aX = () => {
                const RX = rf(XX);
                null !== RX && (Of = !0, fX(), (0, eR.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: fa(window.location.hostname, Ca(RX))
                }))
              };
            return CX = setTimeout((() => {
              CX = null, aX(), Of || (RX = new MutationObserver(aX), RX.observe(XX, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), fX
          }(kX.current)
        }), [RX]), (0, fX.useEffect)((() => {
          null !== nX && (BX(nX), oa.set(zX, nX), WX.d.set({
            openSettingsCategory: null
          }))
        }), [nX, zX]), (0, fX.useLayoutEffect)((() => {
          yX.current && (yX.current.scrollTop = 0)
        }), [ZX, RX]), (0, fX.useEffect)((() => {
          "updateLog" === ZX && (0, uX.b)().then(FX)
        }), [ZX]), (0, fX.useEffect)((() => {
          if ((0, pC.E)(SX)) return;
          const [XX, RX] = (0, YC.g)(), [CX, fX] = (0, jC.g)(SX), aX = (0, lf.g)(SX[0], XX, CX), nX = (0, lf.g)(SX[1], RX, fX);
          QX.gameBridge.send("setChunkAddDistance", {
            horizontal: aX,
            vertical: nX
          })
        }), [SX]);
        const KX = (0, fX.useCallback)((async () => {
          VX && (await VX(), MX(null))
        }), [VX]);

        function qX() {
          WX.d.set({
            openEverythingMenuName: null
          })
        }
        return (0, fX.useEffect)((() => {
          CX((() => KX))
        }), [KX, CX]), (0, dX.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: RX ? {} : {
            display: "none"
          },
          children: [(0, dX.jsx)("div", {
            ref: kX,
            className: "MenuSideBar",
            children: (0, dX.jsx)("div", {
              className: "MenuSideBarBody",
              children: (0, dX.jsx)(hX, {
                items: vX.map((XX => {
                  const RX = Yf[XX].icon;
                  return {
                    id: XX,
                    faIcon: "string" === typeof RX ? RX : void 0,
                    iconElement: "string" === typeof RX ? void 0 : (0, dX.jsx)(RX, {}),
                    title: cX(Yf[XX].displayName),
                    redDot: !1
                  }
                })),
                selectedItemId: ZX,
                onClick: XX => {
                  !async function(XX) {
                    await KX(), BX(XX), oa.set(zX, XX)
                  }(XX)
                }
              })
            })
          }), (0, dX.jsxs)("div", {
            ref: yX,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === ZX && (0, dX.jsx)(DR, {
              showing: RX,
              inGame: zX
            }), "general" === ZX && (0, dX.jsx)(XC, {
              inGame: zX
            }), "audio" === ZX && (0, dX.jsx)(RC, {}), "notifications" === ZX && (0, dX.jsx)(uC, {}), "graphics" === ZX && (0, dX.jsx)(lC, {
              minChunkAddDist: null !== SX && void 0 !== SX ? SX : [2, 2],
              getValue: xC,
              onChange: yC,
              setApplySettingsCallback: MX
            }), "controls" === ZX && (0, dX.jsx)(DC.h, {}), "crosshair" === ZX && (0, dX.jsx)(Uf, {
              showing: RX
            }), "controller" === ZX && bX.featureFlags.useControllerSupport && (0, dX.jsx)(Ff.c, {}), bX.featureFlags.settings.canChangeTexturePack && "texturePack" === ZX && (0, dX.jsx)(yf.c, {
              setApplySettingsCallback: MX
            }), bX.featureFlags.settings.canUseShaderPacks && "VG" === ZX && (0, dX.jsx)(fX.Suspense, {
              fallback: null,
              children: (0, dX.jsx)(na, {
                setApplySettingsCallback: MX
              })
            }), "updateLog" === ZX && (0, dX.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, dX.jsx)("div", {
                className: "UpdateLogsContainer",
                children: UX.map(((XX, RX) => (0, dX.jsx)(TX.c, {
                  updateLog: XX,
                  index: RX,
                  close: qX
                }, RX)))
              })
            }), "information" === ZX && (0, dX.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, dX.jsx)(fX.Suspense, {
                fallback: null,
                children: (0, dX.jsx)(aa, {})
              })
            }), "alternativeDomains" === ZX && (0, dX.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, dX.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: cX("settingsMenu:unblockedDomainsDescription")
              }), (0, dX.jsx)("div", {
                className: "AlternativeDomainsList",
                children: xX.current.map((XX => (0, dX.jsxs)(LX.d, {
                  onClick: () => {
                    window.open(`https://${XX}`)
                  },
                  children: [(0, dX.jsx)(oX.c, {
                    name: "arrow-up-right-from-square"
                  }), " ", XX]
                }, XX)))
              })]
            }), "replayViewer" === ZX && (0, dX.jsx)(qf, {}), "developerTools" === ZX && (0, dX.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, dX.jsx)(JX, {
                setApplySettingsCallback: MX
              })
            }), null !== VX && (0, dX.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, dX.jsx)(LX.d, {
                className: "SettingsMenuRightFooterButton",
                onClick: KX,
                children: cX("general:apply")
              })
            })]
          })]
        })
      }));
    var La = CX(3719),
      ca = CX(1727),
      da = CX(3305),
      ha = CX(5013);
    const Pa = (0, fX.lazy)((() => Promise.resolve().then((() => CX(5358))).then((XX => (XX.needGameClientAfterPaint(), (0, La.b)((XX => XX.loadCharacterCustomisationUI()), (XX => XX.CharacterCustomisationUI))))))),
      Ga = "openCustomisationTab";

    function Na(XX) {
      var RX, CX, aX;
      let {
        show: nX
      } = XX;
      const {
        userContext: AX
      } = (0, GX.e)(), oX = (0, DX.usePurchasesAllowed)(), iX = (0, fX.useRef)(null);
      var LX, cX;
      AX !== BX.NULL_USER_CONTEXT && (null === (RX = iX.current) || void 0 === RX ? void 0 : RX.whamm) !== AX.whamm && (iX.current = {
        whamm: AX.whamm,
        mountKey: (null !== (LX = null === (cX = iX.current) || void 0 === cX ? void 0 : cX.mountKey) && void 0 !== LX ? LX : -1) + 1
      });
      const [PX, NX] = (0, fX.useState)("characters");
      if ((0, fC.c)(Ga, NX), !nX) return null;
      const eX = null !== (0, ca.g)(Date.now()),
        bX = AX.getOwnedCosmeticPacks(),
        QX = MR.Yb.filter((XX => "pet" === XX || "aura" === XX ? eX || (0, da.q)(XX).some((RX => RX !== `${XX}_none` && (0, da.G)(XX, RX, bX))) : "cape" !== XX && "nameColour" !== XX || (0, vX.e)(AX.getPlayerRanks()) || oX)).map((XX => ({
          id: XX,
          faIcon: MR.E[XX],
          title: MR.F[XX],
          redDot: !1
        })));
      return (0, dX.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, dX.jsx)("div", {
          className: "MenuSideBar",
          children: (0, dX.jsx)(hX, {
            items: QX,
            selectedItemId: PX,
            onClick: XX => {
              NX(XX)
            }
          })
        }), (0, dX.jsx)("div", {
          className: "MenuBody",
          children: (0, dX.jsx)(fX.Suspense, {
            fallback: (0, dX.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, dX.jsx)(SX.c, {})
            }),
            children: (0, dX.jsx)(Pa, {
              selectedTab: PX,
              noWebGlFallback: ba
            }, null !== (CX = null === (aX = iX.current) || void 0 === aX ? void 0 : aX.mountKey) && void 0 !== CX ? CX : 0)
          })
        })]
      })
    }

    function ea() {
      const {
        t: XX
      } = (0, AX.E)();
      return (0, dX.jsx)("div", {
        className: "CharacterCustomisationNoWebGl SmallTextBold",
        children: XX((0, ha.f)((0, ha.e)()))
      })
    }
    const ba = (0, dX.jsx)(ea, {});
    var Qa = CX(1607),
      Ta = CX(1616),
      ua = CX(35490),
      ja = CX(5233),
      Sa = CX(4652),
      za = CX(4724),
      Wa = CX(9957),
      Za = CX(35492),
      Ja = CX(35499),
      pa = CX(2124),
      Ba = CX(2113),
      Va = CX(5640),
      Ma = CX(1344),
      Ua = CX(1314),
      Fa = CX(1851),
      xa = CX(10039),
      ya = CX(3470),
      ka = CX(3472);

    function ma(XX) {
      return XX ? Object.keys(XX).sort(((RX, CX) => {
        var fX, aX, nX, AX;
        const oX = (null !== (fX = null === (aX = XX[CX]) || void 0 === aX ? void 0 : aX.sortPriority) && void 0 !== fX ? fX : 0) - (null !== (nX = null === (AX = XX[RX]) || void 0 === AX ? void 0 : AX.sortPriority) && void 0 !== nX ? nX : 0);
        return 0 !== oX ? oX : RX.localeCompare(CX)
      })) : []
    }
    const va = [{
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

    function Ka(XX) {
      for (const {
          threshold: RX,
          suffix: CX
        }
        of va)
        if (XX >= RX) {
          const fX = XX / RX;
          return fX >= 100 ? `${Math.floor(fX)}${CX}` : fX >= 10 ? `${fX.toFixed(1).replace(/\.0$/,"")}${CX}` : `${fX.toFixed(2).replace(/\.?0+$/,"")}${CX}`
        } return String(XX)
    }
    var qa = CX(4226);
    const la = {
        normal: "0.8em",
        big: "1em"
      },
      Ya = (0, fX.memo)((function(XX) {
        let {
          item: RX,
          amount: CX = 0,
          size: fX = "normal",
          tier: aX = null
        } = XX;
        return (0, dX.jsx)("div", {
          className: nX()("SmpSlot", `SmpSlot-${fX}`),
          children: RX && (0, dX.jsx)(pa.b, {
            itemName: RX,
            amount: CX > 1 ? CX : 0,
            amountFontSize: la[fX],
            enchantmentTier: aX
          })
        })
      }));

    function Da(XX) {
      let {
        amount: RX,
        exact: CX = !1,
        className: fX
      } = XX;
      return (0, dX.jsxs)("span", {
        className: nX()("SmpGold", fX),
        children: [(0, dX.jsx)("span", {
          className: "SmpCoin",
          children: (0, dX.jsx)(pa.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), CX ? RX.toLocaleString("en-US") : Ka(RX)]
      })
    }

    function Ia(XX) {
      let {
        count: RX = 5,
        grid: CX = !1
      } = XX;
      return (0, dX.jsx)("div", {
        className: CX ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: RX
        }, ((XX, RX) => (0, dX.jsxs)("div", {
          className: nX()(CX ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, dX.jsx)("div", {
            className: nX()("SmpSlot", CX ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, dX.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, dX.jsx)("b", {}), (0, dX.jsx)("small", {})]
          }), (0, dX.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, RX)))
      })
    }

    function wa(XX) {
      let {
        title: RX,
        children: CX
      } = XX;
      return (0, dX.jsxs)("div", {
        className: "SmpEmpty",
        children: [(0, dX.jsx)("b", {
          children: RX
        }), CX && (0, dX.jsx)("small", {
          children: CX
        })]
      })
    }

    function Ha(XX) {
      let {
        entry: RX
      } = XX;
      return (0, dX.jsx)(wa, {
        title: (0, dX.jsx)(Ba.e, {
          text: RX.item.customTitle
        }),
        children: (0, dX.jsx)(Ba.e, {
          text: RX.item.description
        })
      })
    }

    function sa(XX) {
      return (0, dX.jsx)(qa.c, {
        ...XX,
        className: nX()("SmpChoice", XX.className),
        reselectable: !0
      })
    }

    function Oa() {
      return (0, dX.jsx)("span", {
        className: "SmpLoader",
        children: (0, dX.jsx)(SX.c, {})
      })
    }

    function ga(XX) {
      let {
        value: RX,
        onChange: CX,
        min: aX = 1,
        max: nX,
        step: AX = 1,
        label: oX
      } = XX;
      const iX = (0, fX.useRef)(null),
        LX = (0, fX.useRef)(RX);
      LX.current = RX;
      const [cX, hX] = (0, fX.useState)(null), PX = XX => Math.max(aX, Math.min(nX, Math.floor(XX))), GX = XX => {
        const RX = LX.current,
          fX = "function" === typeof AX ? AX(RX, XX) : AX,
          aX = PX(RX + fX * XX);
        LX.current = aX, CX(aX)
      };
      (0, fX.useEffect)((() => {
        if (null === cX) return;
        let XX;
        const RX = () => {
            hX(null)
          },
          CX = setTimeout((() => {
            XX = setInterval((() => {
              GX(cX);
              const XX = LX.current;
              (cX > 0 ? XX >= nX : XX <= aX) && RX()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", RX), window.addEventListener("pointercancel", RX), window.addEventListener("blur", RX), () => {
          clearTimeout(CX), clearInterval(XX), window.removeEventListener("pointerup", RX), window.removeEventListener("pointercancel", RX), window.removeEventListener("blur", RX)
        }
      }), [cX]), (0, fX.useEffect)((() => {
        const XX = iX.current;
        XX && document.activeElement !== XX && XX.value !== String(RX) && (XX.value = String(RX))
      }), [RX]), (0, fX.useEffect)((() => {
        const XX = iX.current;
        if (!XX) return;
        const RX = () => {
          XX.value = String(LX.current)
        };
        return XX.addEventListener("blur", RX), () => {
          XX.removeEventListener("blur", RX)
        }
      }), []);
      const NX = XX => (0, dX.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${XX>0?"More":"Less"} ${oX}`,
        disabled: XX > 0 ? RX >= nX : RX <= aX,
        onPointerDown: RX => {
          0 === RX.button && (GX(XX), hX(XX))
        },
        onKeyDown: RX => {
          "Enter" !== RX.key && " " !== RX.key || GX(XX)
        },
        onContextMenu: XX => {
          XX.preventDefault()
        },
        children: XX > 0 ? "+" : "\u2212"
      });
      return (0, dX.jsxs)("div", {
        className: "SmpStepper",
        children: [NX(-1), (0, dX.jsx)(jX.c, {
          className: "SmpStepperInput",
          domRef: iX,
          defaultValue: String(RX),
          ariaLabel: oX,
          type: "text",
          blurOnEnter: !0,
          onValueChange: XX => {
            const RX = XX.replace(/[^\d]/g, "");
            iX.current && RX !== XX && (iX.current.value = RX), "" !== RX && CX(PX(Number(RX)))
          }
        }), NX(1)]
      })
    }

    function Ea(XX) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, XX))) - 1))
    }
    var ta = CX(35503),
      ra = CX(1329);
    const Xn = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    ra.y, mX.ed.length;
    new Map;
    var Rn = CX(4511);

    function Cn(XX, RX) {
      var CX;
      return RX && (null === (CX = XX[RX]) || void 0 === CX ? void 0 : CX.smp) || null
    }

    function fn(XX, RX) {
      const CX = [];
      for (const aX of ma(XX)) {
        var fX;
        const nX = XX[aX];
        (null === (fX = nX.smp) || void 0 === fX ? void 0 : fX.kind) === RX && CX.push({
          key: aX,
          item: nX,
          meta: nX.smp
        })
      }
      return CX
    }

    function an(XX, RX) {
      var CX;
      return null !== (CX = fn(XX, RX)[0]) && void 0 !== CX ? CX : null
    }
    const nn = "50% 0% 50% 0%",
      An = [{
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

    function Ln(XX) {
      const RX = XX - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: CX,
          suffix: fX
        }
        of An)
        if (RX >= CX) return `${Math.floor(RX/CX)}${fX}`;
      return "<1s"
    }

    function cn(XX) {
      const RX = XX.map(Wa.h),
        CX = [];
      return RX.forEach(((XX, fX) => {
        const aX = function(XX) {
            const RX = XX.match(/\d+/);
            return RX ? Number(RX[0]) : 0
          }(XX),
          nX = fX === RX.length - 1;
        (nX || 1 === aX || 10 === aX || 100 === aX) && CX.push({
          label: XX,
          quantity: aX,
          isAll: nX
        })
      })), CX
    }
    let dn = null;

    function hn(XX, RX) {
      const CX = RX.trim().toLowerCase();
      if (!CX) return [];
      const fX = XX => {
          if (XX === CX) return 0;
          if (XX.startsWith(CX)) return 1;
          const RX = XX.indexOf(CX);
          return -1 === RX ? -1 : 2 + RX
        },
        aX = [];
      for (const oX of XX) {
        const XX = [fX(oX.lowerLabel), fX(oX.lowerName)].filter((XX => -1 !== XX));
        XX.length && aX.push({
          item: oX,
          rank: Math.min(...XX)
        })
      }
      if (aX.length > 0) return aX.sort(((XX, RX) => XX.rank - RX.rank)).map((XX => XX.item));
      const nX = [...CX],
        AX = XX => {
          let RX = 0;
          for (const CX of nX) {
            if (RX = XX.indexOf(CX, RX), -1 === RX) return !1;
            RX++
          }
          return !0
        };
      return XX.filter((XX => AX(XX.lowerLabel) || AX(XX.lowerName)))
    }

    function Pn(XX, RX) {
      var CX;
      return null !== (CX = null === XX || void 0 === XX ? void 0 : XX[RX]) && void 0 !== CX ? CX : RX
    }

    function Gn(XX, RX) {
      const CX = XX.userInput;
      return void 0 !== RX && "dropdown" === (null === CX || void 0 === CX ? void 0 : CX.type) && CX.dropdownOptions.map(Wa.h).includes(RX) ? RX : function(XX) {
        const RX = XX.userInput;
        if ("dropdown" !== (null === RX || void 0 === RX ? void 0 : RX.type) || 0 === RX.dropdownOptions.length) return null;
        const CX = RX.dropdownOptions.map(Wa.h);
        return RX.initialValue && CX.includes(RX.initialValue) ? RX.initialValue : CX[CX.length - 1]
      }(XX)
    }

    function Nn(XX) {
      return void 0 === XX ? "" : JSON.stringify(XX)
    }
    const en = (0, fX.createContext)(null);

    function bn() {
      return (0, fX.useContext)(en)
    }
    var Qn = CX(3796);
    const Tn = (0, fX.memo)((function(XX) {
        let {
          name: RX,
          label: CX,
          onPick: fX
        } = XX;
        return (0, dX.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: CX,
          onClick: () => {
            fX(RX)
          },
          children: [(0, dX.jsx)(Ya, {
            item: RX,
            size: "big"
          }), (0, dX.jsx)("span", {
            children: CX
          })]
        })
      })),
      un = (0, fX.memo)((function(XX) {
        let {
          items: RX,
          query: CX,
          onPick: aX
        } = XX;
        const {
          t: nX
        } = (0, AX.E)(), [oX, iX] = (0, fX.useState)(new Set), LX = (0, fX.useMemo)((() => function(XX) {
          const RX = new Map;
          for (const CX of XX) {
            let XX = RX.get(CX.category);
            XX || (XX = [], RX.set(CX.category, XX)), XX.push(CX)
          }
          return [...Xn, "other"].filter((XX => RX.has(XX))).map((XX => ({
            category: XX,
            items: RX.get(XX)
          })))
        }(RX)), [RX]), cX = (0, fX.useMemo)((() => hn(RX, CX).slice(0, 60)), [RX, CX]);
        return CX.trim() ? 0 === cX.length ? (0, dX.jsx)(wa, {
          title: nX("smpShop:noItemsFound", {
            query: CX.trim()
          }),
          children: nX("smpShop:tryShorterName")
        }) : (0, dX.jsx)(Qn.b, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: nn,
          observerUpdateDeps: [CX],
          children: cX.map((XX => (0, dX.jsx)(Tn, {
            name: XX.name,
            label: XX.label,
            onPick: aX
          }, XX.name)))
        }) : (0, dX.jsx)(dX.Fragment, {
          children: LX.map((XX => {
            let {
              category: RX,
              items: CX
            } = XX;
            const fX = oX.has(RX) || CX.length <= 48,
              AX = fX ? CX : CX.slice(0, 48);
            return (0, dX.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, dX.jsxs)("h4", {
                children: [nX("other" === RX ? "smpShop:otherItems" : `creativeInventory:${RX}`), !fX && (0, dX.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    iX(new Set([...oX, RX]))
                  },
                  children: nX("smpShop:showAll", {
                    count: CX.length
                  })
                })]
              }), (0, dX.jsx)(Qn.b, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: nn,
                observerUpdateDeps: [fX],
                children: AX.map((XX => (0, dX.jsx)(Tn, {
                  name: XX.name,
                  label: XX.label,
                  onPick: aX
                }, XX.name)))
              })]
            }, RX)
          }))
        })
      }));

    function jn(XX, RX) {
      const {
        searched: CX,
        shown: aX,
        searchFor: nX,
        loading: AX
      } = function(XX, RX) {
        var CX;
        const aX = bn(),
          [nX, AX] = (0, fX.useState)(void 0),
          oX = (0, fX.useRef)(void 0),
          iX = (0, fX.useRef)(0),
          LX = (0, fX.useRef)(void 0),
          cX = null !== (CX = null === XX || void 0 === XX ? void 0 : XX.meta.item) && void 0 !== CX ? CX : null,
          dX = !!XX && aX.isPending(XX.key);
        (0, fX.useEffect)((() => {
          if (!XX || dX || !RX || void 0 === nX || nX === cX) return;
          const CX = nX === oX.current && aX.gaveUpAt(XX.key) > iX.current && LX.current !== nX;
          (nX !== oX.current || CX) && aX.act(XX.key, null !== nX && void 0 !== nX ? nX : "*", CX) && (CX && (LX.current = nX), oX.current = nX, iX.current = Date.now())
        }), [XX, dX, RX, nX, cX, aX]);
        const hX = (0, fX.useCallback)((XX => {
            oX.current = void 0, LX.current = void 0, AX(XX)
          }), []),
          PX = void 0 !== nX && nX !== cX && (dX || oX.current !== nX);
        return {
          searched: cX,
          shown: PX ? nX : cX,
          searchFor: hX,
          loading: PX || dX || null !== cX && !RX
        }
      }(XX, RX), oX = (0, fX.useMemo)((() => function() {
        var XX;
        let RX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const aX = `${(0,Rn.l)()}\x1f${RX.join("\x1e")}\x1f${CX.join("\x1e")}\x1f${JSON.stringify(fX)}`;
        if ((null === (XX = dn) || void 0 === XX ? void 0 : XX.key) === aX) return dn.items;
        const nX = new Set(CX),
          AX = new Set,
          oX = [],
          iX = (XX, RX) => {
            var CX;
            if (!XX || AX.has(XX) || nX.has(XX)) return;
            AX.add(XX);
            const aX = null !== (CX = fX[XX]) && void 0 !== CX ? CX : XX;
            oX.push({
              name: XX,
              label: aX,
              lowerLabel: aX.toLowerCase(),
              lowerName: XX.toLowerCase(),
              category: RX
            })
          };
        for (const cX of (0, ta.creativeItemIds)()) {
          var LX;
          (0, ta.itemIsDisabled)(cX, !0, !0, !1) || (0, ta.showOnlyInCreativeSearch)(cX) || iX((0, Rn.h)(cX), null !== (LX = (0, ta.creativeCategoryOf)(cX)) && void 0 !== LX ? LX : "other")
        }
        for (const cX of RX) iX(cX, "other");
        return dn = {
          key: aX,
          items: oX
        }, oX
      }(null === XX || void 0 === XX ? void 0 : XX.meta.extra, null === XX || void 0 === XX ? void 0 : XX.meta.excluded, null === XX || void 0 === XX ? void 0 : XX.meta.names)), [null === XX || void 0 === XX ? void 0 : XX.meta.extra, null === XX || void 0 === XX ? void 0 : XX.meta.excluded, null === XX || void 0 === XX ? void 0 : XX.meta.names]), [iX, LX] = (0, fX.useState)(""), [cX, dX] = (0, fX.useState)(0), [hX, PX] = (0, fX.useState)("recent"), GX = (0, fX.useCallback)((XX => {
        LX(""), dX((XX => XX + 1)), nX(XX)
      }), [nX]), NX = "browse" === hX || "" !== iX.trim();
      return {
        searched: CX,
        shown: aX,
        searchFor: nX,
        loading: AX,
        catalogue: oX,
        names: null === XX || void 0 === XX ? void 0 : XX.meta.names,
        query: iX,
        setQuery: LX,
        searchBoxKey: cX,
        pickItem: GX,
        setView: PX,
        browsing: NX
      }
    }

    function Sn(XX) {
      let {
        browser: RX,
        children: CX
      } = XX;
      const {
        t: fX
      } = (0, AX.E)(), aX = bn();
      return (0, dX.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, dX.jsx)("div", {
          className: "SmpSearch",
          children: (0, dX.jsx)(jX.c, {
            className: "SmpSearchInput",
            placeholderText: fX("smpShop:searchPlaceholder"),
            defaultValue: RX.query,
            onValueChange: XX => {
              RX.setQuery(XX), RX.searched && XX.trim() && RX.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const XX = hn(RX.catalogue, RX.query)[0];
              XX ? RX.pickItem(XX.name) : RX.query.trim() && aX.notify(fX("smpShop:noItemsFound", {
                query: RX.query.trim()
              }))
            }
          }, RX.searchBoxKey)
        }), CX]
      })
    }

    function zn(XX) {
      let {
        browser: RX,
        recentLabel: CX,
        children: fX
      } = XX;
      const {
        t: aX
      } = (0, AX.E)();
      return (0, dX.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, dX.jsx)(sa, {
          options: [{
            value: "recent",
            label: CX
          }, {
            value: "browse",
            label: aX("smpShop:browseItems")
          }],
          value: RX.browsing ? "browse" : "recent",
          onChange: RX.setView,
          ariaLabel: aX("smpShop:show")
        }), !RX.browsing && fX]
      })
    }

    function Wn(XX) {
      let {
        item: RX,
        names: CX,
        summary: fX,
        onBack: aX,
        children: nX
      } = XX;
      const {
        t: oX
      } = (0, AX.E)();
      return (0, dX.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, dX.jsx)(LX.b, {
          className: "SmpBackButton",
          onClick: aX,
          children: oX("general:back")
        }), (0, dX.jsx)(Ya, {
          item: RX,
          size: "big"
        }), (0, dX.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, dX.jsx)("b", {
            children: Pn(CX, RX)
          }), fX && (0, dX.jsx)("small", {
            children: fX
          })]
        }), nX]
      })
    }

    function Zn(XX) {
      let {
        browser: RX,
        className: CX,
        action: fX,
        above: aX,
        list: AX,
        summary: oX,
        recentLabel: iX,
        listControls: LX,
        onBack: cX
      } = XX;
      return (0, dX.jsxs)("div", {
        className: nX()("SmpScreen", CX),
        children: [(0, dX.jsx)(Sn, {
          browser: RX,
          children: fX
        }), RX.shown && (0, dX.jsx)(Wn, {
          item: RX.shown,
          names: RX.names,
          summary: !RX.loading && oX,
          onBack: () => {
            null === cX || void 0 === cX || cX(), RX.searchFor(null)
          },
          children: LX
        }), aX, RX.shown ? AX : (0, dX.jsxs)(dX.Fragment, {
          children: [(0, dX.jsx)(zn, {
            browser: RX,
            recentLabel: iX,
            children: LX
          }), RX.browsing ? (0, dX.jsx)(un, {
            items: RX.catalogue,
            query: RX.query,
            onPick: RX.pickItem
          }) : AX]
        })]
      })
    }

    function Jn(XX, RX) {
      const CX = XX.map((XX => {
        let {
          meta: RX
        } = XX;
        return RX.pricePerItem
      }));
      return "min" === RX ? Math.min(...CX) : Math.max(...CX)
    }
    var pn = CX(7558);
    const Bn = (0, fX.memo)((function(XX) {
      var RX;
      const {
        t: CX
      } = (0, AX.E)(), fX = null === XX.seller, aX = XX.quantity * XX.pricePerItem;
      return (0, dX.jsxs)("div", {
        className: XX.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, dX.jsx)(Ya, {
          item: XX.item,
          amount: XX.quantity,
          size: XX.grid ? "big" : "normal",
          tier: XX.tier
        }), (0, dX.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, dX.jsx)("b", {
            children: (0, dX.jsx)(Ba.e, {
              text: null !== (RX = XX.title) && void 0 !== RX ? RX : `${XX.quantity}x ${XX.item}`
            })
          }), (0, dX.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, dX.jsx)("span", {
              children: fX ? CX("smpShop:you") : (0, dX.jsx)(Ba.e, {
                text: [{
                  entityName: XX.seller
                }]
              })
            }), (0, dX.jsx)("span", {
              children: CX("smpShop:timeLeft", {
                time: Ln(XX.expiresAt)
              })
            })]
          })]
        }), (0, dX.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, dX.jsx)(Da, {
            amount: XX.pricePerItem
          }), (0, dX.jsx)("small", {
            children: CX("smpShop:each")
          })]
        }), (0, dX.jsx)(LX.d, {
          className: "SmpBuyButton",
          disabled: fX || !XX.canAfford && !XX.busy,
          loading: XX.busy,
          onClick: () => {
            XX.onBuy(XX.itemKey)
          },
          children: fX ? CX("smpShop:yours") : (0, dX.jsx)(Da, {
            amount: aX
          })
        })]
      })
    }));

    function Vn(XX) {
      let {
        view: RX,
        onChange: CX
      } = XX;
      const {
        t: fX
      } = (0, AX.E)();
      return (0, dX.jsx)(qa.c, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: fX("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, dX.jsx)(oX.c, {
            name: "list"
          }),
          ariaLabel: fX("smpShop:listView")
        }, {
          value: "grid",
          label: (0, dX.jsx)(oX.c, {
            name: "grid-2"
          }),
          ariaLabel: fX("smpShop:gridView")
        }],
        value: RX,
        onChange: CX
      })
    }

    function Mn(XX) {
      let {
        entries: RX,
        view: CX
      } = XX;
      const {
        t: fX
      } = (0, AX.E)(), aX = bn(), nX = "grid" === CX;
      return (0, dX.jsxs)(dX.Fragment, {
        children: [!nX && (0, dX.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, dX.jsx)("span", {}), (0, dX.jsx)("span", {
            children: fX("smpShop:columnItem")
          }), (0, dX.jsx)("span", {
            children: fX("smpShop:columnPriceEach")
          }), (0, dX.jsx)("span", {
            children: fX("smpShop:columnTotal")
          })]
        }), (0, dX.jsx)(Qn.b, {
          lazyLoadedClassName: nX ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: nn,
          observerUpdateDeps: [RX.length],
          children: RX.map((XX => {
            var RX, CX;
            let {
              key: fX,
              item: AX,
              meta: oX
            } = XX;
            const iX = oX.quantity * oX.pricePerItem;
            return (0, dX.jsx)(Bn, {
              itemKey: fX,
              item: oX.item,
              title: AX.customTitle,
              quantity: oX.quantity,
              pricePerItem: oX.pricePerItem,
              seller: oX.seller,
              expiresAt: oX.expiresAt,
              tier: null !== (RX = null === (CX = AX.enchant) || void 0 === CX ? void 0 : CX.tier) && void 0 !== RX ? RX : null,
              busy: aX.isPending(fX) || null !== oX.seller && !1 === AX.canBuy,
              canAfford: aX.canAfford(AX, iX),
              grid: nX,
              onBuy: aX.act
            }, fX)
          }))
        }, CX)]
      })
    }
    const Un = [1, 10, 100],
      Fn = [1, 10, 100, 999];

    function xn(XX) {
      var RX, CX, aX, iX, cX, hX, PX, GX, NX, eX;
      const {
        t: bX
      } = (0, AX.E)(), QX = bn(), {
        creator: TX,
        mode: uX
      } = XX, [SX, zX] = (0, fX.useState)(null !== (RX = null === TX || void 0 === TX ? void 0 : TX.meta.item) && void 0 !== RX ? RX : null), [WX, ZX] = (0, fX.useState)(1), [JX, pX] = (0, fX.useState)(0), [BX, VX] = (0, fX.useState)(""), [MX, UX] = (0, fX.useState)(0), FX = (0, fX.useRef)(SX), xX = (0, fX.useRef)(!1), [yX, kX] = (0, fX.useState)(!1), mX = null !== (CX = null === TX || void 0 === TX ? void 0 : TX.meta.item) && void 0 !== CX ? CX : null, vX = null !== (aX = null === TX || void 0 === TX ? void 0 : TX.meta.owned) && void 0 !== aX ? aX : 0;
      (0, fX.useEffect)((() => {
        XX.searching || null === mX || mX === FX.current || (FX.current = mX, xX.current = !1, zX(mX), pX(0), ZX("list" === uX ? Math.max(1, vX) : 1))
      }), [mX, XX.searching]);
      const KX = !!TX && !!SX && TX.meta.item === SX,
        qX = KX ? TX.meta.owned : null !== (iX = null === (cX = XX.inventory) || void 0 === cX || null === (hX = cX.find((XX => XX.item === SX))) || void 0 === hX ? void 0 : hX.quantity) && void 0 !== iX ? iX : 0,
        lX = "list" === uX ? Math.max(1, qX) : 45954,
        YX = null !== (PX = XX.prices[0]) && void 0 !== PX ? PX : null,
        DX = XX.prices.length ? Math.round(XX.prices.reduce(((XX, RX) => XX + RX), 0) / XX.prices.length) : null,
        IX = null === (GX = XX.inventory) || void 0 === GX || null === (NX = GX.find((XX => XX.item === SX))) || void 0 === NX ? void 0 : NX.sellPrice;
      (0, fX.useEffect)((() => {
        var XX;
        KX && (ZX((XX => "list" === uX ? Math.min(Math.max(1, XX), Math.max(1, qX)) : XX)), xX.current || pX(null !== (XX = null !== YX && void 0 !== YX ? YX : DX) && void 0 !== XX ? XX : Math.max(1, null !== IX && void 0 !== IX ? IX : 1)))
      }), [KX, qX, SX, YX, DX]);
      const wX = XX => {
          xX.current = !0, pX(XX)
        },
        HX = RX => {
          var CX, fX, aX;
          FX.current = RX, xX.current = !1, kX(!1), VX(""), UX((XX => XX + 1)), zX(RX), pX(0), ZX("list" === uX && null !== (CX = null === (fX = XX.inventory) || void 0 === fX || null === (aX = fX.find((XX => XX.item === RX))) || void 0 === aX ? void 0 : aX.quantity) && void 0 !== CX ? CX : 1), (null === TX || void 0 === TX ? void 0 : TX.meta.item) !== RX && XX.onPickItem(RX)
        },
        sX = WX * JX,
        OX = "list" === uX && null !== TX && void 0 !== TX && TX.meta.fee ? function(XX, RX) {
          const CX = Math.max(0, RX - XX.taxFreeAllowance);
          return Math.ceil(Math.round(CX * XX.rate * 1e6) / 1e6)
        }(TX.meta.fee, sX) : 0,
        gX = !!TX && QX.isPending(TX.key),
        EX = KX && !XX.searching && WX >= 1 && JX >= 1 && ("order" === uX || qX >= WX) && !gX,
        tX = !!SX && !KX && !XX.searching && WX >= 1 && JX >= 1,
        rX = () => {
          EX ? QX.act(TX.key, `${WX}|${JX}`) : tX && (XX.onPickItem(SX), kX(!0))
        };
      (0, fX.useEffect)((() => {
        yX && KX && !XX.searching && (kX(!1), rX())
      }), [yX, KX, XX.searching]);
      const XR = !!SX && !KX && (XX.searching || yX),
        RR = SX ? Pn(XX.names, SX) : "",
        CR = (0, fX.useMemo)((() => hn(XX.catalogue, BX).slice(0, 8)), [XX.catalogue, BX]),
        fR = ("list" === uX ? Un.filter((XX => XX < qX)) : Fn).map((XX => ({
          value: XX,
          label: String(XX)
        })));
      "list" === uX && qX > 0 && fR.push({
        value: qX,
        label: bX("smpShop:all", {
          count: qX
        })
      });
      const aR = [];
      return null !== YX && (YX > 1 && aR.push({
        value: YX - 1,
        label: bX("smpShop:undercut", {
          price: Ka(YX - 1)
        })
      }), aR.push({
        value: YX,
        label: bX("smpShop:lowest", {
          price: Ka(YX)
        })
      })), null !== DX && DX !== YX && aR.push({
        value: DX,
        label: bX("smpShop:average", {
          price: Ka(DX)
        })
      }), (0, dX.jsxs)("div", {
        className: "SmpTradeForm",
        children: [(0, dX.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, dX.jsx)("b", {
            children: bX("list" === uX ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, dX.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": bX("smpShop:close"),
            onClick: XX.onClose,
            children: (0, dX.jsx)(oX.c, {
              name: "xmark"
            })
          })]
        }), "list" === uX && (0, dX.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (eX = XX.inventory) && void 0 !== eX && eX.length ? XX.inventory.map((XX => {
            let {
              item: RX,
              quantity: CX
            } = XX;
            return (0, dX.jsx)("button", {
              type: "button",
              title: RX,
              className: nX()("SmpPickerSlot", {
                SmpPickerSlotOn: RX === SX
              }),
              onClick: () => {
                HX(RX)
              },
              children: (0, dX.jsx)(Ya, {
                item: RX,
                amount: CX
              })
            }, RX)
          })) : (0, dX.jsx)("span", {
            className: "SmpMuted",
            children: bX("smpShop:nothingToList")
          })
        }), ("list" === uX || !SX) && (0, dX.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, dX.jsx)(jX.c, {
            className: "SmpSearchInput",
            placeholderText: bX("list" === uX ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: BX,
            onValueChange: VX,
            blurOnEnter: !0,
            onEnter: () => {
              CR[0] && HX(CR[0].name)
            }
          }, MX), CR.length > 0 && (0, dX.jsx)("div", {
            className: "SmpPicker",
            children: CR.map((XX => {
              let {
                name: RX
              } = XX;
              return (0, dX.jsx)("button", {
                type: "button",
                title: RX,
                className: nX()("SmpPickerSlot", {
                  SmpPickerSlotOn: RX === SX
                }),
                onClick: () => {
                  HX(RX)
                },
                children: (0, dX.jsx)(Ya, {
                  item: RX
                })
              }, RX)
            }))
          })]
        }), SX && (0, dX.jsxs)(dX.Fragment, {
          children: [(0, dX.jsxs)("div", {
            className: "SmpPickedName",
            children: [RR, XR && (0, dX.jsx)(Oa, {})]
          }), (0, dX.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, dX.jsxs)("div", {
              className: "SmpField",
              children: [(0, dX.jsxs)("span", {
                children: [bX("smpShop:quantity"), "list" === uX && KX && (0, dX.jsx)("small", {
                  children: bX("smpShop:youHave", {
                    count: qX
                  })
                })]
              }), (0, dX.jsx)(ga, {
                value: WX,
                onChange: ZX,
                max: lX,
                label: bX("smpShop:quantity")
              }), (0, dX.jsx)(sa, {
                options: fR,
                value: WX,
                onChange: ZX,
                ariaLabel: bX("smpShop:quantity")
              })]
            }), (0, dX.jsxs)("div", {
              className: "SmpField",
              children: [(0, dX.jsx)("span", {
                children: bX("smpShop:pricePerItem")
              }), (0, dX.jsx)(ga, {
                value: Math.max(1, JX),
                onChange: wX,
                max: 9999999,
                step: Ea,
                label: bX("smpShop:pricePerItem")
              }), (0, dX.jsx)(sa, {
                options: aR,
                value: JX,
                onChange: wX,
                ariaLabel: bX("smpShop:pricePerItem")
              })]
            })]
          }), "list" === uX && (0, dX.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, dX.jsxs)("span", {
              children: [bX("smpShop:youGet"), " ", (0, dX.jsx)(Da, {
                amount: Math.max(0, sX - OX),
                exact: !0
              })]
            }), (0, dX.jsx)("small", {
              children: OX > 0 ? bX("smpShop:listingFee", {
                fee: OX.toLocaleString("en-US")
              }) : bX("smpShop:listingRules")
            })]
          }), (0, dX.jsx)(LX.r, {
            className: "SmpSubmit",
            disabled: !EX && !tX && !gX,
            loading: gX || XR || KX && XX.searching,
            onClick: rX,
            children: "list" === uX ? bX("smpShop:listButton", {
              count: WX,
              item: RR
            }) : (0, dX.jsxs)(dX.Fragment, {
              children: [bX("smpShop:orderButton", {
                count: WX,
                item: RR
              }), " ", JX >= 1 && (0, dX.jsx)(Da, {
                amount: sX
              })]
            })
          })]
        })]
      })
    }

    function yn() {
      var XX;
      const {
        t: RX
      } = (0, AX.E)(), CX = bn(), aX = null === (XX = CX.shopInfo[CX.categoryKey]) || void 0 === XX ? void 0 : XX.items, nX = an(aX, "search"), oX = an(aX, "creator"), iX = fn(aX, "enchantedCreator"), cX = fn(aX, "listing"), hX = an(aX, "empty"), PX = jn(nX, cX.length > 0 || null !== hX), {
        searched: GX,
        shown: NX,
        loading: eX
      } = PX, [bX, QX] = (0, fX.useState)(!1), [TX, uX] = function() {
        const [XX, RX] = (0, pn.b)("smpMarketView", "list");
        return ["grid" === XX ? "grid" : "list", RX]
      }(), jX = "grid" === TX, SX = (0, fX.useMemo)((() => cX.filter((XX => {
        let {
          meta: RX
        } = XX;
        return null !== RX.seller && RX.item === GX
      })).map((XX => {
        let {
          meta: RX
        } = XX;
        return RX.pricePerItem
      })).sort(((XX, RX) => XX - RX))), [cX, GX]), zX = (0, fX.useMemo)((() => {
        const XX = new Set(PX.catalogue.map((XX => {
          let {
            name: RX
          } = XX;
          return RX
        })));
        return function(XX) {
          for (const RX in XX)
            if ("sell" === XX[RX].smp) return fn(XX[RX].items, "sell").filter((XX => {
              let {
                item: RX
              } = XX;
              return !RX.enchant
            })).map((XX => {
              let {
                meta: RX
              } = XX;
              return {
                item: RX.item,
                quantity: RX.quantity,
                sellPrice: RX.pricePerItem
              }
            }));
          return []
        }(CX.shopInfo).filter((RX => {
          let {
            item: CX
          } = RX;
          return XX.has(CX)
        }))
      }), [CX.shopInfo, PX.catalogue]);
      return (0, dX.jsx)(Zn, {
        browser: PX,
        className: "SmpMarketTab",
        recentLabel: RX("smpShop:recentlyListed"),
        action: (0, dX.jsx)(LX.r, {
          className: "SmpSellButton",
          onClick: () => {
            QX((XX => !XX))
          },
          children: RX("smpShop:sell")
        }),
        above: bX && (0, dX.jsxs)(dX.Fragment, {
          children: [(0, dX.jsx)(xn, {
            mode: "list",
            creator: oX,
            inventory: zX,
            catalogue: PX.catalogue,
            names: PX.names,
            searching: eX,
            prices: SX,
            onPickItem: PX.searchFor,
            onClose: () => {
              QX(!1)
            }
          }), iX.length > 0 && (0, dX.jsx)(kn, {
            entries: iX
          })]
        }),
        listControls: (0, dX.jsx)(Vn, {
          view: TX,
          onChange: uX
        }),
        summary: NX && (cX.length > 0 ? RX(1 === cX.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: cX.length,
          price: Ka(Jn(cX, "min"))
        }) : RX("smpShop:noOneSelling", {
          item: Pn(PX.names, NX)
        })),
        list: eX ? (0, dX.jsx)(Ia, {
          grid: jX
        }) : cX.length > 0 ? (0, dX.jsx)(Mn, {
          entries: cX,
          view: TX
        }) : hX ? (0, dX.jsx)(Ha, {
          entry: hX
        }) : (0, dX.jsx)(Ia, {
          count: 3,
          grid: jX
        })
      })
    }

    function kn(XX) {
      let {
        entries: RX
      } = XX;
      const {
        t: CX
      } = (0, AX.E)(), aX = bn(), [nX, oX] = (0, fX.useState)({});
      return (0, dX.jsx)("div", {
        className: "SmpList",
        children: RX.map((XX => {
          var RX, fX, AX;
          let {
            key: iX,
            item: cX,
            meta: hX
          } = XX;
          const PX = null !== (RX = nX[iX]) && void 0 !== RX ? RX : 1;
          return (0, dX.jsxs)("div", {
            className: "SmpRow",
            children: [(0, dX.jsx)(Ya, {
              item: hX.item,
              amount: hX.quantity,
              tier: null !== (fX = null === (AX = cX.enchant) || void 0 === AX ? void 0 : AX.tier) && void 0 !== fX ? fX : null
            }), (0, dX.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, dX.jsx)("b", {
                children: (0, dX.jsx)(Ba.e, {
                  text: cX.customTitle
                })
              }), (0, dX.jsx)("small", {
                children: CX("smpShop:enchantedListing")
              })]
            }), (0, dX.jsx)(ga, {
              value: PX,
              onChange: XX => {
                oX({
                  ...nX,
                  [iX]: XX
                })
              },
              max: 9999999,
              step: Ea,
              label: CX("smpShop:pricePerItem")
            }), (0, dX.jsxs)(LX.r, {
              loading: aX.isPending(iX),
              onClick: () => {
                aX.act(iX, String(PX))
              },
              children: [CX("smpShop:list"), " ", (0, dX.jsx)(Da, {
                amount: PX
              })]
            })]
          }, iX)
        }))
      })
    }
    const mn = (0, fX.memo)((function(XX) {
      let {
        itemKey: RX,
        item: CX,
        quantity: fX,
        pricePerItem: aX,
        tier: AX,
        selected: oX,
        onSelect: iX
      } = XX;
      return (0, dX.jsxs)("button", {
        type: "button",
        className: nX()("SmpInventorySlot", {
          SmpInventorySlotOn: oX
        }),
        title: CX,
        onClick: () => {
          iX(RX)
        },
        children: [(0, dX.jsx)(Ya, {
          item: CX,
          amount: fX,
          tier: AX
        }), (0, dX.jsx)(Da, {
          amount: aX
        })]
      })
    }));

    function vn() {
      var XX;
      const {
        t: RX
      } = (0, AX.E)(), CX = bn(), aX = null === (XX = CX.shopInfo[CX.categoryKey]) || void 0 === XX ? void 0 : XX.items, oX = fn(aX, "sell"), iX = an(aX, "empty"), [LX, cX] = (0, fX.useState)(null), [hX, PX] = (0, fX.useState)({}), GX = oX.find((XX => {
        let {
          key: RX
        } = XX;
        return RX === LX
      }));
      return 0 === oX.length ? (0, dX.jsx)("div", {
        className: "SmpScreen",
        children: (0, dX.jsx)(wa, {
          title: iX ? (0, dX.jsx)(Ba.e, {
            text: iX.item.customTitle
          }) : RX("smpShop:nothingToSell"),
          children: iX && (0, dX.jsx)(Ba.e, {
            text: iX.item.description
          })
        })
      }) : (0, dX.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, dX.jsx)("div", {
          className: "SmpInventoryGrid",
          children: oX.map((XX => {
            var RX, CX;
            let {
              key: fX,
              item: aX,
              meta: nX
            } = XX;
            return (0, dX.jsx)(mn, {
              itemKey: fX,
              item: nX.item,
              quantity: nX.quantity,
              pricePerItem: nX.pricePerItem,
              tier: null !== (RX = null === (CX = aX.enchant) || void 0 === CX ? void 0 : CX.tier) && void 0 !== RX ? RX : null,
              selected: fX === LX,
              onSelect: cX
            }, fX)
          }))
        }), (0, dX.jsx)("div", {
          className: nX()("SmpSellBar", {
            SmpSellBarIdle: !GX
          }),
          children: GX ? (0, dX.jsx)(Kn, {
            entry: GX,
            choice: Gn(GX.item, hX[GX.key]),
            onChoose: XX => {
              PX({
                ...hX,
                [GX.key]: XX
              })
            }
          }) : (0, dX.jsx)("span", {
            className: "SmpMuted",
            children: RX("smpShop:tapToSell")
          })
        })]
      })
    }

    function Kn(XX) {
      var RX, CX, fX, aX;
      let {
        entry: nX,
        choice: oX,
        onChoose: iX
      } = XX;
      const {
        t: cX
      } = (0, AX.E)(), hX = bn(), {
        key: PX,
        item: GX,
        meta: NX
      } = nX, eX = cn("dropdown" === (null === (RX = GX.userInput) || void 0 === RX ? void 0 : RX.type) ? GX.userInput.dropdownOptions : []), bX = null === oX ? 0 : -(0, Wa.e)(GX, oX);
      return (0, dX.jsxs)(dX.Fragment, {
        children: [(0, dX.jsx)(Ya, {
          item: NX.item,
          amount: NX.quantity,
          tier: null !== (CX = null === (fX = GX.enchant) || void 0 === fX ? void 0 : fX.tier) && void 0 !== CX ? CX : null
        }), (0, dX.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, dX.jsx)("b", {
            children: (0, dX.jsx)(Ba.e, {
              text: null !== (aX = GX.customTitle) && void 0 !== aX ? aX : NX.item
            })
          }), (0, dX.jsx)("small", {
            children: cX("smpShop:sellEach", {
              count: NX.quantity
            })
          })]
        }), (0, dX.jsx)(sa, {
          options: eX.map((XX => {
            let {
              label: RX,
              quantity: CX,
              isAll: fX
            } = XX;
            return {
              value: RX,
              label: fX ? cX("smpShop:all", {
                count: CX
              }) : String(CX)
            }
          })),
          value: oX,
          onChange: iX,
          ariaLabel: cX("smpShop:quantity")
        }), (0, dX.jsxs)(LX.r, {
          loading: hX.isPending(PX),
          disabled: null === oX,
          onClick: () => {
            hX.act(PX, oX)
          },
          children: [cX("smpShop:sellButton"), " ", (0, dX.jsx)(Da, {
            amount: bX
          })]
        })]
      })
    }

    function qn() {
      var XX;
      const {
        t: RX
      } = (0, AX.E)(), CX = bn(), fX = null === (XX = CX.shopInfo[CX.categoryKey]) || void 0 === XX ? void 0 : XX.items, aX = fn(fX, "collect"), nX = fn(fX, "myListing"), oX = (XX, RX) => CX.isPending(XX) || !1 === RX.canBuy;
      return (0, dX.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, dX.jsx)("h3", {
          className: "SmpSectionTitle",
          children: RX("smpShop:readyToCollect")
        }), aX.length > 0 ? (0, dX.jsx)("div", {
          className: "SmpList",
          children: aX.map((XX => {
            var fX, aX;
            let {
              key: nX,
              item: AX,
              meta: iX
            } = XX;
            return (0, dX.jsxs)("div", {
              className: "SmpRow",
              children: [(0, dX.jsx)(Ya, {
                item: "sold" === iX.type ? "Gold Coin" : iX.item,
                amount: "sold" === iX.type ? 0 : iX.quantity,
                tier: null !== (fX = null === (aX = AX.enchant) || void 0 === aX ? void 0 : aX.tier) && void 0 !== fX ? fX : null
              }), (0, dX.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, dX.jsx)("b", {
                  children: (0, dX.jsx)(Ba.e, {
                    text: AX.customTitle
                  })
                }), (0, dX.jsx)("small", {
                  children: (0, dX.jsx)(Ba.e, {
                    text: AX.description
                  })
                })]
              }), (0, dX.jsx)(LX.n, {
                loading: oX(nX, AX),
                onClick: () => {
                  CX.act(nX)
                },
                children: RX("smpShop:collect")
              })]
            }, nX)
          }))
        }) : (0, dX.jsx)(wa, {
          title: RX("smpShop:nothingToCollect"),
          children: RX("smpShop:nothingToCollectHint")
        }), (0, dX.jsx)("h3", {
          className: "SmpSectionTitle",
          children: RX("smpShop:activeListings", {
            count: nX.length
          })
        }), nX.length > 0 ? (0, dX.jsx)("div", {
          className: "SmpList",
          children: nX.map((XX => {
            var fX, aX;
            let {
              key: nX,
              item: AX,
              meta: iX
            } = XX;
            return (0, dX.jsxs)("div", {
              className: "SmpRow",
              children: [(0, dX.jsx)(Ya, {
                item: iX.item,
                amount: iX.quantity,
                tier: null !== (fX = null === (aX = AX.enchant) || void 0 === aX ? void 0 : aX.tier) && void 0 !== fX ? fX : null
              }), (0, dX.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, dX.jsx)("b", {
                  children: (0, dX.jsx)(Ba.e, {
                    text: AX.customTitle
                  })
                }), (0, dX.jsx)("small", {
                  children: RX("smpShop:timeLeft", {
                    time: Ln(iX.expiresAt)
                  })
                })]
              }), (0, dX.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, dX.jsx)(Da, {
                  amount: iX.pricePerItem
                }), (0, dX.jsx)("small", {
                  children: RX("smpShop:each")
                })]
              }), (0, dX.jsx)(LX.I, {
                loading: oX(nX, AX),
                onClick: () => {
                  CX.act(nX)
                },
                children: RX("smpShop:cancel")
              })]
            }, nX)
          }))
        }) : (0, dX.jsx)(wa, {
          title: RX("smpShop:noActiveListings"),
          children: RX("smpShop:noActiveListingsHint")
        })]
      })
    }

    function Yn(XX) {
      let {
        done: RX,
        of: CX
      } = XX;
      return (0, dX.jsx)("span", {
        className: "SmpProgress",
        children: (0, dX.jsx)("i", {
          style: {
            width: `${Math.min(100,RX/Math.max(1,CX)*100)}%`
          }
        })
      })
    }

    function Dn(XX) {
      var RX, CX, fX;
      let {
        entry: aX,
        choice: nX,
        onChoose: oX
      } = XX;
      const {
        t: iX
      } = (0, AX.E)(), cX = bn(), {
        key: hX,
        item: PX,
        meta: GX
      } = aX, NX = "dropdown" === (null === (RX = PX.userInput) || void 0 === RX ? void 0 : RX.type) ? PX.userInput.dropdownOptions : [], eX = !0 === GX.processing, bX = null !== GX.creator && (GX.owned > 0 || eX), QX = bX && GX.owned > 0 ? cn(NX) : [], TX = null === nX ? 0 : null !== (CX = null === (fX = QX.find((XX => XX.label === nX))) || void 0 === fX ? void 0 : fX.quantity) && void 0 !== CX ? CX : 0;
      return (0, dX.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, dX.jsx)(Ya, {
          item: GX.item
        }), (0, dX.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, dX.jsx)("b", {
            children: (0, dX.jsx)(Ba.e, {
              text: PX.customTitle
            })
          }), (0, dX.jsxs)("small", {
            children: [(0, dX.jsx)(Da, {
              amount: GX.pricePerItem
            }), " ", iX("smpShop:each"), " \xb7", " ", null === GX.creator ? iX("smpShop:you") : (0, dX.jsx)(Ba.e, {
              text: [{
                entityName: GX.creator
              }]
            })]
          }), (0, dX.jsx)(Yn, {
            done: GX.delivered,
            of: GX.wanted
          })]
        }), bX ? (0, dX.jsxs)(dX.Fragment, {
          children: [(0, dX.jsx)(sa, {
            options: QX.map((XX => {
              let {
                label: RX,
                quantity: CX,
                isAll: fX
              } = XX;
              return {
                value: RX,
                label: fX ? iX("smpShop:max", {
                  count: CX
                }) : String(CX)
              }
            })),
            value: nX,
            onChange: oX,
            ariaLabel: iX("smpShop:quantity")
          }), (0, dX.jsxs)(LX.r, {
            loading: cX.isPending(hX) || eX,
            disabled: null === nX,
            onClick: () => {
              cX.act(hX, nX)
            },
            children: [iX("smpShop:deliver"), " ", (0, dX.jsx)(Da, {
              amount: TX * GX.pricePerItem
            })]
          })]
        }) : (0, dX.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === GX.creator ? iX("smpShop:yourOrder") : iX("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function In() {
      var XX;
      const {
        t: RX
      } = (0, AX.E)(), CX = bn(), aX = null === (XX = CX.shopInfo[CX.categoryKey]) || void 0 === XX ? void 0 : XX.items, nX = an(aX, "search"), oX = an(aX, "creator"), iX = fn(aX, "order"), cX = an(aX, "empty"), hX = jn(nX, iX.length > 0 || null !== cX), [PX, GX] = (0, fX.useState)(!1), [NX, eX] = (0, fX.useState)({});
      return (0, dX.jsx)(Zn, {
        browser: hX,
        recentLabel: RX("smpShop:recentOrders"),
        action: (0, dX.jsx)(LX.r, {
          onClick: () => {
            GX((XX => !XX))
          },
          children: RX("smpShop:createOrder")
        }),
        above: PX && (0, dX.jsx)(xn, {
          mode: "order",
          creator: oX,
          catalogue: hX.catalogue,
          names: hX.names,
          searching: hX.loading,
          prices: [],
          onPickItem: hX.searchFor,
          onClose: () => {
            GX(!1)
          }
        }),
        onBack: () => {
          GX(!1)
        },
        summary: iX.length > 0 && RX(1 === iX.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: iX.length,
          price: Ka(Jn(iX, "max"))
        }),
        list: hX.loading ? (0, dX.jsx)(Ia, {}) : iX.length > 0 ? (0, dX.jsx)(Qn.b, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: nn,
          observerUpdateDeps: [iX.length],
          children: iX.map((XX => (0, dX.jsx)(Dn, {
            entry: XX,
            choice: Gn(XX.item, NX[XX.key]),
            onChoose: RX => {
              eX({
                ...NX,
                [XX.key]: RX
              })
            }
          }, XX.key)))
        }) : cX ? (0, dX.jsx)(Ha, {
          entry: cX
        }) : (0, dX.jsx)(Ia, {
          count: 3
        })
      })
    }

    function wn() {
      var XX;
      const {
        t: RX
      } = (0, AX.E)(), CX = bn(), fX = fn(null === (XX = CX.shopInfo[CX.categoryKey]) || void 0 === XX ? void 0 : XX.items, "myOrder");
      return 0 === fX.length ? (0, dX.jsx)("div", {
        className: "SmpScreen",
        children: (0, dX.jsx)(wa, {
          title: RX("smpShop:noOrders"),
          children: RX("smpShop:noOrdersHint")
        })
      }) : (0, dX.jsx)("div", {
        className: "SmpScreen",
        children: (0, dX.jsx)("div", {
          className: "SmpList",
          children: fX.map((XX => {
            let {
              key: fX,
              item: aX,
              meta: nX
            } = XX;
            const AX = CX.isPending(fX) || !1 === aX.canBuy;
            return (0, dX.jsxs)("div", {
              className: "SmpRow",
              children: [(0, dX.jsx)(Ya, {
                item: nX.item,
                amount: nX.collectable
              }), (0, dX.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, dX.jsx)("b", {
                  children: (0, dX.jsx)(Ba.e, {
                    text: aX.customTitle
                  })
                }), (0, dX.jsxs)("small", {
                  children: [(0, dX.jsx)(Da, {
                    amount: nX.pricePerItem
                  }), " ", RX("smpShop:each"), nX.collectable > 0 && ` \xb7 ${RX("smpShop:readyCount",{count:nX.collectable})}`]
                }), (0, dX.jsx)(Yn, {
                  done: nX.delivered,
                  of: nX.wanted
                })]
              }), nX.collectable > 0 ? (0, dX.jsx)(LX.n, {
                loading: AX,
                onClick: () => {
                  CX.act(fX)
                },
                children: RX("smpShop:collectCount", {
                  count: nX.collectable
                })
              }) : (0, dX.jsx)(LX.I, {
                loading: AX,
                onClick: () => {
                  CX.act(fX)
                },
                children: RX("smpShop:cancel")
              })]
            }, fX)
          }))
        })
      })
    }
    const Hn = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      sn = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function On(XX, RX) {
      let CX = !1;
      const fX = {};
      for (const aX in XX) RX(aX, XX[aX]) ? fX[aX] = XX[aX] : CX = !0;
      return CX ? fX : XX
    }

    function gn(XX) {
      var RX, CX, aX, iX;
      const {
        show: LX,
        shopInfo: cX,
        selectedCategoryKey: hX
      } = XX, {
        t: PX
      } = (0, AX.E)(), GX = null !== hX && void 0 !== hX ? hX : "", NX = Cn(cX, GX), eX = null === (RX = cX[GX]) || void 0 === RX ? void 0 : RX.items, bX = null !== NX, [QX, TX] = (0, fX.useState)({}), [uX, jX] = (0, fX.useState)([]), [SX, zX] = (0, fX.useState)(!1), [WX, ZX] = (0, fX.useState)(null), [, JX] = (0, fX.useState)(0), pX = (0, fX.useRef)(0), BX = (0, fX.useRef)({}), VX = (0, fX.useRef)({
        items: eX,
        pending: QX,
        shopInfo: cX,
        active: bX,
        show: LX,
        canAfford: XX.canAfford,
        buy: XX.buy
      });
      VX.current = {
        items: eX,
        pending: QX,
        shopInfo: cX,
        active: bX,
        show: LX,
        canAfford: XX.canAfford,
        buy: XX.buy
      };
      const MX = (0, fX.useCallback)((XX => {
        pX.current++;
        const RX = pX.current;
        jX((CX => [{
          id: RX,
          text: XX
        }, ...CX].slice(0, 8))), ZX(RX)
      }), []);
      (0, fX.useEffect)((() => {
        if (null === WX) return;
        const XX = setTimeout((() => {
          ZX(null)
        }), 3e3);
        return () => {
          clearTimeout(XX)
        }
      }), [WX]), (0, fX.useEffect)((() => {
        const RX = XX.message;
        if (!RX) return;
        const {
          shopInfo: CX,
          active: fX,
          items: aX
        } = VX.current, nX = null !== RX.categoryKey ? null !== Cn(CX, RX.categoryKey) : fX;
        (nX || fX) && MX(RX.text), nX && TX((XX => On(XX, (XX => {
          var RX, CX;
          return !Hn.has(null === aX || void 0 === aX || null === (RX = aX[XX]) || void 0 === RX || null === (CX = RX.smp) || void 0 === CX ? void 0 : CX.kind)
        }))))
      }), [XX.message, MX]), (0, fX.useEffect)((() => {
        TX((XX => On(XX, ((XX, RX) => Nn(null === eX || void 0 === eX ? void 0 : eX[XX]) === RX.snapshot))))
      }), [cX, eX]);
      const UX = Object.keys(QX).length > 0;
      (0, fX.useEffect)((() => {
        if (!UX) return;
        const XX = setInterval((() => {
          const {
            pending: XX,
            items: RX,
            show: CX
          } = VX.current;
          if (!CX) return;
          JX((XX => XX + 1));
          const fX = Date.now(),
            aX = Object.keys(XX).filter((CX => fX - XX[CX].at >= 12e3 && Nn(null === RX || void 0 === RX ? void 0 : RX[CX]) === XX[CX].snapshot));
          if (0 === aX.length) return;
          const nX = aX.some((CX => {
            var fX, aX;
            return "search" !== (null === RX || void 0 === RX || null === (fX = RX[CX]) || void 0 === fX || null === (aX = fX.smp) || void 0 === aX ? void 0 : aX.kind) || XX[CX].resend
          }));
          for (const AX of aX) BX.current[AX] = fX;
          TX((XX => On(XX, (XX => !aX.includes(XX))))), nX && MX(PX("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(XX)
        }
      }), [UX]), (0, fX.useEffect)((() => {
        TX({})
      }), [GX]), (0, fX.useEffect)((() => {
        LX || zX(!1)
      }), [LX]);
      const FX = (0, fX.useCallback)((function(XX, RX) {
          let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: fX,
            pending: aX,
            canAfford: nX,
            buy: AX
          } = VX.current, oX = null === fX || void 0 === fX ? void 0 : fX[XX];
          if (!oX || XX in aX || !1 === oX.canBuy) return !1;
          if (!nX(oX, (0, Wa.e)(oX, RX))) return !1;
          AX(XX, oX, RX);
          const iX = {
            snapshot: Nn(oX),
            at: Date.now(),
            resend: CX
          };
          return VX.current.pending = {
            ...VX.current.pending,
            [XX]: iX
          }, TX((RX => ({
            ...RX,
            [XX]: iX
          }))), !0
        }), []),
        xX = (0, fX.useMemo)((() => ({
          shopInfo: cX,
          categoryKey: GX,
          canAfford: XX.canAfford,
          isPending: XX => XX in QX,
          gaveUpAt: XX => {
            var RX;
            return null !== (RX = BX.current[XX]) && void 0 !== RX ? RX : 0
          },
          act: FX,
          notify: MX
        })), [cX, GX, XX.canAfford, QX, FX, MX]),
        yX = Math.min(...Object.values(QX).map((XX => XX.at))),
        kX = UX && Date.now() - yX > 1500,
        mX = uX.length > 1,
        vX = null !== (CX = null === (aX = cX[GX]) || void 0 === aX ? void 0 : aX.customTitle) && void 0 !== CX ? CX : GX,
        KX = null === (iX = cX[GX]) || void 0 === iX ? void 0 : iX.description;
      let qX = null;
      return "market" === NX ? qX = (0, dX.jsx)(yn, {}) : "sell" === NX ? qX = (0, dX.jsx)(vn, {}) : "collect" === NX ? qX = (0, dX.jsx)(qn, {}) : "orders" === NX ? qX = (0, dX.jsx)(In, {}) : "myOrders" === NX && (qX = (0, dX.jsx)(wn, {})), (0, dX.jsx)(en.Provider, {
        value: xX,
        children: (0, dX.jsx)("div", {
          className: "SmpShopHost",
          hidden: !bX,
          children: (0, dX.jsxs)("div", {
            className: "SmpShop",
            children: [(0, dX.jsx)("header", {
              className: "SmpHeader",
              children: (0, dX.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, dX.jsxs)("h2", {
                  children: [NX && (0, dX.jsx)(oX.c, {
                    name: sn[NX]
                  }), PX(vX)]
                }), KX && (0, dX.jsx)("p", {
                  children: (0, dX.jsx)(Ba.e, {
                    text: KX
                  })
                })]
              })
            }), (0, dX.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: LX && qX
            }), (0, dX.jsxs)("button", {
              type: "button",
              className: nX()("SmpStatus", {
                SmpStatusWaiting: UX,
                SmpStatusFresh: !UX && null !== WX,
                SmpStatusHasHistory: mX
              }),
              "aria-live": "polite",
              "aria-expanded": mX ? SX : void 0,
              onClick: () => {
                mX && zX((XX => !XX))
              },
              children: [UX ? (0, dX.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, dX.jsx)(Oa, {}), PX(kX ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : uX[0] ? (0, dX.jsx)("span", {
                className: "SmpStatusText",
                children: (0, dX.jsx)(Ba.e, {
                  text: uX[0].text
                })
              }, uX[0].id) : (0, dX.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: PX("smpShop:ready")
              }), mX && (0, dX.jsx)("small", {
                children: PX("smpShop:recentMessages", {
                  count: uX.length
                })
              })]
            }), SX && mX && (0, dX.jsx)("div", {
              className: "SmpStatusHistory",
              children: uX.map((XX => (0, dX.jsx)("div", {
                children: (0, dX.jsx)(Ba.e, {
                  text: XX.text
                })
              }, XX.id)))
            })]
          })
        })
      })
    }
    var En = CX(2165),
      tn = CX(35507);
    const rn = "\x1floadout";

    function XA(XX) {
      const RX = [];
      for (const CX in XX) {
        const fX = XX[CX].loadout;
        fX && RX.push({
          categoryKey: CX,
          config: fX
        })
      }
      return RX.sort(((XX, RX) => RA(XX.config) - RA(RX.config)))
    }

    function RA(XX) {
      return "gun" === XX.slot ? 0 : XX.tier
    }

    function CA(XX) {
      const RX = [];
      for (const CX of ma(XX)) XX[CX].loadout ? RX.includes(rn) || RX.push(rn) : RX.push(CX);
      return RX
    }

    function fA(XX, RX) {
      const CX = [];
      for (const fX in XX) {
        const aX = XX[fX].loadout;
        (null === aX || void 0 === aX ? void 0 : aX.kind) === RX && CX.push({
          key: fX,
          item: XX[fX],
          meta: aX
        })
      }
      return CX.sort(((XX, RX) => {
        const CX = nA(XX.meta) - nA(RX.meta);
        return 0 !== CX ? CX : XX.meta.free !== RX.meta.free ? XX.meta.free ? -1 : 1 : XX.key.localeCompare(RX.key)
      }))
    }
    const aA = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function nA(XX) {
      return "gun" === XX.kind ? aA.indexOf(XX.gunClass) : 0
    }
    const AA = ["damage", "fireRate", "accuracy"];

    function oA(XX, RX) {
      var CX, fX, aX;
      const nX = tn.e[XX];
      if (!nX) return null;
      const AX = {
        ...nX,
        ...RX
      };
      return {
        damage: AX.damage * (null !== (CX = AX.shotPelletCount) && void 0 !== CX ? CX : 1),
        fireRate: iA(AX.fireRate, null !== (fX = AX.burstCount) && void 0 !== fX ? fX : 1, null !== (aX = AX.burstDelay) && void 0 !== aX ? aX : 0),
        accuracy: -(AX.altInaccuracyStanding + AX.altInaccuracyFromShot),
        clipSize: AX.clipSize
      }
    }

    function iA(XX, RX, CX) {
      return 6e4 * RX / (6e4 / XX + (RX - 1) * CX)
    }

    function LA(XX, RX, CX, fX) {
      if ("accuracy" !== XX) return CX <= 0 ? 1 : RX / CX;
      const aX = Math.sqrt(-fX) - Math.sqrt(-CX);
      return aX <= 0 ? 1 : 1 - (Math.sqrt(-RX) - Math.sqrt(-CX)) / aX * .94
    }

    function cA(XX) {
      let {
        iconName: RX
      } = XX;
      return QX.gameBridge.lookup("isItemName", RX) ? (0, dX.jsx)(pa.b, {
        itemName: RX,
        amount: 1
      }) : (0, dX.jsx)(oX.c, {
        name: RX,
        className: "2x"
      })
    }
    const dA = {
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

    function hA(XX) {
      let {
        entry: RX,
        stats: CX,
        bars: fX,
        compared: aX,
        buy: iX,
        canAfford: LX,
        currency: cX
      } = XX;
      const {
        t: hX
      } = (0, AX.E)(), {
        meta: PX
      } = RX;
      return (0, dX.jsxs)("div", {
        className: nX()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: PX.equipped,
          LoadoutCardLocked: !PX.unlocked
        }),
        children: [!PX.unlocked && (0, dX.jsx)(oX.c, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, dX.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, dX.jsx)(pa.b, {
            itemName: PX.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, dX.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, dX.jsx)("b", {
            children: RX.key
          }), (0, dX.jsxs)("small", {
            children: [hX(dA[PX.gunClass]), CX && (0, dX.jsxs)(dX.Fragment, {
              children: [" \xb7 ", hX("loadoutShop:rounds", {
                count: CX.clipSize
              })]
            })]
          })]
        }), CX && fX && (0, dX.jsx)("div", {
          className: "LoadoutStats",
          children: AA.map((XX => {
            const RX = aX ? function(XX, RX) {
              const CX = Math.max(Math.abs(XX), Math.abs(RX), 1);
              return Math.abs(XX - RX) / CX < .05 ? null : XX > RX ? "better" : "worse"
            }(CX[XX], aX[XX]) : null;
            return (0, dX.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, dX.jsx)("span", {
                children: hX(`loadoutShop:${XX}`)
              }), (0, dX.jsx)("div", {
                className: "LoadoutBar",
                children: (0, dX.jsx)("i", {
                  className: nX()({
                    LoadoutBarBetter: "better" === RX,
                    LoadoutBarWorse: "worse" === RX
                  }),
                  style: {
                    width: 100 * fX[XX] + "%"
                  }
                })
              })]
            }, XX)
          }))
        }), (0, dX.jsx)(GA, {
          entry: RX,
          buy: iX,
          canAfford: LX,
          currency: cX
        })]
      })
    }

    function PA(XX) {
      let {
        entry: RX,
        buy: CX,
        canAfford: fX,
        currency: aX
      } = XX;
      const {
        meta: AX
      } = RX;
      return (0, dX.jsxs)("div", {
        className: nX()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: AX.equipped,
          LoadoutCardLocked: !AX.unlocked
        }),
        children: [!AX.unlocked && (0, dX.jsx)(oX.c, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, dX.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, dX.jsx)(oX.c, {
            name: AX.icon
          })
        }), (0, dX.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, dX.jsx)("b", {
            children: RX.key
          }), (0, dX.jsx)("small", {
            children: AX.description
          })]
        }), (0, dX.jsx)(GA, {
          entry: RX,
          buy: CX,
          canAfford: fX,
          currency: aX
        })]
      })
    }

    function GA(XX) {
      let {
        entry: RX,
        buy: CX,
        canAfford: fX,
        currency: aX
      } = XX;
      const {
        t: iX
      } = (0, AX.E)(), {
        meta: cX,
        item: hX
      } = RX, PX = () => {
        CX(RX.key, hX)
      };
      return (0, dX.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [cX.equipped && (0, dX.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, dX.jsx)(oX.c, {
            name: "check"
          }), iX("loadoutShop:equipped")]
        }), cX.unlocked && !cX.equipped && (0, dX.jsxs)(dX.Fragment, {
          children: [(0, dX.jsx)("span", {
            className: "LoadoutCardState",
            children: cX.free ? iX("loadoutShop:free") : iX("loadoutShop:owned")
          }), (0, dX.jsx)(LX.d, {
            className: "LoadoutCardButton",
            disabled: !fX,
            onClick: PX,
            children: iX("loadoutShop:equip")
          })]
        }), !cX.unlocked && (0, dX.jsxs)(dX.Fragment, {
          children: [(0, dX.jsxs)("span", {
            className: nX()("LoadoutPrice", {
              LoadoutPriceShort: !fX
            }),
            children: [aX && (0, dX.jsx)("span", {
              className: "LoadoutPriceIcon",
              style: {
                color: aX.iconColour
              },
              children: (0, dX.jsx)(cA, {
                iconName: aX.icon
              })
            }), hX.cost]
          }), (0, dX.jsx)(LX.n, {
            className: "LoadoutCardButton",
            disabled: !fX,
            onClick: PX,
            children: iX("loadoutShop:unlock")
          })]
        })]
      })
    }

    function NA(XX) {
      let {
        shopInfo: RX,
        selectedCategoryKey: CX,
        selectCategory: aX,
        buy: nX,
        canAfford: oX,
        currencyAmounts: iX
      } = XX;
      const {
        t: LX
      } = (0, AX.E)(), cX = XA(RX), {
        loadout: hX,
        items: PX
      } = RX[CX], GX = XX => oX(XX, (0, Wa.e)(XX, null)), NX = {
        buy: (XX, RX) => {
          GX(RX) && nX(XX, RX)
        },
        affordable: GX,
        currencyAmounts: iX
      };
      return (0, dX.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, dX.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, dX.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, dX.jsx)("h2", {
              children: LX("loadoutShop:title")
            }), (0, dX.jsx)("p", {
              children: LX("loadoutShop:subtitle")
            })]
          }), (0, dX.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: cX.map((XX => {
              var nX, AX;
              const {
                config: oX
              } = XX;
              return (0, dX.jsxs)(fX.Fragment, {
                children: ["perk" === oX.slot && (0, dX.jsx)(bA, {
                  points: oX.points,
                  reached: (null !== (nX = null === iX || void 0 === iX || null === (AX = iX[oX.pointsCurrency]) || void 0 === AX ? void 0 : AX.amount) && void 0 !== nX ? nX : 0) >= oX.points
                }), (0, dX.jsx)(QA, {
                  slot: XX,
                  items: RX[XX.categoryKey].items,
                  selected: XX.categoryKey === CX,
                  onClick: () => {
                    aX(XX.categoryKey)
                  }
                })]
              }, XX.categoryKey)
            }))
          }), (0, dX.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === hX || void 0 === hX ? void 0 : hX.slot) && (0, dX.jsx)(uA, {
              items: PX,
              ...NX
            }), "perk" === (null === hX || void 0 === hX ? void 0 : hX.slot) && (0, dX.jsxs)(dX.Fragment, {
              children: [(0, dX.jsx)("p", {
                className: "LoadoutPickerNote",
                children: LX("loadoutShop:tierPicker", {
                  tier: hX.tier,
                  points: hX.points
                })
              }), (0, dX.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: fA(PX, "perk").map((XX => (0, dX.jsx)(PA, {
                  entry: XX,
                  buy: NX.buy,
                  canAfford: GX(XX.item),
                  currency: eA(iX, XX.item)
                }, XX.key)))
              })]
            })]
          })]
        })
      })
    }

    function eA(XX, RX) {
      return RX.currency ? null === XX || void 0 === XX ? void 0 : XX[RX.currency] : void 0
    }

    function bA(XX) {
      let {
        points: RX,
        reached: CX
      } = XX;
      const {
        t: fX
      } = (0, AX.E)();
      return (0, dX.jsxs)("div", {
        className: nX()("LoadoutStep", {
          LoadoutStepReached: CX
        }),
        title: fX("loadoutShop:pointsTooltip", {
          points: RX
        }),
        children: [(0, dX.jsx)(oX.c, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, dX.jsxs)("span", {
          children: [CX && (0, dX.jsx)(oX.c, {
            name: "check"
          }), fX("loadoutShop:points", {
            points: RX
          })]
        })]
      })
    }

    function QA(XX) {
      let {
        slot: RX,
        items: CX,
        selected: fX,
        onClick: aX
      } = XX;
      const {
        t: iX
      } = (0, AX.E)(), {
        config: LX
      } = RX, cX = "gun" === LX.slot ? TA(fA(CX, "gun")) : TA(fA(CX, "perk")), hX = "gun" === LX.slot ? iX("loadoutShop:gun") : iX("loadoutShop:tier", {
        tier: LX.tier
      });
      return (0, dX.jsxs)("button", {
        type: "button",
        className: nX()("LoadoutSlot", {
          LoadoutSlotSelected: fX,
          LoadoutSlotEmpty: !cX
        }),
        "data-pad-tab": !0,
        "data-pad-selected": fX ? "true" : void 0,
        "aria-pressed": fX,
        onClick: aX,
        children: [(0, dX.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === cX || void 0 === cX ? void 0 : cX.meta.kind) && (0, dX.jsx)(pa.b, {
            itemName: cX.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === cX || void 0 === cX ? void 0 : cX.meta.kind) && (0, dX.jsx)(oX.c, {
            name: cX.meta.icon
          }), !cX && (0, dX.jsx)(oX.c, {
            name: "plus"
          })]
        }), (0, dX.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, dX.jsx)("small", {
            children: hX
          }), (0, dX.jsx)("b", {
            children: cX ? cX.key : iX("gun" === LX.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function TA(XX) {
      var RX;
      return null !== (RX = XX.find((XX => XX.meta.equipped))) && void 0 !== RX ? RX : null
    }

    function uA(XX) {
      let {
        items: RX,
        buy: CX,
        affordable: fX,
        currencyAmounts: aX
      } = XX;
      const {
        t: nX
      } = (0, AX.E)(), oX = fA(RX, "gun"), iX = TA(oX), LX = {};
      for (const {
          meta: AX
        }
        of oX) {
        const XX = En.d.get(`${AX.gun}GunStats`),
          RX = oA(AX.gun, XX);
        RX && (LX[AX.gun] = RX)
      }
      const cX = function(XX) {
          const RX = {},
            CX = {};
          for (const aX of AA) {
            RX[aX] = -1 / 0, CX[aX] = 1 / 0;
            for (const fX in XX) RX[aX] = Math.max(RX[aX], XX[fX][aX]), CX[aX] = Math.min(CX[aX], XX[fX][aX])
          }
          const fX = {};
          for (const aX in XX) {
            fX[aX] = {};
            for (const nX of AA) fX[aX][nX] = Math.max(.06, LA(nX, XX[aX][nX], RX[nX], CX[nX]))
          }
          return fX
        }(LX),
        hX = iX ? LX[iX.meta.gun] : void 0,
        [PX, GX] = nX("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, dX.jsxs)(dX.Fragment, {
        children: [iX && (0, dX.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [PX, (0, dX.jsx)("b", {
            className: "LoadoutGold",
            children: iX.key
          }), GX]
        }), (0, dX.jsx)("div", {
          className: "LoadoutGunGrid",
          children: oX.map((XX => (0, dX.jsx)(hA, {
            entry: XX,
            stats: LX[XX.meta.gun],
            bars: cX[XX.meta.gun],
            compared: XX.meta.equipped ? void 0 : hX,
            buy: CX,
            canAfford: fX(XX.item),
            currency: eA(aX, XX.item)
          }, XX.key)))
        })]
      })
    }
    var jA = CX(35523),
      SA = CX(35515);

    function zA(XX) {
      let {
        currency: RX,
        info: CX,
        smaller: aX,
        show: AX
      } = XX;
      const oX = (0, fX.useRef)(null);
      (0, SA.f)(RX, oX, AX);
      const iX = (0, SA.h)(RX, CX.amount);
      return (0, dX.jsxs)("div", {
        className: nX()("ShopCurrencyDiv", {
          SmallText: aX
        }),
        children: [(0, dX.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, dX.jsx)("div", {
            ref: oX,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: CX.iconColour
            },
            children: (0, dX.jsx)(cA, {
              iconName: CX.icon
            })
          }), "\xa0", (0, jA.c)(iX, 6)]
        }), void 0 !== CX.subtext && CX.subtext.length > 0 && (0, dX.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, dX.jsx)(Ba.e, {
            text: CX.subtext
          })
        })]
      })
    }
    class WA {
      constructor(XX) {
        this.info = XX
      }
      static fromShopInfo(XX) {
        const RX = {};
        for (const CX in XX) {
          const fX = !0 === XX[CX].redDot && !0 !== XX[CX].forceRemoveRedDot;
          RX[CX] = {
            redDot: fX,
            items: {}
          };
          for (const aX in XX[CX].items) {
            const fX = XX[CX].items[aX],
              nX = !0 === fX.redDot && !0 !== fX.forceRemoveRedDot;
            RX[CX].items[aX] = {
              redDot: nX
            }
          }
        }
        return new WA(RX)
      }
      anyCategoryHasRedDots() {
        for (const XX in this.info)
          if (this.categoryHasRedDot(XX)) return !0;
        return !1
      }
      doesCategoryExist(XX) {
        return !(0, pC.E)(this.info[XX])
      }
      categoryHasRedDot(XX) {
        return !0 === this.info[XX].redDot
      }
      updateCategoryRedDot(XX, RX) {
        this.info[XX].redDot = RX
      }
      doesItemExist(XX, RX) {
        return this.doesCategoryExist(XX) && !(0, pC.E)(this.info[XX].items[RX])
      }
      itemHasRedDot(XX, RX) {
        return !0 === this.info[XX].items[RX].redDot
      }
      updateItemRedDot(XX, RX, CX) {
        this.info[XX].items[RX].redDot = CX
      }
      shallowCopy() {
        return new WA(this.info)
      }
    }

    function ZA(XX, RX) {
      return `${XX}\x1f${RX}`
    }

    function JA(XX, RX, CX) {
      const fX = WA.fromShopInfo(XX);
      for (const oX in XX) {
        var aX;
        if (CX.doesCategoryExist(oX)) {
          (null === (aX = RX[oX]) || void 0 === aX ? void 0 : aX.redDot) === XX[oX].redDot && fX.updateCategoryRedDot(oX, CX.categoryHasRedDot(oX));
          for (const aX in XX[oX].items) {
            var nX, AX;
            CX.doesItemExist(oX, aX) && ((null === (nX = RX[oX]) || void 0 === nX || null === (AX = nX.items[aX]) || void 0 === AX ? void 0 : AX.redDot) === XX[oX].items[aX].redDot && fX.updateItemRedDot(oX, aX, CX.itemHasRedDot(oX, aX)))
          }
        }
      }
      return fX
    }

    function pA(XX, RX, CX, fX) {
      if (null !== RX && !fX) return RX;
      if (null === CX || !XX[CX]) {
        const RX = ma(XX);
        return RX.length > 0 ? RX[0] : null
      }
      return CX
    }

    function BA(XX, RX, CX) {
      if ((0, pC.E)(XX) || 0 === Object.keys(XX).length) return {
        shopInfo: {},
        redDotInfo: WA.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: fX,
        autoSelectCategory: aX
      } = function(XX) {
        const RX = pX.siteUsedData[pX.siteUsed].adConfig.showRewardedAds,
          CX = {};
        let fX = null;
        for (const aX in XX) {
          const nX = XX[aX],
            AX = {};
          let oX = !1;
          for (const XX in nX.items) {
            const CX = nX.items[XX];
            (0, Wa.k)(CX, RX) && (AX[XX] = CX, oX = !0)
          }
          oX && (CX[aX] = {
            ...nX,
            items: AX
          }, !0 === nX.autoSelectCategory && (fX = aX))
        }
        return {
          shopInfo: CX,
          autoSelectCategory: fX
        }
      }(XX);
      return {
        shopInfo: fX,
        redDotInfo: JA(fX, RX.shopInfo, RX.redDotInfo),
        selectedCategoryKey: pA(fX, aX, RX.selectedCategoryKey, CX)
      }
    }

    function VA(XX, RX, CX, fX, aX) {
      const nX = {},
        AX = (XX, RX, AX, oX) => {
          var iX, LX;
          const cX = ZA(XX, RX),
            dX = null !== (iX = CX[cX]) && void 0 !== iX ? iX : CX[RX];
          if (null !== (LX = oX.userInput) && void 0 !== LX && LX.type) switch (oX.userInput.type) {
            case "dropdown": {
              var hX;
              const XX = !dX || !oX.userInput.dropdownOptions.some((XX => (0, Wa.h)(XX) === dX)),
                RX = oX.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === AX || void 0 === AX || null === (hX = AX.userInput) || void 0 === hX ? void 0 : hX.type) || JSON.stringify(AX.userInput.dropdownOptions) !== JSON.stringify(oX.userInput.dropdownOptions)),
                CX = oX.userInput,
                fX = !(0, pC.E)(CX.initialValue) && CX.dropdownOptions.some((XX => (0, Wa.h)(XX) === CX.initialValue));
              var PX;
              if (XX || RX)
                if (fX) nX[cX] = null !== (PX = oX.userInput.initialValue) && void 0 !== PX ? PX : null;
                else oX.userInput.dropdownOptions.length > 0 ? nX[cX] = (0, Wa.h)(oX.userInput.dropdownOptions[0]) : nX[cX] = null;
              else nX[cX] = dX;
              return
            }
            case "text":
            case "number":
              var GX, NX, eX;
              if ((null === AX || void 0 === AX ? void 0 : AX.userInput) !== oX.userInput) nX[cX] = null !== (GX = null !== (NX = oX.userInput.initialValue) && void 0 !== NX ? NX : dX) && void 0 !== GX ? GX : "";
              else nX[cX] = null !== (eX = null !== dX && void 0 !== dX ? dX : oX.userInput.initialValue) && void 0 !== eX ? eX : "";
              return;
            case "color":
              var bX, QX, TX;
              if ((null === AX || void 0 === AX ? void 0 : AX.userInput) !== oX.userInput) nX[cX] = null !== (bX = null !== (QX = oX.userInput.initialValue) && void 0 !== QX ? QX : dX) && void 0 !== bX ? bX : "#000000";
              else nX[cX] = null !== (TX = null !== dX && void 0 !== dX ? dX : oX.userInput.initialValue) && void 0 !== TX ? TX : "#000000";
              return;
            case "player": {
              const XX = (0, Wa.j)(fX, aX, oX.userInput);
              return void(dX && XX.includes(dX) ? nX[cX] = dX : nX[cX] = XX.length > 0 ? XX[0] : null)
            }
          }
        };
      for (const iX in XX)
        for (const CX in XX[iX].items) {
          var oX;
          const fX = XX[iX].items[CX];
          AX(iX, CX, null === (oX = RX[iX]) || void 0 === oX ? void 0 : oX.items[CX], fX)
        }
      return nX
    }

    function MA(XX, RX) {
      return !(0, pC.E)(RX) && !(0, pC.E)(XX) && RX in XX
    }
    const UA = (0, fX.memo)((function(XX) {
      var RX, CX;
      let {
        show: aX
      } = XX;
      const AX = (0, OR.g)("players", vA),
        oX = (0, OR.g)("players", KA),
        cX = (0, ya.e)(),
        [PX, GX] = (0, fX.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: WA.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        eX = (0, fX.useRef)(""),
        bX = (0, fX.useRef)(null),
        TX = (0, fX.useRef)(null),
        uX = (0, fX.useRef)(0),
        jX = (0, fX.useRef)(void 0),
        SX = (0, fX.useRef)(null),
        zX = (0, fX.useRef)(PX),
        ZX = (0, fX.useRef)(null),
        JX = PX.redDotInfo.anyCategoryHasRedDots(),
        [pX, BX] = (0, fX.useState)(null),
        VX = (0, fX.useRef)(!1);
      let MX = !1,
        UX = 0,
        FX = 0;
      if (PX.currencyAmounts) {
        for (const XX in PX.currencyAmounts) {
          var xX;
          const RX = PX.currencyAmounts[XX];
          RX.hidden || (UX++, (null === (xX = RX.subtext) || void 0 === xX ? void 0 : xX.length) > 0 && FX++)
        }
        MX = UX + FX > 4
      }(0, fX.useEffect)((() => {
        BC.j.ed("showShopIconRedDot", JX, !0)
      }), [JX]), (0, fX.useEffect)((() => {
        QX.gameBridge.send("setShopOpen", aX), aX || (clearTimeout(jX.current), GX((XX => XX.awaitingPurchase ? {
          ...XX,
          awaitingPurchase: !1
        } : XX)))
      }), [aX]), (0, fX.useEffect)((() => () => {
        QX.gameBridge.send("setShopOpen", !1), clearTimeout(jX.current)
      }), []), (0, fX.useEffect)((() => {
        zX.current = PX
      }), [PX]), (0, fX.useEffect)((() => {
        if (null === pX) return;
        return (0, Fa.c)("pointerdown", (XX => {
          const RX = XX.target;
          null !== RX && void 0 !== RX && RX.closest(".ShopItem") || BX(null)
        }))
      }), [pX]);
      const yX = XX => {
          GX((RX => ({
            ...RX,
            ...XX
          })))
        },
        kX = XX => {
          var RX;
          clearTimeout(null === (RX = PX.onBoughtInfo) || void 0 === RX ? void 0 : RX.timeout);
          const CX = setTimeout((() => {
            yX({
              onBoughtInfo: null
            })
          }), 3e3);
          eX.current = XX, yX({
            onBoughtInfo: {
              text: XX,
              timeout: CX,
              categoryKey: bX.current
            }
          })
        },
        vX = XX => {
          const RX = BA(XX, PX, !0);
          return 0 === Object.keys(RX.shopInfo).length && WX.d.set({
            openEverythingMenuName: null
          }), {
            ...RX,
            userInputsPerItem: VA(RX.shopInfo, PX.shopInfo, PX.userInputsPerItem, AX, oX)
          }
        },
        KX = () => {
          var XX;
          return null !== (XX = ZX.current) && void 0 !== XX ? XX : PX
        },
        qX = XX => {
          const RX = KX(),
            CX = BA(XX, RX, !1);
          ZX.current = CX;
          const fX = CX.redDotInfo.anyCategoryHasRedDots();
          fX !== RX.redDotInfo.anyCategoryHasRedDots() && BC.j.ed("showShopIconRedDot", fX, !0)
        },
        lX = () => {
          const XX = ZX.current;
          null !== XX && (ZX.current = null, GX((RX => {
            const CX = VA(XX.shopInfo, RX.shopInfo, RX.userInputsPerItem, AX, oX);
            return {
              ...RX,
              ...XX,
              userInputsPerItem: CX
            }
          })))
        },
        YX = (XX, RX, CX) => {
          const fX = PX.selectedCategoryKey,
            aX = ZA(fX, XX),
            nX = null !== CX && void 0 !== CX ? CX : PX.userInputsPerItem[aX],
            AX = {
              categoryKey: fX,
              itemKey: XX,
              userInput: nX
            };
          if (bX.current = fX, RX.isRewardedAd) {
            if (Date.now() - uX.current < 5e3) return;
            (0, VR.ab)((() => {
              var CX, fX, nX;
              console.log("bought rewarded ad");
              const oX = ZX.current,
                iX = (null !== oX && void 0 !== oX ? oX : zX.current).shopInfo,
                LX = AX.categoryKey ? null === (CX = iX[AX.categoryKey]) || void 0 === CX ? void 0 : CX.items[XX] : null;
              if (!LX || !LX.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (fX = RX.userInput) || void 0 === fX ? void 0 : fX.type) === (null === LX || void 0 === LX || null === (nX = LX.userInput) || void 0 === nX ? void 0 : nX.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: cX,
                userInputsPerItem: dX
              } = zX.current, hX = wX.current;
              AX.userInput = (null === oX ? dX : VA(oX.shopInfo, cX, dX, hX.playerIds, hX.localPlayerId))[aX], QX.gameBridge.send("buyShopItem", AX), RX.onBoughtMessage && kX(RX.onBoughtMessage)
            })), uX.current = Date.now()
          } else {
            QX.gameBridge.send("buyShopItem", AX), yX({
              awaitingPurchase: !0
            }), clearTimeout(jX.current), jX.current = setTimeout((() => {
              SX.current = null, yX({
                awaitingPurchase: !1
              })
            }), 1e3);
            const XX = (0, Wa.e)(RX, nX);
            if (SX.current = null, !isNaN(XX) && MA(PX.currencyAmounts, RX.currency)) {
              0 !== XX && (SX.current = {
                currency: RX.currency,
                amountBefore: PX.currencyAmounts[RX.currency].amount
              });
              const CX = {
                ...PX.currencyAmounts
              };
              CX[RX.currency].amount -= XX, yX({
                currencyAmounts: CX
              })
            }
            RX.onBoughtMessage && kX(RX.onBoughtMessage)
          }
        },
        DX = (XX, RX) => {
          if (null === RX || !XX.shopInfo[RX]) return XX;
          let CX = XX.redDotInfo;
          return CX.categoryHasRedDot(RX) && (CX.updateCategoryRedDot(RX, !1), CX = CX.shallowCopy()), {
            ...XX,
            selectedCategoryKey: RX,
            redDotInfo: CX
          }
        },
        IX = XX => {
          lX(), GX((RX => DX(RX, XX)))
        };
      (0, fC.c)(xa.i, (() => {
        lX(), GX((XX => {
          const RX = (0, xa.j)(ma(XX.shopInfo), XX.selectedCategoryKey, (RX => (0, xa.h)(XX.shopInfo[RX].items)));
          return RX === XX.selectedCategoryKey ? XX : DX(XX, RX)
        }))
      })), (0, fC.c)("showShopFromServer", (XX => {
        let {
          toggle: RX,
          VR: CX
        } = XX;
        const fX = 0 !== Object.keys(KX().shopInfo).length;
        CX && IX(CX), !fX || RX && aX ? WX.d.set({
          openEverythingMenuName: null
        }) : WX.d.set({
          openEverythingMenuName: MR.p.SHOP
        })
      })), (0, fC.c)("closeShopOnDamaged", (() => {
        aX && WX.d.set({
          openEverythingMenuName: null
        })
      })), (0, fC.c)("overShopInfo", (XX => {
        kX(XX)
      })), (0, NX.h)("currencyAmounts", (XX => {
        var RX;
        const CX = SX.current;
        CX && (null === XX || void 0 === XX || null === (RX = XX[CX.currency]) || void 0 === RX ? void 0 : RX.amount) === CX.amountBefore ? yX({
          currencyAmounts: XX
        }) : (SX.current = null, yX({
          currencyAmounts: XX,
          awaitingPurchase: !1
        }))
      })), (0, NX.h)("shopInfo", (XX => {
        aX ? yX({
          ...vX(XX),
          awaitingPurchase: !1
        }) : qX(XX)
      })), (0, fX.useLayoutEffect)((() => {
        aX && lX()
      }), [aX]);
      const wX = (0, fX.useRef)({
        playerIds: AX,
        localPlayerId: oX
      });
      (0, fX.useEffect)((() => {
        wX.current.playerIds === AX && wX.current.localPlayerId === oX || (wX.current = {
          playerIds: AX,
          localPlayerId: oX
        }, aX ? GX((XX => {
          const RX = vX(XX.shopInfo);
          return {
            ...XX,
            ...RX
          }
        })) : qX(KX().shopInfo))
      }), [AX, oX]);
      const HX = PX.selectedCategoryKey,
        sX = (XX, RX) => {
          var CX, fX;
          return (isNaN(RX) || (0, pC.E)(XX.currency) || MA(PX.currencyAmounts, XX.currency) && RX <= PX.currencyAmounts[XX.currency].amount) && (null === (CX = XX.canBuy) || void 0 === CX || CX) && !(null !== (fX = XX.hidden) && void 0 !== fX && fX)
        },
        OX = (XX, RX) => {
          var CX, fX, aX;
          const AX = ZA(HX, XX),
            oX = PX.shopInfo[HX].items[XX],
            cX = PX.userInputsPerItem[AX],
            hX = (0, Wa.e)(oX, cX),
            GX = sX(oX, hX),
            NX = oX.enchant,
            eX = NX ? (0, mX.Kb)(null !== (CX = oX.customTitle) && void 0 !== CX ? CX : XX, {
              colour: mX.Bb[NX.tier]
            }) : null !== (fX = oX.customTitle) && void 0 !== fX ? fX : XX,
            bX = RX => {
              const CX = null !== RX && void 0 !== RX ? RX : cX,
                fX = void 0 !== RX ? (0, Wa.e)(oX, RX) : hX;
              sX(oX, fX) && null !== CX && YX(XX, oX, RX);
              let aX = PX.redDotInfo;
              aX.itemHasRedDot(HX, XX) && (aX.updateItemRedDot(HX, XX, !1), aX = aX.shallowCopy()), yX({
                redDotInfo: aX
              })
            };
          return (0, dX.jsxs)("div", {
            className: nX()("ShopItem", {
              ShopItemNoInput: !oX.userInput,
              ShopItemNoInputCanBuy: !oX.userInput && GX,
              ShopItemNoInputSelected: oX.isSelected,
              ShopItemEnchant: !!NX
            }),
            "data-pad-focusable": !oX.userInput || void 0,
            "data-pad-unavailable": !oX.userInput && !GX || void 0,
            "data-pad-repeat": null !== (aX = (0, xa.b)(oX)) && void 0 !== aX ? aX : void 0,
            "data-pad-repeat-wait": PX.awaitingPurchase || void 0,
            onClick: () => {
              if (NX && VX.current) {
                if (pX !== AX) return void BX(AX);
                BX(null)
              }
              oX.userInput || bX()
            },
            onPointerDown: XX => {
              NX && (VX.current = (0, Ja.p)(XX))
            },
            onPointerEnter: XX => {
              NX && !(0, Ja.p)(XX) && BX(AX)
            },
            onPointerLeave: XX => {
              NX && !(0, Ja.p)(XX) && BX((XX => XX === AX ? null : XX))
            },
            style: {
              zIndex: Object.keys(PX.shopInfo[HX].items).length - RX
            },
            children: [PX.redDotInfo.itemHasRedDot(HX, XX) && (0, dX.jsx)(iX.d, {
              top: "-6px",
              right: "-6px"
            }), oX.badge && (0, dX.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, dX.jsx)("div", {
                className: nX()("ShopBadgeMain", oX.badge.type),
                children: (0, dX.jsx)(Ba.e, {
                  text: oX.badge.text
                })
              })
            }), (0, dX.jsx)("div", {
              className: "ShopItemLeft",
              children: oX.image && (0, dX.jsx)(FA, {
                item: oX,
                minWidth: 5,
                minHeight: 4.8
              })
            }), (0, dX.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, dX.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, dX.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, dX.jsx)(Ba.e, {
                    text: eX
                  })
                }), (0, dX.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, dX.jsx)(Ba.e, {
                    text: oX.description
                  })
                })]
              }), oX.userInput && (0, dX.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: XX => {
                  XX.stopPropagation()
                },
                children: [(0, dX.jsx)(kA, {
                  item: oX,
                  currInput: cX,
                  updateInput: RX => {
                    ((XX, RX, CX) => {
                      const fX = ZA(XX, RX),
                        aX = {
                          ...PX.userInputsPerItem
                        };
                      aX[fX] = CX, yX({
                        userInputsPerItem: aX
                      })
                    })(HX, XX, RX)
                  },
                  onSubmit: XX => {
                    bX(XX)
                  }
                }), ("dropdown" !== oX.userInput.type || !oX.userInput.autoSubmit) && (0, dX.jsx)(LX.d, {
                  className: "ItemCostButton",
                  disabled: !GX && null !== cX,
                  onClick: () => {
                    bX()
                  },
                  children: (0, dX.jsx)(yA, {
                    item: oX,
                    cost: hX,
                    currencyAmounts: PX.currencyAmounts
                  })
                })]
              })]
            }), !oX.userInput && (0, dX.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, dX.jsx)(yA, {
                item: oX,
                cost: hX,
                currencyAmounts: PX.currencyAmounts
              })
            }), NX && pX === AX && (0, dX.jsxs)("div", {
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, dX.jsx)(Ba.e, {
                text: eX
              }), (0, dX.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, dX.jsx)(Ba.e, {
                  text: (0, Za.c)("", NX.enchantments, NX.enchantmentData)
                })
              })]
            })]
          }, AX)
        },
        gX = function(XX) {
          for (const RX in XX)
            if (XX[RX].smp) return !0;
          return !1
        }(PX.shopInfo),
        EX = Cn(PX.shopInfo, HX),
        tX = function(XX, RX) {
          var CX;
          return !!RX && !(null === (CX = XX[RX]) || void 0 === CX || !CX.loadout)
        }(PX.shopInfo, HX),
        rX = (0, dX.jsx)("div", {
          className: nX()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== PX.onBoughtInfo
          }),
          children: (0, dX.jsx)(Ba.e, {
            text: eX.current
          })
        });
      return (0, dX.jsx)(Sa.d, {
        className: "Menu ShopBody",
        show: aX,
        children: 0 !== Object.keys(PX.shopInfo).length && (0, dX.jsxs)(dX.Fragment, {
          children: [(0, dX.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, dX.jsx)(hX, {
              items: CA(PX.shopInfo).map((XX => {
                var RX;
                return XX === rn ? {
                  id: XX,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: XX,
                  title: null !== (RX = PX.shopInfo[XX].customTitle) && void 0 !== RX ? RX : XX,
                  redDot: PX.redDotInfo.categoryHasRedDot(XX)
                }
              })),
              link: cX ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: () => {
                  (0, ka.g)({
                    page: (0, ka.e)(),
                    source: "shop"
                  })
                }
              } : void 0,
              selectedItemId: tX ? rn : HX,
              onClick: XX => {
                XX !== rn ? IX(XX) : tX || IX(XA(PX.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, xa.d)(HX)
            }), (0, dX.jsx)("div", {
              className: "MenuSideBarFooter",
              children: PX.currencyAmounts && Object.keys(PX.currencyAmounts).map((XX => {
                const RX = PX.currencyAmounts[XX];
                return RX.hidden ? null : (0, dX.jsx)(zA, {
                  currency: XX,
                  info: RX,
                  smaller: MX,
                  show: aX
                }, XX)
              }))
            })]
          }), (0, dX.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [gX && (0, dX.jsx)(gn, {
              show: aX,
              shopInfo: PX.shopInfo,
              selectedCategoryKey: HX,
              buy: (XX, RX, CX) => {
                YX(XX, RX, CX)
              },
              canAfford: sX,
              message: PX.onBoughtInfo
            }), tX && aX && (0, dX.jsxs)(dX.Fragment, {
              children: [rX, (0, dX.jsx)(NA, {
                shopInfo: PX.shopInfo,
                selectedCategoryKey: HX,
                selectCategory: IX,
                buy: YX,
                canAfford: sX,
                currencyAmounts: PX.currencyAmounts
              })]
            }), null === EX && !tX && (0, dX.jsxs)(dX.Fragment, {
              children: [rX, (0, dX.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, dX.jsxs)("div", {
                  className: "ShopItemsInner",
                  children: [(null === (RX = PX.shopInfo[HX]) || void 0 === RX ? void 0 : RX.description) && (0, dX.jsx)("div", {
                    className: "ShopCategoryDescription",
                    children: (0, dX.jsx)(Ba.e, {
                      text: PX.shopInfo[HX].description
                    })
                  }), aX && (0, dX.jsx)("div", {
                    className: "ShopItems",
                    ref: TX,
                    "data-pad-initial-area": !0,
                    children: ma(null === (CX = PX.shopInfo[HX]) || void 0 === CX ? void 0 : CX.items).map(((XX, RX) => OX(XX, RX)))
                  })]
                })
              })]
            })]
          })]
        })
      })
    }));

    function FA(XX) {
      let {
        item: RX,
        minWidth: CX,
        minHeight: fX
      } = XX;
      const {
        image: aX,
        schematicId: nX,
        imageColour: AX
      } = RX;
      if (nX) return (0, dX.jsx)("div", {
        className: "ShopSchematic",
        style: {
          width: `${CX}rem`,
          height: `${fX}rem`
        },
        children: (0, dX.jsx)(Va.e, {
          game: {
            schematicId: nX
          }
        })
      });
      var iX, LX;
      if ((0, pa.c)(aX)) return (0, dX.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${CX}rem`,
          height: "0",
          minHeight: `${fX}rem`
        },
        children: (0, dX.jsx)(pa.b, {
          itemName: aX,
          amount: null !== (iX = RX.amount) && void 0 !== iX ? iX : 0,
          amountFontSize: fX / 4 + "rem",
          enchantmentTier: null === (LX = RX.enchant) || void 0 === LX ? void 0 : LX.tier
        })
      });
      const cX = aX.slice(-4);
      return ".jpg" === cX || ".png" === cX ? (0, dX.jsx)(xA, {
        image: aX,
        minWidth: CX
      }) : (0, dX.jsx)(oX.c, {
        name: aX,
        className: "SelectedItemImage",
        style: {
          color: AX
        }
      })
    }

    function xA(XX) {
      let {
        image: RX,
        minWidth: CX
      } = XX;
      const {
        gameNameWithVariation: fX
      } = (0, OR.h)("connectedGame"), aX = RX.endsWith(".jpg");
      return (0, dX.jsx)("img", {
        className: nX()({
          ShopPixelImage: !aX
        }),
        style: {
          width: `${aX?1.6*CX:CX}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,mX.jc)(fX)}/${RX}`,
        alt: RX,
        draggable: !1
      })
    }

    function yA(XX) {
      let {
        item: RX,
        cost: CX,
        currencyAmounts: fX
      } = XX;
      const aX = !isNaN(CX) && 0 !== CX && MA(fX, RX.currency);
      let nX = null;
      return RX.buyButtonText ? nX = RX.buyButtonText : aX ? (nX = CX, RX.sell && (nX = -1 * CX), nX = nX.toString()) : 0 === CX ? nX = "Free" : RX.isRewardedAd && (nX = "Watch ad"), (0, pC.E)(nX) || " " === nX ? null : (0, dX.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [aX && (0, dX.jsx)("div", {
          style: {
            color: fX[RX.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, dX.jsx)(cA, {
            iconName: fX[RX.currency].icon
          })
        }), (0, dX.jsx)("div", {
          className: "BuyItemCost",
          children: (0, dX.jsx)(Ba.e, {
            text: nX
          })
        })]
      })
    }

    function kA(XX) {
      let {
        item: RX,
        currInput: CX,
        updateInput: aX,
        onSubmit: nX
      } = XX;
      const {
        t: oX
      } = (0, AX.E)(), iX = (0, fX.useRef)(null);
      if ((0, fX.useEffect)((() => {
          const XX = iX.current;
          XX && XX.value !== CX && document.activeElement !== XX && (XX.value = null !== CX && void 0 !== CX ? CX : "")
        }), [CX]), !RX.userInput) return null;
      let LX = RX.userInput;
      if (bX.featureFlags.sanitizeShopInput && "text" === RX.userInput.type && (LX = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === LX.type || "number" === LX.type) {
        var cX, hX;
        console.assert(void 0 !== CX, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(RX)}`);
        const XX = "text" === LX.type && LX.wordCharsOnly;
        return (0, dX.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, dX.jsx)(jX.c, {
            className: "ShopItemUserInputText",
            placeholderText: oX(LX.placeholderText),
            defaultValue: CX,
            domRef: iX,
            onValueChange: (RX, CX) => {
              !0 === XX && (RX = (0, Ua.ab)(RX)), iX.current.value = RX, aX(RX)
            },
            onEnter: nX,
            type: LX.type
          }, (null !== (cX = LX.initialValue) && void 0 !== cX ? cX : "") + (null !== (hX = LX.placeholderText) && void 0 !== hX ? hX : ""))
        })
      }
      if ("dropdown" === LX.type) {
        console.assert(void 0 !== CX, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(RX)}`);
        const XX = LX.autoSubmit;
        return (0, dX.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, dX.jsx)(HR.d, {
            options: LX.dropdownOptions.map((XX => (0, Wa.h)(XX))),
            value: CX,
            onChange: RX => {
              let {
                value: CX
              } = RX;
              aX(CX), XX && nX(CX)
            }
          })
        })
      }
      return "player" === LX.type ? (0, dX.jsx)(mA, {
        userInput: LX,
        currInput: CX,
        updateInput: aX
      }) : "color" === LX.type ? (0, dX.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, dX.jsx)("input", {
          type: "color",
          value: CX,
          onChange: XX => {
            aX(XX.target.value)
          }
        })
      }) : null
    }

    function mA(XX) {
      let {
        userInput: RX,
        currInput: CX,
        updateInput: fX
      } = XX;
      const aX = (0, OR.h)("players"),
        nX = (0, OR.h)("hiddenPlayerNames"),
        AX = (0, Wa.j)(aX.ids, aX.localId, RX);
      return (0, dX.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, dX.jsx)(HR.d, {
          options: AX.map((XX => {
            const {
              name: RX
            } = aX.byId[XX];
            return {
              value: XX,
              label: null === RX ? "" : (0, Ma.e)(RX, nX)
            }
          })),
          value: CX,
          onChange: XX => {
            let {
              value: RX
            } = XX;
            fX(RX)
          }
        })
      })
    }

    function vA(XX) {
      let {
        ids: RX
      } = XX;
      return RX
    }

    function KA(XX) {
      let {
        localId: RX
      } = XX;
      return RX
    }
    var qA = CX(1803);
    const lA = (0, CX(1549).j)((XX => XX.PadLobbyShortcuts)),
      YA = (0, fX.lazy)((() => Promise.resolve().then((() => CX(5358))).then((XX => ({
        default: XX.Lobbyleaderboard
      }))))),
      DA = (0, fX.lazy)((() => CX.e(254).then((() => CX(43085))).then((XX => ({
        default: XX.LobbyManageView
      })))));

    function IA(XX) {
      let {
        show: RX
      } = XX;
      return RX ? (0, dX.jsx)(wA, {}) : null
    }

    function wA() {
      const XX = (0, ya.e)();
      return (0, dX.jsxs)(dX.Fragment, {
        children: [(0, dX.jsx)(lA, {}), (0, dX.jsxs)(fX.Suspense, {
          fallback: (0, dX.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, dX.jsx)(SX.c, {})
          }),
          children: [XX && (0, dX.jsx)(DA, {
            leaderboard: (0, dX.jsx)(YA, {})
          }), !XX && (0, dX.jsx)(YA, {})]
        })]
      })
    }
    var HA = CX(1711),
      sA = CX(3342),
      OA = CX(1926),
      gA = CX(4185),
      EA = CX(3780),
      tA = CX(1645),
      rA = CX(1593),
      Xo = CX(4131),
      Ro = CX(4143),
      Co = CX(4277),
      fo = CX(3314);
    const ao = "storeRecentGiftRecipients",
      no = new Map;

    function Ao() {
      try {
        const XX = hC.k.getItem(ao);
        return Array.isArray(XX) ? XX.filter((XX => "string" === typeof(null === XX || void 0 === XX ? void 0 : XX.name) && XX.name.length > 0)).map((XX => ({
          name: XX.name,
          cosmetics: XX.cosmetics && "object" === typeof XX.cosmetics ? XX.cosmetics : null
        }))) : []
      } catch {
        return []
      }
    }

    function oo(XX, RX) {
      var CX;
      const [aX, nX] = (0, fX.useState)(""), [AX, oX] = (0, fX.useState)("search"), [iX, LX] = (0, fX.useState)(null), [cX, dX] = (0, fX.useState)(null), hX = (0, fX.useRef)(null), PX = (0, fX.useRef)(null);
      (0, fX.useEffect)((() => () => {
        hX.current && clearTimeout(hX.current)
      }), []), (0, fX.useEffect)((() => {
        RX || eX()
      }), [RX]);
      const GX = null !== (CX = null === iX || void 0 === iX ? void 0 : iX.name) && void 0 !== CX ? CX : null;

      function NX() {
        hX.current && (clearTimeout(hX.current), hX.current = null)
      }

      function eX() {
        NX(), nX(""), oX("search"), LX(null)
      }(0, fX.useEffect)((() => {
        if (null === GX || XX === BX.NULL_USER_CONTEXT) return;
        const RX = GX.toLowerCase();
        if (RX === XX.getPlayerName().toLowerCase()) return void dX({
          name: GX,
          result: {
            giftRecipientFound: !1,
            giftRecipientError: "store:giftRecipientIsYou"
          }
        });
        const CX = no.get(RX);
        if (CX) return void dX({
          name: GX,
          result: CX
        });
        let fX = !1;
        return async function(XX, RX) {
          try {
            const CX = await (0, BX.postJsonWithMetricsCookiesAndJsonResponse)(`${BR.clientSideServerUrls.indexUrl}/index/store/gift-recipient`, {
              giftRecipientName: RX
            }, {
              retries: 1
            }, XX.getMetricsCookies());
            if ("boolean" !== typeof(null === CX || void 0 === CX ? void 0 : CX.giftRecipientFound)) throw new Error(`Unexpected gift recipient lookup response: ${JSON.stringify(CX)}`);
            return CX
          } catch (CX) {
            return console.error("Failed to look up gift recipient:", CX), {
              giftRecipientFound: !1,
              giftRecipientError: "store:giftRecipientLookupFailed"
            }
          }
        }(XX, GX).catch((XX => (console.error("Gift recipient lookup failed:", XX), {
          giftRecipientFound: !1,
          giftRecipientError: "store:giftRecipientLookupFailed"
        }))).then((XX => {
          !0 !== XX.giftRecipientFound && "store:giftRecipientLookupFailed" === XX.giftRecipientError || no.set(RX, XX), fX || dX({
            name: GX,
            result: XX
          })
        })), () => {
          fX = !0
        }
      }), [GX, XX]);
      const bX = (0, fX.useMemo)((() => {
        const XX = aX.trim();
        if (!XX) return {
          status: "none"
        };
        if (!iX || iX.name !== XX || (null === cX || void 0 === cX ? void 0 : cX.name) !== iX.name) return {
          status: "pending",
          name: XX
        };
        const RX = cX.result;
        return !1 === RX.giftRecipientFound ? {
          status: "error",
          name: iX.name,
          error: RX.giftRecipientError
        } : {
          status: "found",
          name: RX.giftRecipientName,
          ownedPacks: RX.giftRecipientOwnedPacks,
          hasSuperRank: RX.giftRecipientHasSuperRank,
          isSubscriber: RX.giftRecipientIsSubscriber
        }
      }), [aX, iX, cX]);
      (0, fX.useEffect)((() => {
        "found" === bX.status && "typed" === (null === iX || void 0 === iX ? void 0 : iX.source) && PX.current !== bX.name && (PX.current = bX.name, (0, eR.reportAnalyticsClick)({
          id: "store.gift_recipient",
          value: "typed"
        }))
      }), [bX, iX]);
      const QX = (null === cX || void 0 === cX ? void 0 : cX.name) === (null === iX || void 0 === iX ? void 0 : iX.name) ? null === cX || void 0 === cX ? void 0 : cX.result : null,
        TX = !0 === (null === QX || void 0 === QX ? void 0 : QX.giftRecipientFound) ? QX.giftRecipientCosmetics : null;
      return {
        query: aX,
        via: AX,
        recipient: bX,
        recipientCosmetics: TX,
        type: function(XX) {
          nX(XX), oX("search"), NX();
          const RX = XX.trim();
          RX ? hX.current = setTimeout((() => {
            LX({
              name: RX,
              source: "typed"
            })
          }), 400) : LX(null)
        },
        choose: function(XX, RX) {
          NX(), nX(XX), oX("typed" === RX ? "search" : "prefilled" === RX ? "prefilled" : "suggestion"), LX({
            name: XX,
            source: RX
          }), "typed" !== RX && "prefilled" !== RX && (0, eR.reportAnalyticsClick)({
            id: "store.gift_recipient",
            value: RX
          })
        },
        clear: eX,
        recordGift: function(XX, RX) {
          ! function(XX) {
            no.delete(XX.toLowerCase())
          }(XX), dX((CX => {
            if (!CX || CX.name.toLowerCase() !== XX.toLowerCase() || !0 !== CX.result.giftRecipientFound || "superRank" === RX) return CX;
            const fX = CX.result.giftRecipientOwnedPacks;
            return {
              ...CX,
              result: {
                ...CX.result,
                giftRecipientOwnedPacks: fX.includes(RX) ? fX : [...fX, RX]
              }
            }
          }))
        }
      }
    }
    var io = CX(3312),
      Lo = CX(5373),
      co = CX(266),
      ho = CX(4030);
    const Po = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var Go = CX(3248),
      No = CX(663),
      eo = CX(3374),
      bo = CX(3702);

    function Qo(XX) {
      let {
        cosmetics: RX
      } = XX;
      return (0, dX.jsx)("span", {
        className: "StoreRecipientAvatar",
        children: (0, dX.jsx)(eo.c, {
          cosmetics: RX
        })
      })
    }

    function To(XX, RX) {
      var CX, fX;
      const aX = null !== (CX = XX.friend) && void 0 !== CX ? CX : {
        isError: !1,
        name: XX.name,
        ranks: [],
        cosmetics: null !== (fX = XX.cosmetics) && void 0 !== fX ? fX : {},
        nameColour: No.b,
        location: {
          status: "noGamePlayed"
        }
      };
      return RX ? {
        ...aX,
        cosmetics: RX
      } : aX
    }

    function uo(XX) {
      let {
        pending: RX
      } = XX;
      return (0, dX.jsx)("span", {
        className: "StoreRecipientLoader",
        children: RX && (0, dX.jsx)(SX.c, {})
      })
    }

    function jo(XX) {
      var RX;
      let {
        selfName: CX,
        giftRecipient: aX,
        suggestionsVersion: iX,
        pulseSignal: cX,
        disabled: hX
      } = XX;
      const {
        t: PX
      } = (0, AX.E)(), GX = (0, sX.k)(), NX = (0, fX.useRef)(null), eX = (0, fX.useRef)(null), {
        query: QX,
        via: TX,
        recipient: uX,
        recipientCosmetics: SX
      } = aX, zX = (0, fo.l)(QX), WX = (0, fX.useMemo)((() => {
        const XX = bX.featureFlags.useSocialFeatures ? GX.friends.filter((XX => !XX.isError)) : [];
        return (0, fo.i)({
          onlineFriends: (0, sX.g)(XX),
          recentRecipients: Ao(),
          friends: XX,
          selfName: CX,
          max: 8
        })
      }), [GX.friends, CX, iX]), ZX = QX.trim().toLowerCase(), JX = "search" !== TX && ZX ? WX.find((XX => XX.name.toLowerCase() === ZX)) : void 0, pX = JX && "prefilled" === TX ? [JX, ...WX.filter((XX => XX !== JX))] : WX, BX = "" !== ZX && !JX, VX = BX ? QX : "", MX = pX.length > 0;
      (0, fX.useEffect)((() => {
        NX.current && NX.current.value !== VX && (NX.current.value = VX)
      }), [VX]), (0, fX.useEffect)((() => {
        NX.current && (NX.current.disabled = hX)
      }), [hX, cX]);
      const UX = (0, fX.useRef)(0);

      function xX() {
        "self" !== zX && (0, eR.reportAnalyticsClick)({
          id: "store.mode",
          value: "self"
        }), aX.clear()
      }

      function yX(XX) {
        var RX, CX;
        if (hX) return;
        if (" " === XX.key || "Enter" === XX.key) return XX.preventDefault(), void XX.currentTarget.click();
        const fX = Array.from(null !== (RX = null === (CX = eX.current) || void 0 === CX ? void 0 : CX.querySelectorAll("[role=radio]")) && void 0 !== RX ? RX : []),
          aX = fX.indexOf(XX.currentTarget);
        let nX;
        "ArrowRight" === XX.key || "ArrowDown" === XX.key ? nX = fX[(aX + 1) % fX.length] : "ArrowLeft" === XX.key || "ArrowUp" === XX.key ? nX = fX[(aX - 1 + fX.length) % fX.length] : "Home" === XX.key ? nX = fX[0] : "End" === XX.key && (nX = fX[fX.length - 1]), nX && (XX.preventDefault(), nX.focus(), nX.click())
      }(0, fX.useEffect)((() => {
        var XX;
        cX > UX.current && !hX && (UX.current = cX, null === (XX = NX.current) || void 0 === XX || XX.focus())
      }), [cX, hX]);
      const kX = "self" === zX,
        mX = null !== (RX = null === JX || void 0 === JX ? void 0 : JX.name) && void 0 !== RX ? RX : null,
        vX = "error" === uX.status ? uX.error : null,
        KX = "store:giftRecipientLookupFailed" === vX;
      return (0, dX.jsxs)("div", {
        className: nX()("StoreRecipientStrip", {
          StoreRecipientStripDisabled: hX,
          StoreRecipientStripNoChips: !MX
        }),
        children: [(0, dX.jsx)("span", {
          className: "StoreRecipientLabel",
          "aria-hidden": !0,
          children: PX("store:buyingFor")
        }), (0, dX.jsxs)("div", {
          ref: eX,
          className: "StoreRecipientRadios",
          role: "radiogroup",
          "aria-label": PX("store:whoIsItFor"),
          children: [(0, dX.jsxs)("div", {
            role: "radio",
            "data-pad-focusable": !0,
            "aria-checked": kX,
            tabIndex: hX || !kX && null !== mX ? -1 : 0,
            className: nX()("StoreRecipientMe", {
              StoreRecipientChecked: kX
            }),
            onClick: () => {
              hX || xX()
            },
            onKeyDown: yX,
            children: [(0, dX.jsx)(oX.c, {
              name: "user"
            }), " ", PX("store:me")]
          }), MX && (0, dX.jsx)("div", {
            className: "StoreRecipientChips",
            children: pX.map((XX => {
              const RX = XX === JX;
              return (0, dX.jsx)("div", {
                role: "radio",
                "data-pad-focusable": !0,
                "aria-checked": RX,
                tabIndex: !hX && RX ? 0 : -1,
                title: XX.name,
                className: nX()("StoreRecipientChip", {
                  StoreRecipientChecked: RX
                }),
                onClick: () => {
                  hX || function(XX) {
                    "gift" !== zX && (0, eR.reportAnalyticsClick)({
                      id: "store.mode",
                      value: "gift"
                    }), aX.choose(XX.name, XX.kind)
                  }(XX)
                },
                onKeyDown: yX,
                children: (0, dX.jsx)(bo.h, {
                  playerSocialPreview: To(XX, RX ? SX : null),
                  opensProfileCard: !1,
                  isFriend: null !== XX.friend,
                  hideFriendBadge: !0,
                  showLocation: null !== XX.friend,
                  status: null === XX.friend ? null : void 0,
                  trailing: RX ? (0, dX.jsx)(uo, {
                    pending: "pending" === uX.status
                  }) : void 0
                })
              }, XX.name)
            }))
          })]
        }), (0, dX.jsxs)("div", {
          className: nX()("StoreRecipientSearch", {
            StoreRecipientChecked: BX,
            StoreRecipientSearchPulse: cX > 0 && !BX,
            StoreRecipientSearchError: null !== vX && !KX
          }),
          onClick: () => {
            var XX;
            null === (XX = NX.current) || void 0 === XX || XX.focus()
          },
          children: [BX && "found" === uX.status && SX && (0, dX.jsx)(Qo, {
            cosmetics: SX
          }), !(BX && "found" === uX.status && SX) && (0, dX.jsx)(oX.c, {
            name: "magnifying-glass",
            className: "StoreRecipientSearchIcon"
          }), (0, dX.jsx)(jX.c, {
            className: "StoreRecipientSearchInput",
            domRef: NX,
            placeholderText: PX("store:searchName"),
            defaultValue: VX,
            maxLength: FX.j,
            onValueChange: function(XX) {
              "gift" !== zX && XX.trim() && (0, eR.reportAnalyticsClick)({
                id: "store.mode",
                value: "gift"
              }), aX.type(XX)
            },
            onEnter: () => {
              var XX;
              const RX = null === (XX = NX.current) || void 0 === XX ? void 0 : XX.value.trim();
              RX && aX.choose(RX, "typed")
            },
            blurOnEnter: !0
          }), BX && (0, dX.jsx)(uo, {
            pending: "pending" === uX.status
          }), BX && (0, dX.jsx)("div", {
            ...(0, LX.X)({
              disabled: hX
            }),
            "aria-label": PX("store:clearRecipient"),
            title: PX("store:clearRecipient"),
            className: "StoreRecipientClear",
            onClick: XX => {
              XX.stopPropagation(), hX || xX()
            },
            children: (0, dX.jsx)(oX.c, {
              name: "xmark"
            })
          })]
        }, cX), vX && (0, dX.jsx)("div", {
          className: nX()("StoreRecipientPopover", {
            StoreRecipientPopoverSoft: KX
          }),
          role: "status",
          children: PX(vX)
        })]
      })
    }
    var So = CX(3185),
      zo = CX(3424),
      Wo = CX(3717),
      Zo = CX(4780),
      Jo = CX(3255),
      po = CX(4314),
      Bo = CX(4323),
      Vo = CX(4286);
    const Mo = [No.x.yellow, No.x.green, No.x.aqua, No.x.blue, No.x.purple, No.x.red];

    function Uo(XX) {
      return "needsRecipient" === XX || "lookingUp" === XX || "gift" === XX || "recipientOwns" === XX || "recipientSharesOwned" === XX || "recipientSubscribed" === XX
    }

    function Fo(XX) {
      const {
        onKeyDown: RX,
        ...CX
      } = (0, LX.X)();
      return {
        ...CX,
        "aria-label": XX,
        onKeyDown: XX => {
          XX.target === XX.currentTarget && (null === RX || void 0 === RX || RX(XX))
        }
      }
    }

    function xo(XX) {
      let {
        text: RX
      } = XX;
      return (0, dX.jsx)("span", {
        className: "StoreRainbowText",
        children: Array.from(RX).map(((XX, RX) => (0, dX.jsx)("span", {
          style: {
            color: Mo[RX % Mo.length]
          },
          children: XX
        }, RX)))
      })
    }
    const yo = {
      recipientOwns: "store:alreadyOwns",
      sharesOwned: "store:sharesOwned",
      recipientSharesOwned: "store:recipientSharesOwned",
      subscribed: "store:subscribed",
      recipientSubscribed: "store:recipientSubscribed"
    };

    function ko(XX) {
      let {
        state: RX,
        item: CX,
        price: fX,
        busy: aX,
        highlight: iX = !1,
        secondary: cX = !1,
        onAct: hX,
        onNeedRecipient: PX,
        onLogin: GX
      } = XX;
      const {
        t: NX
      } = (0, AX.E)(), eX = "superRank" === CX ? (0, KX.t)(Date.now()).product.days : null, bX = "superRank" === CX && "hyper" === (0, KX.p)(Date.now()).look ? LX.t : LX.n, QX = cX ? LX.h : bX, TX = XX => null === eX ? NX(XX ? "general:gift" : "general:buy") : NX(XX ? "store:giftDays" : "store:buyDays", {
        days: eX
      }), uX = (XX, RX) => {
        const CX = (0, dX.jsxs)(dX.Fragment, {
          children: [null === XX && (0, dX.jsx)("span", {
            className: "StoreCtaLabel StoreCtaLabelPending"
          }), null !== XX && (0, dX.jsx)("span", {
            className: "StoreCtaLabel",
            title: XX,
            children: XX
          })]
        });
        return null !== eX ? (0, dX.jsxs)(dX.Fragment, {
          children: [RX && (0, dX.jsx)("span", {
            className: "StoreCtaIcon",
            children: RX
          }), CX, (0, dX.jsxs)("span", {
            className: "StoreCtaPrice",
            children: ["\xb7", (0, dX.jsx)(zo.c, {
              amount: fX
            })]
          })]
        }) : (0, dX.jsxs)(dX.Fragment, {
          children: [(0, dX.jsxs)("span", {
            className: "StoreCtaLead",
            children: [CX, "\xb7"]
          }), (0, dX.jsxs)("span", {
            className: "StoreCtaPrice",
            children: [RX, (0, dX.jsx)(zo.c, {
              amount: fX
            })]
          })]
        })
      };
      let jX;
      switch (RX) {
        case "pending":
          jX = (0, dX.jsx)(bX, {
            className: "StoreCtaButton",
            disabled: !0,
            children: uX(null)
          });
          break;
        case "login":
          jX = (0, dX.jsx)(QX, {
            className: "StoreCtaButton",
            onClick: GX,
            children: uX(TX(!1))
          });
          break;
        case "owned":
          jX = (0, dX.jsx)(LX.h, {
            className: "StoreCtaButton",
            onClick: () => {
              (0, So.b)("store")
            },
            children: (0, dX.jsxs)("span", {
              className: "StoreCtaLabel",
              children: [(0, dX.jsx)(oX.c, {
                name: "shirt"
              }), " ", NX("store:equip")]
            })
          });
          break;
        case "recipientOwns":
        case "sharesOwned":
        case "recipientSharesOwned":
        case "subscribed":
        case "recipientSubscribed":
          jX = (0, dX.jsx)(bX, {
            className: "StoreCtaButton",
            disabled: !0,
            children: (0, dX.jsx)("span", {
              className: "StoreCtaLabel",
              children: NX(yo[RX])
            })
          });
          break;
        case "needsRecipient":
        case "lookingUp":
        case "gift":
          jX = (0, dX.jsx)(bX, {
            className: "StoreCtaButton",
            disabled: "needsRecipient" === RX || null === fX,
            loading: "lookingUp" === RX || aX,
            onClick: hX,
            analyticsClick: {
              id: "store.gift",
              value: CX
            },
            children: uX(TX(!0), fo.b)
          });
          break;
        case "buy":
        case "recharge":
          jX = (0, dX.jsx)(QX, {
            className: "StoreCtaButton",
            loading: aX,
            disabled: null === fX,
            onClick: hX,
            analyticsClick: {
              id: "store.buy",
              value: CX
            },
            children: uX(TX(!1))
          })
      }
      return (0, dX.jsx)("div", {
        className: nX()("StoreCta", {
          StoreCtaHighlight: iX,
          StoreCtaLabelFirst: null !== eX
        }),
        onClick: XX => {
          XX.stopPropagation(), "needsRecipient" === RX && PX()
        },
        children: jX
      })
    }
    const mo = {
      common: "StorePackTileCommon",
      rare: "StorePackTileRare",
      epic: "StorePackTileEpic",
      legendary: "StorePackTileLegendary",
      mythic: "StorePackTileMythic"
    };

    function vo(XX) {
      var RX;
      let {
        pack: CX,
        state: aX,
        busy: iX,
        onOpen: LX,
        onAct: cX,
        onNeedRecipient: hX,
        onLogin: PX
      } = XX;
      const {
        t: GX
      } = (0, AX.E)(), NX = HA.c[CX], eX = Xo.n[CX], bX = (0, Go.k)(CX), QX = (0, fX.useRef)(null);
      (0, po.k)(CX, QX);
      const TX = Uo(aX),
        uX = null !== (RX = NX.displayName) && void 0 !== RX ? RX : CX,
        jX = (0, Zo.e)((() => {
          (0, Wo.f)();
          const XX = (0, po.f)(CX);
          void 0 !== XX && (0, Jo.i)((0, po.b)(XX))
        })),
        [SX] = (0, fX.useState)(ho.f);
      return (0, dX.jsxs)("div", {
        className: nX()("StoreTile StorePackTile", mo[NX.tier], {
          StorePackTileOwned: "owned" === aX,
          StorePackTileRecipientOwns: "recipientOwns" === aX,
          StoreTileGift: TX
        }),
        ...Fo(uX),
        ref: QX,
        "data-store-item": CX,
        onClick: LX,
        onPointerMove: XX => {
          "mouse" !== XX.pointerType || 0 === XX.movementX && 0 === XX.movementY || SX || jX.start()
        },
        onPointerLeave: jX.cancel,
        children: [eX && (0, dX.jsx)(eX, {
          simple: !0
        }), (0, dX.jsx)("div", {
          className: "StorePackCharacters",
          children: bX.map((XX => (0, dX.jsx)("div", {
            className: "StorePackCharacter",
            style: {
              backgroundImage: `url(${(0,Go.g)(XX)})`
            }
          }, XX)))
        }), (0, dX.jsx)("div", {
          className: "StoreTileScrim"
        }), TX && (0, dX.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, dX.jsx)(Vo.b, {
          pack: CX,
          className: nX()({
            PackAnimatedBadgeBesideRibbon: TX
          })
        }), (0, dX.jsxs)("div", {
          className: "StoreTileContent",
          children: [(0, dX.jsx)("div", {
            className: "StoreTileTitle",
            children: uX
          }), (0, dX.jsxs)("div", {
            className: "StoreTileMeta",
            children: [(0, dX.jsx)(Bo.d, {
              tier: NX.tier
            }), " \xb7 ", GX("store:itemCount", {
              count: (0, da.k)(CX)
            }), "owned" === aX && (0, dX.jsxs)("span", {
              className: "StoreTileOwned",
              children: [" \xb7 ", (0, dX.jsx)(oX.c, {
                name: "check"
              }), " ", GX("general:owned")]
            })]
          }), (0, dX.jsx)(ko, {
            state: aX,
            item: CX,
            price: (0, sA.f)(CX),
            busy: iX,
            onAct: cX,
            onNeedRecipient: hX,
            onLogin: PX
          })]
        })]
      })
    }
    var Ko = CX(1719),
      qo = CX(4820),
      Yo = CX(4341),
      Do = CX(4918),
      Io = CX(35525),
      wo = CX(4841);
    const Ho = {
      cape: vX.g.cape
    };

    function so(XX) {
      var RX, CX;
      let {
        wearer: aX,
        active: oX,
        tryOn: iX = Ho,
        framing: LX = "store",
        glow: cX = !0,
        turnable: hX = !1,
        className: PX
      } = XX;
      const {
        t: GX
      } = (0, AX.E)(), NX = (0, fX.useRef)(null), [eX] = (0, fX.useState)(ho.f), bX = function(XX) {
        const [RX, CX] = (0, fX.useState)(!1);
        return (0, fX.useEffect)((() => {
          const RX = new IntersectionObserver((XX => {
            CX(XX[XX.length - 1].isIntersecting)
          }));
          return RX.observe(XX.current), () => {
            RX.disconnect()
          }
        }), [XX]), RX
      }(NX), QX = (0, wo.f)("storeRank"), TX = null !== (RX = aX.name) && void 0 !== RX ? RX : GX(aX.gift ? "store:hyperWearerFriend" : "store:hyperWearerYou"), uX = null !== (CX = aX.cosmetics) && void 0 !== CX ? CX : {}, jX = `${TX}|${JSON.stringify(uX)}`, SX = oX && bX && !eX && !QX, [zX, WX] = (0, fX.useState)(null);
      SX || null === zX || WX(null);
      const ZX = SX && zX === jX;
      return (0, dX.jsxs)("div", {
        ref: NX,
        className: nX()("HyperRankStage", PX, {
          HyperRankStageDrawn: ZX
        }),
        children: [cX && (0, dX.jsx)("div", {
          className: "HyperRankStageGlow"
        }), (0, dX.jsx)(KX.c, {
          className: "HyperRankStageStandIn"
        }), SX && (0, dX.jsx)(Oo, {
          name: TX,
          cosmetics: uX,
          tryOn: iX,
          framing: LX,
          turnable: hX,
          onDrawn: () => {
            WX(jX)
          }
        }, jX), (0, dX.jsx)("div", {
          className: "HyperRankStageFloor"
        })]
      })
    }

    function Oo(XX) {
      let {
        name: RX,
        cosmetics: CX,
        tryOn: aX,
        framing: AX,
        turnable: oX,
        onDrawn: iX
      } = XX;
      const LX = (0, fX.useRef)(null),
        cX = (0, fX.useRef)(0),
        hX = (0, fX.useRef)(null),
        PX = (0, fX.useMemo)((() => {
          var XX;
          return {
            name: RX,
            ranks: [vX.g.rank],
            nameColour: null !== (XX = CX.nameColour) && void 0 !== XX ? XX : No.b
          }
        }), [RX, CX.nameColour]),
        GX = XX => {
          var RX;
          (null === (RX = hX.current) || void 0 === RX ? void 0 : RX.pointerId) === XX.pointerId && (hX.current = null)
        },
        NX = oX ? {
          onPointerDown: XX => {
            0 === XX.button && (hX.current = {
              pointerId: XX.pointerId,
              x: XX.clientX
            }, XX.currentTarget.setPointerCapture(XX.pointerId))
          },
          onPointerMove: XX => {
            var RX;
            const CX = hX.current;
            (null === CX || void 0 === CX ? void 0 : CX.pointerId) === XX.pointerId && (cX.current -= (XX.clientX - CX.x) * Io.c, CX.x = XX.clientX, null === (RX = LX.current) || void 0 === RX || RX.turnCamera(cX.current))
          },
          onPointerUp: GX,
          onPointerCancel: GX
        } : {};
      return (0, dX.jsx)("div", {
        className: nX()("HyperRankStageLive", {
          HyperRankStageTurnable: oX
        }),
        ...NX,
        children: (0, dX.jsx)(fX.Suspense, {
          fallback: null,
          children: (0, dX.jsx)(Wo.b, {
            ref: LX,
            owner: "storeRank",
            framing: AX,
            forcedCosmetics: aX,
            nametag: PX,
            onReady: () => {
              var XX;
              null === (XX = LX.current) || void 0 === XX || XX.setAllCosmetics(CX)
            },
            onDrawn: iX
          })
        })
      })
    }
    var go = CX(4924);

    function Eo(XX) {
      var RX;
      return null !== (RX = (0, ca.g)(XX)) && void 0 !== RX ? RX : ca.k[ca.k.length - 1]
    }

    function to(XX, RX) {
      return XX.tiers.flatMap((XX => {
        var CX;
        return null !== (CX = XX[RX]) && void 0 !== CX ? CX : []
      }))
    }

    function ro(XX) {
      const RX = to(XX, "hyper");
      return RX.filter((XX => "cosmetic" === XX.kind && !(0, Do.o)(XX, RX)))
    }

    function Xi(XX, RX) {
      const CX = to(XX, RX).find((XX => "xpBoost" === XX.kind));
      return "xpBoost" === (null === CX || void 0 === CX ? void 0 : CX.kind) ? CX : null
    }

    function Ri(XX) {
      return [{
        id: "colourfulNames",
        icon: "palette",
        title: (0, dX.jsx)(xo, {
          text: XX("store:colourfulNames")
        }),
        detail: XX("store:perkColourfulNamesDetail")
      }, {
        id: "capes",
        icon: "shirt",
        title: XX("store:perkCapes"),
        detail: XX("store:perkCapesDetail")
      }, {
        id: "nametag",
        icon: "user",
        title: XX("store:perkNametag", {
          rank: XX((0, KX.j)(vX.g.id).nameKey)
        }),
        detail: XX("store:perkNametagDetail")
      }, {
        id: "noAdverts",
        icon: "eye-slash",
        title: XX("store:perkNoAdverts"),
        detail: XX("store:perkNoAdvertsDetail")
      }, {
        id: "friends",
        icon: "user-group",
        title: XX("store:perkFriends", {
          count: (0, GR.c)([vX.g.rank])
        }),
        detail: XX("store:perkFriendsDetail", {
          count: (0, GR.c)([])
        })
      }]
    }

    function Ci() {
      const {
        t: XX
      } = (0, AX.E)(), RX = [{
        id: "battlePass",
        icon: "crown",
        title: XX("store:perkBattlePassTrack")
      }, ...Ri(XX)];
      return (0, dX.jsx)("ul", {
        className: "HyperRankTilePerks",
        children: RX.map((XX => (0, dX.jsxs)("li", {
          children: [(0, dX.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, dX.jsx)(oX.c, {
              name: XX.icon
            })
          }), XX.title]
        }, XX.id)))
      })
    }

    function fi() {
      const {
        t: XX
      } = (0, AX.E)();
      return (0, dX.jsxs)("div", {
        className: "HyperRankPerkTiles",
        children: [(0, dX.jsx)(ai, {}), Ri(XX).map((XX => (0, dX.jsxs)("div", {
          className: "HyperRankPerkTile",
          children: [(0, dX.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, dX.jsx)(oX.c, {
              name: XX.icon
            })
          }), (0, dX.jsxs)("div", {
            className: "HyperRankPerkText",
            children: [(0, dX.jsx)("b", {
              children: XX.title
            }), (0, dX.jsx)("small", {
              children: XX.detail
            })]
          })]
        }, XX.id)))]
      })
    }

    function ai() {
      const {
        t: XX,
        selectedLanguage: RX
      } = (0, AX.E)(), CX = Eo(Date.now()), fX = ro(CX), aX = function(XX) {
        return ro(XX).filter((XX => null !== (0, Do.k)(XX) || null !== (0, Do.m)(XX))).reverse()
      }(CX).slice(0, 4), nX = Xi(CX, "hyper"), iX = Xi(CX, "free"), LX = (0, AX.f)(RX.code, "store:battlePassTiersEnds", CX.endsAtMs, {
        month: "long",
        day: "numeric"
      });
      return (0, dX.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankBattlePassPerk",
        children: [(0, dX.jsx)("span", {
          className: "HyperRankPerkIcon",
          children: (0, dX.jsx)(oX.c, {
            name: "crown"
          })
        }), (0, dX.jsxs)("div", {
          className: "HyperRankPerkText",
          children: [(0, dX.jsx)("b", {
            children: XX("store:battlePassSeason", {
              season: CX.seasonNumber
            })
          }), (0, dX.jsx)("small", {
            children: XX("store:battlePassTiersEnds", {
              tiers: CX.tierCount,
              date: LX
            })
          })]
        }), (0, dX.jsxs)("div", {
          className: "HyperRankBattlePassRewards",
          children: [(0, dX.jsx)("span", {
            className: "HyperRankBattlePassCount",
            children: 1 === fX.length ? XX("store:battlePassOneCosmetic") : XX("store:battlePassCosmetics", {
              count: fX.length
            })
          }), (0, dX.jsxs)("div", {
            className: "HyperRankBattlePassFeatured",
            children: [aX.map((RX => (0, dX.jsx)("span", {
              className: "HyperRankBattlePassReward",
              title: (0, Do.d)(RX, XX),
              children: (0, dX.jsx)(go.b, {
                reward: RX
              })
            }, RX.id))), fX.length > aX.length && (0, dX.jsx)("span", {
              className: "HyperRankBattlePassReward HyperRankBattlePassMore",
              children: XX("store:battlePassMore", {
                count: fX.length - aX.length
              })
            })]
          })]
        }), (0, dX.jsxs)("ul", {
          className: "HyperRankBattlePassFacts",
          children: [nX && iX && (0, dX.jsxs)("li", {
            children: [(0, dX.jsx)(oX.c, {
              name: "angles-up"
            }), XX("store:battlePassXp", {
              multiplier: nX.multiplier,
              minutes: nX.minutes,
              freeMinutes: iX.minutes
            })]
          }), (0, dX.jsxs)("li", {
            children: [(0, dX.jsx)(oX.c, {
              name: "lock-open"
            }), XX("store:battlePassUnlockAtOnce")]
          })]
        })]
      })
    }
    const ni = ["snowmanSet", "skis", "reindeerPet"];

    function Ai() {
      const XX = Eo(Date.now()),
        RX = {};
      let CX = 0;
      for (const aX of XX.tiers) {
        const XX = aX.hyper;
        var fX;
        if ("cosmetic" === (null === XX || void 0 === XX ? void 0 : XX.kind) && ni.includes(XX.id)) Object.assign(RX, null === (fX = (0, Do.i)(XX)) || void 0 === fX ? void 0 : fX.cosmetics), CX++
      }
      return CX < ni.length && console.warn(`Hyper Rank's page wears ${CX} of its ${ni.length} rewards: ${XX.seasonId} lacks the others`), {
        ...RX,
        cape: vX.g.cape
      }
    }

    function oi(XX) {
      let {
        wearer: RX
      } = XX;
      const CX = (0, fX.useMemo)(Ai, []);
      return (0, dX.jsx)(so, {
        className: "HyperRankShowcase",
        wearer: RX,
        active: !0,
        tryOn: CX,
        framing: "showcase",
        glow: !1,
        turnable: !0
      })
    }
    const ii = CX.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function Li() {
      (0, Jo.i)(ii, {
        lowPriority: !1
      })
    }

    function ci() {
      const {
        t: XX
      } = (0, AX.E)(), [RX, CX] = (0, fX.useState)("starting"), aX = (0, fX.useRef)(null), nX = (0, AC.b)(), iX = (0, fX.useRef)(null), cX = (0, fX.useCallback)((() => {
        const XX = aX.current;
        null !== XX.error && XX.load();
        const RX = XX.play();
        iX.current = RX, RX.catch((XX => {
          (0, qo.b)("Failed to play Super Rank video", XX), nX.current && iX.current === RX && CX("failed")
        }))
      }), [nX]);
      return (0, fX.useEffect)((() => {
        const XX = aX.current;
        let RX;

        function CX() {
          clearTimeout(RX), RX = setTimeout(cX, 3e3)
        }
        return cX(), XX.addEventListener("ended", CX), () => {
          clearTimeout(RX), XX.removeEventListener("ended", CX)
        }
      }), [cX]), (0, dX.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, dX.jsx)("video", {
          ref: aX,
          src: `${BR.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: ii,
          muted: !0,
          playsInline: !0,
          controls: "playing" === RX,
          onPlaying: () => {
            CX("playing")
          },
          onError: () => {
            CX("failed")
          }
        }), ("failed" === RX || "loading" === RX) && (0, dX.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, dX.jsx)(LX.d, {
            ariaLabel: XX("general:play"),
            loading: "loading" === RX,
            onClick: () => {
              CX("loading"), cX()
            },
            touchPressOn: "pointerup",
            children: (0, dX.jsx)(oX.c, {
              name: "play"
            })
          })
        })]
      })
    }

    function di(XX) {
      let {
        tierId: RX,
        wearer: CX,
        onBack: fX,
        cta: aX,
        recipient: oX,
        afterCta: iX
      } = XX;
      const {
        t: cX
      } = (0, AX.E)(), hX = "hyper" === (0, KX.j)(RX).look;
      return (0, dX.jsxs)("div", {
        className: nX()("StoreSuperRankDetail", {
          StoreHyperRankDetail: hX
        }),
        children: [(0, dX.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, dX.jsx)(LX.b, {
            className: "StoreDetailBackButton",
            onClick: fX,
            padBack: !0,
            children: cX("general:back")
          }), (0, dX.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, dX.jsx)(KX.f, {
              tierId: RX
            })
          }), oX]
        }), (0, dX.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [hX && (0, dX.jsx)(oi, {
            wearer: CX
          }), !hX && (0, dX.jsx)(ci, {}), (0, dX.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [hX && (0, dX.jsx)(fi, {}), !hX && (0, dX.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, dX.jsx)(Yo.d, {
                tierId: RX
              })
            }), (0, dX.jsxs)("div", {
              className: "StoreTileActions",
              children: [aX, iX]
            })]
          })]
        })]
      })
    }
    var Pi = CX(4205),
      Gi = CX(3727);

    function Ni() {
      const {
        t: XX
      } = (0, AX.E)();
      return (0, dX.jsx)("div", {
        className: "SmallTextBold",
        children: XX("payments:legalDocumentLoadFailed")
      })
    }
    const ei = (0, fX.lazy)((() => (0, Gi.b)(Promise.all([CX.e(146), CX.e(712)]).then((() => CX(7476))), (XX => XX.default), Ni))),
      bi = (0, fX.lazy)((() => (0, Gi.b)(CX.e(148).then((() => CX(7501))), (XX => XX.default), Ni)));

    function Qi(XX, RX) {
      XX.preventDefault(), aR.NotificationProvider.showCustomPopup({
        body: (0, dX.jsx)("div", {
          className: "AppLegalDocument",
          children: (0, dX.jsx)(fX.Suspense, {
            fallback: (0, dX.jsx)(SX.c, {}),
            children: (0, dX.jsx)(RX, {})
          })
        }),
        middleScreenPopupClassName: "AppLegalDocumentPopup",
        unlockPointerKey: "appLegalDocument"
      })
    }

    function Ti(XX) {
      let {
        price: RX,
        perks: CX
      } = XX;
      const {
        t: fX
      } = (0, AX.E)();
      return (0, dX.jsxs)("div", {
        className: "StoreSubscriptionTerms",
        children: [CX, (0, dX.jsx)("div", {
          className: "SmallTextLight",
          children: fX("payments:subscriptionRenewsMonthly", {
            price: RX
          })
        }), (0, dX.jsxs)("div", {
          className: "StoreSubscriptionTermsLinks SmallTextLight",
          children: ["mobileIos" === pX.siteUsed && (0, dX.jsx)("a", {
            href: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
            target: "_blank",
            rel: "noreferrer",
            children: fX("payments:appleTermsOfUse")
          }), "mobileIos" !== pX.siteUsed && (0, dX.jsx)("a", {
            href: "/terms-of-service",
            onClick: XX => {
              Qi(XX, bi)
            },
            children: fX("homePage:termsOfService")
          }), (0, dX.jsx)("a", {
            href: "/privacy-policy",
            onClick: XX => {
              Qi(XX, ei)
            },
            children: fX("homePage:privacyPolicy")
          })]
        })]
      })
    }
    var ui = CX(4298),
      ji = CX(4301),
      Si = CX(4168);

    function zi(XX) {
      const {
        userContext: RX
      } = (0, GX.e)(), {
        purchaseUnderWay: CX,
        notice: aX,
        subscribe: nX
      } = (0, Si.c)(), [AX, oX] = (0, fX.useState)(null), [iX, LX] = (0, fX.useState)(0), cX = (0, AC.b)(), dX = RX !== BX.NULL_USER_CONTEXT, hX = dX && (RX.mayBuy() || (0, DX.guestsMayBuy)()), PX = null !== AX && AX.loadedFor === RX ? AX.offer : null, NX = null === aX || void 0 === aX ? void 0 : aX.pendingIntentId, eX = (0, fX.useRef)(NX);

      function bX() {
        LX((XX => XX + 1))
      }
      return (0, fX.useEffect)((() => {
        void 0 !== eX.current && void 0 === NX && bX(), eX.current = NX
      }), [NX]), (0, fX.useEffect)((() => {
        if (!dX) return;
        let CX = !1;
        return async function(XX, RX) {
          const {
            offering: CX
          } = await (0, rX.getBillingClient)().getOfferings(XX), fX = null === CX || void 0 === CX ? void 0 : CX.packages.find(tX.isPricedPackage);
          return void 0 === fX ? {
            kind: "unavailable"
          } : RX ? {
            kind: "loaded",
            pkg: fX,
            preview: await (0, ji.e)(fX.productId)
          } : {
            kind: "loaded",
            pkg: fX,
            preview: {
              kind: "none"
            }
          }
        }(XX, hX).catch((RX => (console.error(`Billing: loading the ${XX} subscription or its preview failed:`, RX), {
          kind: "loadFailed"
        }))).then((XX => {
          CX || oX((CX => "loadFailed" === XX.kind && (null === CX || void 0 === CX ? void 0 : CX.loadedFor) === RX ? CX : {
            loadedFor: RX,
            offer: XX
          }))
        })), () => {
          CX = !0
        }
      }), [XX, RX, dX, hX, iX]), {
        offer: PX,
        purchaseUnderWay: CX,
        notice: aX,
        pendingIntentId: NX,
        mountedRef: cX,
        checkOut: async function(XX) {
          const CX = await nX(XX);
          cX.current && ("unknownPackage" === CX.kind && oX({
            loadedFor: RX,
            offer: {
              kind: "unavailable"
            }
          }), bX())
        }
      }
    }

    function Wi(XX) {
      let {
        onOfferedChange: RX
      } = XX;
      return (0, DX.usePurchasesAllowed)() && (0, DX.subscriptionsSold)() ? (0, dX.jsx)(Zi, {
        onOfferedChange: RX
      }) : null
    }

    function Zi(XX) {
      let {
        onOfferedChange: RX
      } = XX;
      const {
        t: CX
      } = (0, AX.E)(), {
        offer: aX,
        purchaseUnderWay: nX,
        notice: oX,
        pendingIntentId: iX,
        mountedRef: cX,
        checkOut: hX
      } = zi((0, KX.j)(vX.g.id).placementId), [PX, GX] = (0, fX.useState)(!1), NX = null === aX || "loaded" === aX.kind && "refused" !== aX.preview.kind;
      if ((0, fX.useEffect)((() => {
          RX(NX)
        }), [NX]), null === aX || "unavailable" === aX.kind) return null;
      if ("loadFailed" === aX.kind) return (0, dX.jsx)(Pi.j, {
        notice: {
          kind: "error",
          key: "payments:subscriptionLoadFailed"
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const {
        pkg: eX,
        preview: QX
      } = aX;
      if ("refused" === QX.kind) return (0, dX.jsx)(Pi.j, {
        notice: {
          kind: "error",
          key: "payments:subscribeRefusedGemRank",
          values: {
            date: new Date(QX.until).toLocaleDateString()
          }
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const TX = (0, nR.f)(eX);
      return (0, dX.jsxs)("div", {
        className: "StoreSubscribe",
        onClick: XX => {
          XX.stopPropagation()
        },
        children: [(0, dX.jsx)(Pi.j, {
          notice: oX,
          className: "SmallTextBold"
        }), (0, dX.jsx)(Pi.c, {
          className: "SmallTextBold"
        }), (0, dX.jsx)("div", {
          className: "StoreCta",
          children: (0, dX.jsx)(LX.t, {
            className: "StoreSubscribeButton",
            onClick: () => {
              !async function(XX, RX) {
                if ("refund" === RX.kind) {
                  GX(!0);
                  const XX = await (0, ui.d)(RX, null);
                  if (!cX.current) return;
                  if (GX(!1), !XX) return
                }
                await hX(XX)
              }(eX, QX)
            },
            disabled: void 0 !== iX,
            loading: nX || PX,
            analyticsClick: {
              id: "store.buy",
              value: "subscription"
            },
            children: (0, dX.jsx)("span", {
              className: "StoreCtaLabel",
              children: CX("payments:subscribeContinue", {
                price: TX
              })
            })
          })
        }), (0, bX.isMobileApp)() && (0, dX.jsx)(Ti, {
          price: TX,
          perks: (0, dX.jsx)(Ci, {})
        })]
      })
    }

    function Ji() {
      const {
        t: XX
      } = (0, AX.E)();
      return (0, dX.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, dX.jsxs)("li", {
          children: [(0, dX.jsx)(oX.c, {
            name: "check"
          }), (0, dX.jsx)(xo, {
            text: XX("store:colourfulNames")
          })]
        }), (0, dX.jsxs)("li", {
          children: [(0, dX.jsx)(oX.c, {
            name: "check"
          }), XX("store:perkCapes")]
        }), (0, dX.jsxs)("li", {
          children: [(0, dX.jsx)(oX.c, {
            name: "check"
          }), XX("store:perkNoAdverts")]
        }), (0, dX.jsxs)("li", {
          children: [(0, dX.jsx)(oX.c, {
            name: "check"
          }), XX("store:perkFriends", {
            count: (0, GR.c)(["super"])
          })]
        })]
      })
    }

    function Bi(XX, RX) {
      return 1 === RX ? XX("store:oneDayLeft") : XX("store:daysLeft", {
        days: RX
      })
    }

    function Vi(XX) {
      let {
        daysLeft: RX,
        totalDays: CX,
        urgent: fX
      } = XX;
      const {
        t: aX
      } = (0, AX.E)(), oX = CX > 0 ? Math.min(1, Math.max(.03, RX / CX)) : 1;
      return (0, dX.jsxs)("div", {
        className: nX()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: fX
        }),
        children: [(0, dX.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: Bi(aX, RX)
        }), (0, dX.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, dX.jsx)("i", {
            style: {
              width: 100 * oX + "%"
            }
          })
        })]
      })
    }

    function Mi(XX) {
      var RX;
      let {
        state: CX,
        urgent: aX,
        daysLeft: oX,
        totalDays: iX,
        recipientHasSuperRank: LX,
        busy: cX,
        highlight: hX,
        onOpen: PX,
        onAct: NX,
        onNeedRecipient: eX,
        onLogin: QX,
        wearer: TX,
        live: uX,
        onWake: jX
      } = XX;
      const {
        t: SX
      } = (0, AX.E)(), {
        userContext: zX
      } = (0, GX.e)(), WX = Date.now(), ZX = (0, KX.p)(WX), JX = "hyper" === ZX.look, pX = JX ? void 0 : Li, BX = Uo(CX), VX = (0, KX.t)(WX), {
        days: MX
      } = VX.product, UX = SX("store:recipientHasSuperRank", {
        giftDays: MX
      }), FX = null === (RX = hR("subscribed" === CX)) || void 0 === RX ? void 0 : RX.text, xX = BX ? null : (0, KX.m)(zX.superRankInfo, WX), yX = JX && !BX && "subscribed" !== CX && "pending" !== CX && (0, DX.subscriptionsSold)() && !(0, bX.isMobileApp)(), [kX, mX] = (0, fX.useState)(!0);
      return (0, dX.jsxs)("div", {
        className: nX()("StoreTile StoreSuperRankTile", {
          StoreTileGift: BX,
          StoreSuperRankTileUrgent: "recharge" === CX && aX,
          StoreSuperRankTileWithChip: LX,
          StoreSuperRankTileGiftReady: "gift" === CX,
          StoreHyperRankTile: JX
        }),
        ...Fo(SX(ZX.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: pX,
        onFocus: pX,
        onPointerMove: XX => {
          !JX || uX || "mouse" !== XX.pointerType || 0 === XX.movementX && 0 === XX.movementY || jX()
        },
        onClick: PX,
        children: [JX && (0, dX.jsx)(so, {
          className: "StoreHyperRankTileStage",
          wearer: TX,
          active: uX
        }), !JX && (0, dX.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${ZX.artUrl})`
          }
        }), BX && (0, dX.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, dX.jsxs)("div", {
          className: "StoreTileContent",
          children: [LX && (0, dX.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: UX,
            children: UX
          }), (0, dX.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, dX.jsx)(KX.f, {
              tierId: (0, qX.g)(WX).id
            })
          }), BX && (0, dX.jsx)("div", {
            className: "StoreTilePitch",
            children: SX("store:giftPitch", {
              days: MX
            })
          }), JX && ("buy" === CX || "login" === CX) && null === xX && (0, dX.jsx)("div", {
            className: "StoreTilePitch",
            children: SX("store:hyperHook")
          }), "recharge" === CX && (0, dX.jsx)(Vi, {
            daysLeft: oX,
            totalDays: iX,
            urgent: aX
          }), FX && (0, dX.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, dX.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: FX
            })
          }), null !== xX && (0, dX.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, dX.jsx)(YX, {
              className: "StoreSuperRankDaysLeft",
              until: xX
            })
          }), JX && (0, dX.jsx)(Ci, {}), !JX && (0, dX.jsx)(Ji, {}), (0, dX.jsxs)("div", {
            className: "StoreTileActions",
            children: [yX && (0, dX.jsx)(Wi, {
              onOfferedChange: mX
            }), (0, Ko.g)(VX.product.tierId, WX) && (0, dX.jsx)(ko, {
              state: CX,
              item: "superRank",
              price: VX.price,
              busy: cX,
              highlight: hX,
              secondary: yX && kX,
              onAct: NX,
              onNeedRecipient: eX,
              onLogin: QX
            }), "needsRecipient" === CX && (0, dX.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: SX("store:pickRecipientFirst")
            }), "recharge" === CX && aX && (0, dX.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === oX ? SX("store:endsInOneDay") : SX("store:endsInDays", {
                days: oX
              })
            })]
          })]
        })]
      })
    }
    var Ui = CX(1704),
      Fi = CX(1598),
      xi = CX(4800);

    function yi() {
      return (0, dX.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var ki = CX(1501),
      mi = CX(1717),
      vi = CX(35535);

    function Ki(XX) {
      let {
        character: RX,
        drawn: CX,
        onDrawn: aX
      } = XX;
      const AX = (0, fX.useRef)(null),
        oX = (0, vi.e)(RX);
      return (0, dX.jsx)("div", {
        className: nX()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: CX
        }),
        children: (0, dX.jsx)(fX.Suspense, {
          fallback: null,
          children: (0, dX.jsx)(Wo.b, {
            ref: AX,
            framing: "store",
            turntableFromYaw: CX ? oX.yaw : null,
            onReady: () => {
              var XX, CX;
              null === (XX = AX.current) || void 0 === XX || XX.setOrbit(oX), null === (CX = AX.current) || void 0 === CX || CX.setAllCosmetics(mi.b[RX].cosmetics)
            },
            onDrawn: aX
          })
        })
      })
    }
    var qi = CX(4294);
    const li = {
        common: "StoreCharacterCardCommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic"
      },
      Yi = new Set(["wildSpirits"]);

    function Di(XX) {
      var RX;
      let {
        tile: CX,
        design: aX,
        canGoLive: iX,
        live: LX,
        busy: cX,
        highlight: hX,
        onLiveStart: PX,
        onLiveEnd: GX,
        onOpen: NX,
        onAct: eX,
        onNeedRecipient: bX,
        onLogin: QX
      } = XX;
      const {
        t: TX
      } = (0, AX.E)(), {
        pack: uX,
        state: jX
      } = CX, SX = HA.c[uX], zX = (0, HA.f)(uX), WX = (0, Go.h)(uX), ZX = Xo.n[WX], JX = Yi.has(WX), {
        tier: pX
      } = SX, BX = (0, qi.g)(uX), VX = "legendary" === pX || "mythic" === pX, MX = (0, fX.useRef)(null);
      (0, ki.b)(MX, "epic" === pX || VX || JX);
      const [FX, xX] = (0, fX.useState)(!1);
      return !LX && FX && xX(!1), (0, dX.jsxs)("div", {
        ref: MX,
        className: nX()("StoreCharacterCard", `StoreCharacterCard${aX}`, li[pX], {
          StoreCharacterCardOwned: "owned" === jX || "recipientOwns" === jX,
          StoreCharacterCardGift: Uo(jX),
          StoreCharacterCardItem: void 0 === zX
        }),
        onPointerMove: XX => {
          "mouse" !== XX.pointerType || 0 === XX.movementX && 0 === XX.movementY || !iX || LX || void 0 === zX || PX()
        },
        onPointerLeave: GX,
        children: [(0, dX.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: ZX && (0, dX.jsx)(ZX, {
            simple: !0
          })
        }), VX && (0, dX.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, dX.jsxs)(UX.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, Ui.d)({
            kind: "pack",
            pack: uX
          }, Date.now()),
          "data-store-item": uX,
          onClick: XX => {
            (0, Fi.c)(XX) && (XX.preventDefault(), NX())
          },
          children: [(0, dX.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, dX.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, dX.jsx)("div", {
              className: nX()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: FX
              }),
              style: {
                backgroundImage: `url(${(0,Go.o)(uX)})`
              }
            }), LX && void 0 !== zX && (0, dX.jsx)(Ki, {
              character: zX,
              drawn: FX,
              onDrawn: () => {
                xX(!0)
              }
            })]
          }), (0, dX.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (RX = SX.displayName) && void 0 !== RX ? RX : uX
          }), (0, dX.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, dX.jsx)(Bo.d, {
              tier: pX
            }), BX && (0, dX.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, dX.jsx)(oX.c, {
                name: "film"
              }), TX("packPerks:badgeAnimated")]
            })]
          })]
        }), (0, dX.jsx)("div", {
          className: "StoreCharacterScrim"
        }), JX && (0, dX.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, dX.jsx)(yi, {})
        }), (0, dX.jsx)(Vo.b, {
          pack: uX,
          iconOnly: !0,
          className: nX()({
            PackAnimatedBadgeBelowOwned: "owned" === jX
          })
        }), "owned" === jX && (0, dX.jsx)("span", {
          className: "StoreCharacterOwned",
          title: TX("general:owned"),
          "aria-label": TX("general:owned"),
          children: (0, dX.jsx)(oX.c, {
            name: "check"
          })
        }), (0, dX.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, dX.jsx)(ko, {
            state: jX,
            item: uX,
            price: (0, sA.f)(uX),
            busy: cX,
            highlight: hX,
            onAct: eX,
            onNeedRecipient: bX,
            onLogin: QX
          })
        })]
      })
    }

    function Ii(XX) {
      let {
        tiles: RX,
        busy: CX,
        highlightItem: aX,
        onOpen: nX,
        onAct: AX,
        onNeedRecipient: oX,
        onLogin: iX,
        livePack: LX,
        setLivePack: cX
      } = XX;
      const hX = (0, xi.q)("storeCharacterCardFoil"),
        PX = (0, xi.q)("storeCharacterCardSpotlight"),
        GX = hX ? "Foil" : PX ? "Spotlight" : "Showcase",
        [NX] = (0, fX.useState)(ho.f);
      return (0, dX.jsx)("div", {
        className: "StoreCharacterGrid",
        children: RX.map((XX => (0, dX.jsx)(Di, {
          tile: XX,
          design: GX,
          canGoLive: !NX,
          live: LX === XX.pack,
          busy: CX,
          highlight: aX === XX.pack,
          onLiveStart: () => {
            cX(XX.pack)
          },
          onLiveEnd: () => {
            cX((RX => RX === XX.pack ? null : RX))
          },
          onOpen: () => {
            nX(XX.pack)
          },
          onAct: () => {
            AX(XX.pack)
          },
          onNeedRecipient: oX,
          onLogin: () => {
            iX(XX.pack)
          }
        }, XX.pack)))
      })
    }
    var wi = CX(35550);

    function Hi(XX) {
      let {
        title: RX
      } = XX;
      return (0, dX.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, dX.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: RX
        })
      })
    }

    function si(XX) {
      let {
        mountAtOnce: RX,
        children: CX
      } = XX;
      const aX = (0, fX.useRef)(null),
        [nX, AX] = (0, fX.useState)(RX),
        oX = (0, wi.b)();
      return (0, fX.useLayoutEffect)((() => {
        const XX = aX.current;
        XX && XX.getBoundingClientRect().top < XX.parentElement.getBoundingClientRect().bottom && AX(!0)
      }), []), nX || oX ? (0, dX.jsx)(dX.Fragment, {
        children: CX
      }) : (0, dX.jsx)("div", {
        ref: aX
      })
    }

    function Oi(XX) {
      let {
        layout: RX,
        mountAtOnce: CX,
        bundleGift: aX,
        superRankTotalDays: nX,
        busy: oX,
        highlightItem: iX,
        onOpen: LX,
        onAct: cX,
        onNeedRecipient: hX,
        onLogin: PX,
        dailyDropTile: GX,
        dealBanner: NX,
        rankWearer: eX
      } = XX;
      const {
        t: bX
      } = (0, AX.E)(), QX = RX.packs.filter((XX => void 0 === (0, HA.f)(XX.pack) && !(0, HA.m)(XX.pack))), TX = RX.packs.filter((XX => void 0 !== (0, HA.f)(XX.pack))), uX = RX.packs.filter((XX => (0, HA.m)(XX.pack))), [jX, SX] = (0, fX.useState)(null), [zX, ZX] = (0, fX.useState)(!1), {
        gameState: JX
      } = (0, WX.n)(["gameState"]), pX = null === jX && (zX || "inGame" === JX);
      return (0, dX.jsxs)(dX.Fragment, {
        children: [(0, dX.jsx)(nR.c, {
          className: "StoreSuperGems",
          gift: aX,
          highlightSku: iX,
          leadingTile: GX,
          afterLeadingTile: NX
        }), null !== RX.superRank && (0, dX.jsxs)(dX.Fragment, {
          children: [(0, dX.jsx)(Hi, {
            title: bX("store:rank")
          }), (0, dX.jsx)(Mi, {
            state: RX.superRank.state,
            urgent: RX.superRank.urgent,
            daysLeft: RX.superRankDaysLeft,
            totalDays: nX,
            recipientHasSuperRank: RX.recipientHasSuperRank,
            wearer: eX,
            live: pX,
            onWake: () => {
              ZX(!0)
            },
            busy: oX,
            highlight: "superRank" === iX,
            onOpen: () => {
              LX("superRank")
            },
            onAct: () => {
              cX("superRank")
            },
            onNeedRecipient: hX,
            onLogin: () => {
              PX("superRank")
            }
          })]
        }), (0, dX.jsxs)(si, {
          mountAtOnce: CX,
          children: [(0, dX.jsx)(Hi, {
            title: bX("store:bundles")
          }), (0, dX.jsx)("div", {
            className: "StorePackGrid",
            children: QX.map((XX => (0, dX.jsx)(vo, {
              pack: XX.pack,
              state: XX.state,
              busy: oX,
              onOpen: () => {
                LX(XX.pack)
              },
              onAct: () => {
                cX(XX.pack)
              },
              onNeedRecipient: hX,
              onLogin: () => {
                PX(XX.pack)
              }
            }, XX.pack)))
          }), (0, dX.jsxs)(si, {
            mountAtOnce: CX,
            children: [(0, dX.jsx)(Hi, {
              title: bX("store:characters")
            }), (0, dX.jsx)(Ii, {
              tiles: TX,
              busy: oX,
              highlightItem: iX,
              onOpen: LX,
              onAct: cX,
              onNeedRecipient: hX,
              onLogin: PX,
              livePack: jX,
              setLivePack: SX
            }), uX.length > 0 && (0, dX.jsxs)(dX.Fragment, {
              children: [(0, dX.jsx)(Hi, {
                title: bX("store:premiumItems")
              }), (0, dX.jsx)(Ii, {
                tiles: uX,
                busy: oX,
                highlightItem: iX,
                onOpen: LX,
                onAct: cX,
                onNeedRecipient: hX,
                onLogin: PX,
                livePack: jX,
                setLivePack: SX
              })]
            })]
          })]
        })]
      })
    }

    function gi(XX) {
      let {
        giftName: RX,
        onChooseRecipient: CX
      } = XX;
      const {
        t: fX
      } = (0, AX.E)();
      return RX ? (0, dX.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: fX("store:giftFor", {
          name: RX
        }),
        children: [fo.b, " ", fX("store:giftFor", {
          name: RX
        })]
      }) : (0, dX.jsxs)("div", {
        ...(0, LX.X)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: CX,
        children: [fo.b, " ", fX("store:chooseRecipient")]
      })
    }

    function Ei(XX) {
      return (0, qX.d)(Date.now()) ? (0, dX.jsx)(ri, {
        ...XX
      }) : (0, dX.jsx)(ti, {
        ...XX
      })
    }

    function ti(XX) {
      let {
        state: RX,
        wearer: CX,
        mode: fX,
        giftName: aX,
        busy: nX,
        highlight: oX,
        purchaseError: iX,
        onBack: LX,
        onChooseRecipient: cX,
        onAct: hX,
        onLogin: PX
      } = XX;
      const {
        t: GX
      } = (0, AX.E)(), NX = hR("gift" !== fX);
      return (0, dX.jsx)(di, {
        tierId: vX.r.id,
        wearer: CX,
        onBack: LX,
        recipient: "gift" === fX && (0, dX.jsx)(gi, {
          giftName: aX,
          onChooseRecipient: cX
        }),
        cta: (0, dX.jsx)(ko, {
          state: RX,
          item: "superRank",
          price: (0, KX.t)(Date.now()).price,
          busy: nX,
          highlight: oX,
          onAct: hX,
          onNeedRecipient: cX,
          onLogin: PX
        }),
        afterCta: (0, dX.jsxs)(dX.Fragment, {
          children: [NX && (0, dX.jsx)("span", {
            className: "StoreTileNote",
            children: NX.text
          }), (null === NX || void 0 === NX ? void 0 : NX.manageUrl) && (0, dX.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: NX.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            children: GX("payments:manageSubscription")
          }), iX && (0, dX.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: GX(iX)
          })]
        })
      })
    }

    function ri(XX) {
      let {
        state: RX,
        daysLeft: CX,
        wearer: aX,
        mode: nX,
        giftName: oX,
        busy: iX,
        highlight: LX,
        purchaseError: cX,
        onBack: hX,
        onChooseRecipient: PX,
        onAct: NX,
        onLogin: eX
      } = XX;
      const {
        t: bX
      } = (0, AX.E)(), {
        userContext: QX
      } = (0, GX.e)(), TX = Date.now(), uX = "gift" !== nX, jX = uX && "subscribed" === RX, SX = uX ? (0, KX.m)(QX.superRankInfo, TX) : null, zX = uX && !jX && "pending" !== RX && (0, DX.subscriptionsSold)(), [WX, ZX] = (0, fX.useState)(!0);
      return (0, dX.jsx)(di, {
        tierId: vX.g.id,
        wearer: aX,
        onBack: hX,
        recipient: !uX && (0, dX.jsx)(gi, {
          giftName: oX,
          onChooseRecipient: PX
        }),
        cta: (0, dX.jsxs)(dX.Fragment, {
          children: [null !== SX && (0, dX.jsx)(YX, {
            className: "StoreTileNote StoreDetailNote",
            until: SX
          }), "recharge" === RX && CX > 0 && (0, dX.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: Bi(bX, CX)
          }), zX && (0, dX.jsx)(Wi, {
            onOfferedChange: ZX
          }), uX && (0, dX.jsx)(oR, {
            showing: !0
          }), !jX && (0, Ko.g)(vX.g.id, TX) && (0, dX.jsx)(ko, {
            state: RX,
            item: "superRank",
            price: (0, KX.t)(TX).price,
            busy: iX,
            highlight: LX,
            secondary: zX && WX,
            onAct: NX,
            onNeedRecipient: PX,
            onLogin: eX
          })]
        }),
        afterCta: cX && (0, dX.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: bX(cX)
        })
      })
    }

    function XL() {}

    function RL() {
      return "true" !== new URLSearchParams(window.location.search).get("tempSubscription") ? null : (0, dX.jsx)("div", {
        className: "StoreTempSubscribe",
        children: (0, dX.jsx)(Wi, {
          onOfferedChange: XL
        })
      })
    }
    var CL = CX(3645);

    function fL(XX) {
      let {
        state: RX,
        view: CX,
        claiming: aX,
        onOpen: oX
      } = XX;
      const {
        t: cX
      } = (0, AX.E)(), hX = (0, fX.useRef)(null), PX = "ready" === CX.kind;
      return (0, ki.b)(hX, PX), (0, dX.jsxs)("div", {
        ref: hX,
        className: nX()("DailyDropTile", {
          DailyDropTileReady: PX
        }),
        children: [PX && (0, dX.jsx)(iX.d, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, dX.jsx)("div", {
          className: "DailyDropTileTitle",
          children: cX("dailyDrop:name")
        }), (0, dX.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, dX.jsx)(CL.e, {
            className: "DailyDropTileBlock"
          }), (0, dX.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, dX.jsx)("span", {
              children: cX("dailyDrop:basicItems")
            }), " ", (0, dX.jsx)("span", {
              children: cX("dailyDrop:collected", {
                count: RX.collected.length,
                total: RX.total
              })
            })]
          })]
        }), "ready" === CX.kind && (0, dX.jsx)(LX.n, {
          className: "DailyDropTileOpen",
          onClick: oX,
          loading: aX,
          children: cX("dailyDrop:open")
        }), "waiting" === CX.kind && (0, dX.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: cX("dailyDrop:nextIn", {
            count: CX.hours
          })
        })]
      })
    }
    var aL = CX(3191);
    const nL = Math.PI / 180;

    function AL(XX) {
      return XX / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function oL(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const fX = (XX / (2 * Math.PI / CX) % CX + CX) % CX;
      let aX = null,
        nX = 1 / 0;
      for (let AX = 0; AX < CX; AX++) {
        if (!RX[AX]) continue;
        const XX = Math.abs(AX - fX),
          oX = Math.min(XX, CX - XX);
        oX < nX && (aX = AX, nX = oX)
      }
      return aX
    }

    function iL(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const fX = oL(XX, RX, CX);
      if (null === fX) return XX;
      const aX = AL(fX, CX) - XX;
      return XX + aX - 2 * Math.PI * Math.round(aX / (2 * Math.PI))
    }
    const LL = 32;

    function cL(XX) {
      if (0 === XX.width || 0 === XX.height) return !0;
      const RX = document.createElement("canvas");
      RX.width = LL, RX.height = LL;
      const CX = RX.getContext("2d", {
        willReadFrequently: !0
      });
      if (!CX) return !0;
      CX.drawImage(XX, 0, 0, LL, LL);
      const {
        data: fX
      } = CX.getImageData(0, 0, LL, LL);
      for (let aX = 3; aX < fX.length; aX += 4)
        if (fX[aX] > 0) return !1;
      return !0
    }

    function dL(XX) {
      XX.width = 0, XX.height = 0
    }

    function hL() {
      return "hidden" === document.visibilityState
    }
    async function PL(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (hL() ? new Promise((XX => {
          const RX = () => {
            hL() || (document.removeEventListener("visibilitychange", RX), XX())
          };
          document.addEventListener("visibilitychange", RX)
        })) : Promise.resolve());
        const CX = Math.min(RX(), 1e3);
        if (CX <= 0) return null;
        const fX = await XX.captureFrame(CX);
        if (null !== fX || !hL()) return null !== fX && cL(fX) ? (dL(fX), null) : fX
      }
    }
    async function GL(XX, RX) {
      const CX = performance.now();
      let fX = 0,
        aX = hL() ? CX : null;
      const nX = () => {
          hL() ? aX ??= performance.now() : null !== aX && (fX += performance.now() - aX, aX = null)
        },
        AX = () => {
          const XX = performance.now();
          return 3e3 - (XX - CX - fX - (null === aX ? 0 : XX - aX))
        };
      document.addEventListener("visibilitychange", nX);
      try {
        let CX = await PL(XX);
        for (; null === CX && RX() && AX() > 0;) CX = await PL(XX, AX);
        return CX
      } finally {
        document.removeEventListener("visibilitychange", nX)
      }
    }

    function NL(XX) {
      let {
        cosmetics: RX
      } = XX;
      return (0, dX.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, dX.jsx)(eo.c, {
          cosmetics: RX
        })
      })
    }

    function eL(XX) {
      let {
        worn: RX,
        Aa: CX,
        oa: aX,
        prompting: iX,
        className: LX
      } = XX;
      const {
        t: cX
      } = (0, AX.E)(), hX = (0, fX.useRef)(null), [PX, GX] = (0, fX.useState)(null), [NX, eX] = (0, fX.useState)(!1), [bX, QX] = (0, fX.useState)(!1), TX = (0, fX.useRef)([]), uX = (0, fX.useRef)(null), jX = (0, fX.useRef)(0), zX = (0, fX.useRef)(null), WX = (0, fX.useRef)(!0), ZX = (0, fX.useCallback)((() => {
        const XX = uX.current,
          RX = TX.current,
          CX = oL(jX.current, RX),
          fX = null === CX ? null : RX[CX],
          aX = null === XX || void 0 === XX ? void 0 : XX.getContext("2d");
        XX && fX && aX && (XX.width === fX.width && XX.height === fX.height || (XX.width = fX.width, XX.height = fX.height), aX.clearRect(0, 0, XX.width, XX.height), aX.drawImage(fX, 0, 0))
      }), []);
      async function JX(XX, RX) {
        const CX = performance.now(),
          fX = () => hX.current === XX;
        let aX = 0;
        for (const nX of function() {
            let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const RX = [],
              CX = new Set;
            for (let fX = XX / 2; fX >= 1 && Number.isInteger(fX); fX /= 2)
              for (let aX = 0; aX < XX; aX += fX) CX.has(aX) || (CX.add(aX), RX.push(aX));
            for (let fX = 0; fX < XX; fX++) CX.has(fX) || RX.push(fX);
            return RX
          }()) {
          if (!fX()) break;
          XX.turnCamera(AL(nX));
          const CX = 0 === nX ? await GL(RX, fX) : await PL(RX);
          if (!fX()) {
            null !== CX && dL(CX);
            break
          }
          if (null !== CX) TX.current[nX] = CX, aX++, 0 === nX && GX("stills");
          else if (0 === nX) break
        }
        aX > 0 && console.info(`Lucky Skin Block's Before: ${aX} stills in ${Math.round(performance.now()-CX)} ms`)
      }

      function pX(XX) {
        var RX, CX;
        (null === (RX = zX.current) || void 0 === RX ? void 0 : RX.pointerId) === XX.pointerId && (zX.current = null, WX.current || (jX.current = iL(jX.current, TX.current), ZX(), null === (CX = hX.current) || void 0 === CX || CX.turnCamera(jX.current)))
      }(0, fX.useEffect)((() => {
        "stills" === PX && ZX()
      }), [PX, ZX]), (0, fX.useEffect)((() => () => {
        for (const XX of TX.current) XX && dL(XX);
        TX.current = []
      }), []);
      const BX = iX && !bX,
        VX = BX ? {
          onPointerDown: XX => {
            null === zX.current && (XX.currentTarget.setPointerCapture(XX.pointerId), zX.current = {
              pointerId: XX.pointerId,
              startX: XX.clientX,
              startTurn: jX.current
            })
          },
          onPointerMove: XX => {
            const RX = zX.current;
            var CX;
            null !== RX && RX.pointerId === XX.pointerId && (jX.current = RX.startTurn - (XX.clientX - RX.startX) * nL, ZX(), WX.current || null === (CX = hX.current) || void 0 === CX || CX.turnCamera(jX.current))
          },
          onPointerUp: pX,
          onPointerCancel: pX
        } : {};
      return (0, dX.jsxs)("div", {
        className: nX()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: BX
        }, LX),
        children: [(0, dX.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, dX.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            ...VX,
            children: ["stills" === PX && (0, dX.jsx)("canvas", {
              ref: uX,
              className: "DailyDropRevealBeforeStill"
            }), "head" === PX && (0, dX.jsx)(NL, {
              cosmetics: RX
            }), null === PX && (0, dX.jsx)(SX.c, {})]
          }), (0, dX.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: cX("dailyDrop:before")
          })]
        }), (0, dX.jsx)(oX.c, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, dX.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, dX.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            children: [(0, dX.jsx)("div", {
              className: nX()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: NX
              }),
              children: (0, dX.jsx)(fX.Suspense, {
                fallback: null,
                children: (0, dX.jsx)(Wo.b, {
                  onNoWebGl: () => {
                    GX("head"), QX(!0)
                  },
                  ref: hX,
                  onReady: () => {
                    var XX, CX;
                    null === (XX = hX.current) || void 0 === XX || XX.resetCamera(), null === (CX = hX.current) || void 0 === CX || CX.setAllCosmetics(RX)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const XX = hX.current;
                        if (!XX) return;
                        const RX = XX.getDevTools();
                        try {
                          RX && await JX(XX, RX)
                        } catch (nX) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", nX)
                        } finally {
                          WX.current = !1
                        }
                        if (hX.current !== XX) return;
                        TX.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, LC.n)("daily_drop.before_head", "no_front_still"), GX("head")), null === zX.current && (jX.current = iL(jX.current, TX.current)), XX.turnCamera(jX.current), ZX(), XX.updateCosmetic(CX, aX);
                        const fX = new Promise((XX => {
                          setTimeout(XX, 1e4)
                        }));
                        await Promise.race([XX.ensureReadyForCapture(CX), fX]).catch((XX => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", XX)
                        })), hX.current === XX && eX(!0)
                      }()
                    }))
                  }
                })
              })
            }), bX && (ra.K.includes(CX) ? (0, dX.jsx)(NL, {
              cosmetics: {
                ...RX,
                [CX]: aX
              }
            }) : (0, dX.jsx)("img", {
              className: "DailyDropRevealAfterPiece",
              src: `/textures/charSkins/previews/${(0,aL.j)(CX,aX).previewTex}.png`,
              alt: "",
              draggable: !1
            })), !NX && !bX && (0, dX.jsx)(SX.c, {}), (0, dX.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...VX
            })]
          }), (0, dX.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: cX("dailyDrop:after")
          })]
        })]
      })
    }
    const bL = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      QL = {
        opening: 900,
        shrinking: 700
      };

    function TL(XX) {
      let {
        drop: RX,
        onClose: CX
      } = XX;
      const {
        t: aX
      } = (0, AX.E)(), {
        userContext: iX
      } = (0, GX.e)(), {
        state: cX,
        view: hX
      } = (0, LC.v)(), [PX, NX] = (0, fX.useState)("closed"), [eX] = (0, fX.useState)((() => ({
        ...iX.getPlayerCosmetics()
      }))), [bX] = (0, fX.useState)((() => (0, LC.f)(RX, eX))), [QX, TX] = (0, fX.useState)(!1), [uX, jX] = (0, fX.useState)(!1), [SX] = (0, fX.useState)((() => null === cX ? Promise.resolve(null) : GC(cX))), [zX, ZX] = (0, fX.useState)(null), JX = (0, AC.b)(), {
        gameState: pX
      } = (0, WX.n)(["gameState"]);
      async function BX() {
        const XX = await SX;
        JX.current && (null === XX ? (CX(), async function(XX) {
          let RX = null;
          try {
            const CX = await PC();
            null === XX || XX.remindersOn || null !== hC.k.getItem(CX) || (RX = CX)
          } catch (fX) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", fX)
          }
          if (null === RX) return void await (0, cC.l)("dailyDrop");
          const CX = RX;
          await (0, cC.l)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              hC.k.setItem(CX, !0), eC(null)
            }
          })
        }(cX)) : ((0, cC.h)(), ZX(XX), NX("remind")))
      }

      function VX(XX) {
        null !== zX && function(XX, RX) {
          hC.k.setItem(XX.askedKey, !0), (0, nC.n)(), (0, LC.n)("daily_drop.remind", RX ? "yes" : "no"), RX && eC(XX.requester)
        }(zX, XX), CX()
      }(0, fX.useEffect)((() => {
        (0, LC.n)("daily_drop.reveal_step", PX)
      }), [PX]), (0, fX.useEffect)((() => {
        const XX = QL[PX];
        if (void 0 === XX) return;
        const RX = setTimeout((() => {
          NX(bL[PX])
        }), XX);
        return () => {
          clearTimeout(RX)
        }
      }), [PX]);
      const MX = aX(`dailyDrop:kind_${bX.Aa}`),
        UX = cX && aX("dailyDrop:collected", {
          count: cX.collected.length,
          total: cX.total
        }),
        FX = "revealed" === PX || "shrinking" === PX,
        xX = "equip" !== PX && "remind" !== PX;
      return (0, dX.jsx)(ja.b, {
        className: "DailyDropRevealScreen",
        close: "remind" === PX ? () => {
          VX(!1)
        } : CX,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, dX.jsxs)("div", {
          className: nX()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === PX,
            DailyDropRevealShrinking: "shrinking" === PX,
            DailyDropRevealFiguresShown: "shrinking" === PX || "equip" === PX || "remind" === PX
          }),
          children: [(0, dX.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, dX.jsx)(eL, {
              className: "DailyDropRevealStageFigures",
              worn: eX,
              Aa: bX.Aa,
              oa: bX.oa,
              prompting: !xX
            }), ("closed" === PX || "opening" === PX) && (0, dX.jsx)(CL.e, {
              className: "DailyDropRevealBlock",
              open: "opening" === PX
            }), FX && (0, dX.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, dX.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,aL.j)(bX.Aa,bX.oa).previewTex}.png`,
                alt: MX,
                draggable: !1
              })
            })]
          }), xX && (0, dX.jsxs)(dX.Fragment, {
            children: [(0, dX.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, dX.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: FX ? MX : aX("dailyDrop:name")
              }), "closed" === PX && (0, dX.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: aX("dailyDrop:tapToOpen")
              }), "revealed" === PX && (0, dX.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: aX("dailyDrop:tapToContinue")
              })]
            }), (0, dX.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": aX("closed" === PX ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                NX(bL[PX])
              }
            })]
          }), "equip" === PX && (0, dX.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, dX.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: MX
            }), (0, dX.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: aX("dailyDrop:equipQuestion")
            }), (0, dX.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, dX.jsx)(LX.d, {
                className: "DailyDropRevealButton",
                disabled: QX,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, LC.n)("daily_drop.not_now", RX), BX()
                },
                children: aX("dailyDrop:notNow")
              }), (0, dX.jsx)(LX.d, {
                className: "DailyDropRevealButton",
                loading: QX,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, LC.n)("daily_drop.equip", RX), TX(!0), jX(!1);
                    try {
                      await (0, LC.d)(iX, bX.Aa, bX.oa)
                    } catch (XX) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", XX), TX(!1), void jX(!0)
                    }
                    await BX()
                  }()
                },
                children: aX("dailyDrop:equip")
              })]
            }), uX && (0, dX.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: aX("dailyDrop:equipFailed")
            }), !(0, WX.f)(pX) && (0, dX.jsxs)("button", {
              type: "button",
              className: "DailyDropRevealCustomise",
              disabled: QX,
              onClick: () => {
                var XX;
                (0, LC.n)("daily_drop.customise", RX), XX = bX.Aa, BC.j.ed(Ga, XX), WX.d.set({
                  openEverythingMenuName: MR.p.CUSTOMISATION
                }), CX()
              },
              children: [aX("dailyDrop:customise"), " ", (0, dX.jsx)(oX.c, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), UX && (0, dX.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [UX, "waiting" === (null === hX || void 0 === hX ? void 0 : hX.kind) && ` \xb7 ${aX("dailyDrop:nextInInline",{count:hX.hours})}`]
            })]
          }), "remind" === PX && (0, dX.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, dX.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: aX("dailyDrop:remindTitle")
            }), (0, dX.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: aX("dailyDrop:remindSubtitle")
            }), (0, dX.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, dX.jsx)(LX.d, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  VX(!1)
                },
                children: aX("dailyDrop:remindNo")
              }), (0, dX.jsx)(LX.n, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  VX(!0)
                },
                children: aX("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function uL(XX, RX) {
      const {
        t: CX
      } = (0, AX.E)(), aX = function(XX, RX) {
        const {
          state: CX,
          view: aX
        } = (0, LC.v)(), [nX, AX] = (0, fX.useState)(!1), [oX, iX] = (0, fX.useState)(!1), [LX, cX] = (0, fX.useState)(null), dX = (0, fX.useRef)(null), hX = (0, fX.useRef)(!1), PX = RX && "ready" === (null === aX || void 0 === aX ? void 0 : aX.kind);
        (0, fX.useEffect)((() => {
          XX ? PX && !hX.current && (hX.current = !0, (0, LC.n)("daily_drop.shown", "tile")) : hX.current = !1
        }), [XX, PX]), (0, fX.useEffect)((() => {
          XX || (bX(), iX(!1))
        }), [XX]);
        const GX = XX && null === LX && !(0, LC.l)(aX);
        (0, fX.useEffect)((() => {
          GX && WX.d.set({
            openEverythingMenuName: MR.p.CUSTOMISATION
          })
        }), [GX]);
        const NX = (0, fX.useRef)(!1),
          eX = (0, fX.useRef)(XX);

        function bX() {
          null !== dX.current && (dX.current = null, cX(null))
        }
        return eX.current = XX, {
          state: CX,
          view: aX,
          claiming: nX,
          claimFailed: oX,
          reveal: LX,
          open: async function() {
            if (!NX.current) {
              NX.current = !0, AX(!0), iX(!1);
              try {
                const {
                  state: XX,
                  drop: RX
                } = await (0, LC.b)();
                if (null === XX || null === RX) return;
                if (!eX.current) return;
                (0, LC.n)("daily_drop.open", RX), dX.current = {
                  state: XX,
                  drop: RX
                }, cX(dX.current)
              } catch (XX) {
                console.error("Failed to claim the Lucky Skin Block", XX), eX.current && iX(!0)
              } finally {
                NX.current = !1, AX(!1)
              }
            }
          },
          closeReveal: bX
        }
      }(XX, RX);
      return {
        shown: (0, LC.l)(aX.view) || null !== aX.reveal,
        tile: aX.state && aX.view && (0, dX.jsx)(fL, {
          state: aX.state,
          view: aX.view,
          claiming: aX.claiming,
          onOpen: aX.open
        }),
        claimFailed: aX.claimFailed && (0, dX.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: CX("dailyDrop:claimFailed")
        }),
        reveal: aX.reveal && (0, dX.jsx)(TL, {
          drop: aX.reveal.drop,
          onClose: aX.closeReveal
        })
      }
    }

    function jL(XX) {
      let {
        show: RX
      } = XX;
      const CX = uL(RX, RX);
      return (0, iR.C)(RX && CX.shown, (0, iR.F)(), (XX => {
        (0, LC.n)("daily_drop.store_only_open", XX)
      })), RX && CX.shown ? (0, dX.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [CX.claimFailed, CX.tile && (0, dX.jsx)("div", {
          className: "StoreDailyDropOnlyTile",
          children: CX.tile
        }), CX.reveal]
      }) : null
    }
    var SL = CX(3663),
      zL = CX(35556),
      WL = CX(35567);

    function ZL(XX) {
      let {
        view: RX,
        highlight: CX,
        scrollSignal: aX,
        onScrolledIntoView: nX
      } = XX;
      const {
        t: oX
      } = (0, AX.E)(), {
        purchaseUnderWay: iX,
        notice: LX,
        needsLogin: cX,
        buyPack: hX
      } = (0, WL.c)("banner");
      (0, SL.T)(RX.arm, "banner");
      const PX = (0, fX.useRef)(null);
      return (0, fX.useEffect)((() => {
        var XX;
        aX > 0 && (null === (XX = PX.current) || void 0 === XX || XX.scrollIntoView({
          block: "nearest"
        }), nX())
      }), [aX]), (0, dX.jsxs)("div", {
        ref: PX,
        className: "NewPlayerDealBanner",
        children: [(0, dX.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, dX.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: oX("newPlayerDeal:title")
          }), (0, dX.jsx)(zL.b, {
            endsAt: RX.endsAt
          })]
        }), (0, dX.jsx)(zL.d, {
          view: RX,
          needsLogin: cX,
          busy: iX,
          highlight: CX,
          onBuy: XX => {
            hX(RX, XX)
          }
        }), (0, dX.jsx)(Pi.j, {
          notice: LX,
          className: "SmallTextBold NewPlayerDealNotice"
        })]
      })
    }
    CX(35559);
    var JL = CX(3669);

    function pL(XX) {
      let {
        wallet: RX,
        close: CX
      } = XX;
      const {
        t: fX
      } = (0, AX.E)();
      return (0, dX.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, dX.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, dX.jsx)("span", {
            children: fX("newPlayerDeal:giftable")
          }), (0, dX.jsx)(zo.c, {
            amount: (0, EA.c)(RX)
          }), (0, dX.jsx)("span", {
            children: fX("newPlayerDeal:ungiftable")
          }), (0, dX.jsx)(zo.c, {
            amount: RX.ungiftable
          })]
        }), (0, dX.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: fX("newPlayerDeal:ungiftableWhy")
        }), (0, dX.jsx)(LX.n, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: CX,
          children: fX("general:ok")
        })]
      })
    }

    function BL(XX) {
      aR.NotificationProvider.showCustomPopup({
        body: RX => (0, dX.jsx)(pL, {
          wallet: XX,
          close: RX
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const VL = {
      kind: "board"
    };
    let ML = !1;

    function UL(XX) {
      return "found" === XX.status || "error" === XX.status && "store:giftRecipientLookupFailed" === XX.error ? XX.name : null
    }(0, iR.w)(tX.prefetchBillingOfferings);
    const FL = (0, fX.memo)((function(XX) {
      var RX;
      let {
        show: aX
      } = XX;
      const {
        t: oX
      } = (0, AX.E)(), {
        userContext: iX
      } = (0, GX.e)(), LX = (0, DX.usePurchasesAllowed)(), cX = iX !== BX.NULL_USER_CONTEXT, hX = oo(iX, aX), [PX, NX] = (0, eX.b)(), {
        page: bX,
        urlMode: QX,
        goTo: TX
      } = (0, io.i)(), uX = function(XX) {
        return "superRank" === XX.kind ? "superRank" : "pack" === XX.kind ? XX.pack : null
      }(bX), {
        openEverythingMenuName: jX,
        gameState: SX
      } = (0, WX.n)(["openEverythingMenuName", "gameState"]), zX = null !== jX, ZX = "landingPage" === SX;
      ! function(XX, RX) {
        const [aX] = (0, fX.useState)(ho.f), [nX, AX] = (0, fX.useState)(!1);
        aX && RX && !nX && AX(!0);
        const oX = (0, wf.D)(),
          iX = aX && nX && XX && !oX;
        (0, fX.useEffect)((() => {
          if (!iX) return;
          let XX = null,
            RX = null,
            fX = null;
          const aX = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, rX.getBillingClient)().purchaseUnderWay,
            nX = () => {
              var CX;
              null === (CX = fX) || void 0 === CX || CX(), fX = null, null !== XX && (clearTimeout(XX), XX = null), null !== RX && (clearTimeout(RX), RX = null)
            },
            AX = () => {
              (0, Lo.s)(!1), (0, Lo.o)(!1), nX(), XX = setTimeout((() => {
                XX = null, fX = (0, co.c)((() => {
                  fX = null, aX() ? AX() : ((0, Lo.s)(!0), RX = setTimeout((() => {
                    RX = null, fX = (0, co.c)((() => {
                      fX = null, aX() ? AX() : (0, Lo.o)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => CX(5358))).then((XX => {
                    XX.startBackgroundGameSetup()
                  }), (XX => {
                    console.warn("Background game setup: its chunk failed to load", XX)
                  })))
                }))
              }), 2e3)
            };
          for (const CX of Po) window.addEventListener(CX, AX, {
            capture: !0,
            passive: !0
          });
          return AX(), () => {
            for (const XX of Po) window.removeEventListener(XX, AX, {
              capture: !0
            });
            nX(), (0, Lo.s)(!1), (0, Lo.o)(!1)
          }
        }), [iX])
      }(aX && zX && ZX, "pack" === bX.kind), (0, fX.useEffect)((() => {
        zX && (0, tX.prefetchBillingOfferings)()
      }), [zX]), (0, fX.useEffect)((() => {
        zX && !aX && ZX && (0, Go.p)()
      }), [zX, aX, ZX]);
      const [JX, pX] = (0, fX.useState)(0), [VX, MX] = (0, fX.useState)(null), [UX, FX] = (0, fX.useState)(null), [xX, yX] = (0, fX.useState)(null), [kX, mX] = (0, fX.useState)(null), [vX, lX] = (0, fX.useState)(0), YX = (0, fX.useRef)(null), IX = (0, fX.useRef)(null), wX = (0, fX.useRef)(null), HX = (0, fX.useRef)(!1), sX = (0, iR.F)(), OX = (0, fX.useRef)(0);

      function gX() {
        pX((XX => XX + 1))
      }(0, fX.useEffect)((() => {
        if (aX) {
          if (ML = !0, (0, iR.m)(), sX && sX.seq !== OX.current) {
            var XX;
            OX.current = sX.seq, "loginResume" !== sX.source && (0, iR.A)();
            const RX = (0, iR.e)(sX);
            QX || TX(RX), mX(null !== (XX = sX.highlight) && void 0 !== XX ? XX : null);
            const CX = "newPlayerDeal" === sX.source || "loginResume" === sX.source && void 0 !== sX.highlight && (0, SL.g)(iX).includes(sX.highlight);
            lX((XX => CX ? XX + 1 : 0)), FX(null), "gift" === sX.mode && sX.giftRecipientName ? hX.choose(sX.giftRecipientName, "prefilled") : hX.clear(), "gift" !== sX.mode || sX.giftRecipientName || gX()
          }
        } else lX(0)
      }), [aX, sX]), (0, iR.C)(aX, sX, (XX => {
        (0, eR.reportAnalyticsClick)({
          id: "store.open",
          value: XX
        })
      }));
      const EX = (0, SL.P)(),
        XR = null !== kX && null === EX && null === (0, SL.k)((0, SL.e)(iX)) && (0, SL.g)(iX).includes(kX);
      (0, fX.useEffect)((() => {
        if (!kX) return;
        const XX = setTimeout((() => {
          mX(null)
        }), XR ? 15e3 : 4e3);
        return () => {
          clearTimeout(XX)
        }
      }), [kX, XR]), (0, fX.useLayoutEffect)((() => {
        const XX = YX.current;
        if (!aX || !XX) return IX.current = null, void(wX.current = null);
        var RX;
        if (uX) IX.current = uX, null === (RX = XX.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === RX || RX.focus();
        else if (IX.current) {
          const RX = wX.current;
          null !== RX && (XX.scrollTop = RX);
          const CX = XX.querySelector(`[data-store-item="${IX.current}"]`);
          if (CX) {
            const fX = CX.getBoundingClientRect(),
              aX = XX.getBoundingClientRect();
            CX.focus({
              preventScroll: null !== RX && fX.bottom > aX.top && fX.top < aX.bottom
            })
          }
          IX.current = null
        }
      }), [uX, aX]), (0, fX.useEffect)((() => {
        FX(null)
      }), [hX.query]), (0, fX.useEffect)((() => {
        if (!xX) return;
        const XX = setTimeout((() => {
          yX(null)
        }), 8e3);
        return () => {
          clearTimeout(XX)
        }
      }), [xX]);
      const RR = iX.superRankInfo,
        CR = iX.isLoggedIn() || (0, DX.guestsMayBuy)(),
        fR = iX.getOwnedCosmeticPacks(),
        aR = (0, fo.l)(hX.query),
        nR = (0, fo.e)({
          mode: aR,
          loggedIn: cX ? CR : null,
          superRankInfo: RR,
          soldTierId: (0, KX.t)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: fR,
          packs: HA.s,
          recipient: hX.recipient
        });
      (0, fX.useEffect)((() => {
        if (!CR || !aX) return;
        const XX = (0, SL.g)(iX),
          RX = (0, iR.A)((RX => !XX.includes(RX.item))),
          CX = RX && (0, fo.j)(RX, HA.s);
        RX && CX && ((0, eR.reportAnalyticsClick)({
          id: "store.login_resume",
          value: RX.item
        }), (0, iR.p)(CX))
      }), [CR, aX]);
      const AR = aX && "gift" === aR,
        oR = (0, fX.useRef)(AR);
      oR.current = AR;
      const LR = "none" !== hX.recipient.status,
        cR = (0, fX.useRef)(!1);
      (0, fX.useEffect)((() => {
        AR ? LR && !cR.current && (cR.current = !0, async function(XX) {
          var RX;
          if ("gift" === (null === (RX = (0, JL.h)()) || void 0 === RX ? void 0 : RX.show)) return void BL(JL.d);
          const CX = await (0, EA.e)();
          null !== CX && CX.ungiftable > 0 && XX() && BL(CX)
        }((() => oR.current))) : cR.current = !1
      }), [AR, LR]);
      const dR = (0, fo.m)({
        superRankDaysLeft: nR.superRankDaysLeft,
        openedThisSession: ML || aX,
        seenNewItems: (0, iR.j)()
      });
      (0, fX.useEffect)((() => {
        (0, iR.z)(dR)
      }), [dR]);
      const hR = "self" === aR,
        PR = uL(aX, aX && hR && "board" === bX.kind);
      if (!aX || !LX) return null;
      const GR = NX > PX && PX <= 700,
        NR = !GR && NX <= 420,
        bR = "gift" === aR ? UL(hX.recipient) : null,
        QR = null !== VX,
        TR = "gift" === aR ? {
          name: bR,
          cosmetics: hX.recipientCosmetics,
          gift: !0
        } : {
          name: cX && iX.getPlayerName() || null,
          cosmetics: iX.getPlayerCosmetics(),
          gift: !1
        };

      function uR(XX) {
        (0, gA.c)(XX, "gift" === aR ? hX.query.trim() : null)
      }

      function jR(XX, RX) {
        (0, eR.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${RX?"gift":"self"}:${XX}`
        }), RX && (hX.recordGift(RX.name, XX), SR(RX))
      }

      function SR(XX) {
        ! function(XX) {
          try {
            hC.k.setItem(ao, (0, fo.u)(Ao(), XX))
          } catch {}
        }({
          name: XX.name,
          cosmetics: XX.cosmetics
        }), TX(VL), yX((RX => {
          var CX;
          return {
            name: XX.name,
            seq: (null !== (CX = null === RX || void 0 === RX ? void 0 : RX.seq) && void 0 !== CX ? CX : 0) + 1
          }
        }))
      }
      async function zR(XX) {
        var RX, CX;
        if (HX.current) return;
        if (!CR) return void uR(XX);
        FX(null), mX(null);
        const fX = "gift" === aR ? {
          name: UL(hX.recipient),
          cosmetics: hX.recipientCosmetics
        } : null;
        if (fX && !fX.name) return void gX();
        const aX = "superRank" === XX ? (0, KX.t)(Date.now()).id : (0, sA.e)(XX);
        HX.current = !0;
        const nX = await (0, Ro.d)(aX, null !== (RX = null === fX || void 0 === fX ? void 0 : fX.name) && void 0 !== RX ? RX : null);
        if (HX.current = !1, !nX) return;
        MX(XX);
        const AX = await EA.g.purchase(aX, null !== (CX = null === fX || void 0 === fX ? void 0 : fX.name) && void 0 !== CX ? CX : null, nX);
        MX(null), AX ? FX(AX) : (jR(XX, fX), fX && (0, Co.e)(aX, nX, fX.name), fX || (await (0, tA.flushClientAnalyticsEvents)(), (0, OA.refreshWithoutConfirmation)("superRank" === XX ? "/super-rank-welcome" : `/pack-welcome/${XX}`)))
      }
      const WR = nX()("Store", {
        StoreGift: "gift" === aR,
        StorePortrait: GR,
        StoreCompact: NR
      });
      if ("pack" === bX.kind) {
        const XX = bX.pack,
          RX = nR.packs.find((RX => RX.pack === XX));
        return (0, dX.jsx)("div", {
          ref: YX,
          className: "CosmeticShopContainer",
          children: (0, dX.jsx)(Xo.h, {
            pack: XX,
            onBack: () => {
              TX(VL)
            },
            onPurchased: RX => {
              jR(XX, RX ? {
                name: RX,
                cosmetics: null
              } : null)
            },
            giftCta: "gift" === aR && bR && RX && (0, dX.jsxs)(dX.Fragment, {
              children: [(0, dX.jsx)(ko, {
                state: RX.state,
                item: XX,
                price: (ZR = XX, "superRank" === ZR ? (0, KX.t)(Date.now()).price : (0, sA.f)(ZR)),
                busy: QR,
                onAct: () => {
                  zR(XX)
                },
                onNeedRecipient: () => {
                  TX(VL), gX()
                },
                onLogin: () => {
                  uR(XX)
                },
                highlight: kX === XX
              }), UX && (0, dX.jsx)("span", {
                className: "CosmeticShopGiftError SmallTextBold",
                children: oX(UX)
              })]
            }),
            ownedPacks: fR,
            startAsGift: "gift" === aR,
            initialGiftRecipient: "gift" === aR ? null !== bR && void 0 !== bR ? bR : hX.query.trim() : "",
            highlightCta: kX === XX
          }, XX)
        })
      }
      var ZR;
      return "superRank" === bX.kind && null !== nR.superRank ? (0, dX.jsx)("div", {
        ref: YX,
        className: nX()(WR, "StoreDetailView"),
        children: (0, dX.jsx)(Ei, {
          state: nR.superRank.state,
          daysLeft: nR.superRankDaysLeft,
          wearer: TR,
          mode: aR,
          giftName: bR,
          busy: QR,
          highlight: "superRank" === kX,
          purchaseError: UX,
          onBack: () => {
            TX(VL)
          },
          onChooseRecipient: () => {
            TX(VL), gX()
          },
          onAct: () => {
            zR("superRank")
          },
          onLogin: () => {
            uR("superRank")
          }
        })
      }) : (0, dX.jsxs)("div", {
        ref: YX,
        className: WR,
        onScroll: XX => {
          wX.current = XX.currentTarget.scrollTop
        },
        children: [(0, dX.jsx)("div", {
          className: "StoreTopRow",
          children: (0, dX.jsx)(jo, {
            selfName: cX ? iX.getPlayerName() : "",
            giftRecipient: hX,
            suggestionsVersion: null !== (RX = null === xX || void 0 === xX ? void 0 : xX.seq) && void 0 !== RX ? RX : 0,
            pulseSignal: JX,
            disabled: QR || !cX
          })
        }), xX && (0, dX.jsxs)("div", {
          className: "StoreNotice StoreNoticeGiftSent",
          onClick: () => {
            yX(null)
          },
          children: [(0, dX.jsx)(rA.d, {
            showSignal: xX.seq
          }), fo.b, " ", oX("store:giftSent", {
            name: xX.name
          })]
        }, xX.seq), !xX && UX && (0, dX.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: oX(UX)
        }), hR && PR.claimFailed, (0, dX.jsx)(Oi, {
          layout: nR,
          mountAtOnce: null !== IX.current,
          bundleGift: "gift" === aR ? {
            recipientName: bR,
            lookingUp: "pending" === hX.recipient.status,
            busy: QR,
            onNeedRecipient: gX,
            onSent: XX => {
              (0, eR.reportAnalyticsClick)({
                id: "store.purchase_done",
                value: "gift:superGems"
              }), SR({
                name: XX,
                cosmetics: hX.recipientCosmetics
              })
            }
          } : null,
          superRankTotalDays: (0, fo.q)(RR),
          busy: QR,
          highlightItem: kX,
          onOpen: function(XX) {
            (0, eR.reportAnalyticsClick)({
              id: "store.item_open",
              value: XX
            }), TX((0, iR.h)(XX))
          },
          onAct: zR,
          onNeedRecipient: gX,
          onLogin: uR,
          dailyDropTile: hR && PR.tile,
          rankWearer: TR,
          dealBanner: "self" === aR && null !== EX && (0, dX.jsx)(ZL, {
            view: EX,
            highlight: kX,
            scrollSignal: vX,
            onScrolledIntoView: () => {
              lX(0)
            }
          })
        }), "gift" !== aR && !(0, qX.d)(Date.now()) && (0, dX.jsx)(RL, {}), PR.reveal]
      })
    }));
    var xL = CX(3772),
      yL = CX(10032),
      kL = CX(9852),
      mL = CX(3877),
      vL = CX(3695),
      KL = CX(3734),
      qL = CX(3747),
      lL = CX(3749),
      YL = CX(3829),
      DL = CX(3810),
      IL = CX(3356),
      wL = CX(3429),
      HL = CX(3383),
      sL = CX(2262),
      OL = CX(3753),
      gL = CX(3433);

    function EL(XX) {
      let {
        show: RX
      } = XX;
      return RX ? (0, dX.jsx)(tL, {}) : null
    }

    function tL() {
      const {
        t: XX
      } = (0, AX.E)(), {
        followsLeader: RX
      } = (0, vL.i)(), {
        loading: CX,
        friends: aX,
        requests: iX,
        invites: cX
      } = (0, sX.k)(), {
        userContext: hX
      } = (0, GX.e)(), [PX, NX] = (0, fX.useState)(gL.k);
      (0, fX.useEffect)((() => {
        (0, gL.d)()
      }), []);
      const eX = iX.map((XX => XX.name)),
        {
          state: bX,
          recentRequesters: QX
        } = (0, DL.t)(),
        TX = new Map([...("loaded" === bX.status ? bX.recentPlayers : []).map((XX => [XX.preview.name, XX])), ...QX.map((XX => [XX.name, XX]))]),
        uX = (0, fX.useRef)(null),
        [zX, WX] = (0, fX.useState)(""),
        [ZX, JX] = (0, fX.useState)("Enter"),
        [pX, BX] = (0, fX.useState)(null);

      function VX() {
        zX && (JX("Loading"), (0, HL.i)(zX, "social_menu").then((XX => {
          if (uX.current) switch (XX.kind) {
            case "sent":
              JX("Success");
              break;
            case "becameFriends":
              JX("BecameFriends");
              break;
            case "failed":
              BX(XX.message), JX("Error")
          }
        })))
      }
      return (0, fX.useEffect)((() => {
        if ("Enter" === ZX || "Loading" === ZX) return;
        const XX = setTimeout((() => {
          uX.current.value = "", WX(""), JX("Enter")
        }), "Success" === ZX ? 1e3 : 4e3);
        return () => {
          clearTimeout(XX)
        }
      }), [ZX]), (0, dX.jsx)("div", {
        className: "SocialMenu",
        children: (0, dX.jsxs)("div", {
          className: "SocialMenuInner",
          children: [(0, dX.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, dX.jsxs)("div", {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, dX.jsx)(lL.c, {
                label: XX("socialBar:addFriend")
              }), (0, dX.jsxs)("div", {
                className: "AddFriendBody",
                children: [(0, dX.jsxs)("div", {
                  className: nX()("AddFriendBodyOverlay", {
                    [`AddFriendBodyOverlay${ZX}`]: !0
                  }),
                  children: ["Loading" === ZX && (0, dX.jsx)(SX.c, {}), "Success" === ZX && (0, dX.jsx)(oX.c, {
                    name: "check"
                  }), "BecameFriends" === ZX && (0, dX.jsx)(dX.Fragment, {
                    children: XX("socialBar:nowFriends", {
                      playerName: zX
                    })
                  }), "Error" === ZX && pX && (0, dX.jsx)(dX.Fragment, {
                    children: XX(pX.translationKey, pX.params)
                  })]
                }), (0, dX.jsxs)("div", {
                  className: "PlayerSearch",
                  children: [(0, dX.jsx)(jX.c, {
                    className: "PlayerSearchInput",
                    placeholderText: XX("socialBar:enterPlayerName"),
                    domRef: uX,
                    onValueChange: XX => {
                      WX((0, FX.r)(XX)), uX.current.value = (0, FX.r)(XX)
                    },
                    onEnter: () => {
                      zX && (0, eR.reportAnalyticsClick)({
                        id: "social.add_friend",
                        value: "social_menu"
                      }), VX()
                    }
                  }), (0, dX.jsxs)(LX.d, {
                    className: "PlayerSearchInputButton SmallTextLight",
                    onClick: () => {
                      VX()
                    },
                    analyticsClick: {
                      id: "social.add_friend",
                      value: "social_menu"
                    },
                    children: [(0, dX.jsx)(oX.c, {
                      name: "user-plus"
                    }), " ", XX("socialBar:sendRequest")]
                  })]
                })]
              }), (0, dX.jsx)(OL.e, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), cX.length > 0 && (0, dX.jsxs)("div", {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, dX.jsx)(lL.c, {
                label: XX("socialBar:invites"),
                meta: cX.length
              }), cX.map((RX => (0, dX.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, dX.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, dX.jsx)(IL.e, {
                    invite: RX
                  })
                }), (0, dX.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, dX.jsx)(IL.g, {
                    invite: RX
                  })
                }), (0, dX.jsx)(LX.n, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, wL.d)(RX)
                  },
                  analyticsClick: {
                    id: "social.accept_invite",
                    value: `social_menu:${RX.destination.kind}`
                  },
                  children: XX("general:join")
                }), (0, dX.jsx)(PR.e, {
                  tooltipInner: (0, dX.jsx)(dX.Fragment, {
                    children: XX("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, dX.jsx)(LX.h, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === PX || void 0 === PX ? void 0 : PX.kind) && PX.inviteId === RX.id,
                    onClick: () => {
                      sX.e.declineInvite(RX.id)
                    },
                    analyticsClick: {
                      id: "social.decline_invite",
                      value: `social_menu:${RX.destination.kind}`
                    },
                    children: (0, dX.jsx)(oX.c, {
                      name: "xmark"
                    })
                  })
                })]
              }, RX.id)))]
            }), (0, dX.jsxs)("div", {
              className: nX()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !CX && 0 === iX.length
              }),
              children: [(0, dX.jsx)(lL.c, {
                label: (0, dX.jsxs)(dX.Fragment, {
                  children: [(0, dX.jsx)(oX.c, {
                    name: sL.d
                  }), " ", XX("socialBar:requests")]
                }),
                meta: (0, dX.jsxs)(dX.Fragment, {
                  children: [iX.length, iX.length === GR.o && (0, dX.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: XX("socialBar:limitReached")
                  })]
                })
              }), CX && (0, dX.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, dX.jsx)(SX.c, {})
              }), !CX && 0 === iX.length && (0, dX.jsx)("div", {
                className: "SocialMenuEmpty",
                children: XX("socialBar:noFriendRequests")
              }), !CX && iX.length > 0 && (0, dX.jsx)("div", {
                className: "PlayerRows",
                children: (0, dX.jsx)(Qn.b, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [iX],
                  children: iX.map(((RX, CX) => {
                    const fX = TX.get(RX.name);
                    return (0, dX.jsxs)(qL.g, {
                      playerSocialPreview: RX,
                      zIndex: iX.length - CX,
                      padDefaultFocus: (0, gL.h)(PX, RX.name, CX),
                      status: fX && (0, dX.jsx)(YL.b, {
                        gameNameWithVariation: fX.gameNameWithVariation,
                        isPrivateLobby: fX.isPrivateLobby
                      }),
                      children: [(0, dX.jsx)(PR.e, {
                        tooltipInner: (0, dX.jsx)(dX.Fragment, {
                          children: XX("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, dX.jsx)(LX.d, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            NX((0, gL.e)(eX, CX)), (0, HL.h)(RX.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, dX.jsx)(oX.c, {
                            name: "check"
                          })
                        })
                      }), (0, dX.jsx)(PR.e, {
                        tooltipInner: (0, dX.jsx)(dX.Fragment, {
                          children: XX("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, dX.jsx)(LX.h, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            NX((0, gL.e)(eX, CX)), (0, HL.h)(RX.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, dX.jsx)(oX.c, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${RX.name}_${RX.isError}`)
                  }))
                })
              })]
            }), (0, dX.jsx)(YL.h, {})]
          }), (0, dX.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, dX.jsxs)("div", {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, dX.jsx)(lL.c, {
                label: XX("socialBar:party")
              }), (0, dX.jsx)(KL.c, {})]
            }), (0, dX.jsxs)("div", {
              className: "SocialMenuBox SocialMenuFriends",
              children: [(0, dX.jsx)(lL.c, {
                label: (0, dX.jsxs)(dX.Fragment, {
                  children: [(0, dX.jsx)(oX.c, {
                    name: sL.c
                  }), " ", XX("socialBar:friends")]
                }),
                meta: (0, dX.jsxs)(dX.Fragment, {
                  children: [aX.length, aX.length >= (0, GR.c)(hX.getPlayerRanks()) && (0, dX.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: XX("socialBar:limitReached")
                  })]
                })
              }), CX && (0, dX.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, dX.jsx)(SX.c, {})
              }), !CX && 0 === aX.length && (0, dX.jsx)("div", {
                className: "SocialMenuEmpty",
                children: XX("socialBar:noFriends")
              }), !CX && aX.length > 0 && (0, dX.jsx)("div", {
                className: "PlayerRows",
                children: (0, dX.jsx)(Qn.b, {
                  lazyLoadedClassName: "SocialMenuFriendsLazy",
                  observerUpdateDeps: [aX],
                  children: aX.map(((XX, CX) => (0, dX.jsx)(qL.g, {
                    playerSocialPreview: XX,
                    isFriend: !0,
                    hideFriendBadge: !0,
                    onFriendRemoved: XX => {
                      sX.e.removeFriendFromState(XX)
                    },
                    zIndex: aX.length - CX,
                    children: (0, dX.jsx)(qL.e, {
                      friend: XX,
                      followsLeader: RX,
                      analyticsSurface: "social_menu"
                    })
                  }, `${XX.name}_${XX.isError}`)))
                })
              })]
            })]
          })]
        })
      })
    }
    var rL = CX(3615),
      Xc = CX(4850),
      Rc = CX(2051),
      Cc = CX(4846),
      fc = CX(4854);

    function ac(XX) {
      let {
        count: RX,
        claiming: CX
      } = XX;
      const {
        t: fX
      } = (0, AX.E)();
      return 0 === RX ? null : (0, dX.jsx)(LX.n, {
        className: "SeasonPassClaimAllButton",
        loading: CX,
        onClick: () => {
          Xc.h.claimAll().catch((XX => {
            console.error("Failed to claim all season pass rewards", XX)
          }))
        },
        children: fX("seasonPass:claimAll", {
          count: RX
        })
      })
    }

    function nc(XX) {
      let {
        view: RX,
        claiming: CX
      } = XX;
      const {
        t: fX
      } = (0, AX.E)(), {
        userContext: aX
      } = (0, GX.e)(), {
        config: nX,
        state: iX,
        tier: LX,
        xpIntoTier: cX,
        xpForNextTier: hX
      } = RX, PX = Date.now(), NX = (0, fc.i)(RX, PX), eX = LX >= nX.tierCount, bX = NX && !eX && hX > 0, QX = hX > 0 && !eX ? Math.min(100, cX / hX * 100) : 100, TX = iX.xpToday >= nX.maxXpPerDay, uX = null !== RX.xpBoost && RX.xpBoost.endsAtMs > PX && !TX ? RX.xpBoost : null;
      return (0, dX.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, dX.jsx)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: (0, dX.jsx)("h1", {
            className: "SeasonPassHeaderTitle",
            children: fX("seasonPass:title", {
              season: iX.seasonNumber
            })
          })
        }), (0, dX.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, dX.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, dX.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: fX("seasonPass:tier"),
              "aria-label": `${fX("seasonPass:tier")} ${LX}`,
              children: LX
            }), (0, dX.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": Math.round(QX),
              children: [(0, dX.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${QX}%`
                }
              }), (0, dX.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [eX && fX("seasonPass:passComplete"), bX && fX("seasonPass:xpProgress", {
                  xp: cX,
                  xpForNextTier: hX
                })]
              })]
            }), bX && (0, dX.jsxs)(dX.Fragment, {
              children: [(0, dX.jsx)(oX.c, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, dX.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: LX + 1
              })]
            })]
          }), (0, dX.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [(0, dX.jsxs)("span", {
              className: "SeasonPassHeaderTimeLeft",
              children: [(0, dX.jsx)(oX.c, {
                name: "hourglass"
              }), " ", NX ? fX("seasonPass:endsIn", {
                time: (0, Cc.b)((RX.endsAtMs - PX) / 6e4)
              }) : (0, Do.b)(RX.claimEndsAtMs, fX, PX)]
            }), NX && !eX && (0, dX.jsx)("span", {
              className: TX ? "SeasonPassHeaderDailyCapped" : "SeasonPassHeaderDaily",
              children: TX ? fX("seasonPass:dailyCapReached") : fX("seasonPass:dailyXp", {
                xp: iX.xpToday,
                cap: nX.maxXpPerDay
              })
            }), NX && !eX && uX && (0, dX.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, dX.jsx)(oX.c, {
                name: "angles-up"
              }), " ", fX("seasonPass:xpBoostActive", {
                multiplier: uX.multiplier,
                time: (0, Cc.b)(Math.ceil((uX.endsAtMs - PX) / 6e4))
              })]
            }), NX && !eX && !TX && !uX && (0, dX.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: fX("seasonPass:playToEarn")
            }), aX.type === Rc.e.ANONYMOUS && (0, dX.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: fX("seasonPass:logInToKeep")
            })]
          })]
        }), (0, dX.jsx)(ac, {
          count: RX.claimable.length,
          claiming: CX
        })]
      })
    }
    var Ac = CX(4305),
      oc = CX(4311);

    function ic(XX) {
      return null !== (0, Do.m)(XX) || null !== (0, Do.i)(XX)
    }
    let Lc = null;

    function cc() {
      var XX;
      null === (XX = Lc) || void 0 === XX || XX.tearDownNotification()
    }

    function dc(XX) {
      let {
        reward: RX
      } = XX;
      const {
        t: CX
      } = (0, AX.E)(), {
        userContext: fX
      } = (0, GX.e)(), aX = (0, Do.m)(RX);
      return (0, dX.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, dX.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: (0, Do.d)(RX, CX)
        }), null !== aX && (0, dX.jsx)("div", {
          className: "SeasonPassRewardPreviewProfileEffect",
          children: (0, dX.jsx)(Ac.c, {
            profileEffect: aX,
            name: fX.getPlayerName(),
            cosmetics: fX.getPlayerCosmetics()
          })
        }), null === aX && (0, dX.jsx)(hc, {
          reward: RX
        })]
      })
    }

    function hc(XX) {
      let {
        reward: RX
      } = XX;
      const {
        userContext: CX
      } = (0, GX.e)(), aX = (0, fX.useRef)(null), {
        previewEmote: nX,
        playEmote: AX
      } = (0, oc.c)(), oX = (0, fX.useMemo)((() => (0, Do.i)(RX)), [RX]), iX = oX.emote;
      return (0, dX.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, dX.jsx)(fX.Suspense, {
          fallback: (0, dX.jsx)(SX.c, {}),
          children: (0, dX.jsx)(Wo.b, {
            ref: aX,
            framing: "store",
            forcedCosmetics: oX.cosmetics,
            Qo: nX.id,
            emotePlaySeq: nX.seq,
            onReady: () => {
              var XX, RX;
              null === (XX = aX.current) || void 0 === XX || XX.resetCamera(), null === (RX = aX.current) || void 0 === RX || RX.setAllCosmetics(CX.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== iX && AX(iX)
            }
          })
        })
      })
    }

    function Pc(XX) {
      let {
        waitingCount: RX
      } = XX;
      const {
        t: CX
      } = (0, AX.E)();
      return (0, DX.usePurchasesAllowed)() ? (0, dX.jsxs)("div", {
        className: "SeasonPassHyperUpsell",
        children: [RX > 0 && (0, dX.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === RX ? CX("seasonPass:hyperRewardWaiting") : CX("seasonPass:hyperRewardsWaiting", {
            count: RX
          })
        }), (0, dX.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, dX.jsxs)(LX.t, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              (0, iR.p)({
                mode: "self",
                source: "seasonPass",
                openItem: "superRank"
              })
            },
            children: [(0, dX.jsx)(KX.c, {}), " ", CX("homePage:getHyperRank")]
          }), RX > 0 && (0, dX.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: RX
          })]
        })]
      }) : null
    }
    var Gc = CX(35573);

    function Nc(XX) {
      let {
        stub: RX,
        name: CX
      } = XX;
      const {
        t: fX
      } = (0, AX.E)();
      return (0, dX.jsxs)("span", {
        className: "SeasonPassTrackLabelName",
        children: [(0, dX.jsx)("span", {
          className: "SeasonPassTicketStub",
          children: RX
        }), (0, dX.jsxs)("span", {
          className: "SeasonPassTicketBody",
          children: [(0, dX.jsx)("span", {
            className: "SeasonPassTicketPass",
            children: fX("seasonPass:trackTicketPass")
          }), (0, dX.jsx)("span", {
            className: "SeasonPassTicketName",
            children: CX
          })]
        })]
      })
    }

    function ec(XX) {
      var RX, CX;
      let {
        view: aX,
        claimingKeys: nX,
        hyperWaitingCount: iX,
        onClaim: LX
      } = XX;
      const {
        t: cX
      } = (0, AX.E)(), hX = (0, fX.useRef)(null), {
        config: PX,
        tier: GX,
        xpIntoTier: NX,
        xpForNextTier: eX,
        state: bX
      } = aX, QX = (0, fc.i)(aX), TX = (0, fX.useRef)(!1), uX = null !== (RX = null === (CX = aX.claimable[0]) || void 0 === CX ? void 0 : CX.tier) && void 0 !== RX ? RX : Math.min(GX + 1, PX.tierCount);
      (0, fX.useLayoutEffect)((() => {
        if (TX.current) return;
        const XX = hX.current,
          RX = XX.querySelector(`[data-tier="${uX}"]`).getBoundingClientRect(),
          CX = XX.getBoundingClientRect();
        XX.scrollLeft += RX.left - CX.left - .3 * XX.clientWidth, XX.scrollTop += RX.top - CX.top - .3 * XX.clientHeight
      }), [uX]), (0, fX.useEffect)((() => {
        const XX = hX.current;

        function RX(RX) {
          TX.current = !0, Math.abs(RX.deltaY) <= Math.abs(RX.deltaX) || XX.scrollWidth <= XX.clientWidth || (RX.preventDefault(), XX.scrollLeft += RX.deltaY)
        }
        return XX.addEventListener("wheel", RX, {
          passive: !1
        }), () => {
          XX.removeEventListener("wheel", RX)
        }
      }), []);
      const jX = eX > 0 ? NX / eX : 1;
      return (0, dX.jsxs)("div", {
        className: "SeasonPassTrack",
        children: [(0, dX.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, dX.jsxs)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelHyper",
            children: [(0, dX.jsx)(Nc, {
              stub: (0, dX.jsx)(KX.c, {}),
              name: cX("seasonPass:hyperTrack")
            }), !bX.hasHyperRank && (0, dX.jsx)(Pc, {
              waitingCount: iX
            })]
          }), (0, dX.jsxs)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: [(0, dX.jsx)(Nc, {
              stub: (0, dX.jsx)(oX.c, {
                name: "star"
              }),
              name: cX("seasonPass:freeTrack")
            }), (0, dX.jsx)("span", {
              className: "SeasonPassTrackLabelHint",
              children: cX("seasonPass:freeTrackHint")
            })]
          })]
        }), (0, dX.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: hX,
          onPointerDown: () => {
            TX.current = !0
          },
          children: (0, dX.jsx)("div", {
            className: "SeasonPassTrackRow",
            children: PX.tiers.map((XX => {
              const RX = XX.tier,
                CX = function(XX, RX, CX) {
                  if (XX <= RX) return "reached";
                  return CX && XX === RX + 1 ? "earning" : "locked"
                }(RX, GX, QX),
                fX = "earning" === CX;
              return (0, dX.jsx)(bc, {
                tierRewards: XX,
                nodeState: CX,
                progress: fX ? jX : 0,
                freeState: aX.tileState({
                  tier: RX,
                  track: "free"
                }),
                hyperState: aX.tileState({
                  tier: RX,
                  track: "hyper"
                }),
                freeClaiming: nX.has((0, fc.l)({
                  tier: RX,
                  track: "free"
                })),
                hyperClaiming: nX.has((0, fc.l)({
                  tier: RX,
                  track: "hyper"
                })),
                hasHyperRank: bX.hasHyperRank,
                onClaim: LX
              }, RX)
            }))
          })
        })]
      })
    }
    const bc = (0, fX.memo)((function(XX) {
      let {
        tierRewards: RX,
        nodeState: CX,
        progress: fX,
        freeState: aX,
        hyperState: AX,
        freeClaiming: oX,
        hyperClaiming: iX,
        hasHyperRank: LX,
        onClaim: cX
      } = XX;
      const {
        tier: hX
      } = RX;
      return (0, dX.jsxs)("div", {
        className: nX()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnLocked: "reached" !== CX
        }),
        "data-tier": hX,
        children: [(0, dX.jsx)(Qc, {
          tier: hX,
          track: "hyper",
          reward: RX.hyper,
          tileState: AX,
          claiming: iX,
          padlock: !LX && "claimed" !== AX,
          onClaim: cX
        }), (0, dX.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, dX.jsx)("span", {
            className: nX()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
              SeasonPassTrackRoadFilled: "reached" === CX
            }),
            children: "earning" === CX && (0, dX.jsx)("span", {
              className: "SeasonPassTrackRoadProgress",
              style: {
                "--seasonPassRoadProgress": 100 * fX + "%"
              }
            })
          }), (0, dX.jsx)("span", {
            className: nX()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
              SeasonPassTrackRoadFilled: "reached" === CX
            })
          }), (0, dX.jsx)(Gc.c, {
            tier: hX,
            state: CX,
            progress: fX
          })]
        }), (0, dX.jsx)(Qc, {
          tier: hX,
          track: "free",
          reward: RX.free,
          tileState: aX,
          claiming: oX,
          padlock: !1,
          onClaim: cX
        })]
      })
    }));

    function Qc(XX) {
      let {
        tier: RX,
        track: CX,
        reward: fX,
        tileState: aX,
        claiming: nX,
        padlock: AX,
        onClaim: oX
      } = XX;
      return fX ? (0, dX.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${CX}`,
        children: (0, dX.jsx)(go.d, {
          reward: fX,
          tileState: aX,
          track: CX,
          size: "large",
          onClaim: () => {
            oX({
              tier: RX,
              track: CX
            })
          },
          claiming: nX,
          padlock: AX,
          onPreview: ic(fX) ? () => {
            ! function(XX) {
              const RX = aR.NotificationProvider.showCustomPopup({
                body: (0, dX.jsx)(dc, {
                  reward: XX
                })
              });
              Lc = RX, RX.getResult().finally((() => {
                Lc === RX && (Lc = null)
              }))
            }(fX)
          } : void 0
        })
      }) : (0, dX.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${CX}`
      })
    }

    function Tc(XX) {
      let {
        show: RX
      } = XX;
      return RX ? (0, dX.jsx)(uc, {}) : null
    }

    function uc() {
      const {
        t: XX
      } = (0, AX.E)(), RX = (0, Xc.i)();
      return (0, fX.useEffect)((() => cc), []), (0, dX.jsxs)("div", {
        className: "SeasonPassScreen",
        children: ["loading" === RX.status && (0, dX.jsx)(SX.c, {}), "error" === RX.status && (0, dX.jsxs)("div", {
          className: "SeasonPassScreenNotice",
          children: [(0, dX.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: XX("seasonPass:errorLoad")
          }), (0, dX.jsx)(LX.d, {
            className: "SeasonPassScreenRetry",
            onClick: () => {
              Xc.h.retry()
            },
            children: XX("seasonPass:retry")
          })]
        }), "noSeason" === RX.status && (0, dX.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, dX.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, Do.c)(XX)
          })
        }), "loaded" === RX.status && (0, dX.jsx)(jc, {
          view: RX.view,
          claimingKeys: RX.claimingKeys
        })]
      })
    }

    function jc(XX) {
      let {
        view: RX,
        claimingKeys: CX
      } = XX;
      const fX = RX.config.tiers.filter((XX => "needsHyper" === RX.tileState({
          tier: XX.tier,
          track: "hyper"
        }))).length,
        aX = CX.size > 0;
      return (0, dX.jsxs)("div", {
        className: "SeasonPassScreenLoaded",
        children: [(0, dX.jsx)(nc, {
          view: RX,
          claiming: aX
        }), (0, dX.jsx)(ec, {
          view: RX,
          claimingKeys: CX,
          hyperWaitingCount: fX,
          onClaim: Sc
        }), (0, dX.jsxs)("div", {
          className: "SeasonPassScreenActions",
          children: [(0, dX.jsx)(ac, {
            count: RX.claimable.length,
            claiming: aX
          }), !RX.state.hasHyperRank && (0, dX.jsx)(Pc, {
            waitingCount: fX
          })]
        })]
      })
    }

    function Sc(XX) {
      Xc.h.claim(XX).catch((XX => {
        console.error("Failed to claim season pass reward", XX)
      }))
    }
    var zc = CX(5453);
    var Wc = CX(4070);
    const Zc = XX => {
        let {
          action: RX,
          padAction: CX
        } = XX;
        const {
          isTouchScreen: fX
        } = (0, WX.n)(["isTouchScreen"]), aX = (0, wf.D)();
        return fX && !aX ? null : (0, dX.jsx)(vf.b, {
          className: "EverythingMenuTabKey",
          noaAction: RX,
          padHidesKey: !0,
          padMenuShortcut: CX
        })
      },
      Jc = (0, fX.memo)((function() {
        const {
          t: XX
        } = (0, AX.E)(), {
          gameState: RX,
          openEverythingMenuName: CX,
          crosshairGameView: aX,
          everythingMenuOverLoadingScreen: oX
        } = (0, WX.n)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: iX
        } = (0, GX.e)(), cX = (0, ca.g)(Date.now()), hX = (0, DX.usePurchasesAllowed)(), PX = (0, iR.H)(), {
          view: NX
        } = (0, LC.v)(), eX = "dot" === PX || null === PX && "ready" === (null === NX || void 0 === NX ? void 0 : NX.kind), QX = (XX, RX) => (0, dX.jsx)(Zc, {
          action: XX,
          padAction: RX
        }), [TX, uX] = (0, fX.useState)(null), jX = (0, fX.useRef)(null), SX = (0, fX.useRef)(null);
        (0, fX.useEffect)((() => {
          var XX;
          const RX = null === (XX = SX.current) || void 0 === XX ? void 0 : XX.querySelector(".EverythingMenuTabActive");
          null === RX || void 0 === RX || RX.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [CX]);
        const zX = {
            ..."inGame" === RX ? {} : (0, LX.X)({
              focusOnClick: !1
            }),
            ...Qa.g
          },
          ZX = XX => {
            const RX = (0, Ta.i)((RX => {
              (0, LX.V)(RX.currentTarget), WX.d.set({
                openEverythingMenuName: XX
              })
            }), "pointerup");
            return {
              ...zX,
              onPointerDown: XX => {
                zX.onPointerDown(XX), RX.onPointerDown(XX)
              },
              onPointerUp: XX => {
                zX.onPointerUp(XX), RX.onPointerUp(XX)
              },
              onClick: RX.onClick
            }
          },
          JX = null !== CX;
        (0, fX.useEffect)((() => {
          CX === MR.p.CUSTOMISATION ? (0, eR.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, So.e)()
          }) : null === CX && WX.d.get("everythingMenuOverLoadingScreen") && WX.d.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [CX]);
        const BX = CX !== MR.p.COSMETIC_SHOP && !aX;
        async function VX() {
          await async function() {
            if (!TX) return;
            await TX(), uX(null)
          }(), WX.d.set({
            openEverythingMenuName: null
          })
        }
        const MX = (0, fX.useRef)(null),
          UX = (0, fX.useCallback)((() => null !== MX.current && (0, kL.f)(MX.current)), []);

        function FX() {
          UX() || VX()
        }(0, fX.useEffect)((() => (0, qA.u)(UX)), [UX]);
        const xX = (0, fX.useMemo)((() => "inGame" === RX ? {
            text: XX("settingsMenu:exitGame"),
            onClick: () => {
              (0, yL.c)()
            }
          } : (0, pX.isDiscordClient)() ? {
            text: XX("settingsMenu:exitGame"),
            onClick: () => {
              VR.i.discordActivity().then((XX => {
                XX.exit("User exited the game")
              }))
            }
          } : null), [RX, XX]),
          yX = JX && !aX,
          kX = "inGame" !== RX,
          mX = yX && kX;
        (0, fX.useLayoutEffect)((() => {
          if (mX) return WX.d.set({
            menuCoversPage: !0
          }), () => {
            WX.d.set({
              menuCoversPage: !1
            })
          }
        }), [mX]);
        const vX = (0, fX.useRef)(null);
        ! function(XX, RX) {
          (0, fX.useEffect)((() => {
            var CX;
            const fX = (0, zc.e)();
            if (!RX || null === fX || !(0, zc.b)({
                site: pX.siteUsed,
                isMobileApp: (0, bX.isMobileApp)(),
                isTouchScreen: WX.d.get("isTouchScreen")
              })) return;
            const aX = null === (CX = XX.current) || void 0 === CX ? void 0 : CX.querySelector(".EverythingMenuBackButton");
            return aX ? fX(aX) : void 0
          }), [XX, RX])
        }(vX, yX && !(0, qA.k)(CX) && "inGame" === RX);
        const KX = (0, dX.jsx)("div", {
          className: "EverythingMenuCloseButtonClickZone",
          onClick: FX,
          children: (0, dX.jsx)(LX.j, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, dX.jsx)(ua.d, {
          showing: JX,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: CX === MR.p.SHOP,
          doGameplayStartStopOnShow: "inGame" === RX,
          children: (0, dX.jsx)(Sa.d, {
            className: nX()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: oX
            }),
            show: yX,
            children: (0, dX.jsx)(ja.b, {
              close: FX,
              togglePointerLock: !1,
              children: (0, dX.jsxs)("div", {
                className: "EverythingMenu",
                ref: vX,
                children: [!(0, qA.k)(CX) && (0, dX.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, dX.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [xX && (0, dX.jsx)(LX.b, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: () => {
                        xX.onClick()
                      },
                      children: xX.text
                    }), JX && hX && (0, dX.jsx)("div", {
                      ...zX,
                      className: "EverythingMenuWallet",
                      title: XX("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, iR.p)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, dX.jsx)(xL.f, {})
                    })]
                  }), (0, dX.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: SX,
                    "data-pad-tabs": "1",
                    children: [(0, dX.jsxs)("div", {
                      ...ZX(MR.p.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": CX === MR.p.SETTINGS ? "true" : void 0,
                      className: nX()("EverythingMenuTab", {
                        EverythingMenuTabActive: CX === MR.p.SETTINGS
                      }),
                      children: [XX("general:settings"), QX("OpenSettings", "pause")]
                    }), (0, dX.jsxs)("div", {
                      ...ZX(MR.p.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": CX === MR.p.CUSTOMISATION ? "true" : void 0,
                      className: nX()("EverythingMenuTab", {
                        EverythingMenuTabActive: CX === MR.p.CUSTOMISATION
                      }),
                      children: [XX("general:player"), QX("OpenCharacterCustomization")]
                    }), bX.featureFlags.useSocialFeatures && (0, dX.jsxs)("div", {
                      ...ZX(MR.p.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": CX === MR.p.SOCIAL ? "true" : void 0,
                      className: nX()("EverythingMenuTab", {
                        EverythingMenuTabActive: CX === MR.p.SOCIAL
                      }),
                      ...(0, eR.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, CX === MR.p.SOCIAL),
                      children: [XX("socialBar:social"), (0, dX.jsx)(rL.b, {})]
                    }), cX && (0, dX.jsx)("div", {
                      ...ZX(MR.p.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": CX === MR.p.SEASON_PASS ? "true" : void 0,
                      className: nX()("EverythingMenuTab", {
                        EverythingMenuTabActive: CX === MR.p.SEASON_PASS
                      }),
                      children: XX("seasonPass:title", {
                        season: cX.seasonNumber
                      })
                    }), (0, LC.l)(NX) && (0, dX.jsxs)("div", {
                      ...ZX(MR.p.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": CX === MR.p.COSMETIC_SHOP ? "true" : void 0,
                      className: nX()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: CX === MR.p.COSMETIC_SHOP
                      }),
                      children: [(0, dX.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: XX("store:title")
                      }), "new" === PX && (0, dX.jsx)(yi, {}), eX && (0, dX.jsx)("span", {
                        className: "EverythingMenuTabStoreBadge EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === RX && (0, dX.jsxs)("div", {
                      ...ZX(MR.p.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": CX === MR.p.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: nX()("EverythingMenuTab", {
                        EverythingMenuTabActive: CX === MR.p.LOBBY_LEADERBOARD
                      }),
                      children: [XX("general:lobby"), QX("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, dX.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: KX
                  })]
                }), (0, qA.k)(CX) && KX, (0, dX.jsxs)("div", {
                  ref: MX,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  style: {
                    "--everythingMenuBodyBackgroundOpacity": kX ? "1" : "0.85"
                  },
                  children: [(0, dX.jsx)(ia, {
                    show: CX === MR.p.SETTINGS,
                    setBeforeResumeCallback: uX
                  }), (0, dX.jsx)(Na, {
                    show: CX === MR.p.CUSTOMISATION
                  }), (0, dX.jsx)(fX.Suspense, {
                    fallback: null,
                    children: (0, dX.jsx)(UA, {
                      show: CX === MR.p.SHOP
                    })
                  }), (0, dX.jsx)(IA, {
                    show: CX === MR.p.LOBBY_LEADERBOARD
                  }), hX && (0, dX.jsx)(FL, {
                    show: CX === MR.p.COSMETIC_SHOP
                  }), !hX && (0, dX.jsx)(jL, {
                    show: CX === MR.p.COSMETIC_SHOP
                  }), (0, dX.jsx)(EL, {
                    show: CX === MR.p.SOCIAL
                  }), (0, dX.jsx)(Tc, {
                    show: CX === MR.p.SEASON_PASS
                  })]
                }), !(0, bX.isMobileApp)() && (0, Wc.m)() && (0, za.g)(iX.getPlayerRanks()) && (0, dX.jsx)(Sa.d, {
                  ref: jX,
                  className: "EverythingMenuBannerDiv",
                  show: BX,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, dX.jsx)(mL.d, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: jX
                    },
                    showing: JX && BX,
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
  35492: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX
    });
    var fX = CX(395),
      aX = CX(35495);

    function nX(XX, RX, CX) {
      const nX = Object.entries(RX).sort(((XX, RX) => RX[1] - XX[1])),
        AX = (0, fX.Kb)(XX);
      AX.push(XX ? "\n\n" : "\n");
      for (const [aX, GX] of nX) {
        var oX, iX, LX;
        const XX = null !== (oX = null === CX || void 0 === CX || null === (iX = CX[aX]) || void 0 === iX ? void 0 : iX.icon) && void 0 !== oX ? oX : `${aX} Enchantment`;
        AX.push({
          icon: XX,
          style: {
            fontSize: "1.5rem"
          }
        }), AX.push({
          str: `${aX} ${null!==(LX=(0,fX.bb)(GX))&&void 0!==LX?LX:GX}\n`
        })
      }
      AX.push({
        str: "\n"
      });
      for (const [fX, GX] of nX) {
        var cX, dX, hX, PX;
        const XX = null !== (cX = null === CX || void 0 === CX || null === (dX = CX[fX]) || void 0 === dX ? void 0 : dX.icon) && void 0 !== cX ? cX : `${fX} Enchantment`,
          RX = null !== (hX = null === CX || void 0 === CX || null === (PX = CX[fX]) || void 0 === PX ? void 0 : PX.description) && void 0 !== hX ? hX : (0, aX.i)(fX);
        AX.push({
          icon: XX,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), AX.push({
          str: RX,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), AX.push({
          str: "\n"
        })
      }
      return AX
    }
  },
  35499: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => LX,
      g: () => QX,
      i: () => eX,
      j: () => iX,
      k: () => bX,
      n: () => cX,
      p: () => hX,
      r: () => NX,
      v: () => dX
    });
    var fX = CX(381),
      aX = CX(685),
      nX = CX(395),
      AX = CX(3036),
      oX = CX(35492);

    function iX(XX, RX) {
      var CX;
      let {
        player: fX,
        chestOrCreative: aX
      } = XX;
      var nX;
      return RX < fX.length ? null !== (nX = fX[RX]) && void 0 !== nX ? nX : null : null !== (CX = aX[RX - fX.length]) && void 0 !== CX ? CX : null
    }

    function LX(XX) {
      var RX;
      return null !== (RX = XX.amount) && void 0 !== RX ? RX : 0
    }

    function cX(XX) {
      return 0 === XX.button || void 0 === XX.button
    }

    function dX(XX) {
      return !!XX.shiftKey
    }

    function hX(XX) {
      return "touches" in XX || "touch" === XX.pointerType || "pen" === XX.pointerType
    }
    const PX = new Set,
      GX = 50;

    function NX(XX, RX) {
      var CX;
      const fX = null === (CX = XX[RX]) || void 0 === CX ? void 0 : CX.displayName;
      return (0, aX.E)(fX) ? "string" !== typeof RX ? "" : (!PX.has(RX) && PX.size < GX && (PX.add(RX), console.warn(`No item called "${RX}", so its hover shows the name as given`)), RX) : fX
    }

    function eX(XX, RX, CX) {
      var iX, LX, cX, dX, hX, PX, GX, eX, bX, QX, TX, uX, jX, SX;
      const zX = XX.attributes,
        WX = null !== (iX = null === (LX = RX[XX.name]) || void 0 === LX ? void 0 : LX.rootName) && void 0 !== iX ? iX : XX.name,
        ZX = null !== (cX = null !== (dX = zX.customDisplayName) && void 0 !== dX ? dX : null === (hX = RX[XX.name]) || void 0 === hX ? void 0 : hX.displayName) && void 0 !== cX ? cX : NX(RX, WX);
      let JX = ZX;
      const pX = null === (PX = zX.customAttributes) || void 0 === PX ? void 0 : PX.enchantmentTier;
      pX && (JX = (0, nX.Kb)(ZX, {
        colour: nX.Bb[pX]
      }));
      const BX = null !== (GX = null !== (eX = null !== (bX = function(XX, RX) {
        var CX;
        if (void 0 === XX || null !== (CX = RX.customAttributes) && void 0 !== CX && CX.author) return XX;
        const aX = (0, fX.pc)(XX);
        return aX.every((XX => "string" === typeof XX)) ? XX : aX.map((XX => "string" === typeof XX ? XX : {
          icon: XX.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(zX.customDescription, zX)) && void 0 !== bX ? bX : null === (QX = RX[XX.name]) || void 0 === QX ? void 0 : QX.description) && void 0 !== eX ? eX : null === (TX = RX[WX]) || void 0 === TX ? void 0 : TX.description) && void 0 !== GX ? GX : "";
      let VX = BX;
      if (null !== (uX = zX.customAttributes) && void 0 !== uX && uX.enchantments) VX = (0, oX.c)(BX, zX.customAttributes.enchantments, zX.customAttributes.enchantmentData);
      else if (CX[WX]) VX = (0, nX.Kb)(BX), VX.push({
        str: "\n"
      }), VX.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (jX = zX.customAttributes) && void 0 !== jX && jX.mobSettings) {
        var MX, UX;
        const XX = zX.customAttributes.mobSettings;
        var FX, xX;
        if (VX = [], (0, aX.E)(zX.customAttributes.health) || (VX.push({
            str: "\n"
          }), VX.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), VX.push({
            str: " "
          }), VX.push({
            str: zX.customAttributes.health.toString()
          }), (0, aX.E)(XX.maxHealth) || (VX.push({
            str: "/"
          }), VX.push({
            str: XX.maxHealth.toString()
          }))), !(0, aX.E)(XX.attackDamage) && XX.attackDamage > 0 && (VX.push({
            str: "\n"
          }), VX.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), VX.push({
            str: " "
          }), VX.push({
            str: XX.attackDamage.toString()
          })), !(0, aX.E)(XX.secondaryAttackDamage) && XX.secondaryAttackDamage > 0 && (VX.push({
            str: "\n"
          }), VX.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), VX.push({
            str: " "
          }), VX.push({
            str: XX.secondaryAttackDamage.toString()
          })), (0, aX.E)(XX.baseRunningSpeed) || (VX.push({
            str: "\n"
          }), VX.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), VX.push({
            str: " "
          }), VX.push({
            str: XX.baseRunningSpeed.toFixed(2)
          })), "Saddled" === XX.metaInfo) VX.push({
          str: "\n"
        }), VX.push({
          str: {
            translationKey: "general:has"
          }
        }), VX.push({
          str: " "
        }), VX.push({
          icon: null !== (FX = null === (xX = XX.tameInfo) || void 0 === xX ? void 0 : xX.saddleItemName) && void 0 !== FX ? FX : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (VX.push({
            str: "\n"
          }), VX.push({
            str: "\n"
          }), XX.petInfo && null !== (MX = XX.tameInfo) && void 0 !== MX && MX.supportsFriendship) {
          const RX = AX.c.getIconsFromFriendshipPoints(XX.petInfo.friendshipPoints);
          for (const XX of RX) VX.push({
            icon: XX,
            style: {
              fontSize: "1.5em"
            }
          });
          VX.push({
            str: "\n"
          });
          const CX = AX.c.getMobHungerLevel(XX.petInfo.lastFedAt);
          for (const XX of AX.c.hungerLevelIcons[CX]) VX.push({
            icon: XX,
            style: {
              fontSize: "1.5em"
            }
          });
          VX.push({
            str: " "
          }), VX.push({
            str: AX.c.hungerLevelTranslations[CX],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (XX.tameInfo && null !== (UX = XX.tameInfo) && void 0 !== UX && UX.supportsFriendship) {
          var yX, kX;
          let RX = null !== (yX = XX.tameInfo.likedFoods) && void 0 !== yX ? yX : [];
          VX.push({
            str: "\n"
          }), VX.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: AX.c.feedTextColours[AX.c.MobFoodType.Superliked]
            }
          }), VX.push({
            str: " "
          }), null !== (kX = XX.petInfo) && void 0 !== kX && kX.superlikedFoodKnown ? (VX.push({
            icon: XX.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), RX = RX.filter((RX => RX !== XX.petInfo.superlikedFood))) : VX.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), VX.push({
            str: "\n"
          }), VX.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: AX.c.feedTextColours[AX.c.MobFoodType.Liked]
            }
          }), VX.push({
            str: " "
          });
          for (const XX of RX) VX.push({
            icon: XX,
            style: {
              fontSize: "1.5em"
            }
          });
          VX.push({
            str: "\n"
          }), VX.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: AX.c.feedTextColours[AX.c.MobFoodType.Neutral]
            }
          }), VX.push({
            str: " "
          });
          for (const CX of null !== (mX = XX.tameInfo.neutralFoods) && void 0 !== mX ? mX : []) {
            var mX;
            VX.push({
              icon: CX,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          VX.push({
            str: "\n"
          }), VX.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: AX.c.feedTextColours[AX.c.MobFoodType.Disliked]
            }
          }), VX.push({
            str: " "
          });
          for (const CX of null !== (vX = XX.tameInfo.dislikedFoods) && void 0 !== vX ? vX : []) {
            var vX;
            VX.push({
              icon: CX,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        VX.length > 0 ? (VX.shift(), VX.unshift(...(0, nX.Kb)(BX))) : VX = (0, nX.Kb)(BX)
      }
      return {
        name: JX,
        desc: VX,
        fontStyle: null !== (SX = zX.customAttributes) && void 0 !== SX && SX.author ? "italic" : "normal"
      }
    }

    function bX(XX, RX, CX, fX) {
      const aX = iX(XX, CX),
        nX = iX(XX, fX);
      if (!aX) return !1;
      const AX = RX[aX.name].armourReduction,
        oX = RX[nX.name].armourReduction;
      if (oX === AX) {
        var LX, cX, dX, hX;
        const XX = null !== (LX = null === (cX = aX.attributes.customAttributes) || void 0 === cX ? void 0 : cX.enchantmentTier) && void 0 !== LX ? LX : "Tier 0",
          RX = null !== (dX = null === (hX = nX.attributes.customAttributes) || void 0 === hX ? void 0 : hX.enchantmentTier) && void 0 !== dX ? dX : "Tier 0";
        return parseInt(XX.replace("Tier ", "")) >= parseInt(RX.replace("Tier ", ""))
      }
      return AX > oX
    }

    function QX(XX) {
      let RX;
      if ("number" === typeof XX) {
        const CX = document.querySelector(`[data-inven-idx="${XX}"]`);
        if (!CX) return null;
        RX = CX.getBoundingClientRect()
      } else RX = XX.getBoundingClientRect();
      return {
        x: RX.left + RX.width / 2,
        y: RX.top + RX.height / 2
      }
    }
  },
  35380: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => eX,
      i: () => bX,
      m: () => QX
    });
    var fX = CX(58),
      aX = CX(5018),
      nX = CX(1275),
      AX = CX(3764),
      oX = CX(1590),
      iX = CX(1373);

    function LX(XX) {
      let {
        text: RX
      } = XX;
      const {
        t: CX
      } = (0, nX.E)(), [fX, LX] = (0, AX.g)();
      return (0, iX.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, iX.jsx)("div", {
          className: "CopyTextRowText",
          children: RX
        }), (0, iX.jsx)(oX.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            (0, aX.e)(RX).catch((XX => {
              console.error("Failed to copy text:", XX)
            })), LX()
          },
          disabled: fX,
          children: CX(fX ? "general:copied" : "general:copy")
        })]
      })
    }
    var cX = CX(1445),
      dX = CX(5233),
      hX = CX(3362),
      PX = CX(104),
      GX = CX(2188),
      NX = CX(1479);

    function eX(XX) {
      let {
        show: RX,
        onClose: CX
      } = XX;
      const {
        requestedGameNameWithVariation: fX,
        lobbyName: aX,
        shownLobbyName: nX
      } = (0, GX.h)("connectedGame"), AX = (0, hX.d)(fX, aX, !1);
      return PX.featureFlags.canUseInviteLinks && (0, iX.jsx)(dX.b, {
        show: RX,
        close: CX,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, iX.jsxs)("div", {
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, iX.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, iX.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, iX.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === AX ? (0, iX.jsx)(NX.c, {}) : AX, (0, iX.jsx)("br", {}), "Lobby Name: ", nX, (0, iX.jsx)("br", {}), (0, iX.jsx)("br", {}), (0, iX.jsx)("br", {}), (0, iX.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, iX.jsx)(bX, {})]
        })
      })
    }

    function bX() {
      var XX;
      const RX = null !== (XX = QX(PX.featureFlags.canUseInviteLinks)) && void 0 !== XX ? XX : "Loading Link...";
      return PX.featureFlags.canUseInviteLinks && (0, iX.jsx)(LX, {
        text: RX
      })
    }

    function QX(XX) {
      const [RX, CX] = (0, fX.useState)(null);
      return (0, fX.useEffect)((() => {
        if (!XX) return;
        let RX = !0;
        return (0, cX.D)().then((XX => {
          RX && CX(XX)
        })).catch((XX => {
          console.error("Failed to get invite link:", XX)
        })), () => {
          RX = !1
        }
      }), [XX]), RX
    }
  },
  35556: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => GX,
      d: () => eX
    });
    CX(35559);
    var fX = CX(58),
      aX = CX(1189),
      nX = CX.n(aX),
      AX = CX(1275),
      oX = CX(1590),
      iX = CX(3681),
      LX = CX(1482),
      cX = CX(3424),
      dX = CX(4200),
      hX = CX(3248),
      PX = CX(1373);

    function GX(XX) {
      let {
        endsAt: RX,
        className: CX
      } = XX;
      return (0, PX.jsxs)("span", {
        className: nX()("NewPlayerDealClock", CX),
        children: [(0, PX.jsx)(LX.c, {
          name: "hourglass"
        }), (0, PX.jsx)(iX.g, {
          toTime: RX
        })]
      })
    }

    function NX(XX) {
      let {
        offered: RX,
        needsLogin: CX,
        busy: fX,
        highlight: aX,
        onBuy: iX
      } = XX;
      const {
        t: LX
      } = (0, AX.E)(), {
        pack: GX
      } = RX, NX = (0, dX.f)(RX.package);
      return (0, PX.jsxs)("div", {
        className: nX()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: aX
        }),
        children: [(0, PX.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [(0, PX.jsx)("img", {
            src: hX.d[RX.tier],
            alt: "",
            draggable: !1
          }), (0, PX.jsx)("span", {
            className: "NewPlayerDealTag",
            children: LX("newPlayerDeal:tag")
          })]
        }), (0, PX.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, PX.jsx)(cX.c, {
            className: "NewPlayerDealPackAmount",
            amount: GX.gems
          }), (0, PX.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: LX("newPlayerDeal:split", {
              usual: GX.usualGems.toLocaleString(),
              bonus: (GX.gems - GX.usualGems).toLocaleString()
            })
          })]
        }), (0, PX.jsx)(oX.n, {
          className: "NewPlayerDealBuy",
          loading: fX,
          onClick: iX,
          ariaLabel: LX("newPlayerDeal:buyLabel", {
            amount: GX.gems.toLocaleString(),
            price: NX
          }),
          children: LX(CX ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: NX
          })
        })]
      })
    }

    function eX(XX) {
      let {
        view: RX,
        needsLogin: CX,
        busy: aX,
        highlight: oX,
        onBuy: iX
      } = XX;
      const {
        t: LX
      } = (0, AX.E)();
      return (0, PX.jsxs)("div", {
        className: nX()("NewPlayerDealPacks", RX.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [RX.packs.map(((XX, RX) => (0, PX.jsxs)(fX.Fragment, {
          children: [RX > 0 && (0, PX.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, PX.jsx)("i", {})
          }), (0, PX.jsx)(NX, {
            offered: XX,
            needsLogin: CX,
            busy: aX,
            highlight: oX === XX.pack.packageId,
            onBuy: () => {
              iX(XX)
            }
          })]
        }, XX.pack.packageId))), (0, PX.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, PX.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: LX("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  35567: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => ZX,
      c: () => pX
    });
    CX(35559);
    var fX = CX(4191),
      aX = CX(1619),
      nX = CX(3228),
      AX = CX(4185),
      oX = CX(4168),
      iX = CX(4188),
      LX = CX(4153),
      cX = CX(1275),
      dX = CX(1503),
      hX = CX(1213),
      PX = CX(1590),
      GX = CX(1482),
      NX = CX(3424),
      eX = CX(3780),
      bX = CX(3663),
      QX = CX(3669),
      TX = CX(3671),
      uX = CX(1373);
    const jX = new iX.e(LX.getBillingClient, LX.addPurchaseRecordListener);
    let SX = !1;

    function zX(XX, RX) {
      null !== XX && (0, bX.u)(XX) || ((0, aX.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${RX.pack.packageId}`
      }), null !== XX && (0, bX.A)(XX), ZX(RX.pack.gems))
    }

    function WX(XX, RX, CX) {
      const aX = (0, bX.e)(RX);
      switch (XX.kind) {
        case "completed":
          zX(aX, CX);
          break;
        case "pending":
          nX = XX.intentId, AX = () => {
            eX.g.refresh(), zX(aX, CX)
          }, SX || (SX = !0, jX.listen()), jX.follow(nX, AX);
          break;
        case "unknownPackage":
          (0, bX.M)(RX, null);
          break;
        case "failed":
          XX.errorKey === fX.b.newPlayerDealUnavailable && (0, bX.M)(RX, null)
      }
      var nX, AX
    }

    function ZX(XX) {
      dX.NotificationProvider.showCustomPopup({
        body: RX => (0, uX.jsx)(JX, {
          gems: XX,
          close: RX
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function JX(XX) {
      let {
        gems: RX,
        close: CX
      } = XX;
      const {
        t: fX
      } = (0, cX.E)();
      return (0, uX.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, uX.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, uX.jsx)(GX.c, {
            name: "circle-check"
          }), (0, uX.jsx)(NX.c, {
            amount: RX
          }), (0, uX.jsx)("span", {
            children: fX("newPlayerDeal:added")
          })]
        }), (0, uX.jsx)(PX.n, {
          className: "NewPlayerDealAddedOk",
          onClick: CX,
          children: fX("general:ok")
        })]
      })
    }

    function pX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AX.c;
      const {
        userContext: CX
      } = (0, hX.e)(), {
        purchaseUnderWay: fX,
        notice: aX,
        buy: iX
      } = (0, oX.c)(RX), LX = (0, QX.h)(), cX = CX.mayBuy() || (0, nX.guestsMayBuy)(), dX = null === LX ? !cX : LX.guest && !CX.isLoggedIn();
      return {
        purchaseUnderWay: fX,
        notice: aX,
        needsLogin: dX,
        buyPack: function(fX, aX) {
          (0, bX.H)("new_player_deal.buy", (0, TX.c)(fX.arm, XX, aX.pack.packageId)), null === LX ? iX(function(XX) {
            return {
              sku: XX.pack.packageId,
              tier: XX.tier,
              amount: XX.pack.gems,
              bonusPercent: 0,
              package: XX.package
            }
          }(aX), null, {
            followPending: !1
          }).then((XX => {
            WX(XX, CX, aX)
          })) : dX ? RX(aX.pack.packageId, null) : zX((0, bX.e)(CX), aX)
        }
      }
    }
  },
  35484: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => LX
    });
    var fX = CX(58),
      aX = CX(1189),
      nX = CX.n(aX),
      AX = CX(2188),
      oX = CX(1373);

    function iX(XX) {
      const RX = Math.floor(XX / 3600),
        CX = Math.floor(XX % 3600 / 60),
        fX = Math.floor(XX % 60),
        aX = `${CX.toString().padStart(2,"0")}:${fX.toString().padStart(2,"0")}`;
      return RX > 0 ? `${RX}:${aX}` : aX
    }
    const LX = (0, fX.memo)((function(XX) {
      let {
        className: RX
      } = XX;
      const {
        recording: CX,
        clipping: fX,
        seconds: aX
      } = (0, AX.h)("replayRecorder");
      return CX || fX ? (0, oX.jsxs)("div", {
        className: nX()("RecordingIndicator", {
          RecordingIndicatorClipping: !CX
        }, RX),
        "data-camera-keeper": "",
        children: [(0, oX.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, oX.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: CX ? "REC" : "CLIP"
        }), CX && (0, oX.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: iX(aX)
        })]
      }) : null
    }))
  },
  35573: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => iX
    });
    var fX = CX(1189),
      aX = CX.n(fX),
      nX = CX(1373);
    const AX = 21,
      oX = 2 * Math.PI * AX;

    function iX(XX) {
      let {
        tier: RX,
        state: CX,
        progress: fX,
        size: iX = "large"
      } = XX;
      const LX = aX()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === iX,
        SeasonPassTierNodeLarge: "large" === iX,
        SeasonPassTierNodeReached: "reached" === CX,
        SeasonPassTierNodeEarning: "earning" === CX
      });
      if ("earning" !== CX || "large" === iX) return (0, nX.jsx)("span", {
        className: LX,
        children: (0, nX.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: RX
        })
      });
      const cX = Math.max(0, Math.min(1, fX));
      return (0, nX.jsxs)("span", {
        className: LX,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * cX),
        children: [(0, nX.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, nX.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, nX.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: AX
          }), (0, nX.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: AX,
            strokeDasharray: `${cX*oX} ${oX}`,
            transform: "rotate(-90 28 28)"
          }), (0, nX.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, nX.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: RX
        })]
      })
    }
  },
  5623: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => eX
    });
    var fX = CX(1189),
      aX = CX.n(fX),
      nX = CX(5326),
      AX = CX(1275),
      oX = CX(1482),
      iX = CX(1590),
      LX = CX(1649),
      cX = CX(1503),
      dX = CX(3589),
      hX = CX(1373);
    const PX = {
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

    function GX(XX) {
      let {
        platform: RX
      } = XX;
      const CX = "youtube" === RX;
      return (0, hX.jsxs)("span", {
        className: aX()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: CX
        }),
        children: [CX && (0, hX.jsx)(dX.e, {
          variant: "white"
        }), !CX && (0, hX.jsx)(oX.c, {
          name: PX[RX].icon,
          kit: "brands"
        })]
      })
    }

    function NX(XX) {
      let {
        platform: RX,
        link: CX,
        editable: fX,
        userContext: aX,
        onLinksUpdated: dX
      } = XX;
      const {
        t: NX
      } = (0, AX.E)(), eX = PX[RX];
      if (!CX && !fX) return null;

      function bX() {
        var XX;
        if (!aX || !dX) return;
        cX.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: eX.name
            }
          },
          prefixText: nX.y[RX],
          placeholderText: "playBloxd",
          initialValue: null !== (XX = null === CX || void 0 === CX ? void 0 : CX.handle) && void 0 !== XX ? XX : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: CX ? "general:remove" : void 0
        }).getResult().then((async XX => {
          if ("notificationTornDown" !== XX && null !== XX) try {
            "submit" === XX.type ? await LX.b.setSocialLink(aX, RX, XX.value) : await LX.b.clearSocialLink(aX, RX), dX()
          } catch (CX) {
            console.error("Failed to update social link", CX), cX.NotificationProvider.showAlertPopup({
              title: CX.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (CX) {
        const XX = `@${CX.handle}`;
        return (0, hX.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: eX.color
          },
          href: CX.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, hX.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, hX.jsx)(GX, {
              platform: RX
            }), (0, hX.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, hX.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: XX
              })
            })]
          }), fX && (0, hX.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, iX.X)({
              stopPropagation: !0
            }),
            onClick: XX => {
              XX.stopPropagation(), XX.preventDefault(), bX()
            },
            children: (0, hX.jsx)(oX.c, {
              name: "pen-to-square"
            })
          }), !fX && (0, hX.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, hX.jsx)(oX.c, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, hX.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: eX.color
        },
        ...(0, iX.X)(),
        onClick: () => {
          bX()
        },
        children: [(0, hX.jsx)(GX, {
          platform: RX
        }), (0, hX.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, hX.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: eX.name
          }), (0, hX.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: NX("homePage:profileSocialLinkAdd")
          })]
        }), (0, hX.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, hX.jsx)(oX.c, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function eX(XX) {
      let {
        socialLinks: RX,
        editable: CX = !1,
        userContext: fX,
        onLinksUpdated: aX
      } = XX;
      if (!CX && 0 === RX.length) return null;
      const AX = new Map(RX.map((XX => [XX.platform, XX]))),
        oX = CX ? nX.u : RX.map((XX => XX.platform));
      return (0, hX.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, hX.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: oX.map((XX => (0, hX.jsx)(NX, {
            platform: XX,
            link: AX.get(XX),
            editable: CX,
            userContext: fX,
            onLinksUpdated: aX
          }, XX)))
        })
      })
    }
  },
  35490: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX
    });
    var fX = CX(5237),
      aX = CX(5241);

    function nX(XX) {
      let {
        children: RX,
        showing: CX,
        globallyUniqueKey: nX,
        alwaysMountChildren: AX = !1,
        doGameplayStartStopOnShow: oX = !0,
        keepsMovement: iX = !1
      } = XX;
      return (0, aX.d)(!0, CX, nX, iX), (0, fX.e)(oX, CX), CX || AX ? RX : null
    }
  },
  35550: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => nX
    });
    var fX = CX(58),
      aX = CX(4674);

    function nX() {
      const [XX, RX] = (0, fX.useState)(!1);
      return (0, fX.useLayoutEffect)((() => {
        let XX = !0;
        return (0, aX.d)().then((() => {
          XX && RX(!0)
        })), () => {
          XX = !1
        }
      }), []), XX
    }
  },
  7558: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => nX
    });
    var fX = CX(58),
      aX = CX(34);

    function nX(XX, RX) {
      var CX;
      const [nX, AX] = (0, fX.useState)(null !== (CX = aX.k.getItem(XX)) && void 0 !== CX ? CX : RX);
      return [nX, RX => {
        aX.k.setItem(XX, RX), AX(RX)
      }]
    }
  },
  35462: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => NX,
      c: () => GX
    });
    CX(35465);
    var fX = CX(1189),
      aX = CX.n(fX),
      nX = CX(58),
      AX = CX(35454);

    function oX(XX, RX) {
      return Math.max(1, Math.round(XX * RX))
    }

    function iX(XX, RX) {
      const CX = RX * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        fX = function(XX, RX) {
          if (XX.lines) return oX(XX.lineThickness, RX) % 2;
          if (XX.dot) return oX(XX.dotSize, RX) % 2;
          return LX(XX, RX) % 2
        }(XX, RX),
        aX = cX(XX.lineThickness * CX, fX),
        nX = oX(XX.lineLength, CX),
        AX = Math.round(XX.gap * CX),
        iX = XX.outline > 0 ? oX(XX.outline, CX) : 0,
        hX = [];
      if (XX.lines && (hX.push({
          x: aX + AX,
          y: 0,
          w: nX,
          h: aX,
          arm: "right"
        }), hX.push({
          x: -AX - nX,
          y: 0,
          w: nX,
          h: aX,
          arm: "left"
        }), hX.push({
          x: 0,
          y: aX + AX,
          w: aX,
          h: nX,
          arm: "down"
        }), XX.tStyle || hX.push({
          x: 0,
          y: -AX - nX,
          w: aX,
          h: nX,
          arm: "up"
        }), 0 === AX && hX.push({
          x: 0,
          y: 0,
          w: aX,
          h: aX
        })), XX.dot) {
        const RX = cX(XX.dotSize * CX, fX),
          nX = XX.lines && 0 === AX && XX.dotSize > XX.lineThickness ? Math.max(RX, aX + 2) : RX,
          oX = (aX - nX) / 2;
        hX.push({
          x: oX,
          y: oX,
          w: nX,
          h: nX
        })
      }
      const PX = hX.map((XX => ({
        ...XX,
        x: XX.x - iX,
        y: XX.y - iX,
        w: XX.w + 2 * iX,
        h: XX.h + 2 * iX
      })));
      let GX = null,
        NX = null;
      if (XX.circle) {
        const RX = oX(XX.circleThickness, CX),
          nX = function(XX, RX) {
            return XX + (XX % 2 === RX ? 0 : 1)
          }(LX(XX, CX), fX),
          AX = (aX - nX) / 2;
        GX = dX(AX, nX, RX), iX > 0 && (NX = dX(AX - iX, nX + 2 * iX, RX + 2 * iX))
      }
      return {
        cell: aX,
        fills: hX,
        outlines: iX > 0 ? PX : [],
        ring: GX,
        ringOutline: NX
      }
    }

    function LX(XX, RX) {
      return Math.round(XX.circleRadius * RX * 2 + oX(XX.circleThickness, RX))
    }

    function cX(XX, RX) {
      return Math.max(2 - RX, 2 * Math.round((XX - RX) / 2) + RX)
    }

    function dX(XX, RX, CX) {
      const fX = 2 * CX >= RX - 1;
      return {
        x: XX,
        y: XX,
        size: RX,
        border: Math.min(CX, Math.floor(RX / 2)),
        filled: fX
      }
    }
    var hX = CX(1373);
    const PX = 1.4;

    function GX(XX, RX) {
      return XX && RX ? `scale(${PX})` : "scale(1)"
    }

    function NX(XX) {
      return "classic" === XX.settings.style ? (0, hX.jsx)(QX, {
        ...XX
      }) : (0, hX.jsx)(ZX, {
        ...XX
      })
    }
    const eX = .125;

    function bX(XX, RX) {
      const CX = {};
      if (XX.color !== AX.g.color && (CX.color = (0, AX.l)(XX.color)), XX.opacity !== AX.g.opacity && (CX.opacity = XX.opacity / 100), XX.outline !== AX.g.outline || XX.outlineColor !== AX.g.outlineColor) {
        const RX = XX.outline,
          fX = (0, AX.l)(XX.outlineColor);
        CX.textShadow = RX > 0 ? `-${RX}px 0 ${fX}, 0 ${RX}px ${fX}, ${RX}px 0 ${fX}, 0 -${RX}px ${fX}` : "none"
      }
      if (XX.size !== AX.g.size) {
        const fX = XX.size / 100;
        CX.fontSize = RX ? `calc(max(1.3rem, 18px) * ${fX})` : `calc(1.3rem * ${fX})`, CX.marginTop = `-${eX}em`, CX.transformOrigin = `50% calc(50% + ${eX}em)`
      }
      return CX
    }

    function QX(XX) {
      let {
        settings: RX,
        touch: CX,
        inPreview: fX,
        inEditor: nX,
        pressed: AX = !1,
        pressRef: oX
      } = XX;
      return (0, hX.jsx)("div", {
        className: aX()("Crosshair", {
          Touch: CX,
          CrosshairInPreview: fX,
          CrosshairInEditor: nX || fX
        }),
        ref: oX,
        style: {
          transform: GX(AX, RX.growOnClick),
          ...bX(RX, CX)
        },
        children: "+"
      })
    }

    function TX(XX, RX) {
      return XX / RX + "px"
    }

    function uX(XX, RX, CX, fX) {
      return {
        ...zX(XX, RX, CX),
        width: TX(XX.w, CX),
        height: TX(XX.h, CX),
        background: fX
      }
    }

    function jX(XX, RX, CX) {
      return {
        left: TX(XX.x, RX),
        top: TX(XX.y, RX),
        width: TX(XX.size, RX),
        height: TX(XX.size, RX),
        borderWidth: TX(XX.border, RX),
        borderColor: CX,
        background: XX.filled ? CX : void 0
      }
    }
    const SX = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function zX(XX, RX, CX) {
      const [fX, aX] = XX.arm ? SX[XX.arm] : [0, 0], nX = Math.round(RX * CX);
      return {
        left: TX(XX.x + fX * nX, CX),
        top: TX(XX.y + aX * nX, CX)
      }
    }

    function WX(XX) {
      return XX.arm ? {
        "data-arm": XX.arm,
        "data-x": XX.x,
        "data-y": XX.y
      } : {}
    }

    function ZX(XX) {
      let {
        settings: RX,
        inPreview: CX,
        inEditor: fX,
        pressed: oX = !1,
        spread: LX,
        spreadRef: cX
      } = XX;
      const dX = (0, nX.useRef)(null),
        {
          box: GX,
          dpr: NX
        } = function(XX) {
          const [RX, CX] = (0, nX.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, nX.useLayoutEffect)((() => {
            const RX = XX.current;
            if (!RX) return;
            const fX = () => {
              const XX = RX.getBoundingClientRect(),
                fX = window.devicePixelRatio || 1;
              CX((RX => RX.dpr === fX && RX.box.left === XX.left && RX.box.top === XX.top && RX.box.width === XX.width && RX.box.height === XX.height ? RX : {
                box: {
                  left: XX.left,
                  top: XX.top,
                  width: XX.width,
                  height: XX.height
                },
                dpr: fX
              }))
            };
            fX();
            const aX = new ResizeObserver(fX);
            return aX.observe(RX), window.addEventListener("resize", fX), window.addEventListener("scroll", fX, !0), () => {
              aX.disconnect(), window.removeEventListener("resize", fX), window.removeEventListener("scroll", fX, !0)
            }
          }), [XX]), RX
        }(dX),
        eX = (0, nX.useRef)(NX);
      eX.current = NX;
      const bX = iX(RX, NX, oX && RX.growOnClick ? PX : 1),
        QX = function(XX, RX, CX) {
          const fX = Math.round((XX.left + XX.width / 2) * CX - RX / 2),
            aX = Math.round((XX.top + XX.height / 2) * CX - RX / 2);
          return {
            x: fX / CX - XX.left,
            y: aX / CX - XX.top
          }
        }(GX, bX.cell, NX),
        TX = (0, AX.l)(RX.color),
        SX = (0, AX.l)(RX.outlineColor),
        ZX = (0, nX.useRef)(0);
      (0, nX.useLayoutEffect)((() => {
        if (cX) return cX.current = XX => {
          var RX;
          ZX.current = XX, null === (RX = dX.current) || void 0 === RX || RX.querySelectorAll("[data-arm]").forEach((RX => {
            Object.assign(RX.style, zX(function(XX) {
              return {
                x: Number(XX.dataset.x),
                y: Number(XX.dataset.y),
                arm: XX.dataset.arm
              }
            }(RX), XX, eX.current))
          }))
        }, () => {
          cX.current = null
        }
      }), [cX]);
      const JX = null !== LX && void 0 !== LX ? LX : ZX.current;
      return (0, hX.jsx)("div", {
        ref: dX,
        className: aX()("CrosshairShapes", {
          CrosshairInPreview: CX,
          CrosshairInEditor: fX || CX,
          CrosshairSpreads: void 0 !== cX
        }),
        children: (0, hX.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: QX.x,
            top: QX.y,
            opacity: RX.opacity / 100
          },
          children: (0, hX.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [bX.ringOutline && (0, hX.jsx)("div", {
              className: "CrosshairRing",
              style: jX(bX.ringOutline, NX, SX)
            }), bX.outlines.map(((XX, RX) => (0, hX.jsx)("div", {
              className: "CrosshairPart",
              ...WX(XX),
              style: uX(XX, JX, NX, SX)
            }, `o${RX}`))), bX.ring && (0, hX.jsx)("div", {
              className: "CrosshairRing",
              style: jX(bX.ring, NX, TX)
            }), bX.fills.map(((XX, RX) => (0, hX.jsx)("div", {
              className: "CrosshairPart",
              ...WX(XX),
              style: uX(XX, JX, NX, TX)
            }, `f${RX}`)))]
          })
        })
      })
    }
  },
  35474: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => cX,
      f: () => eX,
      i: () => NX
    });
    var fX = CX(35454);
    const aX = "XH1-",
      nX = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      AX = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      oX = ["color", "outlineColor"],
      iX = 1 + 3 * oX.length + AX.length + 1,
      LX = Math.ceil(8 * iX / Math.log2(62)),
      cX = aX.length + LX;

    function dX(XX) {
      let RX = 90;
      for (const CX of XX) RX = 31 * RX + CX & 255;
      return RX
    }
    const hX = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      PX = BigInt(hX.length);

    function GX(XX, RX) {
      let CX = 0n;
      for (const aX of XX) {
        const XX = hX.indexOf(aX);
        if (XX < 0) return null;
        CX = CX * PX + BigInt(XX)
      }
      if (CX >> BigInt(8 * RX) !== 0n) return null;
      const fX = [];
      for (let aX = 0; aX < RX; aX++) fX.unshift(Number(0xffn & CX)), CX >>= 8n;
      return fX
    }

    function NX(XX) {
      let RX = "shapes" === XX.style ? 1 : 0;
      nX.forEach(((CX, fX) => {
        XX[CX] && (RX |= 1 << fX + 1)
      }));
      const CX = [RX];
      for (const aX of oX) {
        const RX = (0, fX.j)(aX, XX[aX]);
        CX.push(RX >> 16 & 255, RX >> 8 & 255, 255 & RX)
      }
      for (const aX of AX) {
        const {
          min: RX,
          step: nX
        } = fX.c[aX];
        CX.push(Math.round(((0, fX.j)(aX, XX[aX]) - RX) / nX))
      }
      return CX.push(dX(CX)), aX + function(XX, RX) {
        let CX = 0n;
        for (const aX of XX) CX = CX << 8n | BigInt(aX);
        let fX = "";
        for (let aX = 0; aX < RX; aX++) fX = hX[Number(CX % PX)] + fX, CX /= PX;
        return fX
      }(CX, LX)
    }

    function eX(XX) {
      for (const RX of XX.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${LX}})`, "gi"))) {
        const XX = bX(GX(RX[1], iX));
        if (XX) return XX
      }
      return null
    }

    function bX(XX) {
      if (!XX || XX.length !== iX || dX(XX.slice(0, -1)) !== XX[XX.length - 1]) return null;
      const RX = XX[0],
        CX = {
          ...fX.g,
          style: 1 & RX ? "shapes" : "classic"
        };
      nX.forEach(((XX, fX) => {
        CX[XX] = 0 !== (RX & 1 << fX + 1)
      }));
      let aX = 1;
      for (const fX of oX) CX[fX] = XX[aX] << 16 | XX[aX + 1] << 8 | XX[aX + 2], aX += 3;
      for (const nX of AX) {
        const {
          min: RX,
          step: AX
        } = fX.c[nX];
        CX[nX] = (0, fX.j)(nX, RX + XX[aX] * AX), aX++
      }
      return CX
    }
  },
  35454: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX,
      g: () => aX,
      j: () => nX,
      l: () => LX,
      m: () => iX,
      p: () => cX,
      q: () => oX,
      r: () => AX
    });
    const fX = {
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
      aX = Object.freeze({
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

    function nX(XX, RX) {
      var CX;
      const {
        min: nX,
        max: AX,
        step: oX
      } = fX[XX];
      if (!Number.isFinite(RX)) return aX[XX];
      const iX = (null !== (CX = String(oX).split(".")[1]) && void 0 !== CX ? CX : "").length,
        LX = Number((Math.round(RX / oX) * oX).toFixed(iX));
      return Math.min(AX, Math.max(nX, LX))
    }

    function AX(XX, RX, CX) {
      const fX = "number" === typeof CX ? nX(RX, CX) : CX;
      return {
        ...XX,
        [RX]: fX
      }
    }

    function oX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(aX).every((fX => CX.includes(fX) || XX[fX] === RX[fX]))
    }

    function iX(XX) {
      return oX(XX, aX)
    }

    function LX(XX) {
      return `#${XX.toString(16).padStart(6,"0")}`
    }

    function cX(XX) {
      const RX = /^#?([0-9a-f]{6})$/i.exec(XX.trim());
      return RX ? parseInt(RX[1], 16) : null
    }
  },
  35482: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => dX,
      e: () => hX
    });
    var fX = CX(58),
      aX = CX(34),
      nX = CX(35474),
      AX = CX(35454);
    const oX = "crosshairCode";
    let iX = null;
    const LX = new Set;

    function cX() {
      if (null === iX) {
        var XX;
        const RX = aX.k.getItem(oX);
        iX = null !== (XX = "string" === typeof RX ? (0, nX.f)(RX) : null) && void 0 !== XX ? XX : AX.g
      }
      return iX
    }

    function dX(XX) {
      iX = XX, (0, AX.m)(XX) ? aX.k.removeItem(oX) : aX.k.setItem(oX, (0, nX.i)(XX));
      for (const RX of LX) RX()
    }

    function hX() {
      const [XX, RX] = (0, fX.useState)(cX);
      return (0, fX.useEffect)((() => {
        const XX = () => {
          RX(cX())
        };
        return XX(), CX = XX, LX.add(CX), () => {
          LX.delete(CX)
        };
        var CX
      }), []), XX
    }
  },
  35515: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => aX,
      f: () => AX,
      h: () => nX
    });
    var fX = CX(58);
    const aX = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(XX) {
        var RX;
        return null !== (RX = this.inFlight.get(XX)) && void 0 !== RX ? RX : 0
      }
      setInFlight(XX, RX) {
        this.getInFlight(XX) !== RX && (this.inFlight.set(XX, RX), this.notify())
      }
      subscribe(XX) {
        return this.listeners.add(XX), () => {
          this.listeners.delete(XX)
        }
      }
      getLanding(XX) {
        var RX, CX;
        return null !== (RX = null === (CX = this.landings.get(XX)) || void 0 === CX ? void 0 : CX.at(-1)) && void 0 !== RX ? RX : null
      }
      hasLanding(XX, RX) {
        var CX, fX;
        return null !== (CX = null === (fX = this.landings.get(XX)) || void 0 === fX ? void 0 : fX.includes(RX)) && void 0 !== CX && CX
      }
      addLanding(XX, RX) {
        var CX;
        const fX = null !== (CX = this.landings.get(XX)) && void 0 !== CX ? CX : [];
        return this.landings.set(XX, [...fX, RX]), this.notify(), () => {
          this.landings.set(XX, this.landings.get(XX).filter((XX => XX !== RX))), this.notify()
        }
      }
      notify() {
        for (const XX of this.listeners) XX()
      }
    };

    function nX(XX, RX) {
      const [CX, nX] = (0, fX.useState)((() => aX.getInFlight(XX)));
      return (0, fX.useLayoutEffect)((() => {
        const RX = () => {
          nX(aX.getInFlight(XX))
        };
        return RX(), aX.subscribe(RX)
      }), [XX]), Math.max(0, RX - CX)
    }

    function AX(XX, RX) {
      let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, fX.useLayoutEffect)((() => {
        if (CX) return aX.addLanding(XX, RX.current)
      }), [XX, RX, CX])
    }
  },
  35402: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX,
      e: () => fX
    });
    const fX = "image/jpeg",
      aX = "jpg"
  },
  35404: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => iX,
      f: () => LX,
      h: () => cX
    });
    var fX = CX(1864),
      aX = CX(4433),
      nX = CX(104),
      AX = CX(1939),
      oX = CX(35402);

    function iX() {
      return !(0, nX.isMobileApp)() || fX.e.supports("photos")
    }
    async function LX(XX) {
      var RX, CX;
      if ((0, nX.isMobileApp)()) {
        const {
          saved: RX
        } = await fX.e.request("photos.save", {
          data: await (0, aX.f)(XX),
          mimeType: oX.e
        });
        return RX ? "saved" : "denied"
      }
      return (0, nX.isIOS)() && null !== (RX = (CX = navigator).canShare) && void 0 !== RX && RX.call(CX, {
        files: [XX]
      }) ? cX(XX) : ((0, AX.c)(XX, XX.name), "saved")
    }
    async function cX(XX) {
      try {
        return await navigator.share({
          files: [XX]
        }), "shared"
      } catch (RX) {
        if (RX instanceof DOMException && "AbortError" === RX.name) return "MX";
        if (RX instanceof DOMException && "NotAllowedError" === RX.name) return "needsTap";
        throw RX
      }
    }
  },
  35385: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => GX,
      h: () => NX,
      k: () => eX,
      o: () => bX
    });
    var fX = CX(23),
      aX = CX(35369),
      nX = CX(1803),
      AX = CX(35394);
    const oX = 64,
      iX = 8;
    async function LX(XX) {
      try {
        const RX = await createImageBitmap(XX, {
          resizeWidth: oX,
          resizeHeight: oX,
          resizeQuality: "high"
        });
        try {
          const XX = document.createElement("canvas");
          XX.width = oX, XX.height = oX;
          const CX = XX.getContext("2d", {
            willReadFrequently: !0
          });
          return CX.drawImage(RX, 0, 0, oX, oX),
            function(XX) {
              for (let RX = 0; RX < XX.length; RX += 4)
                if (XX[RX] > iX || XX[RX + 1] > iX || XX[RX + 2] > iX) return !1;
              return !0
            }(CX.getImageData(0, 0, oX, oX).data)
        } finally {
          RX.close()
        }
      } catch (RX) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", RX), !1
      }
    }
    var cX = CX(35402);
    const dX = 8294400,
      hX = .92,
      PX = 3;
    class GX extends Error {
      constructor(XX) {
        super(`The photo came out blank ${XX} times`), this.name = "BlankPhotoError"
      }
    }

    function NX() {
      (0, nX.f)(), fX.d.set({
        screenshotMode: !0
      })
    }

    function eX() {
      fX.d.set({
        screenshotMode: !1
      })
    }
    async function bX() {
      const XX = performance.now(),
        RX = await async function(XX, RX) {
          let CX = 0;
          for (; CX < PX;) {
            let aX;
            try {
              aX = await XX()
            } catch (fX) {
              if (0 === CX) throw fX;
              return {
                outcome: "failed",
                error: fX,
                blanks: CX
              }
            }
            if (!await RX(aX)) return {
              outcome: "saved",
              blob: aX,
              blanks: CX
            };
            CX++
          }
          return {
            outcome: "refused",
            blanks: CX
          }
        }((async () => {
          const {
            width: XX,
            height: RX,
            scale: CX
          } = function(XX, RX, CX) {
            const fX = Math.max(1, XX),
              aX = Math.max(1, RX),
              nX = Math.min(Math.max(1, CX), Math.sqrt(dX / (fX * aX)));
            return {
              width: Math.round(fX * nX),
              height: Math.round(aX * nX),
              scale: nX
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await aX.devTools.capturePhoto(XX, RX, {
            scale: CX,
            type: cX.e,
            quality: hX
          })).blob
        }), LX);
      if (RX.blanks > 0) {
        const fX = (0, AX.c)();
        CX.e(310).then((() => CX(43072))).then((CX => {
          let {
            reportBlankPhoto: aX
          } = CX;
          aX(RX.blanks, RX.outcome, XX, fX)
        })).catch((XX => {
          console.warn("Screenshot mode: couldn't report a blank photo", XX)
        }))
      }
      switch (RX.outcome) {
        case "saved":
          return new File([RX.blob], function(XX) {
            const RX = XX => String(XX).padStart(2, "0"),
              CX = `${XX.getFullYear()}${RX(XX.getMonth()+1)}${RX(XX.getDate())}`,
              fX = `${RX(XX.getHours())}${RX(XX.getMinutes())}${RX(XX.getSeconds())}`;
            return `bloxd-${CX}-${fX}.${cX.c}`
          }(new Date), {
            type: cX.e
          });
        case "refused":
          throw new GX(RX.blanks);
        case "failed":
          throw RX.error
      }
    }
  },
  35451: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX,
      g: () => aX
    });
    var fX = CX(23);

    function aX(XX, RX) {
      return XX && !RX
    }

    function nX() {
      return aX(fX.d.get("isTouchScreen"), fX.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  5453: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => AX,
      e: () => nX,
      i: () => aX
    });
    let fX = null;

    function aX(XX) {
      fX = XX
    }

    function nX() {
      return fX
    }

    function AX(XX) {
      return "bloxd" === XX.site && !XX.isMobileApp && !XX.isTouchScreen
    }
  },
  35372: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX
    });
    const fX = new Set(["chunkBorders"])
  },
  35369: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      ALL_DEV_TOOLS: () => AX,
      coreDevTools: () => LX,
      devTools: () => iX
    });
    var fX = CX(710),
      aX = CX(1400),
      nX = CX(35372);
    const AX = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function oX() {
      const {
        noaDevTools: XX
      } = await CX.e(270).then((() => CX(43068)));
      return XX
    }
    const iX = new class {
        constructor() {
          this.loadHost = oX, this.tools = AX
        }
        setHost(XX) {
          this.tools = null === XX ? AX : XX.tools, this.loadHost = null === XX ? oX : async () => XX
        }
        supports(XX) {
          return this.tools.has(XX)
        }
        async downloadScene(XX, RX) {
          const CX = await this.loadHost();
          await CX.downloadScene(XX, RX)
        }
        async setAmbientLightIntensity(XX) {
          const RX = await this.loadHost();
          await RX.setAmbientLightIntensity(XX)
        }
        async capturePhoto(XX, RX, CX) {
          return (await this.loadHost()).capturePhoto(XX, RX, CX)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      LX = {
        tools: nX.c,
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
    fX.I && iX.setHost(LX), (0, aX.D)((() => {
      iX.setHost(LX)
    }))
  },
  35543: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX,
      c: () => aX,
      f: () => dX
    });
    var fX = CX(1717);

    function aX(XX) {
      var RX;
      return {
        ...oX.store,
        yaw: oX.store.yaw + (null !== (RX = fX.b[XX].previewYaw) && void 0 !== RX ? RX : 0)
      }
    }
    const nX = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      AX = {
        ...nX,
        radius: 33,
        target: [0, 3.9, 0]
      },
      oX = {
        player: nX,
        store: AX,
        showcase: {
          ...AX,
          target: [0, 1.9, 0]
        }
      };

    function iX(XX, RX) {
      XX instanceof Promise ? XX.then(RX).catch((XX => {
        console.error("Couldn't open the preview", XX)
      })) : RX(XX)
    }
    class LX {
      constructor(XX) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, iX(XX, (XX => {
          this.closed ? XX.close() : (this.opened = XX, null !== this.size && XX.resize(this.size.width, this.size.height), null !== this.view && XX.show(this.view))
        }))
      }
      show(XX) {
        var RX;
        this.view = XX, null === (RX = this.opened) || void 0 === RX || RX.show(XX)
      }
      resize(XX, RX) {
        var CX;
        this.size = {
          width: XX,
          height: RX
        }, null === (CX = this.opened) || void 0 === CX || CX.resize(XX, RX)
      }
      close() {
        var XX;
        this.closed = !0, null === (XX = this.opened) || void 0 === XX || XX.close(), this.opened = null
      }
    }
    class cX {
      constructor(XX) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(XX).then((XX => XX.ready)), iX(XX, (XX => {
          this.closed ? XX.close() : (this.opened = XX, null !== this.size && XX.resize(this.size.width, this.size.height))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var XX, RX;
        return null !== (XX = null === (RX = this.opened) || void 0 === RX ? void 0 : RX.isReady()) && void 0 !== XX && XX
      }
      setCosmetic(XX, RX) {
        var CX;
        null === (CX = this.opened) || void 0 === CX || CX.setCosmetic(XX, RX)
      }
      setNametag(XX) {
        var RX;
        null === (RX = this.opened) || void 0 === RX || RX.setNametag(XX)
      }
      playEmote(XX) {
        var RX;
        null === (RX = this.opened) || void 0 === RX || RX.playEmote(XX)
      }
      setOrbit(XX) {
        var RX;
        null === (RX = this.opened) || void 0 === RX || RX.setOrbit(XX)
      }
      resetCamera() {
        var XX;
        null === (XX = this.opened) || void 0 === XX || XX.resetCamera()
      }
      async untilDrawn(XX) {
        var RX;
        await this.ready, await (null === (RX = this.opened) || void 0 === RX ? void 0 : RX.untilDrawn(XX))
      }
      resize(XX, RX) {
        var CX;
        this.size = {
          width: XX,
          height: RX
        }, null === (CX = this.opened) || void 0 === CX || CX.resize(XX, RX)
      }
      close() {
        var XX;
        this.closed = !0, null === (XX = this.opened) || void 0 === XX || XX.close(), this.opened = null
      }
    }
    const dX = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(XX) {
        this.host = XX
      }
      setDefaultHost(XX) {
        this.makeDefault = XX
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(XX) {
        return new LX(this.current().openMob(XX))
      }
      openPet(XX) {
        return new LX(this.current().openPet(XX))
      }
      openMobLineup(XX) {
        return new LX(this.current().openMobLineup(XX))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(XX, RX) {
        return new cX(this.current().openCharacter(XX, RX))
      }
    }
  },
  35535: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX.b,
      e: () => fX.c,
      g: () => fX.f
    });
    var fX = CX(35543);
    class aX {
      constructor(XX) {
        this.load = XX, this.loaded = null, this.loading = null
      }
      run(XX) {
        return null !== this.loaded ? XX(this.loaded) : (this.loading ??= this.load().then((XX => (this.loaded = XX, XX)), (XX => {
          throw this.loading = null, XX
        })), this.loading.then(XX))
      }
    }
    class nX {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new aX((() => Promise.all([CX.e(85), CX.e(265), CX.e(264), CX.e(290), CX.e(113), CX.e(291), CX.e(89), CX.e(86), CX.e(288), CX.e(87), CX.e(88), CX.e(298), CX.e(292), CX.e(297), CX.e(295), CX.e(287), CX.e(312), CX.e(261), CX.e(279), CX.e(293), CX.e(296), CX.e(91), CX.e(253), CX.e(267), CX.e(112), CX.e(124), CX.e(258), CX.e(142), CX.e(90), CX.e(122), CX.e(311)]).then((() => CX(43093))))), this.characterScene = new aX((() => Promise.all([CX.e(85), CX.e(265), CX.e(264), CX.e(290), CX.e(113), CX.e(291), CX.e(89), CX.e(86), CX.e(288), CX.e(87), CX.e(88), CX.e(298), CX.e(292), CX.e(297), CX.e(295), CX.e(287), CX.e(312), CX.e(177), CX.e(261), CX.e(279), CX.e(293), CX.e(296), CX.e(91), CX.e(225), CX.e(253), CX.e(267), CX.e(112), CX.e(124), CX.e(258), CX.e(142), CX.e(90), CX.e(122), CX.e(280), CX.e(184)]).then((() => CX(43201)))))
      }
      openMob(XX) {
        return this.mobScene.run((RX => RX.openMobPreview(XX)))
      }
      openPet(XX) {
        return this.mobScene.run((RX => RX.openPetPreview(XX)))
      }
      openMobLineup(XX) {
        return this.mobScene.run((RX => RX.openMobLineupPreview(XX)))
      }
      openCharacter(XX, RX) {
        return this.characterScene.run((CX => CX.openCharacterPreview(XX, RX)))
      }
    }
    fX.f.setDefaultHost((() => new nX))
  },
  7642: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX,
      f: () => nX
    });
    var fX = CX(34);
    const aX = "shaderPack";
    async function nX() {
      var XX;
      let RX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (XX = await fX.g.getItem(aX, RX)) && void 0 !== XX ? XX : null
    }
  },
  35411: (XX, RX, CX) => {
    function fX(XX, RX) {
      return XX && !RX
    }
    CX.d(RX, {
      c: () => fX
    })
  },
  35438: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX
    });
    var fX = CX(1406);

    function aX() {
      var XX, RX;
      return null !== (XX = null === (RX = screen.orientation) || void 0 === RX ? void 0 : RX.type) && void 0 !== XX ? XX : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const nX = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && aX() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = aX(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, fX.KN)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const XX of this.resizers) XX()
          }
        }), 1e3)
      }
      heldSizer(XX) {
        let RX = !1;
        return () => {
          if (RX && this.isHeld()) return null;
          const CX = XX();
          return RX ||= null !== CX, CX
        }
      }
      onRelease(XX) {
        return this.resizers.add(XX), () => {
          this.resizers.delete(XX)
        }
      }
    }
  },
  35377: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => QX,
      f: () => LX,
      i: () => NX,
      k: () => GX
    });
    var fX = CX(177),
      aX = CX(1348),
      nX = CX(1288),
      AX = CX(1216),
      oX = CX(1921);
    const iX = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function LX(XX) {
      return iX[XX]
    }

    function cX(XX) {
      return (0, oX.b)(XX) ? "outdated" : XX instanceof fX.e ? 429 === XX.httpCode ? "busy" : "server" : "offline"
    }

    function dX(XX, RX, CX) {
      return (0, AX.postJsonWithMetricsCookiesAndJsonResponse)(`${nX.clientSideServerUrls.indexUrl}${RX}`, CX, {
        retries: 3
      }, XX.getMetricsCookies()).catch((XX => (console.error("Bad response from the server when trying to change name:", RX, XX), {
        outcome: "failed",
        failure: cX(XX)
      })))
    }

    function hX(XX) {
      return "outcome" in XX && "failed" === XX.outcome
    }

    function PX(XX) {
      return console.error("Error when trying to get with new name from DB", XX), {
        outcome: "refused",
        message: XX
      }
    }
    async function GX(XX) {
      const RX = await dX(XX, "/index/name/random", {});
      return hX(RX) ? RX : "err" in RX ? PX(RX.err) : (XX.setPlayerName(RX.name), {
        outcome: "changed",
        name: RX.name
      })
    }
    async function NX(XX, RX) {
      const CX = await dX(XX, "/index/name/update", {
        name: RX
      });
      return hX(CX) ? CX : "err" in CX ? PX(CX.err) : CX.nameExists ? {
        outcome: "taken"
      } : (XX.setPlayerName(RX), {
        outcome: "changed",
        name: RX
      })
    }

    function eX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const fX = 1 === RX ? 1 : 10 ** (RX - 1),
        nX = String(fX + Math.floor(CX() * (10 ** RX - fX)));
      return `${XX.slice(0,aX.j-RX)}${nX}`
    }
    const bX = [1, 2, 3, 4];
    async function QX(XX, RX) {
      const CX = await NX(XX, RX);
      if ("taken" !== CX.outcome) return CX;
      for (const fX of bX) {
        const CX = eX(RX, fX),
          aX = await NX(XX, CX);
        if ("taken" !== aX.outcome) return aX
      }
      return {
        outcome: "taken"
      }
    }
  },
  35394: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX,
      d: () => aX
    });
    let fX = null;

    function aX() {
      fX = performance.now()
    }

    function nX() {
      return fX
    }
  },
  35414: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => oX,
      e: () => iX
    });
    var fX = CX(23);
    const aX = 24,
      nX = "farNametags",
      AX = 1e5;

    function oX() {
      var XX;
      return null === (XX = fX.d.get("showDistantNametags")) || void 0 === XX || XX
    }

    function iX() {
      var XX;
      return null !== (XX = function() {
        const XX = new URLSearchParams(window.location.search).get(nX),
          RX = null === XX || "" === XX ? NaN : Number(XX);
        return Number.isFinite(RX) && RX >= 0 ? Math.min(RX, AX) : null
      }()) && void 0 !== XX ? XX : oX() ? 0 : aX
    }
  },
  35525: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX,
      d: () => cX
    });
    const fX = .01,
      aX = .08,
      nX = .01,
      AX = 5,
      oX = 100,
      iX = 40,
      LX = 800;

    function cX(XX) {
      const {
        canvas: RX
      } = XX;
      let CX = null;
      const cX = XX => {
          var fX;
          CX = {
            pointer: XX.pointerId,
            x: XX.clientX,
            y: XX.clientY
          }, null === (fX = RX.setPointerCapture) || void 0 === fX || fX.call(RX, XX.pointerId)
        },
        dX = RX => {
          var aX;
          const AX = XX.orbit;
          if ((null === (aX = CX) || void 0 === aX ? void 0 : aX.pointer) !== RX.pointerId || null === AX) return;
          const oX = RX.clientX - CX.x,
            iX = RX.clientY - CX.y;
          CX = {
            ...CX,
            x: RX.clientX,
            y: RX.clientY
          }, XX.setOrbit({
            alpha: AX.alpha - oX * fX,
            beta: Math.min(Math.PI - nX, Math.max(nX, AX.beta - iX * fX)),
            radius: AX.radius
          })
        },
        hX = XX => {
          var RX;
          (null === (RX = CX) || void 0 === RX ? void 0 : RX.pointer) === XX.pointerId && (CX = null)
        },
        PX = RX => {
          const CX = XX.orbit;
          if (null === CX) return;
          RX.preventDefault();
          const fX = RX.deltaY * (RX.deltaMode === WheelEvent.DOM_DELTA_LINE ? iX : RX.deltaMode === WheelEvent.DOM_DELTA_PAGE ? LX : 1),
            nX = Math.min(oX, Math.max(AX, CX.radius + fX * aX));
          XX.setOrbit({
            ...CX,
            radius: nX
          })
        };
      return RX.style.touchAction = "none", RX.addEventListener("pointerdown", cX), RX.addEventListener("pointermove", dX), RX.addEventListener("pointerup", hX), RX.addEventListener("pointercancel", hX), RX.addEventListener("wheel", PX, {
        passive: !1
      }), () => {
        RX.removeEventListener("pointerdown", cX), RX.removeEventListener("pointermove", dX), RX.removeEventListener("pointerup", hX), RX.removeEventListener("pointercancel", hX), RX.removeEventListener("wheel", PX)
      }
    }
  },
  35444: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => LX,
      i: () => dX,
      j: () => cX
    });
    var fX = CX(289),
      aX = CX(104),
      nX = CX(139),
      AX = CX(136),
      oX = CX(706);
    const iX = new Set(["mali_bifrost"]);

    function LX() {
      if (oX.d) return;
      const XX = (0, aX.pageOperatingSystem)();
      if ("android" !== XX && "windows" !== XX || (0, oX.b)("webgl_default")) return;
      if ("windows" === XX) return XX => "qualcomm" === (0, aX.normaliseGpuVendor)((0, AX.c)(XX).vendor);
      const RX = (0, nX.r)(),
        CX = null === RX ? (0, fX.k)() : (0, fX.d)(RX.vendor, RX.renderer);
      return null !== CX && iX.has(CX) ? XX => (0, fX.h)((0, AX.c)(XX).vendor, CX) : void 0
    }

    function cX(XX, RX) {
      return XX ? () => !0 : RX()
    }
    async function dX(XX) {
      try {
        const RX = cX(XX, LX),
          CX = navigator.gpu;
        if (void 0 === RX || void 0 === CX) return !1;
        const fX = await (0, AX.k)(CX, {
          seed: !1,
          compatibility: RX
        });
        return "string" !== typeof fX && fX.compatibility && !(0, AX.g)(fX.adapter)
      } catch (RX) {
        return console.error("WebGPU compatibility-mode adapter request failed.", RX), !1
      }
    }
  },
  35523: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX,
      e: () => AX
    });
    const fX = [{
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

    function aX(XX) {
      let RX, CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof XX) {
        if (!Number.isFinite(XX)) return "0";
        if (Math.abs(XX) < 100) {
          const RX = XX < 0 ? "-" : "",
            CX = Math.abs(XX);
          return CX >= 10 ? `${RX}${CX.toFixed(1).replace(/\.0$/,"")}` : `${RX}${CX.toFixed(2).replace(/\.?0+$/,"")}`
        }
        RX = BigInt(Math.floor(XX))
      } else RX = XX;
      const aX = RX < 0n ? -RX : RX,
        nX = RX < 0n ? "-" : "",
        AX = aX.toString();
      if (AX.length <= CX) return `${nX}${AX}`;
      const oX = 3 * Math.floor((AX.length - 1) / 3);
      if (oX < 3) return `${nX}${AX}`;
      if (oX > 3 * fX.length) {
        const XX = AX[0],
          RX = AX.slice(1, 3).replace(/0+$/, "");
        return `${nX}${RX?`${XX}.${RX}`:XX}e${AX.length-1}`
      }
      const {
        threshold: iX,
        suffix: LX
      } = fX[fX.length - oX / 3], cX = aX / iX, dX = Number(1000n * (aX % iX) / iX), hX = Number(cX) + dX / 1e3;
      let PX;
      return PX = hX >= 100 ? Math.floor(hX).toString() : hX >= 10 ? hX.toFixed(1).replace(/\.0$/, "") : hX.toFixed(2).replace(/\.?0+$/, ""), `${nX}${PX}${LX}`
    }
    const nX = fX.map((XX => {
      let {
        threshold: RX,
        suffix: CX
      } = XX;
      return {
        threshold: Number(RX),
        suffix: CX
      }
    })).filter((XX => {
      let {
        threshold: RX
      } = XX;
      return Number.isFinite(RX)
    }));

    function AX(XX) {
      const RX = Math.abs(XX),
        CX = XX < 0 ? "-" : "";
      for (const {
          threshold: fX,
          suffix: aX
        }
        of nX)
        if (RX >= fX) {
          const XX = RX / fX;
          if (XX >= 1e3) return `${CX}${RX.toExponential(2).replace("e+","e")}`;
          let nX;
          return nX = XX >= 100 ? Math.floor(XX).toString() : XX >= 10 ? XX.toFixed(1).replace(/\.0$/, "") : XX.toFixed(2).replace(/\.?0+$/, ""), `${CX}${nX}${aX}`
        } return `${CX}${RX}`
    }
  },
  35495: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => cX,
      g: () => hX,
      h: () => dX,
      i: () => AX,
      j: () => LX,
      m: () => iX
    });
    var fX = CX(395);
    const aX = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      nX = {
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

    function AX(XX) {
      var RX;
      return null !== (RX = nX[XX]) && void 0 !== RX ? RX : {
        translationKey: ""
      }
    }
    const oX = {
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

    function iX(XX) {
      return aX.includes(XX)
    }

    function LX(XX) {
      var RX;
      return !0 === (null === XX || void 0 === XX || null === (RX = XX.customAttributes) || void 0 === RX ? void 0 : RX.cannotEnchant)
    }

    function cX(XX, RX) {
      const {
        max: CX
      } = oX[XX].at(-1);
      return RX <= CX
    }

    function dX(XX) {
      const RX = Math.sin(XX / 80),
        CX = XX => {
          if (XX <= 0) return 0;
          if (XX > 1) return 1;
          let RX = 0;
          const CX = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let fX = 0; fX < CX.length; fX++) {
            RX += (fX % 2 === 0 ? 1 : -1) * CX[fX] * Math.pow(XX, 2 + fX) / (2 + fX)
          }
          return 72 * RX
        },
        fX = .3 - .78 * RX,
        aX = .5 - .78 * RX,
        nX = .6 - .7 * RX,
        AX = .8 - .6 * RX;
      let oX = CX(fX),
        iX = CX(aX) - oX,
        LX = CX(nX) - iX - oX,
        cX = CX(AX) - LX - iX - oX;
      fX < .041 && (iX /= 1 - oX, LX /= 1 - oX, cX /= 1 - oX, oX = 0), aX < .041 && (oX /= 1 - iX, LX /= 1 - iX, cX /= 1 - iX, iX = 0), nX < .041 && (oX /= 1 - LX, iX /= 1 - LX, cX /= 1 - LX, LX = 0), AX < .041 && (oX /= 1 - cX, iX /= 1 - cX, LX /= 1 - cX, cX = 0);
      return {
        commonProb: oX,
        uncommonProb: iX,
        rareProb: LX,
        epicProb: cX,
        legendaryProb: 1 - (cX + LX + iX + oX)
      }
    }

    function hX(XX, RX) {
      const {
        min: CX,
        max: aX
      } = oX[XX][RX], nX = fX.e.sampleUniformIntDistribution(CX, aX, "includeMax");
      return {
        ...dX(nX),
        level: nX
      }
    }
  },
  35465: () => {},
  35559: () => {},
  13880: XX => {
    XX.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAaUlEQVR4AWyOQQ6AIAwECwGNr/HkYzz4Hy9+WEkq01BDDCRDy3ZbGo9rU2c/V+1Bj9JOeW7RokaTBO0zpDxJXmYJKXjdohlwOqbWi4YaJFIgcYEIaGAT+JvHCDNQ8El9ziQz/BdzE00vAAAA//+cTXaSAAAABklEQVQDAHI9N5g1NM74AAAAAElFTkSuQmCC"
  },
  15040: XX => {
    XX.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAGBJREFUGJVNjjEOxEAIA+dW22Rpk2+nSndPZFtMewU6FBdIjJHx536+ABARUl7XCbjvyV9mJqX7BtY6RkS0t9bRc0op5ZuaGTAqtPZCpfG+AqSs8FFlulh7s6j7rh9d9wclFjd0V4Z2HAAAAABJRU5ErkJggg=="
  },
  16578: XX => {
    XX.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAbUlEQVR4nESOSwqAMAxEow0pive/gIcTBBdSsZh+NG20DlnkM8MLhnXuzHSnAwBaI8LIV2RXOiIkaGfMKfXGyByZparbyQZpGNUV/KaHGrWowZKVgSx8Qr8vzdXgAkYFCIn9mZP7E8pQ1Q9fzAMAAP//PTNTFgAAAAZJREFUAwAk1D9dXrbJngAAAABJRU5ErkJggg=="
  },
  17094: XX => {
    XX.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAE1JREFUGJVNjsEOwDAIQp/GZv3/j+xx5zVbsh0wZFxEImCsc88RRwHsB5OaI8SA636hjwosNXSUWuRTphxp5iahHX+pozQs+Yt0rU1SPg0CIfgDMgomAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);