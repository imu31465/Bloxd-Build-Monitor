export const id = 96;
export const ids = [96];
export const modules = {
  36250: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ke,
      i: () => ge,
      l: () => Ue,
      o: () => Ke
    });
    var Be = Pe(3726),
      fe = Pe(3731),
      Ee = Pe(1617),
      Ne = Pe(1355),
      Qe = Pe(1272),
      Fe = Pe(1456);

    function ge(ee, Me) {
      return null === ee ? null : {
        collected: new Set(ee.collected),
        ownedPacks: Me
      }
    }

    function Ue(ee, Me, Pe) {
      return null !== ee && !(0, Be.f)(fe.d, Me, Pe, ee.collected, ee.ownedPacks)
    }

    function Ke(ee, Me) {
      return Object.entries(Me).some((Me => {
        let [Pe, Be] = Me;
        return Ue(ee, Pe, Be)
      }))
    }

    function ke(ee) {
      let {
        locked: Me,
        children: Pe
      } = ee;
      return Me ? (0, Fe.jsx)(ie, {
        children: Pe
      }) : Pe
    }

    function ie(ee) {
      var Me;
      let {
        children: Pe
      } = ee;
      const {
        t: Be
      } = (0, Ne.A)(), {
        userContext: fe
      } = (0, Qe.c)(), ge = null !== (Me = fe.dailyDrop) && void 0 !== Me && Me.hidden ? Be("dailyDrop:lockedFromHidden") : Be("dailyDrop:lockedFrom");
      return (0, Fe.jsx)(Ee.g, {
        tooltipInner: (0, Fe.jsx)(Fe.Fragment, {
          children: ge
        }),
        children: Pe
      })
    }
  },
  35964: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      EverythingMenu: () => dk
    });
    var Be = Pe(59),
      fe = Pe(80),
      Ee = Pe(1251),
      Ne = Pe.n(Ee),
      Qe = Pe(1585),
      Fe = Pe(1355),
      ge = Pe(2435),
      Ue = Pe(1702),
      Ke = Pe(1266),
      ke = Pe(1456);

    function ie(ee) {
      return !!ee.iconElement || !!ee.faIcon
    }

    function de(ee) {
      var Me;
      let {
        items: Pe,
        link: Be,
        onClick: fe,
        selectedItemId: Ee,
        className: de,
        padStartsOnTab: me = !0
      } = ee;
      const {
        t: Oe
      } = (0, Fe.A)(), Re = (0, Ke.i)(), ue = [];
      for (const Ne of Pe) {
        var Ze;
        const ee = ue[ue.length - 1];
        var Se;
        if (ee && ee.title === (null !== (Ze = Ne.section) && void 0 !== Ze ? Ze : null)) ee.items.push(Ne);
        else ue.push({
          title: null !== (Se = Ne.section) && void 0 !== Se ? Se : null,
          items: [Ne]
        })
      }
      const re = Re && Pe.every(ie);
      return (0, ke.jsxs)("div", {
        className: Ne()("MenuSideBarBody", de),
        "data-pad-tabs": "2",
        children: [ue.map(((ee, Me) => {
          var Pe;
          return (0, ke.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [ee.title && (0, ke.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: Oe(ee.title)
            }), ee.items.map((ee => {
              var Me;
              const Pe = ie(ee);
              return (0, ke.jsxs)("div", {
                "data-pad-tab": !0,
                "data-pad-selected": Ee === ee.id ? "true" : void 0,
                "data-pad-default-focus": me && Ee === ee.id || void 0,
                className: Ne()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: Ee === ee.id
                }),
                onClick: () => {
                  fe(ee.id)
                },
                children: [Pe && (0, ke.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (Me = ee.iconElement) && void 0 !== Me ? Me : (0, ke.jsx)(Qe.c, {
                    name: ee.faIcon
                  })
                }), (!Re || !Pe) && (0, ke.jsx)("div", {
                  children: Oe(ee.title)
                }), ee.redDot && (0, ke.jsx)(ge.d, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, ee.id)
            }))]
          }, null !== (Pe = ee.title) && void 0 !== Pe ? Pe : Me)
        })), Be && (0, ke.jsxs)("div", {
          ...(0, Ue.ab)(),
          "data-pad-destructive": null === (Me = Be.padDestructive) || void 0 === Me || Me || void 0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": re ? Oe(Be.title) : void 0,
          title: re ? Oe(Be.title) : void 0,
          onClick: Be.onClick,
          children: [(0, ke.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, ke.jsx)(Qe.c, {
              name: Be.faIcon
            })
          }), !re && (0, ke.jsx)("div", {
            children: Oe(Be.title)
          }), !re && (0, ke.jsx)(Qe.c, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var me = Pe(5555);

    function Oe(ee) {
      let {
        columnRef: Me,
        shown: Pe = !0,
        ...fe
      } = ee;
      const Ee = (0, Be.useRef)(null),
        {
          before: Fe,
          after: ge
        } = (0, me.b)(Ee, "y");
      return (0, Be.useLayoutEffect)((() => {
        const ee = Ee.current,
          Me = ee.querySelector(".ActiveMenuSideBarBodyTab");
        if (!Me || 0 === ee.clientHeight) return;
        const Pe = parseFloat(getComputedStyle(ee).scrollPaddingTop) || 0,
          Be = ee.getBoundingClientRect(),
          fe = Me.getBoundingClientRect();
        fe.top < Be.top + Pe ? ee.scrollTop -= Be.top + Pe - fe.top : fe.bottom > Be.bottom - Pe && (ee.scrollTop += fe.bottom - (Be.bottom - Pe))
      }), [fe.selectedItemId, Pe]), (0, ke.jsxs)("div", {
        ref: Me,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, ke.jsx)("div", {
          ref: Ee,
          className: Ne()("MenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: Fe,
            MenuSidebarScrollMoreBelow: ge
          }),
          children: (0, ke.jsx)(de, {
            ...fe
          })
        }), ge && (0, ke.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, ke.jsx)(Qe.c, {
            name: "angle-down"
          })
        })]
      })
    }
    var Re = Pe(3159),
      ue = Pe(1272),
      Ze = Pe(3529),
      Se = Pe(4539),
      re = Pe(105),
      Ie = Pe(2269),
      De = Pe(3401),
      be = Pe(3410),
      ve = Pe(1951),
      ne = Pe(1576),
      Ae = Pe(6159),
      ae = Pe(24),
      oe = Pe(35973);

    function we(ee) {
      let {
        setApplySettingsCallback: Me
      } = ee;
      const {
        clientEscMenuOptions: Pe
      } = (0, ae.o)(["clientEscMenuOptions"]), [fe, Ee] = (0, Be.useState)(!1), [Ne, Qe] = (0, Be.useState)(!1), [Fe, ge] = (0, Be.useState)(6400), [Ke, ie] = (0, Be.useState)(3600), [de, me] = (0, Be.useState)(!1), [Oe, Re] = (0, Be.useState)(!1);

      function ue(ee) {
        const Me = "screenshot" === ee ? Qe : Ee;
        Me(!0);
        const Pe = de ? "normals" : Oe ? "depth" : null;
        oe.devTools.downloadScene(ee, {
          width: Fe,
          height: Ke,
          colouring: Pe
        }).catch((ee => {
          console.error("Couldn't download the scene", ee)
        })).finally((() => {
          Me(!1)
        }))
      }
      return (0, ke.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, ke.jsx)(Ae.d, {
          label: "Disable Ambient Occlusion",
          checked: Pe.disableAmbientOcclusion,
          onClick: ee => {
            ae.d.setClientEscMenuOptions({
              disableAmbientOcclusion: ee
            }), Me((() => Ae.k))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), oe.devTools.supports("ambientLight") && (0, ke.jsx)(Ae.j, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: Pe.ambientLightIntensity,
          onChange: ee => {
            oe.devTools.setAmbientLightIntensity(ee).then((() => {
              ae.d.setClientEscMenuOptions({
                ambientLightIntensity: ee
              })
            })).catch((ee => {
              console.error("Couldn't set the ambient light", ee)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), oe.devTools.supports("weaponRaycasts") && (0, ke.jsx)(Ae.d, {
          label: "Show Weapon Raycasts",
          checked: Pe.showWeaponRaycasts,
          onClick: ee => {
            ae.d.setClientEscMenuOptions({
              showWeaponRaycasts: ee
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), oe.devTools.supports("sceneDownload") && (0, ke.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, ke.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, ke.jsx)(Ae.d, {
              label: "Apply normal-based coloring",
              checked: de,
              onClick: ee => {
                me(ee), ee && Re(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, ke.jsx)(Ae.d, {
              label: "Apply depth-based coloring",
              checked: Oe,
              onClick: ee => {
                Re(ee), ee && me(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, ke.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, ke.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, ke.jsx)(ve.d, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (ee, Me) => {
                  const Pe = parseInt(ee) || 6400;
                  ge(Pe)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: Fe.toString()
              }), (0, ke.jsx)("span", {
                children: "X"
              }), (0, ke.jsx)(ve.d, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (ee, Me) => {
                  const Pe = parseInt(ee) || 3600;
                  ie(Pe)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: Ke.toString()
              })]
            }), (0, ke.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, ke.jsxs)(Ue.h, {
                onClick: () => {
                  ue("screenshot")
                },
                disabled: Ne,
                children: [Ne && (0, ke.jsx)(ne.d, {}), "Download Screenshot"]
              }), (0, ke.jsxs)(Ue.h, {
                onClick: () => {
                  ue("glb")
                },
                disabled: fe,
                children: [fe && (0, ke.jsx)(ne.d, {}), "Download GLB"]
              })]
            })]
          }), (0, ke.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var Je = Pe(151),
      Xe = Pe(1276),
      le = Pe(5670),
      Ge = Pe(35986),
      Ve = Pe(4292),
      ye = Pe(1769),
      Le = Pe(1433),
      Ce = Pe(1405),
      We = Pe(2392),
      Ye = Pe(1754),
      Te = Pe(349),
      xe = Pe(638),
      He = Pe(3416),
      qe = Pe(3191);
    const ze = "store:retiredRankEnds";

    function pe(ee) {
      let {
        until: Me,
        className: Pe
      } = ee;
      const {
        t: Be,
        selectedLanguage: fe
      } = (0, Fe.A)(), Ee = new Date(Me).toLocaleDateString((0, Fe.j)(fe.code, ze), {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      return (0, ke.jsx)("span", {
        className: Pe,
        children: Be(ze, {
          date: Ee
        })
      })
    }
    var ce = Pe(4499),
      je = Pe(3168),
      se = Pe(4326),
      he = Pe(3174),
      te = Pe(1924),
      eM = Pe(4321);
    const MM = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function PM(ee, Me) {
      return null !== Me && void 0 !== Me ? Me : se.m[ee]
    }

    function BM(ee, Me) {
      let {
        store: Pe,
        managementUrl: Be
      } = ee;
      if (!(0, se.h)(Pe)) return null;
      return {
        store: Pe,
        url: Pe === Me || !(0, he.d)(Me) ? PM(Pe, Be) : null
      }
    }
    async function fM() {
      try {
        return function(ee) {
          const Me = new Map;
          for (const {
              store: Pe,
              status: Be,
              autoRenewStatus: fe,
              managementUrl: Ee
            }
            of Object.values(ee.subscriptions)) !(0, se.h)(Pe) || (0, se.l)(Be) || "willNotRenew" === fe || Me.has(Pe) || Me.set(Pe, PM(Pe, Ee));
          return Array.from(Me, (ee => {
            let [Me, Pe] = ee;
            return {
              store: Me,
              managementUrl: Pe
            }
          }))
        }(await (0, te.n)((0, eM.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (ee) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", ee), null
      }
    }
    var EM = Pe(4328),
      NM = Pe(228),
      QM = Pe(1907),
      FM = Pe(1415),
      gM = Pe(4346);

    function UM(ee, Me, Pe) {
      const Be = xe.s[(0, xe.l)(xe.s, Me)],
        fe = void 0 === Be ? void 0 : (0, NM.c)(ee.entitlements, Be.entitlementId);
      return void 0 === fe || null === fe.expiresAt || (0, se.f)(fe) <= Pe ? null : fe.willRenew && null === fe.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(fe.expiresAt, Pe)
      } : {
        renews: !1,
        at: (0, se.f)(fe)
      }
    }
    var KM = Pe(4315);
    const kM = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function iM(ee) {
      return ee instanceof EM.c && "storeUnavailable" === ee.code ? (console.warn("Billing: the store didn't take a subscription change:", ee), "store:subscriptionStoreUnavailable") : ee instanceof EM.c && "subscriptionActionUnavailable" === ee.code ? (console.warn("Billing: a subscription action billing no longer offers:", ee), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", ee), "store:subscriptionChangeFailed")
    }
    async function dM() {
      try {
        var ee;
        const {
          offering: Me
        } = await (0, eM.getBillingClient)().getOfferings((0, He.l)(xe.f.id).placementId);
        return null !== (ee = null === Me || void 0 === Me ? void 0 : Me.packages.find(KM.isPricedPackage)) && void 0 !== ee ? ee : null
      } catch (Me) {
        return console.warn("Billing: loading the rank plan's price failed:", Me), null
      }
    }

    function mM(ee) {
      const {
        userContext: Me
      } = (0, ue.c)(), {
        superRankInfo: Pe
      } = Me, fe = (0, je.usePurchasesAllowed)(), Ee = (0, Te.Dc)(Pe), Ne = ee && fe && (Ee || Me.ranksMayChange), [Qe, Fe] = (0, Be.useState)(null), [ge, Ue] = (0, Be.useState)(!1), [Ke, ke] = (0, Be.useState)(!1), [ie, de] = (0, Be.useState)(null);
      (0, Be.useEffect)((() => {
        if (!Ne) return;
        let ee = !1;
        const Pe = () => {
          Promise.all([(0, eM.getBillingClient)().getSubscriptions(), dM()]).then((Pe => {
            let [Be, fe] = Pe;
            ee || (Fe({
              for: Me,
              answer: Be,
              pkg: fe
            }), Ue(!1))
          }), (Me => {
            console.error("Billing: loading the player's subscriptions failed:", Me), ee || Ue(!0)
          }))
        };
        Pe();
        const Be = QM.c.addRefetchListener("billing", Pe);
        return () => {
          ee = !0, Be()
        }
      }), [Ne, Me]);
      const me = Ne && Ee && null !== Qe && Qe.for === Me ? function(ee, Me, Pe, Be) {
        var fe;
        const {
          customerInfo: Ee,
          actions: Ne
        } = ee, Qe = xe.s[(0, xe.l)(xe.s, Me)], Fe = void 0 === Qe ? void 0 : (0, NM.c)(Ee.entitlements, Qe.entitlementId), ge = UM(Ee, Me, Be);
        if (void 0 === Fe || null === ge) return null;
        const Ue = Object.entries(Ee.subscriptions).find((ee => {
          let [, Me] = ee;
          return Me.productId === Fe.productId && Me.store === Fe.store && !(0, se.l)(Me.status)
        }));
        if (void 0 === Ue) return null;
        const [Ke, ke] = Ue, ie = (0, je.getBillingStore)(), de = (null === Pe || void 0 === Pe ? void 0 : Pe.productId) === ke.productId && ke.store === ie;
        return {
          key: Ke,
          tierId: Me,
          info: ke,
          actions: null !== (fe = (0, NM.c)(Ne, Ke)) && void 0 !== fe ? fe : kM,
          date: ge,
          pkg: de ? Pe : null,
          storePage: BM(ke, ie)
        }
      }(Qe.answer, Pe.tier, Qe.pkg, Date.now()) : null;
      return {
        subscription: me,
        loadFailed: Ne && Ee && ge,
        busy: Ke,
        errorKey: ie,
        change: async function(ee) {
          if (null === me || Ke) return;
          ke(!0), de(null);
          const Pe = (0, eM.getBillingClient)();
          try {
            const Be = await ("cancel" === ee ? Pe.cancelSubscription(me.key) : Pe.resumeSubscription(me.key));
            Fe({
              for: Me,
              answer: Be,
              pkg: me.pkg
            }), (0, gM.h)()
          } catch (Be) {
            de(iM(Be))
          } finally {
            ke(!1)
          }
        },
        openManagePage: async function() {
          if (null === me || Ke) return;
          const ee = window.open("", "_blank");
          ke(!0), de(null);
          try {
            const Me = await (0, eM.getBillingClient)().subscriptionManagementUrl(me.key, FM.e.get().getCurrentLanguageCode());
            null === ee ? window.open(Me, "_blank", "noopener") : (ee.opener = null, ee.location.href = Me)
          } catch (Me) {
            null === ee || void 0 === ee || ee.close(), de(iM(Me))
          } finally {
            ke(!1)
          }
        }
      }
    }
    var OM = Pe(1605),
      RM = Pe(4375);

    function uM(ee, Me) {
      return new Date(ee).toLocaleDateString(Me, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function ZM(ee) {
      var Me;
      let {
        showing: Pe,
        className: Be
      } = ee;
      const {
        t: fe,
        selectedLanguage: Ee
      } = (0, Fe.A)(), {
        subscription: ge,
        loadFailed: Ke,
        busy: ie,
        errorKey: de,
        change: me,
        openManagePage: Oe
      } = mM(Pe);
      if (Ke) return (0, ke.jsx)("div", {
        className: Ne()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", Be),
        children: fe("store:subscriptionLoadFailed")
      });
      if (null === ge) return null;
      const {
        date: Re,
        info: ue,
        actions: Ze,
        pkg: Se,
        storePage: re
      } = ge, Ie = Re.renews ? "store:renewsOn" : "store:endsOn", De = uM(Re.at, (0, Fe.j)(Ee.code, Ie)), be = fe((0, He.l)(ge.tierId).nameKey), ve = null !== ue.billingIssueDetectedAt, ne = null === re ? null : fe("store:manageInStore", {
        store: MM[re.store]
      }), Ae = null !== (Me = null === re || void 0 === re ? void 0 : re.url) && void 0 !== Me ? Me : null;
      return (0, ke.jsxs)("div", {
        className: Ne()("RankSubscriptionManage", Be),
        children: [(0, ke.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [fe(Ie, {
            date: De
          }), Re.renews && null !== Se && (0, je.subscriptionsSold)() && (0, ke.jsxs)(ke.Fragment, {
            children: [" \xb7 ", fe("store:pricePerMonth", {
              price: (0, RM.d)(Se)
            })]
          })]
        }), ve && (0, ke.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, ke.jsx)(Qe.c, {
            name: "triangle-exclamation"
          }), " ", fe("store:paymentFailing", {
            rank: be
          })]
        }), null !== ne && null === Ae && (0, ke.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: ne
        }), (0, ke.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== Ae && (0, ke.jsx)(Ue.k, {
            onClick: () => {
              window.open(Ae, "_blank", "noopener")
            },
            children: ne
          }), Ze.manage && (0, ke.jsx)(Ue.k, {
            disabled: ie,
            onClick: () => {
              Oe()
            },
            children: fe(ve ? "store:updatePayment" : "payments:manageSubscription")
          }), Ze.resume && (0, ke.jsx)(Ue.h, {
            loading: ie,
            onClick: () => {
              me("resume")
            },
            children: fe("store:resumeSubscription")
          }), Ze.cancel && (0, ke.jsx)(Ue.K, {
            loading: ie,
            onClick: () => {
              (async function(ee, Me, Pe) {
                const Be = Date.now() >= ee.info.currentPeriodEnd;
                return !0 === await OM.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: Be ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: Me
                    },
                    subtitle: {
                      rank: Me,
                      date: Pe
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              })(ge, be, uM(ue.currentPeriodEnd, (0, Fe.j)(Ee.code, "store:cancelKeepsUntil"))).then((ee => {
                ee && me("cancel")
              }))
            },
            children: fe("store:cancelSubscription")
          })]
        }), null !== de && (0, ke.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: fe(de)
        })]
      })
    }
    var SM = Pe(3194),
      rM = Pe(3797);

    function IM(ee) {
      const {
        t: Me,
        selectedLanguage: Pe
      } = (0, Fe.A)(), {
        userContext: fe
      } = (0, ue.c)(), {
        superRankInfo: Ee
      } = fe, Ne = (0, je.usePurchasesAllowed)(), Qe = ee && ((0, Te.Dc)(Ee) || fe.ranksMayChange) && Ne, {
        accountId: ge,
        data: Ue
      } = (0, rM.f)(gM.e, Qe);
      if ((0, Be.useEffect)((() => {
          if (Qe) return gM.e.watchAccount(), QM.c.addRefetchListener("billing", ((ee, Me) => {
            "reconnected" === ee ? gM.e.refreshAfterReconnect(Me) : gM.e.refresh()
          }))
        }), [Qe]), !Qe || !(0, Te.Dc)(Ee) || null === Ue || ge !== fe.whamm) return null;
      const Ke = UM(Ue, Ee.tier, Date.now());
      if (null === Ke) return null;
      const ke = Ke.renews ? "store:renewsOn" : "store:endsOn",
        ie = (0, Fe.e)(Pe.code, ke, Ke.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        de = (0, je.getBillingStore)(),
        me = null !== de && (0, se.h)(de) ? function(ee, Me) {
          const Pe = Object.values(ee.subscriptions).find((ee => ee.store === Me && !(0, se.l)(ee.status)));
          return void 0 === Pe ? null : PM(Me, Pe.managementUrl)
        }(Ue, de) : null;
      return {
        text: Me(ke, {
          date: ie
        }),
        manageUrl: me
      }
    }
    var DM = Pe(1617),
      bM = Pe(1384),
      vM = Pe(35991),
      nM = Pe(1729),
      AM = Pe(5139),
      aM = Pe(3489);

    function oM(ee) {
      let {
        showing: Me
      } = ee;
      const {
        t: Pe
      } = (0, Fe.A)(), {
        data: Be,
        failed: fe
      } = (0, rM.f)(AM.h, Me);
      return 0 === (null === Be || void 0 === Be ? void 0 : Be.length) || null === Be && !fe ? null : (0, ke.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, ke.jsx)("div", {
          className: "AccountSettingsLabel",
          children: Pe("paymentHistory:title")
        }), null === Be && fe && (0, ke.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: Pe("paymentHistory:loadFailed")
        }), null !== Be && (0, ke.jsx)("ul", {
          className: "PaymentHistoryList",
          children: Be.map((ee => (0, ke.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, ke.jsx)(aM.c, {
              entry: ee
            }), (0, ke.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, ke.jsx)("div", {
                children: (0, aM.h)(Pe, ee)
              }), (0, ke.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(ee.at).toLocaleDateString(), "number" === typeof ee.orderId && ` \xb7 ${Pe("paymentHistory:order",{orderId:ee.orderId})}`]
              })]
            })]
          }, (0, AM.e)(ee))))
        })]
      })
    }
    var wM = Pe(2499);

    function JM() {
      (0, wM.e)({
        titleKey: "payments:logInToRestore"
      })
    }

    function XM(ee) {
      let {
        status: Me
      } = ee;
      switch (Me) {
        case "restored":
          return (0, gM.h)(), {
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

    function lM() {
      const ee = (0, eM.usePageBillingClient)(),
        {
          userContext: Me
        } = (0, ue.c)(),
        [Pe, fe] = (0, Be.useState)(!1),
        [Ee, Ne] = (0, Be.useState)(null);
      return {
        restoring: Pe,
        notice: Ee,
        restore: () => {
          Me.isLoggedIn() ? (fe(!0), Ne(null), ee.restorePurchases().then(XM, (ee => ee instanceof EM.c && "loginRequired" === ee.code ? (JM(), null) : function(ee) {
            return ee instanceof EM.c && "storeBusy" === ee.code ? {
              key: "payments:storeBusy",
              failed: !0
            } : (console.error("Billing: restoring purchases failed:", ee), (0, gM.h)(), {
              key: "payments:restoreFailed",
              failed: !0
            })
          }(ee))).then(Ne).finally((() => {
            fe(!1)
          }))) : JM()
        }
      }
    }

    function GM(ee) {
      let {
        restoring: Me,
        notice: Pe,
        restore: fe
      } = ee;
      const {
        t: Ee
      } = (0, Fe.A)(), Qe = (0, je.usePurchasesAllowed)(), ge = (0, je.getBillingStore)(), Ke = (0, Be.useRef)(null);
      return (0, Be.useEffect)((() => {
        var ee;
        null === (ee = Ke.current) || void 0 === ee || ee.scrollIntoView({
          block: "nearest"
        })
      }), [Pe]), Qe && (0, he.d)(ge) ? (0, ke.jsxs)("div", {
        className: "AccountSettingsRestorePurchases",
        children: [(0, ke.jsx)(Ue.k, {
          className: "AccountSettingsRestorePurchasesButton",
          loading: Me,
          onClick: fe,
          children: Ee("payments:restorePurchases")
        }), null !== Pe && (0, ke.jsx)("div", {
          ref: Ke,
          className: Ne()("AccountSettingsRestorePurchasesNotice SmallTextBold", {
            AccountSettingsRestorePurchasesFailed: Pe.failed
          }),
          children: Ee(Pe.key)
        })]
      }) : null
    }
    var VM = Pe(2235),
      yM = Pe(1411),
      LM = Pe(1363),
      CM = Pe(1540),
      WM = Pe(340),
      YM = Pe(3661);
    const TM = {
      appStore: {
        name: MM.appStore,
        ...WM.nc.appStore
      },
      googlePlay: {
        name: MM.googlePlay,
        ...WM.nc.googlePlay
      },
      discord: {
        name: MM.discord,
        ...WM.nc.discord
      }
    };

    function xM(ee) {
      let {
        warning: Me,
        subscriptions: Pe
      } = ee;
      const {
        t: Be
      } = (0, Fe.A)();
      return null !== Pe && 0 === Pe.length ? (0, ke.jsx)(ke.Fragment, {
        children: Be(Me)
      }) : (0, ke.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [Be(Me), null === Pe && (0, ke.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: Be("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== Pe && (0, ke.jsxs)(ke.Fragment, {
          children: [(0, ke.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: Be("auth:deleteAccountStoreSubscriptions")
          }), (0, ke.jsx)(YM.e, {
            className: "DeleteAccountSubtitleLinks",
            links: Pe.map((ee => {
              let {
                store: Me,
                managementUrl: Pe
              } = ee;
              return {
                ...TM[Me],
                url: Pe
              }
            }))
          })]
        })]
      })
    }
    var HM = Pe(5702);

    function qM(ee) {
      let {
        showing: Me
      } = ee;
      const {
        userContext: Pe,
        isUserContextUpdating: fe
      } = (0, ue.c)(), {
        t: Ee
      } = (0, Fe.A)(), [Ne, Qe] = (0, Be.useState)(!1), [ge, Ke] = (0, Be.useState)(null), ie = (0, Be.useRef)(Me);
      (0, Be.useEffect)((() => (ie.current = Me, () => {
        ie.current = !1
      })), [Me]);
      const de = fe || Ne;
      return (0, ke.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, ke.jsxs)(Ue.K, {
          onClick: async function() {
            if (!Ne) {
              Qe(!0);
              try {
                const ee = await async function() {
                  const [ee, Me] = await Promise.all([(0, VM.c)(Pe.availableUserContextTypes) ? fM() : [], pM(Pe)]);
                  if (!ie.current) return yM.e.ok();
                  const Be = (0, Le.d)(Pe.getPlayerName(), !re.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await OM.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: Be
                        }
                      },
                      subtitle: (0, ke.jsx)(xM, {
                        warning: zM(Pe.isLoggedIn(), Me),
                        subscriptions: ee
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: Me ? Ee("auth:deleteAccountTypedConfirm", {
                        playerName: Be
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return yM.e.ok();
                  const fe = await (0, Xe.postJsonWithMetricsCookiesAndJsonResponse)(`${LM.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: ae.d.get("gameState")
                  }, {
                    retries: 3
                  }, Pe.getMetricsCookies());
                  if (fe.error) return yM.e.error(fe.error);
                  (0, Je.isDiscordClient)() && (await CM.h.discordActivity()).exit("User deleted their account");
                  return HM.b.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), (0, le.g)(Pe.whamm), yM.e.ok()
                }(), Me = ee.isError() ? ee.asError().message : null;
                Ke(Me)
              } catch (ee) {
                console.error("Failed to delete account:", ee), Ke(Ee("auth:genericDeleteAccountError"))
              }
              Qe(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: de,
          children: [de && (0, ke.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, ke.jsx)(ne.d, {})
          }), Ee("auth:deleteAccount")]
        }), ge && (0, ke.jsx)("div", {
          className: "DeleteAccountError",
          children: ge
        })]
      })
    }

    function zM(ee, Me) {
      return (0, Je.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : ee ? "auth:deleteAccountLossWarning" : Me ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function pM(ee) {
      try {
        const {
          accountCreatedAt: Me
        } = await (0, te.n)(Ye.e.getPlayerProfile(ee, {
          lowerCaseName: ee.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== Me && Date.now() - Me >= 7 * Te.e
      } catch (Me) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", Me), !0
      }
    }
    var cM = Pe(5057),
      jM = Pe(5071),
      sM = Pe(5067);

    function hM(ee) {
      let {
        showing: Me
      } = ee;
      const {
        t: Pe
      } = (0, Fe.A)(), {
        data: Be,
        failed: fe
      } = (0, rM.f)(cM.c, Me), Ee = null === Be ? null : (0, cM.f)(Be);
      return (0, ke.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, ke.jsx)("div", {
          className: "AccountSettingsLabel",
          children: Pe("settingsMenu:blockedAndIgnoredPlayers")
        }), null === Ee && !fe && (0, ke.jsx)(ne.d, {}), null === Ee && fe && (0, ke.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [Pe("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, ke.jsx)(Ue.h, {
            className: "SmallTextLight",
            onClick: () => {
              cM.c.refresh()
            },
            children: Pe("general:tryAgain")
          })]
        }), 0 === (null === Ee || void 0 === Ee ? void 0 : Ee.length) && (0, ke.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: Pe("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== Ee && Ee.length > 0 && (0, ke.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: Ee.map((ee => {
            let {
              name: Me,
              exclusion: Be
            } = ee;
            const fe = sM.d[Be];
            return (0, ke.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, ke.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: Me
              }), (0, ke.jsx)(Ue.k, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, jM.g)(fe, Me, {
                    chatMessage: null
                  })
                },
                children: Pe(sM.g[fe].text)
              })]
            }, Me)
          }))
        })]
      })
    }
    const tM = (0, Be.memo)((function(ee) {
      var Me, Pe;
      let {
        showing: fe,
        inGame: Ee
      } = ee;
      const {
        t: ge,
        selectedLanguage: Ke
      } = (0, Fe.A)(), {
        hideSocialLocationFrom: ie
      } = (0, ae.o)(["hideSocialLocationFrom"]), de = (0, je.usePurchasesAllowed)(), me = lM();
      (0, ce.h)();
      const Oe = (0, Re.c)(),
        {
          userContext: Ze,
          isUserContextUpdating: Se
        } = (0, ue.c)(),
        [Ie, De] = (0, Be.useState)(null !== (Me = Ze.getPlayerName()) && void 0 !== Me ? Me : ""),
        [be, oe] = (0, Be.useState)(null),
        we = (0, Te.jc)((0, Fe.j)(Ke.code, "general:timeLeft"), Ze.superRankInfo),
        ze = null === (Pe = IM(fe)) || void 0 === Pe ? void 0 : Pe.text,
        se = Date.now(),
        he = (0, qe.h)(se),
        te = (0, He.t)(se),
        eM = (0, qe.e)(se),
        MM = (0, He.l)(he.id),
        {
          purchasing: PM,
          outcome: BM,
          purchase: fM
        } = (0, Ve.c)(MM.welcomePath),
        EM = eM && (0, ke.jsxs)(Ue.o, {
          className: "AccountSettingsSuperRankProlong",
          onClick: () => {
            (0, SM.n)({
              mode: "gift",
              source: "accountSettings",
              openItem: "superRank"
            })
          },
          children: [(0, ke.jsx)(He.e, {}), ge(MM.giftKey)]
        }),
        NM = (0, He.i)(Ze.getPlayerRanks(), se),
        QM = (0, He.p)(Ze.superRankInfo, se),
        FM = he.id !== xe.w.id || (0, Te.Dc)(Ze.superRankInfo),
        gM = FM && !NM && (0, Te.Dc)(Ze.superRankInfo) ? Ze.superRankInfo : null,
        UM = we ? ge("general:timeLeft", {
          time: we
        }) : !(FM && de) && ze,
        [KM, kM] = (0, Be.useState)(!1),
        [iM, dM] = (0, Be.useState)(!1),
        mM = (0, Be.useRef)(null),
        OM = (0, Be.useRef)(null),
        RM = (0, We.g)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        uM = null === RM,
        rM = null !== RM && void 0 !== RM ? RM : [],
        AM = Ze !== Xe.NULL_USER_CONTEXT && !Ze.isLoggedIn(),
        aM = AM && 0 !== (null === RM || void 0 === RM ? void 0 : RM.length),
        [wM, JM] = (0, Be.useState)([]),
        [XM, VM] = (0, Be.useState)(!1),
        yM = Ze.playerHasRank("youtuber"),
        LM = (0, Be.useCallback)((() => Ye.e.getPlayerProfile(Ze, {
          lowerCaseName: Ze.getPlayerName().toLowerCase()
        }).then((ee => {
          JM(ee.socialLinks)
        })).catch((ee => {
          console.error("Failed to refresh social links", ee)
        }))), [Ze]);

      function CM(ee) {
        ee !== Ie && ((0, Le.m)(ee) ? (ee = (0, Le.p)(ee), oe(ge("homePage:nameCharacters"))) : oe(null), mM.current && (mM.current.value = ee), De(ee))
      }
      return (0, Be.useEffect)((() => (!0 === fe ? (clearInterval(OM.current), OM.current = setInterval(Oe, 1e3)) : clearInterval(OM.current), () => {
        clearInterval(OM.current)
      })), [fe, Oe]), (0, Be.useEffect)((() => {
        var ee;
        De(null !== (ee = Ze.getPlayerName()) && void 0 !== ee ? ee : "")
      }), [Ze]), (0, Be.useEffect)((() => {
        if (!fe || !yM || Se) return;
        let ee = !1;
        return VM(!0), JM([]), Ye.e.getPlayerProfile(Ze, {
          lowerCaseName: Ze.getPlayerName().toLowerCase()
        }).then((Me => {
          ee || JM(Me.socialLinks)
        })).catch((ee => {
          console.error("Failed to load social links", ee)
        })).finally((() => {
          ee || VM(!1)
        })), () => {
          ee = !0
        }
      }), [fe, yM, Se, Ze]), (0, ke.jsxs)("div", {
        className: Ne()("SettingsMenuRightInner AccountSettings", {
          AccountSettingsLocked: Ee
        }),
        children: [Ee && (0, ke.jsx)("div", {
          className: "AccountSettingsInGameWarning",
          children: ge("settingsMenu:accountSettingsInGameWarning")
        }), (0, ke.jsxs)("div", {
          className: "SettingBox SetAccountNameDiv SmallTextLight",
          children: [(0, ke.jsxs)("div", {
            className: "AccountSettingsLabel AccountSettingsNameLabel",
            children: [ge("homePage:discordNamePopupTitle"), (0, ke.jsxs)(ye.LinkPreserveSearch, {
              className: "AccountSettingsViewProfile",
              to: (0, Ce.g)({
                name: Ze.getPlayerName()
              }),
              onClick: () => {
                ae.d.set({
                  openEverythingMenuName: null
                })
              },
              children: [(0, ke.jsx)(Qe.c, {
                name: "arrow-up-right-from-square"
              }), " ", ge("profileCard:viewProfile")]
            })]
          }), (0, ke.jsxs)("div", {
            className: "EnterAccNameDivWrapper",
            "data-pad-initial-area": !0,
            children: [(0, ke.jsxs)("div", {
              className: "EnterAccNameInputRow",
              children: [re.featureFlags.canChangeName && (0, ke.jsx)(ve.d, {
                className: "EnterName",
                placeholderText: ge("homePage:enterName"),
                maxLength: Le.f,
                defaultValue: Ie,
                onValueChange: ee => {
                  CM(ee)
                },
                forcedText: KM || !re.featureFlags.canChangeName ? Ie : null,
                blurOnEnter: !0,
                domRef: mM
              }), (0, ke.jsx)(Ue.h, {
                className: "ChooseRandomNameButton",
                onClick: () => {
                  CM((0, Le.e)())
                },
                children: (0, ke.jsx)(Qe.c, {
                  name: "dice",
                  className: "ChooseRandomNameIcon"
                })
              }), !re.featureFlags.canChangeName && (0, ke.jsx)("div", {
                className: "EnterName NoInput",
                children: (0, Le.d)(Ie, !re.featureFlags.canSeeRealPlayerNames)
              })]
            }), (0, ke.jsx)(Ue.h, {
              className: "ChooseNameButton",
              disabled: KM || Ie === Ze.getPlayerName(),
              onClick: () => {
                Ie.length < Le.i ? oe(ge("homePage:changeNameMinLengthError", {
                  length: Le.i
                })) : Ie.length > Le.f ? oe(ge("homePage:changeNameMaxLengthError", {
                  length: Le.f
                })) : (kM(!0), oe(null), (0, Ge.g)(Ze, Ie).then((ee => {
                  kM(!1), "taken" === ee.outcome ? oe(ge("homePage:nameTaken")) : "refused" === ee.outcome ? oe(ee.message) : "failed" === ee.outcome && oe(ge((0, Ge.d)(ee.failure)))
                })))
              },
              children: ge("general:choose")
            })]
          }), be && (0, ke.jsx)("div", {
            className: "ChooseAccNameError",
            children: be
          })]
        }), (0, ke.jsx)(Ae.d, {
          label: (() => {
            if ((0, bM.p)(ie)) {
              const ee = (0, Fe.j)(Ke.code, "general:timeLeft"),
                Me = (0, Te.bb)(ee, Date.now(), ie + bM.o);
              return `${ge("settingsMenu:hideSocialLocation")} (${ge("general:timeLeft",{time:Me})})`
            }
            return ge("settingsMenu:hideSocialLocation")
          })(),
          onClick: () => {
            const ee = !(0, bM.p)(ie);
            (0, nM.reportAnalyticsClick)({
              id: "social.hide_location",
              value: ee ? "on" : "off"
            }), dM(!0), Ye.e.setHideSocialLocation(Ze, ee).then((() => {
              ae.d.set({
                hideSocialLocationFrom: ee ? Date.now() : null
              })
            })).finally((() => {
              dM(!1)
            }))
          },
          checked: (0, bM.p)(ie),
          disabled: iM
        }), yM && (0, ke.jsxs)("div", {
          className: "SettingBox AccountSettingsSocialLinks",
          children: [(0, ke.jsx)("div", {
            className: "AccountSettingsLabel",
            children: ge("settingsMenu:socialLinks")
          }), XM && (0, ke.jsx)(ne.d, {}), !XM && (0, ke.jsx)(vM.e, {
            socialLinks: wM,
            editable: !0,
            userContext: Ze,
            onLinksUpdated: LM
          })]
        }), (0, ke.jsxs)("div", {
          className: "SettingBox",
          children: [(0, ke.jsx)("div", {
            className: "AccountSettingsLabel",
            children: ge(aM ? "auth:loginOrSwitchAccount" : "auth:login")
          }), uM && (0, ke.jsx)(ne.d, {}), !uM && 0 === rM.length && (0, ke.jsx)("div", {
            className: "NoLoginOptions",
            children: ge("auth:noLoginOptions")
          }), !uM && rM.length > 0 && "crazygames" !== Je.siteUsed && (0, ke.jsx)("div", {
            className: "AccountSettingsLoginButtons",
            children: rM
          }), !uM && rM.length > 0 && "crazygames" === Je.siteUsed && (0, ke.jsxs)("div", {
            className: "AccountSettingsLoginButtons",
            children: [rM[0], rM.length > 1 && (0, ke.jsxs)(ke.Fragment, {
              children: [(0, ke.jsxs)("div", {
                className: "LegacyLoginOptionsHeader",
                children: [(0, ke.jsx)("span", {
                  className: "LegacyLoginOptionsTitle",
                  children: ge("auth:legacyLoginOptions")
                }), (0, ke.jsx)(DM.d, {
                  className: "LegacyLoginOptionsInfoIcon",
                  hoverInfo: ge("auth:legacyLoginOptionsInfo")
                })]
              }), (0, ke.jsx)("div", {
                className: "LegacyAccountSettingsLoginButtons",
                children: rM.slice(1)
              })]
            })]
          }), re.featureFlags.useLogin && (null !== Ze.loggedInInfo || Ze.isLoggedIn()) && (0, ke.jsxs)(ke.Fragment, {
            children: [(0, ke.jsx)("div", {
              className: "AccountSettingsLoginDivider"
            }), (0, ke.jsxs)(Ue.K, {
              onClick: () => {
                (0, le.g)(Ze.whamm)
              },
              analyticsClick: {
                id: "auth.sign_out",
                value: Ze.type
              },
              className: "AccountSettingsSignedInButton",
              children: [(0, ke.jsx)(Qe.c, {
                name: "right-from-bracket"
              }), ge("auth:signOut")]
            })]
          })]
        }), null !== gM && (0, ke.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, ke.jsx)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: (0, ke.jsx)(He.d, {
              tierId: gM.tier
            })
          }), (0, ke.jsx)(ZM, {
            showing: fe
          })]
        }), !NM && de && (0, ke.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, ke.jsx)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: (0, ke.jsx)(He.d, {
              tierId: he.id
            })
          }), null !== QM && (0, ke.jsx)(pe, {
            className: "AccountSettingsSuperRankRetired SmallTextBold",
            until: QM
          }), (0, ke.jsxs)("div", {
            className: "AccountSettingsSuperRankProlongContainer",
            children: [(0, ke.jsxs)(Ue.o, {
              className: "AccountSettingsSuperRankProlong",
              onClick: () => {
                (0, SM.n)({
                  mode: "self",
                  source: "accountSettings",
                  openItem: "superRank"
                })
              },
              children: [(0, ke.jsx)(He.e, {}), ge(null !== QM ? "store:upgradeToHyperRank" : MM.getKey)]
            }), EM]
          }), (0, ke.jsx)(GM, {
            ...me
          })]
        }), NM && (0, ke.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, ke.jsxs)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: [(0, ke.jsx)(He.d, {
              tierId: he.id
            }), UM && (0, ke.jsxs)("div", {
              className: "AccountSettingsSuperRankTimeLeft",
              children: ["(", UM, ")"]
            })]
          }), FM && (0, ke.jsx)(ZM, {
            showing: fe
          }), de && eM && (0, ke.jsxs)("div", {
            className: "AccountSettingsSuperRankProlongContainer",
            children: [!(0, Te.Dc)(Ze.superRankInfo) && (0, ke.jsxs)(Ue.o, {
              className: "AccountSettingsSuperRankProlong",
              loading: PM,
              onClick: () => {
                fM(te.id, null)
              },
              children: [(0, ke.jsx)(He.e, {}), ge("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
                days: te.product.days,
                price: te.price
              })]
            }), EM]
          }), BM && (0, ke.jsx)("div", {
            className: "AccountSettingsSuperRankProlongError SmallTextBold",
            children: ge(BM.translationKey)
          }), (0, ke.jsx)(GM, {
            ...me
          })]
        }), (0, ke.jsx)(oM, {
          showing: fe
        }), re.featureFlags.useSocialFeatures && (0, ke.jsx)(hM, {
          showing: fe
        }), (0, ke.jsxs)("div", {
          className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
          children: [(0, ke.jsxs)("div", {
            className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
            children: [(0, ke.jsx)("div", {
              className: "AccountSettingsDeleteAccountButtonTitle",
              children: ge(eP(AM, aM))
            }), (0, Je.isDiscordClient)() && (0, ke.jsx)("div", {
              className: "AccountSettingsDeleteAccountButtonTitle",
              children: ge("auth:discordActivityKickWarning")
            }), (0, ke.jsx)(qM, {
              showing: fe
            })]
          }), (0, ke.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: ge(AM ? "auth:deleteGuestAccountWarning" : "auth:deleteAccountLossWarning")
          })]
        })]
      })
    }));

    function eP(ee, Me) {
      return ee ? Me ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountWarning" : "auth:deleteAccountButtonTitle"
    }
    var MP = Pe(35996),
      PP = Pe(4564),
      BP = Pe(1692),
      fP = Pe(2306),
      EP = Pe(10346),
      NP = Pe(36005);

    function QP() {
      const {
        t: ee
      } = (0, Fe.A)();
      return (0, fP.h)("localPlayerAlive") ? (0, ke.jsx)(EP.b, {
        icon: "camera-alt",
        title: ee("screenshotMode:title"),
        sub: ee("screenshotMode:entrySub"),
        onClick: NP.c
      }) : null
    }
    var FP = Pe(36021);
    const gP = (0, Be.memo)((function(ee) {
        let {
          inGame: Me
        } = ee;
        const {
          t: Pe,
          selectedLanguage: Be
        } = (0, Fe.A)(), {
          clientEscMenuOptions: fe,
          showDebugOverlay: Ee,
          isTouchScreen: Ne
        } = (0, ae.o)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), Qe = (0, Ze.k)("hideCoordinates");
        let ge = "settingsMenu:showCoordinates",
          Ue = "settingsMenu:showChunkCoordinates";

        function Ke(ee) {
          const Me = new Intl.DisplayNames([ee], {
            type: "language"
          }).of(ee);
          return Me.charAt(0).toUpperCase() + Me.slice(1)
        }
        return Qe && (ge = "settingsMenu:showCoordinatesHidden", Ue = "settingsMenu:showChunkCoordinatesHidden"), (0, ke.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [Me && re.featureFlags.canUseInviteLinks && (0, ke.jsxs)("div", {
            className: "SettingBox",
            children: [(0, ke.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: Pe("settingsMenu:inviteLink")
            }), (0, ke.jsx)(MP.g, {})]
          }), (0, ke.jsxs)("div", {
            className: "SettingBox",
            children: [(0, ke.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: Pe("settingsMenu:language")
            }), (0, ke.jsx)(PP.c, {
              options: Object.entries(Fe.g).map((ee => {
                let [Me, Pe] = ee;
                return {
                  label: (0, ke.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, ke.jsx)("img", {
                      src: Pe.flagImg,
                      alt: "flag"
                    }), (0, ke.jsxs)("span", {
                      children: [Ke(Me), " ", (0, ke.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", Me, ")"]
                      })]
                    })]
                  }),
                  value: Me
                }
              })),
              value: Be.code,
              onChange: ee => {
                FM.e.get().setCurrentLanguage(ee.value)
              }
            })]
          }), Me && Ne && (0, FP.b)() && (0, ke.jsx)(QP, {}), !(0, re.isMobileApp)() && (0, BP.i)() && re.featureFlags.useForceRotateForceFullscreenOverlay && (0, ke.jsx)(Ae.d, {
            label: Pe("settingsMenu:disableFullscreenMode"),
            checked: fe.disableFullscreen,
            onClick: ee => {
              ae.d.setClientEscMenuOptions({
                disableFullscreen: ee
              })
            }
          }), (0, ke.jsx)(Ae.d, {
            label: Pe(ge),
            checked: fe.showCoordinates,
            onClick: ee => {
              ae.d.setClientEscMenuOptions({
                showCoordinates: ee
              })
            },
            disabled: Qe
          }), (0, ke.jsx)(Ae.d, {
            label: Pe(Ue),
            checked: fe.showChunkCoordinates,
            onClick: ee => {
              ae.d.setClientEscMenuOptions({
                showChunkCoordinates: ee
              })
            },
            disabled: Qe
          }), (0, ke.jsx)(Ae.d, {
            label: Pe("settingsMenu:showFps"),
            checked: fe.showFPS,
            onClick: ee => {
              ae.d.setClientEscMenuOptions({
                showFPS: ee
              })
            }
          }), (0, ke.jsx)(Ae.d, {
            label: Pe("settingsMenu:disableBunnyHopping"),
            checked: fe.disableBunnyHopping,
            onClick: ee => {
              ae.d.setClientEscMenuOptions({
                disableBunnyHopping: ee
              })
            }
          }), (0, CM.y)() && (0, ke.jsx)(Ae.d, {
            label: Pe("settingsMenu:showChat"),
            checked: fe.showChat,
            onClick: ee => {
              ae.d.setClientEscMenuOptions({
                showChat: ee
              })
            }
          }), (0, ke.jsx)(Ae.d, {
            label: Pe("settingsMenu:showDebugOverlay"),
            checked: Ee,
            onClick: ee => {
              ae.d.set({
                showDebugOverlay: ee
              })
            }
          }), re.featureFlags.useSocialFeatures && (0, ke.jsx)(Ae.d, {
            label: Pe("settingsMenu:showFriendOnlineToasts"),
            checked: fe.showFriendOnlineToasts,
            onClick: ee => {
              ae.d.setClientEscMenuOptions({
                showFriendOnlineToasts: ee
              })
            }
          }), (0, ke.jsx)(Ae.d, {
            label: Pe("settingsMenu:showNewItemIndicator"),
            checked: fe.showNewItemIndicator,
            onClick: ee => {
              ae.d.setClientEscMenuOptions({
                showNewItemIndicator: ee
              })
            }
          }), (0, ke.jsx)(Ae.d, {
            label: Pe("settingsMenu:showTeamSymbols"),
            checked: fe.showTeamSymbols,
            onClick: ee => {
              ae.d.setClientEscMenuOptions({
                showTeamSymbols: ee
              })
            },
            circleInfoText: Pe("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      UP = (0, Be.memo)((function() {
        const {
          t: ee
        } = (0, Fe.A)(), {
          soundVolume: Me,
          musicVolume: Pe,
          clientEscMenuOptions: Be
        } = (0, ae.o)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, ke.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, ke.jsx)(Ae.j, {
            name: ee("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Pe,
            onChange: ee => {
              ae.d.set({
                musicVolume: Math.round(100 * ee) / 100
              })
            },
            format: ee => ee.toFixed(2)
          }), (0, ke.jsx)(Ae.j, {
            name: ee("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Me,
            onChange: ee => {
              ae.d.set({
                soundVolume: Math.round(100 * ee) / 100
              })
            },
            format: ee => ee.toFixed(2)
          }), (0, ke.jsx)(Ae.d, {
            label: ee("settingsMenu:showSoundDirections"),
            checked: Be.showSoundDirections,
            onClick: ee => {
              ae.d.setClientEscMenuOptions({
                showSoundDirections: ee
              })
            },
            circleInfoText: ee("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var KP = Pe(833),
      kP = Pe(1697),
      iP = Pe(3487),
      dP = Pe(3474),
      mP = Pe(4956);
    const OP = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function RP() {
      const {
        t: ee
      } = (0, Fe.A)(), Me = (0, mP.b)(), {
        mobilePushNotificationsCanAsk: Pe
      } = (0, ae.o)(["mobilePushNotificationsCanAsk"]), [fe, Ee] = (0, Be.useState)(null), [Ne, Qe] = (0, Be.useState)(!1), [ge, Ke] = (0, Be.useState)(null), [ie, de] = (0, Be.useState)(!1), me = (0, Be.useCallback)((() => {
        (0, iP.d)().then((ee => {
          Me.current && (Ee(ee), Qe(!1))
        })).catch((ee => {
          console.error("Failed to load push notification targets:", ee), Me.current && Qe(!0)
        }))
      }), [Me]), Oe = (0, Be.useCallback)((() => {
        (0, dP.f)().then((ee => {
          Me.current && Ke((() => ee))
        }))
      }), [Me]);
      (0, Be.useEffect)((() => {
        me()
      }), [me]), (0, Be.useEffect)((() => {
        Oe()
      }), [Oe, Pe]), (0, kP.h)(iP.h, me);
      const Re = null === fe ? [] : Object.keys(OP).filter((ee => fe[ee] > 0));
      return (0, ke.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, ke.jsx)("div", {
          className: "SliderText",
          children: ee("notificationSettings:pushNotifications")
        }), null === fe && Ne && (0, ke.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: ee("notificationSettings:pushTargetsLoadFailed")
        }), null !== fe && 0 === Re.length && (0, ke.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: ee("notificationSettings:pushTargetsNone")
        }), Re.length > 0 && (0, ke.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: Re.map((Me => {
            var Pe;
            return (0, ke.jsx)("li", {
              children: ee(OP[Me], {
                count: null !== (Pe = null === fe || void 0 === fe ? void 0 : fe[Me]) && void 0 !== Pe ? Pe : 0
              })
            }, Me)
          }))
        }), null !== ge && (0, ke.jsx)(Ue.h, {
          className: "PushNotificationSettingsButton",
          loading: ie,
          onClick: () => {
            de(!0), ge().catch((ee => {
              console.error("Failed to turn on push notifications:", ee)
            })).finally((() => {
              Me.current && (de(!1), Oe())
            }))
          },
          children: ee("notificationSettings:pushTurnOn")
        })]
      })
    }
    var uP = Pe(3721),
      ZP = Pe(3460),
      SP = Pe(2193),
      rP = Pe(36);
    async function IP() {
      return "dailyDropReminderAsked_" + (await Xe.userContextManager.getCurrentUserContext()).whamm
    }

    function DP(ee) {
      return async function(ee) {
        if (ee.remindersOn || (0, ae.f)(ae.d.get("gameState"))) return null;
        const Me = await IP();
        if (null !== rP.k.getItem(Me)) return null;
        const [Pe, Be] = await Promise.all([(0, dP.f)().catch((ee => (console.error("Couldn't tell whether this device can take push notifications:", ee), null))), bP()]);
        if (null === Pe && !Be) return null;
        if (null !== Pe && ((0, ZP.d)() || (0, dP.i)())) return null;
        return {
          askedKey: Me,
          requester: Pe
        }
      }(ee).catch((ee => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", ee), null)))
    }

    function bP() {
      return (0, iP.d)().then((ee => ee.app + ee.browser + ee.msnPlay > 0), (ee => (console.error("Couldn't tell where push notifications reach this account:", ee), !0)))
    }
    async function vP(ee) {
      const Me = (0, uP.u)({
          remindersOn: !0
        }),
        Pe = null === ee ? Promise.resolve() : ee(),
        [Be, fe] = await Promise.allSettled([Me, Pe]);
      "rejected" === Be.status && console.error("Failed to turn on Lucky Skin Block reminders:", Be.reason), "rejected" === fe.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", fe.reason), "rejected" !== Be.status && "rejected" !== fe.status || SP.h.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const nP = {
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
      AP = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function aP(ee) {
      let {
        setting: Me,
        value: Pe
      } = ee;
      const {
        t: fe
      } = (0, Fe.A)(), Ee = (0, mP.b)(), [Qe, ge] = (0, Be.useState)(null), [Ue, Ke] = (0, Be.useState)(!1), [ie, de] = (0, Be.useState)(null);
      return (0, Be.useEffect)((() => {
        "remindersOn" === Me && (0, dP.f)().then((ee => {
          Ee.current && de((() => ee))
        }), (ee => {
          console.error("Couldn't tell whether this device can take push notifications:", ee)
        }))
      }), [Me, Ee]), (0, ke.jsx)(Ae.d, {
        className: Ne()({
          DailyDropSettingFailed: Ue
        }),
        label: fe(AP[Me].label),
        checked: null !== Qe && void 0 !== Qe ? Qe : Pe,
        note: Ue ? fe("dailyDrop:settingFailed") : void 0,
        onClick: ee => {
          null === Qe && (ge(ee), Ke(!1), ee && null !== ie && ie().catch((ee => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", ee)
          })), (0, uP.s)("daily_drop.setting", `${AP[Me].reportAs}_${ee?"on":"off"}`), "remindersOn" === Me && IP().then((ee => {
            rP.k.setItem(ee, !0)
          }), (ee => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", ee)
          })), (0, uP.u)("hidden" === Me ? {
            hidden: ee
          } : {
            remindersOn: ee
          }).catch((ee => {
            console.error(`Failed to save the Lucky Skin Block's ${Me} setting:`, ee), Ee.current && Ke(!0)
          })).finally((() => {
            Ee.current && ge(null)
          })))
        }
      })
    }
    const oP = (0, Be.memo)((function() {
      const {
        t: ee
      } = (0, Fe.A)(), {
        clientEscMenuOptions: Me
      } = (0, ae.o)(["clientEscMenuOptions"]), {
        userContext: Pe
      } = (0, ue.c)(), Be = Pe.dailyDrop;
      return (0, ke.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [re.featureFlags.useSocialFeatures && (0, ke.jsx)(Ae.h, {
          label: ee("notificationSettings:friendRequests"),
          options: KP.d.map((Me => ({
            value: Me,
            label: ee(nP[Me].label)
          }))),
          value: Me.friendRequestNotifications,
          onChange: ee => {
            ae.d.setClientEscMenuOptions({
              friendRequestNotifications: ee
            })
          },
          circleInfoText: (0, ke.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: KP.d.map((Me => (0, ke.jsxs)("div", {
              children: [(0, ke.jsx)("b", {
                children: ee(nP[Me].label)
              }), ": ", ee(nP[Me].info)]
            }, Me)))
          })
        }), null !== Be && (0, ke.jsxs)(ke.Fragment, {
          children: [(0, ke.jsx)(aP, {
            setting: "remindersOn",
            value: Be.remindersOn
          }), (0, ke.jsx)(aP, {
            setting: "hidden",
            value: Be.hidden
          })]
        }), (0, ke.jsx)(RP, {})]
      })
    }));
    var wP = Pe(5495),
      JP = Pe(219),
      XP = Pe(333),
      lP = Pe(4074),
      GP = Pe(4067),
      VP = Pe(36023),
      yP = Pe(666),
      LP = Pe(26),
      CP = Pe(855),
      WP = Pe(873),
      YP = Pe(861);

    function TP() {
      const {
        t: ee
      } = (0, Fe.A)(), {
        clientEscMenuOptions: Me
      } = (0, ae.o)(["clientEscMenuOptions"]), Pe = (0, YP.p)(CP.x), fe = (0, Be.useRef)({
        landscape: !1,
        portrait: !1
      });
      fe.current.landscape ||= (0, WP.b)(), fe.current.portrait ||= (0, WP.e)();
      const Ee = function(ee, Me, Pe) {
        return ee ? Me ? ["portrait", "landscape"] : ["portrait"] : Pe ? ["landscape", "portrait"] : ["landscape"]
      }(Pe, fe.current.landscape, fe.current.portrait);
      return (0, ke.jsx)(ke.Fragment, {
        children: Ee.map((Pe => {
          const Be = function(ee) {
              return "portrait" === ee ? "cameraFOVPortrait" : "cameraFOV"
            }(Pe),
            fe = "portrait" === Pe || Ee.length > 1,
            Ne = ee("portrait" === Pe ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, ke.jsx)(Ae.j, {
            name: fe ? `${ee("settingsMenu:fieldOfView")} (${Ne})` : ee("settingsMenu:fieldOfView"),
            min: CP.h,
            max: CP.d,
            step: 1,
            initValue: Me[Be],
            onChange: ee => {
              ae.d.setClientEscMenuOptions("cameraFOVPortrait" === Be ? {
                cameraFOVPortrait: ee
              } : {
                cameraFOV: ee
              })
            }
          }, Pe)
        }))
      })
    }
    var xP = Pe(696),
      HP = Pe(5306);
    const qP = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function zP(ee) {
      return qP.has(ee) ? Ie.gameBridge.lookup("uD", null) : null
    }

    function pP(ee) {
      if (!(0, yP.M)(ae.d.get("clientEscMenuOptions")[ee])) return ae.d.get("clientEscMenuOptions")[ee];
      const Me = zP(ee);
      return null !== Me ? Me[qP.get(ee)] : rP.k.getItem(ee)
    }

    function cP(ee, Me) {
      if ("useTouchControls" === ee) return void(0, HP.c)(Me);
      ee in ae.d.get("clientEscMenuOptions") && ae.d.setClientEscMenuOptions({
        [ee]: Me
      });
      const Pe = zP(ee);
      null !== Pe && Ie.gameBridge.send("setChunkAddDistance", {
        ...Pe,
        [qP.get(ee)]: Me
      }), rP.k.setItem(ee, Me)
    }
    var jP = Pe(5406),
      sP = Pe(36029);

    function hP() {
      var ee;
      const {
        t: Me
      } = (0, Fe.A)(), {
        clientEscMenuOptions: Pe
      } = (0, ae.o)(["clientEscMenuOptions"]), [fe, Ee] = (0, Be.useState)(!1), [Ne, Qe] = (0, Be.useState)(!1), ge = () => {
        Ee((0, sP.v)()), Qe((0, jP.d)("pixelScale"))
      };
      let Ue;
      if ((0, Be.useEffect)((() => (ge(), (0, sP.F)(ge))), []), (0, kP.h)("appManagerUpdated|clientEscMenuOptions", ge), xP.E) {
        Ue = Pe.pixelSmoothing && (Ne || fe) ? (0, ke.jsx)(tP, {
          on: !Ne
        }) : null
      }
      return (0, ke.jsx)(Ae.j, {
        name: Me("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (ee = Pe.pixelScale) && void 0 !== ee ? ee : 1,
        onChange: ee => {
          const Me = ee !== ae.d.get("clientEscMenuOptions").pixelScale || (0, sP.r)();
          Me && (0, jP.g)("pixelScale"), ae.d.setClientEscMenuOptions({
            pixelScale: ee
          }), Me && (0, sP.c)()
        },
        circleInfoText: Me("settingsMenu:pixelScaleInfo"),
        note: fe ? Me("settingsMenu:pixelScaleLowered") : void 0,
        format: ee => `${ee}x`,
        labelAction: Ue
      })
    }

    function tP(ee) {
      let {
        on: Me
      } = ee;
      const {
        t: Pe
      } = (0, Fe.A)();
      return (0, ke.jsx)(Ue.S, {
        ariaLabel: Pe("settingsMenu:pixelScaleAutoLabel"),
        active: Me,
        pressed: Me,
        onClick: () => {
          Me ? (0, jP.g)("pixelScale") : ((0, jP.c)("pixelScale"), ae.d.setClientEscMenuOptions({
            pixelScale: (0, re.getDeviceDefaultPixelScale)()
          })), (0, sP.c)()
        },
        children: Pe("settingsMenu:pixelScaleAuto")
      })
    }
    var eB = Pe(36044),
      MB = Pe(5486),
      PB = Pe(36053);

    function BB(ee) {
      let {
        hitFreeze: Me,
        hitFreezeFull: Pe
      } = ee;
      return Me ? Pe ? "full" : "light" : "off"
    }

    function fB(ee) {
      var Me, fe, Ee;
      let {
        minChunkAddDist: Qe,
        getValue: ge,
        onChange: Ue,
        setApplySettingsCallback: Ke
      } = ee;
      const {
        t: ie
      } = (0, Fe.A)(), {
        clientEscMenuOptions: de
      } = (0, ae.o)(["clientEscMenuOptions", "showDistantNametags"]), me = (0, Be.useRef)(ge("showFog")), Oe = (0, Be.useRef)(de.antiAliasing), Re = (0, Be.useRef)(de.useWebGpu), [ue, Se] = (0, Be.useState)(null), [Ie, De] = (0, Be.useState)(!1), [be, ve] = (0, Be.useState)((() => (0, GP.d)(re.featureFlags.settings.canUseShaderPacks))), [ne] = (0, Be.useState)((() => ae.d.isWebGpuDefaultOff())), [we] = (0, Be.useState)(XP.k), [Je] = (0, Be.useState)((() => !0 === rP.k.getItem(WM.Bc))), [Xe] = (0, Be.useState)((() => ae.d.isWebGpuOnStored()));
      (0, Be.useEffect)((() => {
        let ee = !1;
        return (0, re.hasUsableWebGpuAdapter)().then((async Me => {
          const Pe = Je || Xe,
            Be = !Me && xP.E && await (0, PB.g)(Pe);
          ee || (Se(Me || Be), De(Be))
        })), (0, GP.i)(re.featureFlags.settings.canUseShaderPacks) && (0, lP.g)().then((async Me => {
          const Be = null !== Me && await async function(ee) {
            const [{
              isShaderPackActive: Me
            }, {
              loadPageShaderPackCompiler: Be
            }] = await Promise.all([Pe.e(163).then((() => Pe(7861))), Promise.all([Pe.e(95), Pe.e(158)]).then((() => Pe(7827)))]);
            return Me(ee, await Be())
          }(Me);
          ee || ve(Be)
        })), () => {
          ee = !0
        }
      }), [Je, Xe]);
      const le = (!(be && !Je) || !Ie) && ue,
        Ge = function(ee, Me, Pe, Be, fe) {
          return (0, VP.c)(Pe, Be) && !0 === Me ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== Me ? "settingsMenu:newWebGpu" : fe ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: ee && !1 !== Me,
            disabled: !0 !== Me
          }
        }(de.useWebGpu, le, be, ne, we),
        Ve = (de.useWebGpu || (0, VP.c)(be, ne)) && be && !0 === le,
        ye = (0, Ze.k)("lightingOverride"),
        Le = !(0, yP.M)(ye);
      let Ce = "settingsMenu:enableLighting";
      Le && (Ce = ye ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const We = ee => {
          var Me, Pe, Be;
          const fe = null !== (Me = ee.showFog) && void 0 !== Me ? Me : ge("showFog"),
            Ee = null !== (Pe = ee.antiAliasing) && void 0 !== Pe ? Pe : de.antiAliasing,
            Ne = null !== (Be = ee.useWebGpu) && void 0 !== Be ? Be : de.useWebGpu,
            Qe = !xP.E && fe !== me.current || Ee !== Oe.current || Ne !== Re.current;
          Ke(Qe ? () => Ae.k : null)
        },
        Ye = (0, Ze.k)("fogChunkDistanceOverride"),
        Te = (0, Ze.k)("fogBlockDistanceOverride"),
        xe = !(0, yP.M)(Ye) || !(0, yP.M)(Te),
        He = xe ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [qe, ze] = (0, wP.e)(Qe),
        [pe, ce] = (0, MB.j)(Qe),
        je = ie("settingsMenu:chunkLoadDistanceDeviceLimit"),
        se = pe < qe,
        he = Math.min(null !== (Me = ge("chunkHorizAddDist")) && void 0 !== Me ? Me : Qe[0], pe),
        te = !xe && function(ee, Me) {
          return !0 === ee.showFog && ee.fogChunkDistance > Me
        }(de, he);
      return (0, ke.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, ke.jsx)(Ae.j, {
          name: ie("settingsMenu:horizontalChunkLoadDistance"),
          min: Qe[0],
          max: qe,
          selectableMax: pe,
          cappedNote: je,
          step: 1,
          initValue: he,
          onChange: ee => {
            !0 === ge("showFog") && ee < ge("fogChunkDistance") && Ue("fogChunkDistance", ee), Ue("chunkHorizAddDist", ee), LP.i.cU("updatedChunkLoadDist")
          },
          circleInfoText: ie("settingsMenu:chunkLoadDistanceInfo")
        }), (0, ke.jsx)(Ae.j, {
          name: ie("settingsMenu:verticalChunkLoadDistance"),
          min: Qe[1],
          max: ze,
          selectableMax: ce,
          cappedNote: se ? void 0 : je,
          step: 1,
          initValue: Math.min(null !== (fe = ge("chunkVertAddDist")) && void 0 !== fe ? fe : Qe[1], ce),
          onChange: ee => {
            Ue("chunkVertAddDist", ee), LP.i.cU("updatedChunkLoadDist")
          },
          circleInfoText: ie("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, ke.jsx)(Ae.d, {
          label: ie("settingsMenu:chunkFadeIn"),
          checked: de.chunkFadeIn,
          onClick: ee => {
            ae.d.setClientEscMenuOptions({
              chunkFadeIn: ee
            })
          },
          circleInfoText: ie("settingsMenu:chunkFadeInInfo")
        }), oe.devTools.supports("chunkBorders") && (0, ke.jsx)(Ae.d, {
          label: ie("settingsMenu:showChunkBorders"),
          checked: de.showChunkBorders,
          onClick: ee => {
            ae.d.setClientEscMenuOptions({
              showChunkBorders: ee
            })
          },
          circleInfoText: ie("settingsMenu:showChunkBordersInfo")
        }), (0, ke.jsx)(Ae.d, {
          label: ie(Ce),
          checked: de.enableLighting,
          onClick: ee => {
            ae.d.setClientEscMenuOptions({
              enableLighting: ee
            })
          },
          disabled: Le
        }), (0, ke.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, ke.jsx)(Ae.d, {
            label: ie(He),
            checked: de.showFog,
            onClick: ee => {
              We({
                showFog: ee
              }), ae.d.setClientEscMenuOptions({
                showFog: ee
              })
            },
            disabled: xe,
            className: Ne()({
              SettingBoxWarning: te
            })
          }), (0, ke.jsx)(Ae.j, {
            name: ie("settingsMenu:fogChunkDistance"),
            min: Qe[0],
            max: JP.e.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (Ee = de.fogChunkDistance) && void 0 !== Ee ? Ee : Qe[0],
            onChange: ee => {
              ae.d.setClientEscMenuOptions({
                fogChunkDistance: ee
              }), LP.i.cU("fogChunkDistanceChanged", ee)
            },
            circleInfoText: ie("settingsMenu:fogChunkDistanceInfo"),
            disabled: xe || !1 === ge("showFog"),
            className: Ne()({
              SettingBoxWarning: te
            })
          }), te && (0, ke.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: ie("settingsMenu:fogChunkDistanceInfo")
          })]
        }), !xP.E && (0, ke.jsx)(Ae.d, {
          label: ie(Ve ? "settingsMenu:disableBlockTextureAtlasUnavailableWithShaderPack" : "settingsMenu:disableBlockTextureAtlas"),
          checked: !Ve && de.disableTexAtlas,
          onClick: ee => {
            ae.d.setClientEscMenuOptions({
              disableTexAtlas: ee
            })
          },
          circleInfoText: ie("settingsMenu:disableBlockTextureAtlasInfo"),
          disabled: Ve
        }), (0, ke.jsx)(TP, {}), (0, ke.jsx)(Ae.d, {
          label: ie("settingsMenu:disableViewBobbing"),
          checked: de.disableBobbing,
          onClick: ee => {
            ae.d.setClientEscMenuOptions({
              disableBobbing: ee
            })
          },
          circleInfoText: ie("settingsMenu:disableViewBobbingInfo")
        }), xP.E && (0, ke.jsx)(Ae.h, {
          label: ie("settingsMenu:hitFreeze"),
          options: [{
            value: "off",
            label: ie("general:off")
          }, {
            value: "light",
            label: ie("settingsMenu:hitFreezeLight")
          }, {
            value: "full",
            label: ie("settingsMenu:hitFreezeFull")
          }],
          value: BB(de),
          onChange: ee => {
            ae.d.setClientEscMenuOptions({
              hitFreeze: "off" !== ee,
              hitFreezeFull: "full" === ee
            })
          },
          circleInfoText: ie("settingsMenu:hitFreezeInfo")
        }), (0, ke.jsx)(Ae.d, {
          label: ie("settingsMenu:antiAliasing"),
          checked: de.antiAliasing,
          onClick: ee => {
            We({
              antiAliasing: ee
            }), (0, jP.g)("antiAliasing"), ae.d.setClientEscMenuOptions({
              antiAliasing: ee
            })
          },
          circleInfoText: ie("settingsMenu:antiAliasingInfo")
        }), (0, ke.jsx)(hP, {}), (0, ke.jsx)(Ae.d, {
          label: ie("settingsMenu:pixelSmoothing"),
          checked: de.pixelSmoothing,
          onClick: ee => {
            ae.d.setClientEscMenuOptions({
              pixelSmoothing: ee
            })
          },
          circleInfoText: ie("settingsMenu:pixelSmoothingInfo")
        }), xP.E && (0, ke.jsx)(Ae.d, {
          label: ie("settingsMenu:distantNametags"),
          checked: (0, eB.b)(),
          onClick: ee => {
            ae.d.set({
              showDistantNametags: ee
            })
          },
          circleInfoText: ie("settingsMenu:distantNametagsInfo")
        }), (0, ke.jsx)(Ae.d, {
          label: ie(Ge.translationKey),
          checked: Ge.checked,
          onClick: ee => {
            We({
              useWebGpu: ee
            }), ae.d.setClientEscMenuOptions({
              useWebGpu: ee
            })
          },
          circleInfoText: ie("settingsMenu:newWebGpuInfo"),
          disabled: Ge.disabled
        })]
      })
    }
    var EB = Pe(5401),
      NB = Pe(10310),
      QB = Pe(36055),
      FB = Pe(10326),
      gB = Pe(10382),
      UB = Pe(36060);
    const KB = {
        color: 16777215,
        name: "white"
      },
      kB = {
        color: 0,
        name: "black"
      },
      iB = [KB, {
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
      }, kB],
      dB = [kB, KB];

    function mB(ee) {
      return `${ee} px`
    }

    function OB(ee) {
      return `${ee}%`
    }

    function RB(ee) {
      let {
        settings: Me,
        onChange: Pe
      } = ee;
      const {
        t: Be
      } = (0, Fe.A)(), fe = (ee, Be) => {
        Pe((0, UB.t)(Me, ee, Be))
      }, Ee = function(ee, Pe) {
        let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mB;
        const {
          min: Ee,
          max: Ne,
          step: Qe
        } = UB.c[ee];
        return (0, ke.jsx)(Ae.j, {
          name: Pe,
          min: Ee,
          max: Ne,
          step: Qe,
          initValue: Me[ee],
          format: Be,
          onChange: Me => {
            fe(ee, Me)
          }
        }, ee)
      }, Ne = (ee, Pe, Ee) => (0, ke.jsx)(gB.b, {
        label: ee,
        value: (0, UB.l)(Me[Pe]),
        swatches: Ee.map((ee => {
          let {
            color: Me,
            name: Pe
          } = ee;
          return {
            colour: (0, UB.l)(Me),
            label: Be(`crosshairSettings:color_${Pe}`)
          }
        })),
        customLabel: Be("crosshairSettings:customColor"),
        onChange: ee => {
          const Me = (0, UB.o)(ee);
          null !== Me && fe(Pe, Me)
        }
      }), Qe = ["lines", "dot", "circle"].filter((ee => Me[ee])), ge = (ee, Pe, Be) => (0, ke.jsx)(Ae.d, {
        label: Pe,
        checked: Me[ee],
        disabled: 1 === Qe.length && Qe[0] === ee,
        circleInfoText: Be,
        onClick: Me => {
          fe(ee, Me)
        }
      }, ee), Ue = "shapes" === Me.style;
      return (0, ke.jsxs)(ke.Fragment, {
        children: [(0, ke.jsx)(Ae.h, {
          label: Be("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: Be("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: Be("crosshairSettings:styleShapes")
          }],
          value: Me.style,
          onChange: ee => {
            fe("style", ee)
          }
        }), Ne(Be("crosshairSettings:color"), "color", iB), Ee("opacity", Be("crosshairSettings:opacity"), OB), !Ue && Ee("size", Be("crosshairSettings:size"), OB), Ue && (0, ke.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [ge("lines", Be("crosshairSettings:lines")), Me.lines && Ee("lineLength", Be("crosshairSettings:lineLength")), Me.lines && Ee("lineThickness", Be("crosshairSettings:lineThickness")), Me.lines && Ee("gap", Be("crosshairSettings:gap")), Me.lines && ge("tStyle", Be("crosshairSettings:tStyle"))]
        }), Ue && (0, ke.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [ge("dot", Be("crosshairSettings:dot")), Me.dot && Ee("dotSize", Be("crosshairSettings:dotSize"))]
        }), Ue && (0, ke.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [ge("circle", Be("crosshairSettings:circle")), Me.circle && Ee("circleRadius", Be("crosshairSettings:circleRadius")), Me.circle && Ee("circleThickness", Be("crosshairSettings:circleThickness"))]
        }), (0, ke.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Ee("outline", Be("crosshairSettings:outline"), (ee => ee > 0 ? mB(ee) : Be("crosshairSettings:off"))), Me.outline > 0 && Ne(Be("crosshairSettings:outlineColor"), "outlineColor", dB)]
        }), ge("growOnClick", Be("crosshairSettings:growOnClick")), Ue && ge("forGuns", Be("crosshairSettings:forGuns"), Be("crosshairSettings:forGunsInfo"))]
      })
    }
    var uB = Pe(1442),
      ZB = Pe(14400),
      SB = Pe(15509),
      rB = Pe(16996),
      IB = Pe(17514);
    const DB = ["sky", "grass", "stone", "sand", "snow", "night"],
      bB = "4rem";

    function vB(ee) {
      return {
        backgroundImage: `url(${ee})`,
        backgroundSize: `${bB} ${bB}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function nB(ee) {
      return {
        ...(() => {
          switch (ee) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return vB(ZB);
            case "stone":
              return vB(SB);
            case "sand":
              return vB(rB);
            case "snow":
              return vB(IB);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function AB(ee) {
      return Object.freeze({
        ...UB.g,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...ee
      })
    }
    const aB = [{
        id: "default",
        settings: UB.g
      }, {
        id: "cross",
        settings: AB({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: AB({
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
        settings: AB({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: AB({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: AB({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: AB({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: AB({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      oB = ["growOnClick", "forGuns"];
    var wB = Pe(36065);

    function JB(ee) {
      let {
        label: Me,
        selected: Pe,
        onClick: Be,
        className: fe,
        style: Ee,
        children: Qe
      } = ee;
      return (0, ke.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": Pe,
        title: Me,
        "aria-label": Me,
        "data-pad-focusable": !0,
        className: Ne()("CrosshairBackdropSwatch", fe, {
          Selected: Pe
        }),
        style: Ee,
        onClick: Be,
        children: Qe
      })
    }

    function XB(ee) {
      let {
        backdrop: Me,
        onChange: Pe,
        game: Be
      } = ee;
      const {
        t: fe
      } = (0, Fe.A)();
      return (0, ke.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": fe("crosshairSettings:background"),
        children: [Be && (0, ke.jsx)(JB, {
          label: fe("crosshairSettings:bg_game"),
          selected: Be.selected,
          onClick: Be.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, ke.jsx)(Qe.c, {
            name: "cube"
          })
        }), DB.map((ee => (0, ke.jsx)(JB, {
          label: fe(`crosshairSettings:bg_${ee}`),
          selected: !(null !== Be && void 0 !== Be && Be.selected) && ee === Me,
          style: nB(ee),
          onClick: () => {
            Pe(ee)
          }
        }, ee)))]
      })
    }

    function lB(ee) {
      let {
        settings: Me,
        touch: Pe,
        backdrop: Be,
        onChange: fe
      } = ee;
      const {
        t: Ee
      } = (0, Fe.A)(), Qe = function(ee) {
        var Me;
        return null !== (Me = aB.find((Me => (0, UB.s)(Me.settings, ee, oB)))) && void 0 !== Me ? Me : null
      }(Me);
      return (0, ke.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": Ee("crosshairSettings:presets"),
        children: aB.map((ee => {
          const Fe = (null === Qe || void 0 === Qe ? void 0 : Qe.id) === ee.id;
          return (0, ke.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": Fe,
            "data-pad-focusable": !0,
            className: Ne()("CrosshairPreset", {
              Selected: Fe
            }),
            onClick: () => {
              fe(function(ee, Me) {
                return {
                  ...Me.settings,
                  growOnClick: ee.growOnClick,
                  forGuns: ee.forGuns
                }
              }(Me, ee))
            },
            children: [(0, ke.jsx)("div", {
              className: "CrosshairPresetStage",
              style: nB(Be),
              children: (0, ke.jsx)(wB.d, {
                settings: ee.settings,
                touch: Pe,
                inPreview: !0
              })
            }), (0, ke.jsx)("div", {
              className: "CrosshairPresetName",
              children: Ee(`crosshairSettings:preset_${ee.id}`)
            })]
          }, ee.id)
        }))
      })
    }
    var GB = Pe(1945);

    function VB(ee, Me) {
      const [Pe, fe] = (0, Be.useState)(!1), Ee = () => {
        fe(!1)
      }, [Ne, Qe] = (0, Be.useState)(!1), Fe = (0, Be.useRef)({
        growOnClick: ee.growOnClick,
        forGuns: ee.forGuns
      });
      (0, Be.useEffect)((() => {
        const Me = Fe.current;
        Fe.current = {
          growOnClick: ee.growOnClick,
          forGuns: ee.forGuns
        }, (ee.growOnClick && !Me.growOnClick || ee.forGuns && !Me.forGuns) && Qe(!0)
      }), [ee.growOnClick, ee.forGuns]), (0, Be.useEffect)((() => {
        if (!Ne) return;
        const ee = setTimeout((() => {
          Qe(!1)
        }), 600);
        return () => {
          clearTimeout(ee)
        }
      }), [Ne]);
      const ge = Pe || Ne;
      return {
        view: {
          pressed: ge,
          spread: ge && ee.forGuns && !ee.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: ee => {
            !ee.target.closest(Me) && (0, GB.d)(ee.currentTarget, ee.pointerId) && fe(!0)
          },
          onPointerUp: Ee,
          onPointerCancel: Ee,
          onLostPointerCapture: Ee
        }
      }
    }

    function yB(ee) {
      let {
        settings: Me,
        touch: Pe,
        backdrop: Be,
        className: fe,
        children: Ee,
        label: Qe
      } = ee;
      const Fe = VB(Me, ".CrosshairStageControls");
      return (0, ke.jsxs)("div", {
        className: Ne()("CrosshairStage", fe),
        style: nB(Be),
        ...Fe.handlers,
        children: [(0, ke.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": Qe,
          children: (0, ke.jsx)(wB.d, {
            settings: Me,
            touch: Pe,
            inPreview: !0,
            ...Fe.view
          })
        }), Ee]
      })
    }
    const LB = "crosshairFullScreen";

    function CB(ee) {
      let {
        settings: Me,
        touch: Pe,
        backdrop: Ee,
        onBackdrop: ge,
        inGame: Ke,
        onChange: ie,
        onClose: de
      } = ee;
      const {
        t: me
      } = (0, Fe.A)(), Oe = (0, Be.useRef)(null);
      (0, uB.y)("popup", Oe, de),
      function(ee) {
        const Me = (0, Be.useRef)(ee);
        Me.current = ee, (0, Be.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [LB]: !0
          }, "");
          let ee = !1;
          const Pe = () => {
            ee = !0, Me.current()
          };
          return window.addEventListener("popstate", Pe), () => {
            var Me;
            window.removeEventListener("popstate", Pe), !ee && null !== (Me = window.history.state) && void 0 !== Me && Me[LB] && window.history.back()
          }
        }), [])
      }(de);
      const Re = (0, Be.useRef)(de);
      Re.current = de, (0, Be.useEffect)((() => {
        function ee(ee) {
          "Escape" === ee.key && (ee.stopPropagation(), Re.current())
        }
        return window.addEventListener("keydown", ee, !0), () => {
          window.removeEventListener("keydown", ee, !0)
        }
      }), []);
      const ue = VB(Me, ".CrosshairFullScreenPanel"),
        [Ze, Se] = (0, Be.useState)(!0),
        re = Ze && Ke;
      (0, Be.useEffect)((() => {
        if (re) return ae.d.set({
          crosshairGameView: !0
        }), () => {
          ae.d.set({
            crosshairGameView: !1
          })
        }
      }), [re]);
      const [Ie, De] = (0, Be.useState)(!0);
      return (0, fe.createPortal)((0, ke.jsxs)("div", {
        ref: Oe,
        className: "CrosshairFullScreen",
        style: re ? void 0 : nB(Ee),
        ...ue.handlers,
        children: [(0, ke.jsx)(wB.d, {
          settings: Me,
          touch: Pe,
          inEditor: !0,
          ...ue.view
        }), (0, ke.jsxs)("div", {
          className: Ne()("CrosshairFullScreenPanel", {
            Collapsed: !Ie
          }),
          children: [(0, ke.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, ke.jsx)(XB, {
              backdrop: Ee,
              onChange: ee => {
                Se(!1), ge(ee)
              },
              game: Ke ? {
                selected: re,
                onSelect: () => {
                  Se(!0)
                }
              } : void 0
            }), (0, ke.jsx)(Ue.S, {
              className: "CrosshairPanelToggle",
              ariaLabel: me(Ie ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                De(!Ie)
              },
              children: (0, ke.jsx)(Qe.c, {
                name: Ie ? "caret-up" : "pen"
              })
            }), (0, ke.jsx)(Ue.h, {
              className: "CrosshairFullScreenDone",
              onClick: de,
              padDefaultFocus: !0,
              children: me("crosshairSettings:done")
            })]
          }), Ie && (0, ke.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, ke.jsx)(lB, {
              settings: Me,
              touch: Pe,
              backdrop: Ee,
              onChange: ie
            }), (0, ke.jsx)(RB, {
              settings: Me,
              onChange: ie
            })]
          })]
        })]
      }), document.body)
    }
    var WB = Pe(3913),
      YB = Pe(36073);

    function TB(ee) {
      let {
        settings: Me,
        onChange: Pe
      } = ee;
      const {
        t: fe
      } = (0, Fe.A)(), Ee = (0, YB.i)(Me), [ge, Ke] = (0, WB.g)(), [ie, de] = (0, Be.useState)(!1), me = (0, Be.useRef)(null), [Oe, Re] = (0, WB.g)(), [ue, Ze] = (0, Be.useState)(!1);
      return (0, ke.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, ke.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, ke.jsxs)(Ue.S, {
            className: Ne()("CrosshairCopy", {
              ActiveSecondaryButton: ge
            }),
            onClick: () => {
              (0, WB.f)(Ee, {
                useShareSheet: !1,
                onOutcome: ee => {
                  de("failed" === ee), "copied" === ee && Ke()
                }
              })
            },
            children: [(0, ke.jsx)(Qe.c, {
              name: ge ? "check" : "copy"
            }), " ", fe(ge ? "general:copied" : "crosshairSettings:copy")]
          }), (0, ke.jsx)(ve.d, {
            className: "CrosshairPaste",
            domRef: me,
            ariaLabel: fe("crosshairSettings:paste"),
            placeholderText: fe("crosshairSettings:paste"),
            onValueChange: ee => {
              const Me = (0, YB.f)(ee);
              Ze(!Me && ee.trim().length >= YB.e), Me && (Pe(Me), me.current.value = "", Re())
            }
          })]
        }), ie && (0, ke.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: Ee,
          "aria-label": fe("crosshairSettings:copy"),
          onFocus: ee => {
            ee.currentTarget.select()
          }
        }), (0, ke.jsxs)("div", {
          "aria-live": "polite",
          children: [ue && (0, ke.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: fe("crosshairSettings:pasteInvalid")
          }), Oe && !ue && (0, ke.jsx)("div", {
            className: "CrosshairShareNote",
            children: fe("crosshairSettings:applied")
          })]
        })]
      })
    }
    var xB = Pe(36078);
    let HB = "sky";

    function qB(ee) {
      let {
        showing: Me
      } = ee;
      const {
        t: Pe
      } = (0, Fe.A)(), {
        isTouchScreen: fe,
        gameState: Ee,
        clientEscMenuOptions: Ne
      } = (0, ae.o)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), ge = (0, xB.f)(), [Ke, ie] = (0, Be.useState)(HB), de = ee => {
        HB = ee, ie(ee)
      }, [me, Oe] = (0, Be.useState)(!1);
      return (0, Be.useEffect)((() => {
        Me || Oe(!1)
      }), [Me]), (0, ke.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, ke.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, ke.jsx)(yB, {
            className: "CrosshairPreviewStage",
            settings: ge,
            touch: fe,
            backdrop: Ke,
            label: Pe("crosshairSettings:preview"),
            children: (0, ke.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, ke.jsx)(XB, {
                backdrop: Ke,
                onChange: de
              }), (0, ke.jsxs)(Ue.S, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  Oe(!0)
                },
                children: [(0, ke.jsx)(Qe.c, {
                  name: "expand"
                }), " ", Pe("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, ke.jsx)("div", {
          className: "SettingBox",
          children: (0, ke.jsx)(lB, {
            settings: ge,
            touch: fe,
            backdrop: Ke,
            onChange: xB.b
          })
        }), (0, ke.jsx)(TB, {
          settings: ge,
          onChange: xB.b
        }), fe && (0, ke.jsx)(FB.b, {
          note: (0, QB.c)(fe, Ne.touchActionButtons) ? Pe("crosshairSettings:touchNote") : void 0
        }), (0, ke.jsx)(RB, {
          settings: ge,
          onChange: xB.b
        }), me && (0, ke.jsx)(CB, {
          settings: ge,
          touch: fe,
          backdrop: Ke,
          onBackdrop: de,
          inGame: "inGame" === Ee,
          onChange: xB.b,
          onClose: () => {
            Oe(!1)
          }
        })]
      })
    }
    var zB = Pe(10318),
      pB = Pe(1652),
      cB = Pe(6157),
      jB = Pe(36087),
      sB = Pe(5148),
      hB = Pe(2317),
      tB = Pe(836);
    const ef = (0, Be.memo)((function() {
      const {
        clientEscMenuOptions: ee
      } = (0, ae.o)(["clientEscMenuOptions"]), {
        recording: Me,
        clipping: Pe,
        hasClipBuffer: fe
      } = (0, fP.h)("replayRecorder"), Ee = (0, fP.e)("connectedGame", (ee => ee.replay)), Qe = (0, sB.h)(), Fe = !1 === (0, Ze.k)("canRecordReplays");
      (0, Be.useEffect)((() => {
        Ie.gameBridge.send("setRecorderPrefs", {
          clipping: ee.enableClipping,
          clipSeconds: ee.clipDurationSeconds
        })
      }), [ee.enableClipping, ee.clipDurationSeconds]);
      const ge = Qe || Ee,
        Ke = !ge && !Fe,
        ie = Me || Ke,
        de = Ke,
        me = de && Pe && !Me;

      function Oe() {
        ie && Ie.gameBridge.send("toggleRecording", null)
      }
      return (0, ke.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, ke.jsxs)("div", {
          className: "SettingBox",
          children: [(0, ke.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: Me ? (0, ke.jsxs)(ke.Fragment, {
              children: [(0, ke.jsxs)(Ue.K, {
                className: "ReplayViewerCategoryButton",
                onClick: Oe,
                disabled: !ie,
                children: [(0, ke.jsx)("span", {
                  children: "Stop Recording"
                }), (0, ke.jsx)(hB.e, {
                  noaAction: "recordGame"
                })]
              }), (0, ke.jsx)(jB.d, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, ke.jsxs)(Ue.h, {
              className: "ReplayViewerCategoryButton",
              onClick: Oe,
              disabled: !ie,
              children: [(0, ke.jsx)("span", {
                children: "Start Recording"
              }), (0, ke.jsx)(hB.e, {
                noaAction: "recordGame"
              })]
            })
          }), Fe && (0, ke.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), ge && !Me && (0, ke.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, ke.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, ke.jsx)(Ae.d, {
            label: "Enable clipping",
            checked: ee.enableClipping,
            disabled: !de,
            onClick: function(ee) {
              de && ae.d.setClientEscMenuOptions({
                enableClipping: ee
              })
            },
            className: Ne()({
              SettingBoxDisabled: !de
            })
          }), (0, ke.jsx)(Ae.j, {
            name: "Clip duration (seconds)",
            min: tB.k,
            max: tB.i,
            step: tB.d,
            initValue: ee.clipDurationSeconds,
            onChange: function(ee) {
              ae.d.setClientEscMenuOptions({
                clipDurationSeconds: ee
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !de || !ee.enableClipping
          })]
        }), (0, ke.jsxs)("div", {
          className: "SettingBox",
          children: [(0, ke.jsxs)(Ue.h, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              me && Ie.gameBridge.send("saveClip", null)
            },
            disabled: !me,
            children: [(0, ke.jsx)("span", {
              children: "Record clip"
            }), (0, ke.jsx)(hB.e, {
              noaAction: "recordClip"
            })]
          }), ee.enableClipping && !fe && de && !Me && (0, ke.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), Me && (0, ke.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, ke.jsxs)("div", {
          className: "SettingBox",
          children: [(0, ke.jsxs)(Ue.h, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, sB.f)(!0), ae.d.set({
                openEverythingMenuName: null
              })
            },
            disabled: Qe,
            children: [(0, ke.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, ke.jsx)(hB.e, {
              noaAction: "replayViewerOpen"
            })]
          }), Qe && (0, ke.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, ke.jsxs)("div", {
          className: "SettingBox",
          children: [(0, ke.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, ke.jsx)("iframe", {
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
    var Mf = Pe(2239);
    const Pf = {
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
        icon: () => (0, ke.jsx)("svg", {
          className: "svg-inline--fa",
          viewBox: "0 0 640 512",
          "aria-hidden": "true",
          children: (0, ke.jsx)("path", {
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
      rd: {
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

    function Bf() {
      return Promise.all([Pe.e(95), Pe.e(158), Pe.e(155), Pe.e(151)]).then((() => Pe(43875))).then((ee => ({
        default: ee.ShaderPackCategory
      })), (ee => (console.error("Failed to load the shader pack settings", ee), {
        default: ff
      })))
    }

    function ff() {
      const {
        t: ee
      } = (0, Fe.A)();
      return (0, ke.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: ee("shaderPack:tabLoadFailed")
      })
    }
    var Ef = Pe(1646),
      Nf = Pe(207);
    const Qf = /party\s*voice/i;
    let Ff = !1;

    function gf(ee) {
      return Object.keys(ee).some((ee => ee.startsWith("__reactFiber$")))
    }
    const Uf = ".MenuSideBarBody, .MenuSideBarSection";

    function Kf(ee) {
      var Me;
      return (null !== (Me = ee.textContent) && void 0 !== Me ? Me : "").replace(/\s+/g, " ").trim()
    }

    function kf(ee) {
      for (const Me of function(ee) {
          const Me = new Set;
          for (const Pe of ee.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) Me.add(Pe);
          for (const Pe of [ee, ...ee.querySelectorAll(Uf)])
            for (const ee of Pe.children) Me.add(ee);
          return [...Me]
        }(ee))
        if (!gf(Me) || !Me.matches(Uf) && Qf.test(Kf(Me))) return Me;
      return null
    }

    function df(ee) {
      return ee.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const mf = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function Of(ee) {
      const Me = document.createTreeWalker(ee, NodeFilter.SHOW_TEXT, {
        acceptNode: ee => {
          var Me, Pe;
          return mf.has(null !== (Me = null === (Pe = ee.parentElement) || void 0 === Pe ? void 0 : Pe.tagName.toUpperCase()) && void 0 !== Me ? Me : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let Ee = Me.nextNode(); null !== Ee; Ee = Me.nextNode()) {
        var Pe;
        const ee = (null !== (Pe = Ee.textContent) && void 0 !== Pe ? Pe : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== ee) {
          var Be, fe;
          return (null !== (Be = null === (fe = ee.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === fe ? void 0 : fe[0]) && void 0 !== Be ? Be : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function Rf(ee, Me) {
      const Pe = df(Me).slice(0, 40) || "blank";
      return `${(df(ee.toLowerCase())||"none").slice(0,Math.max(23,Nf.eb-1-Pe.length))}:${Pe}`.slice(0, Nf.eb)
    }

    function uf(ee, Me) {
      const Pe = 10 ** Me;
      return Math.round(ee * Pe) / Pe
    }

    function Zf(ee, Me) {
      return `${uf(ee,1)}x${uf(Me,1)}`
    }

    function Sf(ee, Me, Pe, Be) {
      return `${Zf(ee,Me)}+${uf(Pe,1)}+${uf(Be,1)}`
    }

    function rf() {
      var ee, Me;
      const Pe = [`inner ${Zf(window.innerWidth,window.innerHeight)}`, `screen ${Zf(window.screen.width,window.screen.height)}`],
        Be = window.visualViewport;
      Be && Pe.push(`visual ${Sf(Be.width,Be.height,Be.offsetLeft,Be.offsetTop)}@${uf(Be.scale,2)}`), Pe.push(`dpr ${uf(window.devicePixelRatio,2)}`, "fullscreen " + ((0, BP.q)() ? "yes" : "no"));
      const fe = null === (ee = window.screen.orientation) || void 0 === ee ? void 0 : ee.type;
      fe && Pe.push(`orientation ${fe}`);
      const Ee = null !== (Me = document.getElementById("wasm-game-canvas")) && void 0 !== Me ? Me : document.getElementById("noa-canvas");
      if (Ee) {
        const ee = Ee.getBoundingClientRect(),
          Me = "hidden" === getComputedStyle(Ee).visibility ? " hidden" : "";
        Pe.push(`canvas ${Sf(ee.width,ee.height,ee.left,ee.top)}${Me}`)
      } else Pe.push("canvas none");
      return Pe.join(" ")
    }
    let If = null;
    const Df = ["bug", "feedback"],
      bf = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      vf = ["idea", "balance", "like", "dislike", "other"],
      nf = {
        bug: bf,
        feedback: vf
      },
      Af = ["minor", "moderate", "urgent"],
      af = ["image/png", "image/jpeg", "image/webp"],
      of = [...af, "video/mp4", "video/webm"];
    const wf = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      Jf = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var Xf = Pe(36096),
      lf = Pe(177),
      Gf = Pe(1378);
    const Vf = 1024 * Number.parseInt("32KB", 10),
      yf = ["recentErrors", "deviceLines"];

    function Lf(ee) {
      var Me;
      return (new TextEncoder).encode(null !== (Me = JSON.stringify(ee)) && void 0 !== Me ? Me : "").length
    }

    function Cf(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var ee, Me;
          const Pe = null !== (ee = null === (Me = Xe.userContextManager.peekCurrentUserContext()) || void 0 === Me ? void 0 : Me.getMetricsCookies()) && void 0 !== ee ? ee : null;
          return Vf - (null === Pe ? 4096 : Lf(Pe) + 512)
        }(),
        Pe = ee;
      for (const Be of yf) {
        if (Lf(Pe) <= Me) break;
        const ee = {
          ...Pe.context
        };
        delete ee[Be], Pe = {
          ...Pe,
          context: ee
        }
      }
      return Pe
    }
    var Wf = Pe(669),
      Yf = Pe(1394),
      Tf = Pe(1735),
      xf = Pe(1962),
      Hf = Pe(4268),
      qf = Pe(1551),
      zf = Pe(728);
    async function pf(ee, Me) {
      let Pe;
      const Be = new Promise((ee => {
        Pe = setTimeout((() => {
          ee(!1)
        }), Me)
      }));
      try {
        return await Promise.race([ee.then((() => !0)), Be])
      } finally {
        clearTimeout(Pe)
      }
    }
    var jf = Pe(712),
      sf = Pe(1560),
      hf = Pe(2099);
    async function tf(ee) {
      const Me = wf,
        Be = (0, zf.g)(),
        fe = {
          build: "" === Be ? String(Wf.d) : `${Wf.d}+${Be}`,
          client: xP.v.client,
          site: Je.siteUsed,
          userAgent: navigator.userAgent.slice(0, Me.userAgentLength),
          language: FM.e.get().getCurrentLanguageCode()
        },
        Ee = (0, jf.peekVisitSessionId)();
      null !== Ee && (fe.visitSessionId = Ee);
      const Ne = (0, Tf.e)().route.slice(0, Me.routeLength);
      "" !== Ne && (fe.route = Ne), fe.viewport = function() {
        var ee;
        return null !== (ee = If) && void 0 !== ee ? ee : rf()
      }().slice(0, Me.stringLength);
      const Qe = (0, Hf.i)();
      null !== Qe && (fe.replayRecordingId = Qe);
      const Fe = xf.e.appHello;
      if (Fe) {
        fe.app = {
          platform: Fe.platform
        };
        const ee = [Fe.appVersion, "" === Fe.build ? "" : `(${Fe.build})`].filter(Boolean).join(" ");
        "" !== ee && (fe.app.version = ee.slice(0, Me.stringLength))
      }
      const ge = (0, sf.j)();
      null !== ge.renderBackend && (fe.renderBackend = ge.renderBackend.slice(0, Me.stringLength));
      const Ue = (0, qf.c)();
      if (null !== Ue.gameNameWithVariation) {
        fe.game = Ue.gameNameWithVariation, null !== Ue.lobbyName && (fe.lobby = (0, Yf.C)(Ue.lobbyName) ? String(Ue.lobbyName) : "private");
        const ee = function(ee) {
          if (null !== ee) try {
            return new URL(ee).host || void 0
          } catch {
            return
          }
        }(Ue.websocketUrl);
        void 0 !== ee && (fe.serverId = ee.slice(0, Me.stringLength)), null !== ge.fps && (fe.fps = Math.round(10 * ge.fps) / 10), null !== ge.pingMs && (fe.pingMs = Math.round(ge.pingMs))
      } else void 0 !== ee && "" !== ee && (fe.game = ee.slice(0, Me.stringLength));
      const Ke = function() {
        const ee = wf.recentErrorFieldLength;
        return (0, hf.l)().slice(-wf.recentErrors).map((Me => {
          let {
            atMs: Pe,
            kind: Be,
            code: fe,
            message: Ee,
            fingerprint: Ne
          } = Me;
          const Qe = {
            atMs: Math.round(Pe),
            kind: Be.slice(0, ee),
            code: fe.slice(0, ee),
            message: Ee
          };
          return null !== Ne && (Qe.fingerprint = Ne), Qe
        }))
      }();
      Ke.length > 0 && (fe.recentErrors = Ke);
      const ke = await async function() {
        let ee;
        return await pf((async () => {
          const Me = await Pe.e(37).then((() => Pe(35959)));
          await pf(Me.clientHintsRead, 300), ee = Me.debugDeviceLines().slice(0, wf.deviceLines).map((ee => ee.slice(0, wf.deviceLineLength)))
        })().catch((ee => {
          console.warn("The player report's device lines didn't load", ee)
        })), 1500), ee
      }();
      return void 0 !== ke && (fe.deviceLines = ke), fe
    }
    var eE = Pe(318),
      ME = Pe(4505);
    let PE = null,
      BE = !1,
      fE = null,
      EE = 0;
    const NE = new Set;

    function QE() {
      return !0 === PE && !BE
    }

    function FE() {
      for (const Me of [...NE]) try {
        Me()
      } catch (ee) {
        console.warn("A player report listener threw", ee)
      }
    }

    function gE() {
      return null !== fE || null !== PE || performance.now() < EE || (fE = (0, ME.g)(eE.r).catch((ee => (console.warn("The player reports flag couldn't be read", ee), null))).then((ee => {
        if (fE = null, null === ee) return void(EE = performance.now() + 6e4);
        const Me = QE();
        PE = ee, QE() !== Me && FE()
      }))), QE()
    }

    function UE(ee) {
      const {
        maxAttachments: Me,
        contentTypes: Pe
      } = function(ee) {
        return ee ? {
          maxAttachments: 2,
          contentTypes: af
        } : {
          maxAttachments: 5,
          contentTypes: of
        }
      }(ee);
      return {
        maxFiles: Me,
        contentTypes: Pe,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function KE() {
      return UE(function() {
        var ee;
        const Me = null === (ee = Xe.userContextManager.peekCurrentUserContext()) || void 0 === ee ? void 0 : ee.signedInAccountId();
        return void 0 === Me || null === Me
      }())
    }
    async function kE(ee, Me) {
      const Pe = new Set,
        Be = new Set;
      return await Promise.all(ee.map((async ee => {
        const fe = Me[ee.index];
        void 0 === fe || Be.has(ee.index) || (Be.add(ee.index), await async function(ee, Me) {
          try {
            const Pe = await fetch(ee.uploadUrl, {
                method: "PUT",
                headers: ee.headers,
                body: Me,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, Gf.w)(Xf.w + (0, Xf.z)(Me.size))
              }),
              Be = Pe.ok || 412 === Pe.status;
            return Be || console.warn(`A player report attachment's upload was answered ${Pe.status}`), Be
          } catch (Pe) {
            return console.warn("A player report attachment didn't upload", Pe instanceof Error ? Pe.name : ""), !1
          }
        }(ee, fe) && Pe.add(ee.index))
      }))), Me.flatMap(((ee, Me) => Pe.has(Me) ? [] : [Me]))
    }

    function iE(ee) {
      if (!(ee instanceof lf.e)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === ee.httpCode) {
        const Me = ee.responseBody,
          Pe = function(ee) {
            return "string" === typeof ee && Jf.includes(ee)
          }(null === Me || void 0 === Me ? void 0 : Me.reason) ? Me.reason : "invalid";
        return "disabled" === Pe ? (function() {
          const ee = QE();
          BE = !0, ee && FE()
        }(), {
          ok: !1,
          reason: Pe
        }) : "rateLimited" === Pe ? {
          ok: !1,
          reason: Pe
        } : {
          ok: !1,
          reason: "refused",
          refusal: Pe
        }
      }
      return 429 === ee.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === ee.httpCode || 400 === ee.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function dE(ee) {
      return (0, Xe.postJsonWithMetricsCookiesAndJsonResponse)(`${LM.clientSideServerUrls.indexUrl}/index/player-report/submit`, ee, {
        retries: 0
      })
    }
    async function mE(ee) {
      try {
        if (!1 === PE || BE) return {
          ok: !1,
          reason: "disabled"
        };
        const Pe = {
            ...ee,
            text: ee.text.trim(),
            files: [...ee.files]
          },
          Be = function(ee, Me) {
            let {
              kind: Pe,
              category: Be,
              severity: fe,
              text: Ee,
              files: Ne
            } = ee;
            if (!(Pe in nf)) return "invalid";
            if (!nf[Pe].includes(Be)) return "badCategory";
            if ("bug" === Pe && (void 0 === fe || !Af.includes(fe))) return "badSeverity";
            if (Ee.length < Me.minTextLength) return "textTooShort";
            if (Ee.length > Me.maxTextLength) return "textTooLong";
            if (Ne.length > Me.maxFiles) return "tooManyAttachments";
            for (const Qe of Ne) {
              if (!Me.contentTypes.includes(Qe.type)) return "attachmentTypeNotAllowed";
              if (Qe.size < 1) return "invalid";
              if (Qe.size > Me.maxFileBytes) return "attachmentTooLarge"
            }
            return null
          }(Pe, KE());
        if (null !== Be) return {
          ok: !1,
          reason: "refused",
          refusal: Be
        };
        const fe = Pe.files.map((ee => ({
            contentType: ee.type,
            byteLength: ee.size
          }))),
          Ee = await tf(Pe.game).catch((ee => (console.warn("A player report's context couldn't be read", ee), {}))),
          Ne = {
            kind: Pe.kind,
            category: Pe.category,
            text: Pe.text,
            attachments: fe,
            context: Ee
          };
        let Qe;
        "bug" === Pe.kind && (Ne.severity = Pe.severity);
        try {
          Qe = await async function(ee) {
            const Me = Cf(ee);
            try {
              return await dE(Me)
            } catch (Pe) {
              const Be = Cf(ee, 0);
              if (!(Pe instanceof lf.e) || 413 !== Pe.httpCode || JSON.stringify(Be) === JSON.stringify(Me)) throw Pe;
              return await dE(Be)
            }
          }(Ne)
        } catch (Me) {
          return iE(Me)
        }
        const Fe = !0 === Qe.attachmentsRefused,
          ge = Fe ? [] : await kE(Array.isArray(Qe.uploads) ? Qe.uploads : [], Pe.files);
        return {
          ok: !0,
          reportId: String(Qe.reportId),
          attachmentsFailed: ge.length,
          attachmentsRefused: Fe
        }
      } catch (Pe) {
        return console.warn("A player report couldn't be sent", Pe instanceof Error ? Pe.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var OE = Pe(1612),
      RE = Pe(4410);
    const uE = {
      kind: "bug",
      categories: {
        bug: null,
        feedback: null
      },
      severity: "minor",
      text: "",
      game: ""
    };
    let ZE = uE,
      SE = null,
      rE = 0;

    function IE() {
      var ee;
      const Me = Xe.userContextManager.peekCurrentUserContextOwner();
      return null === Me ? null : null !== (ee = Me.signedInAccountId()) && void 0 !== ee ? ee : "guest"
    }

    function DE(ee, Me) {
      return ee.kind === Me.kind && ee.categories.bug === Me.categories.bug && ee.categories.feedback === Me.categories.feedback && ee.severity === Me.severity && ee.text === Me.text && ee.game === Me.game
    }

    function bE() {
      const ee = IE();
      return null !== ee && null !== SE && ee !== SE && nE(), {
        opened: ZE,
        owner: null !== ee && void 0 !== ee ? ee : SE,
        confirmedSends: rE
      }
    }

    function vE(ee, Me) {
      ZE = function(ee) {
        let {
          categories: Me,
          text: Pe,
          game: Be
        } = ee;
        return null === Me.bug && null === Me.feedback && "" === Pe && "" === Be
      }(ee) ? uE : ee, SE = null !== Me && void 0 !== Me ? Me : IE()
    }

    function nE() {
      ZE = uE, SE = null
    }
    const AE = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      aE = {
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
      oE = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      wE = {
        minor: "feedback:severityMinor",
        moderate: "feedback:severityModerate",
        urgent: "feedback:severityUrgent"
      },
      JE = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      XE = 1048576;

    function lE(ee) {
      return ee.contentTypes.some((ee => ee.startsWith("video/")))
    }

    function GE(ee) {
      return {
        min: String(ee.minTextLength),
        max: String(ee.maxFiles),
        size: String(Math.floor(ee.maxFileBytes / XE))
      }
    }
    const VE = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function yE(ee, Me) {
      return "attachmentTypeNotAllowed" !== ee || lE(Me) ? VE[ee] : "feedback:fileTypeImages"
    }
    var LE = Pe(4574);
    const CE = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function WE(ee) {
      var Me;
      const Pe = null === (Me = /\.([a-z0-9]+)$/i.exec(ee.name)) || void 0 === Me ? void 0 : Me[1].toLowerCase(),
        Be = "" === ee.type && void 0 !== Pe ? CE[Pe] : void 0;
      return void 0 === Be ? ee : new File([ee], ee.name, {
        type: Be,
        lastModified: ee.lastModified
      })
    }

    function YE(ee, Me) {
      return ee.contentTypes.some((ee => ee === Me))
    }

    function TE(ee) {
      let {
        files: Me,
        onChange: Pe,
        limits: fe,
        disabled: Ee
      } = ee;
      const {
        t: Ne
      } = (0, Fe.A)(), ge = (0, Be.useRef)(null), [Ke, ie] = (0, Be.useState)(null), de = GE(fe);
      return (0, ke.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, ke.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, ke.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [lE(fe) && Ne("feedback:attachHintClips", de), !lE(fe) && Ne("feedback:attachHintImages", de)]
          }), (0, ke.jsx)("input", {
            ref: ge,
            type: "file",
            accept: fe.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: ee => {
              var Be;
              const Ee = Array.from(null !== (Be = ee.target.files) && void 0 !== Be ? Be : []);
              ee.target.value = "";
              const Ne = function(ee, Me, Pe) {
                const Be = [...ee];
                let fe = null;
                for (const Ee of Me.map(WE)) {
                  let ee = null;
                  YE(Pe, Ee.type) ? 0 === Ee.size ? ee = "invalid" : Ee.size > Pe.maxFileBytes ? ee = "attachmentTooLarge" : Be.length >= Pe.maxFiles && (ee = "tooManyAttachments") : ee = "attachmentTypeNotAllowed", null === ee ? Be.push(Ee) : fe ??= ee
                }
                return {
                  files: Be,
                  refusal: fe
                }
              }(Me, Ee, fe);
              ie(Ne.refusal), Pe(Ne.files)
            }
          }), (0, ke.jsx)(Ue.h, {
            className: "PlayerFeedbackAttachButton",
            disabled: Ee || Me.length >= fe.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, LE.g)(ge.current)
            },
            children: Ne("feedback:attach")
          })]
        }), Me.length > 0 && (0, ke.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: Me.map(((ee, Be) => {
            return (0, ke.jsxs)("li", {
              className: "PlayerFeedbackFile",
              children: [(0, ke.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: ee.name
              }), (0, ke.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (fe = ee.size, fe >= XE ? `${(fe/XE).toFixed(1)} MB` : `${Math.max(1,Math.round(fe/1024))} KB`)
              }), (0, ke.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": Ne("feedback:removeFile", {
                  name: ee.name
                }),
                onClick: () => {
                  ie(null), Pe(Me.filter(((ee, Me) => Me !== Be)))
                },
                children: (0, ke.jsx)(Qe.c, {
                  name: "xmark"
                })
              })]
            }, `${Be}:${ee.name}`);
            var fe
          }))
        }), null !== Ke && (0, ke.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: Ne(yE(Ke, fe), de)
        })]
      })
    }

    function xE(ee, Me) {
      return ee.attachmentsRefused && Me > 0 ? "feedback:sentWithoutAttachments" : ee.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : "feedback:sent"
    }

    function HE(ee) {
      let {
        close: Me
      } = ee;
      const {
        t: Pe
      } = (0, Fe.A)(), {
        gameState: fe
      } = (0, ae.o)(["gameState"]), Ee = KE(), [Ne] = (0, Be.useState)(bE), {
        opened: Qe
      } = Ne, [ge, Ue] = (0, Be.useState)(Qe.kind), [Ke, ie] = (0, Be.useState)(Qe.categories), [de, me] = (0, Be.useState)(Qe.severity), [Oe, Re] = (0, Be.useState)(Qe.text), [ue, Ze] = (0, Be.useState)(Qe.game), [Se, Ie] = (0, Be.useState)([]), [De, be] = (0, Be.useState)(!1), [ne, Ae] = (0, Be.useState)(null), oe = (0, Be.useRef)(!0), we = (0, Be.useRef)(!1), Je = (0, Be.useRef)(Qe);
      Je.current = {
        kind: ge,
        categories: Ke,
        severity: de,
        text: Oe,
        game: ue
      }, (0, Be.useEffect)((() => () => {
        oe.current = !1, we.current || function(ee, Me) {
          Me.confirmedSends !== rE && DE(ee, Me.opened) || vE(ee, Me.owner)
        }(Je.current, Ne)
      }), [Ne]);
      const Xe = "bug" === ge,
        le = Ke[ge],
        Ge = Oe.trim(),
        Ve = Ge.length >= Ee.minTextLength,
        ye = null !== le && Ve && !De,
        Le = "inGame" !== fe,
        Ce = !(0, re.isMobileApp)(),
        We = GE(Ee),
        Ye = async () => {
          if (null === le || !ye) return;
          be(!0), Ae(null);
          const ee = ue.trim(),
            Pe = {
              kind: ge,
              category: le,
              ...Xe ? {
                severity: de
              } : {},
              text: Ge,
              files: Se,
              ...Le && "" !== ee ? {
                game: ee
              } : {}
            },
            Be = Je.current;
          let fe;
          we.current = !0, vE(Be, Ne.owner);
          try {
            fe = await mE(Pe)
          } catch (Fe) {
            console.warn("The feedback form's report threw", Fe), fe = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === fe.ok) return rE++, DE(ZE, Be) && nE(), SP.h.showMessage({
            translationKey: xE(fe, Se.length)
          }), void Me();
          if (!oe.current) {
            const ee = "disabled" === fe.reason ? "feedback:disabled" : function(ee) {
              const Me = IE();
              return DE(ZE, ee) && (null === Me || null === SE || Me === SE)
            }(Be) ? "feedback:failedKept" : "feedback:failed";
            return void SP.h.showMessage({
              translationKey: ee
            })
          }
          const Qe = function(ee, Me) {
            switch (ee.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return yE(ee.refusal, Me);
              default:
                return "feedback:failed"
            }
          }(fe, Ee);
          we.current = !1, be(!1), Ae(Qe)
        }, Te = Xe ? bf.map((ee => ({
          value: ee,
          label: Pe(aE[ee])
        }))) : vf.map((ee => ({
          value: ee,
          label: Pe(oE[ee])
        })));
      return (0, ke.jsxs)(OE.j, {
        className: "PlayerFeedbackForm",
        title: "feedback:title",
        confirm: {
          text: "feedback:send",
          onClick: () => {
            Ye()
          },
          disabled: !ye,
          loading: De
        },
        cancel: {
          text: "feedback:close",
          onClick: Me
        },
        padStartsOn: "content",
        children: [(0, ke.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: De,
          children: (0, ke.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, ke.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, ke.jsx)(RE.d, {
                className: "PlayerFeedbackKind",
                ariaLabel: Pe("feedback:title"),
                options: Df.map((ee => ({
                  value: ee,
                  label: Pe(AE[ee])
                }))),
                value: ge,
                onChange: Ue,
                padTabs: "1"
              })
            }), (0, ke.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, ke.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Pe("feedback:type")
              }), (0, ke.jsx)(PP.c, {
                options: Te,
                value: null !== le && void 0 !== le ? le : "",
                placeholder: Pe("feedback:chooseType"),
                disabled: De,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: ee => {
                  ie(Xe ? {
                    ...Ke,
                    bug: ee.value
                  } : {
                    ...Ke,
                    feedback: ee.value
                  })
                }
              }, ge)]
            }), Xe && (0, ke.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, ke.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Pe("feedback:howBad")
              }), (0, ke.jsx)(RE.d, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: Pe("feedback:howBad"),
                options: Af.map((ee => ({
                  value: ee,
                  label: Pe(wE[ee])
                }))),
                value: de,
                onChange: me
              })]
            }), Le && (0, ke.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, ke.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Pe("general:game")
              }), (0, ke.jsx)(ve.d, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: Qe.game,
                placeholderText: Pe("feedback:gamePlaceholder"),
                ariaLabel: Pe("feedback:gamePlaceholder"),
                onValueChange: Ze
              })]
            }), (0, ke.jsx)(ve.d, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: Ee.maxTextLength,
              defaultValue: Qe.text,
              placeholderText: Pe(JE[ge]),
              ariaLabel: Pe(JE[ge]),
              onValueChange: Re
            }), (0, ke.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, ke.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!Ve && Pe("feedback:tooShort", We), Ve && null === le && Pe("feedback:chooseTypeToSend")]
              }), (0, ke.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${Oe.length} / ${Ee.maxTextLength}`
              })]
            }), Ce && (0, ke.jsx)(TE, {
              files: Se,
              onChange: Ie,
              limits: Ee,
              disabled: De
            }), Xe && (0, ke.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: Pe("feedback:playerReportNote")
            })]
          })
        }), null !== ne && (0, ke.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: Pe(ne, We)
        })]
      })
    }

    function qE() {
      const [ee, Me] = (0, Be.useState)(gE);
      return (0, Be.useEffect)((() => {
        const ee = () => {
          Me(gE())
        };
        return ee(), Pe = ee, NE.add(Pe), () => {
          NE.delete(Pe)
        };
        var Pe
      }), []), ee
    }

    function zE() {
      ! function() {
        try {
          If = rf()
        } catch (ee) {
          If = null, console.warn("The player report's viewport wasn't read", ee)
        }
      }(), OM.NotificationProvider.showCustomPopup({
        body: ee => (0, ke.jsx)(HE, {
          close: ee
        }),
        middleScreenPopupClassName: "PlayerFeedbackPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        unlockPointerKey: "playerFeedbackForm"
      })
    }
    const pE = (0, Be.lazy)((() => Pe.e(320).then((() => Pe(43861))).then((ee => ({
        default: ee.BloxdInformation
      }))))),
      cE = (0, Be.lazy)(Bf);

    function jE(ee) {
      return ee ? "general" : "account"
    }
    const sE = new Map,
      hE = (0, Be.memo)((function(ee) {
        let {
          show: Me,
          setBeforeResumeCallback: Pe
        } = ee;
        (0, Se.c)();
        const {
          gameState: fe,
          openSettingsCategory: Ee
        } = (0, ae.o)(["gameState", "openSettingsCategory"]), {
          userContext: Ne
        } = (0, ue.c)(), {
          t: ge
        } = (0, Fe.A)(), Ke = (0, Re.c)(), ie = function() {
          if (qE()) return {
            faIcon: "bug",
            title: "feedback:entry",
            onClick: zE,
            padDestructive: !1
          }
        }(), de = (0, Ze.k)("minChunkAddDist"), me = "inGame" === fe, [ve, ne] = (0, Be.useState)(jE(me)), [Ae, oe] = (0, Be.useState)(null), [Xe, le] = (0, Be.useState)([]), Ge = (0, Be.useRef)(function() {
          const ee = new Date,
            Me = 6 * (ee.getMonth() + ee.getDate()) % WM.A.length;
          return [...WM.A, ...WM.A].slice(Me, Me + 6)
        }()), Ve = (0, Be.useRef)(null), ye = (0, Be.useRef)(null), Le = (0, kP.i)(pB.j, (0, pB.b)()), Ce = Object.keys(Pf).filter((ee => {
          switch (ee) {
            case "replayViewer":
              return me;
            case "developerTools":
              return Ne.playerHasRank("developer") || !1;
            case "texturePack":
              return re.featureFlags.settings.canChangeTexturePack;
            case "rd":
              return re.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return re.featureFlags.useSocialFeatures || null !== Ne.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== Je.siteUsed;
            case "controller":
              return re.featureFlags.useControllerSupport && (Le || "controller" === ve);
            default:
              return !0
          }
        }));
        (0, kP.h)("toggleFullCoordinateOverlay", (() => {
          const ee = pP("showCoordinates") && pP("showChunkCoordinates") && pP("showFPS");
          cP("showCoordinates", !ee), cP("showChunkCoordinates", !ee), cP("showFPS", !ee), Ke()
        })), (0, kP.h)("updatedChunkLoadDist", (() => {
          Ke()
        })), (0, Be.useEffect)((() => {
          if (oe(null), null === ae.d.get("openSettingsCategory")) {
            const ee = (0, Ef.j)() ? sE.get(me) : void 0;
            ne(ee && Ce.includes(ee) ? ee : jE(me))
          }
        }), [Me]), (0, Be.useEffect)((() => {
          if (Me && ye.current) return function(ee) {
            if (Ff) return () => {};
            let Me = null,
              Pe = null;
            const Be = () => {
                var ee;
                null !== Pe && (clearTimeout(Pe), Pe = null), null === (ee = Me) || void 0 === ee || ee.disconnect(), Me = null
              },
              fe = () => {
                const Me = kf(ee);
                null !== Me && (Ff = !0, Be(), (0, nM.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: Rf(window.location.hostname, Of(Me))
                }))
              };
            return Pe = setTimeout((() => {
              Pe = null, fe(), Ff || (Me = new MutationObserver(fe), Me.observe(ee, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), Be
          }(ye.current)
        }), [Me]), (0, Be.useEffect)((() => {
          null !== Ee && (ne(Ee), sE.set(me, Ee), ae.d.set({
            openSettingsCategory: null
          }))
        }), [Ee, me]), (0, Be.useLayoutEffect)((() => {
          Ve.current && (Ve.current.scrollTop = 0)
        }), [ve, Me]), (0, Be.useEffect)((() => {
          "updateLog" === ve && (0, be.e)().then(le)
        }), [ve]), (0, Be.useEffect)((() => {
          if ((0, yP.M)(de)) return;
          const [ee, Me] = (0, EB.e)(), [Pe, Be] = (0, wP.e)(de), fe = (0, Mf.f)(de[0], ee, Pe), Ee = (0, Mf.f)(de[1], Me, Be);
          Ie.gameBridge.send("setChunkAddDistance", {
            horizontal: fe,
            vertical: Ee
          })
        }), [de]);
        const We = (0, Be.useCallback)((async () => {
          Ae && (await Ae(), oe(null))
        }), [Ae]);

        function Ye() {
          ae.d.set({
            openEverythingMenuName: null
          })
        }
        return (0, Be.useEffect)((() => {
          Pe((() => We))
        }), [We, Pe]), (0, ke.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: Me ? {} : {
            display: "none"
          },
          children: [(0, ke.jsx)(Oe, {
            columnRef: ye,
            shown: Me,
            items: Ce.map((ee => {
              const Me = Pf[ee].icon;
              return {
                id: ee,
                faIcon: "string" === typeof Me ? Me : void 0,
                iconElement: "string" === typeof Me ? void 0 : (0, ke.jsx)(Me, {}),
                title: ge(Pf[ee].displayName),
                redDot: !1
              }
            })),
            link: ie,
            selectedItemId: ve,
            onClick: ee => {
              !async function(ee) {
                await We(), ne(ee), sE.set(me, ee)
              }(ee)
            }
          }), (0, ke.jsxs)("div", {
            ref: Ve,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === ve && (0, ke.jsx)(tM, {
              showing: Me,
              inGame: me
            }), "general" === ve && (0, ke.jsx)(gP, {
              inGame: me
            }), "audio" === ve && (0, ke.jsx)(UP, {}), "notifications" === ve && (0, ke.jsx)(oP, {}), "graphics" === ve && (0, ke.jsx)(fB, {
              minChunkAddDist: null !== de && void 0 !== de ? de : [2, 2],
              getValue: pP,
              onChange: cP,
              setApplySettingsCallback: oe
            }), "controls" === ve && (0, ke.jsx)(NB.g, {}), "crosshair" === ve && (0, ke.jsx)(qB, {
              showing: Me
            }), "controller" === ve && re.featureFlags.useControllerSupport && (0, ke.jsx)(zB.e, {}), re.featureFlags.settings.canChangeTexturePack && "texturePack" === ve && (0, ke.jsx)(cB.e, {
              setApplySettingsCallback: oe
            }), re.featureFlags.settings.canUseShaderPacks && "rd" === ve && (0, ke.jsx)(Be.Suspense, {
              fallback: null,
              children: (0, ke.jsx)(cE, {
                setApplySettingsCallback: oe
              })
            }), "updateLog" === ve && (0, ke.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, ke.jsx)("div", {
                className: "UpdateLogsContainer",
                children: Xe.map(((ee, Me) => (0, ke.jsx)(De.d, {
                  updateLog: ee,
                  index: Me,
                  close: Ye
                }, Me)))
              })
            }), "information" === ve && (0, ke.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, ke.jsx)(Be.Suspense, {
                fallback: null,
                children: (0, ke.jsx)(pE, {})
              })
            }), "alternativeDomains" === ve && (0, ke.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, ke.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: ge("settingsMenu:unblockedDomainsDescription")
              }), (0, ke.jsx)("div", {
                className: "AlternativeDomainsList",
                children: Ge.current.map((ee => (0, ke.jsxs)(Ue.h, {
                  onClick: () => {
                    window.open(`https://${ee}`)
                  },
                  children: [(0, ke.jsx)(Qe.c, {
                    name: "arrow-up-right-from-square"
                  }), " ", ee]
                }, ee)))
              })]
            }), "replayViewer" === ve && (0, ke.jsx)(ef, {}), "developerTools" === ve && (0, ke.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, ke.jsx)(we, {
                setApplySettingsCallback: oe
              })
            }), null !== Ae && (0, ke.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, ke.jsx)(Ue.h, {
                className: "SettingsMenuRightFooterButton",
                onClick: We,
                children: ge("general:apply")
              })
            })]
          })]
        })
      }));
    var tE = Pe(3839),
      eN = Pe(1826),
      MN = Pe(3239),
      PN = Pe(5285);
    const BN = (0, Be.lazy)((() => Promise.resolve().then((() => Pe(5678))).then((ee => (ee.needGameClientAfterPaint(), (0, tE.d)((ee => ee.loadCharacterCustomisationUI()), (ee => ee.CharacterCustomisationUI))))))),
      fN = "openCustomisationTab";

    function EN(ee) {
      var Me, Pe, fe;
      let {
        show: Ee
      } = ee;
      const {
        userContext: Ne
      } = (0, ue.c)(), Qe = (0, je.usePurchasesAllowed)(), Fe = (0, Be.useRef)(null);
      var ge, Ue;
      Ne !== Xe.NULL_USER_CONTEXT && (null === (Me = Fe.current) || void 0 === Me ? void 0 : Me.whamm) !== Ne.whamm && (Fe.current = {
        whamm: Ne.whamm,
        mountKey: (null !== (ge = null === (Ue = Fe.current) || void 0 === Ue ? void 0 : Ue.mountKey) && void 0 !== ge ? ge : -1) + 1
      });
      const [Ke, ie] = (0, Be.useState)("characters");
      if ((0, kP.h)(fN, ie), !Ee) return null;
      const de = null !== (0, eN.f)(Date.now()),
        me = Ne.getOwnedCosmeticPacks(),
        Re = WM.ec.filter((ee => "pet" === ee || "aura" === ee || "hands" === ee ? de || (0, MN.l)(ee).some((Me => Me !== `${ee}_none` && (0, MN.A)(ee, Me, me))) : "cape" !== ee && "nameColour" !== ee || (0, xe.c)(Ne.getPlayerRanks()) || Qe)).map((ee => ({
          id: ee,
          faIcon: WM.J[ee],
          title: WM.N[ee],
          redDot: !1
        })));
      return (0, ke.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, ke.jsx)(Oe, {
          items: Re,
          selectedItemId: Ke,
          onClick: ee => {
            ie(ee)
          }
        }), (0, ke.jsx)("div", {
          className: "MenuBody",
          children: (0, ke.jsx)(Be.Suspense, {
            fallback: (0, ke.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, ke.jsx)(ne.d, {})
            }),
            children: (0, ke.jsx)(BN, {
              selectedTab: Ke,
              noWebGlFallback: QN
            }, null !== (Pe = null === (fe = Fe.current) || void 0 === fe ? void 0 : fe.mountKey) && void 0 !== Pe ? Pe : 0)
          })
        })]
      })
    }

    function NN() {
      const {
        t: ee
      } = (0, Fe.A)();
      return (0, ke.jsx)("div", {
        className: "CharacterCustomisationNoWebGl SmallTextBold",
        children: ee((0, PN.f)((0, PN.b)()))
      })
    }
    const QN = (0, ke.jsx)(NN, {});
    var FN = Pe(1721),
      gN = Pe(1727),
      UN = Pe(36108),
      KN = Pe(5522),
      kN = Pe(4866),
      iN = Pe(4943),
      dN = Pe(10215),
      mN = Pe(36113),
      ON = Pe(36124),
      RN = Pe(2261),
      uN = Pe(6053);

    function ZN(ee) {
      let {
        item: Me,
        size: Pe
      } = ee;
      const {
        image: Be,
        schematicId: fe,
        imageColour: Ee
      } = Me;
      if (fe) return (0, ke.jsx)("div", {
        className: "ShopSchematic",
        style: Pe && {
          width: `${Pe.width}rem`,
          height: `${Pe.height}rem`
        },
        children: (0, ke.jsx)(uN.b, {
          game: {
            schematicId: fe
          }
        })
      });
      var Ne, Fe, ge;
      if ((0, RN.h)(Be)) return Pe ? (0, ke.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${Pe.width}rem`,
          height: "0",
          minHeight: `${Pe.height}rem`
        },
        children: (0, ke.jsx)(RN.d, {
          itemName: Be,
          amount: null !== (Ne = Me.amount) && void 0 !== Ne ? Ne : 0,
          amountFontSize: Pe.height / 4 + "rem",
          enchantmentTier: null === (Fe = Me.enchant) || void 0 === Fe ? void 0 : Fe.tier
        })
      }) : (0, ke.jsx)(RN.d, {
        itemName: Be,
        amount: 0,
        enchantmentTier: null === (ge = Me.enchant) || void 0 === ge ? void 0 : ge.tier
      });
      const Ue = Be.slice(-4);
      return ".jpg" === Ue || ".png" === Ue ? (0, ke.jsx)(SN, {
        image: Be,
        width: null === Pe || void 0 === Pe ? void 0 : Pe.width
      }) : (0, ke.jsx)(Qe.c, {
        name: Be,
        className: "SelectedItemImage",
        style: {
          color: Ee
        }
      })
    }

    function SN(ee) {
      let {
        image: Me,
        width: Pe
      } = ee;
      const {
        gameNameWithVariation: Be
      } = (0, fP.h)("connectedGame"), fe = Me.endsWith(".jpg");
      return (0, ke.jsx)("img", {
        className: Ne()({
          ShopPixelImage: !fe
        }),
        style: void 0 === Pe ? void 0 : {
          width: `${fe?1.6*Pe:Pe}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,Te.Sb)(Be)}/${Me}`,
        alt: Me,
        draggable: !1
      })
    }
    var rN = Pe(2242),
      IN = Pe(1426),
      DN = Pe(1938),
      bN = Pe(10294),
      vN = Pe(3536),
      nN = Pe(3538),
      AN = Pe(36127);
    const aN = [{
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

    function oN(ee) {
      for (const {
          threshold: Me,
          suffix: Pe
        }
        of aN)
        if (ee >= Me) {
          const Be = ee / Me;
          return Be >= 100 ? `${Math.floor(Be)}${Pe}` : Be >= 10 ? `${Be.toFixed(1).replace(/\.0$/,"")}${Pe}` : `${Be.toFixed(2).replace(/\.?0+$/,"")}${Pe}`
        } return String(ee)
    }
    const wN = {
        normal: "0.8em",
        big: "1em"
      },
      JN = (0, Be.memo)((function(ee) {
        let {
          item: Me,
          amount: Pe = 0,
          size: Be = "normal",
          tier: fe = null
        } = ee;
        return (0, ke.jsx)("div", {
          className: Ne()("SmpSlot", `SmpSlot-${Be}`),
          children: Me && (0, ke.jsx)(RN.d, {
            itemName: Me,
            amount: Pe > 1 ? Pe : 0,
            amountFontSize: wN[Be],
            enchantmentTier: fe
          })
        })
      }));

    function XN(ee) {
      let {
        amount: Me,
        exact: Pe = !1,
        className: Be
      } = ee;
      return (0, ke.jsxs)("span", {
        className: Ne()("SmpGold", Be),
        children: [(0, ke.jsx)("span", {
          className: "SmpCoin",
          children: (0, ke.jsx)(RN.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), Pe ? Me.toLocaleString("en-US") : oN(Me)]
      })
    }

    function lN(ee) {
      let {
        count: Me = 5,
        grid: Pe = !1
      } = ee;
      return (0, ke.jsx)("div", {
        className: Pe ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: Me
        }, ((ee, Me) => (0, ke.jsxs)("div", {
          className: Ne()(Pe ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, ke.jsx)("div", {
            className: Ne()("SmpSlot", Pe ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, ke.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, ke.jsx)("b", {}), (0, ke.jsx)("small", {})]
          }), (0, ke.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, Me)))
      })
    }

    function GN(ee) {
      let {
        title: Me,
        children: Pe
      } = ee;
      return (0, ke.jsxs)("div", {
        className: "SmpEmpty",
        children: [(0, ke.jsx)("b", {
          children: Me
        }), Pe && (0, ke.jsx)("small", {
          children: Pe
        })]
      })
    }

    function VN(ee) {
      let {
        entry: Me
      } = ee;
      return (0, ke.jsx)(GN, {
        title: (0, ke.jsx)(rN.e, {
          text: Me.item.customTitle
        }),
        children: (0, ke.jsx)(rN.e, {
          text: Me.item.description
        })
      })
    }

    function yN(ee) {
      return (0, ke.jsx)(RE.d, {
        ...ee,
        className: Ne()("SmpChoice", ee.className),
        reselectable: !0
      })
    }

    function LN() {
      return (0, ke.jsx)("span", {
        className: "SmpLoader",
        children: (0, ke.jsx)(ne.d, {})
      })
    }

    function CN(ee) {
      let {
        value: Me,
        onChange: Pe,
        min: fe = 1,
        max: Ee,
        step: Ne = 1,
        label: Qe
      } = ee;
      const Fe = (0, Be.useRef)(null),
        ge = (0, Be.useRef)(Me);
      ge.current = Me;
      const [Ue, Ke] = (0, Be.useState)(null), ie = ee => Math.max(fe, Math.min(Ee, Math.floor(ee))), de = ee => {
        const Me = ge.current,
          Be = "function" === typeof Ne ? Ne(Me, ee) : Ne,
          fe = ie(Me + Be * ee);
        ge.current = fe, Pe(fe)
      };
      (0, Be.useEffect)((() => {
        if (null === Ue) return;
        let ee;
        const Me = () => {
            Ke(null)
          },
          Pe = setTimeout((() => {
            ee = setInterval((() => {
              de(Ue);
              const ee = ge.current;
              (Ue > 0 ? ee >= Ee : ee <= fe) && Me()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", Me), window.addEventListener("pointercancel", Me), window.addEventListener("blur", Me), () => {
          clearTimeout(Pe), clearInterval(ee), window.removeEventListener("pointerup", Me), window.removeEventListener("pointercancel", Me), window.removeEventListener("blur", Me)
        }
      }), [Ue]), (0, Be.useEffect)((() => {
        const ee = Fe.current;
        ee && document.activeElement !== ee && ee.value !== String(Me) && (ee.value = String(Me))
      }), [Me]), (0, Be.useEffect)((() => {
        const ee = Fe.current;
        if (!ee) return;
        const Me = () => {
          ee.value = String(ge.current)
        };
        return ee.addEventListener("blur", Me), () => {
          ee.removeEventListener("blur", Me)
        }
      }), []);
      const me = ee => (0, ke.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${ee>0?"More":"Less"} ${Qe}`,
        disabled: ee > 0 ? Me >= Ee : Me <= fe,
        onPointerDown: Me => {
          0 === Me.button && (de(ee), Ke(ee))
        },
        onKeyDown: Me => {
          "Enter" !== Me.key && " " !== Me.key || de(ee)
        },
        onContextMenu: ee => {
          ee.preventDefault()
        },
        children: ee > 0 ? "+" : "\u2212"
      });
      return (0, ke.jsxs)("div", {
        className: "SmpStepper",
        children: [me(-1), (0, ke.jsx)(ve.d, {
          className: "SmpStepperInput",
          domRef: Fe,
          defaultValue: String(Me),
          ariaLabel: Qe,
          type: "text",
          blurOnEnter: !0,
          onValueChange: ee => {
            const Me = ee.replace(/[^\d]/g, "");
            Fe.current && Me !== ee && (Fe.current.value = Me), "" !== Me && Pe(ie(Number(Me)))
          }
        }), me(1)]
      })
    }

    function WN(ee) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, ee))) - 1))
    }
    var YN = Pe(36133),
      TN = Pe(1408);
    const xN = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    TN.x, Te.Gc.length;
    new Map;
    var HN = Pe(4737);

    function qN(ee, Me) {
      var Pe;
      return Me && (null === (Pe = ee[Me]) || void 0 === Pe ? void 0 : Pe.smp) || null
    }

    function zN(ee, Me) {
      const Pe = [];
      for (const fe of (0, AN.n)(ee)) {
        var Be;
        const Ee = ee[fe];
        (null === (Be = Ee.smp) || void 0 === Be ? void 0 : Be.kind) === Me && Pe.push({
          key: fe,
          item: Ee,
          meta: Ee.smp
        })
      }
      return Pe
    }

    function pN(ee, Me) {
      var Pe;
      return null !== (Pe = zN(ee, Me)[0]) && void 0 !== Pe ? Pe : null
    }
    const cN = "50% 0% 50% 0%",
      jN = [{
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

    function sN(ee) {
      const Me = ee - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: Pe,
          suffix: Be
        }
        of jN)
        if (Me >= Pe) return `${Math.floor(Me/Pe)}${Be}`;
      return "<1s"
    }

    function hN(ee) {
      const Me = ee.map(dN.f),
        Pe = [];
      return Me.forEach(((ee, Be) => {
        const fe = function(ee) {
            const Me = ee.match(/\d+/);
            return Me ? Number(Me[0]) : 0
          }(ee),
          Ee = Be === Me.length - 1;
        (Ee || 1 === fe || 10 === fe || 100 === fe) && Pe.push({
          label: ee,
          quantity: fe,
          isAll: Ee
        })
      })), Pe
    }
    let tN = null;

    function eQ(ee, Me) {
      const Pe = Me.trim().toLowerCase();
      if (!Pe) return [];
      const Be = ee => {
          if (ee === Pe) return 0;
          if (ee.startsWith(Pe)) return 1;
          const Me = ee.indexOf(Pe);
          return -1 === Me ? -1 : 2 + Me
        },
        fe = [];
      for (const Qe of ee) {
        const ee = [Be(Qe.lowerLabel), Be(Qe.lowerName)].filter((ee => -1 !== ee));
        ee.length && fe.push({
          item: Qe,
          rank: Math.min(...ee)
        })
      }
      if (fe.length > 0) return fe.sort(((ee, Me) => ee.rank - Me.rank)).map((ee => ee.item));
      const Ee = [...Pe],
        Ne = ee => {
          let Me = 0;
          for (const Pe of Ee) {
            if (Me = ee.indexOf(Pe, Me), -1 === Me) return !1;
            Me++
          }
          return !0
        };
      return ee.filter((ee => Ne(ee.lowerLabel) || Ne(ee.lowerName)))
    }

    function MQ(ee, Me) {
      var Pe;
      return null !== (Pe = null === ee || void 0 === ee ? void 0 : ee[Me]) && void 0 !== Pe ? Pe : Me
    }

    function PQ(ee, Me) {
      const Pe = ee.userInput;
      return void 0 !== Me && "dropdown" === (null === Pe || void 0 === Pe ? void 0 : Pe.type) && Pe.dropdownOptions.map(dN.f).includes(Me) ? Me : function(ee) {
        const Me = ee.userInput;
        if ("dropdown" !== (null === Me || void 0 === Me ? void 0 : Me.type) || 0 === Me.dropdownOptions.length) return null;
        const Pe = Me.dropdownOptions.map(dN.f);
        return Me.initialValue && Pe.includes(Me.initialValue) ? Me.initialValue : Pe[Pe.length - 1]
      }(ee)
    }

    function BQ(ee) {
      return void 0 === ee ? "" : JSON.stringify(ee)
    }
    const fQ = (0, Be.createContext)(null);

    function EQ() {
      return (0, Be.useContext)(fQ)
    }
    var NQ = Pe(3920);
    const QQ = (0, Be.memo)((function(ee) {
        let {
          name: Me,
          label: Pe,
          onPick: Be
        } = ee;
        return (0, ke.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: Pe,
          onClick: () => {
            Be(Me)
          },
          children: [(0, ke.jsx)(JN, {
            item: Me,
            size: "big"
          }), (0, ke.jsx)("span", {
            children: Pe
          })]
        })
      })),
      FQ = (0, Be.memo)((function(ee) {
        let {
          items: Me,
          query: Pe,
          onPick: fe
        } = ee;
        const {
          t: Ee
        } = (0, Fe.A)(), [Ne, Qe] = (0, Be.useState)(new Set), ge = (0, Be.useMemo)((() => function(ee) {
          const Me = new Map;
          for (const Pe of ee) {
            let ee = Me.get(Pe.category);
            ee || (ee = [], Me.set(Pe.category, ee)), ee.push(Pe)
          }
          return [...xN, "other"].filter((ee => Me.has(ee))).map((ee => ({
            category: ee,
            items: Me.get(ee)
          })))
        }(Me)), [Me]), Ue = (0, Be.useMemo)((() => eQ(Me, Pe).slice(0, 60)), [Me, Pe]);
        return Pe.trim() ? 0 === Ue.length ? (0, ke.jsx)(GN, {
          title: Ee("smpShop:noItemsFound", {
            query: Pe.trim()
          }),
          children: Ee("smpShop:tryShorterName")
        }) : (0, ke.jsx)(NQ.c, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: cN,
          observerUpdateDeps: [Pe],
          children: Ue.map((ee => (0, ke.jsx)(QQ, {
            name: ee.name,
            label: ee.label,
            onPick: fe
          }, ee.name)))
        }) : (0, ke.jsx)(ke.Fragment, {
          children: ge.map((ee => {
            let {
              category: Me,
              items: Pe
            } = ee;
            const Be = Ne.has(Me) || Pe.length <= 48,
              Fe = Be ? Pe : Pe.slice(0, 48);
            return (0, ke.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, ke.jsxs)("h4", {
                children: [Ee("other" === Me ? "smpShop:otherItems" : `creativeInventory:${Me}`), !Be && (0, ke.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    Qe(new Set([...Ne, Me]))
                  },
                  children: Ee("smpShop:showAll", {
                    count: Pe.length
                  })
                })]
              }), (0, ke.jsx)(NQ.c, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: cN,
                observerUpdateDeps: [Be],
                children: Fe.map((ee => (0, ke.jsx)(QQ, {
                  name: ee.name,
                  label: ee.label,
                  onPick: fe
                }, ee.name)))
              })]
            }, Me)
          }))
        })
      }));

    function gQ(ee, Me) {
      const {
        searched: Pe,
        shown: fe,
        searchFor: Ee,
        loading: Ne
      } = function(ee, Me) {
        var Pe;
        const fe = EQ(),
          [Ee, Ne] = (0, Be.useState)(void 0),
          Qe = (0, Be.useRef)(void 0),
          Fe = (0, Be.useRef)(0),
          ge = (0, Be.useRef)(void 0),
          Ue = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.meta.item) && void 0 !== Pe ? Pe : null,
          Ke = !!ee && fe.isPending(ee.key);
        (0, Be.useEffect)((() => {
          if (!ee || Ke || !Me || void 0 === Ee || Ee === Ue) return;
          const Pe = Ee === Qe.current && fe.gaveUpAt(ee.key) > Fe.current && ge.current !== Ee;
          (Ee !== Qe.current || Pe) && fe.act(ee.key, null !== Ee && void 0 !== Ee ? Ee : "*", Pe) && (Pe && (ge.current = Ee), Qe.current = Ee, Fe.current = Date.now())
        }), [ee, Ke, Me, Ee, Ue, fe]);
        const ke = (0, Be.useCallback)((ee => {
            Qe.current = void 0, ge.current = void 0, Ne(ee)
          }), []),
          ie = void 0 !== Ee && Ee !== Ue && (Ke || Qe.current !== Ee);
        return {
          searched: Ue,
          shown: ie ? Ee : Ue,
          searchFor: ke,
          loading: ie || Ke || null !== Ue && !Me
        }
      }(ee, Me), Qe = (0, Be.useMemo)((() => function() {
        var ee;
        let Me = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const fe = `${(0,HN.j)()}\x1f${Me.join("\x1e")}\x1f${Pe.join("\x1e")}\x1f${JSON.stringify(Be)}`;
        if ((null === (ee = tN) || void 0 === ee ? void 0 : ee.key) === fe) return tN.items;
        const Ee = new Set(Pe),
          Ne = new Set,
          Qe = [],
          Fe = (ee, Me) => {
            var Pe;
            if (!ee || Ne.has(ee) || Ee.has(ee)) return;
            Ne.add(ee);
            const fe = null !== (Pe = Be[ee]) && void 0 !== Pe ? Pe : ee;
            Qe.push({
              name: ee,
              label: fe,
              lowerLabel: fe.toLowerCase(),
              lowerName: ee.toLowerCase(),
              category: Me
            })
          };
        for (const Ue of (0, YN.creativeItemIds)()) {
          var ge;
          (0, YN.itemIsDisabled)(Ue, !0, !0, !1) || (0, YN.showOnlyInCreativeSearch)(Ue) || Fe((0, HN.h)(Ue), null !== (ge = (0, YN.creativeCategoryOf)(Ue)) && void 0 !== ge ? ge : "other")
        }
        for (const Ue of Me) Fe(Ue, "other");
        return tN = {
          key: fe,
          items: Qe
        }, Qe
      }(null === ee || void 0 === ee ? void 0 : ee.meta.extra, null === ee || void 0 === ee ? void 0 : ee.meta.excluded, null === ee || void 0 === ee ? void 0 : ee.meta.names)), [null === ee || void 0 === ee ? void 0 : ee.meta.extra, null === ee || void 0 === ee ? void 0 : ee.meta.excluded, null === ee || void 0 === ee ? void 0 : ee.meta.names]), [Fe, ge] = (0, Be.useState)(""), [Ue, Ke] = (0, Be.useState)(0), [ke, ie] = (0, Be.useState)("recent"), de = (0, Be.useCallback)((ee => {
        ge(""), Ke((ee => ee + 1)), Ee(ee)
      }), [Ee]), me = "browse" === ke || "" !== Fe.trim();
      return {
        searched: Pe,
        shown: fe,
        searchFor: Ee,
        loading: Ne,
        catalogue: Qe,
        names: null === ee || void 0 === ee ? void 0 : ee.meta.names,
        query: Fe,
        setQuery: ge,
        searchBoxKey: Ue,
        pickItem: de,
        setView: ie,
        browsing: me
      }
    }

    function UQ(ee) {
      let {
        browser: Me,
        children: Pe
      } = ee;
      const {
        t: Be
      } = (0, Fe.A)(), fe = EQ();
      return (0, ke.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, ke.jsx)("div", {
          className: "SmpSearch",
          children: (0, ke.jsx)(ve.d, {
            className: "SmpSearchInput",
            placeholderText: Be("smpShop:searchPlaceholder"),
            defaultValue: Me.query,
            onValueChange: ee => {
              Me.setQuery(ee), Me.searched && ee.trim() && Me.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const ee = eQ(Me.catalogue, Me.query)[0];
              ee ? Me.pickItem(ee.name) : Me.query.trim() && fe.notify(Be("smpShop:noItemsFound", {
                query: Me.query.trim()
              }))
            }
          }, Me.searchBoxKey)
        }), Pe]
      })
    }

    function KQ(ee) {
      let {
        browser: Me,
        recentLabel: Pe,
        children: Be
      } = ee;
      const {
        t: fe
      } = (0, Fe.A)();
      return (0, ke.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, ke.jsx)(yN, {
          options: [{
            value: "recent",
            label: Pe
          }, {
            value: "browse",
            label: fe("smpShop:browseItems")
          }],
          value: Me.browsing ? "browse" : "recent",
          onChange: Me.setView,
          ariaLabel: fe("smpShop:show")
        }), !Me.browsing && Be]
      })
    }

    function kQ(ee) {
      let {
        item: Me,
        names: Pe,
        summary: Be,
        onBack: fe,
        children: Ee
      } = ee;
      const {
        t: Ne
      } = (0, Fe.A)();
      return (0, ke.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, ke.jsx)(Ue.e, {
          className: "SmpBackButton",
          onClick: fe,
          children: Ne("general:back")
        }), (0, ke.jsx)(JN, {
          item: Me,
          size: "big"
        }), (0, ke.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, ke.jsx)("b", {
            children: MQ(Pe, Me)
          }), Be && (0, ke.jsx)("small", {
            children: Be
          })]
        }), Ee]
      })
    }

    function iQ(ee) {
      let {
        browser: Me,
        className: Pe,
        action: Be,
        above: fe,
        list: Ee,
        summary: Qe,
        recentLabel: Fe,
        listControls: ge,
        onBack: Ue
      } = ee;
      return (0, ke.jsxs)("div", {
        className: Ne()("SmpScreen", Pe),
        children: [(0, ke.jsx)(UQ, {
          browser: Me,
          children: Be
        }), Me.shown && (0, ke.jsx)(kQ, {
          item: Me.shown,
          names: Me.names,
          summary: !Me.loading && Qe,
          onBack: () => {
            null === Ue || void 0 === Ue || Ue(), Me.searchFor(null)
          },
          children: ge
        }), fe, Me.shown ? Ee : (0, ke.jsxs)(ke.Fragment, {
          children: [(0, ke.jsx)(KQ, {
            browser: Me,
            recentLabel: Fe,
            children: ge
          }), Me.browsing ? (0, ke.jsx)(FQ, {
            items: Me.catalogue,
            query: Me.query,
            onPick: Me.pickItem
          }) : Ee]
        })]
      })
    }

    function dQ(ee, Me) {
      const Pe = ee.map((ee => {
        let {
          meta: Me
        } = ee;
        return Me.pricePerItem
      }));
      return "min" === Me ? Math.min(...Pe) : Math.max(...Pe)
    }
    var mQ = Pe(7783);
    const OQ = (0, Be.memo)((function(ee) {
      var Me;
      const {
        t: Pe
      } = (0, Fe.A)(), Be = null === ee.seller, fe = ee.quantity * ee.pricePerItem;
      return (0, ke.jsxs)("div", {
        className: ee.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, ke.jsx)(JN, {
          item: ee.item,
          amount: ee.quantity,
          size: ee.grid ? "big" : "normal",
          tier: ee.tier
        }), (0, ke.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, ke.jsx)("b", {
            children: (0, ke.jsx)(rN.e, {
              text: null !== (Me = ee.title) && void 0 !== Me ? Me : `${ee.quantity}x ${ee.item}`
            })
          }), (0, ke.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, ke.jsx)("span", {
              children: Be ? Pe("smpShop:you") : (0, ke.jsx)(rN.e, {
                text: [{
                  entityName: ee.seller
                }]
              })
            }), (0, ke.jsx)("span", {
              children: Pe("smpShop:timeLeft", {
                time: sN(ee.expiresAt)
              })
            })]
          })]
        }), (0, ke.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, ke.jsx)(XN, {
            amount: ee.pricePerItem
          }), (0, ke.jsx)("small", {
            children: Pe("smpShop:each")
          })]
        }), (0, ke.jsx)(Ue.h, {
          className: "SmpBuyButton",
          disabled: Be || !ee.canAfford && !ee.busy,
          loading: ee.busy,
          onClick: () => {
            ee.onBuy(ee.itemKey)
          },
          children: Be ? Pe("smpShop:yours") : (0, ke.jsx)(XN, {
            amount: fe
          })
        })]
      })
    }));

    function RQ(ee) {
      let {
        view: Me,
        onChange: Pe
      } = ee;
      const {
        t: Be
      } = (0, Fe.A)();
      return (0, ke.jsx)(RE.d, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: Be("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, ke.jsx)(Qe.c, {
            name: "list"
          }),
          ariaLabel: Be("smpShop:listView")
        }, {
          value: "grid",
          label: (0, ke.jsx)(Qe.c, {
            name: "grid-2"
          }),
          ariaLabel: Be("smpShop:gridView")
        }],
        value: Me,
        onChange: Pe
      })
    }

    function uQ(ee) {
      let {
        entries: Me,
        view: Pe
      } = ee;
      const {
        t: Be
      } = (0, Fe.A)(), fe = EQ(), Ee = "grid" === Pe;
      return (0, ke.jsxs)(ke.Fragment, {
        children: [!Ee && (0, ke.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, ke.jsx)("span", {}), (0, ke.jsx)("span", {
            children: Be("smpShop:columnItem")
          }), (0, ke.jsx)("span", {
            children: Be("smpShop:columnPriceEach")
          }), (0, ke.jsx)("span", {
            children: Be("smpShop:columnTotal")
          })]
        }), (0, ke.jsx)(NQ.c, {
          lazyLoadedClassName: Ee ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: cN,
          observerUpdateDeps: [Me.length],
          children: Me.map((ee => {
            var Me, Pe;
            let {
              key: Be,
              item: Ne,
              meta: Qe
            } = ee;
            const Fe = Qe.quantity * Qe.pricePerItem;
            return (0, ke.jsx)(OQ, {
              itemKey: Be,
              item: Qe.item,
              title: Ne.customTitle,
              quantity: Qe.quantity,
              pricePerItem: Qe.pricePerItem,
              seller: Qe.seller,
              expiresAt: Qe.expiresAt,
              tier: null !== (Me = null === (Pe = Ne.enchant) || void 0 === Pe ? void 0 : Pe.tier) && void 0 !== Me ? Me : null,
              busy: fe.isPending(Be) || null !== Qe.seller && !1 === Ne.canBuy,
              canAfford: fe.canAfford(Ne, Fe),
              grid: Ee,
              onBuy: fe.act
            }, Be)
          }))
        }, Pe)]
      })
    }
    const ZQ = [1, 10, 100],
      SQ = [1, 10, 100, 999];

    function rQ(ee) {
      var Me, Pe, fe, Ee, ge, Ke, ie, de, me, Oe;
      const {
        t: Re
      } = (0, Fe.A)(), ue = EQ(), {
        creator: Ze,
        mode: Se
      } = ee, [re, Ie] = (0, Be.useState)(null !== (Me = null === Ze || void 0 === Ze ? void 0 : Ze.meta.item) && void 0 !== Me ? Me : null), [De, be] = (0, Be.useState)(1), [ne, Ae] = (0, Be.useState)(0), [ae, oe] = (0, Be.useState)(""), [we, Je] = (0, Be.useState)(0), Xe = (0, Be.useRef)(re), le = (0, Be.useRef)(!1), [Ge, Ve] = (0, Be.useState)(!1), ye = null !== (Pe = null === Ze || void 0 === Ze ? void 0 : Ze.meta.item) && void 0 !== Pe ? Pe : null, Le = null !== (fe = null === Ze || void 0 === Ze ? void 0 : Ze.meta.owned) && void 0 !== fe ? fe : 0;
      (0, Be.useEffect)((() => {
        ee.searching || null === ye || ye === Xe.current || (Xe.current = ye, le.current = !1, Ie(ye), Ae(0), be("list" === Se ? Math.max(1, Le) : 1))
      }), [ye, ee.searching]);
      const Ce = !!Ze && !!re && Ze.meta.item === re,
        We = Ce ? Ze.meta.owned : null !== (Ee = null === (ge = ee.inventory) || void 0 === ge || null === (Ke = ge.find((ee => ee.item === re))) || void 0 === Ke ? void 0 : Ke.quantity) && void 0 !== Ee ? Ee : 0,
        Ye = "list" === Se ? Math.max(1, We) : 45954,
        Te = null !== (ie = ee.prices[0]) && void 0 !== ie ? ie : null,
        xe = ee.prices.length ? Math.round(ee.prices.reduce(((ee, Me) => ee + Me), 0) / ee.prices.length) : null,
        He = null === (de = ee.inventory) || void 0 === de || null === (me = de.find((ee => ee.item === re))) || void 0 === me ? void 0 : me.sellPrice;
      (0, Be.useEffect)((() => {
        var ee;
        Ce && (be((ee => "list" === Se ? Math.min(Math.max(1, ee), Math.max(1, We)) : ee)), le.current || Ae(null !== (ee = null !== Te && void 0 !== Te ? Te : xe) && void 0 !== ee ? ee : Math.max(1, null !== He && void 0 !== He ? He : 1)))
      }), [Ce, We, re, Te, xe]);
      const qe = ee => {
          le.current = !0, Ae(ee)
        },
        ze = Me => {
          var Pe, Be, fe;
          Xe.current = Me, le.current = !1, Ve(!1), oe(""), Je((ee => ee + 1)), Ie(Me), Ae(0), be("list" === Se && null !== (Pe = null === (Be = ee.inventory) || void 0 === Be || null === (fe = Be.find((ee => ee.item === Me))) || void 0 === fe ? void 0 : fe.quantity) && void 0 !== Pe ? Pe : 1), (null === Ze || void 0 === Ze ? void 0 : Ze.meta.item) !== Me && ee.onPickItem(Me)
        },
        pe = De * ne,
        ce = "list" === Se && null !== Ze && void 0 !== Ze && Ze.meta.fee ? function(ee, Me) {
          const Pe = Math.max(0, Me - ee.taxFreeAllowance);
          return Math.ceil(Math.round(Pe * ee.rate * 1e6) / 1e6)
        }(Ze.meta.fee, pe) : 0,
        je = !!Ze && ue.isPending(Ze.key),
        se = Ce && !ee.searching && De >= 1 && ne >= 1 && ("order" === Se || We >= De) && !je,
        he = !!re && !Ce && !ee.searching && De >= 1 && ne >= 1,
        te = () => {
          se ? ue.act(Ze.key, `${De}|${ne}`) : he && (ee.onPickItem(re), Ve(!0))
        };
      (0, Be.useEffect)((() => {
        Ge && Ce && !ee.searching && (Ve(!1), te())
      }), [Ge, Ce, ee.searching]);
      const eM = !!re && !Ce && (ee.searching || Ge),
        MM = re ? MQ(ee.names, re) : "",
        PM = (0, Be.useMemo)((() => eQ(ee.catalogue, ae).slice(0, 8)), [ee.catalogue, ae]),
        BM = ("list" === Se ? ZQ.filter((ee => ee < We)) : SQ).map((ee => ({
          value: ee,
          label: String(ee)
        })));
      "list" === Se && We > 0 && BM.push({
        value: We,
        label: Re("smpShop:all", {
          count: We
        })
      });
      const fM = [];
      return null !== Te && (Te > 1 && fM.push({
        value: Te - 1,
        label: Re("smpShop:undercut", {
          price: oN(Te - 1)
        })
      }), fM.push({
        value: Te,
        label: Re("smpShop:lowest", {
          price: oN(Te)
        })
      })), null !== xe && xe !== Te && fM.push({
        value: xe,
        label: Re("smpShop:average", {
          price: oN(xe)
        })
      }), (0, ke.jsxs)("div", {
        className: "SmpTradeForm",
        children: [(0, ke.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, ke.jsx)("b", {
            children: Re("list" === Se ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, ke.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": Re("smpShop:close"),
            onClick: ee.onClose,
            children: (0, ke.jsx)(Qe.c, {
              name: "xmark"
            })
          })]
        }), "list" === Se && (0, ke.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (Oe = ee.inventory) && void 0 !== Oe && Oe.length ? ee.inventory.map((ee => {
            let {
              item: Me,
              quantity: Pe
            } = ee;
            return (0, ke.jsx)("button", {
              type: "button",
              title: Me,
              className: Ne()("SmpPickerSlot", {
                SmpPickerSlotOn: Me === re
              }),
              onClick: () => {
                ze(Me)
              },
              children: (0, ke.jsx)(JN, {
                item: Me,
                amount: Pe
              })
            }, Me)
          })) : (0, ke.jsx)("span", {
            className: "SmpMuted",
            children: Re("smpShop:nothingToList")
          })
        }), ("list" === Se || !re) && (0, ke.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, ke.jsx)(ve.d, {
            className: "SmpSearchInput",
            placeholderText: Re("list" === Se ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: ae,
            onValueChange: oe,
            blurOnEnter: !0,
            onEnter: () => {
              PM[0] && ze(PM[0].name)
            }
          }, we), PM.length > 0 && (0, ke.jsx)("div", {
            className: "SmpPicker",
            children: PM.map((ee => {
              let {
                name: Me
              } = ee;
              return (0, ke.jsx)("button", {
                type: "button",
                title: Me,
                className: Ne()("SmpPickerSlot", {
                  SmpPickerSlotOn: Me === re
                }),
                onClick: () => {
                  ze(Me)
                },
                children: (0, ke.jsx)(JN, {
                  item: Me
                })
              }, Me)
            }))
          })]
        }), re && (0, ke.jsxs)(ke.Fragment, {
          children: [(0, ke.jsxs)("div", {
            className: "SmpPickedName",
            children: [MM, eM && (0, ke.jsx)(LN, {})]
          }), (0, ke.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, ke.jsxs)("div", {
              className: "SmpField",
              children: [(0, ke.jsxs)("span", {
                children: [Re("smpShop:quantity"), "list" === Se && Ce && (0, ke.jsx)("small", {
                  children: Re("smpShop:youHave", {
                    count: We
                  })
                })]
              }), (0, ke.jsx)(CN, {
                value: De,
                onChange: be,
                max: Ye,
                label: Re("smpShop:quantity")
              }), (0, ke.jsx)(yN, {
                options: BM,
                value: De,
                onChange: be,
                ariaLabel: Re("smpShop:quantity")
              })]
            }), (0, ke.jsxs)("div", {
              className: "SmpField",
              children: [(0, ke.jsx)("span", {
                children: Re("smpShop:pricePerItem")
              }), (0, ke.jsx)(CN, {
                value: Math.max(1, ne),
                onChange: qe,
                max: 9999999,
                step: WN,
                label: Re("smpShop:pricePerItem")
              }), (0, ke.jsx)(yN, {
                options: fM,
                value: ne,
                onChange: qe,
                ariaLabel: Re("smpShop:pricePerItem")
              })]
            })]
          }), "list" === Se && (0, ke.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, ke.jsxs)("span", {
              children: [Re("smpShop:youGet"), " ", (0, ke.jsx)(XN, {
                amount: Math.max(0, pe - ce),
                exact: !0
              })]
            }), (0, ke.jsx)("small", {
              children: ce > 0 ? Re("smpShop:listingFee", {
                fee: ce.toLocaleString("en-US")
              }) : Re("smpShop:listingRules")
            })]
          }), (0, ke.jsx)(Ue.v, {
            className: "SmpSubmit",
            disabled: !se && !he && !je,
            loading: je || eM || Ce && ee.searching,
            onClick: te,
            children: "list" === Se ? Re("smpShop:listButton", {
              count: De,
              item: MM
            }) : (0, ke.jsxs)(ke.Fragment, {
              children: [Re("smpShop:orderButton", {
                count: De,
                item: MM
              }), " ", ne >= 1 && (0, ke.jsx)(XN, {
                amount: pe
              })]
            })
          })]
        })]
      })
    }

    function IQ() {
      var ee;
      const {
        t: Me
      } = (0, Fe.A)(), Pe = EQ(), fe = null === (ee = Pe.shopInfo[Pe.categoryKey]) || void 0 === ee ? void 0 : ee.items, Ee = pN(fe, "search"), Ne = pN(fe, "creator"), Qe = zN(fe, "enchantedCreator"), ge = zN(fe, "listing"), Ke = pN(fe, "empty"), ie = gQ(Ee, ge.length > 0 || null !== Ke), {
        searched: de,
        shown: me,
        loading: Oe
      } = ie, [Re, ue] = (0, Be.useState)(!1), [Ze, Se] = function() {
        const [ee, Me] = (0, mQ.c)("smpMarketView", "list");
        return ["grid" === ee ? "grid" : "list", Me]
      }(), re = "grid" === Ze, Ie = (0, Be.useMemo)((() => ge.filter((ee => {
        let {
          meta: Me
        } = ee;
        return null !== Me.seller && Me.item === de
      })).map((ee => {
        let {
          meta: Me
        } = ee;
        return Me.pricePerItem
      })).sort(((ee, Me) => ee - Me))), [ge, de]), De = (0, Be.useMemo)((() => {
        const ee = new Set(ie.catalogue.map((ee => {
          let {
            name: Me
          } = ee;
          return Me
        })));
        return function(ee) {
          for (const Me in ee)
            if ("sell" === ee[Me].smp) return zN(ee[Me].items, "sell").filter((ee => {
              let {
                item: Me
              } = ee;
              return !Me.enchant
            })).map((ee => {
              let {
                meta: Me
              } = ee;
              return {
                item: Me.item,
                quantity: Me.quantity,
                sellPrice: Me.pricePerItem
              }
            }));
          return []
        }(Pe.shopInfo).filter((Me => {
          let {
            item: Pe
          } = Me;
          return ee.has(Pe)
        }))
      }), [Pe.shopInfo, ie.catalogue]);
      return (0, ke.jsx)(iQ, {
        browser: ie,
        className: "SmpMarketTab",
        recentLabel: Me("smpShop:recentlyListed"),
        action: (0, ke.jsx)(Ue.v, {
          className: "SmpSellButton",
          onClick: () => {
            ue((ee => !ee))
          },
          children: Me("smpShop:sell")
        }),
        above: Re && (0, ke.jsxs)(ke.Fragment, {
          children: [(0, ke.jsx)(rQ, {
            mode: "list",
            creator: Ne,
            inventory: De,
            catalogue: ie.catalogue,
            names: ie.names,
            searching: Oe,
            prices: Ie,
            onPickItem: ie.searchFor,
            onClose: () => {
              ue(!1)
            }
          }), Qe.length > 0 && (0, ke.jsx)(DQ, {
            entries: Qe
          })]
        }),
        listControls: (0, ke.jsx)(RQ, {
          view: Ze,
          onChange: Se
        }),
        summary: me && (ge.length > 0 ? Me(1 === ge.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: ge.length,
          price: oN(dQ(ge, "min"))
        }) : Me("smpShop:noOneSelling", {
          item: MQ(ie.names, me)
        })),
        list: Oe ? (0, ke.jsx)(lN, {
          grid: re
        }) : ge.length > 0 ? (0, ke.jsx)(uQ, {
          entries: ge,
          view: Ze
        }) : Ke ? (0, ke.jsx)(VN, {
          entry: Ke
        }) : (0, ke.jsx)(lN, {
          count: 3,
          grid: re
        })
      })
    }

    function DQ(ee) {
      let {
        entries: Me
      } = ee;
      const {
        t: Pe
      } = (0, Fe.A)(), fe = EQ(), [Ee, Ne] = (0, Be.useState)({});
      return (0, ke.jsx)("div", {
        className: "SmpList",
        children: Me.map((ee => {
          var Me, Be, Qe;
          let {
            key: Fe,
            item: ge,
            meta: Ke
          } = ee;
          const ie = null !== (Me = Ee[Fe]) && void 0 !== Me ? Me : 1;
          return (0, ke.jsxs)("div", {
            className: "SmpRow",
            children: [(0, ke.jsx)(JN, {
              item: Ke.item,
              amount: Ke.quantity,
              tier: null !== (Be = null === (Qe = ge.enchant) || void 0 === Qe ? void 0 : Qe.tier) && void 0 !== Be ? Be : null
            }), (0, ke.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, ke.jsx)("b", {
                children: (0, ke.jsx)(rN.e, {
                  text: ge.customTitle
                })
              }), (0, ke.jsx)("small", {
                children: Pe("smpShop:enchantedListing")
              })]
            }), (0, ke.jsx)(CN, {
              value: ie,
              onChange: ee => {
                Ne({
                  ...Ee,
                  [Fe]: ee
                })
              },
              max: 9999999,
              step: WN,
              label: Pe("smpShop:pricePerItem")
            }), (0, ke.jsxs)(Ue.v, {
              loading: fe.isPending(Fe),
              onClick: () => {
                fe.act(Fe, String(ie))
              },
              children: [Pe("smpShop:list"), " ", (0, ke.jsx)(XN, {
                amount: ie
              })]
            })]
          }, Fe)
        }))
      })
    }
    const bQ = (0, Be.memo)((function(ee) {
      let {
        itemKey: Me,
        item: Pe,
        quantity: Be,
        pricePerItem: fe,
        tier: Ee,
        selected: Qe,
        onSelect: Fe
      } = ee;
      return (0, ke.jsxs)("button", {
        type: "button",
        className: Ne()("SmpInventorySlot", {
          SmpInventorySlotOn: Qe
        }),
        title: Pe,
        onClick: () => {
          Fe(Me)
        },
        children: [(0, ke.jsx)(JN, {
          item: Pe,
          amount: Be,
          tier: Ee
        }), (0, ke.jsx)(XN, {
          amount: fe
        })]
      })
    }));

    function vQ() {
      var ee;
      const {
        t: Me
      } = (0, Fe.A)(), Pe = EQ(), fe = null === (ee = Pe.shopInfo[Pe.categoryKey]) || void 0 === ee ? void 0 : ee.items, Ee = zN(fe, "sell"), Qe = pN(fe, "empty"), [ge, Ue] = (0, Be.useState)(null), [Ke, ie] = (0, Be.useState)({}), de = Ee.find((ee => {
        let {
          key: Me
        } = ee;
        return Me === ge
      }));
      return 0 === Ee.length ? (0, ke.jsx)("div", {
        className: "SmpScreen",
        children: (0, ke.jsx)(GN, {
          title: Qe ? (0, ke.jsx)(rN.e, {
            text: Qe.item.customTitle
          }) : Me("smpShop:nothingToSell"),
          children: Qe && (0, ke.jsx)(rN.e, {
            text: Qe.item.description
          })
        })
      }) : (0, ke.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, ke.jsx)("div", {
          className: "SmpInventoryGrid",
          children: Ee.map((ee => {
            var Me, Pe;
            let {
              key: Be,
              item: fe,
              meta: Ee
            } = ee;
            return (0, ke.jsx)(bQ, {
              itemKey: Be,
              item: Ee.item,
              quantity: Ee.quantity,
              pricePerItem: Ee.pricePerItem,
              tier: null !== (Me = null === (Pe = fe.enchant) || void 0 === Pe ? void 0 : Pe.tier) && void 0 !== Me ? Me : null,
              selected: Be === ge,
              onSelect: Ue
            }, Be)
          }))
        }), (0, ke.jsx)("div", {
          className: Ne()("SmpSellBar", {
            SmpSellBarIdle: !de
          }),
          children: de ? (0, ke.jsx)(nQ, {
            entry: de,
            choice: PQ(de.item, Ke[de.key]),
            onChoose: ee => {
              ie({
                ...Ke,
                [de.key]: ee
              })
            }
          }) : (0, ke.jsx)("span", {
            className: "SmpMuted",
            children: Me("smpShop:tapToSell")
          })
        })]
      })
    }

    function nQ(ee) {
      var Me, Pe, Be, fe;
      let {
        entry: Ee,
        choice: Ne,
        onChoose: Qe
      } = ee;
      const {
        t: ge
      } = (0, Fe.A)(), Ke = EQ(), {
        key: ie,
        item: de,
        meta: me
      } = Ee, Oe = hN("dropdown" === (null === (Me = de.userInput) || void 0 === Me ? void 0 : Me.type) ? de.userInput.dropdownOptions : []), Re = null === Ne ? 0 : -(0, dN.d)(de, Ne);
      return (0, ke.jsxs)(ke.Fragment, {
        children: [(0, ke.jsx)(JN, {
          item: me.item,
          amount: me.quantity,
          tier: null !== (Pe = null === (Be = de.enchant) || void 0 === Be ? void 0 : Be.tier) && void 0 !== Pe ? Pe : null
        }), (0, ke.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, ke.jsx)("b", {
            children: (0, ke.jsx)(rN.e, {
              text: null !== (fe = de.customTitle) && void 0 !== fe ? fe : me.item
            })
          }), (0, ke.jsx)("small", {
            children: ge("smpShop:sellEach", {
              count: me.quantity
            })
          })]
        }), (0, ke.jsx)(yN, {
          options: Oe.map((ee => {
            let {
              label: Me,
              quantity: Pe,
              isAll: Be
            } = ee;
            return {
              value: Me,
              label: Be ? ge("smpShop:all", {
                count: Pe
              }) : String(Pe)
            }
          })),
          value: Ne,
          onChange: Qe,
          ariaLabel: ge("smpShop:quantity")
        }), (0, ke.jsxs)(Ue.v, {
          loading: Ke.isPending(ie),
          disabled: null === Ne,
          onClick: () => {
            Ke.act(ie, Ne)
          },
          children: [ge("smpShop:sellButton"), " ", (0, ke.jsx)(XN, {
            amount: Re
          })]
        })]
      })
    }
    var AQ = Pe(3280),
      aQ = Pe(2381),
      oQ = Pe(36142),
      wQ = Pe(3186);

    function JQ(ee) {
      let {
        count: Me
      } = ee;
      const {
        t: Pe
      } = (0, Fe.A)(), Be = (0, ue.c)().userContext.getPlayerRanks().includes(xe.f.rank), fe = (0, oQ.g)(), Ee = Be ? AQ.n : AQ.h;
      return (0, ke.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [Pe(Me > Ee ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: Me,
          limit: Ee
        }), !Be && fe && (0, ke.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, wQ.q)("smpListings", "hyperLimit")
          },
          children: [(0, ke.jsx)(aQ.c, {}), " ", Pe("smpShop:hyperRankUpTo", {
            count: AQ.n
          })]
        })]
      })
    }

    function XQ() {
      var ee;
      const {
        t: Me
      } = (0, Fe.A)(), Pe = EQ(), Be = null === (ee = Pe.shopInfo[Pe.categoryKey]) || void 0 === ee ? void 0 : ee.items, fe = zN(Be, "collect"), Ee = zN(Be, "myListing"), Ne = (ee, Me) => Pe.isPending(ee) || !1 === Me.canBuy;
      return (0, ke.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, ke.jsx)("h3", {
          className: "SmpSectionTitle",
          children: Me("smpShop:readyToCollect")
        }), fe.length > 0 ? (0, ke.jsx)("div", {
          className: "SmpList",
          children: fe.map((ee => {
            var Be, fe;
            let {
              key: Ee,
              item: Qe,
              meta: Fe
            } = ee;
            return (0, ke.jsxs)("div", {
              className: "SmpRow",
              children: [(0, ke.jsx)(JN, {
                item: "sold" === Fe.type ? "Gold Coin" : Fe.item,
                amount: "sold" === Fe.type ? 0 : Fe.quantity,
                tier: null !== (Be = null === (fe = Qe.enchant) || void 0 === fe ? void 0 : fe.tier) && void 0 !== Be ? Be : null
              }), (0, ke.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, ke.jsx)("b", {
                  children: (0, ke.jsx)(rN.e, {
                    text: Qe.customTitle
                  })
                }), (0, ke.jsx)("small", {
                  children: (0, ke.jsx)(rN.e, {
                    text: Qe.description
                  })
                })]
              }), (0, ke.jsx)(Ue.o, {
                loading: Ne(Ee, Qe),
                onClick: () => {
                  Pe.act(Ee)
                },
                children: Me("smpShop:collect")
              })]
            }, Ee)
          }))
        }) : (0, ke.jsx)(GN, {
          title: Me("smpShop:nothingToCollect"),
          children: Me("smpShop:nothingToCollectHint")
        }), (0, ke.jsx)(JQ, {
          count: Ee.length
        }), Ee.length > 0 ? (0, ke.jsx)("div", {
          className: "SmpList",
          children: Ee.map((ee => {
            var Be, fe;
            let {
              key: Ee,
              item: Qe,
              meta: Fe
            } = ee;
            return (0, ke.jsxs)("div", {
              className: "SmpRow",
              children: [(0, ke.jsx)(JN, {
                item: Fe.item,
                amount: Fe.quantity,
                tier: null !== (Be = null === (fe = Qe.enchant) || void 0 === fe ? void 0 : fe.tier) && void 0 !== Be ? Be : null
              }), (0, ke.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, ke.jsx)("b", {
                  children: (0, ke.jsx)(rN.e, {
                    text: Qe.customTitle
                  })
                }), (0, ke.jsx)("small", {
                  children: Me("smpShop:timeLeft", {
                    time: sN(Fe.expiresAt)
                  })
                })]
              }), (0, ke.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, ke.jsx)(XN, {
                  amount: Fe.pricePerItem
                }), (0, ke.jsx)("small", {
                  children: Me("smpShop:each")
                })]
              }), (0, ke.jsx)(Ue.K, {
                loading: Ne(Ee, Qe),
                onClick: () => {
                  Pe.act(Ee)
                },
                children: Me("smpShop:cancel")
              })]
            }, Ee)
          }))
        }) : (0, ke.jsx)(GN, {
          title: Me("smpShop:noActiveListings"),
          children: Me("smpShop:noActiveListingsHint")
        })]
      })
    }

    function lQ(ee) {
      let {
        done: Me,
        of: Pe
      } = ee;
      return (0, ke.jsx)("span", {
        className: "SmpProgress",
        children: (0, ke.jsx)("i", {
          style: {
            width: `${Math.min(100,Me/Math.max(1,Pe)*100)}%`
          }
        })
      })
    }

    function GQ(ee) {
      var Me, Pe, Be;
      let {
        entry: fe,
        choice: Ee,
        onChoose: Ne
      } = ee;
      const {
        t: Qe
      } = (0, Fe.A)(), ge = EQ(), {
        key: Ke,
        item: ie,
        meta: de
      } = fe, me = "dropdown" === (null === (Me = ie.userInput) || void 0 === Me ? void 0 : Me.type) ? ie.userInput.dropdownOptions : [], Oe = !0 === de.processing, Re = null !== de.creator && (de.owned > 0 || Oe), ue = Re && de.owned > 0 ? hN(me) : [], Ze = null === Ee ? 0 : null !== (Pe = null === (Be = ue.find((ee => ee.label === Ee))) || void 0 === Be ? void 0 : Be.quantity) && void 0 !== Pe ? Pe : 0;
      return (0, ke.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, ke.jsx)(JN, {
          item: de.item
        }), (0, ke.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, ke.jsx)("b", {
            children: (0, ke.jsx)(rN.e, {
              text: ie.customTitle
            })
          }), (0, ke.jsxs)("small", {
            children: [(0, ke.jsx)(XN, {
              amount: de.pricePerItem
            }), " ", Qe("smpShop:each"), " \xb7", " ", null === de.creator ? Qe("smpShop:you") : (0, ke.jsx)(rN.e, {
              text: [{
                entityName: de.creator
              }]
            })]
          }), (0, ke.jsx)(lQ, {
            done: de.delivered,
            of: de.wanted
          })]
        }), Re ? (0, ke.jsxs)(ke.Fragment, {
          children: [(0, ke.jsx)(yN, {
            options: ue.map((ee => {
              let {
                label: Me,
                quantity: Pe,
                isAll: Be
              } = ee;
              return {
                value: Me,
                label: Be ? Qe("smpShop:max", {
                  count: Pe
                }) : String(Pe)
              }
            })),
            value: Ee,
            onChange: Ne,
            ariaLabel: Qe("smpShop:quantity")
          }), (0, ke.jsxs)(Ue.v, {
            loading: ge.isPending(Ke) || Oe,
            disabled: null === Ee,
            onClick: () => {
              ge.act(Ke, Ee)
            },
            children: [Qe("smpShop:deliver"), " ", (0, ke.jsx)(XN, {
              amount: Ze * de.pricePerItem
            })]
          })]
        }) : (0, ke.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === de.creator ? Qe("smpShop:yourOrder") : Qe("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function VQ() {
      var ee;
      const {
        t: Me
      } = (0, Fe.A)(), Pe = EQ(), fe = null === (ee = Pe.shopInfo[Pe.categoryKey]) || void 0 === ee ? void 0 : ee.items, Ee = pN(fe, "search"), Ne = pN(fe, "creator"), Qe = zN(fe, "order"), ge = pN(fe, "empty"), Ke = gQ(Ee, Qe.length > 0 || null !== ge), [ie, de] = (0, Be.useState)(!1), [me, Oe] = (0, Be.useState)({});
      return (0, ke.jsx)(iQ, {
        browser: Ke,
        recentLabel: Me("smpShop:recentOrders"),
        action: (0, ke.jsx)(Ue.v, {
          onClick: () => {
            de((ee => !ee))
          },
          children: Me("smpShop:createOrder")
        }),
        above: ie && (0, ke.jsx)(rQ, {
          mode: "order",
          creator: Ne,
          catalogue: Ke.catalogue,
          names: Ke.names,
          searching: Ke.loading,
          prices: [],
          onPickItem: Ke.searchFor,
          onClose: () => {
            de(!1)
          }
        }),
        onBack: () => {
          de(!1)
        },
        summary: Qe.length > 0 && Me(1 === Qe.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: Qe.length,
          price: oN(dQ(Qe, "max"))
        }),
        list: Ke.loading ? (0, ke.jsx)(lN, {}) : Qe.length > 0 ? (0, ke.jsx)(NQ.c, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: cN,
          observerUpdateDeps: [Qe.length],
          children: Qe.map((ee => (0, ke.jsx)(GQ, {
            entry: ee,
            choice: PQ(ee.item, me[ee.key]),
            onChoose: Me => {
              Oe({
                ...me,
                [ee.key]: Me
              })
            }
          }, ee.key)))
        }) : ge ? (0, ke.jsx)(VN, {
          entry: ge
        }) : (0, ke.jsx)(lN, {
          count: 3
        })
      })
    }

    function yQ() {
      var ee;
      const {
        t: Me
      } = (0, Fe.A)(), Pe = EQ(), Be = zN(null === (ee = Pe.shopInfo[Pe.categoryKey]) || void 0 === ee ? void 0 : ee.items, "myOrder");
      return 0 === Be.length ? (0, ke.jsx)("div", {
        className: "SmpScreen",
        children: (0, ke.jsx)(GN, {
          title: Me("smpShop:noOrders"),
          children: Me("smpShop:noOrdersHint")
        })
      }) : (0, ke.jsx)("div", {
        className: "SmpScreen",
        children: (0, ke.jsx)("div", {
          className: "SmpList",
          children: Be.map((ee => {
            let {
              key: Be,
              item: fe,
              meta: Ee
            } = ee;
            const Ne = Pe.isPending(Be) || !1 === fe.canBuy;
            return (0, ke.jsxs)("div", {
              className: "SmpRow",
              children: [(0, ke.jsx)(JN, {
                item: Ee.item,
                amount: Ee.collectable
              }), (0, ke.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, ke.jsx)("b", {
                  children: (0, ke.jsx)(rN.e, {
                    text: fe.customTitle
                  })
                }), (0, ke.jsxs)("small", {
                  children: [(0, ke.jsx)(XN, {
                    amount: Ee.pricePerItem
                  }), " ", Me("smpShop:each"), Ee.collectable > 0 && ` \xb7 ${Me("smpShop:readyCount",{count:Ee.collectable})}`]
                }), (0, ke.jsx)(lQ, {
                  done: Ee.delivered,
                  of: Ee.wanted
                })]
              }), Ee.collectable > 0 ? (0, ke.jsx)(Ue.o, {
                loading: Ne,
                onClick: () => {
                  Pe.act(Be)
                },
                children: Me("smpShop:collectCount", {
                  count: Ee.collectable
                })
              }) : (0, ke.jsx)(Ue.K, {
                loading: Ne,
                onClick: () => {
                  Pe.act(Be)
                },
                children: Me("smpShop:cancel")
              })]
            }, Be)
          }))
        })
      })
    }
    const LQ = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      CQ = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function WQ(ee, Me) {
      let Pe = !1;
      const Be = {};
      for (const fe in ee) Me(fe, ee[fe]) ? Be[fe] = ee[fe] : Pe = !0;
      return Pe ? Be : ee
    }

    function YQ(ee) {
      var Me, Pe, fe, Ee;
      const {
        show: ge,
        shopInfo: Ue,
        selectedCategoryKey: Ke
      } = ee, {
        t: ie
      } = (0, Fe.A)(), de = null !== Ke && void 0 !== Ke ? Ke : "", me = qN(Ue, de), Oe = null === (Me = Ue[de]) || void 0 === Me ? void 0 : Me.items, Re = null !== me, [ue, Ze] = (0, Be.useState)({}), [Se, re] = (0, Be.useState)([]), [Ie, De] = (0, Be.useState)(!1), [be, ve] = (0, Be.useState)(null), [, ne] = (0, Be.useState)(0), Ae = (0, Be.useRef)(0), ae = (0, Be.useRef)({}), oe = (0, Be.useRef)({
        items: Oe,
        pending: ue,
        shopInfo: Ue,
        active: Re,
        show: ge,
        canAfford: ee.canAfford,
        buy: ee.buy
      });
      oe.current = {
        items: Oe,
        pending: ue,
        shopInfo: Ue,
        active: Re,
        show: ge,
        canAfford: ee.canAfford,
        buy: ee.buy
      };
      const we = (0, Be.useCallback)((ee => {
        Ae.current++;
        const Me = Ae.current;
        re((Pe => [{
          id: Me,
          text: ee
        }, ...Pe].slice(0, 8))), ve(Me)
      }), []);
      (0, Be.useEffect)((() => {
        if (null === be) return;
        const ee = setTimeout((() => {
          ve(null)
        }), AN.e);
        return () => {
          clearTimeout(ee)
        }
      }), [be]), (0, Be.useEffect)((() => {
        const Me = ee.message;
        if (!Me) return;
        const {
          shopInfo: Pe,
          active: Be,
          items: fe
        } = oe.current, Ee = null !== Me.categoryKey ? null !== qN(Pe, Me.categoryKey) : Be;
        (Ee || Be) && we(Me.text), Ee && Ze((ee => WQ(ee, (ee => {
          var Me, Pe;
          return !LQ.has(null === fe || void 0 === fe || null === (Me = fe[ee]) || void 0 === Me || null === (Pe = Me.smp) || void 0 === Pe ? void 0 : Pe.kind)
        }))))
      }), [ee.message, we]), (0, Be.useEffect)((() => {
        Ze((ee => WQ(ee, ((ee, Me) => BQ(null === Oe || void 0 === Oe ? void 0 : Oe[ee]) === Me.snapshot))))
      }), [Ue, Oe]);
      const Je = Object.keys(ue).length > 0;
      (0, Be.useEffect)((() => {
        if (!Je) return;
        const ee = setInterval((() => {
          const {
            pending: ee,
            items: Me,
            show: Pe
          } = oe.current;
          if (!Pe) return;
          ne((ee => ee + 1));
          const Be = Date.now(),
            fe = Object.keys(ee).filter((Pe => Be - ee[Pe].at >= 12e3 && BQ(null === Me || void 0 === Me ? void 0 : Me[Pe]) === ee[Pe].snapshot));
          if (0 === fe.length) return;
          const Ee = fe.some((Pe => {
            var Be, fe;
            return "search" !== (null === Me || void 0 === Me || null === (Be = Me[Pe]) || void 0 === Be || null === (fe = Be.smp) || void 0 === fe ? void 0 : fe.kind) || ee[Pe].resend
          }));
          for (const Ne of fe) ae.current[Ne] = Be;
          Ze((ee => WQ(ee, (ee => !fe.includes(ee))))), Ee && we(ie("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(ee)
        }
      }), [Je]), (0, Be.useEffect)((() => {
        Ze({})
      }), [de]), (0, Be.useEffect)((() => {
        ge || De(!1)
      }), [ge]);
      const Xe = (0, Be.useCallback)((function(ee, Me) {
          let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: Be,
            pending: fe,
            canAfford: Ee,
            buy: Ne
          } = oe.current, Qe = null === Be || void 0 === Be ? void 0 : Be[ee];
          if (!Qe || ee in fe || !1 === Qe.canBuy) return !1;
          if (!Ee(Qe, (0, dN.d)(Qe, Me))) return !1;
          Ne(ee, Qe, Me);
          const Fe = {
            snapshot: BQ(Qe),
            at: Date.now(),
            resend: Pe
          };
          return oe.current.pending = {
            ...oe.current.pending,
            [ee]: Fe
          }, Ze((Me => ({
            ...Me,
            [ee]: Fe
          }))), !0
        }), []),
        le = (0, Be.useMemo)((() => ({
          shopInfo: Ue,
          categoryKey: de,
          canAfford: ee.canAfford,
          isPending: ee => ee in ue,
          gaveUpAt: ee => {
            var Me;
            return null !== (Me = ae.current[ee]) && void 0 !== Me ? Me : 0
          },
          act: Xe,
          notify: we
        })), [Ue, de, ee.canAfford, ue, Xe, we]),
        Ge = Math.min(...Object.values(ue).map((ee => ee.at))),
        Ve = Je && Date.now() - Ge > 1500,
        ye = Se.length > 1,
        Le = null !== (Pe = null === (fe = Ue[de]) || void 0 === fe ? void 0 : fe.customTitle) && void 0 !== Pe ? Pe : de,
        Ce = null === (Ee = Ue[de]) || void 0 === Ee ? void 0 : Ee.description;
      let We = null;
      return "market" === me ? We = (0, ke.jsx)(IQ, {}) : "sell" === me ? We = (0, ke.jsx)(vQ, {}) : "collect" === me ? We = (0, ke.jsx)(XQ, {}) : "orders" === me ? We = (0, ke.jsx)(VQ, {}) : "myOrders" === me && (We = (0, ke.jsx)(yQ, {})), (0, ke.jsx)(fQ.Provider, {
        value: le,
        children: (0, ke.jsx)("div", {
          className: "SmpShopHost",
          hidden: !Re,
          children: (0, ke.jsxs)("div", {
            className: "SmpShop",
            children: [(0, ke.jsx)("header", {
              className: "SmpHeader",
              children: (0, ke.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, ke.jsxs)("h2", {
                  children: [me && (0, ke.jsx)(Qe.c, {
                    name: CQ[me]
                  }), ie(Le)]
                }), Ce && (0, ke.jsx)("p", {
                  children: (0, ke.jsx)(rN.e, {
                    text: Ce
                  })
                })]
              })
            }), (0, ke.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: ge && We
            }), (0, ke.jsxs)("button", {
              type: "button",
              className: Ne()("SmpStatus", {
                SmpStatusWaiting: Je,
                SmpStatusFresh: !Je && null !== be,
                SmpStatusHasHistory: ye
              }),
              "aria-live": "polite",
              "aria-expanded": ye ? Ie : void 0,
              onClick: () => {
                ye && De((ee => !ee))
              },
              children: [Je ? (0, ke.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, ke.jsx)(LN, {}), ie(Ve ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : Se[0] ? (0, ke.jsx)("span", {
                className: "SmpStatusText",
                children: (0, ke.jsx)(rN.e, {
                  text: Se[0].text
                })
              }, Se[0].id) : (0, ke.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: ie("smpShop:ready")
              }), ye && (0, ke.jsx)("small", {
                children: ie("smpShop:recentMessages", {
                  count: Se.length
                })
              })]
            }), Ie && ye && (0, ke.jsx)("div", {
              className: "SmpStatusHistory",
              children: Se.map((ee => (0, ke.jsx)("div", {
                children: (0, ke.jsx)(rN.e, {
                  text: ee.text
                })
              }, ee.id)))
            })]
          })
        })
      })
    }
    var TQ = Pe(2293),
      xQ = Pe(36146);
    const HQ = "\x1floadout";

    function qQ(ee) {
      const Me = [];
      for (const Pe in ee) {
        const Be = ee[Pe].loadout;
        Be && Me.push({
          categoryKey: Pe,
          config: Be
        })
      }
      return Me.sort(((ee, Me) => zQ(ee.config) - zQ(Me.config)))
    }

    function zQ(ee) {
      return "gun" === ee.slot ? 0 : ee.tier
    }

    function pQ(ee) {
      const Me = [];
      for (const Pe of (0, AN.n)(ee)) ee[Pe].loadout ? Me.includes(HQ) || Me.push(HQ) : Me.push(Pe);
      return Me
    }

    function cQ(ee, Me) {
      const Pe = [];
      for (const Be in ee) {
        const fe = ee[Be].loadout;
        (null === fe || void 0 === fe ? void 0 : fe.kind) === Me && Pe.push({
          key: Be,
          item: ee[Be],
          meta: fe
        })
      }
      return Pe.sort(((ee, Me) => {
        const Pe = sQ(ee.meta) - sQ(Me.meta);
        return 0 !== Pe ? Pe : ee.meta.free !== Me.meta.free ? ee.meta.free ? -1 : 1 : ee.key.localeCompare(Me.key)
      }))
    }
    const jQ = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function sQ(ee) {
      return "gun" === ee.kind ? jQ.indexOf(ee.gunClass) : 0
    }
    const hQ = ["damage", "fireRate", "accuracy"];

    function tQ(ee, Me) {
      var Pe, Be, fe;
      const Ee = xQ.e[ee];
      if (!Ee) return null;
      const Ne = {
        ...Ee,
        ...Me
      };
      return {
        damage: Ne.damage * (null !== (Pe = Ne.shotPelletCount) && void 0 !== Pe ? Pe : 1),
        fireRate: eF(Ne.fireRate, null !== (Be = Ne.burstCount) && void 0 !== Be ? Be : 1, null !== (fe = Ne.burstDelay) && void 0 !== fe ? fe : 0),
        accuracy: -(Ne.altInaccuracyStanding + Ne.altInaccuracyFromShot),
        clipSize: Ne.clipSize
      }
    }

    function eF(ee, Me, Pe) {
      return 6e4 * Me / (6e4 / ee + (Me - 1) * Pe)
    }

    function MF(ee, Me, Pe, Be) {
      if ("accuracy" !== ee) return Pe <= 0 ? 1 : Me / Pe;
      const fe = Math.sqrt(-Be) - Math.sqrt(-Pe);
      return fe <= 0 ? 1 : 1 - (Math.sqrt(-Me) - Math.sqrt(-Pe)) / fe * .94
    }

    function PF(ee) {
      let {
        iconName: Me
      } = ee;
      return Ie.gameBridge.lookup("isItemName", Me) ? (0, ke.jsx)(RN.d, {
        itemName: Me,
        amount: 1
      }) : (0, ke.jsx)(Qe.c, {
        name: Me,
        className: "2x"
      })
    }

    function BF(ee) {
      let {
        currency: Me,
        className: Pe,
        iconRef: Be
      } = ee;
      return (0, ke.jsx)("span", {
        ref: Be,
        className: Pe,
        style: {
          color: Me.iconColour
        },
        children: (0, ke.jsx)(PF, {
          iconName: Me.icon
        })
      })
    }
    const fF = {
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

    function EF(ee) {
      let {
        entry: Me,
        stats: Pe,
        bars: Be,
        compared: fe,
        buy: Ee,
        canAfford: ge,
        currency: Ue
      } = ee;
      const {
        t: Ke
      } = (0, Fe.A)(), {
        meta: ie
      } = Me;
      return (0, ke.jsxs)("div", {
        className: Ne()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: ie.equipped,
          LoadoutCardLocked: !ie.unlocked
        }),
        children: [!ie.unlocked && (0, ke.jsx)(Qe.c, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, ke.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, ke.jsx)(RN.d, {
            itemName: ie.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, ke.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, ke.jsx)("b", {
            children: Me.key
          }), (0, ke.jsxs)("small", {
            children: [Ke(fF[ie.gunClass]), Pe && (0, ke.jsxs)(ke.Fragment, {
              children: [" \xb7 ", Ke("loadoutShop:rounds", {
                count: Pe.clipSize
              })]
            })]
          })]
        }), Pe && Be && (0, ke.jsx)("div", {
          className: "LoadoutStats",
          children: hQ.map((ee => {
            const Me = fe ? function(ee, Me) {
              const Pe = Math.max(Math.abs(ee), Math.abs(Me), 1);
              return Math.abs(ee - Me) / Pe < .05 ? null : ee > Me ? "better" : "worse"
            }(Pe[ee], fe[ee]) : null;
            return (0, ke.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, ke.jsx)("span", {
                children: Ke(`loadoutShop:${ee}`)
              }), (0, ke.jsx)("div", {
                className: "LoadoutBar",
                children: (0, ke.jsx)("i", {
                  className: Ne()({
                    LoadoutBarBetter: "better" === Me,
                    LoadoutBarWorse: "worse" === Me
                  }),
                  style: {
                    width: 100 * Be[ee] + "%"
                  }
                })
              })]
            }, ee)
          }))
        }), (0, ke.jsx)(QF, {
          entry: Me,
          buy: Ee,
          canAfford: ge,
          currency: Ue
        })]
      })
    }

    function NF(ee) {
      let {
        entry: Me,
        buy: Pe,
        canAfford: Be,
        currency: fe
      } = ee;
      const {
        meta: Ee
      } = Me;
      return (0, ke.jsxs)("div", {
        className: Ne()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: Ee.equipped,
          LoadoutCardLocked: !Ee.unlocked
        }),
        children: [!Ee.unlocked && (0, ke.jsx)(Qe.c, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, ke.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, ke.jsx)(Qe.c, {
            name: Ee.icon
          })
        }), (0, ke.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, ke.jsx)("b", {
            children: Me.key
          }), (0, ke.jsx)("small", {
            children: Ee.description
          })]
        }), (0, ke.jsx)(QF, {
          entry: Me,
          buy: Pe,
          canAfford: Be,
          currency: fe
        })]
      })
    }

    function QF(ee) {
      let {
        entry: Me,
        buy: Pe,
        canAfford: Be,
        currency: fe
      } = ee;
      const {
        t: Ee
      } = (0, Fe.A)(), {
        meta: ge,
        item: Ke
      } = Me, ie = () => {
        Pe(Me.key, Ke)
      };
      return (0, ke.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [ge.equipped && (0, ke.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, ke.jsx)(Qe.c, {
            name: "check"
          }), Ee("loadoutShop:equipped")]
        }), ge.unlocked && !ge.equipped && (0, ke.jsxs)(ke.Fragment, {
          children: [(0, ke.jsx)("span", {
            className: "LoadoutCardState",
            children: ge.free ? Ee("loadoutShop:free") : Ee("loadoutShop:owned")
          }), (0, ke.jsx)(Ue.h, {
            className: "LoadoutCardButton",
            disabled: !Be,
            onClick: ie,
            children: Ee("loadoutShop:equip")
          })]
        }), !ge.unlocked && (0, ke.jsxs)(ke.Fragment, {
          children: [(0, ke.jsxs)("span", {
            className: Ne()("LoadoutPrice", {
              LoadoutPriceShort: !Be
            }),
            children: [fe && (0, ke.jsx)(BF, {
              currency: fe,
              className: "LoadoutPriceIcon"
            }), Ke.cost]
          }), (0, ke.jsx)(Ue.o, {
            className: "LoadoutCardButton",
            disabled: !Be,
            onClick: ie,
            children: Ee("loadoutShop:unlock")
          })]
        })]
      })
    }

    function FF(ee) {
      let {
        shopInfo: Me,
        selectedCategoryKey: Pe,
        selectCategory: fe,
        buy: Ee,
        canAfford: Ne,
        currencyAmounts: Qe
      } = ee;
      const {
        t: ge
      } = (0, Fe.A)(), Ue = qQ(Me), {
        loadout: Ke,
        items: ie
      } = Me[Pe], de = ee => Ne(ee, (0, dN.d)(ee, null)), me = {
        buy: (ee, Me) => {
          de(Me) && Ee(ee, Me)
        },
        affordable: de,
        currencyAmounts: Qe
      };
      return (0, ke.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, ke.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, ke.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, ke.jsx)("h2", {
              children: ge("loadoutShop:title")
            }), (0, ke.jsx)("p", {
              children: ge("loadoutShop:subtitle")
            })]
          }), (0, ke.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: Ue.map((ee => {
              var Ee, Ne;
              const {
                config: Fe
              } = ee;
              return (0, ke.jsxs)(Be.Fragment, {
                children: ["perk" === Fe.slot && (0, ke.jsx)(UF, {
                  points: Fe.points,
                  reached: (null !== (Ee = null === Qe || void 0 === Qe || null === (Ne = Qe[Fe.pointsCurrency]) || void 0 === Ne ? void 0 : Ne.amount) && void 0 !== Ee ? Ee : 0) >= Fe.points
                }), (0, ke.jsx)(KF, {
                  slot: ee,
                  items: Me[ee.categoryKey].items,
                  selected: ee.categoryKey === Pe,
                  onClick: () => {
                    fe(ee.categoryKey)
                  }
                })]
              }, ee.categoryKey)
            }))
          }), (0, ke.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === Ke || void 0 === Ke ? void 0 : Ke.slot) && (0, ke.jsx)(iF, {
              items: ie,
              ...me
            }), "perk" === (null === Ke || void 0 === Ke ? void 0 : Ke.slot) && (0, ke.jsxs)(ke.Fragment, {
              children: [(0, ke.jsx)("p", {
                className: "LoadoutPickerNote",
                children: ge("loadoutShop:tierPicker", {
                  tier: Ke.tier,
                  points: Ke.points
                })
              }), (0, ke.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: cQ(ie, "perk").map((ee => (0, ke.jsx)(NF, {
                  entry: ee,
                  buy: me.buy,
                  canAfford: de(ee.item),
                  currency: gF(Qe, ee.item)
                }, ee.key)))
              })]
            })]
          })]
        })
      })
    }

    function gF(ee, Me) {
      return Me.currency ? null === ee || void 0 === ee ? void 0 : ee[Me.currency] : void 0
    }

    function UF(ee) {
      let {
        points: Me,
        reached: Pe
      } = ee;
      const {
        t: Be
      } = (0, Fe.A)();
      return (0, ke.jsxs)("div", {
        className: Ne()("LoadoutStep", {
          LoadoutStepReached: Pe
        }),
        title: Be("loadoutShop:pointsTooltip", {
          points: Me
        }),
        children: [(0, ke.jsx)(Qe.c, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, ke.jsxs)("span", {
          children: [Pe && (0, ke.jsx)(Qe.c, {
            name: "check"
          }), Be("loadoutShop:points", {
            points: Me
          })]
        })]
      })
    }

    function KF(ee) {
      let {
        slot: Me,
        items: Pe,
        selected: Be,
        onClick: fe
      } = ee;
      const {
        t: Ee
      } = (0, Fe.A)(), {
        config: ge
      } = Me, Ue = "gun" === ge.slot ? kF(cQ(Pe, "gun")) : kF(cQ(Pe, "perk")), Ke = "gun" === ge.slot ? Ee("loadoutShop:gun") : Ee("loadoutShop:tier", {
        tier: ge.tier
      });
      return (0, ke.jsxs)("button", {
        type: "button",
        className: Ne()("LoadoutSlot", {
          LoadoutSlotSelected: Be,
          LoadoutSlotEmpty: !Ue
        }),
        "data-pad-tab": !0,
        "data-pad-selected": Be ? "true" : void 0,
        "aria-pressed": Be,
        onClick: fe,
        children: [(0, ke.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === Ue || void 0 === Ue ? void 0 : Ue.meta.kind) && (0, ke.jsx)(RN.d, {
            itemName: Ue.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === Ue || void 0 === Ue ? void 0 : Ue.meta.kind) && (0, ke.jsx)(Qe.c, {
            name: Ue.meta.icon
          }), !Ue && (0, ke.jsx)(Qe.c, {
            name: "plus"
          })]
        }), (0, ke.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, ke.jsx)("small", {
            children: Ke
          }), (0, ke.jsx)("b", {
            children: Ue ? Ue.key : Ee("gun" === ge.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function kF(ee) {
      var Me;
      return null !== (Me = ee.find((ee => ee.meta.equipped))) && void 0 !== Me ? Me : null
    }

    function iF(ee) {
      let {
        items: Me,
        buy: Pe,
        affordable: Be,
        currencyAmounts: fe
      } = ee;
      const {
        t: Ee
      } = (0, Fe.A)(), Ne = cQ(Me, "gun"), Qe = kF(Ne), ge = {};
      for (const {
          meta: Fe
        }
        of Ne) {
        const ee = TQ.e.get(`${Fe.gun}GunStats`),
          Me = tQ(Fe.gun, ee);
        Me && (ge[Fe.gun] = Me)
      }
      const Ue = function(ee) {
          const Me = {},
            Pe = {};
          for (const fe of hQ) {
            Me[fe] = -1 / 0, Pe[fe] = 1 / 0;
            for (const Be in ee) Me[fe] = Math.max(Me[fe], ee[Be][fe]), Pe[fe] = Math.min(Pe[fe], ee[Be][fe])
          }
          const Be = {};
          for (const fe in ee) {
            Be[fe] = {};
            for (const Ee of hQ) Be[fe][Ee] = Math.max(.06, MF(Ee, ee[fe][Ee], Me[Ee], Pe[Ee]))
          }
          return Be
        }(ge),
        Ke = Qe ? ge[Qe.meta.gun] : void 0,
        [ie, de] = Ee("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, ke.jsxs)(ke.Fragment, {
        children: [Qe && (0, ke.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [ie, (0, ke.jsx)("b", {
            className: "LoadoutGold",
            children: Qe.key
          }), de]
        }), (0, ke.jsx)("div", {
          className: "LoadoutGunGrid",
          children: Ne.map((ee => (0, ke.jsx)(EF, {
            entry: ee,
            stats: ge[ee.meta.gun],
            bars: Ue[ee.meta.gun],
            compared: ee.meta.equipped ? void 0 : Ke,
            buy: Pe,
            canAfford: Be(ee.item),
            currency: gF(fe, ee.item)
          }, ee.key)))
        })]
      })
    }
    const dF = (0, Be.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var mF = Pe(36149),
      OF = Pe(36157);

    function RF(ee) {
      let {
        scrollerRef: Me
      } = ee;
      const Pe = (0, Be.useRef)(null),
        fe = (0, Be.useRef)(null);
      (0, Be.useEffect)((() => {
        const ee = Me.current,
          Be = Pe.current,
          Ee = fe.current;
        if (!ee || !Be || !Ee) return;
        const Ne = () => {
          const Me = ee.clientHeight / Math.max(1, ee.scrollHeight);
          Be.classList.toggle("BedwarsShopScrollbarIdle", ee.scrollHeight - ee.clientHeight <= 1);
          const Pe = Math.max(28, Math.round(Be.clientHeight * Math.min(1, Me))),
            fe = Math.max(1, ee.scrollHeight - ee.clientHeight);
          Ee.style.height = `${Pe}px`, Ee.style.transform = `translateY(${Math.round((Be.clientHeight-Pe)*ee.scrollTop/fe)}px)`
        };
        Ne(), ee.addEventListener("scroll", Ne, {
          passive: !0
        });
        const Qe = new ResizeObserver(Ne);
        return Qe.observe(ee), ee.firstElementChild && Qe.observe(ee.firstElementChild), () => {
          ee.removeEventListener("scroll", Ne), Qe.disconnect()
        }
      }), [Me]);
      return (0, ke.jsx)("div", {
        ref: Pe,
        className: "BedwarsShopScrollbar",
        onPointerDown: ee => {
          const Pe = Me.current,
            Be = fe.current;
          if (!Pe || !Be || ee.target !== ee.currentTarget) return;
          const Ee = ee.clientY < Be.getBoundingClientRect().top;
          Pe.scrollBy({
            top: (Ee ? -1 : 1) * Pe.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, ke.jsx)("div", {
          ref: fe,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: ee => {
            const Be = Me.current,
              Ee = Pe.current,
              Ne = fe.current;
            if (!Be || !Ee || !Ne) return;
            ee.preventDefault(), ee.stopPropagation(), Ne.setPointerCapture(ee.pointerId);
            const Qe = ee.clientY,
              Fe = Be.scrollTop,
              ge = (Be.scrollHeight - Be.clientHeight) / Math.max(1, Ee.clientHeight - Ne.offsetHeight),
              Ue = ee => {
                Be.scrollTop = Fe + (ee.clientY - Qe) * ge
              },
              Ke = () => {
                Ne.removeEventListener("pointermove", Ue), Ne.removeEventListener("pointerup", Ke), Ne.removeEventListener("pointercancel", Ke)
              };
            Ne.addEventListener("pointermove", Ue), Ne.addEventListener("pointerup", Ke), Ne.addEventListener("pointercancel", Ke)
          }
        })
      })
    }
    var uF = Pe(36159);

    function ZF(ee) {
      let {
        item: Me,
        state: Pe,
        currency: Be
      } = ee;
      const {
        t: fe
      } = (0, Fe.A)();
      if ("done" === Pe || "lost" === Pe) {
        var Ee;
        const ee = null === (Ee = Me.bedwars) || void 0 === Ee ? void 0 : Ee.tiers,
          Be = void 0 !== ee && ee.owned >= ee.total;
        return (0, ke.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, ke.jsx)(Qe.c, {
            name: "done" === Pe ? "check" : "xmark"
          }), Be && fe("bedwarsShop:max"), !Be && Me.buyButtonText && (0, ke.jsx)(rN.e, {
            text: Me.buyButtonText
          })]
        })
      }
      return (0, ke.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [Be && (0, ke.jsx)(BF, {
          currency: Be,
          className: "BedwarsTilePriceIcon"
        }), (0, ke.jsx)("b", {
          children: (0, dN.d)(Me, null)
        }), "short" === Pe && (0, ke.jsx)(Qe.c, {
          name: "lock"
        })]
      })
    }

    function SF(ee) {
      var Me, Pe, fe, Ee, Qe;
      let {
        itemKey: Fe,
        item: ge,
        state: Ue,
        currency: Ke,
        waiting: ie,
        actions: de
      } = ee;
      const me = (0, Be.useRef)(null),
        Oe = (0, Be.useRef)({
          itemKey: Fe,
          state: Ue,
          actions: de
        });
      Oe.current = {
        itemKey: Fe,
        state: Ue,
        actions: de
      };
      const Re = (0, Be.useRef)(null),
        ue = (0, Be.useRef)(0),
        Ze = (0, Be.useRef)(0),
        Se = (0, Be.useRef)(null),
        re = (0, Be.useRef)(!1),
        Ie = !0 === (null === (Me = ge.bedwars) || void 0 === Me ? void 0 : Me.stackable),
        De = () => {
          var ee, Me;
          window.clearTimeout(ue.current), window.clearInterval(Ze.current), null === (ee = Se.current) || void 0 === ee || ee.abort(), Se.current = null, Re.current = null, null === (Me = me.current) || void 0 === Me || Me.classList.remove("BedwarsTileHolding")
        };
      (0, Be.useEffect)((() => De), []);
      return (0, ke.jsxs)("button", {
        ref: me,
        type: "button",
        className: Ne()("BedwarsTile", `BedwarsTile-${Ue}`),
        "aria-disabled": "done" === Ue || "lost" === Ue || void 0,
        "data-pad-repeat": null !== (Pe = (0, bN.d)(ge)) && void 0 !== Pe ? Pe : void 0,
        "data-pad-repeat-wait": ie || void 0,
        onPointerDown: ee => {
          if (ee.button > 0 || (0, DN.u)(ee.nativeEvent)) return;
          De(), re.current = !1, Re.current = {
            x: ee.clientX,
            y: ee.clientY
          };
          const Me = "mouse" !== ee.pointerType;
          ue.current = window.setTimeout((() => {
            (ee => {
              const Me = me.current;
              if (!Re.current || !Me) return;
              const Pe = Ie && "buy" === Oe.current.state;
              if ((Pe || ee) && (re.current = !0, ee && Oe.current.actions.showTip(Oe.current.itemKey, Me), Pe && Oe.current.actions.attempt(Oe.current.itemKey, Me, !1))) {
                Me.classList.add("BedwarsTileHolding");
                const ee = new AbortController;
                window.addEventListener("pointerdown", De, {
                  capture: !0,
                  signal: ee.signal
                }), window.addEventListener("blur", De, {
                  signal: ee.signal
                }), document.addEventListener("visibilitychange", De, {
                  signal: ee.signal
                }), Se.current = ee;
                let Pe = 0;
                Ze.current = window.setInterval((() => {
                  (++Pe > 16 || !Oe.current.actions.attempt(Oe.current.itemKey, Me, !0)) && De()
                }), 250)
              }
            })(Me)
          }), 380)
        },
        onPointerMove: ee => {
          const Me = Re.current;
          !Me || re.current || (0, gN.c)(Me, ee) || window.clearTimeout(ue.current)
        },
        onPointerUp: De,
        onPointerCancel: De,
        onPointerLeave: ee => {
          De(), "mouse" === ee.pointerType && de.showTip(null, null)
        },
        onPointerEnter: ee => {
          "mouse" === ee.pointerType && me.current && de.showTip(Fe, me.current)
        },
        onContextMenu: ee => {
          ee.preventDefault()
        },
        onClick: ee => {
          const Me = re.current && ee.detail > 0;
          re.current = !1, Me || me.current && de.attempt(Fe, me.current, !1)
        },
        children: [ge.badge && (0, ke.jsx)("span", {
          className: "BedwarsTileBadge",
          children: (0, ke.jsx)(rN.e, {
            text: ge.badge.text
          })
        }), (null === (fe = ge.bedwars) || void 0 === fe ? void 0 : fe.tiers) && (0, ke.jsx)(uF.b, {
          owned: ge.bedwars.tiers.owned,
          total: ge.bedwars.tiers.total
        }), (0, ke.jsxs)("span", {
          className: "BedwarsTileArt",
          children: [ge.image && (0, ke.jsx)(ZN, {
            item: ge
          }), (null !== (Ee = ge.amount) && void 0 !== Ee ? Ee : 0) > 1 && (0, ke.jsx)("b", {
            className: "BedwarsTileAmount",
            children: ge.amount
          })]
        }), (0, ke.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, ke.jsx)(rN.e, {
            text: null !== (Qe = ge.customTitle) && void 0 !== Qe ? Qe : Fe
          })
        }), (0, ke.jsx)(ZF, {
          item: ge,
          state: Ue,
          currency: Ke
        })]
      })
    }
    var rF = Pe(36171),
      IF = Pe(36164);

    function DF(ee) {
      let {
        currencyAmounts: Me,
        fx: Pe,
        onFxEnd: Be
      } = ee;
      return (0, ke.jsx)("div", {
        className: "BedwarsShopWallet",
        children: Me && Object.keys(Me).map((ee => {
          const fe = Me[ee];
          return fe.hidden ? null : (0, ke.jsx)(bF, {
            currency: ee,
            info: fe,
            fx: Pe.filter((Me => Me.currency === ee)),
            onFxEnd: Be
          }, ee)
        }))
      })
    }

    function bF(ee) {
      var Me;
      let {
        currency: Pe,
        info: fe,
        fx: Ee,
        onFxEnd: Qe
      } = ee;
      const Fe = (0, Be.useRef)(null),
        ge = (0, Be.useRef)(null);
      (0, IF.h)(Pe, ge);
      const Ue = (0, IF.i)(Pe, fe.amount),
        Ke = null === (Me = Ee.findLast((ee => null === ee.amount))) || void 0 === Me ? void 0 : Me.id;
      return (0, Be.useEffect)((() => {
        var ee;
        void 0 !== Ke && (null === (ee = Fe.current) || void 0 === ee || ee.animate([{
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
      }), [Ke]), (0, ke.jsxs)("span", {
        ref: Fe,
        className: Ne()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === Ue
        }),
        title: Pe,
        children: [(0, ke.jsx)(BF, {
          currency: fe,
          className: "BedwarsShopChipIcon",
          iconRef: ge
        }), (0, ke.jsx)("b", {
          children: (0, rF.b)(Ue, 4)
        }), Ee.map((ee => (0, ke.jsx)("i", {
          className: null === ee.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            Qe(ee.id)
          },
          children: null !== ee.amount && `-${ee.amount}`
        }, ee.id)))]
      })
    }

    function vF(ee) {
      let {
        entry: Me,
        actions: Pe
      } = ee;
      const {
        t: Be
      } = (0, Fe.A)(), {
        stat: fe,
        itemKey: Ee,
        prices: ge,
        owned: Ue,
        item: Ke,
        state: ie,
        currency: de
      } = Me;
      return (0, ke.jsxs)("div", {
        className: "BedwarsBoardStat",
        children: [(0, ke.jsxs)("div", {
          className: "BedwarsBoardStatHead",
          children: [(0, ke.jsx)("span", {
            className: "BedwarsBoardStatArt",
            children: Ke.image && (0, ke.jsx)(ZN, {
              item: Ke
            })
          }), (0, ke.jsx)("b", {
            children: Be(`bedwarsShop:${fe}`)
          }), "done" === ie && (0, ke.jsx)("em", {
            children: Be("bedwarsShop:max")
          })]
        }), (0, ke.jsx)("div", {
          className: "BedwarsBoardSteps",
          style: {
            "--bwSteps": ge.length
          },
          children: ge.map(((ee, Me) => {
            const Be = Me < Ue,
              fe = Me === Ue;
            return (0, ke.jsxs)("button", {
              type: "button",
              className: Ne()("BedwarsBoardStep", {
                BedwarsBoardStepOwned: Be,
                [`BedwarsBoardStep-${ie}`]: fe
              }),
              disabled: !fe,
              onClick: ee => {
                Pe.attempt(Ee, ee.currentTarget, !1)
              },
              children: [(0, ke.jsx)("b", {
                children: (0, Te.N)(Me + 1)
              }), (0, ke.jsxs)("span", {
                className: "BedwarsBoardStepPrice",
                children: [Be && (0, ke.jsx)(Qe.c, {
                  name: "check"
                }), !Be && de && (0, ke.jsx)(BF, {
                  currency: de,
                  className: "BedwarsBoardStepIcon"
                }), !Be && ee, fe && "short" === ie && (0, ke.jsx)(Qe.c, {
                  name: "lock"
                })]
              })]
            }, Me)
          }))
        }), (0, ke.jsx)("div", {
          className: "BedwarsBoardStatText",
          children: (0, ke.jsx)(rN.e, {
            text: Ke.description
          })
        })]
      })
    }
    const nF = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up"
      },
      AF = ["upgrades", "luckyUpgrades"];

    function aF(ee) {
      var Me, Pe, fe;
      const {
        shopInfo: Ee,
        selectedCategoryKey: Ue,
        selectCategory: ie,
        canAfford: de,
        currencyAmounts: me,
        awaitingPurchase: Oe,
        message: Re,
        manageLobby: ue
      } = ee, {
        t: Ze
      } = (0, Fe.A)(), {
        isTouchScreen: Se
      } = (0, ae.o)(["isTouchScreen"]), re = !0 === (null === (Me = (0, OF.h)()) || void 0 === Me ? void 0 : Me.goldDot), Ie = (0, Be.useContext)(dF), De = (0, YP.p)(Ke.e) ? mF.e : mF.i, be = (0, mF.r)(Ee, De), ve = be > De.maxRows, ne = (0, Be.useRef)(null), Ae = (0, Be.useRef)(0), [oe, we] = (0, Be.useState)(null), [Je, Xe] = (0, Be.useState)([]), [le, Ge] = (0, Be.useState)([]), Ve = (0, mF.m)(Ee), ye = null === (Pe = Ve.find((ee => ee.categoryKey === Ue))) || void 0 === Pe ? void 0 : Pe.tab, Le = Ee[Ue].items, Ce = (0, mF.p)(Le), We = ee => de(ee, (0, dN.d)(ee, null)), Ye = ee => ee.currency ? null === me || void 0 === me ? void 0 : me[ee.currency] : void 0, Te = (0, Be.useRef)({
        props: ee,
        items: Le,
        selectedTab: ye
      });
      Te.current = {
        props: ee,
        items: Le,
        selectedTab: ye
      }, (0, Be.useEffect)((() => {
        var ee;
        null === (ee = ne.current) || void 0 === ee || ee.scrollTo({
          top: 0
        }), we(null)
      }), [Ue]);
      const xe = ee => {
          Xe((Me => [...Me, ee]))
        },
        He = {
          attempt: (ee, Me, Pe) => {
            const {
              props: Be,
              items: fe,
              selectedTab: Ee
            } = Te.current, Ne = fe[ee];
            if (!Ne) return !1;
            if (Pe && Be.awaitingPurchase) return !0;
            const Qe = (0, dN.d)(Ne, null),
              Fe = (0, mF.x)(Ne, Be.canAfford(Ne, Qe));
            if ("buy" !== Fe) return Me.animate([{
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
            }), "short" === Fe && Ne.currency && xe({
              id: Ae.current++,
              currency: Ne.currency,
              amount: null
            }), !1;
            Be.buy(ee, Ne), Me.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), Ne.currency && Qe > 0 && xe({
              id: Ae.current++,
              currency: Ne.currency,
              amount: Qe
            });
            const ge = Me.querySelector(".BedwarsTileArt");
            if (ge && Ee && !AF.includes(Ee)) {
              const ee = ge.getBoundingClientRect(),
                Me = Math.min(ee.width, ee.height),
                Pe = {
                  id: Ae.current++,
                  item: Ne,
                  left: ee.left + (ee.width - Me) / 2,
                  top: ee.top + (ee.height - Me) / 2,
                  size: Me,
                  drop: window.innerHeight - ee.top
                };
              Ge((ee => [...ee, Pe]))
            }
            return !0
          },
          showTip: (ee, Me) => {
            if (null === ee || null === Me) return void we(null);
            const Pe = Me.getBoundingClientRect();
            we({
              itemKey: ee,
              left: Pe.left + Pe.width / 2,
              top: Pe.top,
              bottom: Pe.bottom
            })
          }
        },
        qe = oe ? Le[oe.itemKey] : void 0,
        ze = {
          "--bwRows": Math.min(De.maxRows, be),
          "--bwCols": De.columns,
          "--bwRepeat": "250ms"
        };
      return (0, ke.jsxs)("div", {
        className: Ne()("BedwarsShopHost", {
          BedwarsShopTouch: Se,
          BedwarsShopScrolls: ve
        }),
        style: ze,
        onPointerDownCapture: () => {
          we(null)
        },
        children: [(0, ke.jsxs)("div", {
          className: "BedwarsShop",
          children: [(0, ke.jsx)("div", {
            ref: Ie,
            className: "BedwarsShopClose"
          }), (0, ke.jsxs)("header", {
            className: "BedwarsShopHead",
            children: [(0, ke.jsxs)("nav", {
              className: "BedwarsShopTabs",
              "data-pad-tabs": "2",
              children: [Ve.map((ee => {
                let {
                  categoryKey: Me,
                  tab: Pe
                } = ee;
                const Be = Me === Ue;
                return (0, ke.jsxs)("button", {
                  type: "button",
                  className: Ne()("BedwarsShopTab", {
                    BedwarsShopTabSelected: Be
                  }),
                  "aria-label": Ze(`bedwarsShop:${Pe}`),
                  title: Ze(`bedwarsShop:${Pe}`),
                  "aria-pressed": Be,
                  "data-pad-tab": !0,
                  "data-pad-selected": Be ? "true" : void 0,
                  onClick: () => {
                    ie(Me)
                  },
                  children: [(0, ke.jsx)(Qe.c, {
                    name: nF[Pe]
                  }), "quickBuy" === Pe && !Be && re && (0, ke.jsx)(ge.d, {
                    gold: !0,
                    top: "-6px",
                    right: "-6px"
                  })]
                }, Me)
              })), ue && (0, ke.jsx)("button", {
                type: "button",
                className: "BedwarsShopTab",
                "aria-label": Ze("lobbyManageEntry:manageLobby"),
                title: Ze("lobbyManageEntry:manageLobby"),
                onClick: ue,
                "data-pad-destructive": !0,
                children: (0, ke.jsx)(Qe.c, {
                  name: "users-gear"
                })
              })]
            }), (0, ke.jsx)(DF, {
              currencyAmounts: me,
              fx: Je,
              onFxEnd: ee => {
                Xe((Me => Me.filter((Me => Me.id !== ee))))
              }
            })]
          }), (0, ke.jsxs)("div", {
            className: "BedwarsShopMain",
            children: [(0, ke.jsx)("div", {
              ref: ne,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                we(null)
              },
              children: (0, ke.jsxs)("div", {
                className: Ne()("BedwarsShopWellInner", {
                  BedwarsShopWellInnerBoard: Ce.length > 0
                }),
                children: [Ce.length > 0 && (0, ke.jsx)("div", {
                  className: "BedwarsBoard",
                  style: {
                    "--bwStats": Ce.length
                  },
                  children: Ce.map((ee => {
                    const Me = Le[ee.itemKey];
                    return (0, ke.jsx)(vF, {
                      entry: {
                        ...ee,
                        item: Me,
                        state: (0, mF.x)(Me, We(Me)),
                        currency: Ye(Me)
                      },
                      actions: He
                    }, ee.itemKey)
                  }))
                }), Ce.length > 0 && (0, ke.jsx)("div", {
                  className: "BedwarsBoardLabel",
                  children: Ze("bedwarsShop:teamUpgrades")
                }), (0, ke.jsx)("div", {
                  className: "BedwarsShopGrid",
                  children: (0, mF.v)(Le).map((ee => {
                    const Me = Le[ee];
                    return (0, ke.jsx)(SF, {
                      itemKey: ee,
                      item: Me,
                      state: (0, mF.x)(Me, We(Me)),
                      currency: Ye(Me),
                      waiting: Oe,
                      actions: He
                    }, ee)
                  }))
                })]
              })
            }), (0, ke.jsx)(RF, {
              scrollerRef: ne
            })]
          }), Re]
        }), oe && qe && (0, ke.jsxs)("div", {
          className: Ne()("BedwarsShopTip", {
            BedwarsShopTipBelow: oe.top < 120
          }),
          style: {
            left: oe.left,
            top: oe.top < 120 ? oe.bottom : oe.top
          },
          children: [(0, ke.jsx)("b", {
            children: (0, ke.jsx)(rN.e, {
              text: null !== (fe = qe.customTitle) && void 0 !== fe ? fe : oe.itemKey
            })
          }), (0, ke.jsx)(rN.e, {
            text: qe.description
          })]
        }), le.map((ee => (0, ke.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: ee.left,
            top: ee.top,
            width: ee.size,
            height: ee.size,
            "--bwDrop": `${ee.drop}px`
          },
          onAnimationEnd: () => {
            Ge((Me => Me.filter((Me => Me.id !== ee.id))))
          },
          children: ee.item.image && (0, ke.jsx)(ZN, {
            item: ee.item
          })
        }, ee.id)))]
      })
    }

    function oF(ee) {
      let {
        currency: Me,
        info: Pe,
        smaller: fe,
        show: Ee
      } = ee;
      const Qe = (0, Be.useRef)(null);
      (0, IF.h)(Me, Qe, Ee);
      const Fe = (0, IF.i)(Me, Pe.amount);
      return (0, ke.jsxs)("div", {
        className: Ne()("ShopCurrencyDiv", {
          SmallText: fe
        }),
        children: [(0, ke.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, ke.jsx)("div", {
            ref: Qe,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: Pe.iconColour
            },
            children: (0, ke.jsx)(PF, {
              iconName: Pe.icon
            })
          }), "\xa0", (0, rF.b)(Fe, 6)]
        }), void 0 !== Pe.subtext && Pe.subtext.length > 0 && (0, ke.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, ke.jsx)(rN.e, {
            text: Pe.subtext
          })
        })]
      })
    }
    class wF {
      constructor(ee) {
        this.info = ee
      }
      static fromShopInfo(ee) {
        const Me = {};
        for (const Pe in ee) {
          const Be = !0 === ee[Pe].redDot && !0 !== ee[Pe].forceRemoveRedDot;
          Me[Pe] = {
            redDot: Be,
            items: {}
          };
          for (const fe in ee[Pe].items) {
            const Be = ee[Pe].items[fe],
              Ee = !0 === Be.redDot && !0 !== Be.forceRemoveRedDot;
            Me[Pe].items[fe] = {
              redDot: Ee
            }
          }
        }
        return new wF(Me)
      }
      anyCategoryHasRedDots() {
        for (const ee in this.info)
          if (this.categoryHasRedDot(ee)) return !0;
        return !1
      }
      doesCategoryExist(ee) {
        return !(0, yP.M)(this.info[ee])
      }
      categoryHasRedDot(ee) {
        return !0 === this.info[ee].redDot
      }
      updateCategoryRedDot(ee, Me) {
        this.info[ee].redDot = Me
      }
      doesItemExist(ee, Me) {
        return this.doesCategoryExist(ee) && !(0, yP.M)(this.info[ee].items[Me])
      }
      itemHasRedDot(ee, Me) {
        return !0 === this.info[ee].items[Me].redDot
      }
      updateItemRedDot(ee, Me, Pe) {
        this.info[ee].items[Me].redDot = Pe
      }
      shallowCopy() {
        return new wF(this.info)
      }
    }

    function JF(ee, Me) {
      return `${ee}\x1f${Me}`
    }

    function XF(ee, Me, Pe) {
      const Be = wF.fromShopInfo(ee);
      for (const Qe in ee) {
        var fe;
        if (Pe.doesCategoryExist(Qe)) {
          (null === (fe = Me[Qe]) || void 0 === fe ? void 0 : fe.redDot) === ee[Qe].redDot && Be.updateCategoryRedDot(Qe, Pe.categoryHasRedDot(Qe));
          for (const fe in ee[Qe].items) {
            var Ee, Ne;
            Pe.doesItemExist(Qe, fe) && ((null === (Ee = Me[Qe]) || void 0 === Ee || null === (Ne = Ee.items[fe]) || void 0 === Ne ? void 0 : Ne.redDot) === ee[Qe].items[fe].redDot && Be.updateItemRedDot(Qe, fe, Pe.itemHasRedDot(Qe, fe)))
          }
        }
      }
      return Be
    }

    function lF(ee, Me, Pe, Be) {
      if (null !== Me && !Be) return Me;
      if (null === Pe || !ee[Pe]) {
        const Me = (0, AN.n)(ee);
        return Me.length > 0 ? Me[0] : null
      }
      return Pe
    }

    function GF(ee, Me, Pe) {
      if ((0, yP.M)(ee) || 0 === Object.keys(ee).length) return {
        shopInfo: {},
        redDotInfo: wF.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: Be,
        autoSelectCategory: fe
      } = function(ee) {
        const Me = Je.siteUsedData[Je.siteUsed].adConfig.showRewardedAds,
          Pe = {};
        let Be = null;
        for (const fe in ee) {
          const Ee = ee[fe],
            Ne = {};
          let Qe = !1;
          for (const ee in Ee.items) {
            const Pe = Ee.items[ee];
            (0, dN.j)(Pe, Me) && (Ne[ee] = Pe, Qe = !0)
          }
          Qe && (Pe[fe] = {
            ...Ee,
            items: Ne
          }, !0 === Ee.autoSelectCategory && (Be = fe))
        }
        return {
          shopInfo: Pe,
          autoSelectCategory: Be
        }
      }(ee);
      return {
        shopInfo: Be,
        redDotInfo: XF(Be, Me.shopInfo, Me.redDotInfo),
        selectedCategoryKey: lF(Be, fe, Me.selectedCategoryKey, Pe)
      }
    }

    function VF(ee, Me, Pe, Be, fe) {
      const Ee = {},
        Ne = (ee, Me, Ne, Qe) => {
          var Fe, ge;
          const Ue = JF(ee, Me),
            Ke = null !== (Fe = Pe[Ue]) && void 0 !== Fe ? Fe : Pe[Me];
          if (null !== (ge = Qe.userInput) && void 0 !== ge && ge.type) switch (Qe.userInput.type) {
            case "dropdown": {
              var ke;
              const ee = !Ke || !Qe.userInput.dropdownOptions.some((ee => (0, dN.f)(ee) === Ke)),
                Me = Qe.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === Ne || void 0 === Ne || null === (ke = Ne.userInput) || void 0 === ke ? void 0 : ke.type) || JSON.stringify(Ne.userInput.dropdownOptions) !== JSON.stringify(Qe.userInput.dropdownOptions)),
                Pe = Qe.userInput,
                Be = !(0, yP.M)(Pe.initialValue) && Pe.dropdownOptions.some((ee => (0, dN.f)(ee) === Pe.initialValue));
              var ie;
              if (ee || Me)
                if (Be) Ee[Ue] = null !== (ie = Qe.userInput.initialValue) && void 0 !== ie ? ie : null;
                else Qe.userInput.dropdownOptions.length > 0 ? Ee[Ue] = (0, dN.f)(Qe.userInput.dropdownOptions[0]) : Ee[Ue] = null;
              else Ee[Ue] = Ke;
              return
            }
            case "text":
            case "number":
              var de, me, Oe;
              if ((null === Ne || void 0 === Ne ? void 0 : Ne.userInput) !== Qe.userInput) Ee[Ue] = null !== (de = null !== (me = Qe.userInput.initialValue) && void 0 !== me ? me : Ke) && void 0 !== de ? de : "";
              else Ee[Ue] = null !== (Oe = null !== Ke && void 0 !== Ke ? Ke : Qe.userInput.initialValue) && void 0 !== Oe ? Oe : "";
              return;
            case "color":
              var Re, ue, Ze;
              if ((null === Ne || void 0 === Ne ? void 0 : Ne.userInput) !== Qe.userInput) Ee[Ue] = null !== (Re = null !== (ue = Qe.userInput.initialValue) && void 0 !== ue ? ue : Ke) && void 0 !== Re ? Re : "#000000";
              else Ee[Ue] = null !== (Ze = null !== Ke && void 0 !== Ke ? Ke : Qe.userInput.initialValue) && void 0 !== Ze ? Ze : "#000000";
              return;
            case "player": {
              const ee = (0, dN.i)(Be, fe, Qe.userInput);
              return void(Ke && ee.includes(Ke) ? Ee[Ue] = Ke : Ee[Ue] = ee.length > 0 ? ee[0] : null)
            }
          }
        };
      for (const Fe in ee)
        for (const Pe in ee[Fe].items) {
          var Qe;
          const Be = ee[Fe].items[Pe];
          Ne(Fe, Pe, null === (Qe = Me[Fe]) || void 0 === Qe ? void 0 : Qe.items[Pe], Be)
        }
      return Ee
    }
    const yF = (0, Be.memo)((function(ee) {
      var Me, Pe;
      let {
        show: fe
      } = ee;
      const Ee = (0, fP.e)("players", YF),
        Qe = (0, fP.e)("players", TF),
        Fe = (0, vN.d)(),
        [Ke, ie] = (0, Be.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: wF.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        me = (0, Be.useRef)(""),
        Oe = (0, Be.useRef)(null),
        Re = (0, Be.useRef)(null),
        ue = (0, Be.useRef)(0),
        Se = (0, Be.useRef)(void 0),
        re = (0, Be.useRef)(null),
        De = (0, Be.useRef)(Ke),
        be = (0, Be.useRef)(null),
        ve = Ke.redDotInfo.anyCategoryHasRedDots(),
        [ne, Ae] = (0, Be.useState)(null),
        oe = (0, Be.useRef)(!1);
      let we = !1,
        Je = 0,
        Xe = 0;
      if (Ke.currencyAmounts) {
        for (const ee in Ke.currencyAmounts) {
          var le;
          const Me = Ke.currencyAmounts[ee];
          Me.hidden || (Je++, (null === (le = Me.subtext) || void 0 === le ? void 0 : le.length) > 0 && Xe++)
        }
        we = Je + Xe > 4
      }(0, Be.useEffect)((() => {
        LP.i.cU("showShopIconRedDot", ve, !0)
      }), [ve]), (0, Be.useEffect)((() => {
        Ie.gameBridge.send("setShopOpen", fe), fe || (clearTimeout(Se.current), ie((ee => ee.awaitingPurchase ? {
          ...ee,
          awaitingPurchase: !1
        } : ee)))
      }), [fe]), (0, Be.useEffect)((() => () => {
        Ie.gameBridge.send("setShopOpen", !1), clearTimeout(Se.current)
      }), []), (0, Be.useEffect)((() => {
        var ee;
        De.current = Ke, (0, OF.d)((null !== (ee = be.current) && void 0 !== ee ? ee : Ke).shopInfo, Ke.currencyAmounts)
      }), [Ke]), (0, Be.useEffect)((() => {
        if (null === ne) return;
        return (0, DN.e)("pointerdown", (ee => {
          const Me = ee.target;
          null !== Me && void 0 !== Me && Me.closest(".ShopItem") || Ae(null)
        }))
      }), [ne]);
      const Ge = ee => {
          ie((Me => ({
            ...Me,
            ...ee
          })))
        },
        Ve = ee => {
          var Me;
          clearTimeout(null === (Me = Ke.onBoughtInfo) || void 0 === Me ? void 0 : Me.timeout);
          const Pe = setTimeout((() => {
            Ge({
              onBoughtInfo: null
            })
          }), AN.e);
          me.current = ee, Ge({
            onBoughtInfo: {
              text: ee,
              timeout: Pe,
              categoryKey: Oe.current
            }
          })
        },
        ye = ee => {
          const Me = GF(ee, Ke, !0);
          return 0 === Object.keys(Me.shopInfo).length && ae.d.set({
            openEverythingMenuName: null
          }), {
            ...Me,
            userInputsPerItem: VF(Me.shopInfo, Ke.shopInfo, Ke.userInputsPerItem, Ee, Qe)
          }
        },
        Le = () => {
          var ee;
          return null !== (ee = be.current) && void 0 !== ee ? ee : Ke
        },
        Ce = ee => {
          const Me = Le(),
            Pe = GF(ee, Me, !1);
          be.current = Pe, (0, OF.d)(Pe.shopInfo, De.current.currencyAmounts);
          const Be = Pe.redDotInfo.anyCategoryHasRedDots();
          Be !== Me.redDotInfo.anyCategoryHasRedDots() && LP.i.cU("showShopIconRedDot", Be, !0)
        },
        We = () => {
          const ee = be.current;
          null !== ee && (be.current = null, ie((Me => {
            const Pe = VF(ee.shopInfo, Me.shopInfo, Me.userInputsPerItem, Ee, Qe);
            return {
              ...Me,
              ...ee,
              userInputsPerItem: Pe
            }
          })))
        },
        Ye = (ee, Me, Pe) => {
          const Be = Ke.selectedCategoryKey,
            fe = JF(Be, ee),
            Ee = null !== Pe && void 0 !== Pe ? Pe : Ke.userInputsPerItem[fe],
            Ne = {
              categoryKey: Be,
              itemKey: ee,
              userInput: Ee
            };
          if (Oe.current = Be, Me.isRewardedAd) {
            if (Date.now() - ue.current < 5e3) return;
            (0, CM.W)((() => {
              var Pe, Be, Ee;
              console.log("bought rewarded ad");
              const Qe = be.current,
                Fe = (null !== Qe && void 0 !== Qe ? Qe : De.current).shopInfo,
                ge = Ne.categoryKey ? null === (Pe = Fe[Ne.categoryKey]) || void 0 === Pe ? void 0 : Pe.items[ee] : null;
              if (!ge || !ge.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (Be = Me.userInput) || void 0 === Be ? void 0 : Be.type) === (null === ge || void 0 === ge || null === (Ee = ge.userInput) || void 0 === Ee ? void 0 : Ee.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: Ue,
                userInputsPerItem: Ke
              } = De.current, ke = qe.current;
              Ne.userInput = (null === Qe ? Ke : VF(Qe.shopInfo, Ue, Ke, ke.playerIds, ke.localPlayerId))[fe], Ie.gameBridge.send("buyShopItem", Ne), Me.onBoughtMessage && Ve(Me.onBoughtMessage)
            })), ue.current = Date.now()
          } else {
            Ie.gameBridge.send("buyShopItem", Ne), Ge({
              awaitingPurchase: !0
            }), clearTimeout(Se.current), Se.current = setTimeout((() => {
              re.current = null, Ge({
                awaitingPurchase: !1
              })
            }), 1e3);
            const ee = (0, dN.d)(Me, Ee);
            if (re.current = null, !isNaN(ee) && (0, AN.j)(Ke.currencyAmounts, Me.currency)) {
              0 !== ee && (re.current = {
                currency: Me.currency,
                amountBefore: Ke.currencyAmounts[Me.currency].amount
              });
              const Pe = {
                ...Ke.currencyAmounts
              };
              Pe[Me.currency].amount -= ee, Ge({
                currencyAmounts: Pe
              })
            }
            Me.onBoughtMessage && Ve(Me.onBoughtMessage)
          }
        },
        xe = (ee, Me) => {
          if (null === Me || !ee.shopInfo[Me]) return ee;
          let Pe = ee.redDotInfo;
          return Pe.categoryHasRedDot(Me) && (Pe.updateCategoryRedDot(Me, !1), Pe = Pe.shallowCopy()), {
            ...ee,
            selectedCategoryKey: Me,
            redDotInfo: Pe
          }
        },
        He = ee => {
          We(), ie((Me => xe(Me, ee)))
        };
      (0, kP.h)(bN.h, (() => {
        We(), ie((ee => {
          const Me = (0, bN.j)((0, AN.n)(ee.shopInfo), ee.selectedCategoryKey, (Me => (0, bN.g)(ee.shopInfo[Me].items)));
          return Me === ee.selectedCategoryKey ? ee : xe(ee, Me)
        }))
      })), (0, kP.h)("showShopFromServer", (ee => {
        let {
          toggle: Me,
          Ye: Pe
        } = ee;
        const Be = 0 !== Object.keys(Le().shopInfo).length;
        Pe && He(Pe), !Be || Me && fe ? ae.d.set({
          openEverythingMenuName: null
        }) : ae.d.set({
          openEverythingMenuName: WM.r.SHOP
        })
      })), (0, kP.h)(AN.l, (ee => {
        He(ee), ae.d.set({
          openEverythingMenuName: WM.r.SHOP
        })
      })), (0, kP.h)("closeShopOnDamaged", (() => {
        fe && ae.d.set({
          openEverythingMenuName: null
        })
      })), (0, kP.h)("overShopInfo", (ee => {
        Ve(ee)
      })), (0, Ze.i)("currencyAmounts", (ee => {
        var Me;
        const Pe = re.current;
        Pe && (null === ee || void 0 === ee || null === (Me = ee[Pe.currency]) || void 0 === Me ? void 0 : Me.amount) === Pe.amountBefore ? Ge({
          currencyAmounts: ee
        }) : (re.current = null, Ge({
          currencyAmounts: ee,
          awaitingPurchase: !1
        }))
      })), (0, Ze.i)("shopInfo", (ee => {
        fe ? Ge({
          ...ye(ee),
          awaitingPurchase: !1
        }) : Ce(ee)
      })), (0, Be.useLayoutEffect)((() => {
        fe && We()
      }), [fe]);
      const qe = (0, Be.useRef)({
        playerIds: Ee,
        localPlayerId: Qe
      });
      (0, Be.useEffect)((() => {
        qe.current.playerIds === Ee && qe.current.localPlayerId === Qe || (qe.current = {
          playerIds: Ee,
          localPlayerId: Qe
        }, fe ? ie((ee => {
          const Me = ye(ee.shopInfo);
          return {
            ...ee,
            ...Me
          }
        })) : Ce(Le().shopInfo))
      }), [Ee, Qe]);
      const ze = Ke.selectedCategoryKey,
        pe = (0, oQ.g)(),
        ce = (ee, Me) => (0, AN.g)(Ke.currencyAmounts, ee, Me),
        je = (ee, Me) => {
          var Pe, Be, fe;
          const Ee = JF(ze, ee),
            Qe = Ke.shopInfo[ze].items[ee],
            Fe = pe ? Qe : function(ee) {
              var Me, Pe, Be, fe, Ee;
              const Ne = ee.ifHyperRankUnsold;
              if (!Ne) return ee;
              return {
                ...ee,
                canBuy: null !== (Me = Ne.canBuy) && void 0 !== Me ? Me : ee.canBuy,
                buyButtonText: null !== (Pe = Ne.buyButtonText) && void 0 !== Pe ? Pe : ee.buyButtonText,
                customTitle: null !== (Be = Ne.customTitle) && void 0 !== Be ? Be : ee.customTitle,
                description: null !== (fe = Ne.description) && void 0 !== fe ? fe : ee.description,
                hidden: null !== (Ee = Ne.hidden) && void 0 !== Ee ? Ee : ee.hidden
              }
            }(Qe);
          if (Fe.hidden) return null;
          const ie = Ke.userInputsPerItem[Ee],
            de = (0, dN.d)(Fe, ie),
            me = ce(Fe, de),
            Oe = Fe.enchant,
            Re = Oe ? (0, Te.rb)(null !== (Pe = Fe.customTitle) && void 0 !== Pe ? Pe : ee, {
              colour: Te.nb[Oe.tier]
            }) : null !== (Be = Fe.customTitle) && void 0 !== Be ? Be : ee,
            ue = Me => {
              const Pe = null !== Me && void 0 !== Me ? Me : ie,
                Be = void 0 !== Me ? (0, dN.d)(Fe, Me) : de;
              ce(Fe, Be) && null !== Pe && Ye(ee, Fe, Me);
              let fe = Ke.redDotInfo;
              fe.itemHasRedDot(ze, ee) && (fe.updateItemRedDot(ze, ee, !1), fe = fe.shallowCopy()), Ge({
                redDotInfo: fe
              })
            };
          return (0, ke.jsxs)("div", {
            className: Ne()("ShopItem", {
              ShopItemNoInput: !Fe.userInput,
              ShopItemNoInputCanBuy: !Fe.userInput && me,
              ShopItemNoInputSelected: Fe.isSelected,
              ShopItemEnchant: !!Oe
            }),
            "data-pad-focusable": !Fe.userInput || void 0,
            "data-pad-unavailable": !Fe.userInput && !me || void 0,
            "data-pad-repeat": null !== (fe = (0, bN.d)(Fe)) && void 0 !== fe ? fe : void 0,
            "data-pad-repeat-wait": Ke.awaitingPurchase || void 0,
            onClick: () => {
              if (Oe && oe.current) {
                if (ne !== Ee) return void Ae(Ee);
                Ae(null)
              }
              Fe.userInput || ue()
            },
            onPointerDown: ee => {
              Oe && (oe.current = (0, ON.t)(ee))
            },
            onPointerEnter: ee => {
              Oe && !(0, ON.t)(ee) && Ae(Ee)
            },
            onPointerLeave: ee => {
              Oe && !(0, ON.t)(ee) && Ae((ee => ee === Ee ? null : ee))
            },
            style: {
              zIndex: Object.keys(Ke.shopInfo[ze].items).length - Me
            },
            children: [Ke.redDotInfo.itemHasRedDot(ze, ee) && (0, ke.jsx)(ge.d, {
              top: "-6px",
              right: "-6px"
            }), Fe.badge && (0, ke.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, ke.jsx)("div", {
                className: Ne()("ShopBadgeMain", Fe.badge.type),
                children: (0, ke.jsx)(rN.e, {
                  text: Fe.badge.text
                })
              })
            }), (0, ke.jsx)("div", {
              className: "ShopItemLeft",
              children: Fe.image && (0, ke.jsx)(ZN, {
                item: Fe,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, ke.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, ke.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, ke.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, ke.jsx)(rN.e, {
                    text: Re
                  })
                }), (0, ke.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, ke.jsx)(rN.e, {
                    text: Fe.description
                  })
                })]
              }), Fe.userInput && (0, ke.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: ee => {
                  ee.stopPropagation()
                },
                children: [(0, ke.jsx)(CF, {
                  item: Fe,
                  currInput: ie,
                  updateInput: Me => {
                    ((ee, Me, Pe) => {
                      const Be = JF(ee, Me),
                        fe = {
                          ...Ke.userInputsPerItem
                        };
                      fe[Be] = Pe, Ge({
                        userInputsPerItem: fe
                      })
                    })(ze, ee, Me)
                  },
                  onSubmit: ee => {
                    ue(ee)
                  }
                }), ("dropdown" !== Fe.userInput.type || !Fe.userInput.autoSubmit) && (0, ke.jsx)(Ue.h, {
                  className: "ItemCostButton",
                  disabled: !me && null !== ie,
                  onClick: () => {
                    ue()
                  },
                  children: (0, ke.jsx)(LF, {
                    item: Fe,
                    cost: de,
                    currencyAmounts: Ke.currencyAmounts
                  })
                })]
              })]
            }), !Fe.userInput && (0, ke.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, ke.jsx)(LF, {
                item: Fe,
                cost: de,
                currencyAmounts: Ke.currencyAmounts
              })
            }), Oe && ne === Ee && (0, ke.jsxs)("div", {
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, ke.jsx)(rN.e, {
                text: Re
              }), (0, ke.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, ke.jsx)(rN.e, {
                  text: (0, mN.c)("", Oe.enchantments, Oe.enchantmentData)
                })
              })]
            })]
          }, Ee)
        },
        se = function(ee) {
          for (const Me in ee)
            if (ee[Me].smp) return !0;
          return !1
        }(Ke.shopInfo),
        he = qN(Ke.shopInfo, ze),
        te = function(ee, Me) {
          var Pe;
          return !!Me && !(null === (Pe = ee[Me]) || void 0 === Pe || !Pe.loadout)
        }(Ke.shopInfo, ze),
        eM = () => {
          (0, nN.d)({
            page: (0, nN.c)(),
            source: "shop"
          })
        },
        MM = (0, mF.q)(Ke.shopInfo),
        PM = (0, ke.jsx)("div", {
          className: Ne()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== Ke.onBoughtInfo
          }),
          children: (0, ke.jsx)(rN.e, {
            text: me.current
          })
        });
      return (0, ke.jsxs)(kN.e, {
        className: "Menu ShopBody",
        show: fe,
        children: [MM && fe && Ke.shopInfo[ze] && (0, ke.jsx)(aF, {
          shopInfo: Ke.shopInfo,
          selectedCategoryKey: ze,
          selectCategory: He,
          buy: Ye,
          canAfford: ce,
          currencyAmounts: Ke.currencyAmounts,
          awaitingPurchase: Ke.awaitingPurchase,
          message: PM,
          manageLobby: Fe ? eM : null
        }), 0 !== Object.keys(Ke.shopInfo).length && !MM && (0, ke.jsxs)(ke.Fragment, {
          children: [(0, ke.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, ke.jsx)(de, {
              items: pQ(Ke.shopInfo).map((ee => {
                var Me;
                return ee === HQ ? {
                  id: ee,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: ee,
                  title: null !== (Me = Ke.shopInfo[ee].customTitle) && void 0 !== Me ? Me : ee,
                  redDot: Ke.redDotInfo.categoryHasRedDot(ee)
                }
              })),
              link: Fe ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: eM
              } : void 0,
              selectedItemId: te ? HQ : ze,
              onClick: ee => {
                ee !== HQ ? He(ee) : te || He(qQ(Ke.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, bN.e)(ze)
            }), (0, ke.jsx)("div", {
              className: "MenuSideBarFooter",
              children: Ke.currencyAmounts && Object.keys(Ke.currencyAmounts).map((ee => {
                const Me = Ke.currencyAmounts[ee];
                return Me.hidden ? null : (0, ke.jsx)(oF, {
                  currency: ee,
                  info: Me,
                  smaller: we,
                  show: fe
                }, ee)
              }))
            })]
          }), (0, ke.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [se && (0, ke.jsx)(YQ, {
              show: fe,
              shopInfo: Ke.shopInfo,
              selectedCategoryKey: ze,
              buy: (ee, Me, Pe) => {
                Ye(ee, Me, Pe)
              },
              canAfford: ce,
              message: Ke.onBoughtInfo
            }), te && fe && (0, ke.jsxs)(ke.Fragment, {
              children: [PM, (0, ke.jsx)(FF, {
                shopInfo: Ke.shopInfo,
                selectedCategoryKey: ze,
                selectCategory: He,
                buy: Ye,
                canAfford: ce,
                currencyAmounts: Ke.currencyAmounts
              })]
            }), null === he && !te && (0, ke.jsxs)(ke.Fragment, {
              children: [PM, (0, ke.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, ke.jsxs)("div", {
                  className: "ShopItemsInner",
                  children: [(null === (Me = Ke.shopInfo[ze]) || void 0 === Me ? void 0 : Me.description) && (0, ke.jsx)("div", {
                    className: "ShopCategoryDescription",
                    children: (0, ke.jsx)(rN.e, {
                      text: Ke.shopInfo[ze].description
                    })
                  }), fe && (0, ke.jsx)("div", {
                    className: "ShopItems",
                    ref: Re,
                    "data-pad-initial-area": !0,
                    children: (0, AN.n)(null === (Pe = Ke.shopInfo[ze]) || void 0 === Pe ? void 0 : Pe.items).map(((ee, Me) => je(ee, Me)))
                  })]
                })
              })]
            })]
          })]
        })]
      })
    }));

    function LF(ee) {
      let {
        item: Me,
        cost: Pe,
        currencyAmounts: Be
      } = ee;
      const fe = !isNaN(Pe) && 0 !== Pe && (0, AN.j)(Be, Me.currency);
      let Ee = null;
      return Me.buyButtonText ? Ee = Me.buyButtonText : fe ? (Ee = Pe, Me.sell && (Ee = -1 * Pe), Ee = Ee.toString()) : 0 === Pe ? Ee = "Free" : Me.isRewardedAd && (Ee = "Watch ad"), (0, yP.M)(Ee) || " " === Ee ? null : (0, ke.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [fe && (0, ke.jsx)("div", {
          style: {
            color: Be[Me.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, ke.jsx)(PF, {
            iconName: Be[Me.currency].icon
          })
        }), (0, ke.jsx)("div", {
          className: "BuyItemCost",
          children: (0, ke.jsx)(rN.e, {
            text: Ee
          })
        })]
      })
    }

    function CF(ee) {
      let {
        item: Me,
        currInput: Pe,
        updateInput: fe,
        onSubmit: Ee
      } = ee;
      const {
        t: Ne
      } = (0, Fe.A)(), Qe = (0, Be.useRef)(null);
      if ((0, Be.useEffect)((() => {
          const ee = Qe.current;
          ee && ee.value !== Pe && document.activeElement !== ee && (ee.value = null !== Pe && void 0 !== Pe ? Pe : "")
        }), [Pe]), !Me.userInput) return null;
      let ge = Me.userInput;
      if (re.featureFlags.sanitizeShopInput && "text" === Me.userInput.type && (ge = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === ge.type || "number" === ge.type) {
        var Ue, Ke;
        console.assert(void 0 !== Pe, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Me)}`);
        const ee = "text" === ge.type && ge.wordCharsOnly;
        return (0, ke.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, ke.jsx)(ve.d, {
            className: "ShopItemUserInputText",
            placeholderText: Ne(ge.placeholderText),
            defaultValue: Pe,
            domRef: Qe,
            onValueChange: (Me, Pe) => {
              !0 === ee && (Me = (0, Yf.db)(Me)), Qe.current.value = Me, fe(Me)
            },
            onEnter: Ee,
            type: ge.type
          }, (null !== (Ue = ge.initialValue) && void 0 !== Ue ? Ue : "") + (null !== (Ke = ge.placeholderText) && void 0 !== Ke ? Ke : ""))
        })
      }
      if ("dropdown" === ge.type) {
        console.assert(void 0 !== Pe, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Me)}`);
        const ee = ge.autoSubmit;
        return (0, ke.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, ke.jsx)(PP.c, {
            options: ge.dropdownOptions.map((ee => (0, dN.f)(ee))),
            value: Pe,
            onChange: Me => {
              let {
                value: Pe
              } = Me;
              fe(Pe), ee && Ee(Pe)
            }
          })
        })
      }
      return "player" === ge.type ? (0, ke.jsx)(WF, {
        userInput: ge,
        currInput: Pe,
        updateInput: fe
      }) : "color" === ge.type ? (0, ke.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, ke.jsx)("input", {
          type: "color",
          value: Pe,
          onChange: ee => {
            fe(ee.target.value)
          }
        })
      }) : null
    }

    function WF(ee) {
      let {
        userInput: Me,
        currInput: Pe,
        updateInput: Be
      } = ee;
      const fe = (0, fP.h)("players"),
        Ee = (0, fP.h)("hiddenPlayerNames"),
        Ne = (0, dN.i)(fe.ids, fe.localId, Me);
      return (0, ke.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, ke.jsx)(PP.c, {
          options: Ne.map((ee => {
            const {
              name: Me
            } = fe.byId[ee];
            return {
              value: ee,
              label: null === Me ? "" : (0, IN.g)(Me, Ee)
            }
          })),
          value: Pe,
          onChange: ee => {
            let {
              value: Me
            } = ee;
            Be(Me)
          }
        })
      })
    }

    function YF(ee) {
      let {
        ids: Me
      } = ee;
      return Me
    }

    function TF(ee) {
      let {
        localId: Me
      } = ee;
      return Me
    }
    var xF = Pe(1901);
    const HF = (0, Pe(1661).j)((ee => ee.PadLobbyShortcuts)),
      qF = (0, Be.lazy)((() => Promise.resolve().then((() => Pe(5678))).then((ee => ({
        default: ee.Lobbyleaderboard
      }))))),
      zF = (0, Be.lazy)((() => Pe.e(269).then((() => Pe(43877))).then((ee => ({
        default: ee.LobbyManageView
      })))));

    function pF(ee) {
      let {
        show: Me
      } = ee;
      return Me ? (0, ke.jsx)(cF, {}) : null
    }

    function cF() {
      const ee = (0, vN.d)();
      return (0, ke.jsxs)(ke.Fragment, {
        children: [(0, ke.jsx)(HF, {}), (0, ke.jsxs)(Be.Suspense, {
          fallback: (0, ke.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, ke.jsx)(ne.d, {})
          }),
          children: [ee && (0, ke.jsx)(zF, {
            leaderboard: (0, ke.jsx)(qF, {})
          }), !ee && (0, ke.jsx)(qF, {})]
        })]
      })
    }
    var jF = Pe(1814),
      sF = Pe(3419),
      hF = Pe(4370),
      tF = Pe(2034),
      eg = Pe(4362),
      Mg = Pe(3795),
      Pg = Pe(1745),
      Bg = Pe(1709),
      fg = Pe(4286),
      Eg = Pe(4298),
      Ng = Pe(4466),
      Qg = Pe(3266);
    const Fg = "storeRecentGiftRecipients",
      gg = new Map;

    function Ug() {
      try {
        const ee = rP.k.getItem(Fg);
        return Array.isArray(ee) ? ee.filter((ee => "string" === typeof(null === ee || void 0 === ee ? void 0 : ee.name) && ee.name.length > 0)).map((ee => ({
          name: ee.name,
          cosmetics: ee.cosmetics && "object" === typeof ee.cosmetics ? ee.cosmetics : null
        }))) : []
      } catch {
        return []
      }
    }

    function Kg(ee, Me) {
      var Pe;
      const [fe, Ee] = (0, Be.useState)(""), [Ne, Qe] = (0, Be.useState)("search"), [Fe, ge] = (0, Be.useState)(null), [Ue, Ke] = (0, Be.useState)(null), ke = (0, Be.useRef)(null), ie = (0, Be.useRef)(null);
      (0, Be.useEffect)((() => () => {
        ke.current && clearTimeout(ke.current)
      }), []), (0, Be.useEffect)((() => {
        Me || Oe()
      }), [Me]);
      const de = null !== (Pe = null === Fe || void 0 === Fe ? void 0 : Fe.name) && void 0 !== Pe ? Pe : null;

      function me() {
        ke.current && (clearTimeout(ke.current), ke.current = null)
      }

      function Oe() {
        me(), Ee(""), Qe("search"), ge(null)
      }(0, Be.useEffect)((() => {
        if (null === de || ee === Xe.NULL_USER_CONTEXT) return;
        const Me = de.toLowerCase();
        if (Me === ee.getPlayerName().toLowerCase()) return void Ke({
          name: de,
          result: {
            giftRecipientFound: !1,
            giftRecipientError: "store:giftRecipientIsYou"
          }
        });
        const Pe = gg.get(Me);
        if (Pe) return void Ke({
          name: de,
          result: Pe
        });
        let Be = !1;
        return async function(ee, Me) {
          try {
            const Pe = await (0, Xe.postJsonWithMetricsCookiesAndJsonResponse)(`${LM.clientSideServerUrls.indexUrl}/index/store/gift-recipient`, {
              giftRecipientName: Me
            }, {
              retries: 1
            }, ee.getMetricsCookies());
            if ("boolean" !== typeof(null === Pe || void 0 === Pe ? void 0 : Pe.giftRecipientFound)) throw new Error(`Unexpected gift recipient lookup response: ${JSON.stringify(Pe)}`);
            return Pe
          } catch (Pe) {
            return console.error("Failed to look up gift recipient:", Pe), {
              giftRecipientFound: !1,
              giftRecipientError: "store:giftRecipientLookupFailed"
            }
          }
        }(ee, de).catch((ee => (console.error("Gift recipient lookup failed:", ee), {
          giftRecipientFound: !1,
          giftRecipientError: "store:giftRecipientLookupFailed"
        }))).then((ee => {
          !0 !== ee.giftRecipientFound && "store:giftRecipientLookupFailed" === ee.giftRecipientError || gg.set(Me, ee), Be || Ke({
            name: de,
            result: ee
          })
        })), () => {
          Be = !0
        }
      }), [de, ee]);
      const Re = (0, Be.useMemo)((() => {
        const ee = fe.trim();
        if (!ee) return {
          status: "none"
        };
        if (!Fe || Fe.name !== ee || (null === Ue || void 0 === Ue ? void 0 : Ue.name) !== Fe.name) return {
          status: "pending",
          name: ee
        };
        const Me = Ue.result;
        return !1 === Me.giftRecipientFound ? {
          status: "error",
          name: Fe.name,
          error: Me.giftRecipientError
        } : {
          status: "found",
          name: Me.giftRecipientName,
          ownedPacks: Me.giftRecipientOwnedPacks,
          hasSuperRank: Me.giftRecipientHasSuperRank,
          isSubscriber: Me.giftRecipientIsSubscriber
        }
      }), [fe, Fe, Ue]);
      (0, Be.useEffect)((() => {
        "found" === Re.status && "typed" === (null === Fe || void 0 === Fe ? void 0 : Fe.source) && ie.current !== Re.name && (ie.current = Re.name, (0, nM.reportAnalyticsClick)({
          id: "store.gift_recipient",
          value: "typed"
        }))
      }), [Re, Fe]);
      const ue = (null === Ue || void 0 === Ue ? void 0 : Ue.name) === (null === Fe || void 0 === Fe ? void 0 : Fe.name) ? null === Ue || void 0 === Ue ? void 0 : Ue.result : null,
        Ze = !0 === (null === ue || void 0 === ue ? void 0 : ue.giftRecipientFound) ? ue.giftRecipientCosmetics : null;
      return {
        query: fe,
        via: Ne,
        recipient: Re,
        recipientCosmetics: Ze,
        type: function(ee) {
          Ee(ee), Qe("search"), me();
          const Me = ee.trim();
          Me ? ke.current = setTimeout((() => {
            ge({
              name: Me,
              source: "typed"
            })
          }), 400) : ge(null)
        },
        choose: function(ee, Me) {
          me(), Ee(ee), Qe("typed" === Me ? "search" : "prefilled" === Me ? "prefilled" : "suggestion"), ge({
            name: ee,
            source: Me
          }), "typed" !== Me && "prefilled" !== Me && (0, nM.reportAnalyticsClick)({
            id: "store.gift_recipient",
            value: Me
          })
        },
        clear: Oe,
        recordGift: function(ee, Me) {
          ! function(ee) {
            gg.delete(ee.toLowerCase())
          }(ee), Ke((Pe => {
            if (!Pe || Pe.name.toLowerCase() !== ee.toLowerCase() || !0 !== Pe.result.giftRecipientFound || "superRank" === Me) return Pe;
            const Be = Pe.result.giftRecipientOwnedPacks;
            return {
              ...Pe,
              result: {
                ...Pe.result,
                giftRecipientOwnedPacks: Be.includes(Me) ? Be : [...Be, Me]
              }
            }
          }))
        }
      }
    }
    var kg = Pe(3261),
      ig = Pe(5693),
      dg = Pe(258),
      mg = Pe(4171);
    const Og = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var Rg = Pe(3201),
      ug = Pe(651),
      Zg = Pe(3448),
      Sg = Pe(3820);

    function rg(ee) {
      let {
        cosmetics: Me
      } = ee;
      return (0, ke.jsx)("span", {
        className: "StoreRecipientAvatar",
        children: (0, ke.jsx)(Zg.c, {
          cosmetics: Me
        })
      })
    }

    function Ig(ee, Me) {
      var Pe, Be;
      const fe = null !== (Pe = ee.friend) && void 0 !== Pe ? Pe : {
        isError: !1,
        name: ee.name,
        ranks: [],
        cosmetics: null !== (Be = ee.cosmetics) && void 0 !== Be ? Be : {},
        nameColour: ug.c,
        location: {
          status: "noGamePlayed"
        }
      };
      return Me ? {
        ...fe,
        cosmetics: Me
      } : fe
    }

    function Dg(ee) {
      let {
        pending: Me
      } = ee;
      return (0, ke.jsx)("span", {
        className: "StoreRecipientLoader",
        children: Me && (0, ke.jsx)(ne.d, {})
      })
    }

    function bg(ee) {
      var Me;
      let {
        selfName: Pe,
        giftRecipient: fe,
        suggestionsVersion: Ee,
        pulseSignal: ge,
        disabled: Ke
      } = ee;
      const {
        t: ie
      } = (0, Fe.A)(), de = (0, QM.l)(), me = (0, Be.useRef)(null), Oe = (0, Be.useRef)(null), {
        query: Re,
        via: ue,
        recipient: Ze,
        recipientCosmetics: Se
      } = fe, Ie = (0, Qg.l)(Re), De = (0, Be.useMemo)((() => {
        const ee = re.featureFlags.useSocialFeatures ? de.friends.filter((ee => !ee.isError)) : [];
        return (0, Qg.h)({
          onlineFriends: (0, QM.g)(ee),
          recentRecipients: Ug(),
          friends: ee,
          selfName: Pe,
          max: 8
        })
      }), [de.friends, Pe, Ee]), be = Re.trim().toLowerCase(), ne = "search" !== ue && be ? De.find((ee => ee.name.toLowerCase() === be)) : void 0, Ae = ne && "prefilled" === ue ? [ne, ...De.filter((ee => ee !== ne))] : De, ae = "" !== be && !ne, oe = ae ? Re : "", we = Ae.length > 0;
      (0, Be.useEffect)((() => {
        me.current && me.current.value !== oe && (me.current.value = oe)
      }), [oe]), (0, Be.useEffect)((() => {
        me.current && (me.current.disabled = Ke)
      }), [Ke, ge]);
      const Je = (0, Be.useRef)(0);

      function Xe() {
        "self" !== Ie && (0, nM.reportAnalyticsClick)({
          id: "store.mode",
          value: "self"
        }), fe.clear()
      }

      function le(ee) {
        var Me, Pe;
        if (Ke) return;
        if (" " === ee.key || "Enter" === ee.key) return ee.preventDefault(), void ee.currentTarget.click();
        const Be = Array.from(null !== (Me = null === (Pe = Oe.current) || void 0 === Pe ? void 0 : Pe.querySelectorAll("[role=radio]")) && void 0 !== Me ? Me : []),
          fe = Be.indexOf(ee.currentTarget);
        let Ee;
        "ArrowRight" === ee.key || "ArrowDown" === ee.key ? Ee = Be[(fe + 1) % Be.length] : "ArrowLeft" === ee.key || "ArrowUp" === ee.key ? Ee = Be[(fe - 1 + Be.length) % Be.length] : "Home" === ee.key ? Ee = Be[0] : "End" === ee.key && (Ee = Be[Be.length - 1]), Ee && (ee.preventDefault(), Ee.focus(), Ee.click())
      }(0, Be.useEffect)((() => {
        var ee;
        ge > Je.current && !Ke && (Je.current = ge, null === (ee = me.current) || void 0 === ee || ee.focus())
      }), [ge, Ke]);
      const Ge = "self" === Ie,
        Ve = null !== (Me = null === ne || void 0 === ne ? void 0 : ne.name) && void 0 !== Me ? Me : null,
        ye = "error" === Ze.status ? Ze.error : null,
        Ce = "store:giftRecipientLookupFailed" === ye;
      return (0, ke.jsxs)("div", {
        className: Ne()("StoreRecipientStrip", {
          StoreRecipientStripDisabled: Ke,
          StoreRecipientStripNoChips: !we
        }),
        children: [(0, ke.jsx)("span", {
          className: "StoreRecipientLabel",
          "aria-hidden": !0,
          children: ie("store:buyingFor")
        }), (0, ke.jsxs)("div", {
          ref: Oe,
          className: "StoreRecipientRadios",
          role: "radiogroup",
          "aria-label": ie("store:whoIsItFor"),
          children: [(0, ke.jsxs)("div", {
            role: "radio",
            "data-pad-focusable": !0,
            "aria-checked": Ge,
            tabIndex: Ke || !Ge && null !== Ve ? -1 : 0,
            className: Ne()("StoreRecipientMe", {
              StoreRecipientChecked: Ge
            }),
            onClick: () => {
              Ke || Xe()
            },
            onKeyDown: le,
            children: [(0, ke.jsx)(Qe.c, {
              name: "user"
            }), " ", ie("store:me")]
          }), we && (0, ke.jsx)("div", {
            className: "StoreRecipientChips",
            children: Ae.map((ee => {
              const Me = ee === ne;
              return (0, ke.jsx)("div", {
                role: "radio",
                "data-pad-focusable": !0,
                "aria-checked": Me,
                tabIndex: !Ke && Me ? 0 : -1,
                title: ee.name,
                className: Ne()("StoreRecipientChip", {
                  StoreRecipientChecked: Me
                }),
                onClick: () => {
                  Ke || function(ee) {
                    "gift" !== Ie && (0, nM.reportAnalyticsClick)({
                      id: "store.mode",
                      value: "gift"
                    }), fe.choose(ee.name, ee.kind)
                  }(ee)
                },
                onKeyDown: le,
                children: (0, ke.jsx)(Sg.f, {
                  playerSocialPreview: Ig(ee, Me ? Se : null),
                  opensProfileCard: !1,
                  isFriend: null !== ee.friend,
                  hideFriendBadge: !0,
                  showLocation: null !== ee.friend,
                  status: null === ee.friend ? null : void 0,
                  trailing: Me ? (0, ke.jsx)(Dg, {
                    pending: "pending" === Ze.status
                  }) : void 0
                })
              }, ee.name)
            }))
          })]
        }), (0, ke.jsxs)("div", {
          className: Ne()("StoreRecipientSearch", {
            StoreRecipientChecked: ae,
            StoreRecipientSearchPulse: ge > 0 && !ae,
            StoreRecipientSearchError: null !== ye && !Ce
          }),
          onClick: () => {
            var ee;
            null === (ee = me.current) || void 0 === ee || ee.focus()
          },
          children: [ae && "found" === Ze.status && Se && (0, ke.jsx)(rg, {
            cosmetics: Se
          }), !(ae && "found" === Ze.status && Se) && (0, ke.jsx)(Qe.c, {
            name: "magnifying-glass",
            className: "StoreRecipientSearchIcon"
          }), (0, ke.jsx)(ve.d, {
            className: "StoreRecipientSearchInput",
            domRef: me,
            placeholderText: ie("store:searchName"),
            defaultValue: oe,
            maxLength: Le.f,
            onValueChange: function(ee) {
              "gift" !== Ie && ee.trim() && (0, nM.reportAnalyticsClick)({
                id: "store.mode",
                value: "gift"
              }), fe.type(ee)
            },
            onEnter: () => {
              var ee;
              const Me = null === (ee = me.current) || void 0 === ee ? void 0 : ee.value.trim();
              Me && fe.choose(Me, "typed")
            },
            blurOnEnter: !0
          }), ae && (0, ke.jsx)(Dg, {
            pending: "pending" === Ze.status
          }), ae && (0, ke.jsx)("div", {
            ...(0, Ue.ab)({
              disabled: Ke
            }),
            "aria-label": ie("store:clearRecipient"),
            title: ie("store:clearRecipient"),
            className: "StoreRecipientClear",
            onClick: ee => {
              ee.stopPropagation(), Ke || Xe()
            },
            children: (0, ke.jsx)(Qe.c, {
              name: "xmark"
            })
          })]
        }, ge), ye && (0, ke.jsx)("div", {
          className: Ne()("StoreRecipientPopover", {
            StoreRecipientPopoverSoft: Ce
          }),
          role: "status",
          children: ie(ye)
        })]
      })
    }
    var vg = Pe(7744),
      ng = Pe(1824),
      Ag = Pe(5053),
      ag = Pe(4550),
      og = Pe(36176),
      wg = Pe(5074),
      Jg = Pe(3832),
      Xg = Pe(7748);

    function lg(ee) {
      var Me, Pe;
      let {
        wearer: fe,
        active: Ee,
        glow: Qe = !0,
        turnable: ge = !1,
        className: Ue
      } = ee;
      const {
        t: Ke
      } = (0, Fe.A)(), ie = (0, Be.useRef)(null), [de] = (0, Be.useState)(mg.d), [me] = (0, Be.useState)(Xg.b), Oe = function(ee) {
        const [Me, Pe] = (0, Be.useState)(!1);
        return (0, Be.useEffect)((() => {
          const Me = new IntersectionObserver((ee => {
            Pe(ee[ee.length - 1].isIntersecting)
          }));
          return Me.observe(ee.current), () => {
            Me.disconnect()
          }
        }), [ee]), Me
      }(ie), Re = (0, wg.g)("storeRank"), ue = null !== (Me = fe.name) && void 0 !== Me ? Me : Ke(fe.gift ? "store:hyperWearerFriend" : "store:hyperWearerYou"), Ze = null !== (Pe = fe.cosmetics) && void 0 !== Pe ? Pe : {}, Se = `${ue}|${JSON.stringify(Ze)}`, re = Ee && Oe && !de && !Re, [Ie, De] = (0, Be.useState)(null);
      re || null === Ie || De(null);
      const be = re && Ie === Se;
      return (0, ke.jsxs)("div", {
        ref: ie,
        className: Ne()("HyperRankStage", Ue, {
          HyperRankStageDrawn: be
        }),
        children: [Qe && (0, ke.jsx)("div", {
          className: "HyperRankStageGlow"
        }), (0, ke.jsx)(aQ.c, {
          className: "HyperRankStageStandIn"
        }), re && (0, ke.jsx)(Gg, {
          name: ue,
          cosmetics: Ze,
          tryOn: me,
          turnable: ge,
          onDrawn: () => {
            De(Se)
          }
        }, Se), (0, ke.jsx)("div", {
          className: "HyperRankStageFloor"
        })]
      })
    }

    function Gg(ee) {
      let {
        name: Me,
        cosmetics: Pe,
        tryOn: fe,
        turnable: Ee,
        onDrawn: Qe
      } = ee;
      const Fe = (0, Be.useRef)(null),
        ge = (0, Be.useRef)(0),
        Ue = (0, Be.useRef)(null),
        Ke = (0, Be.useMemo)((() => {
          var ee;
          return {
            name: Me,
            ranks: [xe.f.rank],
            nameColour: null !== (ee = Pe.nameColour) && void 0 !== ee ? ee : ug.c
          }
        }), [Me, Pe.nameColour]),
        ie = ee => {
          var Me;
          (null === (Me = Ue.current) || void 0 === Me ? void 0 : Me.pointerId) === ee.pointerId && (Ue.current = null)
        },
        de = Ee ? {
          onPointerDown: ee => {
            0 === ee.button && (Ue.current = {
              pointerId: ee.pointerId,
              x: ee.clientX
            }, ee.currentTarget.setPointerCapture(ee.pointerId))
          },
          onPointerMove: ee => {
            var Me;
            const Pe = Ue.current;
            (null === Pe || void 0 === Pe ? void 0 : Pe.pointerId) === ee.pointerId && (ge.current -= (ee.clientX - Pe.x) * og.c, Pe.x = ee.clientX, null === (Me = Fe.current) || void 0 === Me || Me.turnCamera(ge.current))
          },
          onPointerUp: ie,
          onPointerCancel: ie
        } : {};
      return (0, ke.jsx)("div", {
        className: Ne()("HyperRankStageLive", {
          HyperRankStageTurnable: Ee
        }),
        ...de,
        children: (0, ke.jsx)(Be.Suspense, {
          fallback: null,
          children: (0, ke.jsx)(Jg.b, {
            ref: Fe,
            owner: "storeRank",
            framing: "showcase",
            forcedCosmetics: fe,
            nametag: Ke,
            onReady: () => {
              var ee;
              null === (ee = Fe.current) || void 0 === ee || ee.setAllCosmetics(Pe)
            },
            onDrawn: Qe
          })
        })
      })
    }

    function Vg(ee) {
      let {
        wearer: Me
      } = ee;
      return (0, ke.jsx)(lg, {
        className: "HyperRankShowcase",
        wearer: Me,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var yg = Pe(7736),
      Lg = Pe(3206);
    const Cg = Pe.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function Wg() {
      (0, Lg.g)(Cg, {
        lowPriority: !1
      })
    }

    function Yg() {
      const {
        t: ee
      } = (0, Fe.A)(), [Me, Pe] = (0, Be.useState)("starting"), fe = (0, Be.useRef)(null), Ee = (0, mP.b)(), Ne = (0, Be.useRef)(null), ge = (0, Be.useCallback)((() => {
        const ee = fe.current;
        null !== ee.error && ee.load();
        const Me = ee.play();
        Ne.current = Me, Me.catch((ee => {
          (0, Ag.b)("Failed to play Super Rank video", ee), Ee.current && Ne.current === Me && Pe("failed")
        }))
      }), [Ee]);
      return (0, Be.useEffect)((() => {
        const ee = fe.current;
        let Me;

        function Pe() {
          clearTimeout(Me), Me = setTimeout(ge, 3e3)
        }
        return ge(), ee.addEventListener("ended", Pe), () => {
          clearTimeout(Me), ee.removeEventListener("ended", Pe)
        }
      }), [ge]), (0, ke.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, ke.jsx)("video", {
          ref: fe,
          src: `${LM.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: Cg,
          muted: !0,
          playsInline: !0,
          controls: "playing" === Me,
          onPlaying: () => {
            Pe("playing")
          },
          onError: () => {
            Pe("failed")
          }
        }), ("failed" === Me || "loading" === Me) && (0, ke.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, ke.jsx)(Ue.h, {
            ariaLabel: ee("general:play"),
            loading: "loading" === Me,
            onClick: () => {
              Pe("loading"), ge()
            },
            touchPressOn: "pointerup",
            children: (0, ke.jsx)(Qe.c, {
              name: "play"
            })
          })
        })]
      })
    }

    function Tg(ee) {
      let {
        tierId: Me,
        wearer: Pe,
        onBack: Be,
        cta: fe,
        recipient: Ee,
        afterCta: Qe
      } = ee;
      const {
        t: ge
      } = (0, Fe.A)(), Ke = "hyper" === (0, He.l)(Me).look;
      return (0, ke.jsxs)("div", {
        className: Ne()("StoreSuperRankDetail", {
          StoreHyperRankDetail: Ke
        }),
        children: [(0, ke.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, ke.jsx)(Ue.e, {
            className: "StoreDetailBackButton",
            onClick: Be,
            padBack: !0,
            children: ge("general:back")
          }), (0, ke.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, ke.jsx)(He.d, {
              tierId: Me
            })
          }), Ee]
        }), (0, ke.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [Ke && (0, ke.jsx)(Vg, {
            wearer: Pe
          }), !Ke && (0, ke.jsx)(Yg, {}), (0, ke.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [Ke && (0, ke.jsx)(yg.e, {}), !Ke && (0, ke.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, ke.jsx)(ag.c, {
                tierId: Me
              })
            }), (0, ke.jsxs)("div", {
              className: "StoreTileActions",
              children: [fe, Qe]
            })]
          })]
        })]
      })
    }
    var xg = Pe(36192);

    function Hg() {
      const {
        t: ee
      } = (0, Fe.A)();
      return (0, ke.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, ke.jsxs)("li", {
          children: [(0, ke.jsx)(Qe.c, {
            name: "check"
          }), (0, ke.jsx)(vg.f, {
            text: ee("store:colourfulNames")
          })]
        }), (0, ke.jsxs)("li", {
          children: [(0, ke.jsx)(Qe.c, {
            name: "check"
          }), ee("store:perkCapes")]
        }), (0, ke.jsxs)("li", {
          children: [(0, ke.jsx)(Qe.c, {
            name: "check"
          }), ee("store:perkNoAdverts")]
        }), (0, ke.jsxs)("li", {
          children: [(0, ke.jsx)(Qe.c, {
            name: "check"
          }), ee("store:perkFriends", {
            count: (0, bM.e)(["super"])
          })]
        })]
      })
    }

    function qg(ee, Me) {
      return 1 === Me ? ee("store:oneDayLeft") : ee("store:daysLeft", {
        days: Me
      })
    }

    function zg(ee) {
      let {
        daysLeft: Me,
        totalDays: Pe,
        urgent: Be
      } = ee;
      const {
        t: fe
      } = (0, Fe.A)(), Ee = Pe > 0 ? Math.min(1, Math.max(.03, Me / Pe)) : 1;
      return (0, ke.jsxs)("div", {
        className: Ne()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: Be
        }),
        children: [(0, ke.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: qg(fe, Me)
        }), (0, ke.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, ke.jsx)("i", {
            style: {
              width: 100 * Ee + "%"
            }
          })
        })]
      })
    }

    function pg(ee) {
      var Me;
      let {
        state: Pe,
        urgent: fe,
        daysLeft: Ee,
        totalDays: Qe,
        recipientHasSuperRank: ge,
        busy: Ue,
        highlight: Ke,
        onOpen: ie,
        onAct: de,
        onNeedRecipient: me,
        onLogin: Oe,
        wearer: Re,
        live: ue
      } = ee;
      const {
        t: Ze
      } = (0, Fe.A)(), Se = Date.now(), Ie = (0, He.s)(Se), De = "hyper" === Ie.look, be = De ? void 0 : Wg, ve = (0, vg.l)(Pe), ne = (0, He.t)(Se), {
        days: Ae
      } = ne.product, ae = Ze("store:recipientHasSuperRank", {
        giftDays: Ae
      }), oe = null === (Me = IM("subscribed" === Pe)) || void 0 === Me ? void 0 : Me.text, we = De && !ve && "subscribed" !== Pe && "pending" !== Pe && (0, je.subscriptionsSold)() && !(0, re.isMobileApp)(), [Je, Xe] = (0, Be.useState)(!0);
      return (0, ke.jsxs)("div", {
        className: Ne()("StoreTile StoreSuperRankTile", {
          StoreTileGift: ve,
          StoreSuperRankTileUrgent: "recharge" === Pe && fe,
          StoreSuperRankTileWithChip: ge,
          StoreSuperRankTileGiftReady: "gift" === Pe,
          StoreHyperRankTile: De
        }),
        ...(0, vg.i)(Ze(Ie.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: be,
        onFocus: be,
        onClick: ie,
        children: [De && (0, ke.jsx)(lg, {
          className: "StoreHyperRankTileStage",
          wearer: Re,
          active: ue
        }), !De && (0, ke.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${Ie.artUrl})`
          }
        }), ve && (0, ke.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, ke.jsxs)("div", {
          className: "StoreTileContent",
          children: [ge && (0, ke.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: ae,
            children: ae
          }), (0, ke.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, ke.jsx)(He.d, {
              tierId: (0, qe.h)(Se).id
            })
          }), ve && (0, ke.jsx)("div", {
            className: "StoreTilePitch",
            children: Ze("store:giftPitch", {
              days: Ae
            })
          }), "recharge" === Pe && (0, ke.jsx)(zg, {
            daysLeft: Ee,
            totalDays: Qe,
            urgent: fe
          }), oe && (0, ke.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, ke.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: oe
            })
          }), De && (0, ke.jsx)(yg.h, {}), !De && (0, ke.jsx)(Hg, {}), (0, ke.jsxs)("div", {
            className: "StoreTileActions",
            children: [we && (0, ke.jsx)(xg.e, {
              onOfferedChange: Xe
            }), (0, ng.k)(ne.product.tierId, Se) && (0, ke.jsx)(vg.h, {
              state: Pe,
              item: "superRank",
              price: ne.price,
              busy: Ue,
              highlight: Ke,
              secondary: we && Je,
              onAct: de,
              onNeedRecipient: me,
              onLogin: Oe
            }), "needsRecipient" === Pe && (0, ke.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: Ze("store:pickRecipientFirst")
            }), "recharge" === Pe && fe && (0, ke.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === Ee ? Ze("store:endsInOneDay") : Ze("store:endsInDays", {
                days: Ee
              })
            })]
          })]
        })]
      })
    }
    var cg = Pe(1809),
      jg = Pe(1712),
      sg = Pe(5159),
      hg = Pe(5044);

    function tg() {
      return (0, ke.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var eU = Pe(1602),
      MU = Pe(1820),
      PU = Pe(36198);

    function BU(ee) {
      let {
        character: Me,
        drawn: Pe,
        onDrawn: fe
      } = ee;
      const Ee = (0, Be.useRef)(null),
        Qe = (0, PU.g)(Me);
      return (0, ke.jsx)("div", {
        className: Ne()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: Pe
        }),
        children: (0, ke.jsx)(Be.Suspense, {
          fallback: null,
          children: (0, ke.jsx)(Jg.b, {
            ref: Ee,
            framing: "store",
            turntableFromYaw: Pe ? Qe.yaw : null,
            onReady: () => {
              var ee, Pe;
              null === (ee = Ee.current) || void 0 === ee || ee.setOrbit(Qe), null === (Pe = Ee.current) || void 0 === Pe || Pe.setAllCosmetics(MU.e[Me].cosmetics)
            },
            onDrawn: fe
          })
        })
      })
    }
    var fU = Pe(4526),
      EU = Pe(4470),
      NU = Pe(4478);
    const QU = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic"
      },
      FU = new Set(["seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function gU(ee) {
      var Me;
      let {
        tile: Pe,
        design: fe,
        seasonPass: Ee,
        canGoLive: ge,
        live: Ue,
        busy: Ke,
        highlight: ie,
        onLiveStart: de,
        onLiveEnd: me,
        onOpen: Oe,
        onAct: Re,
        onNeedRecipient: ue,
        onLogin: Ze
      } = ee;
      const {
        t: Se
      } = (0, Fe.A)(), {
        pack: re,
        state: Ie
      } = Pe, De = jF.e[re], be = (0, jF.h)(re), ve = (0, Rg.o)(re), ne = fg.j[ve], Ae = FU.has(ve), {
        tier: ae
      } = De, oe = (0, NU.g)(re), we = "legendary" === ae || "mythic" === ae, Je = (0, Be.useRef)(null);
      (0, eU.d)(Je, "epic" === ae || we || Ae);
      const [Xe, le] = (0, Be.useState)(!1);
      return !Ue && Xe && le(!1), (0, ke.jsxs)("div", {
        ref: Je,
        className: Ne()("StoreCharacterCard", `StoreCharacterCard${fe}`, QU[ae], {
          StoreCharacterCardOwned: "owned" === Ie || "recipientOwns" === Ie,
          StoreCharacterCardGift: (0, vg.l)(Ie),
          StoreCharacterCardItem: void 0 === be
        }),
        onPointerMove: ee => {
          "mouse" !== ee.pointerType || 0 === ee.movementX && 0 === ee.movementY || !ge || Ue || void 0 === be || de()
        },
        onPointerLeave: me,
        children: [(0, ke.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: ne && (0, ke.jsx)(ne, {
            simple: !0
          })
        }), we && (0, ke.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, ke.jsxs)(ye.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, cg.f)({
            kind: "pack",
            pack: re
          }, Date.now()),
          "data-store-item": re,
          onClick: ee => {
            (0, jg.d)(ee) && (ee.preventDefault(), Oe())
          },
          children: [(0, ke.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, ke.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, ke.jsx)("div", {
              className: Ne()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: Xe
              }),
              style: {
                backgroundImage: `url(${(0,Rg.y)(re)})`
              }
            }), Ue && void 0 !== be && (0, ke.jsx)(BU, {
              character: be,
              drawn: Xe,
              onDrawn: () => {
                le(!0)
              }
            })]
          }), (0, ke.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (Me = De.displayName) && void 0 !== Me ? Me : re
          }), (0, ke.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, ke.jsx)(fU.c, {
              tier: ae
            }), oe && (0, ke.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, ke.jsx)(Qe.c, {
                name: "film"
              }), Se("packPerks:badgeAnimated")]
            }), null !== Ee && (0, sg.J)(Ee, re) && (0, ke.jsx)("span", {
              className: "StoreTierLabel StoreCharacterInSeasonPass",
              children: Se("store:inBlockPass", {
                emoji: Ee.emoji
              })
            })]
          })]
        }), (0, ke.jsx)("div", {
          className: "StoreCharacterScrim"
        }), Ae && (0, ke.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, ke.jsx)(tg, {})
        }), (0, ke.jsx)(EU.d, {
          pack: re,
          iconOnly: !0,
          className: Ne()({
            PackAnimatedBadgeBelowOwned: "owned" === Ie
          })
        }), "owned" === Ie && (0, ke.jsx)("span", {
          className: "StoreCharacterOwned",
          title: Se("general:owned"),
          "aria-label": Se("general:owned"),
          children: (0, ke.jsx)(Qe.c, {
            name: "check"
          })
        }), (0, ke.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, ke.jsx)(vg.h, {
            state: Ie,
            item: re,
            price: (0, sF.f)(re),
            busy: Ke,
            highlight: ie,
            onAct: Re,
            onNeedRecipient: ue,
            onLogin: Ze
          })
        })]
      })
    }

    function UU(ee) {
      let {
        tiles: Me,
        busy: Pe,
        highlightItem: fe,
        onOpen: Ee,
        onAct: Ne,
        onNeedRecipient: Qe,
        onLogin: Fe,
        livePack: ge,
        setLivePack: Ue
      } = ee;
      const Ke = (0, hg.t)("storeCharacterCardFoil"),
        ie = (0, hg.t)("storeCharacterCardSpotlight"),
        de = Ke ? "Foil" : ie ? "Spotlight" : "Showcase",
        [me] = (0, Be.useState)(mg.d),
        Oe = (0, eN.e)(Date.now());
      return (0, ke.jsx)("div", {
        className: "StoreCharacterGrid",
        children: Me.map((ee => (0, ke.jsx)(gU, {
          tile: ee,
          design: de,
          seasonPass: Oe,
          canGoLive: !me,
          live: ge === ee.pack,
          busy: Pe,
          highlight: fe === ee.pack,
          onLiveStart: () => {
            Ue(ee.pack)
          },
          onLiveEnd: () => {
            Ue((Me => Me === ee.pack ? null : Me))
          },
          onOpen: () => {
            Ee(ee.pack)
          },
          onAct: () => {
            Ne(ee.pack)
          },
          onNeedRecipient: Qe,
          onLogin: () => {
            Fe(ee.pack)
          }
        }, ee.pack)))
      })
    }
    var KU = Pe(36210);

    function kU(ee) {
      let {
        title: Me
      } = ee;
      return (0, ke.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, ke.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: Me
        })
      })
    }

    function iU(ee) {
      let {
        mountAtOnce: Me,
        children: Pe
      } = ee;
      const fe = (0, Be.useRef)(null),
        [Ee, Ne] = (0, Be.useState)(Me),
        Qe = (0, KU.b)();
      return (0, Be.useLayoutEffect)((() => {
        const ee = fe.current;
        ee && ee.getBoundingClientRect().top < ee.parentElement.getBoundingClientRect().bottom && Ne(!0)
      }), []), Ee || Qe ? (0, ke.jsx)(ke.Fragment, {
        children: Pe
      }) : (0, ke.jsx)("div", {
        ref: fe
      })
    }

    function dU(ee) {
      let {
        layout: Me,
        mountAtOnce: Pe,
        bundleGift: fe,
        superRankTotalDays: Ee,
        busy: Ne,
        highlightItem: Qe,
        onOpen: ge,
        onAct: Ue,
        onNeedRecipient: Ke,
        onLogin: ie,
        dailyDropTile: de,
        dealBanner: me,
        rankWearer: Oe
      } = ee;
      const {
        t: Re
      } = (0, Fe.A)(), ue = Me.packs.filter((ee => void 0 === (0, jF.h)(ee.pack) && !(0, jF.m)(ee.pack))), Ze = Me.packs.filter((ee => void 0 !== (0, jF.h)(ee.pack))), Se = Me.packs.filter((ee => (0, jF.m)(ee.pack))), [re, Ie] = (0, Be.useState)(null), De = null === re;
      return (0, ke.jsxs)(ke.Fragment, {
        children: [(0, ke.jsx)(RM.c, {
          className: "StoreSuperGems",
          gift: fe,
          highlightSku: Qe,
          leadingTile: de,
          afterLeadingTile: me
        }), null !== Me.superRank && (0, ke.jsxs)(ke.Fragment, {
          children: [(0, ke.jsx)(kU, {
            title: Re("store:rank")
          }), (0, ke.jsx)(pg, {
            state: Me.superRank.state,
            urgent: Me.superRank.urgent,
            daysLeft: Me.superRankDaysLeft,
            totalDays: Ee,
            recipientHasSuperRank: Me.recipientHasSuperRank,
            wearer: Oe,
            live: De,
            busy: Ne,
            highlight: "superRank" === Qe,
            onOpen: () => {
              ge("superRank")
            },
            onAct: () => {
              Ue("superRank")
            },
            onNeedRecipient: Ke,
            onLogin: () => {
              ie("superRank")
            }
          })]
        }), (0, ke.jsxs)(iU, {
          mountAtOnce: Pe,
          children: [(0, ke.jsx)(kU, {
            title: Re("store:bundles")
          }), (0, ke.jsx)("div", {
            className: "StorePackGrid",
            children: ue.map((ee => (0, ke.jsx)(vg.b, {
              pack: ee.pack,
              state: ee.state,
              busy: Ne,
              onOpen: () => {
                ge(ee.pack)
              },
              onAct: () => {
                Ue(ee.pack)
              },
              onNeedRecipient: Ke,
              onLogin: () => {
                ie(ee.pack)
              }
            }, ee.pack)))
          }), (0, ke.jsxs)(iU, {
            mountAtOnce: Pe,
            children: [(0, ke.jsx)(kU, {
              title: Re("store:characters")
            }), (0, ke.jsx)(UU, {
              tiles: Ze,
              busy: Ne,
              highlightItem: Qe,
              onOpen: ge,
              onAct: Ue,
              onNeedRecipient: Ke,
              onLogin: ie,
              livePack: re,
              setLivePack: Ie
            }), Se.length > 0 && (0, ke.jsxs)(ke.Fragment, {
              children: [(0, ke.jsx)(kU, {
                title: Re("store:premiumItems")
              }), (0, ke.jsx)(UU, {
                tiles: Se,
                busy: Ne,
                highlightItem: Qe,
                onOpen: ge,
                onAct: Ue,
                onNeedRecipient: Ke,
                onLogin: ie,
                livePack: re,
                setLivePack: Ie
              })]
            })]
          })]
        })]
      })
    }

    function mU(ee) {
      let {
        giftName: Me,
        onChooseRecipient: Pe
      } = ee;
      const {
        t: Be
      } = (0, Fe.A)();
      return Me ? (0, ke.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: Be("store:giftFor", {
          name: Me
        }),
        children: [Qg.b, " ", Be("store:giftFor", {
          name: Me
        })]
      }) : (0, ke.jsxs)("div", {
        ...(0, Ue.ab)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: Pe,
        children: [Qg.b, " ", Be("store:chooseRecipient")]
      })
    }

    function OU(ee) {
      return (0, qe.b)(Date.now()) ? (0, ke.jsx)(uU, {
        ...ee
      }) : (0, ke.jsx)(RU, {
        ...ee
      })
    }

    function RU(ee) {
      let {
        state: Me,
        wearer: Pe,
        mode: Be,
        giftName: fe,
        busy: Ee,
        highlight: Ne,
        purchaseError: Qe,
        onBack: ge,
        onChooseRecipient: Ue,
        onAct: Ke,
        onLogin: ie
      } = ee;
      const {
        t: de
      } = (0, Fe.A)(), me = IM("gift" !== Be);
      return (0, ke.jsx)(Tg, {
        tierId: xe.w.id,
        wearer: Pe,
        onBack: ge,
        recipient: "gift" === Be && (0, ke.jsx)(mU, {
          giftName: fe,
          onChooseRecipient: Ue
        }),
        cta: (0, ke.jsx)(vg.h, {
          state: Me,
          item: "superRank",
          price: (0, He.t)(Date.now()).price,
          busy: Ee,
          highlight: Ne,
          onAct: Ke,
          onNeedRecipient: Ue,
          onLogin: ie
        }),
        afterCta: (0, ke.jsxs)(ke.Fragment, {
          children: [me && (0, ke.jsx)("span", {
            className: "StoreTileNote",
            children: me.text
          }), (null === me || void 0 === me ? void 0 : me.manageUrl) && (0, ke.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: me.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            children: de("payments:manageSubscription")
          }), Qe && (0, ke.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: de(Qe)
          })]
        })
      })
    }

    function uU(ee) {
      let {
        state: Me,
        daysLeft: Pe,
        wearer: fe,
        mode: Ee,
        giftName: Ne,
        busy: Qe,
        highlight: ge,
        purchaseError: Ue,
        onBack: Ke,
        onChooseRecipient: ie,
        onAct: de,
        onLogin: me
      } = ee;
      const {
        t: Oe
      } = (0, Fe.A)(), Re = Date.now(), ue = "gift" !== Ee, Ze = ue && "subscribed" === Me, Se = ue && !Ze && "pending" !== Me && (0, je.subscriptionsSold)(), [re, Ie] = (0, Be.useState)(!0);
      return (0, ke.jsx)(Tg, {
        tierId: xe.f.id,
        wearer: fe,
        onBack: Ke,
        recipient: !ue && (0, ke.jsx)(mU, {
          giftName: Ne,
          onChooseRecipient: ie
        }),
        cta: (0, ke.jsxs)(ke.Fragment, {
          children: ["recharge" === Me && Pe > 0 && (0, ke.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: qg(Oe, Pe)
          }), Se && (0, ke.jsx)(xg.e, {
            onOfferedChange: Ie
          }), ue && (0, ke.jsx)(ZM, {
            showing: !0
          }), !Ze && (0, ng.k)(xe.f.id, Re) && (0, ke.jsx)(vg.h, {
            state: Me,
            item: "superRank",
            price: (0, He.t)(Re).price,
            busy: Qe,
            highlight: ge,
            secondary: Se && re,
            onAct: de,
            onNeedRecipient: ie,
            onLogin: me
          })]
        }),
        afterCta: Ue && (0, ke.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: Oe(Ue)
        })
      })
    }

    function ZU() {}

    function SU() {
      const {
        userContext: ee
      } = (0, ue.c)();
      return "true" === new URLSearchParams(window.location.search).get("tempSubscription") && ee.playerHasRank("developer") ? (0, ke.jsx)("div", {
        className: "StoreTempSubscribe",
        children: (0, ke.jsx)(xg.e, {
          onOfferedChange: ZU
        })
      }) : null
    }
    var rU = Pe(3745);

    function IU(ee) {
      let {
        state: Me,
        view: Pe,
        claiming: fe,
        onOpen: Ee
      } = ee;
      const {
        t: Qe
      } = (0, Fe.A)(), Ke = (0, Be.useRef)(null), ie = "ready" === Pe.kind;
      return (0, eU.d)(Ke, ie), (0, ke.jsxs)("div", {
        ref: Ke,
        className: Ne()("DailyDropTile", {
          DailyDropTileReady: ie
        }),
        children: [ie && (0, ke.jsx)(ge.d, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, ke.jsx)("div", {
          className: "DailyDropTileTitle",
          children: Qe("dailyDrop:name")
        }), (0, ke.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, ke.jsx)(rU.b, {
            className: "DailyDropTileBlock"
          }), (0, ke.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, ke.jsx)("span", {
              children: Qe("dailyDrop:basicItems")
            }), " ", (0, ke.jsx)("span", {
              children: Qe("dailyDrop:collected", {
                count: Me.collected.length,
                total: Me.total
              })
            })]
          })]
        }), "ready" === Pe.kind && (0, ke.jsx)(Ue.o, {
          className: "DailyDropTileOpen",
          onClick: Ee,
          loading: fe,
          children: Qe("dailyDrop:open")
        }), "waiting" === Pe.kind && (0, ke.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: Qe("dailyDrop:nextIn", {
            count: Pe.hours
          })
        })]
      })
    }
    var DU = Pe(3248);
    const bU = Math.PI / 180;

    function vU(ee) {
      return ee / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function nU(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const Be = (ee / (2 * Math.PI / Pe) % Pe + Pe) % Pe;
      let fe = null,
        Ee = 1 / 0;
      for (let Ne = 0; Ne < Pe; Ne++) {
        if (!Me[Ne]) continue;
        const ee = Math.abs(Ne - Be),
          Qe = Math.min(ee, Pe - ee);
        Qe < Ee && (fe = Ne, Ee = Qe)
      }
      return fe
    }

    function AU(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const Be = nU(ee, Me, Pe);
      if (null === Be) return ee;
      const fe = vU(Be, Pe) - ee;
      return ee + fe - 2 * Math.PI * Math.round(fe / (2 * Math.PI))
    }
    const aU = 32;

    function oU(ee) {
      if (0 === ee.width || 0 === ee.height) return !0;
      const Me = document.createElement("canvas");
      Me.width = aU, Me.height = aU;
      const Pe = Me.getContext("2d", {
        willReadFrequently: !0
      });
      if (!Pe) return !0;
      Pe.drawImage(ee, 0, 0, aU, aU);
      const {
        data: Be
      } = Pe.getImageData(0, 0, aU, aU);
      for (let fe = 3; fe < Be.length; fe += 4)
        if (Be[fe] > 0) return !1;
      return !0
    }

    function wU(ee) {
      ee.width = 0, ee.height = 0
    }

    function JU() {
      return "hidden" === document.visibilityState
    }
    async function XU(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (JU() ? new Promise((ee => {
          const Me = () => {
            JU() || (document.removeEventListener("visibilitychange", Me), ee())
          };
          document.addEventListener("visibilitychange", Me)
        })) : Promise.resolve());
        const Pe = Math.min(Me(), 1e3);
        if (Pe <= 0) return null;
        const Be = await ee.captureFrame(Pe);
        if (null !== Be || !JU()) return null !== Be && oU(Be) ? (wU(Be), null) : Be
      }
    }
    async function lU(ee, Me) {
      const Pe = performance.now();
      let Be = 0,
        fe = JU() ? Pe : null;
      const Ee = () => {
          JU() ? fe ??= performance.now() : null !== fe && (Be += performance.now() - fe, fe = null)
        },
        Ne = () => {
          const ee = performance.now();
          return 3e3 - (ee - Pe - Be - (null === fe ? 0 : ee - fe))
        };
      document.addEventListener("visibilitychange", Ee);
      try {
        let Pe = await XU(ee);
        for (; null === Pe && Me() && Ne() > 0;) Pe = await XU(ee, Ne);
        return Pe
      } finally {
        document.removeEventListener("visibilitychange", Ee)
      }
    }

    function GU(ee) {
      let {
        cosmetics: Me
      } = ee;
      return (0, ke.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, ke.jsx)(Zg.c, {
          cosmetics: Me
        })
      })
    }

    function VU(ee) {
      let {
        worn: Me,
        lE: Pe,
        GE: fe,
        prompting: Ee,
        className: ge
      } = ee;
      const {
        t: Ue
      } = (0, Fe.A)(), Ke = (0, Be.useRef)(null), [ie, de] = (0, Be.useState)(null), [me, Oe] = (0, Be.useState)(!1), [Re, ue] = (0, Be.useState)(!1), Ze = (0, Be.useRef)([]), Se = (0, Be.useRef)(null), re = (0, Be.useRef)(0), Ie = (0, Be.useRef)(null), De = (0, Be.useRef)(!0), be = (0, Be.useCallback)((() => {
        const ee = Se.current,
          Me = Ze.current,
          Pe = nU(re.current, Me),
          Be = null === Pe ? null : Me[Pe],
          fe = null === ee || void 0 === ee ? void 0 : ee.getContext("2d");
        ee && Be && fe && (ee.width === Be.width && ee.height === Be.height || (ee.width = Be.width, ee.height = Be.height), fe.clearRect(0, 0, ee.width, ee.height), fe.drawImage(Be, 0, 0))
      }), []);
      async function ve(ee, Me) {
        const Pe = performance.now(),
          Be = () => Ke.current === ee;
        let fe = 0;
        for (const Ee of function() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const Me = [],
              Pe = new Set;
            for (let Be = ee / 2; Be >= 1 && Number.isInteger(Be); Be /= 2)
              for (let fe = 0; fe < ee; fe += Be) Pe.has(fe) || (Pe.add(fe), Me.push(fe));
            for (let Be = 0; Be < ee; Be++) Pe.has(Be) || Me.push(Be);
            return Me
          }()) {
          if (!Be()) break;
          ee.turnCamera(vU(Ee));
          const Pe = 0 === Ee ? await lU(Me, Be) : await XU(Me);
          if (!Be()) {
            null !== Pe && wU(Pe);
            break
          }
          if (null !== Pe) Ze.current[Ee] = Pe, fe++, 0 === Ee && de("stills");
          else if (0 === Ee) break
        }
        fe > 0 && console.info(`Lucky Skin Block's Before: ${fe} stills in ${Math.round(performance.now()-Pe)} ms`)
      }

      function Ae(ee) {
        var Me, Pe;
        (null === (Me = Ie.current) || void 0 === Me ? void 0 : Me.pointerId) === ee.pointerId && (Ie.current = null, De.current || (re.current = AU(re.current, Ze.current), be(), null === (Pe = Ke.current) || void 0 === Pe || Pe.turnCamera(re.current)))
      }(0, Be.useEffect)((() => {
        "stills" === ie && be()
      }), [ie, be]), (0, Be.useEffect)((() => () => {
        for (const ee of Ze.current) ee && wU(ee);
        Ze.current = []
      }), []);
      const ae = Ee && !Re,
        oe = ae ? {
          onPointerDown: ee => {
            null === Ie.current && (ee.currentTarget.setPointerCapture(ee.pointerId), Ie.current = {
              pointerId: ee.pointerId,
              startX: ee.clientX,
              startTurn: re.current
            })
          },
          onPointerMove: ee => {
            const Me = Ie.current;
            var Pe;
            null !== Me && Me.pointerId === ee.pointerId && (re.current = Me.startTurn - (ee.clientX - Me.startX) * bU, be(), De.current || null === (Pe = Ke.current) || void 0 === Pe || Pe.turnCamera(re.current))
          },
          onPointerUp: Ae,
          onPointerCancel: Ae
        } : {};
      return (0, ke.jsxs)("div", {
        className: Ne()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: ae
        }, ge),
        children: [(0, ke.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, ke.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            ...oe,
            children: ["stills" === ie && (0, ke.jsx)("canvas", {
              ref: Se,
              className: "DailyDropRevealBeforeStill"
            }), "head" === ie && (0, ke.jsx)(GU, {
              cosmetics: Me
            }), null === ie && (0, ke.jsx)(ne.d, {})]
          }), (0, ke.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Ue("dailyDrop:before")
          })]
        }), (0, ke.jsx)(Qe.c, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, ke.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, ke.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            children: [(0, ke.jsx)("div", {
              className: Ne()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: me
              }),
              children: (0, ke.jsx)(Be.Suspense, {
                fallback: null,
                children: (0, ke.jsx)(Jg.b, {
                  onNoWebGl: () => {
                    de("head"), ue(!0)
                  },
                  ref: Ke,
                  onReady: () => {
                    var ee, Pe;
                    null === (ee = Ke.current) || void 0 === ee || ee.resetCamera(), null === (Pe = Ke.current) || void 0 === Pe || Pe.setAllCosmetics(Me)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const ee = Ke.current;
                        if (!ee) return;
                        const Me = ee.getDevTools();
                        try {
                          Me && await ve(ee, Me)
                        } catch (Ee) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", Ee)
                        } finally {
                          De.current = !1
                        }
                        if (Ke.current !== ee) return;
                        Ze.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, uP.s)("daily_drop.before_head", "no_front_still"), de("head")), null === Ie.current && (re.current = AU(re.current, Ze.current)), ee.turnCamera(re.current), be(), ee.updateCosmetic(Pe, fe);
                        const Be = new Promise((ee => {
                          setTimeout(ee, 1e4)
                        }));
                        await Promise.race([ee.ensureReadyForCapture(Pe), Be]).catch((ee => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", ee)
                        })), Ke.current === ee && Oe(!0)
                      }()
                    }))
                  }
                })
              })
            }), Re && (TN.N.includes(Pe) ? (0, ke.jsx)(GU, {
              cosmetics: {
                ...Me,
                [Pe]: fe
              }
            }) : (0, ke.jsx)("img", {
              className: "DailyDropRevealAfterPiece",
              src: `/textures/charSkins/previews/${(0,DU.p)(Pe,fe).previewTex}.png`,
              alt: "",
              draggable: !1
            })), !me && !Re && (0, ke.jsx)(ne.d, {}), (0, ke.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...oe
            })]
          }), (0, ke.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Ue("dailyDrop:after")
          })]
        })]
      })
    }
    const yU = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      LU = {
        opening: 900,
        shrinking: 700
      };

    function CU(ee) {
      let {
        drop: Me,
        onClose: Pe
      } = ee;
      const {
        t: fe
      } = (0, Fe.A)(), {
        userContext: Ee
      } = (0, ue.c)(), {
        state: ge,
        view: Ke
      } = (0, uP.x)(), [ie, de] = (0, Be.useState)("closed"), [me] = (0, Be.useState)((() => ({
        ...Ee.getPlayerCosmetics()
      }))), [Oe] = (0, Be.useState)((() => (0, uP.i)(Me, me))), [Re, Ze] = (0, Be.useState)(!1), [Se, re] = (0, Be.useState)(!1), [Ie] = (0, Be.useState)((() => null === ge ? Promise.resolve(null) : DP(ge))), [De, be] = (0, Be.useState)(null), ve = (0, mP.b)(), {
        gameState: ne
      } = (0, ae.o)(["gameState"]);
      async function Ae() {
        const ee = await Ie;
        ve.current && (null === ee ? (Pe(), async function(ee) {
          let Me = null;
          try {
            const Pe = await IP();
            null === ee || ee.remindersOn || null !== rP.k.getItem(Pe) || (Me = Pe)
          } catch (Be) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", Be)
          }
          if (null === Me) return void await (0, ZP.j)("dailyDrop");
          const Pe = Me;
          await (0, ZP.j)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              rP.k.setItem(Pe, !0), vP(null)
            }
          })
        }(ge)) : ((0, ZP.g)(), be(ee), de("remind")))
      }

      function oe(ee) {
        null !== De && function(ee, Me) {
          rP.k.setItem(ee.askedKey, !0), (0, dP.k)(), (0, uP.s)("daily_drop.remind", Me ? "yes" : "no"), Me && vP(ee.requester)
        }(De, ee), Pe()
      }(0, Be.useEffect)((() => {
        (0, uP.s)("daily_drop.reveal_step", ie)
      }), [ie]), (0, Be.useEffect)((() => {
        const ee = LU[ie];
        if (void 0 === ee) return;
        const Me = setTimeout((() => {
          de(yU[ie])
        }), ee);
        return () => {
          clearTimeout(Me)
        }
      }), [ie]);
      const we = fe(`dailyDrop:kind_${Oe.lE}`),
        Je = ge && fe("dailyDrop:collected", {
          count: ge.collected.length,
          total: ge.total
        }),
        Xe = "revealed" === ie || "shrinking" === ie,
        le = "equip" !== ie && "remind" !== ie;
      return (0, ke.jsx)(KN.c, {
        className: "DailyDropRevealScreen",
        close: "remind" === ie ? () => {
          oe(!1)
        } : Pe,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, ke.jsxs)("div", {
          className: Ne()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === ie,
            DailyDropRevealShrinking: "shrinking" === ie,
            DailyDropRevealFiguresShown: "shrinking" === ie || "equip" === ie || "remind" === ie
          }),
          children: [(0, ke.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, ke.jsx)(VU, {
              className: "DailyDropRevealStageFigures",
              worn: me,
              lE: Oe.lE,
              GE: Oe.GE,
              prompting: !le
            }), ("closed" === ie || "opening" === ie) && (0, ke.jsx)(rU.b, {
              className: "DailyDropRevealBlock",
              open: "opening" === ie
            }), Xe && (0, ke.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, ke.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,DU.p)(Oe.lE,Oe.GE).previewTex}.png`,
                alt: we,
                draggable: !1
              })
            })]
          }), le && (0, ke.jsxs)(ke.Fragment, {
            children: [(0, ke.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, ke.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: Xe ? we : fe("dailyDrop:name")
              }), "closed" === ie && (0, ke.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: fe("dailyDrop:tapToOpen")
              }), "revealed" === ie && (0, ke.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: fe("dailyDrop:tapToContinue")
              })]
            }), (0, ke.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": fe("closed" === ie ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                de(yU[ie])
              }
            })]
          }), "equip" === ie && (0, ke.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, ke.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: we
            }), (0, ke.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: fe("dailyDrop:equipQuestion")
            }), (0, ke.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, ke.jsx)(Ue.h, {
                className: "DailyDropRevealButton",
                disabled: Re,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, uP.s)("daily_drop.not_now", Me), Ae()
                },
                children: fe("dailyDrop:notNow")
              }), (0, ke.jsx)(Ue.h, {
                className: "DailyDropRevealButton",
                loading: Re,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, uP.s)("daily_drop.equip", Me), Ze(!0), re(!1);
                    try {
                      await (0, uP.h)(Ee, Oe.lE, Oe.GE)
                    } catch (ee) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", ee), Ze(!1), void re(!0)
                    }
                    await Ae()
                  }()
                },
                children: fe("dailyDrop:equip")
              })]
            }), Se && (0, ke.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: fe("dailyDrop:equipFailed")
            }), !(0, ae.f)(ne) && (0, ke.jsxs)("button", {
              type: "button",
              className: "DailyDropRevealCustomise",
              disabled: Re,
              onClick: () => {
                var ee;
                (0, uP.s)("daily_drop.customise", Me), ee = Oe.lE, LP.i.cU(fN, ee), ae.d.set({
                  openEverythingMenuName: WM.r.CUSTOMISATION
                }), Pe()
              },
              children: [fe("dailyDrop:customise"), " ", (0, ke.jsx)(Qe.c, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), Je && (0, ke.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [Je, "waiting" === (null === Ke || void 0 === Ke ? void 0 : Ke.kind) && ` \xb7 ${fe("dailyDrop:nextInInline",{count:Ke.hours})}`]
            })]
          }), "remind" === ie && (0, ke.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, ke.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: fe("dailyDrop:remindTitle")
            }), (0, ke.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: fe("dailyDrop:remindSubtitle")
            }), (0, ke.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, ke.jsx)(Ue.h, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  oe(!1)
                },
                children: fe("dailyDrop:remindNo")
              }), (0, ke.jsx)(Ue.o, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  oe(!0)
                },
                children: fe("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function WU(ee, Me) {
      const {
        t: Pe
      } = (0, Fe.A)(), fe = function(ee, Me) {
        const {
          state: Pe,
          view: fe
        } = (0, uP.x)(), [Ee, Ne] = (0, Be.useState)(!1), [Qe, Fe] = (0, Be.useState)(!1), [ge, Ue] = (0, Be.useState)(null), Ke = (0, Be.useRef)(null), ke = (0, Be.useRef)(!1), ie = Me && "ready" === (null === fe || void 0 === fe ? void 0 : fe.kind);
        (0, Be.useEffect)((() => {
          ee ? ie && !ke.current && (ke.current = !0, (0, uP.s)("daily_drop.shown", "tile")) : ke.current = !1
        }), [ee, ie]), (0, Be.useEffect)((() => {
          ee || (Re(), Fe(!1))
        }), [ee]);
        const de = ee && null === ge && !(0, uP.o)(fe);
        (0, Be.useEffect)((() => {
          de && ae.d.set({
            openEverythingMenuName: WM.r.CUSTOMISATION
          })
        }), [de]);
        const me = (0, Be.useRef)(!1),
          Oe = (0, Be.useRef)(ee);

        function Re() {
          null !== Ke.current && (Ke.current = null, Ue(null))
        }
        return Oe.current = ee, {
          state: Pe,
          view: fe,
          claiming: Ee,
          claimFailed: Qe,
          reveal: ge,
          open: async function() {
            if (!me.current) {
              me.current = !0, Ne(!0), Fe(!1);
              try {
                const {
                  state: ee,
                  drop: Me
                } = await (0, uP.d)();
                if (null === ee || null === Me) return;
                if (!Oe.current) return;
                (0, uP.s)("daily_drop.open", Me), Ke.current = {
                  state: ee,
                  drop: Me
                }, Ue(Ke.current)
              } catch (ee) {
                console.error("Failed to claim the Lucky Skin Block", ee), Oe.current && Fe(!0)
              } finally {
                me.current = !1, Ne(!1)
              }
            }
          },
          closeReveal: Re
        }
      }(ee, Me);
      return {
        shown: (0, uP.o)(fe.view) || null !== fe.reveal,
        tile: fe.state && fe.view && (0, ke.jsx)(IU, {
          state: fe.state,
          view: fe.view,
          claiming: fe.claiming,
          onOpen: fe.open
        }),
        claimFailed: fe.claimFailed && (0, ke.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: Pe("dailyDrop:claimFailed")
        }),
        reveal: fe.reveal && (0, ke.jsx)(CU, {
          drop: fe.reveal.drop,
          onClose: fe.closeReveal
        })
      }
    }

    function YU(ee) {
      let {
        show: Me
      } = ee;
      const Pe = WU(Me, Me);
      return (0, SM.D)(Me && Pe.shown, (0, SM.H)(), (ee => {
        (0, uP.s)("daily_drop.store_only_open", ee)
      })), Me && Pe.shown ? (0, ke.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [Pe.claimFailed, Pe.tile && (0, ke.jsx)("div", {
          className: "StoreDailyDropOnlyTile",
          children: Pe.tile
        }), Pe.reveal]
      }) : null
    }
    var TU = Pe(3752),
      xU = Pe(4383),
      HU = Pe(36219),
      qU = Pe(36230);

    function zU(ee) {
      let {
        view: Me,
        highlight: Pe,
        scrollSignal: fe,
        onScrolledIntoView: Ee
      } = ee;
      const {
        t: Ne
      } = (0, Fe.A)(), {
        purchaseUnderWay: Qe,
        notice: ge,
        needsLogin: Ue,
        buyPack: Ke
      } = (0, qU.f)("banner");
      (0, TU.Z)(Me.arm, "banner");
      const ie = (0, Be.useRef)(null);
      return (0, Be.useEffect)((() => {
        var ee;
        fe > 0 && (null === (ee = ie.current) || void 0 === ee || ee.scrollIntoView({
          block: "nearest"
        }), Ee())
      }), [fe]), (0, ke.jsxs)("div", {
        ref: ie,
        className: "NewPlayerDealBanner",
        children: [(0, ke.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, ke.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: Ne("newPlayerDeal:title")
          }), (0, ke.jsx)(HU.c, {
            endsAt: Me.endsAt
          })]
        }), (0, ke.jsx)(HU.f, {
          view: Me,
          needsLogin: Ue,
          busy: Qe,
          highlight: Pe,
          onBuy: ee => {
            Ke(Me, ee)
          }
        }), (0, ke.jsx)(xU.e, {
          notice: ge,
          className: "SmallTextBold NewPlayerDealNotice"
        })]
      })
    }
    Pe(36221);
    var pU = Pe(3491),
      cU = Pe(3761);

    function jU(ee) {
      let {
        wallet: Me,
        close: Pe
      } = ee;
      const {
        t: Be
      } = (0, Fe.A)();
      return (0, ke.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, ke.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, ke.jsx)("span", {
            children: Be("newPlayerDeal:giftable")
          }), (0, ke.jsx)(pU.b, {
            amount: (0, Mg.e)(Me)
          }), (0, ke.jsx)("span", {
            children: Be("newPlayerDeal:ungiftable")
          }), (0, ke.jsx)(pU.b, {
            amount: Me.ungiftable
          })]
        }), (0, ke.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: Be("newPlayerDeal:ungiftableWhy")
        }), (0, ke.jsx)(Ue.o, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: Pe,
          children: Be("general:ok")
        })]
      })
    }

    function sU(ee) {
      OM.NotificationProvider.showCustomPopup({
        body: Me => (0, ke.jsx)(jU, {
          wallet: ee,
          close: Me
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const hU = {
      kind: "board"
    };
    let tU = !1;

    function eK(ee) {
      return "found" === ee.status || "error" === ee.status && "store:giftRecipientLookupFailed" === ee.error ? ee.name : null
    }(0, SM.x)(KM.prefetchBillingOfferings);
    const MK = (0, Be.memo)((function(ee) {
      var Me;
      let {
        show: fe
      } = ee;
      const {
        t: Ee
      } = (0, Fe.A)(), {
        userContext: Qe
      } = (0, ue.c)(), ge = (0, je.usePurchasesAllowed)(), Ue = Qe !== Xe.NULL_USER_CONTEXT, Ke = Kg(Qe, fe), [ie, de] = (0, Se.c)(), {
        page: me,
        urlMode: Oe,
        goTo: Re
      } = (0, kg.g)(), Ze = function(ee) {
        return "superRank" === ee.kind ? "superRank" : "pack" === ee.kind ? ee.pack : null
      }(me), {
        openEverythingMenuName: re,
        gameState: Ie
      } = (0, ae.o)(["openEverythingMenuName", "gameState"]), De = null !== re, be = "landingPage" === Ie;
      ! function(ee, Me) {
        const [fe] = (0, Be.useState)(mg.d), [Ee, Ne] = (0, Be.useState)(!1);
        fe && Me && !Ee && Ne(!0);
        const Qe = (0, Ef.u)(),
          Fe = fe && Ee && ee && !Qe;
        (0, Be.useEffect)((() => {
          if (!Fe) return;
          let ee = null,
            Me = null,
            Be = null;
          const fe = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, eM.getBillingClient)().purchaseUnderWay,
            Ee = () => {
              var Pe;
              null === (Pe = Be) || void 0 === Pe || Pe(), Be = null, null !== ee && (clearTimeout(ee), ee = null), null !== Me && (clearTimeout(Me), Me = null)
            },
            Ne = () => {
              (0, ig.q)(!1), (0, ig.m)(!1), Ee(), ee = setTimeout((() => {
                ee = null, Be = (0, dg.b)((() => {
                  Be = null, fe() ? Ne() : ((0, ig.q)(!0), Me = setTimeout((() => {
                    Me = null, Be = (0, dg.b)((() => {
                      Be = null, fe() ? Ne() : (0, ig.m)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => Pe(5678))).then((ee => {
                    ee.startBackgroundGameSetup()
                  }), (ee => {
                    console.warn("Background game setup: its chunk failed to load", ee)
                  })))
                }))
              }), 2e3)
            };
          for (const Pe of Og) window.addEventListener(Pe, Ne, {
            capture: !0,
            passive: !0
          });
          return Ne(), () => {
            for (const ee of Og) window.removeEventListener(ee, Ne, {
              capture: !0
            });
            Ee(), (0, ig.q)(!1), (0, ig.m)(!1)
          }
        }), [Fe])
      }(fe && De && be, "pack" === me.kind), (0, ce.h)(fe), (0, Be.useEffect)((() => {
        De && (0, KM.prefetchBillingOfferings)()
      }), [De]), (0, Be.useEffect)((() => {
        De && !fe && be && (0, Rg.B)()
      }), [De, fe, be]);
      const [ve, ne] = (0, Be.useState)(0), [Ae, oe] = (0, Be.useState)(null), [we, Je] = (0, Be.useState)(null), [le, Ge] = (0, Be.useState)(null), [Ve, ye] = (0, Be.useState)(null), [Le, Ce] = (0, Be.useState)(0), We = (0, Be.useRef)(null), Ye = (0, Be.useRef)(null), Te = (0, Be.useRef)(null), xe = (0, Be.useRef)(!1), ze = (0, SM.H)(), pe = (0, Be.useRef)(0);

      function se() {
        ne((ee => ee + 1))
      }(0, Be.useEffect)((() => {
        if (fe) {
          if (tU = !0, (0, SM.k)(), ze && ze.seq !== pe.current) {
            var ee;
            pe.current = ze.seq, "loginResume" !== ze.source && (0, SM.C)();
            const Me = (0, SM.c)(ze);
            Oe || Re(Me), ye(null !== (ee = ze.highlight) && void 0 !== ee ? ee : null);
            const Pe = "newPlayerDeal" === ze.source || "loginResume" === ze.source && void 0 !== ze.highlight && (0, TU.i)(Qe).includes(ze.highlight);
            Ce((ee => Pe ? ee + 1 : 0)), Je(null), "gift" === ze.mode && ze.giftRecipientName ? Ke.choose(ze.giftRecipientName, "prefilled") : Ke.clear(), "gift" !== ze.mode || ze.giftRecipientName || se()
          }
        } else Ce(0)
      }), [fe, ze]), (0, SM.D)(fe, ze, (ee => {
        (0, nM.reportAnalyticsClick)({
          id: "store.open",
          value: ee
        })
      }));
      const he = (0, TU.W)(),
        te = null !== Ve && null === he && null === (0, TU.m)((0, TU.e)(Qe)) && (0, TU.i)(Qe).includes(Ve);
      (0, Be.useEffect)((() => {
        if (!Ve) return;
        const ee = setTimeout((() => {
          ye(null)
        }), te ? 15e3 : 4e3);
        return () => {
          clearTimeout(ee)
        }
      }), [Ve, te]), (0, Be.useLayoutEffect)((() => {
        const ee = We.current;
        if (!fe || !ee) return Ye.current = null, void(Te.current = null);
        var Me;
        if (Ze) Ye.current = Ze, null === (Me = ee.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === Me || Me.focus();
        else if (Ye.current) {
          const Me = Te.current;
          null !== Me && (ee.scrollTop = Me);
          const Pe = ee.querySelector(`[data-store-item="${Ye.current}"]`);
          if (Pe) {
            const Be = Pe.getBoundingClientRect(),
              fe = ee.getBoundingClientRect();
            Pe.focus({
              preventScroll: null !== Me && Be.bottom > fe.top && Be.top < fe.bottom
            })
          }
          Ye.current = null
        }
      }), [Ze, fe]), (0, Be.useEffect)((() => {
        Je(null)
      }), [Ke.query]), (0, Be.useEffect)((() => {
        if (!le) return;
        const ee = setTimeout((() => {
          Ge(null)
        }), 8e3);
        return () => {
          clearTimeout(ee)
        }
      }), [le]);
      const MM = Qe.superRankInfo,
        PM = Qe.isLoggedIn() || (0, je.guestsMayBuy)(),
        BM = Qe.getOwnedCosmeticPacks(),
        fM = (0, Qg.l)(Ke.query),
        EM = (0, Qg.f)({
          mode: fM,
          loggedIn: Ue ? PM : null,
          superRankInfo: MM,
          soldTierId: (0, He.t)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: BM,
          packs: jF.p,
          recipient: Ke.recipient
        });
      (0, Be.useEffect)((() => {
        if (!PM || !fe) return;
        const ee = (0, TU.i)(Qe),
          Me = (0, SM.C)((Me => !0 !== Me.newPlayerDeal && !ee.includes(Me.item))),
          Pe = Me && (0, Qg.k)(Me, jF.p);
        Me && Pe && ((0, nM.reportAnalyticsClick)({
          id: "store.login_resume",
          value: Me.item
        }), (0, SM.n)(Pe))
      }), [PM, fe]);
      const NM = fe && "gift" === fM,
        QM = (0, Be.useRef)(NM);
      QM.current = NM;
      const FM = "none" !== Ke.recipient.status,
        gM = (0, Be.useRef)(!1);
      (0, Be.useEffect)((() => {
        NM ? FM && !gM.current && (gM.current = !0, async function(ee) {
          var Me;
          if ("gift" === (null === (Me = (0, cU.k)()) || void 0 === Me ? void 0 : Me.show)) return void sU(cU.d);
          const Pe = await (0, Mg.g)();
          null !== Pe && Pe.ungiftable > 0 && ee() && sU(Pe)
        }((() => QM.current))) : gM.current = !1
      }), [NM, FM]);
      const UM = (0, Qg.m)({
        superRankDaysLeft: EM.superRankDaysLeft,
        openedThisSession: tU || fe,
        seenNewItems: (0, SM.h)()
      });
      (0, Be.useEffect)((() => {
        (0, SM.z)(UM)
      }), [UM]);
      const kM = "self" === fM,
        iM = WU(fe, fe && kM && "board" === me.kind);
      if (!fe || !ge) return null;
      const dM = de > ie && ie <= 700,
        mM = !dM && de <= 420,
        OM = "gift" === fM ? eK(Ke.recipient) : null,
        RM = null !== Ae,
        uM = "gift" === fM ? {
          name: OM,
          cosmetics: Ke.recipientCosmetics,
          gift: !0
        } : {
          name: Ue && Qe.getPlayerName() || null,
          cosmetics: Qe.getPlayerCosmetics(),
          gift: !1
        };

      function ZM(ee) {
        (0, eg.b)(ee, "gift" === fM ? Ke.query.trim() : null)
      }

      function rM(ee, Me) {
        (0, nM.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${Me?"gift":"self"}:${ee}`
        }), Me && (Ke.recordGift(Me.name, ee), IM(Me))
      }

      function IM(ee) {
        ! function(ee) {
          try {
            rP.k.setItem(Fg, (0, Qg.w)(Ug(), ee))
          } catch {}
        }({
          name: ee.name,
          cosmetics: ee.cosmetics
        }), Re(hU), Ge((Me => {
          var Pe;
          return {
            name: ee.name,
            seq: (null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.seq) && void 0 !== Pe ? Pe : 0) + 1
          }
        }))
      }
      async function DM(ee) {
        var Me, Pe;
        if (xe.current) return;
        if (!PM) return void ZM(ee);
        Je(null), ye(null);
        const Be = "gift" === fM ? {
          name: eK(Ke.recipient),
          cosmetics: Ke.recipientCosmetics
        } : null;
        if (Be && !Be.name) return void se();
        const fe = "superRank" === ee ? (0, He.t)(Date.now()).id : (0, sF.d)(ee);
        xe.current = !0;
        const Ee = await (0, Eg.c)(fe, null !== (Me = null === Be || void 0 === Be ? void 0 : Be.name) && void 0 !== Me ? Me : null);
        if (xe.current = !1, !Ee) return;
        oe(ee);
        const Ne = await Mg.k.purchase(fe, null !== (Pe = null === Be || void 0 === Be ? void 0 : Be.name) && void 0 !== Pe ? Pe : null, Ee);
        if (oe(null), Ne) return Ne === hF.d.rankTierNotSold && (0, ce.c)(fe), void Je(Ne);
        if (rM(ee, Be), Be && (0, Ng.e)(fe, Ee, Be.name), !Be) {
          await (0, Pg.flushClientAnalyticsEvents)();
          const Me = (0, sF.q)(fe);
          (0, tF.refreshWithoutConfirmation)("rankTime" === (null === Me || void 0 === Me ? void 0 : Me.kind) ? (0, He.l)(Me.tierId).welcomePath : `/pack-welcome/${ee}`)
        }
      }
      const bM = Ne()("Store", {
        StoreGift: "gift" === fM,
        StorePortrait: dM,
        StoreCompact: mM
      });
      if ("pack" === me.kind) {
        const ee = me.pack,
          Me = EM.packs.find((Me => Me.pack === ee));
        return (0, ke.jsx)("div", {
          ref: We,
          className: "CosmeticShopContainer",
          children: (0, ke.jsx)(fg.d, {
            pack: ee,
            onBack: () => {
              Re(hU)
            },
            onPurchased: Me => {
              rM(ee, Me ? {
                name: Me,
                cosmetics: null
              } : null)
            },
            giftCta: "gift" === fM && OM && Me && (0, ke.jsxs)(ke.Fragment, {
              children: [(0, ke.jsx)(vg.h, {
                state: Me.state,
                item: ee,
                price: (vM = ee, "superRank" === vM ? (0, He.t)(Date.now()).price : (0, sF.f)(vM)),
                busy: RM,
                onAct: () => {
                  DM(ee)
                },
                onNeedRecipient: () => {
                  Re(hU), se()
                },
                onLogin: () => {
                  ZM(ee)
                },
                highlight: Ve === ee
              }), we && (0, ke.jsx)("span", {
                className: "CosmeticShopGiftError SmallTextBold",
                children: Ee(we)
              })]
            }),
            ownedPacks: BM,
            startAsGift: "gift" === fM,
            initialGiftRecipient: "gift" === fM ? null !== OM && void 0 !== OM ? OM : Ke.query.trim() : "",
            highlightCta: Ve === ee
          }, ee)
        })
      }
      var vM;
      return "superRank" === me.kind && null !== EM.superRank ? (0, ke.jsx)("div", {
        ref: We,
        className: Ne()(bM, "StoreDetailView"),
        children: (0, ke.jsx)(OU, {
          state: EM.superRank.state,
          daysLeft: EM.superRankDaysLeft,
          wearer: uM,
          mode: fM,
          giftName: OM,
          busy: RM,
          highlight: "superRank" === Ve,
          purchaseError: we,
          onBack: () => {
            Re(hU)
          },
          onChooseRecipient: () => {
            Re(hU), se()
          },
          onAct: () => {
            DM("superRank")
          },
          onLogin: () => {
            ZM("superRank")
          }
        })
      }) : (0, ke.jsxs)("div", {
        ref: We,
        className: bM,
        onScroll: ee => {
          Te.current = ee.currentTarget.scrollTop
        },
        children: [(0, ke.jsx)("div", {
          className: "StoreTopRow",
          children: (0, ke.jsx)(bg, {
            selfName: Ue ? Qe.getPlayerName() : "",
            giftRecipient: Ke,
            suggestionsVersion: null !== (Me = null === le || void 0 === le ? void 0 : le.seq) && void 0 !== Me ? Me : 0,
            pulseSignal: ve,
            disabled: RM || !Ue
          })
        }), le && (0, ke.jsxs)("div", {
          className: "StoreNotice StoreNoticeGiftSent",
          onClick: () => {
            Ge(null)
          },
          children: [(0, ke.jsx)(Bg.e, {
            showSignal: le.seq
          }), Qg.b, " ", Ee("store:giftSent", {
            name: le.name
          })]
        }, le.seq), !le && we && (0, ke.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: Ee(we)
        }), kM && iM.claimFailed, (0, ke.jsx)(dU, {
          layout: EM,
          mountAtOnce: null !== Ye.current,
          bundleGift: "gift" === fM ? {
            recipientName: OM,
            lookingUp: "pending" === Ke.recipient.status,
            busy: RM,
            onNeedRecipient: se,
            onSent: ee => {
              (0, nM.reportAnalyticsClick)({
                id: "store.purchase_done",
                value: "gift:superGems"
              }), IM({
                name: ee,
                cosmetics: Ke.recipientCosmetics
              })
            }
          } : null,
          superRankTotalDays: (0, Qg.p)(MM),
          busy: RM,
          highlightItem: Ve,
          onOpen: function(ee) {
            (0, nM.reportAnalyticsClick)({
              id: "store.item_open",
              value: ee
            }), Re((0, SM.d)(ee))
          },
          onAct: DM,
          onNeedRecipient: se,
          onLogin: ZM,
          dailyDropTile: kM && iM.tile,
          rankWearer: uM,
          dealBanner: "self" === fM && null !== he && (0, ke.jsx)(zU, {
            view: he,
            highlight: Ve,
            scrollSignal: Le,
            onScrolledIntoView: () => {
              Ce(0)
            }
          })
        }), "gift" !== fM && !(0, qe.b)(Date.now()) && (0, ke.jsx)(SU, {}), iM.reveal]
      })
    }));
    var PK = Pe(3790),
      BK = Pe(10287),
      fK = Pe(10108),
      EK = Pe(4003),
      NK = Pe(3783),
      QK = Pe(3866),
      FK = Pe(3875),
      gK = Pe(3881),
      UK = Pe(3885),
      KK = Pe(3950),
      kK = Pe(3933),
      iK = Pe(3434),
      dK = Pe(3494),
      mK = Pe(3453),
      OK = Pe(2375),
      RK = Pe(3896),
      uK = Pe(4561),
      ZK = Pe(3497),
      SK = Pe(919);

    function rK(ee) {
      let {
        show: Me
      } = ee;
      return Me ? (0, ke.jsx)(IK, {}) : null
    }

    function IK() {
      const {
        t: ee
      } = (0, Fe.A)(), {
        followsLeader: Me
      } = (0, NK.f)(), {
        loading: Pe,
        friends: fe,
        requests: Ee,
        invites: ge,
        sameNetwork: Ke
      } = (0, QM.l)(), {
        userContext: ie
      } = (0, ue.c)(), {
        hideSocialLocationFrom: de
      } = (0, ae.o)(["hideSocialLocationFrom"]), me = SK.m && (0, bM.p)(de), [Oe, Re] = (0, Be.useState)(ZK.l);
      (0, Be.useEffect)((() => {
        (0, ZK.c)()
      }), []);
      const Ze = Ee.map((ee => ee.name)),
        {
          state: Se,
          recentRequesters: re
        } = (0, kK.l)(),
        Ie = new Map([...("loaded" === Se.status ? Se.recentPlayers : []).map((ee => [ee.preview.name, ee])), ...re.map((ee => [ee.name, ee]))]);
      return (0, ke.jsx)("div", {
        className: "SocialMenu",
        children: (0, ke.jsxs)("div", {
          className: "SocialMenuInner",
          children: [(0, ke.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, ke.jsxs)("div", {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, ke.jsx)(UK.e, {
                label: ee("socialBar:addFriend")
              }), (0, ke.jsx)(uK.b, {
                analyticsValue: "social_menu"
              }), (0, ke.jsx)(RK.c, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), ge.length > 0 && (0, ke.jsxs)("div", {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, ke.jsx)(UK.e, {
                label: ee("socialBar:invites"),
                meta: ge.length
              }), ge.map((Me => (0, ke.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, ke.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, ke.jsx)(iK.d, {
                    invite: Me
                  })
                }), (0, ke.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, ke.jsx)(iK.g, {
                    invite: Me
                  })
                }), (0, ke.jsx)(Ue.o, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, dK.e)(Me)
                  },
                  analyticsClick: {
                    id: "social.accept_invite",
                    value: `social_menu:${Me.destination.kind}`
                  },
                  children: ee("general:join")
                }), (0, ke.jsx)(DM.g, {
                  tooltipInner: (0, ke.jsx)(ke.Fragment, {
                    children: ee("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, ke.jsx)(Ue.k, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === Oe || void 0 === Oe ? void 0 : Oe.kind) && Oe.inviteId === Me.id,
                    onClick: () => {
                      QM.c.declineInvite(Me.id)
                    },
                    analyticsClick: {
                      id: "social.decline_invite",
                      value: `social_menu:${Me.destination.kind}`
                    },
                    children: (0, ke.jsx)(Qe.c, {
                      name: "xmark"
                    })
                  })
                })]
              }, Me.id)))]
            }), (0, ke.jsxs)("div", {
              className: Ne()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !Pe && 0 === Ee.length
              }),
              children: [(0, ke.jsx)(UK.e, {
                label: (0, ke.jsxs)(ke.Fragment, {
                  children: [(0, ke.jsx)(Qe.c, {
                    name: OK.e
                  }), " ", ee("socialBar:requests")]
                }),
                meta: (0, ke.jsxs)(ke.Fragment, {
                  children: [Ee.length, Ee.length === bM.r && (0, ke.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: ee("socialBar:limitReached")
                  })]
                })
              }), Pe && (0, ke.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, ke.jsx)(ne.d, {})
              }), !Pe && 0 === Ee.length && (0, ke.jsx)("div", {
                className: "SocialMenuEmpty",
                children: ee("socialBar:noFriendRequests")
              }), !Pe && Ee.length > 0 && (0, ke.jsx)("div", {
                className: "PlayerRows",
                children: (0, ke.jsx)(NQ.c, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [Ee],
                  children: Ee.map(((Me, Pe) => {
                    const Be = Ie.get(Me.name);
                    return (0, ke.jsxs)(FK.e, {
                      playerSocialPreview: Me,
                      zIndex: Ee.length - Pe,
                      padDefaultFocus: (0, ZK.i)(Oe, Me.name, Pe),
                      status: Be && (0, ke.jsx)(KK.d, {
                        gameNameWithVariation: Be.gameNameWithVariation,
                        isPrivateLobby: Be.isPrivateLobby
                      }),
                      children: [(0, ke.jsx)(DM.g, {
                        tooltipInner: (0, ke.jsx)(ke.Fragment, {
                          children: ee("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, ke.jsx)(Ue.h, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            Re((0, ZK.g)(Ze, Pe)), (0, mK.h)(Me.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, ke.jsx)(Qe.c, {
                            name: "check"
                          })
                        })
                      }), (0, ke.jsx)(DM.g, {
                        tooltipInner: (0, ke.jsx)(ke.Fragment, {
                          children: ee("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, ke.jsx)(Ue.k, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            Re((0, ZK.g)(Ze, Pe)), (0, mK.h)(Me.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, ke.jsx)(Qe.c, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${Me.name}_${Me.isError}`)
                  }))
                })
              })]
            }), (0, ke.jsx)(KK.g, {})]
          }), (0, ke.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, ke.jsxs)("div", {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, ke.jsx)(UK.e, {
                label: ee("socialBar:party")
              }), (0, ke.jsx)(QK.e, {})]
            }), SK.m && !Pe && Ke.length > 0 && (0, ke.jsxs)("div", {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, ke.jsx)(UK.e, {
                label: (0, ke.jsxs)(ke.Fragment, {
                  children: [(0, ke.jsx)(Qe.c, {
                    name: "wifi"
                  }), " ", ee("socialBar:sameNetwork")]
                }),
                meta: Ke.length
              }), (0, ke.jsx)(gK.d, {
                players: Ke,
                friends: fe,
                followsLeader: Me
              })]
            }), (0, ke.jsxs)("div", {
              className: "SocialMenuBox SocialMenuFriends",
              children: [me && (0, ke.jsxs)("div", {
                className: "SocialMenuHiddenLocationWarning",
                children: [(0, ke.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningIcon",
                  children: (0, ke.jsx)(Qe.c, {
                    name: "info-circle"
                  })
                }), (0, ke.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningText",
                  children: ee("socialBar:locationIsHidden")
                })]
              }), (0, ke.jsx)(UK.e, {
                label: (0, ke.jsxs)(ke.Fragment, {
                  children: [(0, ke.jsx)(Qe.c, {
                    name: OK.d
                  }), " ", ee("socialBar:friends")]
                }),
                meta: (0, ke.jsxs)(ke.Fragment, {
                  children: [fe.length, fe.length >= (0, bM.e)(ie.getPlayerRanks()) && (0, ke.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: ee("socialBar:limitReached")
                  })]
                })
              }), Pe && (0, ke.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, ke.jsx)(ne.d, {})
              }), !Pe && 0 === fe.length && (0, ke.jsx)("div", {
                className: "SocialMenuEmpty",
                children: ee("socialBar:noFriends")
              }), !Pe && fe.length > 0 && (0, ke.jsx)("div", {
                className: "PlayerRows",
                children: (0, ke.jsx)(NQ.c, {
                  lazyLoadedClassName: "SocialMenuFriendsLazy",
                  observerUpdateDeps: [fe],
                  children: fe.map(((ee, Pe) => (0, ke.jsx)(FK.e, {
                    playerSocialPreview: ee,
                    isFriend: !0,
                    hideFriendBadge: !0,
                    onFriendRemoved: ee => {
                      QM.c.removeFriendFromState(ee)
                    },
                    zIndex: fe.length - Pe,
                    children: (0, ke.jsx)(FK.c, {
                      friend: ee,
                      followsLeader: Me,
                      analyticsSurface: "social_menu"
                    })
                  }, `${ee.name}_${ee.isError}`)))
                })
              })]
            })]
          })]
        })
      })
    }
    var DK = Pe(3705),
      bK = Pe(5090),
      vK = Pe(1342),
      nK = Pe(5081),
      AK = Pe(5095);

    function aK(ee) {
      let {
        count: Me,
        claiming: Pe
      } = ee;
      const {
        t: Be
      } = (0, Fe.A)();
      return 0 === Me ? null : (0, ke.jsx)(Ue.o, {
        className: "SeasonPassClaimAllButton",
        loading: Pe,
        onClick: () => {
          bK.e.claimAll().catch((ee => {
            console.error("Failed to claim all season pass rewards", ee)
          }))
        },
        children: Be("seasonPass:claimAll", {
          count: Me
        })
      })
    }

    function oK(ee) {
      let {
        view: Me,
        claiming: Pe
      } = ee;
      const {
        t: Be
      } = (0, Fe.A)(), {
        userContext: fe
      } = (0, ue.c)(), {
        config: Ee,
        state: Ne,
        tier: ge,
        xpIntoTier: Ue,
        xpForNextTier: Ke
      } = Me, ie = Date.now(), de = (0, AK.j)(Me, ie), me = ge >= Ee.tierCount, Oe = de && !me && Ke > 0, Re = Ke > 0 && !me ? Math.min(100, Ue / Ke * 100) : 100, Ze = null !== Me.xpBoost && Me.xpBoost.endsAtMs > ie ? Me.xpBoost : null;
      return (0, ke.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, ke.jsx)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: (0, ke.jsx)("h1", {
            className: "SeasonPassHeaderTitle",
            children: Be("seasonPass:titleSeason", {
              season: (0, sg.D)(Be, Ne.seasonId)
            })
          })
        }), (0, ke.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, ke.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, ke.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: Be("seasonPass:tier"),
              "aria-label": `${Be("seasonPass:tier")} ${ge}`,
              children: ge
            }), (0, ke.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": Math.round(Re),
              children: [(0, ke.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${Re}%`
                }
              }), (0, ke.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [me && Be("seasonPass:passComplete"), Oe && Be("seasonPass:xpProgress", {
                  xp: Ue,
                  xpForNextTier: Ke
                })]
              })]
            }), Oe && (0, ke.jsxs)(ke.Fragment, {
              children: [(0, ke.jsx)(Qe.c, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, ke.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: ge + 1
              })]
            })]
          }), (0, ke.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [(0, ke.jsxs)("span", {
              className: "SeasonPassHeaderTimeLeft",
              children: [(0, ke.jsx)(Qe.c, {
                name: "hourglass"
              }), " ", de ? Be("seasonPass:endsIn", {
                time: (0, nK.e)((Me.endsAtMs - ie) / 6e4)
              }) : (0, sg.c)(Me.claimEndsAtMs, Be, ie)]
            }), de && !me && Ze && (0, ke.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, ke.jsx)(Qe.c, {
                name: "angles-up"
              }), " ", Be("seasonPass:xpBoostActive", {
                multiplier: Ze.multiplier,
                time: (0, nK.e)(Math.ceil((Ze.endsAtMs - ie) / 6e4))
              })]
            }), de && !me && !Ze && (0, ke.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: Be("seasonPass:playToEarn")
            }), fe.type === vK.d.ANONYMOUS && (0, ke.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: Be("seasonPass:logInToKeep")
            })]
          })]
        }), (0, ke.jsx)(aK, {
          count: Me.claimable.length,
          claiming: Pe
        })]
      })
    }
    var wK = Pe(5166),
      JK = Pe(4390),
      XK = Pe(5113),
      lK = Pe(4969),
      GK = Pe(4511),
      VK = Pe(4515),
      yK = Pe(36237),
      LK = Pe(36239),
      CK = Pe(36250);

    function WK(ee) {
      let {
        reward: Me
      } = ee;
      const {
        t: Pe
      } = (0, Fe.A)(), {
        userContext: Be
      } = (0, ue.c)(), fe = (0, Re.c)(), Ee = Be.getOwnedCosmeticPacks(), Ne = (0, sg.u)(Me);
      if ("cosmetic" !== Me.kind || null === Me.pack || !Ee.includes(Me.pack) || null === Ne) return null;
      if (0 === Object.keys(Ne.cosmetics).length) return null;
      const ge = (0, CK.i)(Be.dailyDrop, Ee),
        Ke = (0, LK.j)(Ne.cosmetics, Be.getPlayerCosmetics(), Ee, ((ee, Me) => (0, CK.l)(ge, ee, Me))),
        ie = 0 === Ke.length;
      return (0, ke.jsxs)(Ue.h, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: ie,
        onClick: () => {
          (0, yK.d)(Be, Ke), fe()
        },
        children: [ie && (0, ke.jsx)(Qe.c, {
          name: "check"
        }), Pe(ie ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }

    function YK(ee, Me, Pe, Be) {
      const fe = (0, ke.jsxs)(ke.Fragment, {
        children: [(0, ke.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, ke.jsx)(wK.b, {
            reward: Me
          })
        }), (0, ke.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, ke.jsx)("b", {
            children: ee("seasonPass:skipCardTitle", {
              tier: Pe
            })
          }), (0, ke.jsx)("span", {
            children: ee("seasonPass:skipCardDetail", {
              reward: (0, sg.n)(Me, ee)
            })
          })]
        })]
      });
      return (0, Eg.f)(ee("seasonPass:skipTitle"), fe, Be)
    }
    async function TK(ee, Me) {
      const Pe = await bK.e.skipToTier(ee, Me);
      return Mg.k.refresh(), null === Pe && (0, nM.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${ee}:${Me}`
      }), Pe
    }

    function xK(ee) {
      let {
        reward: Me,
        rewardKey: Pe,
        tileState: fe,
        claiming: Ee,
        hasHyperRank: Ne,
        skipPrice: ge,
        confirmedSkipPrice: Ke,
        onClaim: ie,
        closePreview: de,
        reopenPreview: me
      } = ee;
      const {
        t: Oe
      } = (0, Fe.A)(), Re = (0, je.usePurchasesAllowed)(), [ue, Ze] = (0, Be.useState)(!1), [Se, re] = (0, Be.useState)(null), Ie = (0, Be.useRef)(!1), De = (0, Be.useRef)(!0), {
        tier: be
      } = Pe;
      (0, Be.useEffect)((() => (De.current = !0, () => {
        De.current = !1
      })), []), (0, Be.useEffect)((() => {
        null === Ke || Ie.current || (Ie.current = !0, Ze(!0), TK(be, Ke).then((ee => {
          De.current ? (Ze(!1), re(ee)) : null !== ee && SP.h.showMessage({
            translationKey: ee
          })
        })))
      }), [Ke, be]);
      return (0, ke.jsxs)(ke.Fragment, {
        children: [(0, ke.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === fe && (0, ke.jsx)(WK, {
            reward: Me
          }), "claimable" === fe && (0, ke.jsx)(Ue.o, {
            loading: Ee,
            padDefaultFocus: !0,
            onClick: ie,
            children: Oe("seasonPass:claimShort")
          }), (null !== ge || ue) && (0, ke.jsx)(Ue.o, {
            className: "SeasonPassRewardPreviewSkip",
            loading: ue,
            padDefaultFocus: !0,
            onClick: () => {
              null !== ge && (async ee => {
                de();
                const Pe = await YK(Oe, Me, be, ee);
                me(Pe ? ee : null)
              })(ge)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${be}:${ge}`
            },
            children: (0, ke.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [Oe("seasonPass:skipToTier", {
                tier: be
              }), (0, ke.jsx)("span", {
                children: "\xb7"
              }), (0, ke.jsx)(pU.b, {
                amount: null !== ge && void 0 !== ge ? ge : Ke
              })]
            })
          }), !Ne && Re && (0, ke.jsxs)(Ue.y, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              de(), (0, SM.n)({
                mode: "self",
                source: "seasonPass",
                openItem: "superRank"
              })
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: "cosmetic" === Me.kind ? Me.id : Me.kind
            },
            children: [(0, ke.jsx)(aQ.c, {}), " ", Oe("homePage:getHyperRank")]
          })]
        }), null !== Se && (0, ke.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, ke.jsx)(Qe.c, {
            name: "triangle-exclamation"
          }), " ", Oe(Se)]
        })]
      })
    }
    let HK = null;

    function qK(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Be = OM.NotificationProvider.showCustomPopup({
        body: (0, ke.jsx)(cK, {
          reward: ee,
          rewardKey: Me,
          confirmedSkipPrice: Pe
        })
      });
      HK = Be, Be.getResult().finally((() => {
        HK === Be && (HK = null)
      }))
    }

    function zK() {
      var ee;
      null === (ee = HK) || void 0 === ee || ee.tearDownNotification()
    }
    const pK = {
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function cK(ee) {
      var Me;
      let {
        reward: Pe,
        rewardKey: Be,
        confirmedSkipPrice: fe
      } = ee;
      const {
        t: Ee
      } = (0, Fe.A)(), {
        userContext: ge
      } = (0, ue.c)(), Ue = (0, bK.i)("listen"), Ke = "loaded" === Ue.status ? Ue.view : null, ie = (0, sg.z)(Pe), de = null === ie && null !== (0, sg.u)(Pe), {
        tier: me,
        track: Oe
      } = Be, Re = null !== Ke && me === Ke.config.tierCount, Ze = null !== (Me = null === Ke || void 0 === Ke ? void 0 : Ke.tileState(Be)) && void 0 !== Me ? Me : null, Se = (0, lK.f)((0, sg.r)(Pe));
      return (0, ke.jsxs)("div", {
        className: Ne()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${Oe}`, {
          SeasonPassRewardPreviewFinal: Re
        }),
        children: [(0, ke.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, ke.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: Ee("seasonPass:previewTier", {
              tier: me
            })
          }), (0, ke.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === Oe ? (0, ke.jsx)(aQ.c, {}) : (0, ke.jsx)(Qe.c, {
              name: "star"
            }), Ee("hyper" === Oe ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), Re && (0, ke.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: Ee("seasonPass:finalReward")
          })]
        }), (0, ke.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: (0, sg.n)(Pe, Ee)
        }), (0, ke.jsxs)("div", {
          className: Ne()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== Se.src
          }),
          style: null !== Se.src ? {
            "--previewGameArt": `url("${Se.src}")`
          } : void 0,
          children: [null !== ie && (0, ke.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, ke.jsx)(GK.e, {
              profileEffect: ie,
              name: ge.getPlayerName(),
              cosmetics: ge.getPlayerCosmetics()
            })
          }), de && (0, ke.jsx)(sK, {
            reward: Pe
          }), null === ie && !de && (0, ke.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, ke.jsx)(wK.b, {
              reward: Pe
            })
          })]
        }), null !== Ke && null !== Ze && "empty" !== Ze && (0, ke.jsxs)(ke.Fragment, {
          children: [(0, ke.jsxs)("div", {
            className: Ne()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${Ze}`),
            children: [(0, ke.jsx)(Qe.c, {
              name: pK[Ze]
            }), jK(Ee, Ke, Be, Ze)]
          }), (0, ke.jsx)(xK, {
            reward: Pe,
            rewardKey: Be,
            tileState: Ze,
            claiming: "loaded" === Ue.status && Ue.claimingKeys.has((0, AK.m)(Be)),
            hasHyperRank: Ke.state.hasHyperRank,
            skipPrice: (0, AK.j)(Ke) && ("free" === Oe || Ke.state.hasHyperRank) ? (0, XK.l)(Ke.config, Ke.state.xp, me) : null,
            confirmedSkipPrice: fe,
            onClaim: () => {
              bK.e.claim(Be)
            },
            closePreview: zK,
            reopenPreview: ee => {
              qK(Pe, Be, ee)
            }
          })]
        })]
      })
    }

    function jK(ee, Me, Pe, Be) {
      let {
        tier: fe,
        track: Ee
      } = Pe;
      const Ne = "hyper" === Ee && !Me.state.hasHyperRank;
      switch (Be) {
        case "claimed":
          return ee("seasonPass:claimed");
        case "claimable":
          return ee("seasonPass:previewClaimable");
        case "needsHyper":
          return ee("seasonPass:previewNeedsHyper");
        default:
          return (0, AK.j)(Me) ? ee(Ne ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: fe
          }) : ee("seasonPass:seasonOver")
      }
    }

    function sK(ee) {
      let {
        reward: Me
      } = ee;
      const {
        userContext: Pe
      } = (0, ue.c)(), fe = (0, Be.useRef)(null), {
        previewEmote: Ee,
        playEmote: Ne
      } = (0, VK.b)(), Qe = (0, Be.useMemo)((() => (0, sg.u)(Me)), [Me]), Fe = Qe.emote;
      return (0, ke.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, ke.jsx)(Be.Suspense, {
          fallback: (0, ke.jsx)(ne.d, {}),
          children: (0, ke.jsx)(Jg.b, {
            ref: fe,
            framing: "showcase",
            forcedCosmetics: Qe.cosmetics,
            XU: Ee.id,
            emotePlaySeq: Ee.seq,
            onReady: () => {
              var ee, Me;
              null === (ee = fe.current) || void 0 === ee || ee.resetCamera(), null === (Me = fe.current) || void 0 === Me || Me.setAllCosmetics(Pe.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== Fe && Ne(Fe)
            }
          })
        })
      })
    }

    function hK(ee) {
      let {
        waitingCount: Me
      } = ee;
      const {
        t: Pe
      } = (0, Fe.A)();
      return (0, je.usePurchasesAllowed)(), (0, ce.h)(), (0, wQ.k)() ? (0, ke.jsxs)("div", {
        className: "SeasonPassHyperUpsell",
        children: [Me > 0 && (0, ke.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === Me ? Pe("seasonPass:hyperRewardWaiting") : Pe("seasonPass:hyperRewardsWaiting", {
            count: Me
          })
        }), (0, ke.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, ke.jsxs)(Ue.y, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              (0, SM.n)({
                mode: "self",
                source: "seasonPass",
                openItem: "superRank"
              })
            },
            children: [(0, ke.jsx)(aQ.c, {}), " ", Pe("homePage:getHyperRank")]
          }), Me > 0 && (0, ke.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: Me
          })]
        })]
      }) : null
    }

    function tK(ee) {
      let {
        view: Me
      } = ee;
      const {
        t: Pe
      } = (0, Fe.A)(), {
        config: fe,
        state: Ee
      } = Me, Ne = fe.tierCount, Qe = (0, AK.j)(Me) ? (0, XK.l)(fe, Ee.xp, Ne) : null, [ge, Ke] = (0, Be.useState)(null), ie = (0, Be.useRef)(!0);
      if ((0, Be.useEffect)((() => (ie.current = !0, () => {
          ie.current = !1
        })), []), null === Qe && null === ge) return null;
      return (0, ke.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, ke.jsx)(DM.g, {
          tooltipInner: (0, ke.jsx)("div", {
            className: "CircleInfoTooltip",
            children: Pe(Ee.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, ke.jsx)(Ue.o, {
            loading: null !== ge,
            onClick: () => {
              null !== Qe && null === ge && (async ee => {
                const Me = (0, XK.h)(fe, {
                  tier: Ne,
                  track: Ee.hasHyperRank ? "hyper" : "free"
                });
                if (!await YK(Pe, Me, Ne, ee)) return;
                Ke(ee);
                const Be = await TK(Ne, ee);
                ie.current && Ke(null), null !== Be && SP.h.showMessage({
                  translationKey: Be
                })
              })(Qe)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${Ne}:${Qe}`
            },
            children: (0, ke.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [Pe("seasonPass:unlockAll"), (0, ke.jsx)("span", {
                children: "\xb7"
              }), (0, ke.jsx)(pU.b, {
                amount: null !== Qe && void 0 !== Qe ? Qe : ge
              })]
            })
          })
        })
      })
    }
    var ek = Pe(36254);

    function Mk(ee) {
      var Me, Pe;
      let {
        view: fe,
        claimingKeys: Ee,
        hyperWaitingCount: Qe,
        onClaim: ge
      } = ee;
      const {
        t: Ue
      } = (0, Fe.A)(), Ke = (0, Be.useRef)(null), ie = (0, Be.useRef)(null);
      (0, eU.d)(ie);
      const {
        config: de,
        tier: me,
        xpIntoTier: Oe,
        xpForNextTier: Re,
        state: Ze
      } = fe, Se = (0, ue.c)().userContext.getOwnedCosmeticPacks(), re = (0, AK.j)(fe), Ie = (0, Be.useRef)(!1), De = null !== (Me = null === (Pe = fe.claimable[0]) || void 0 === Pe ? void 0 : Pe.tier) && void 0 !== Me ? Me : Math.min(me + 1, de.tierCount);
      (0, Be.useLayoutEffect)((() => {
        if (Ie.current) return;
        const ee = Ke.current,
          Me = ee.querySelector(`[data-tier="${De}"]`).getBoundingClientRect(),
          Pe = ee.getBoundingClientRect();
        ee.scrollLeft += Me.left - Pe.left - .3 * ee.clientWidth, ee.scrollTop += Me.top - Pe.top - .3 * ee.clientHeight
      }), [De]), (0, Be.useEffect)((() => {
        const ee = Ke.current;

        function Me(Me) {
          Ie.current = !0, Math.abs(Me.deltaY) <= Math.abs(Me.deltaX) || ee.scrollWidth <= ee.clientWidth || (Me.preventDefault(), ee.scrollLeft += Me.deltaY)
        }
        return ee.addEventListener("wheel", Me, {
          passive: !1
        }), () => {
          ee.removeEventListener("wheel", Me)
        }
      }), []);
      const be = Re > 0 ? Oe / Re : 1;
      return (0, ke.jsxs)("div", {
        className: Ne()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !Ze.hasHyperRank
        }),
        children: [(0, ke.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, ke.jsxs)("div", {
            className: Ne()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !Ze.hasHyperRank
            }),
            ref: ie,
            children: [(0, ke.jsx)(JK.c, {
              track: "hyper",
              kicker: Ue("seasonPass:trackTicketPass"),
              name: Ue("seasonPass:hyperTrack"),
              locked: !Ze.hasHyperRank
            }), !Ze.hasHyperRank && (0, ke.jsx)(hK, {
              waitingCount: Qe
            })]
          }), (0, ke.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, ke.jsx)(JK.c, {
              track: "free",
              kicker: Ue("seasonPass:trackTicketPass"),
              name: Ue("seasonPass:freeTrack")
            })
          })]
        }), (0, ke.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: Ke,
          onPointerDown: () => {
            Ie.current = !0
          },
          children: (0, ke.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [de.tiers.map((ee => {
              const Me = ee.tier,
                Pe = function(ee, Me, Pe) {
                  if (ee <= Me) return "reached";
                  return Pe && ee === Me + 1 ? "earning" : "locked"
                }(Me, me, re),
                Be = "earning" === Pe;
              return (0, ke.jsx)(Pk, {
                tierRewards: ee,
                final: Me === de.tierCount,
                nodeState: Pe,
                progress: Be ? be : 0,
                freeState: fe.tileState({
                  tier: Me,
                  track: "free"
                }),
                hyperState: fe.tileState({
                  tier: Me,
                  track: "hyper"
                }),
                freeClaiming: Ee.has((0, AK.m)({
                  tier: Me,
                  track: "free"
                })),
                hyperClaiming: Ee.has((0, AK.m)({
                  tier: Me,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, sg.k)(de, {
                  tier: Me,
                  track: "free"
                }, Se),
                hyperOwnedSuperGems: (0, sg.k)(de, {
                  tier: Me,
                  track: "hyper"
                }, Se),
                hasHyperRank: Ze.hasHyperRank,
                onClaim: ge
              }, Me)
            })), (0, ke.jsx)(tK, {
              view: fe
            })]
          })
        })]
      })
    }
    const Pk = (0, Be.memo)((function(ee) {
      let {
        tierRewards: Me,
        final: Pe,
        nodeState: Be,
        progress: fe,
        freeState: Ee,
        hyperState: Qe,
        freeClaiming: Fe,
        hyperClaiming: ge,
        freeOwnedSuperGems: Ue,
        hyperOwnedSuperGems: Ke,
        hasHyperRank: ie,
        onClaim: de
      } = ee;
      const {
        tier: me
      } = Me;
      return (0, ke.jsxs)("div", {
        className: Ne()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: Pe
        }),
        "data-tier": me,
        children: [(0, ke.jsx)(fk, {
          tier: me,
          track: "hyper",
          reward: Me.hyper,
          tileState: Qe,
          claiming: ge,
          ownedSuperGems: Ke,
          hyperMark: Bk(ie, Qe),
          final: Pe,
          onClaim: de
        }), (0, ke.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, ke.jsx)("span", {
            className: Ne()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
              SeasonPassTrackRoadFilled: "reached" === Be
            }),
            children: "earning" === Be && (0, ke.jsx)("span", {
              className: "SeasonPassTrackRoadProgress",
              style: {
                "--seasonPassRoadProgress": 100 * fe + "%"
              }
            })
          }), (0, ke.jsx)("span", {
            className: Ne()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
              SeasonPassTrackRoadFilled: "reached" === Be
            })
          }), (0, ke.jsx)(ek.e, {
            tier: me,
            state: Be,
            progress: fe
          })]
        }), (0, ke.jsx)(fk, {
          tier: me,
          track: "free",
          reward: Me.free,
          tileState: Ee,
          claiming: Fe,
          ownedSuperGems: Ue,
          hyperMark: null,
          final: Pe,
          onClaim: de
        })]
      })
    }));

    function Bk(ee, Me) {
      return ee ? null : "claimed" === Me ? "bolt" : "padlock"
    }

    function fk(ee) {
      let {
        tier: Me,
        track: Pe,
        reward: Be,
        tileState: fe,
        claiming: Ee,
        ownedSuperGems: Ne,
        hyperMark: Qe,
        final: ge,
        onClaim: Ue
      } = ee;
      const {
        t: Ke
      } = (0, Fe.A)();
      return Be ? (0, ke.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Pe}`,
        children: (0, ke.jsx)(wK.c, {
          reward: Be,
          tileState: fe,
          track: Pe,
          size: "large",
          onClaim: () => {
            Ue({
              tier: Me,
              track: Pe
            })
          },
          claiming: Ee,
          hyperMark: Qe,
          ownedSuperGems: Ne,
          onPreview: () => {
            qK(Be, {
              tier: Me,
              track: Pe
            })
          },
          children: ge && (0, ke.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: Ke("seasonPass:finalReward")
          })
        })
      }) : (0, ke.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Pe}`
      })
    }

    function Ek(ee) {
      let {
        show: Me
      } = ee;
      return Me ? (0, ke.jsx)(Nk, {}) : null
    }

    function Nk() {
      const {
        t: ee
      } = (0, Fe.A)(), Me = (0, bK.i)();
      return (0, Be.useEffect)((() => zK), []), (0, ke.jsxs)("div", {
        className: "SeasonPassScreen",
        children: ["loading" === Me.status && (0, ke.jsx)(ne.d, {}), "error" === Me.status && (0, ke.jsxs)("div", {
          className: "SeasonPassScreenNotice",
          children: [(0, ke.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: ee("seasonPass:errorLoad")
          }), (0, ke.jsx)(Ue.h, {
            className: "SeasonPassScreenRetry",
            onClick: () => {
              bK.e.retry()
            },
            children: ee("seasonPass:retry")
          })]
        }), "noSeason" === Me.status && (0, ke.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, ke.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, sg.g)(ee)
          })
        }), "loaded" === Me.status && (0, ke.jsx)(Qk, {
          view: Me.view,
          claimingKeys: Me.claimingKeys
        })]
      })
    }

    function Qk(ee) {
      let {
        view: Me,
        claimingKeys: Pe
      } = ee;
      const Be = Me.config.tiers.filter((ee => "needsHyper" === Me.tileState({
          tier: ee.tier,
          track: "hyper"
        }))).length,
        fe = Pe.size > 0;
      return (0, ke.jsxs)("div", {
        className: "SeasonPassScreenLoaded",
        children: [(0, ke.jsx)(oK, {
          view: Me,
          claiming: fe
        }), (0, ke.jsx)(Mk, {
          view: Me,
          claimingKeys: Pe,
          hyperWaitingCount: Be,
          onClaim: Fk
        }), (0, ke.jsxs)("div", {
          className: "SeasonPassScreenActions",
          children: [(0, ke.jsx)(aK, {
            count: Me.claimable.length,
            claiming: fe
          }), !Me.state.hasHyperRank && (0, ke.jsx)(hK, {
            waitingCount: Be
          })]
        })]
      })
    }

    function Fk(ee) {
      bK.e.claim(ee).catch((ee => {
        console.error("Failed to claim season pass reward", ee)
      }))
    }
    var gk = Pe(3386),
      Uk = Pe(5806);
    var Kk = Pe(4211),
      kk = Pe(36260);
    const ik = ee => {
        let {
          action: Me,
          padAction: Pe
        } = ee;
        const {
          isTouchScreen: Be
        } = (0, ae.o)(["isTouchScreen"]), fe = (0, Ef.u)();
        return Be && !fe ? null : (0, ke.jsx)(hB.e, {
          className: "EverythingMenuTabKey",
          noaAction: Me,
          padHidesKey: !0,
          padMenuShortcut: Pe
        })
      },
      dk = (0, Be.memo)((function() {
        const {
          t: ee
        } = (0, Fe.A)(), {
          gameState: Me,
          openEverythingMenuName: Pe,
          crosshairGameView: Ee,
          everythingMenuOverLoadingScreen: Qe
        } = (0, ae.o)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: ge
        } = (0, ue.c)(), Ke = (0, eN.f)(Date.now()), ie = (0, je.usePurchasesAllowed)(), de = (0, SM.I)(), {
          view: me
        } = (0, uP.x)(), Oe = "dot" === de || null === de && "ready" === (null === me || void 0 === me ? void 0 : me.kind), Re = (ee, Me) => (0, ke.jsx)(ik, {
          action: ee,
          padAction: Me
        }), [Ze, Se] = (0, Be.useState)(null), [Ie, De] = (0, Be.useState)(null), be = (0, Be.useRef)(null), ve = (0, Be.useRef)(null);
        (0, Be.useEffect)((() => {
          var ee;
          const Me = null === (ee = ve.current) || void 0 === ee ? void 0 : ee.querySelector(".EverythingMenuTabActive");
          null === Me || void 0 === Me || Me.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [Pe]);
        const ne = {
            ..."inGame" === Me ? {} : (0, Ue.ab)({
              focusOnClick: !1
            }),
            ...FN.f
          },
          Ae = ee => {
            const Me = (0, gN.d)((Me => {
              (0, Ue.Y)(Me.currentTarget), ae.d.set({
                openEverythingMenuName: ee
              })
            }), "pointerup");
            return {
              ...ne,
              onPointerDown: ee => {
                ne.onPointerDown(ee), Me.onPointerDown(ee)
              },
              onPointerUp: ee => {
                ne.onPointerUp(ee), Me.onPointerUp(ee)
              },
              onClick: Me.onClick
            }
          },
          oe = !1,
          we = null !== Pe;
        (0, Be.useEffect)((() => {
          Pe === WM.r.CUSTOMISATION ? (0, nM.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, gk.h)()
          }) : null === Pe && ae.d.get("everythingMenuOverLoadingScreen") && ae.d.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [Pe]);
        const Xe = Pe !== WM.r.COSMETIC_SHOP && !Ee;
        async function le() {
          await async function() {
            if (!Ze) return;
            await Ze(), Se(null)
          }(), ae.d.set({
            openEverythingMenuName: null
          })
        }
        const Ge = (0, Be.useRef)(null),
          Ve = (0, Be.useCallback)((() => null !== Ge.current && (0, fK.c)(Ge.current)), []);

        function ye() {
          Ve() || le()
        }(0, Be.useEffect)((() => (0, xF.G)(Ve)), [Ve]);
        const Le = (0, Be.useMemo)((() => "inGame" === Me ? {
            text: ee("settingsMenu:exitGame"),
            onClick: () => {
              (0, BK.d)()
            }
          } : (0, Je.isDiscordClient)() ? {
            text: ee("settingsMenu:exitGame"),
            onClick: () => {
              CM.h.discordActivity().then((ee => {
                ee.exit("User exited the game")
              }))
            }
          } : null), [Me, ee]),
          Ce = we && !Ee,
          We = "inGame" !== Me,
          Ye = Ce && We,
          Te = We || !1;
        (0, Be.useLayoutEffect)((() => {
          if (Ye) return ae.d.set({
            menuCoversPage: !0
          }), () => {
            ae.d.set({
              menuCoversPage: !1
            })
          }
        }), [Ye]);
        const xe = (0, Be.useRef)(null);
        ! function(ee, Me) {
          (0, Be.useEffect)((() => {
            var Pe;
            const Be = (0, Uk.e)();
            if (!Me || null === Be || !(0, Uk.b)({
                site: Je.siteUsed,
                isMobileApp: (0, re.isMobileApp)(),
                isTouchScreen: ae.d.get("isTouchScreen")
              })) return;
            const fe = null === (Pe = ee.current) || void 0 === Pe ? void 0 : Pe.querySelector(".EverythingMenuBackButton");
            return fe ? Be(fe) : void 0
          }), [ee, Me])
        }(xe, Ce && !(0, xF.m)(Pe) && "inGame" === Me);
        const He = (0, ke.jsx)("div", {
          className: Ne()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== Ie
          }),
          onClick: ye,
          children: (0, ke.jsx)(Ue.n, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, ke.jsx)(UN.d, {
          showing: we,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: Pe === WM.r.SHOP,
          doGameplayStartStopOnShow: "inGame" === Me,
          children: (0, ke.jsx)(kN.e, {
            className: Ne()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: Qe
            }),
            show: Ce,
            children: (0, ke.jsx)(KN.c, {
              close: ye,
              togglePointerLock: !1,
              children: (0, ke.jsxs)("div", {
                className: "EverythingMenu",
                ref: xe,
                children: [!(0, xF.m)(Pe) && (0, ke.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, ke.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [Le && (0, ke.jsx)(Ue.e, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: () => {
                        Le.onClick()
                      },
                      children: Le.text
                    }), we && ie && (0, ke.jsx)("div", {
                      ...ne,
                      className: "EverythingMenuWallet",
                      title: ee("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, SM.n)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, ke.jsx)(PK.f, {})
                    })]
                  }), (0, ke.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: ve,
                    "data-pad-tabs": "1",
                    children: [(0, ke.jsxs)("div", {
                      ...Ae(WM.r.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": Pe === WM.r.SETTINGS ? "true" : void 0,
                      className: Ne()("EverythingMenuTab", {
                        EverythingMenuTabActive: Pe === WM.r.SETTINGS
                      }),
                      children: [ee("general:settings"), Re("OpenSettings", "pause")]
                    }), (0, ke.jsxs)("div", {
                      ...Ae(WM.r.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": Pe === WM.r.CUSTOMISATION ? "true" : void 0,
                      className: Ne()("EverythingMenuTab", {
                        EverythingMenuTabActive: Pe === WM.r.CUSTOMISATION
                      }),
                      children: [ee("general:player"), Re("OpenCharacterCustomization")]
                    }), re.featureFlags.useSocialFeatures && (0, ke.jsxs)("div", {
                      ...Ae(WM.r.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": Pe === WM.r.SOCIAL ? "true" : void 0,
                      className: Ne()("EverythingMenuTab", {
                        EverythingMenuTabActive: Pe === WM.r.SOCIAL
                      }),
                      ...(0, nM.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, Pe === WM.r.SOCIAL),
                      children: [ee("socialBar:social"), (0, ke.jsx)(DK.d, {})]
                    }), Ke && (0, ke.jsxs)("div", {
                      ...Ae(WM.r.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": Pe === WM.r.SEASON_PASS ? "true" : void 0,
                      className: Ne()("EverythingMenuTab", {
                        EverythingMenuTabActive: Pe === WM.r.SEASON_PASS
                      }),
                      children: [(0, ke.jsx)("span", {
                        children: Ke.emoji
                      }), ee("seasonPass:title")]
                    }), oe, (0, uP.o)(me) && (0, ke.jsxs)("div", {
                      ...Ae(WM.r.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": Pe === WM.r.COSMETIC_SHOP ? "true" : void 0,
                      className: Ne()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: Pe === WM.r.COSMETIC_SHOP
                      }),
                      children: [(0, ke.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: ee("store:title")
                      }), "new" === de && (0, ke.jsx)(tg, {}), Oe && (0, ke.jsx)("span", {
                        className: "EverythingMenuTabStoreBadge EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === Me && (0, ke.jsxs)("div", {
                      ...Ae(WM.r.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": Pe === WM.r.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: Ne()("EverythingMenuTab", {
                        EverythingMenuTabActive: Pe === WM.r.LOBBY_LEADERBOARD
                      }),
                      children: [ee("general:lobby"), Re("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, ke.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: He
                  })]
                }), (0, xF.m)(Pe) && null === Ie && He, (0, xF.m)(Pe) && null !== Ie && (0, fe.createPortal)(He, Ie), (0, ke.jsxs)("div", {
                  ref: Ge,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  style: {
                    "--everythingMenuBodyBackgroundOpacity": Te ? "1" : "0.85"
                  },
                  children: [(0, ke.jsx)(hE, {
                    show: Pe === WM.r.SETTINGS,
                    setBeforeResumeCallback: Se
                  }), (0, ke.jsx)(EN, {
                    show: Pe === WM.r.CUSTOMISATION
                  }), (0, ke.jsx)(dF.Provider, {
                    value: De,
                    children: (0, ke.jsx)(Be.Suspense, {
                      fallback: null,
                      children: (0, ke.jsx)(yF, {
                        show: Pe === WM.r.SHOP
                      })
                    })
                  }), (0, ke.jsx)(pF, {
                    show: Pe === WM.r.LOBBY_LEADERBOARD
                  }), ie && (0, ke.jsx)(MK, {
                    show: Pe === WM.r.COSMETIC_SHOP
                  }), !ie && (0, ke.jsx)(YU, {
                    show: Pe === WM.r.COSMETIC_SHOP
                  }), (0, ke.jsx)(rK, {
                    show: Pe === WM.r.SOCIAL
                  }), (0, ke.jsx)(Ek, {
                    show: Pe === WM.r.SEASON_PASS
                  }), !1]
                }), (0, ke.jsx)(Be.Suspense, {
                  fallback: null,
                  children: (0, ke.jsx)(kk.f, {})
                }), !(0, re.isMobileApp)() && (0, Kk.l)() && (0, iN.f)(ge.getPlayerRanks()) && (0, ke.jsx)(kN.e, {
                  ref: be,
                  className: "EverythingMenuBannerDiv",
                  show: Xe,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, ke.jsx)(EK.d, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: be
                    },
                    showing: we && Xe,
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
  36219: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => de,
      f: () => Oe
    });
    Pe(36221);
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(1355),
      Qe = Pe(1702),
      Fe = Pe(3775),
      ge = Pe(1585),
      Ue = Pe(3491),
      Ke = Pe(4375),
      ke = Pe(3201),
      ie = Pe(1456);

    function de(ee) {
      let {
        endsAt: Me,
        className: Pe
      } = ee;
      return (0, ie.jsxs)("span", {
        className: Ee()("NewPlayerDealClock", Pe),
        children: [(0, ie.jsx)(ge.c, {
          name: "hourglass"
        }), (0, ie.jsx)(Fe.h, {
          toTime: Me
        })]
      })
    }

    function me(ee) {
      let {
        offered: Me,
        needsLogin: Pe,
        busy: Be,
        highlight: fe,
        onBuy: Fe
      } = ee;
      const {
        t: ge
      } = (0, Ne.A)(), {
        pack: de
      } = Me, me = (0, Ke.d)(Me.package);
      return (0, ie.jsxs)("div", {
        className: Ee()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: fe
        }),
        children: [(0, ie.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [(0, ie.jsx)("img", {
            src: ke.e[Me.tier],
            alt: "",
            draggable: !1
          }), (0, ie.jsx)("span", {
            className: "NewPlayerDealTag",
            children: ge("newPlayerDeal:tag")
          })]
        }), (0, ie.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, ie.jsx)(Ue.b, {
            className: "NewPlayerDealPackAmount",
            amount: de.gems
          }), (0, ie.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: ge("newPlayerDeal:split", {
              usual: de.usualGems.toLocaleString(),
              bonus: (de.gems - de.usualGems).toLocaleString()
            })
          })]
        }), (0, ie.jsx)(Qe.o, {
          className: "NewPlayerDealBuy",
          loading: Be,
          onClick: Fe,
          ariaLabel: ge("newPlayerDeal:buyLabel", {
            amount: de.gems.toLocaleString(),
            price: me
          }),
          children: ge(Pe ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: me
          })
        })]
      })
    }

    function Oe(ee) {
      let {
        view: Me,
        needsLogin: Pe,
        busy: fe,
        highlight: Qe,
        onBuy: Fe
      } = ee;
      const {
        t: ge
      } = (0, Ne.A)();
      return (0, ie.jsxs)("div", {
        className: Ee()("NewPlayerDealPacks", Me.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [Me.packs.map(((ee, Me) => (0, ie.jsxs)(Be.Fragment, {
          children: [Me > 0 && (0, ie.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, ie.jsx)("i", {})
          }), (0, ie.jsx)(me, {
            offered: ee,
            needsLogin: Pe,
            busy: fe,
            highlight: Qe === ee.pack.packageId,
            onBuy: () => {
              Fe(ee)
            }
          })]
        }, ee.pack.packageId))), (0, ie.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, ie.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: ge("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  36230: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ve,
      f: () => Ae
    });
    Pe(36221);
    var Be = Pe(4370),
      fe = Pe(1729),
      Ee = Pe(3168),
      Ne = Pe(4362),
      Qe = Pe(4332),
      Fe = Pe(4365),
      ge = Pe(4321),
      Ue = Pe(1355),
      Ke = Pe(1605),
      ke = Pe(1272),
      ie = Pe(1702),
      de = Pe(1585),
      me = Pe(3491),
      Oe = Pe(3795),
      Re = Pe(3752),
      ue = Pe(3761),
      Ze = Pe(3769),
      Se = Pe(1456);
    const re = new Fe.e(ge.getBillingClient, ge.addPurchaseRecordListener);
    let Ie = !1;

    function De(ee, Me) {
      null !== ee && (0, Re.w)(ee) || ((0, fe.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${Me.pack.packageId}`
      }), null !== ee && (0, Re.A)(ee), ve(Me.pack.gems))
    }

    function be(ee, Me, Pe) {
      const fe = (0, Re.e)(Me);
      switch (ee.kind) {
        case "completed":
          De(fe, Pe);
          break;
        case "pending":
        case "blocked":
          Ee = ee.intentId, Ne = () => {
            Oe.k.refresh(), De(fe, Pe)
          }, Ie || (Ie = !0, re.listen()), re.follow(Ee, Ne);
          break;
        case "unknownPackage":
          (0, Re.S)(Me, null);
          break;
        case "failed":
          ee.errorKey === Be.d.newPlayerDealUnavailable && (0, Re.S)(Me, null)
      }
      var Ee, Ne
    }

    function ve(ee) {
      Ke.NotificationProvider.showCustomPopup({
        body: Me => (0, Se.jsx)(ne, {
          gems: ee,
          close: Me
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function ne(ee) {
      let {
        gems: Me,
        close: Pe
      } = ee;
      const {
        t: Be
      } = (0, Ue.A)();
      return (0, Se.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Se.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Se.jsx)(de.c, {
            name: "circle-check"
          }), (0, Se.jsx)(me.b, {
            amount: Me
          }), (0, Se.jsx)("span", {
            children: Be("newPlayerDeal:added")
          })]
        }), (0, Se.jsx)(ie.o, {
          className: "NewPlayerDealAddedOk",
          onClick: Pe,
          children: Be("general:ok")
        })]
      })
    }

    function Ae(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: Pe
      } = (0, ke.c)(), Be = (ee, Pe) => {
        Me(), (0, Ne.b)(ee, Pe, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: fe,
        notice: Fe,
        buy: ge
      } = (0, Qe.e)(Be), Ue = (0, ue.k)(), Ke = Pe.mayBuy() || (0, Ee.guestsMayBuy)(), ie = null === Ue ? !Ke : Ue.guest && !Pe.isLoggedIn();
      return {
        purchaseUnderWay: fe,
        notice: Fe,
        needsLogin: ie,
        buyPack: function(Me, fe) {
          (0, Re.L)("new_player_deal.buy", (0, Ze.e)(Me.arm, ee, fe.pack.packageId)), null === Ue ? ge(function(ee) {
            return {
              sku: ee.pack.packageId,
              tier: ee.tier,
              amount: ee.pack.gems,
              bonusPercent: 0,
              package: ee.package
            }
          }(fe), null, {
            followPending: !1
          }).then((ee => {
            be(ee, Pe, fe)
          })) : ie ? Be(fe.pack.packageId, null) : De((0, Re.e)(Pe), fe)
        }
      }
    }
  },
  35991: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Oe
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(5623),
      Ne = Pe(1355),
      Qe = Pe(1585),
      Fe = Pe(1702),
      ge = Pe(1754),
      Ue = Pe(1605),
      Ke = Pe(3670),
      ke = Pe(1456);
    const ie = {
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

    function de(ee) {
      let {
        platform: Me
      } = ee;
      const Pe = "youtube" === Me;
      return (0, ke.jsxs)("span", {
        className: fe()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Pe
        }),
        children: [Pe && (0, ke.jsx)(Ke.e, {
          variant: "white"
        }), !Pe && (0, ke.jsx)(Qe.c, {
          name: ie[Me].icon,
          kit: "brands"
        })]
      })
    }

    function me(ee) {
      let {
        platform: Me,
        link: Pe,
        editable: Be,
        userContext: fe,
        onLinksUpdated: Ke
      } = ee;
      const {
        t: me
      } = (0, Ne.A)(), Oe = ie[Me];
      if (!Pe && !Be) return null;

      function Re() {
        var ee;
        if (!fe || !Ke) return;
        Ue.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Oe.name
            }
          },
          prefixText: Ee.q[Me],
          placeholderText: "playBloxd",
          initialValue: null !== (ee = null === Pe || void 0 === Pe ? void 0 : Pe.handle) && void 0 !== ee ? ee : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Pe ? "general:remove" : void 0
        }).getResult().then((async ee => {
          if ("notificationTornDown" !== ee && null !== ee) try {
            "submit" === ee.type ? await ge.e.setSocialLink(fe, Me, ee.value) : await ge.e.clearSocialLink(fe, Me), Ke()
          } catch (Pe) {
            console.error("Failed to update social link", Pe), Ue.NotificationProvider.showAlertPopup({
              title: Pe.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Pe) {
        const ee = `@${Pe.handle}`;
        return (0, ke.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: Oe.color
          },
          href: Pe.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, ke.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, ke.jsx)(de, {
              platform: Me
            }), (0, ke.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, ke.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: ee
              })
            })]
          }), Be && (0, ke.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Fe.ab)({
              stopPropagation: !0
            }),
            onClick: ee => {
              ee.stopPropagation(), ee.preventDefault(), Re()
            },
            children: (0, ke.jsx)(Qe.c, {
              name: "pen-to-square"
            })
          }), !Be && (0, ke.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, ke.jsx)(Qe.c, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, ke.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: Oe.color
        },
        ...(0, Fe.ab)(),
        onClick: () => {
          Re()
        },
        children: [(0, ke.jsx)(de, {
          platform: Me
        }), (0, ke.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, ke.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Oe.name
          }), (0, ke.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: me("homePage:profileSocialLinkAdd")
          })]
        }), (0, ke.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, ke.jsx)(Qe.c, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Oe(ee) {
      let {
        socialLinks: Me,
        editable: Pe = !1,
        userContext: Be,
        onLinksUpdated: fe
      } = ee;
      if (!Pe && 0 === Me.length) return null;
      const Ne = new Map(Me.map((ee => [ee.platform, ee]))),
        Qe = Pe ? Ee.o : Me.map((ee => ee.platform));
      return (0, ke.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, ke.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Qe.map((ee => (0, ke.jsx)(me, {
            platform: ee,
            link: Ne.get(ee),
            editable: Pe,
            userContext: Be,
            onLinksUpdated: fe
          }, ee)))
        })
      })
    }
  },
  36159: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(1456);

    function Ne(ee) {
      let {
        owned: Me,
        total: Pe
      } = ee;
      return Pe <= 1 ? null : (0, Ee.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: Pe
        }, ((ee, Pe) => (0, Ee.jsx)("span", {
          className: fe()("TierPip", {
            Filled: Pe < Me
          })
        }, Pe)))
      })
    }
  },
  36210: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee
    });
    var Be = Pe(59),
      fe = Pe(4887);

    function Ee() {
      const [ee, Me] = (0, Be.useState)(!1);
      return (0, Be.useLayoutEffect)((() => {
        let ee = !0;
        return (0, fe.e)().then((() => {
          ee && Me(!0)
        })), () => {
          ee = !1
        }
      }), []), ee
    }
  },
  36237: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne
    });
    var Be = Pe(2269),
      fe = Pe(1754);
    const Ee = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(ee, Me) {
        ee !== this.userContext && this.sendHeld(), this.userContext = ee;
        for (const [Be, fe] of Me) this.pending.set(Be, fe);
        if (null !== this.timer) return;
        const Pe = this.lastSentAt + 1100 - Date.now();
        Pe <= 0 ? this.send(ee) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Pe), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ee) {
        const Me = Array.from(this.pending, (ee => {
          let [Me, Pe] = ee;
          return {
            lE: Me,
            GE: Pe
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), fe.e.updateCosmetics(ee, Me).catch((ee => {
          console.error("Failed to update cosmetics", ee)
        }))
      }
    };

    function Ne(ee, Me) {
      for (const [Pe, Be] of Me) ee.setPlayerCosmetics(Pe, Be);
      if (null === Be.gameBridge.latest("connectedGame").websocketUrl) Ee.save(ee, Me);
      else
        for (const [Pe, fe] of Me) Be.gameBridge.send("updateMyCosmetic", {
          lE: Pe,
          GE: fe
        })
    }
  },
  36239: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ke,
      f: () => de,
      j: () => Ue,
      m: () => Re,
      o: () => ge,
      q: () => Ke,
      t: () => me,
      x: () => ie
    });
    var Be = Pe(3239),
      fe = Pe(1814),
      Ee = Pe(3248),
      Ne = Pe(1820),
      Qe = Pe(36244),
      Fe = Pe(1408);

    function ge(ee, Me, Pe) {
      return !(0, Be.q)(ee, Me) && !(0, Be.A)(ee, Me, Pe)
    }

    function Ue(ee, Me, Pe, Be) {
      return Object.entries(ee).filter((ee => {
        let [fe, Ee] = ee;
        return Me[fe] !== Ee && !ge(fe, Ee, Pe) && !Be(fe, Ee)
      }))
    }

    function Ke(ee, Me) {
      return !(0, Be.x)(ee, Me)
    }

    function ke(ee) {
      return Object.entries(ee).filter((ee => {
        let [Me, Pe] = ee;
        return !(0, Be.q)(Me, Pe)
      }))
    }

    function ie(ee, Me) {
      return Ke(ee, Me) && ke(ee).some((ee => {
        let [Pe, fe] = ee;
        return (0, Be.A)(Pe, fe, Me)
      }))
    }

    function de(ee) {
      return fe.n.find((Me => (0, fe.h)(Me) === ee))
    }

    function me(ee, Me) {
      return fe.p.includes(ee) && null === (0, Be.k)(ee, Me)
    }

    function Oe(ee, Me, Pe) {
      var fe;
      if (!ge(ee, Me, Pe)) return null;
      const Ne = (0, Ee.p)(ee, Me).cosmeticPack;
      return me(Ne, Pe) ? Ne : null !== (fe = (0, Be.d)(ee, Me).find((ee => me(ee, Pe)))) && void 0 !== fe ? fe : null
    }

    function Re(ee, Me, Pe) {
      const Ee = function(ee, Me) {
          for (const [fe, Ee] of Object.entries(Ne.e)) {
            var Pe;
            if (!(0, Qe.i)(Ee.cosmetics, ee) || !Ke(Ee.cosmetics, Me)) continue;
            const Ne = null !== (Pe = de(fe)) && void 0 !== Pe ? Pe : Ee.cosmeticPack;
            if (Object.entries(Ee.cosmetics).every((ee => {
                let [Pe, fe] = ee;
                return !ge(Pe, fe, Me) || (0, Be.c)(Ne, Pe, fe)
              })) && me(Ne, Me)) return Ne
          }
          return null
        }(Me, Pe),
        Ue = null === Ee ? [] : [{
          kind: "characters",
          pack: Ee
        }],
        ke = "characters" === ee ? Fe.u : [ee, ...Fe.u.filter((Me => Me !== ee))];
      for (const Ne of ke) {
        const ee = Me[Ne];
        if (void 0 === ee || null !== Ee && (0, Be.c)(Ee, Ne, ee)) continue;
        const Qe = Oe(Ne, ee, Pe);
        if (null === Qe) continue;
        const Fe = void 0 === (0, fe.h)(Qe) ? -1 : Ue.findIndex((ee => ee.pack === Qe)); - 1 === Fe ? Ue.push({
          kind: Ne,
          pack: Qe
        }) : Ue[Fe] = {
          kind: "characters",
          pack: Qe
        }
      }
      return Ue
    }
  },
  36065: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => me,
      e: () => de
    });
    Pe(36068);
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(59),
      Ne = Pe(36060);

    function Qe(ee, Me) {
      return Math.max(1, Math.round(ee * Me))
    }

    function Fe(ee, Me) {
      const Pe = Me * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        Be = function(ee, Me) {
          if (ee.lines) return Qe(ee.lineThickness, Me) % 2;
          if (ee.dot) return Qe(ee.dotSize, Me) % 2;
          return ge(ee, Me) % 2
        }(ee, Me),
        fe = Ue(ee.lineThickness * Pe, Be),
        Ee = Qe(ee.lineLength, Pe),
        Ne = Math.round(ee.gap * Pe),
        Fe = ee.outline > 0 ? Qe(ee.outline, Pe) : 0,
        ke = [];
      if (ee.lines && (ke.push({
          x: fe + Ne,
          y: 0,
          w: Ee,
          h: fe,
          arm: "right"
        }), ke.push({
          x: -Ne - Ee,
          y: 0,
          w: Ee,
          h: fe,
          arm: "left"
        }), ke.push({
          x: 0,
          y: fe + Ne,
          w: fe,
          h: Ee,
          arm: "down"
        }), ee.tStyle || ke.push({
          x: 0,
          y: -Ne - Ee,
          w: fe,
          h: Ee,
          arm: "up"
        }), 0 === Ne && ke.push({
          x: 0,
          y: 0,
          w: fe,
          h: fe
        })), ee.dot) {
        const Me = Ue(ee.dotSize * Pe, Be),
          Ee = ee.lines && 0 === Ne && ee.dotSize > ee.lineThickness ? Math.max(Me, fe + 2) : Me,
          Qe = (fe - Ee) / 2;
        ke.push({
          x: Qe,
          y: Qe,
          w: Ee,
          h: Ee
        })
      }
      const ie = ke.map((ee => ({
        ...ee,
        x: ee.x - Fe,
        y: ee.y - Fe,
        w: ee.w + 2 * Fe,
        h: ee.h + 2 * Fe
      })));
      let de = null,
        me = null;
      if (ee.circle) {
        const Me = Qe(ee.circleThickness, Pe),
          Ee = function(ee, Me) {
            return ee + (ee % 2 === Me ? 0 : 1)
          }(ge(ee, Pe), Be),
          Ne = (fe - Ee) / 2;
        de = Ke(Ne, Ee, Me), Fe > 0 && (me = Ke(Ne - Fe, Ee + 2 * Fe, Me + 2 * Fe))
      }
      return {
        cell: fe,
        fills: ke,
        outlines: Fe > 0 ? ie : [],
        ring: de,
        ringOutline: me
      }
    }

    function ge(ee, Me) {
      return Math.round(ee.circleRadius * Me * 2 + Qe(ee.circleThickness, Me))
    }

    function Ue(ee, Me) {
      return Math.max(2 - Me, 2 * Math.round((ee - Me) / 2) + Me)
    }

    function Ke(ee, Me, Pe) {
      const Be = 2 * Pe >= Me - 1;
      return {
        x: ee,
        y: ee,
        size: Me,
        border: Math.min(Pe, Math.floor(Me / 2)),
        filled: Be
      }
    }
    var ke = Pe(1456);
    const ie = 1.4;

    function de(ee, Me) {
      return ee && Me ? `scale(${ie})` : "scale(1)"
    }

    function me(ee) {
      return "classic" === ee.settings.style ? (0, ke.jsx)(ue, {
        ...ee
      }) : (0, ke.jsx)(ve, {
        ...ee
      })
    }
    const Oe = .125;

    function Re(ee, Me) {
      const Pe = {};
      if (ee.color !== Ne.g.color && (Pe.color = (0, Ne.l)(ee.color)), ee.opacity !== Ne.g.opacity && (Pe.opacity = ee.opacity / 100), ee.outline !== Ne.g.outline || ee.outlineColor !== Ne.g.outlineColor) {
        const Me = ee.outline,
          Be = (0, Ne.l)(ee.outlineColor);
        Pe.textShadow = Me > 0 ? `-${Me}px 0 ${Be}, 0 ${Me}px ${Be}, ${Me}px 0 ${Be}, 0 -${Me}px ${Be}` : "none"
      }
      if (ee.size !== Ne.g.size) {
        const Be = ee.size / 100;
        Pe.fontSize = Me ? `calc(max(1.3rem, 18px) * ${Be})` : `calc(1.3rem * ${Be})`, Pe.marginTop = `-${Oe}em`, Pe.transformOrigin = `50% calc(50% + ${Oe}em)`
      }
      return Pe
    }

    function ue(ee) {
      let {
        settings: Me,
        touch: Pe,
        inPreview: Be,
        inEditor: Ee,
        pressed: Ne = !1,
        pressRef: Qe
      } = ee;
      return (0, ke.jsx)("div", {
        className: fe()("Crosshair", {
          Touch: Pe,
          CrosshairInPreview: Be,
          CrosshairInEditor: Ee || Be
        }),
        ref: Qe,
        style: {
          transform: de(Ne, Me.growOnClick),
          ...Re(Me, Pe)
        },
        children: "+"
      })
    }

    function Ze(ee, Me) {
      return ee / Me + "px"
    }

    function Se(ee, Me, Pe, Be) {
      return {
        ...De(ee, Me, Pe),
        width: Ze(ee.w, Pe),
        height: Ze(ee.h, Pe),
        background: Be
      }
    }

    function re(ee, Me, Pe) {
      return {
        left: Ze(ee.x, Me),
        top: Ze(ee.y, Me),
        width: Ze(ee.size, Me),
        height: Ze(ee.size, Me),
        borderWidth: Ze(ee.border, Me),
        borderColor: Pe,
        background: ee.filled ? Pe : void 0
      }
    }
    const Ie = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function De(ee, Me, Pe) {
      const [Be, fe] = ee.arm ? Ie[ee.arm] : [0, 0], Ee = Math.round(Me * Pe);
      return {
        left: Ze(ee.x + Be * Ee, Pe),
        top: Ze(ee.y + fe * Ee, Pe)
      }
    }

    function be(ee) {
      return ee.arm ? {
        "data-arm": ee.arm,
        "data-x": ee.x,
        "data-y": ee.y
      } : {}
    }

    function ve(ee) {
      let {
        settings: Me,
        inPreview: Pe,
        inEditor: Be,
        pressed: Qe = !1,
        spread: ge,
        spreadRef: Ue
      } = ee;
      const Ke = (0, Ee.useRef)(null),
        {
          box: de,
          dpr: me
        } = function(ee) {
          const [Me, Pe] = (0, Ee.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Ee.useLayoutEffect)((() => {
            const Me = ee.current;
            if (!Me) return;
            const Be = () => {
              const ee = Me.getBoundingClientRect(),
                Be = window.devicePixelRatio || 1;
              Pe((Me => Me.dpr === Be && Me.box.left === ee.left && Me.box.top === ee.top && Me.box.width === ee.width && Me.box.height === ee.height ? Me : {
                box: {
                  left: ee.left,
                  top: ee.top,
                  width: ee.width,
                  height: ee.height
                },
                dpr: Be
              }))
            };
            Be();
            const fe = new ResizeObserver(Be);
            return fe.observe(Me), window.addEventListener("resize", Be), window.addEventListener("scroll", Be, !0), () => {
              fe.disconnect(), window.removeEventListener("resize", Be), window.removeEventListener("scroll", Be, !0)
            }
          }), [ee]), Me
        }(Ke),
        Oe = (0, Ee.useRef)(me);
      Oe.current = me;
      const Re = Fe(Me, me, Qe && Me.growOnClick ? ie : 1),
        ue = function(ee, Me, Pe) {
          const Be = Math.round((ee.left + ee.width / 2) * Pe - Me / 2),
            fe = Math.round((ee.top + ee.height / 2) * Pe - Me / 2);
          return {
            x: Be / Pe - ee.left,
            y: fe / Pe - ee.top
          }
        }(de, Re.cell, me),
        Ze = (0, Ne.l)(Me.color),
        Ie = (0, Ne.l)(Me.outlineColor),
        ve = (0, Ee.useRef)(0);
      (0, Ee.useLayoutEffect)((() => {
        if (Ue) return Ue.current = ee => {
          var Me;
          ve.current = ee, null === (Me = Ke.current) || void 0 === Me || Me.querySelectorAll("[data-arm]").forEach((Me => {
            Object.assign(Me.style, De(function(ee) {
              return {
                x: Number(ee.dataset.x),
                y: Number(ee.dataset.y),
                arm: ee.dataset.arm
              }
            }(Me), ee, Oe.current))
          }))
        }, () => {
          Ue.current = null
        }
      }), [Ue]);
      const ne = null !== ge && void 0 !== ge ? ge : ve.current;
      return (0, ke.jsx)("div", {
        ref: Ke,
        className: fe()("CrosshairShapes", {
          CrosshairInPreview: Pe,
          CrosshairInEditor: Be || Pe,
          CrosshairSpreads: void 0 !== Ue
        }),
        children: (0, ke.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: ue.x,
            top: ue.y,
            opacity: Me.opacity / 100
          },
          children: (0, ke.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [Re.ringOutline && (0, ke.jsx)("div", {
              className: "CrosshairRing",
              style: re(Re.ringOutline, me, Ie)
            }), Re.outlines.map(((ee, Me) => (0, ke.jsx)("div", {
              className: "CrosshairPart",
              ...be(ee),
              style: Se(ee, ne, me, Ie)
            }, `o${Me}`))), Re.ring && (0, ke.jsx)("div", {
              className: "CrosshairRing",
              style: re(Re.ring, me, Ze)
            }), Re.fills.map(((ee, Me) => (0, ke.jsx)("div", {
              className: "CrosshairPart",
              ...be(ee),
              style: Se(ee, ne, me, Ze)
            }, `f${Me}`)))]
          })
        })
      })
    }
  },
  36073: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ue,
      f: () => Oe,
      i: () => me
    });
    var Be = Pe(36060);
    const fe = "XH1-",
      Ee = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      Ne = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      Qe = ["color", "outlineColor"],
      Fe = 1 + 3 * Qe.length + Ne.length + 1,
      ge = Math.ceil(8 * Fe / Math.log2(62)),
      Ue = fe.length + ge;

    function Ke(ee) {
      let Me = 90;
      for (const Pe of ee) Me = 31 * Me + Pe & 255;
      return Me
    }
    const ke = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      ie = BigInt(ke.length);

    function de(ee, Me) {
      let Pe = 0n;
      for (const fe of ee) {
        const ee = ke.indexOf(fe);
        if (ee < 0) return null;
        Pe = Pe * ie + BigInt(ee)
      }
      if (Pe >> BigInt(8 * Me) !== 0n) return null;
      const Be = [];
      for (let fe = 0; fe < Me; fe++) Be.unshift(Number(0xffn & Pe)), Pe >>= 8n;
      return Be
    }

    function me(ee) {
      let Me = "shapes" === ee.style ? 1 : 0;
      Ee.forEach(((Pe, Be) => {
        ee[Pe] && (Me |= 1 << Be + 1)
      }));
      const Pe = [Me];
      for (const fe of Qe) {
        const Me = (0, Be.h)(fe, ee[fe]);
        Pe.push(Me >> 16 & 255, Me >> 8 & 255, 255 & Me)
      }
      for (const fe of Ne) {
        const {
          min: Me,
          step: Ee
        } = Be.c[fe];
        Pe.push(Math.round(((0, Be.h)(fe, ee[fe]) - Me) / Ee))
      }
      return Pe.push(Ke(Pe)), fe + function(ee, Me) {
        let Pe = 0n;
        for (const fe of ee) Pe = Pe << 8n | BigInt(fe);
        let Be = "";
        for (let fe = 0; fe < Me; fe++) Be = ke[Number(Pe % ie)] + Be, Pe /= ie;
        return Be
      }(Pe, ge)
    }

    function Oe(ee) {
      for (const Me of ee.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${ge}})`, "gi"))) {
        const ee = Re(de(Me[1], Fe));
        if (ee) return ee
      }
      return null
    }

    function Re(ee) {
      if (!ee || ee.length !== Fe || Ke(ee.slice(0, -1)) !== ee[ee.length - 1]) return null;
      const Me = ee[0],
        Pe = {
          ...Be.g,
          style: 1 & Me ? "shapes" : "classic"
        };
      Ee.forEach(((ee, Be) => {
        Pe[ee] = 0 !== (Me & 1 << Be + 1)
      }));
      let fe = 1;
      for (const Be of Qe) Pe[Be] = ee[fe] << 16 | ee[fe + 1] << 8 | ee[fe + 2], fe += 3;
      for (const Ee of Ne) {
        const {
          min: Me,
          step: Ne
        } = Be.c[Ee];
        Pe[Ee] = (0, Be.h)(Ee, Me + ee[fe] * Ne), fe++
      }
      return Pe
    }
  },
  36060: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Be,
      g: () => fe,
      h: () => Ee,
      l: () => ge,
      n: () => Fe,
      o: () => Ue,
      s: () => Qe,
      t: () => Ne
    });
    const Be = {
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
      fe = Object.freeze({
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

    function Ee(ee, Me) {
      var Pe;
      const {
        min: Ee,
        max: Ne,
        step: Qe
      } = Be[ee];
      if (!Number.isFinite(Me)) return fe[ee];
      const Fe = (null !== (Pe = String(Qe).split(".")[1]) && void 0 !== Pe ? Pe : "").length,
        ge = Number((Math.round(Me / Qe) * Qe).toFixed(Fe));
      return Math.min(Ne, Math.max(Ee, ge))
    }

    function Ne(ee, Me, Pe) {
      const Be = "number" === typeof Pe ? Ee(Me, Pe) : Pe;
      return {
        ...ee,
        [Me]: Be
      }
    }

    function Qe(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(fe).every((Be => Pe.includes(Be) || ee[Be] === Me[Be]))
    }

    function Fe(ee) {
      return Qe(ee, fe)
    }

    function ge(ee) {
      return `#${ee.toString(16).padStart(6,"0")}`
    }

    function Ue(ee) {
      const Me = /^#?([0-9a-f]{6})$/i.exec(ee.trim());
      return Me ? parseInt(Me[1], 16) : null
    }
  },
  36078: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ke,
      f: () => ke
    });
    var Be = Pe(59),
      fe = Pe(36),
      Ee = Pe(36073),
      Ne = Pe(36060);
    const Qe = "crosshairCode";
    let Fe = null;
    const ge = new Set;

    function Ue() {
      if (null === Fe) {
        var ee;
        const Me = fe.k.getItem(Qe);
        Fe = null !== (ee = "string" === typeof Me ? (0, Ee.f)(Me) : null) && void 0 !== ee ? ee : Ne.g
      }
      return Fe
    }

    function Ke(ee) {
      Fe = ee, (0, Ne.n)(ee) ? fe.k.removeItem(Qe) : fe.k.setItem(Qe, (0, Ee.i)(ee));
      for (const Me of ge) Me()
    }

    function ke() {
      const [ee, Me] = (0, Be.useState)(Ue);
      return (0, Be.useEffect)((() => {
        const ee = () => {
          Me(Ue())
        };
        return ee(), Pe = ee, ge.add(Pe), () => {
          ge.delete(Pe)
        };
        var Pe
      }), []), ee
    }
  },
  36164: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      h: () => Ne,
      i: () => Ee
    });
    var Be = Pe(59);
    const fe = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(ee) {
        var Me;
        return null !== (Me = this.inFlight.get(ee)) && void 0 !== Me ? Me : 0
      }
      setInFlight(ee, Me) {
        this.getInFlight(ee) !== Me && (this.inFlight.set(ee, Me), this.notify())
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      getLanding(ee) {
        var Me, Pe;
        return null !== (Me = null === (Pe = this.landings.get(ee)) || void 0 === Pe ? void 0 : Pe.at(-1)) && void 0 !== Me ? Me : null
      }
      hasLanding(ee, Me) {
        var Pe, Be;
        return null !== (Pe = null === (Be = this.landings.get(ee)) || void 0 === Be ? void 0 : Be.includes(Me)) && void 0 !== Pe && Pe
      }
      addLanding(ee, Me) {
        var Pe;
        const Be = null !== (Pe = this.landings.get(ee)) && void 0 !== Pe ? Pe : [];
        return this.landings.set(ee, [...Be, Me]), this.notify(), () => {
          this.landings.set(ee, this.landings.get(ee).filter((ee => ee !== Me))), this.notify()
        }
      }
      notify() {
        for (const ee of this.listeners) ee()
      }
    };

    function Ee(ee, Me) {
      const [Pe, Ee] = (0, Be.useState)((() => fe.getInFlight(ee)));
      return (0, Be.useLayoutEffect)((() => {
        const Me = () => {
          Ee(fe.getInFlight(ee))
        };
        return Me(), fe.subscribe(Me)
      }), [ee]), Math.max(0, Me - Pe)
    }

    function Ne(ee, Me) {
      let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, Be.useLayoutEffect)((() => {
        if (Pe) return fe.addLanding(ee, Me.current)
      }), [ee, Me, Pe])
    }
  },
  36271: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ne,
      f: () => Ee
    });
    var Be = Pe(10410);
    let fe = {
      open: async () => {
        throw new Error(Be.b.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Ee(ee) {
      fe = ee
    }

    function Ne() {
      return fe
    }
  },
  10410: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne,
      c: () => ge,
      g: () => Ue,
      j: () => Fe
    });
    var Be = Pe(26);
    const fe = 1500,
      Ee = 1e3,
      Ne = {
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
      Qe = new Set(Object.values(Ne).filter((ee => "Error" === ee.type)).map((ee => ee.text)));

    function Fe(ee) {
      return ee instanceof Error && Qe.has(ee.message) ? ee.message : void 0
    }

    function ge(ee) {
      Be.i.cU("hideBottomMessage", ee.text)
    }

    function Ue(ee) {
      var Me;
      const Pe = null !== (Me = ee.timeoutMs) && void 0 !== Me ? Me : "Error" === ee.type ? fe : Ee;
      Be.i.cU("showBottomMessage", {
        message: ee.text,
        timeoutLength: Pe,
        type: ee.type
      })
    }
  },
  36055: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee,
      c: () => fe
    });
    var Be = Pe(24);

    function fe(ee, Me) {
      return ee && !Me
    }

    function Ee() {
      return fe(Be.d.get("isTouchScreen"), Be.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  5806: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne,
      e: () => Ee,
      f: () => fe
    });
    let Be = null;

    function fe(ee) {
      Be = ee
    }

    function Ee() {
      return Be
    }

    function Ne(ee) {
      return "bloxd" === ee.site && !ee.isMobileApp && !ee.isTouchScreen
    }
  },
  36023: (ee, Me, Pe) => {
    function Be(ee, Me) {
      return ee && !Me
    }
    Pe.d(Me, {
      c: () => Be
    })
  },
  36035: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee
    });
    var Be = Pe(1478);

    function fe() {
      var ee, Me;
      return null !== (ee = null === (Me = screen.orientation) || void 0 === Me ? void 0 : Me.type) && void 0 !== ee ? ee : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Ee = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && fe() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = fe(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, Be.ym)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const ee of this.resizers) ee()
          }
        }), 1e3)
      }
      heldSizer(ee) {
        let Me = !1;
        return () => {
          if (Me && this.isHeld()) return null;
          const Pe = ee();
          return Me ||= null !== Pe, Pe
        }
      }
      onRelease(ee) {
        return this.resizers.add(ee), () => {
          this.resizers.delete(ee)
        }
      }
    }
  },
  35986: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => ue,
      d: () => ge,
      g: () => me,
      h: () => de
    });
    var Be = Pe(177),
      fe = Pe(1433),
      Ee = Pe(1363),
      Ne = Pe(1276),
      Qe = Pe(2025);
    const Fe = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function ge(ee) {
      return Fe[ee]
    }

    function Ue(ee) {
      return (0, Qe.b)(ee) ? "outdated" : ee instanceof Be.e ? 429 === ee.httpCode ? "busy" : "server" : "offline"
    }

    function Ke(ee, Me, Pe) {
      return (0, Ne.postJsonWithMetricsCookiesAndJsonResponse)(`${Ee.clientSideServerUrls.indexUrl}${Me}`, Pe, {
        retries: 3
      }, ee.getMetricsCookies()).catch((ee => (console.error("Bad response from the server when trying to change name:", Me, ee), {
        outcome: "failed",
        failure: Ue(ee)
      })))
    }

    function ke(ee) {
      return "outcome" in ee && "failed" === ee.outcome
    }

    function ie(ee) {
      return console.error("Error when trying to get with new name from DB", ee), {
        outcome: "refused",
        message: ee
      }
    }
    async function de(ee) {
      const Me = await Ke(ee, "/index/name/random", {});
      return ke(Me) ? Me : "err" in Me ? ie(Me.err) : (ee.setPlayerName(Me.name), {
        outcome: "changed",
        name: Me.name
      })
    }
    async function me(ee, Me) {
      const Pe = await Ke(ee, "/index/name/update", {
        name: Me
      });
      return ke(Pe) ? Pe : "err" in Pe ? ie(Pe.err) : Pe.nameExists ? {
        outcome: "taken"
      } : (ee.setPlayerName(Me), {
        outcome: "changed",
        name: Me
      })
    }

    function Oe(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Be = 1 === Me ? 1 : 10 ** (Me - 1),
        Ee = String(Be + Math.floor(Pe() * (10 ** Me - Be)));
      return `${ee.slice(0,fe.f-Me)}${Ee}`
    }
    const Re = [1, 2, 3, 4];
    async function ue(ee, Me) {
      const Pe = await me(ee, Me);
      if ("taken" !== Pe.outcome) return Pe;
      for (const Be of Re) {
        const Pe = Oe(Me, Be),
          fe = await me(ee, Pe);
        if ("taken" !== fe.outcome) return fe
      }
      return {
        outcome: "taken"
      }
    }
  },
  36044: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe,
      e: () => Fe
    });
    var Be = Pe(24);
    const fe = 24,
      Ee = "farNametags",
      Ne = 1e5;

    function Qe() {
      var ee;
      return null === (ee = Be.d.get("showDistantNametags")) || void 0 === ee || ee
    }

    function Fe() {
      var ee;
      return null !== (ee = function() {
        const ee = new URLSearchParams(window.location.search).get(Ee),
          Me = null === ee || "" === ee ? NaN : Number(ee);
        return Number.isFinite(Me) && Me >= 0 ? Math.min(Me, Ne) : null
      }()) && void 0 !== ee ? ee : Qe() ? 0 : fe
    }
  },
  36176: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Be,
      g: () => Ke,
      h: () => Ue
    });
    const Be = .01,
      fe = .08,
      Ee = .01,
      Ne = 5,
      Qe = 100,
      Fe = 40,
      ge = 800;

    function Ue(ee, Me, Pe) {
      return {
        ...ee,
        alpha: ee.alpha - Me * Be,
        beta: Math.min(Math.PI - Ee, Math.max(Ee, ee.beta - Pe * Be))
      }
    }

    function Ke(ee) {
      const {
        canvas: Me
      } = ee;
      let Pe = null;
      const Be = ee => {
          var Be;
          Pe = {
            pointer: ee.pointerId,
            x: ee.clientX,
            y: ee.clientY
          }, null === (Be = Me.setPointerCapture) || void 0 === Be || Be.call(Me, ee.pointerId)
        },
        Ee = Me => {
          var Be;
          const fe = ee.orbit;
          if ((null === (Be = Pe) || void 0 === Be ? void 0 : Be.pointer) !== Me.pointerId || null === fe) return;
          const Ee = Me.clientX - Pe.x,
            Ne = Me.clientY - Pe.y;
          Pe = {
            ...Pe,
            x: Me.clientX,
            y: Me.clientY
          }, ee.setOrbit({
            ...Ue(fe, Ee, Ne),
            radius: fe.radius
          })
        },
        Ke = ee => {
          var Me;
          (null === (Me = Pe) || void 0 === Me ? void 0 : Me.pointer) === ee.pointerId && (Pe = null)
        },
        ke = Me => {
          const Pe = ee.orbit;
          if (null === Pe) return;
          Me.preventDefault();
          const Be = Me.deltaY * (Me.deltaMode === WheelEvent.DOM_DELTA_LINE ? Fe : Me.deltaMode === WheelEvent.DOM_DELTA_PAGE ? ge : 1),
            Ee = Math.min(Qe, Math.max(Ne, Pe.radius + Be * fe));
          ee.setOrbit({
            ...Pe,
            radius: Ee
          })
        };
      return Me.style.touchAction = "none", Me.addEventListener("pointerdown", Be), Me.addEventListener("pointermove", Ee), Me.addEventListener("pointerup", Ke), Me.addEventListener("pointercancel", Ke), Me.addEventListener("wheel", ke, {
        passive: !1
      }), () => {
        Me.removeEventListener("pointerdown", Be), Me.removeEventListener("pointermove", Ee), Me.removeEventListener("pointerup", Ke), Me.removeEventListener("pointercancel", Ke), Me.removeEventListener("wheel", ke)
      }
    }
  },
  36053: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ge,
      g: () => Ke,
      j: () => Ue
    });
    var Be = Pe(270),
      fe = Pe(105),
      Ee = Pe(143),
      Ne = Pe(137),
      Qe = Pe(683);
    const Fe = new Set(["mali_bifrost"]);

    function ge() {
      if (Qe.f) return;
      const ee = (0, fe.pageOperatingSystem)();
      if ("android" !== ee && "windows" !== ee || (0, Qe.e)("webgl_default")) return;
      if ("windows" === ee) return ee => "qualcomm" === (0, fe.normaliseGpuVendor)((0, Ne.e)(ee).vendor);
      const Me = (0, Ee.s)(),
        Pe = null === Me ? (0, Be.m)() : (0, Be.e)(Me.vendor, Me.renderer);
      return null !== Pe && Fe.has(Pe) ? ee => (0, Be.j)((0, Ne.e)(ee).vendor, Pe) : void 0
    }

    function Ue(ee, Me) {
      return ee ? () => !0 : Me()
    }
    async function Ke(ee) {
      try {
        const Me = Ue(ee, ge),
          Pe = navigator.gpu;
        if (void 0 === Me || void 0 === Pe) return !1;
        const Be = await (0, Ne.p)(Pe, {
          seed: !1,
          compatibility: Me
        });
        return "string" !== typeof Be && Be.compatibility && !(0, Ne.k)(Be.adapter)
      } catch (Me) {
        return console.error("WebGPU compatibility-mode adapter request failed.", Me), !1
      }
    }
  },
  36171: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => fe,
      e: () => Ne
    });
    const Be = [{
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

    function fe(ee) {
      let Me, Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ee) {
        if (!Number.isFinite(ee)) return "0";
        if (Math.abs(ee) < 100) {
          const Me = ee < 0 ? "-" : "",
            Pe = Math.abs(ee);
          return Pe >= 10 ? `${Me}${Pe.toFixed(1).replace(/\.0$/,"")}` : `${Me}${Pe.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Me = BigInt(Math.floor(ee))
      } else Me = ee;
      const fe = Me < 0n ? -Me : Me,
        Ee = Me < 0n ? "-" : "",
        Ne = fe.toString();
      if (Ne.length <= Pe) return `${Ee}${Ne}`;
      const Qe = 3 * Math.floor((Ne.length - 1) / 3);
      if (Qe < 3) return `${Ee}${Ne}`;
      if (Qe > 3 * Be.length) {
        const ee = Ne[0],
          Me = Ne.slice(1, 3).replace(/0+$/, "");
        return `${Ee}${Me?`${ee}.${Me}`:ee}e${Ne.length-1}`
      }
      const {
        threshold: Fe,
        suffix: ge
      } = Be[Be.length - Qe / 3], Ue = fe / Fe, Ke = Number(1000n * (fe % Fe) / Fe), ke = Number(Ue) + Ke / 1e3;
      let ie;
      return ie = ke >= 100 ? Math.floor(ke).toString() : ke >= 10 ? ke.toFixed(1).replace(/\.0$/, "") : ke.toFixed(2).replace(/\.?0+$/, ""), `${Ee}${ie}${ge}`
    }
    const Ee = Be.map((ee => {
      let {
        threshold: Me,
        suffix: Pe
      } = ee;
      return {
        threshold: Number(Me),
        suffix: Pe
      }
    })).filter((ee => {
      let {
        threshold: Me
      } = ee;
      return Number.isFinite(Me)
    }));

    function Ne(ee) {
      const Me = Math.abs(ee),
        Pe = ee < 0 ? "-" : "";
      for (const {
          threshold: Be,
          suffix: fe
        }
        of Ee)
        if (Me >= Be) {
          const ee = Me / Be;
          if (ee >= 1e3) return `${Pe}${Me.toExponential(2).replace("e+","e")}`;
          let Ee;
          return Ee = ee >= 100 ? Math.floor(ee).toString() : ee >= 10 ? ee.toFixed(1).replace(/\.0$/, "") : ee.toFixed(2).replace(/\.?0+$/, ""), `${Pe}${Ee}${fe}`
        } return `${Pe}${Me}`
    }
  },
  36120: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ue,
      h: () => ke,
      j: () => Ke,
      n: () => Ne,
      r: () => ge,
      v: () => Fe
    });
    var Be = Pe(349);
    const fe = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      Ee = {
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

    function Ne(ee) {
      var Me;
      return null !== (Me = Ee[ee]) && void 0 !== Me ? Me : {
        translationKey: ""
      }
    }
    const Qe = {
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

    function Fe(ee) {
      return fe.includes(ee)
    }

    function ge(ee) {
      var Me;
      return !0 === (null === ee || void 0 === ee || null === (Me = ee.customAttributes) || void 0 === Me ? void 0 : Me.cannotEnchant)
    }

    function Ue(ee, Me) {
      const {
        max: Pe
      } = Qe[ee].at(-1);
      return Me <= Pe
    }

    function Ke(ee) {
      const Me = Math.sin(ee / 80),
        Pe = ee => {
          if (ee <= 0) return 0;
          if (ee > 1) return 1;
          let Me = 0;
          const Pe = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let Be = 0; Be < Pe.length; Be++) {
            Me += (Be % 2 === 0 ? 1 : -1) * Pe[Be] * Math.pow(ee, 2 + Be) / (2 + Be)
          }
          return 72 * Me
        },
        Be = .3 - .78 * Me,
        fe = .5 - .78 * Me,
        Ee = .6 - .7 * Me,
        Ne = .8 - .6 * Me;
      let Qe = Pe(Be),
        Fe = Pe(fe) - Qe,
        ge = Pe(Ee) - Fe - Qe,
        Ue = Pe(Ne) - ge - Fe - Qe;
      Be < .041 && (Fe /= 1 - Qe, ge /= 1 - Qe, Ue /= 1 - Qe, Qe = 0), fe < .041 && (Qe /= 1 - Fe, ge /= 1 - Fe, Ue /= 1 - Fe, Fe = 0), Ee < .041 && (Qe /= 1 - ge, Fe /= 1 - ge, Ue /= 1 - ge, ge = 0), Ne < .041 && (Qe /= 1 - Ue, Fe /= 1 - Ue, ge /= 1 - Ue, Ue = 0);
      return {
        commonProb: Qe,
        uncommonProb: Fe,
        rareProb: ge,
        epicProb: Ue,
        legendaryProb: 1 - (Ue + ge + Fe + Qe)
      }
    }

    function ke(ee, Me) {
      const {
        min: Pe,
        max: fe
      } = Qe[ee][Me], Ee = Be.b.sampleUniformIntDistribution(Pe, fe, "includeMax");
      return {
        ...Ke(Ee),
        level: Ee
      }
    }
  },
  36104: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be,
      i: () => fe,
      l: () => Qe,
      p: () => Ee,
      t: () => Ne
    });
    const Be = 4194304,
      fe = 16777216,
      Ee = 25,
      Ne = 4096,
      Qe = 8192
  },
  36096: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee,
      f: () => Fe,
      j: () => fe,
      n: () => Qe,
      r: () => Ne,
      v: () => Ue,
      w: () => ge,
      z: () => Ke
    });
    var Be = Pe(36104);
    const fe = "/v1/part",
      Ee = "/v1/finish",
      Ne = "/v1/release",
      Qe = "/v1/relay",
      Fe = Be.e,
      ge = 6e4,
      Ue = 15e3;

    function Ke(ee) {
      return Math.ceil(ee / 16384 * 1e3)
    }
  },
  36068: () => {},
  36221: () => {},
  14400: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAaUlEQVR4AWyOQQ6AIAwECwGNr/HkYzz4Hy9+WEkq01BDDCRDy3ZbGo9rU2c/V+1Bj9JOeW7RokaTBO0zpDxJXmYJKXjdohlwOqbWi4YaJFIgcYEIaGAT+JvHCDNQ8El9ziQz/BdzE00vAAAA//+cTXaSAAAABklEQVQDAHI9N5g1NM74AAAAAElFTkSuQmCC"
  },
  15509: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAGBJREFUGJVNjjEOxEAIA+dW22Rpk2+nSndPZFtMewU6FBdIjJHx536+ABARUl7XCbjvyV9mJqX7BtY6RkS0t9bRc0op5ZuaGTAqtPZCpfG+AqSs8FFlulh7s6j7rh9d9wclFjd0V4Z2HAAAAABJRU5ErkJggg=="
  },
  16996: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAbUlEQVR4nESOSwqAMAxEow0pive/gIcTBBdSsZh+NG20DlnkM8MLhnXuzHSnAwBaI8LIV2RXOiIkaGfMKfXGyByZparbyQZpGNUV/KaHGrWowZKVgSx8Qr8vzdXgAkYFCIn9mZP7E8pQ1Q9fzAMAAP//PTNTFgAAAAZJREFUAwAk1D9dXrbJngAAAABJRU5ErkJggg=="
  },
  17514: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAE1JREFUGJVNjsEOwDAIQp/GZv3/j+xx5zVbsh0wZFxEImCsc88RRwHsB5OaI8SA636hjwosNXSUWuRTphxp5iahHX+pozQs+Yt0rU1SPg0CIfgDMgomAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);