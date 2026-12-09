export const id = 102;
export const ids = [102, 254];
export const modules = {
  36952: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      EverythingMenu: () => hA
    });
    var le = je(69),
      Me = je(89),
      ae = je(1315),
      Re = je.n(ae),
      ne = je(1676),
      Ye = je(1412),
      re = je(2582),
      oe = je(1768),
      Ke = je(1329),
      ie = je(1515);

    function Ae(ee) {
      return !!ee.iconElement || !!ee.faIcon
    }

    function we(ee) {
      let {
        items: Qe,
        link: je,
        onClick: le,
        selectedItemId: Me,
        className: ae,
        padStartsOnTab: we = !0
      } = ee;
      const {
        t: fe
      } = (0, Ye.F)(), Ne = (0, Ke.l)(), Pe = [];
      for (const Re of Qe) {
        var me;
        const ee = Pe[Pe.length - 1];
        var pe;
        if (ee && ee.title === (null !== (me = Re.section) && void 0 !== me ? me : null)) ee.items.push(Re);
        else Pe.push({
          title: null !== (pe = Re.section) && void 0 !== pe ? pe : null,
          items: [Re]
        })
      }
      const ce = Ne && Qe.every(Ae);
      return (0, ie.jsxs)("div", {
        className: Re()("MenuSideBarBody", ae),
        "data-pad-tabs": "2",
        children: [Pe.map(((ee, Qe) => {
          var je;
          return (0, ie.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [ee.title && (0, ie.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: fe(ee.title)
            }), ee.items.map((ee => {
              var Qe;
              const je = Ae(ee);
              return (0, ie.jsxs)("div", {
                "data-pad-tab": !0,
                "data-pad-selected": Me === ee.id ? "true" : void 0,
                "data-pad-default-focus": we && Me === ee.id || void 0,
                className: Re()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: Me === ee.id
                }),
                onClick: () => {
                  le(ee.id)
                },
                children: [je && (0, ie.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (Qe = ee.iconElement) && void 0 !== Qe ? Qe : (0, ie.jsx)(ne.e, {
                    name: ee.faIcon
                  })
                }), (!Ne || !je) && (0, ie.jsx)("div", {
                  children: fe(ee.title)
                }), ee.redDot && (0, ie.jsx)(re.d, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, ee.id)
            }))]
          }, null !== (je = ee.title) && void 0 !== je ? je : Qe)
        })), je && (0, ie.jsxs)("div", {
          ...(0, oe.gb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": ce ? fe(je.title) : void 0,
          title: ce ? fe(je.title) : void 0,
          onClick: je.onClick,
          children: [(0, ie.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, ie.jsx)(ne.e, {
              name: je.faIcon
            })
          }), !ce && (0, ie.jsx)("div", {
            children: fe(je.title)
          }), !ce && (0, ie.jsx)(ne.e, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var fe = je(6210);

    function Ne(ee) {
      let {
        columnRef: Qe,
        shown: je = !0,
        ...Me
      } = ee;
      const ae = (0, le.useRef)(null),
        {
          before: Ye,
          after: re
        } = (0, fe.e)(ae, "y");
      return (0, le.useLayoutEffect)((() => {
        const ee = ae.current,
          Qe = ee.querySelector(".ActiveMenuSideBarBodyTab");
        if (!Qe || 0 === ee.clientHeight) return;
        const je = parseFloat(getComputedStyle(ee).scrollPaddingTop) || 0,
          le = ee.getBoundingClientRect(),
          Me = Qe.getBoundingClientRect();
        Me.top < le.top + je ? ee.scrollTop -= le.top + je - Me.top : Me.bottom > le.bottom - je && (ee.scrollTop += Me.bottom - (le.bottom - je))
      }), [Me.selectedItemId, je]), (0, ie.jsxs)("div", {
        ref: Qe,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, ie.jsx)("div", {
          ref: ae,
          className: Re()("MenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: Ye,
            MenuSidebarScrollMoreBelow: re
          }),
          children: (0, ie.jsx)(we, {
            ...Me
          })
        }), re && (0, ie.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, ie.jsx)(ne.e, {
            name: "angle-down"
          })
        })]
      })
    }
    var Pe = je(3622),
      me = je(1333),
      pe = je(3888),
      ce = je(4449),
      ve = je(117),
      Se = je(2379),
      he = je(3782),
      Ge = je(3789),
      Fe = je(2052),
      ge = je(1782),
      te = je(7046),
      Be = je(20),
      ze = je(36955);

    function Le(ee) {
      let {
        setApplySettingsCallback: Qe
      } = ee;
      const {
        clientEscMenuOptions: je
      } = (0, Be.n)(["clientEscMenuOptions"]), [Me, ae] = (0, le.useState)(!1), [Re, ne] = (0, le.useState)(!1), [Ye, re] = (0, le.useState)(6400), [Ke, Ae] = (0, le.useState)(3600), [we, fe] = (0, le.useState)(!1), [Ne, Pe] = (0, le.useState)(!1);

      function me(ee) {
        const Qe = "screenshot" === ee ? ne : ae;
        Qe(!0);
        const je = we ? "normals" : Ne ? "depth" : null;
        ze.devTools.downloadScene(ee, {
          width: Ye,
          height: Ke,
          colouring: je
        }).catch((ee => {
          console.error("Couldn't download the scene", ee)
        })).finally((() => {
          Qe(!1)
        }))
      }
      return (0, ie.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, ie.jsx)(te.d, {
          label: "Disable Ambient Occlusion",
          checked: je.disableAmbientOcclusion,
          onClick: ee => {
            Be.d.setClientEscMenuOptions({
              disableAmbientOcclusion: ee
            }), Qe((() => te.j))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), ze.devTools.supports("ambientLight") && (0, ie.jsx)(te.i, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: je.ambientLightIntensity,
          onChange: ee => {
            ze.devTools.setAmbientLightIntensity(ee).then((() => {
              Be.d.setClientEscMenuOptions({
                ambientLightIntensity: ee
              })
            })).catch((ee => {
              console.error("Couldn't set the ambient light", ee)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), ze.devTools.supports("weaponRaycasts") && (0, ie.jsx)(te.d, {
          label: "Show Weapon Raycasts",
          checked: je.showWeaponRaycasts,
          onClick: ee => {
            Be.d.setClientEscMenuOptions({
              showWeaponRaycasts: ee
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), ze.devTools.supports("sceneDownload") && (0, ie.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, ie.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, ie.jsx)(te.d, {
              label: "Apply normal-based coloring",
              checked: we,
              onClick: ee => {
                fe(ee), ee && Pe(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, ie.jsx)(te.d, {
              label: "Apply depth-based coloring",
              checked: Ne,
              onClick: ee => {
                Pe(ee), ee && fe(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, ie.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, ie.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, ie.jsx)(Fe.b, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (ee, Qe) => {
                  const je = parseInt(ee) || 6400;
                  re(je)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: Ye.toString()
              }), (0, ie.jsx)("span", {
                children: "X"
              }), (0, ie.jsx)(Fe.b, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (ee, Qe) => {
                  const je = parseInt(ee) || 3600;
                  Ae(je)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: Ke.toString()
              })]
            }), (0, ie.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, ie.jsxs)(oe.i, {
                onClick: () => {
                  me("screenshot")
                },
                disabled: Re,
                children: [Re && (0, ie.jsx)(ge.d, {}), "Download Screenshot"]
              }), (0, ie.jsxs)(oe.i, {
                onClick: () => {
                  me("glb")
                },
                disabled: Me,
                children: [Me && (0, ie.jsx)(ge.d, {}), "Download GLB"]
              })]
            })]
          }), (0, ie.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var Te = je(11284),
      Ue = je(799),
      qe = je(1336),
      Je = je(6345),
      We = je(36965),
      Ce = je(4357),
      ye = je(4370),
      Ie = je(1850),
      He = je(1491),
      se = je(762),
      be = je(2547),
      de = je(2661),
      ke = je(1837),
      Oe = je(450),
      Xe = je(693),
      xe = je(3793),
      Ee = je(2502);
    const Ve = "store:retiredRankEnds";

    function ue(ee) {
      let {
        until: Qe,
        className: je
      } = ee;
      const {
        t: le,
        selectedLanguage: Me
      } = (0, Ye.F)(), ae = new Date(Qe).toLocaleDateString((0, Ye.r)(Me.code, Ve), {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      return (0, ie.jsx)("span", {
        className: je,
        children: le(Ve, {
          date: ae
        })
      })
    }
    var Ze = je(713),
      De = je(4271),
      eQ = je(1638),
      QQ = je(4205),
      jQ = je(4550);

    function lQ(ee) {
      let {
        preview: Qe
      } = ee;
      const {
        t: je
      } = (0, Ye.F)(), le = (0, jQ.k)(Qe, "store:retiredRankRefundText");
      return (0, ie.jsx)(ie.Fragment, {
        children: je("store:retiredRankRefundText", {
          time: le,
          amount: Qe.premiumCurrency.toLocaleString()
        })
      })
    }

    function MQ(ee, Qe) {
      eQ.NotificationProvider.showAlertPopup({
        title: ee,
        textOpts: Qe,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function aQ(ee, Qe, je) {
      const le = Qe instanceof Ze.c ? Qe.errorMessageForUser : null;
      null === le && console.error(`Retired rank refund: ${ee} failed:`, Qe), MQ(null !== le && void 0 !== le ? le : je)
    }

    function RQ(ee) {
      let {
        className: Qe
      } = ee;
      const {
        t: je
      } = (0, Ye.F)(), [Me, ae] = (0, le.useState)(!1);
      return (0, ie.jsx)(oe.m, {
        className: Qe,
        loading: Me,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          ae(!0), async function() {
            let ee;
            try {
              ee = await (0, De.k)()
            } catch (Qe) {
              return void aQ("loading the preview", Qe, "store:rankCheckFailed")
            }
            if (!0 === await eQ.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, ie.jsx)(lQ, {
                  preview: ee
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const ee = await (0, De.q)();
              (await qe.userContextManager.getCurrentUserContext()).setRanks(ee.ranks), QQ.premiumCurrencyWalletStore.refresh(), MQ("store:retiredRankRefunded", {
                title: {
                  amount: ee.premiumCurrency.toLocaleString()
                }
              })
            } catch (Qe) {
              aQ("refunding", Qe, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            ae(!1)
          }))
        },
        children: je("store:retiredRankRefund")
      })
    }
    var nQ = je(4360),
      YQ = je(2474),
      rQ = je(4301),
      oQ = je(2485),
      KQ = je(1162),
      iQ = je(4296);
    const AQ = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function wQ(ee, Qe) {
      return null !== Qe && void 0 !== Qe ? Qe : rQ.q[ee]
    }

    function fQ(ee, Qe) {
      let {
        store: je,
        managementUrl: le
      } = ee;
      if (!(0, rQ.l)(je)) return null;
      return {
        store: je,
        url: je === Qe || !(0, oQ.b)(Qe) ? wQ(je, le) : null
      }
    }
    async function NQ() {
      try {
        return function(ee) {
          const Qe = new Map;
          for (const {
              store: je,
              status: le,
              autoRenewStatus: Me,
              managementUrl: ae
            }
            of Object.values(ee.subscriptions)) !(0, rQ.l)(je) || (0, rQ.o)(le) || "willNotRenew" === Me || Qe.has(je) || Qe.set(je, wQ(je, ae));
          return Array.from(Qe, (ee => {
            let [Qe, je] = ee;
            return {
              store: Qe,
              managementUrl: je
            }
          }))
        }(await (0, KQ.i)((0, iQ.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (ee) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", ee), null
      }
    }
    var PQ = je(4304),
      mQ = je(151),
      pQ = je(2647),
      cQ = je(1978),
      vQ = je(1474),
      SQ = je(4072),
      hQ = je(4315);

    function GQ(ee, Qe, je) {
      const le = Xe.i[(0, Xe.g)(Xe.i, Qe)],
        Me = void 0 === le ? void 0 : (0, mQ.c)(ee.entitlements, le.entitlementId);
      return void 0 === Me || null === Me.expiresAt || (0, rQ.h)(Me) <= je ? null : Me.willRenew && null === Me.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(Me.expiresAt, je)
      } : {
        renews: !1,
        at: (0, rQ.h)(Me)
      }
    }
    var FQ = je(4291);
    const gQ = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function tQ() {
      (0, pQ.g)({
        titleKey: "payments:logInToManageSubscription"
      })
    }
    async function BQ() {
      try {
        var ee;
        const {
          offering: Qe
        } = await (0, iQ.getBillingClient)().getOfferings((0, xe.i)(Xe.d.id).placementId);
        return null !== (ee = null === Qe || void 0 === Qe ? void 0 : Qe.packages.find(FQ.isPricedPackage)) && void 0 !== ee ? ee : null
      } catch (Qe) {
        return console.warn("Billing: loading the rank plan's price failed:", Qe), null
      }
    }

    function zQ(ee) {
      const {
        userContext: Qe
      } = (0, me.c)(), {
        superRankInfo: je
      } = Qe, Me = (0, YQ.usePurchasesAllowed)(), ae = (0, Oe.Hc)(je), Re = ee && Me && (ae || Qe.ranksMayChange), [ne, Ye] = (0, le.useState)(null), [re, oe] = (0, le.useState)(!1), [Ke, ie] = (0, le.useState)(!1), [Ae, we] = (0, le.useState)(null);
      (0, le.useEffect)((() => {
        if (!Re) return;
        let ee = !1;
        const je = () => {
          Promise.all([(0, iQ.getBillingClient)().getSubscriptions(), BQ()]).then((je => {
            let [le, Me] = je;
            ee || (Ye({
              for: Qe,
              answer: le,
              pkg: Me
            }), oe(!1))
          }), (Qe => {
            console.error("Billing: loading the player's subscriptions failed:", Qe), ee || oe(!0)
          }))
        };
        je();
        const le = cQ.c.addRefetchListener("billing", je);
        return () => {
          ee = !0, le()
        }
      }), [Re, Qe]);
      const fe = Re && ae && null !== ne && ne.for === Qe ? function(ee, Qe, je, le) {
        var Me;
        const {
          customerInfo: ae,
          actions: Re
        } = ee, ne = Xe.i[(0, Xe.g)(Xe.i, Qe)], Ye = void 0 === ne ? void 0 : (0, mQ.c)(ae.entitlements, ne.entitlementId), re = GQ(ae, Qe, le);
        if (void 0 === Ye || null === re) return null;
        const oe = Object.entries(ae.subscriptions).find((ee => {
          let [, Qe] = ee;
          return Qe.productId === Ye.productId && Qe.store === Ye.store && !(0, rQ.o)(Qe.status)
        }));
        if (void 0 === oe) return null;
        const [Ke, ie] = oe, Ae = (0, YQ.getBillingStore)(), we = (null === je || void 0 === je ? void 0 : je.productId) === ie.productId && ie.store === Ae;
        return {
          key: Ke,
          tierId: Qe,
          info: ie,
          actions: null !== (Me = (0, mQ.c)(Re, Ke)) && void 0 !== Me ? Me : gQ,
          date: re,
          pkg: we ? je : null,
          storePage: fQ(ie, Ae)
        }
      }(ne.answer, je.tier, ne.pkg, Date.now()) : null;

      function Ne() {
        return !(0, YQ.sessionActsForAccount)(Qe) && (tQ(), !0)
      }

      function Pe(ee) {
        ee instanceof PQ.e && "loginRequired" === ee.code ? tQ() : we(function(ee) {
          return ee instanceof PQ.e && "storeUnavailable" === ee.code ? (console.warn("Billing: the store didn't take a subscription change:", ee), "store:subscriptionStoreUnavailable") : ee instanceof PQ.e && "subscriptionActionUnavailable" === ee.code ? (console.warn("Billing: a subscription action billing no longer offers:", ee), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", ee), "store:subscriptionChangeFailed")
        }(ee))
      }
      return {
        subscription: fe,
        loadFailed: Re && ae && re,
        busy: Ke,
        errorKey: Ae,
        change: async function(ee, je) {
          if (null === fe || Ke || Ne()) return;
          if (void 0 !== je && !await je()) return;
          ie(!0), we(null);
          const le = (0, iQ.getBillingClient)();
          try {
            const je = await ("cancel" === ee ? le.cancelSubscription(fe.key) : le.resumeSubscription(fe.key));
            Ye({
              for: Qe,
              answer: je,
              pkg: fe.pkg
            }), (0, hQ.d)()
          } catch (Me) {
            Pe(Me)
          } finally {
            ie(!1)
          }
        },
        openManagePage: async function() {
          if (null === fe || Ke || Ne()) return;
          const ee = (0, Ue.isDiscordClient)() ? null : window.open("", "_blank");
          ie(!0), we(null);
          try {
            const Qe = await (0, iQ.getBillingClient)().subscriptionManagementUrl(fe.key, vQ.h.get().getCurrentLanguageCode());
            null === ee ? await (0, SQ.l)(Qe) : (ee.opener = null, ee.location.href = Qe)
          } catch (Qe) {
            null === ee || void 0 === ee || ee.close(), Pe(Qe)
          } finally {
            ie(!1)
          }
        }
      }
    }
    var LQ = je(4483);

    function TQ(ee, Qe) {
      return new Date(ee).toLocaleDateString(Qe, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function UQ(ee) {
      var Qe;
      let {
        showing: je,
        className: le
      } = ee;
      const {
        t: Me,
        selectedLanguage: ae
      } = (0, Ye.F)(), {
        subscription: re,
        loadFailed: Ke,
        busy: Ae,
        errorKey: we,
        change: fe,
        openManagePage: Ne
      } = zQ(je);
      if (Ke) return (0, ie.jsx)("div", {
        className: Re()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", le),
        children: Me("store:subscriptionLoadFailed")
      });
      if (null === re) return null;
      const {
        date: Pe,
        info: me,
        actions: pe,
        pkg: ce,
        storePage: ve
      } = re, Se = Pe.renews ? "store:renewsOn" : "store:endsOn", he = TQ(Pe.at, (0, Ye.r)(ae.code, Se)), Ge = Me((0, xe.i)(re.tierId).nameKey), Fe = null !== me.billingIssueDetectedAt, ge = null === ve ? null : Me("store:manageInStore", {
        store: AQ[ve.store]
      }), te = null !== (Qe = null === ve || void 0 === ve ? void 0 : ve.url) && void 0 !== Qe ? Qe : null;
      return (0, ie.jsxs)("div", {
        className: Re()("RankSubscriptionManage", le),
        children: [(0, ie.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [Me(Se, {
            date: he
          }), Pe.renews && null !== ce && (0, YQ.subscriptionsSold)() && (0, ie.jsxs)(ie.Fragment, {
            children: [" \xb7 ", Me("store:pricePerMonth", {
              price: (0, LQ.g)(ce)
            })]
          })]
        }), Fe && (0, ie.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, ie.jsx)(ne.e, {
            name: "triangle-exclamation"
          }), " ", Me("store:paymentFailing", {
            rank: Ge
          })]
        }), null !== ge && null === te && (0, ie.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: ge
        }), (0, ie.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== te && (0, ie.jsx)(oe.m, {
            onClick: () => {
              (0, SQ.l)(te).catch((() => {}))
            },
            children: ge
          }), pe.manage && (0, ie.jsx)(oe.m, {
            disabled: Ae,
            onClick: () => {
              Ne()
            },
            children: Me(Fe ? "store:updatePayment" : "payments:manageSubscription")
          }), pe.resume && (0, ie.jsx)(oe.i, {
            loading: Ae,
            onClick: () => {
              fe("resume")
            },
            children: Me("store:resumeSubscription")
          }), pe.cancel && (0, ie.jsx)(oe.T, {
            loading: Ae,
            onClick: () => {
              fe("cancel", (() => async function(ee, Qe, je) {
                const le = Date.now() >= ee.info.currentPeriodEnd;
                return !0 === await eQ.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: le ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: Qe
                    },
                    subtitle: {
                      rank: Qe,
                      date: je
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              }(re, Ge, TQ(me.currentPeriodEnd, (0, Ye.r)(ae.code, "store:cancelKeepsUntil")))))
            },
            children: Me("store:cancelSubscription")
          })]
        }), null !== we && (0, ie.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: Me(we)
        })]
      })
    }
    var qQ = je(2839),
      JQ = je(4244),
      WQ = je(4210);

    function CQ(ee) {
      const {
        t: Qe,
        selectedLanguage: je
      } = (0, Ye.F)(), {
        userContext: Me
      } = (0, me.c)(), {
        superRankInfo: ae
      } = Me, Re = (0, YQ.usePurchasesAllowed)(), ne = ee && ((0, Oe.Hc)(ae) || Me.ranksMayChange) && Re, {
        accountId: re,
        data: oe
      } = (0, WQ.h)(hQ.c, ne);
      if ((0, le.useEffect)((() => {
          if (ne) return hQ.c.watchAccount(), cQ.c.addRefetchListener("billing", ((ee, Qe) => {
            "reconnected" === ee ? hQ.c.refreshAfterReconnect(Qe) : hQ.c.refresh()
          }))
        }), [ne]), !ne || !(0, Oe.Hc)(ae) || null === oe || re !== Me.whamm) return null;
      const Ke = GQ(oe, ae.tier, Date.now());
      if (null === Ke) return null;
      const ie = Ke.renews ? "store:renewsOn" : "store:endsOn",
        Ae = (0, Ye.e)(je.code, ie, Ke.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        we = (0, YQ.getBillingStore)(),
        fe = null !== we && (0, rQ.l)(we) ? function(ee, Qe) {
          const je = Object.values(ee.subscriptions).find((ee => ee.store === Qe && !(0, rQ.o)(ee.status)));
          return void 0 === je ? null : wQ(Qe, je.managementUrl)
        }(oe, we) : null;
      return {
        text: Qe(ie, {
          date: Ae
        }),
        manageUrl: fe
      }
    }
    var yQ = je(4656),
      IQ = je(4696);

    function HQ(ee) {
      let {
        subscribable: Qe,
        days: je,
        price: Me,
        buying: ae,
        onBuyDays: Re
      } = ee;
      const {
        t: ne
      } = (0, Ye.F)(), [re, Ke] = (0, le.useState)(YQ.subscriptionsSold), Ae = Qe && re;
      return (0, ie.jsxs)(ie.Fragment, {
        children: [Qe && (0, ie.jsx)("div", {
          className: "AccountSettingsSuperRankSubscribe",
          children: (0, ie.jsx)(IQ.c, {
            onOfferedChange: Ke,
            source: "accountSettings"
          })
        }), Ae && (0, ie.jsx)(yQ.e, {
          days: je,
          price: Me,
          disabled: ae,
          onClick: Re
        }), !Ae && (0, ie.jsxs)(oe.t, {
          className: "AccountSettingsSuperRankProlong",
          loading: ae,
          onClick: Re,
          children: [(0, ie.jsx)(xe.e, {}), ne("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: je,
            price: Me
          })]
        })]
      })
    }
    var sQ = je(1450),
      bQ = je(36973),
      dQ = je(1815),
      kQ = je(4899),
      OQ = je(3835);

    function XQ(ee) {
      let {
        showing: Qe
      } = ee;
      const {
        t: je
      } = (0, Ye.F)(), {
        data: le,
        failed: Me
      } = (0, WQ.h)(kQ.e, Qe);
      return 0 === (null === le || void 0 === le ? void 0 : le.length) || null === le && !Me ? null : (0, ie.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, ie.jsx)("div", {
          className: "AccountSettingsLabel",
          children: je("paymentHistory:title")
        }), null === le && Me && (0, ie.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: je("paymentHistory:loadFailed")
        }), null !== le && (0, ie.jsx)("ul", {
          className: "PaymentHistoryList",
          children: le.map((ee => (0, ie.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, ie.jsx)(OQ.e, {
              entry: ee
            }), (0, ie.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, ie.jsx)("div", {
                children: (0, OQ.i)(je, ee)
              }), (0, ie.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(ee.at).toLocaleDateString(), "number" === typeof ee.orderId && ` \xb7 ${je("paymentHistory:order",{orderId:ee.orderId})}`]
              })]
            })]
          }, (0, kQ.b)(ee))))
        })]
      })
    }
    var xQ = je(4699),
      EQ = je(1465),
      VQ = je(1426),
      uQ = je(1616),
      ZQ = je(439),
      DQ = je(4027);
    const ej = {
      appStore: {
        name: AQ.appStore,
        ...ZQ._b.appStore
      },
      googlePlay: {
        name: AQ.googlePlay,
        ...ZQ._b.googlePlay
      },
      discord: {
        name: AQ.discord,
        ...ZQ._b.discord
      }
    };

    function Qj(ee) {
      let {
        warning: Qe,
        subscriptions: je
      } = ee;
      const {
        t: le
      } = (0, Ye.F)();
      return null !== je && 0 === je.length ? (0, ie.jsx)(ie.Fragment, {
        children: le(Qe)
      }) : (0, ie.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [le(Qe), null === je && (0, ie.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: le("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== je && (0, ie.jsxs)(ie.Fragment, {
          children: [(0, ie.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: le("auth:deleteAccountStoreSubscriptions")
          }), (0, ie.jsx)(DQ.e, {
            className: "DeleteAccountSubtitleLinks",
            links: je.map((ee => {
              let {
                store: Qe,
                managementUrl: je
              } = ee;
              return {
                ...ej[Qe],
                url: je
              }
            }))
          })]
        })]
      })
    }

    function jj(ee) {
      let {
        deletion: Qe
      } = ee;
      const {
        t: je,
        selectedLanguage: le
      } = (0, Ye.F)(), Me = ee => null === ee ? "" : (0, Ye.e)(le.code, Qe.message, ee, {
        dateStyle: "medium"
      });
      return (0, ie.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [je(Qe.message, {
          date: Me(Qe.erasesAt),
          until: Me(Qe.keptUntil),
          reviewDate: Me(Qe.reviewAt)
        }), (0, ie.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: je("auth:accountDeletionFooter")
        })]
      })
    }
    var lj = je(6360);

    function Mj(ee) {
      let {
        showing: Qe
      } = ee;
      const {
        userContext: je,
        isUserContextUpdating: Me
      } = (0, me.c)(), {
        t: ae
      } = (0, Ye.F)(), [Re, ne] = (0, le.useState)(!1), [re, Ke] = (0, le.useState)(null), [Ae, we] = (0, le.useState)(null), fe = (0, le.useRef)(Qe);
      (0, le.useEffect)((() => (fe.current = Qe, () => {
        fe.current = !1
      })), [Qe]);
      const Ne = Me || Re,
        Pe = Re || Me && (null === Ae || void 0 === Ae ? void 0 : Ae.account) === je.whamm;
      return (0, ie.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, ie.jsxs)(oe.T, {
          onClick: async function() {
            if (!Re) {
              ne(!0);
              try {
                const ee = await async function() {
                  const [ee, Qe] = await Promise.all([NQ(), Rj(je)]);
                  if (!fe.current) return EQ.c.ok();
                  const le = (0, He.e)(je.getPlayerName(), !ve.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await eQ.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: le
                        }
                      },
                      subtitle: (0, ie.jsx)(Qj, {
                        warning: aj(je.hasLogin(), Qe),
                        subscriptions: ee
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: Qe ? ae("auth:deleteAccountTypedConfirm", {
                        playerName: le
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return EQ.c.ok();
                  const Me = await (0, qe.postJsonWithMetricsCookiesAndJsonResponse)(`${VQ.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: Be.d.get("gameState")
                  }, {
                    retries: 3
                  }, je.getMetricsCookies());
                  if (Me.error) return EQ.c.error(Me.error);
                  const {
                    deletion: Re
                  } = Me;
                  await eQ.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, ie.jsx)(jj, {
                      deletion: Re
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, Ue.isDiscordClient)() && (await uQ.bloxdSdkManager.discordActivity()).exit("User deleted their account");
                  return lj.e.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), we({
                    account: je.whamm
                  }), (0, Je.g)(je.whamm, {
                    keepStoredGuest: !0
                  }), EQ.c.ok()
                }(), Qe = ee.isError() ? ee.asError().message : null;
                Ke(Qe)
              } catch (ee) {
                console.error("Failed to delete account:", ee), Ke(ae("auth:genericDeleteAccountError"))
              }
              ne(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: Ne,
          children: [Pe && (0, ie.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, ie.jsx)(ge.d, {})
          }), ae("auth:deleteAccount")]
        }), re && (0, ie.jsx)("div", {
          className: "DeleteAccountError",
          children: re
        })]
      })
    }

    function aj(ee, Qe) {
      return (0, Ue.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : ee ? "auth:deleteAccountLossWarning" : Qe ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function Rj(ee) {
      try {
        const {
          accountCreatedAt: Qe
        } = await (0, KQ.i)(ke.b.getPlayerProfile(ee, {
          lowerCaseName: ee.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== Qe && Date.now() - Qe >= 7 * Oe.g
      } catch (Qe) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", Qe), !0
      }
    }
    var nj = je(5728),
      Yj = je(5741),
      rj = je(5739);

    function oj(ee) {
      let {
        showing: Qe
      } = ee;
      const {
        t: je
      } = (0, Ye.F)(), {
        data: le,
        failed: Me
      } = (0, WQ.h)(nj.d, Qe), ae = null === le ? null : (0, nj.h)(le);
      return (0, ie.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, ie.jsx)("div", {
          className: "AccountSettingsLabel",
          children: je("settingsMenu:blockedAndIgnoredPlayers")
        }), null === ae && !Me && (0, ie.jsx)(ge.d, {}), null === ae && Me && (0, ie.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [je("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, ie.jsx)(oe.i, {
            className: "SmallTextLight",
            onClick: () => {
              nj.d.refresh()
            },
            children: je("general:tryAgain")
          })]
        }), 0 === (null === ae || void 0 === ae ? void 0 : ae.length) && (0, ie.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: je("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== ae && ae.length > 0 && (0, ie.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: ae.map((ee => {
            let {
              name: Qe,
              exclusion: le
            } = ee;
            const Me = rj.f[le];
            return (0, ie.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, ie.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: Qe
              }), (0, ie.jsx)(oe.m, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, Yj.e)(Me, Qe, {
                    chatMessage: null
                  })
                },
                children: je(rj.h[Me].text)
              })]
            }, Qe)
          }))
        })]
      })
    }
    const Kj = (0, le.memo)((function(ee) {
      var Qe, je;
      let {
        showing: Me,
        inGame: ae
      } = ee;
      const {
        t: re,
        selectedLanguage: Ke
      } = (0, Ye.F)(), {
        hideSocialLocationFrom: Ae
      } = (0, Be.n)(["hideSocialLocationFrom"]), we = (0, YQ.usePurchasesAllowed)(), fe = (0, xQ.j)();
      (0, nQ.g)();
      const Ne = (0, Pe.d)(),
        {
          userContext: pe,
          isUserContextUpdating: ce
        } = (0, me.c)(),
        [Se, he] = (0, le.useState)(null !== (Qe = pe.getPlayerName()) && void 0 !== Qe ? Qe : ""),
        [Ge, ze] = (0, le.useState)(null),
        Le = (0, Oe.uc)((0, Ye.r)(Ke.code, "general:timeLeft"), pe.superRankInfo),
        Ve = null === (je = CQ(Me)) || void 0 === je ? void 0 : je.text,
        Ze = Date.now(),
        De = (0, Ee.g)(Ze),
        eQ = (0, xe.o)(Ze),
        QQ = (0, Ee.f)(Ze),
        jQ = (0, xe.i)(De.id),
        {
          purchasing: lQ,
          error: MQ,
          purchase: aQ
        } = (0, Ce.c)(ye.d),
        rQ = QQ && (0, ie.jsxs)(oe.t, {
          className: "AccountSettingsSuperRankProlong",
          onClick: () => {
            (0, JQ.e)({
              productId: eQ.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, ie.jsx)(xe.e, {}), re(jQ.giftKey)]
        }),
        oQ = (0, xe.g)(pe.getPlayerRanks(), Ze),
        KQ = (0, xe.j)(pe.superRankInfo, Ze),
        iQ = De.id !== Xe.k.id || (0, Oe.Hc)(pe.superRankInfo),
        AQ = iQ && !oQ && (0, Oe.Hc)(pe.superRankInfo) ? pe.superRankInfo : null,
        wQ = Le ? re("general:timeLeft", {
          time: Le
        }) : !(iQ && we) && Ve,
        [fQ, NQ] = (0, le.useState)(!1),
        [PQ, mQ] = (0, le.useState)(!1),
        pQ = (0, le.useRef)(null),
        cQ = (0, le.useRef)(null);
      (0, Te.d)(cQ, ae);
      const vQ = (0, le.useRef)(null),
        SQ = (0, be.g)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        hQ = pe !== qe.NULL_USER_CONTEXT && !pe.isLoggedIn(),
        GQ = hQ && 0 !== (null === SQ || void 0 === SQ ? void 0 : SQ.length),
        FQ = hQ && !pe.hasLogin(),
        [gQ, tQ] = (0, le.useState)([]),
        [BQ, zQ] = (0, le.useState)(!1),
        LQ = pe.playerHasRank("youtuber"),
        TQ = (0, le.useCallback)((() => ke.b.getPlayerProfile(pe, {
          lowerCaseName: pe.getPlayerName().toLowerCase()
        }).then((ee => {
          tQ(ee.socialLinks)
        })).catch((ee => {
          console.error("Failed to refresh social links", ee)
        }))), [pe]);

      function WQ(ee) {
        ee !== Se && ((0, He.p)(ee) ? (ee = (0, He.q)(ee), ze(re("homePage:nameCharacters"))) : ze(null), pQ.current && (pQ.current.value = ee), he(ee))
      }
      return (0, le.useEffect)((() => (!0 === Me ? (clearInterval(vQ.current), vQ.current = setInterval(Ne, 1e3)) : clearInterval(vQ.current), () => {
        clearInterval(vQ.current)
      })), [Me, Ne]), (0, le.useEffect)((() => {
        var ee;
        he(null !== (ee = pe.getPlayerName()) && void 0 !== ee ? ee : "")
      }), [pe]), (0, le.useEffect)((() => {
        if (!Me || !LQ || ce) return;
        let ee = !1;
        return zQ(!0), tQ([]), ke.b.getPlayerProfile(pe, {
          lowerCaseName: pe.getPlayerName().toLowerCase()
        }).then((Qe => {
          ee || tQ(Qe.socialLinks)
        })).catch((ee => {
          console.error("Failed to load social links", ee)
        })).finally((() => {
          ee || zQ(!1)
        })), () => {
          ee = !0
        }
      }), [Me, LQ, ce, pe]), (0, ie.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [ae && (0, ie.jsx)("div", {
          className: "AccountSettingsInGameWarning",
          children: re("settingsMenu:accountSettingsInGameWarning")
        }), (0, ie.jsxs)("div", {
          ref: cQ,
          className: Re()("AccountSettingsLockable", {
            AccountSettingsLocked: ae
          }),
          "data-pad-ignore": ae || void 0,
          children: [(0, ie.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [(0, ie.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsNameLabel",
              children: [re("homePage:discordNamePopupTitle"), (0, ie.jsxs)(Ie.LinkPreserveSearch, {
                className: "AccountSettingsViewProfile",
                to: (0, se.i)({
                  name: pe.getPlayerName()
                }),
                onClick: () => {
                  Be.d.set({
                    openEverythingMenuName: null
                  })
                },
                children: [(0, ie.jsx)(ne.e, {
                  name: "arrow-up-right-from-square"
                }), " ", re("profileCard:viewProfile")]
              })]
            }), (0, ie.jsxs)("div", {
              className: "EnterAccNameDivWrapper",
              "data-pad-initial-area": !0,
              children: [(0, ie.jsxs)("div", {
                className: "EnterAccNameInputRow",
                children: [ve.featureFlags.canChangeName && (0, ie.jsx)(Fe.b, {
                  className: "EnterName",
                  placeholderText: re("homePage:enterName"),
                  maxLength: He.l,
                  defaultValue: Se,
                  onValueChange: ee => {
                    WQ(ee)
                  },
                  forcedText: fQ || !ve.featureFlags.canChangeName ? Se : null,
                  blurOnEnter: !0,
                  domRef: pQ
                }), (0, ie.jsx)(oe.i, {
                  className: "ChooseRandomNameButton",
                  onClick: () => {
                    WQ((0, He.h)())
                  },
                  children: (0, ie.jsx)(ne.e, {
                    name: "dice",
                    className: "ChooseRandomNameIcon"
                  })
                }), !ve.featureFlags.canChangeName && (0, ie.jsx)("div", {
                  className: "EnterName NoInput",
                  children: (0, He.e)(Se, !ve.featureFlags.canSeeRealPlayerNames)
                })]
              }), (0, ie.jsx)(oe.i, {
                className: "ChooseNameButton",
                disabled: fQ || Se === pe.getPlayerName(),
                onClick: () => {
                  Se.length < He.o ? ze(re("homePage:changeNameMinLengthError", {
                    length: He.o
                  })) : Se.length > He.l ? ze(re("homePage:changeNameMaxLengthError", {
                    length: He.l
                  })) : (NQ(!0), ze(null), (0, We.g)(pe, Se).then((ee => {
                    NQ(!1), "taken" === ee.outcome ? ze(re("homePage:nameTaken")) : "refused" === ee.outcome ? ze(ee.message) : "failed" === ee.outcome && ze(re((0, We.d)(ee.failure)))
                  })))
                },
                children: re("general:choose")
              })]
            }), Ge && (0, ie.jsx)("div", {
              className: "ChooseAccNameError",
              children: Ge
            })]
          }), (0, ie.jsx)(te.d, {
            label: (() => {
              if ((0, sQ.n)(Ae)) {
                const ee = (0, Ye.r)(Ke.code, "general:timeLeft"),
                  Qe = (0, Oe.jb)(ee, Date.now(), Ae + sQ.j);
                return `${re("settingsMenu:hideSocialLocation")} (${re("general:timeLeft",{time:Qe})})`
              }
              return re("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const ee = !(0, sQ.n)(Ae);
              (0, dQ.reportAnalyticsClick)({
                id: "social.hide_location",
                value: ee ? "on" : "off"
              }), mQ(!0), ke.b.setHideSocialLocation(pe, ee).then((() => {
                Be.d.set({
                  hideSocialLocationFrom: ee ? Date.now() : null
                })
              })).finally((() => {
                mQ(!1)
              }))
            },
            checked: (0, sQ.n)(Ae),
            disabled: PQ
          }), LQ && (0, ie.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, ie.jsx)("div", {
              className: "AccountSettingsLabel",
              children: re("settingsMenu:socialLinks")
            }), BQ && (0, ie.jsx)(ge.d, {}), !BQ && (0, ie.jsx)(bQ.b, {
              socialLinks: gQ,
              editable: !0,
              userContext: pe,
              onLinksUpdated: TQ
            })]
          }), (0, ie.jsxs)("div", {
            className: "SettingBox",
            children: [(0, ie.jsx)("div", {
              className: "AccountSettingsLabel",
              children: re(GQ ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, ie.jsx)(de.e, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), ve.featureFlags.useLogin && (null !== pe.loggedInInfo || pe.isLoggedIn()) && (0, ie.jsxs)(ie.Fragment, {
              children: [(0, ie.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, ie.jsxs)(oe.T, {
                onClick: () => {
                  (0, Je.g)(pe.whamm)
                },
                analyticsClick: {
                  id: "auth.sign_out",
                  value: pe.type
                },
                className: "AccountSettingsSignedInButton",
                children: [(0, ie.jsx)(ne.e, {
                  name: "right-from-bracket"
                }), re("auth:signOut")]
              })]
            })]
          }), null !== AQ && (0, ie.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, ie.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, ie.jsx)(xe.d, {
                tierId: AQ.tier
              })
            }), (0, ie.jsx)(UQ, {
              showing: Me
            })]
          }), !oQ && we && (0, ie.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, ie.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, ie.jsx)(xe.d, {
                tierId: De.id
              })
            }), null !== KQ && (0, ie.jsx)(ue, {
              className: "AccountSettingsSuperRankRetired SmallTextBold",
              until: KQ
            }), (0, ie.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [(0, ie.jsxs)(oe.t, {
                className: "AccountSettingsSuperRankProlong",
                onClick: () => {
                  (0, qQ.q)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, ie.jsx)(xe.e, {}), re(null !== KQ ? "store:upgradeToHyperRank" : jQ.getKey)]
              }), null !== KQ && (0, ie.jsx)(RQ, {
                className: "AccountSettingsSuperRankProlong"
              }), rQ]
            }), (0, ie.jsx)(xQ.e, {
              ...fe
            })]
          }), oQ && (0, ie.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, ie.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: [(0, ie.jsx)(xe.d, {
                tierId: De.id
              }), wQ && (0, ie.jsxs)("div", {
                className: "AccountSettingsSuperRankTimeLeft",
                children: ["(", wQ, ")"]
              })]
            }), iQ && (0, ie.jsx)(UQ, {
              showing: Me
            }), we && QQ && (0, ie.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [!(0, Oe.Hc)(pe.superRankInfo) && (0, ie.jsx)(HQ, {
                subscribable: De.id === Xe.d.id,
                days: eQ.product.days,
                price: eQ.price,
                buying: lQ,
                onBuyDays: () => {
                  aQ(eQ.id, "accountSettings")
                }
              }), rQ]
            }), MQ && (0, ie.jsx)("div", {
              className: "AccountSettingsSuperRankProlongError SmallTextBold",
              children: re(MQ)
            }), (0, ie.jsx)(xQ.e, {
              ...fe
            })]
          }), (0, ie.jsx)(XQ, {
            showing: Me
          }), ve.featureFlags.useSocialFeatures && (0, ie.jsx)(oj, {
            showing: Me
          }), (0, ie.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, ie.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, ie.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: re(ij(FQ, GQ))
              }), (0, Ue.isDiscordClient)() && (0, ie.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: re("auth:discordActivityKickWarning")
              }), (0, ie.jsx)(Mj, {
                showing: Me
              })]
            }), (0, ie.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: re(FQ ? "auth:deleteGuestAccountSettingsWarning" : "auth:deleteAccountSettingsWarning")
            })]
          })]
        })]
      })
    }));

    function ij(ee, Qe) {
      return ee ? Qe ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountNoLoginButtonTitle" : "auth:deleteAccountButtonTitle"
    }
    var Aj = je(36975),
      wj = je(5263),
      fj = je(1752),
      Nj = je(2434),
      Pj = je(11227),
      mj = je(36983);

    function pj() {
      const {
        t: ee
      } = (0, Ye.F)();
      return (0, Nj.m)("localPlayerAlive") ? (0, ie.jsx)(Pj.c, {
        icon: "camera-alt",
        title: ee("screenshotMode:title"),
        sub: ee("screenshotMode:entrySub"),
        onClick: mj.c
      }) : null
    }
    var cj = je(37e3);
    const vj = (0, le.memo)((function(ee) {
        let {
          inGame: Qe
        } = ee;
        const {
          t: je,
          selectedLanguage: le
        } = (0, Ye.F)(), {
          clientEscMenuOptions: Me,
          showDebugOverlay: ae,
          isTouchScreen: Re
        } = (0, Be.n)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), ne = (0, pe.k)("hideCoordinates");
        let re = "settingsMenu:showCoordinates",
          oe = "settingsMenu:showChunkCoordinates";

        function Ke(ee) {
          const Qe = new Intl.DisplayNames([ee], {
            type: "language"
          }).of(ee);
          return Qe.charAt(0).toUpperCase() + Qe.slice(1)
        }
        return ne && (re = "settingsMenu:showCoordinatesHidden", oe = "settingsMenu:showChunkCoordinatesHidden"), (0, ie.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [Qe && ve.featureFlags.canUseInviteLinks && (0, ie.jsxs)("div", {
            className: "SettingBox",
            children: [(0, ie.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: je("settingsMenu:inviteLink")
            }), (0, ie.jsx)(Aj.d, {})]
          }), (0, ie.jsxs)("div", {
            className: "SettingBox",
            children: [(0, ie.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: je("settingsMenu:language")
            }), (0, ie.jsx)(wj.c, {
              options: Object.entries(Ye.m).map((ee => {
                let [Qe, je] = ee;
                return {
                  label: (0, ie.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, ie.jsx)("img", {
                      src: je.flagImg,
                      alt: "flag"
                    }), (0, ie.jsxs)("span", {
                      children: [Ke(Qe), " ", (0, ie.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", Qe, ")"]
                      })]
                    })]
                  }),
                  value: Qe
                }
              })),
              value: le.code,
              onChange: ee => {
                vQ.h.get().setCurrentLanguage(ee.value)
              }
            })]
          }), Qe && Re && (0, cj.e)() && (0, ie.jsx)(pj, {}), !(0, ve.isMobileApp)() && (0, fj.i)() && ve.featureFlags.useForceRotateForceFullscreenOverlay && (0, ie.jsx)(te.d, {
            label: je("settingsMenu:disableFullscreenMode"),
            checked: Me.disableFullscreen,
            onClick: ee => {
              Be.d.setClientEscMenuOptions({
                disableFullscreen: ee
              })
            }
          }), (0, ie.jsx)(te.d, {
            label: je(re),
            checked: Me.showCoordinates,
            onClick: ee => {
              Be.d.setClientEscMenuOptions({
                showCoordinates: ee
              })
            },
            disabled: ne
          }), (0, ie.jsx)(te.d, {
            label: je(oe),
            checked: Me.showChunkCoordinates,
            onClick: ee => {
              Be.d.setClientEscMenuOptions({
                showChunkCoordinates: ee
              })
            },
            disabled: ne
          }), (0, ie.jsx)(te.d, {
            label: je("settingsMenu:showFps"),
            checked: Me.showFPS,
            onClick: ee => {
              Be.d.setClientEscMenuOptions({
                showFPS: ee
              })
            }
          }), (0, ie.jsx)(te.d, {
            label: je("settingsMenu:disableBunnyHopping"),
            checked: Me.disableBunnyHopping,
            onClick: ee => {
              Be.d.setClientEscMenuOptions({
                disableBunnyHopping: ee
              })
            }
          }), (0, uQ.q)() && (0, ie.jsx)(te.d, {
            label: je("settingsMenu:showChat"),
            checked: Me.showChat,
            onClick: ee => {
              Be.d.setClientEscMenuOptions({
                showChat: ee
              })
            }
          }), (0, ie.jsx)(te.d, {
            label: je("settingsMenu:showDebugOverlay"),
            checked: ae,
            onClick: ee => {
              Be.d.set({
                showDebugOverlay: ee
              })
            }
          }), ve.featureFlags.useSocialFeatures && (0, ie.jsx)(te.d, {
            label: je("settingsMenu:showFriendOnlineToasts"),
            checked: Me.showFriendOnlineToasts,
            onClick: ee => {
              Be.d.setClientEscMenuOptions({
                showFriendOnlineToasts: ee
              })
            }
          }), (0, ie.jsx)(te.d, {
            label: je("settingsMenu:showNewItemIndicator"),
            checked: Me.showNewItemIndicator,
            onClick: ee => {
              Be.d.setClientEscMenuOptions({
                showNewItemIndicator: ee
              })
            }
          }), (0, ie.jsx)(te.d, {
            label: je("settingsMenu:showTeamSymbols"),
            checked: Me.showTeamSymbols,
            onClick: ee => {
              Be.d.setClientEscMenuOptions({
                showTeamSymbols: ee
              })
            },
            circleInfoText: je("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      Sj = (0, le.memo)((function() {
        const {
          t: ee
        } = (0, Ye.F)(), {
          soundVolume: Qe,
          musicVolume: je,
          clientEscMenuOptions: le
        } = (0, Be.n)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, ie.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, ie.jsx)(te.i, {
            name: ee("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: je,
            onChange: ee => {
              Be.d.set({
                musicVolume: Math.round(100 * ee) / 100
              })
            },
            format: ee => ee.toFixed(2)
          }), (0, ie.jsx)(te.i, {
            name: ee("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Qe,
            onChange: ee => {
              Be.d.set({
                soundVolume: Math.round(100 * ee) / 100
              })
            },
            format: ee => ee.toFixed(2)
          }), (0, ie.jsx)(te.d, {
            label: ee("settingsMenu:showSoundDirections"),
            checked: le.showSoundDirections,
            onClick: ee => {
              Be.d.setClientEscMenuOptions({
                showSoundDirections: ee
              })
            },
            circleInfoText: ee("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var hj = je(1138),
      Gj = je(1765),
      Fj = je(2804),
      gj = je(2793),
      tj = je(2703);
    const Bj = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function zj() {
      const {
        t: ee
      } = (0, Ye.F)(), Qe = (0, tj.b)(), {
        mobilePushNotificationsCanAsk: je
      } = (0, Be.n)(["mobilePushNotificationsCanAsk"]), [Me, ae] = (0, le.useState)(null), [Re, ne] = (0, le.useState)(!1), [re, Ke] = (0, le.useState)(null), [Ae, we] = (0, le.useState)(!1), fe = (0, le.useCallback)((() => {
        (0, Fj.e)().then((ee => {
          Qe.current && (ae(ee), ne(!1))
        })).catch((ee => {
          console.error("Failed to load push notification targets:", ee), Qe.current && ne(!0)
        }))
      }), [Qe]), Ne = (0, le.useCallback)((() => {
        (0, gj.f)().then((ee => {
          Qe.current && Ke((() => ee))
        }))
      }), [Qe]);
      (0, le.useEffect)((() => {
        fe()
      }), [fe]), (0, le.useEffect)((() => {
        Ne()
      }), [Ne, je]), (0, Gj.e)(Fj.j, fe);
      const Pe = null === Me ? [] : Object.keys(Bj).filter((ee => Me[ee] > 0));
      return (0, ie.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, ie.jsx)("div", {
          className: "SliderText",
          children: ee("notificationSettings:pushNotifications")
        }), null === Me && Re && (0, ie.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: ee("notificationSettings:pushTargetsLoadFailed")
        }), null !== Me && 0 === Pe.length && (0, ie.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: ee("notificationSettings:pushTargetsNone")
        }), Pe.length > 0 && (0, ie.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: Pe.map((Qe => {
            var je;
            return (0, ie.jsx)("li", {
              children: ee(Bj[Qe], {
                count: null !== (je = null === Me || void 0 === Me ? void 0 : Me[Qe]) && void 0 !== je ? je : 0
              })
            }, Qe)
          }))
        }), null !== re && (0, ie.jsx)(oe.i, {
          className: "PushNotificationSettingsButton",
          loading: Ae,
          onClick: () => {
            we(!0), re().catch((ee => {
              console.error("Failed to turn on push notifications:", ee)
            })).finally((() => {
              Qe.current && (we(!1), Ne())
            }))
          },
          children: ee("notificationSettings:pushTurnOn")
        })]
      })
    }
    var Lj = je(4113),
      Tj = je(2783),
      Uj = je(1987),
      qj = je(42);
    async function Jj() {
      return "dailyDropReminderAsked_" + (await qe.userContextManager.getCurrentUserContext()).whamm
    }

    function Wj(ee) {
      return async function(ee) {
        if (ee.remindersOn || (0, Be.f)(Be.d.get("gameState"))) return null;
        const Qe = await Jj();
        if (null !== qj.i.getItem(Qe)) return null;
        const [je, le] = await Promise.all([(0, gj.f)().catch((ee => (console.error("Couldn't tell whether this device can take push notifications:", ee), null))), Cj()]);
        if (null === je && !le) return null;
        if (null !== je && ((0, Tj.b)() || (0, gj.g)())) return null;
        return {
          askedKey: Qe,
          requester: je
        }
      }(ee).catch((ee => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", ee), null)))
    }

    function Cj() {
      return (0, Fj.e)().then((ee => ee.app + ee.browser + ee.msnPlay > 0), (ee => (console.error("Couldn't tell where push notifications reach this account:", ee), !0)))
    }
    async function yj(ee) {
      const Qe = (0, Lj.q)({
          remindersOn: !0
        }),
        je = null === ee ? Promise.resolve() : ee(),
        [le, Me] = await Promise.allSettled([Qe, je]);
      "rejected" === le.status && console.error("Failed to turn on Lucky Skin Block reminders:", le.reason), "rejected" === Me.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", Me.reason), "rejected" !== le.status && "rejected" !== Me.status || Uj.h.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const Ij = {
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
      Hj = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function sj(ee) {
      let {
        setting: Qe,
        value: je
      } = ee;
      const {
        t: Me
      } = (0, Ye.F)(), ae = (0, tj.b)(), [ne, re] = (0, le.useState)(null), [oe, Ke] = (0, le.useState)(!1), [Ae, we] = (0, le.useState)(null);
      return (0, le.useEffect)((() => {
        "remindersOn" === Qe && (0, gj.f)().then((ee => {
          ae.current && we((() => ee))
        }), (ee => {
          console.error("Couldn't tell whether this device can take push notifications:", ee)
        }))
      }), [Qe, ae]), (0, ie.jsx)(te.d, {
        className: Re()({
          DailyDropSettingFailed: oe
        }),
        label: Me(Hj[Qe].label),
        checked: null !== ne && void 0 !== ne ? ne : je,
        note: oe ? Me("dailyDrop:settingFailed") : void 0,
        onClick: ee => {
          null === ne && (re(ee), Ke(!1), ee && null !== Ae && Ae().catch((ee => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", ee)
          })), (0, Lj.p)("daily_drop.setting", `${Hj[Qe].reportAs}_${ee?"on":"off"}`), "remindersOn" === Qe && Jj().then((ee => {
            qj.i.setItem(ee, !0)
          }), (ee => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", ee)
          })), (0, Lj.q)("hidden" === Qe ? {
            hidden: ee
          } : {
            remindersOn: ee
          }).catch((ee => {
            console.error(`Failed to save the Lucky Skin Block's ${Qe} setting:`, ee), ae.current && Ke(!0)
          })).finally((() => {
            ae.current && re(null)
          })))
        }
      })
    }
    const bj = (0, le.memo)((function() {
      const {
        t: ee
      } = (0, Ye.F)(), {
        clientEscMenuOptions: Qe
      } = (0, Be.n)(["clientEscMenuOptions"]), {
        userContext: je
      } = (0, me.c)(), le = je.dailyDrop;
      return (0, ie.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [ve.featureFlags.useSocialFeatures && (0, ie.jsx)(te.h, {
          label: ee("notificationSettings:friendRequests"),
          options: hj.b.map((Qe => ({
            value: Qe,
            label: ee(Ij[Qe].label)
          }))),
          value: Qe.friendRequestNotifications,
          onChange: ee => {
            Be.d.setClientEscMenuOptions({
              friendRequestNotifications: ee
            })
          },
          circleInfoText: (0, ie.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: hj.b.map((Qe => (0, ie.jsxs)("div", {
              children: [(0, ie.jsx)("b", {
                children: ee(Ij[Qe].label)
              }), ": ", ee(Ij[Qe].info)]
            }, Qe)))
          })
        }), null !== le && (0, ie.jsxs)(ie.Fragment, {
          children: [(0, ie.jsx)(sj, {
            setting: "remindersOn",
            value: le.remindersOn
          }), (0, ie.jsx)(sj, {
            setting: "hidden",
            value: le.hidden
          })]
        }), (0, ie.jsx)(zj, {})]
      })
    }));
    var dj = je(6130),
      kj = je(862),
      Oj = je(988),
      Xj = je(1103),
      xj = je(5e3),
      Ej = je(4993),
      Vj = je(37006),
      uj = je(735),
      Zj = je(28),
      Dj = je(1177),
      el = je(1192),
      Ql = je(1179);

    function jl() {
      const {
        t: ee
      } = (0, Ye.F)(), {
        clientEscMenuOptions: Qe
      } = (0, Be.n)(["clientEscMenuOptions"]), je = (0, Ql.h)(Dj.x), Me = (0, le.useRef)({
        landscape: !1,
        portrait: !1
      });
      Me.current.landscape ||= (0, el.d)(), Me.current.portrait ||= (0, el.h)();
      const ae = function(ee, Qe, je) {
        return ee ? Qe ? ["portrait", "landscape"] : ["portrait"] : je ? ["landscape", "portrait"] : ["landscape"]
      }(je, Me.current.landscape, Me.current.portrait);
      return (0, ie.jsx)(ie.Fragment, {
        children: ae.map((je => {
          const le = function(ee) {
              return "portrait" === ee ? "cameraFOVPortrait" : "cameraFOV"
            }(je),
            Me = "portrait" === je || ae.length > 1,
            Re = ee("portrait" === je ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, ie.jsx)(te.i, {
            name: Me ? `${ee("settingsMenu:fieldOfView")} (${Re})` : ee("settingsMenu:fieldOfView"),
            min: Dj.k,
            max: Dj.i,
            step: 1,
            initValue: Qe[le],
            onChange: ee => {
              Be.d.setClientEscMenuOptions("cameraFOVPortrait" === le ? {
                cameraFOVPortrait: ee
              } : {
                cameraFOV: ee
              })
            }
          }, je)
        }))
      })
    }
    var ll = je(1019),
      Ml = je(2311),
      al = je(6019),
      Rl = je(5913);
    const nl = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function Yl(ee) {
      return nl.has(ee) ? Se.gameBridge.lookup("wG", null) : null
    }

    function rl(ee) {
      if (!(0, uj.F)(Be.d.get("clientEscMenuOptions")[ee])) return Be.d.get("clientEscMenuOptions")[ee];
      const Qe = Yl(ee);
      return null !== Qe ? Qe[nl.get(ee)] : qj.i.getItem(ee)
    }

    function ol(ee, Qe, je) {
      return null !== je && ee >= Qe && je > ee
    }

    function Kl(ee) {
      let Qe, je = null;
      const le = {
        own(le) {
          const Me = function(ee, Qe) {
            if ((0, uj.F)(qj.i.getItem(ee))) return null;
            const je = "vertical" === nl.get(ee) ? 1 : 0;
            return (0, Ml.e)((0, al.d)()[je], Qe[je], (0, dj.e)(Qe)[je])
          }(ee, le);
          return void 0 !== Qe && Me === Qe || (je = Me), je
        },
        toSave(ee, je, Me) {
          const ae = le.own(Me);
          return Qe = ol(ee, je, ae) ? ae : ee, Qe
        }
      };
      return le
    }

    function il(ee, Qe, je) {
      return le => {
        const Me = Qe.own(je);
        return ol(le, ee, Me) ? `\u2066${`${Me}\xa0\u2192\xa0${le}`}\u2069` : String(le)
      }
    }

    function Al(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qe;
      if ("useTouchControls" === ee) return void(0, Rl.e)(Qe);
      ee in Be.d.get("clientEscMenuOptions") && Be.d.setClientEscMenuOptions({
        [ee]: Qe
      });
      const le = Yl(ee);
      null !== le && Se.gameBridge.send("setChunkAddDistance", {
        ...le,
        [nl.get(ee)]: Qe
      }), qj.i.setItem(ee, je)
    }
    var wl = je(6028),
      fl = je(37012);

    function Nl() {
      var ee;
      const {
        t: Qe
      } = (0, Ye.F)(), {
        clientEscMenuOptions: je
      } = (0, Be.n)(["clientEscMenuOptions"]), [Me, ae] = (0, le.useState)(!1), [Re, ne] = (0, le.useState)(!1), re = () => {
        ae((0, fl.s)()), ne((0, wl.c)("pixelScale"))
      };
      let oe;
      if ((0, le.useEffect)((() => (re(), (0, fl.B)(re))), []), (0, Gj.e)("appManagerUpdated|clientEscMenuOptions", re), ll.t) {
        oe = je.pixelSmoothing && (Re || Me) ? (0, ie.jsx)(Pl, {
          on: !Re
        }) : null
      }
      return (0, ie.jsx)(te.i, {
        name: Qe("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (ee = je.pixelScale) && void 0 !== ee ? ee : 1,
        onChange: ee => {
          const Qe = ee !== Be.d.get("clientEscMenuOptions").pixelScale || (0, fl.q)();
          Qe && (0, wl.f)("pixelScale"), Be.d.setClientEscMenuOptions({
            pixelScale: ee
          }), Qe && (0, fl.f)()
        },
        circleInfoText: Qe("settingsMenu:pixelScaleInfo"),
        note: Me ? Qe("settingsMenu:pixelScaleLowered") : void 0,
        format: ee => `${ee}x`,
        labelAction: oe
      })
    }

    function Pl(ee) {
      let {
        on: Qe
      } = ee;
      const {
        t: je
      } = (0, Ye.F)();
      return (0, ie.jsx)(oe.$, {
        ariaLabel: je("settingsMenu:pixelScaleAutoLabel"),
        active: Qe,
        pressed: Qe,
        onClick: () => {
          Qe ? (0, wl.f)("pixelScale") : ((0, wl.b)("pixelScale"), Be.d.setClientEscMenuOptions({
            pixelScale: (0, ve.getDeviceDefaultPixelScale)()
          })), (0, fl.f)()
        },
        children: je("settingsMenu:pixelScaleAuto")
      })
    }
    var ml = je(37029),
      pl = je(6122),
      cl = je(37031);

    function vl(ee) {
      let {
        hitFreeze: Qe,
        hitFreezeFull: je
      } = ee;
      return Qe ? je ? "full" : "light" : "off"
    }

    function Sl(ee) {
      var Qe, Me, ae;
      let {
        minChunkAddDist: ne,
        getValue: re,
        onChange: oe,
        setApplySettingsCallback: Ke
      } = ee;
      const {
        t: Ae
      } = (0, Ye.F)(), {
        clientEscMenuOptions: we
      } = (0, Be.n)(["clientEscMenuOptions", "showDistantNametags"]), fe = (0, le.useRef)(re("showFog")), Ne = (0, le.useRef)(we.antiAliasing), Pe = (0, le.useRef)(we.useWebGpu), [me, ce] = (0, le.useState)(null), [Se, he] = (0, le.useState)(!1), [Ge, Fe] = (0, le.useState)(!1), [ge, Le] = (0, le.useState)(!1), [Te, Ue] = (0, le.useState)((() => (0, Ej.e)(ve.featureFlags.settings.canUseShaderPacks))), [qe] = (0, le.useState)((() => Be.d.isWebGpuDefaultOff())), [Je] = (0, le.useState)(Oj.i), [We] = (0, le.useState)(Xj.d), [Ce] = (0, le.useState)((() => {
        const ee = qj.i.getItem(ZQ.lc);
        return "boolean" === typeof ee ? ee : null
      })), ye = !0 === Ce, [Ie] = (0, le.useState)((() => Be.d.isWebGpuOnStored()));
      (0, le.useEffect)((() => {
        let ee = !1;
        return (0, ve.hasUsableWebGpuAdapter)().then((async Qe => {
          const je = ye || Ie,
            le = !Qe && ll.t && await (0, cl.f)(je),
            Me = function(ee, Qe, je) {
              return ee ? {
                usable: !0,
                compatibilityOnly: !1,
                onceTicked: !1
              } : Qe ? {
                usable: !0,
                compatibilityOnly: !0,
                onceTicked: !1
              } : {
                usable: je,
                compatibilityOnly: je,
                onceTicked: je
              }
            }(Qe, le, !Qe && !le && !je && ll.t && await (0, cl.f)(!0));
          ee || (ce(Me.usable), he(Me.compatibilityOnly), Fe(Me.onceTicked))
        })), (0, Ej.l)(ve.featureFlags.settings.canUseShaderPacks) && (0, xj.h)().then((async Qe => {
          const le = null !== Qe && await async function(ee) {
            const [{
              isShaderPackActive: Qe
            }, {
              loadPageShaderPackCompiler: le
            }] = await Promise.all([je.e(168).then((() => je(8699))), Promise.all([je.e(101), je.e(164)]).then((() => je(8649)))]);
            return Qe(ee, await le())
          }(Qe);
          ee || Ue(le)
        })), () => {
          ee = !0
        }
      }), [ye, Ie]);
      const He = (!(Te && !ye) || !Se) && me,
        se = Ge ? ge : we.useWebGpu,
        be = !Ge && Pe.current,
        de = function(ee, Qe, je, le, Me, ae) {
          return ae ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : (0, Vj.b)(je, le) && !0 === Qe ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== Qe ? "settingsMenu:newWebGpu" : Me ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: ee && !1 !== Qe,
            disabled: !0 !== Qe
          }
        }(se, He, Te, qe, Je, We),
        ke = (we.useWebGpu || (0, Vj.b)(Te, qe)) && Te && !0 === He,
        Oe = (0, pe.k)("lightingOverride"),
        Xe = !(0, uj.F)(Oe);
      let xe = "settingsMenu:enableLighting";
      Xe && (xe = Oe ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const Ee = ee => {
          var Qe, je, le;
          const Me = null !== (Qe = ee.showFog) && void 0 !== Qe ? Qe : re("showFog"),
            ae = null !== (je = ee.antiAliasing) && void 0 !== je ? je : we.antiAliasing,
            Re = null !== (le = ee.useWebGpu) && void 0 !== le ? le : se,
            ne = !ll.t && Me !== fe.current || ae !== Ne.current || Re !== be;
          Ke(ne ? () => te.j : null)
        },
        Ve = (0, pe.k)("fogChunkDistanceOverride"),
        ue = (0, pe.k)("fogBlockDistanceOverride"),
        Ze = !(0, uj.F)(Ve) || !(0, uj.F)(ue),
        De = Ze ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [eQ, QQ] = (0, dj.e)(ne),
        [jQ, lQ] = (0, pl.h)(ne),
        MQ = Ae("settingsMenu:chunkLoadDistanceDeviceLimit"),
        aQ = Math.min(null !== (Qe = re("chunkHorizAddDist")) && void 0 !== Qe ? Qe : ne[0], jQ),
        [RQ] = (0, le.useState)((() => Kl("chunkHorizAddDist"))),
        [nQ] = (0, le.useState)((() => Kl("chunkVertAddDist"))),
        YQ = !Ze && function(ee, Qe) {
          return !0 === ee.showFog && ee.fogChunkDistance > Qe
        }(we, aQ);
      return (0, ie.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, ie.jsx)(te.i, {
          name: Ae("settingsMenu:horizontalChunkLoadDistance"),
          min: ne[0],
          max: eQ,
          selectableMax: jQ,
          cappedNote: MQ,
          cappedNoteOnPush: !0,
          formatLabel: il(jQ, RQ, ne),
          step: 1,
          initValue: aQ,
          onChange: ee => {
            !0 === re("showFog") && ee < re("fogChunkDistance") && oe("fogChunkDistance", ee), oe("chunkHorizAddDist", ee, RQ.toSave(ee, jQ, ne)), Zj.i.iK("updatedChunkLoadDist")
          },
          circleInfoText: Ae("settingsMenu:chunkLoadDistanceInfo")
        }), (0, ie.jsx)(te.i, {
          name: Ae("settingsMenu:verticalChunkLoadDistance"),
          min: ne[1],
          max: QQ,
          selectableMax: lQ,
          cappedNote: MQ,
          cappedNoteOnPush: !0,
          formatLabel: il(lQ, nQ, ne),
          step: 1,
          initValue: Math.min(null !== (Me = re("chunkVertAddDist")) && void 0 !== Me ? Me : ne[1], lQ),
          onChange: ee => {
            oe("chunkVertAddDist", ee, nQ.toSave(ee, lQ, ne)), Zj.i.iK("updatedChunkLoadDist")
          },
          circleInfoText: Ae("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, ie.jsx)(te.d, {
          label: Ae("settingsMenu:chunkFadeIn"),
          checked: we.chunkFadeIn,
          onClick: ee => {
            Be.d.setClientEscMenuOptions({
              chunkFadeIn: ee
            })
          },
          circleInfoText: Ae("settingsMenu:chunkFadeInInfo")
        }), ze.devTools.supports("chunkBorders") && (0, ie.jsx)(te.d, {
          label: Ae("settingsMenu:showChunkBorders"),
          checked: we.showChunkBorders,
          onClick: ee => {
            Be.d.setClientEscMenuOptions({
              showChunkBorders: ee
            })
          },
          circleInfoText: Ae("settingsMenu:showChunkBordersInfo")
        }), (0, ie.jsx)(te.d, {
          label: Ae(xe),
          checked: we.enableLighting,
          onClick: ee => {
            Be.d.setClientEscMenuOptions({
              enableLighting: ee
            })
          },
          disabled: Xe
        }), (0, ie.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, ie.jsx)(te.d, {
            label: Ae(De),
            checked: we.showFog,
            onClick: ee => {
              Ee({
                showFog: ee
              }), Be.d.setClientEscMenuOptions({
                showFog: ee
              })
            },
            disabled: Ze,
            className: Re()({
              SettingBoxWarning: YQ
            })
          }), (0, ie.jsx)(te.i, {
            name: Ae("settingsMenu:fogChunkDistance"),
            min: ne[0],
            max: kj.h.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (ae = we.fogChunkDistance) && void 0 !== ae ? ae : ne[0],
            onChange: ee => {
              Be.d.setClientEscMenuOptions({
                fogChunkDistance: ee
              }), Zj.i.iK("fogChunkDistanceChanged", ee)
            },
            circleInfoText: Ae("settingsMenu:fogChunkDistanceInfo"),
            disabled: Ze || !1 === re("showFog"),
            className: Re()({
              SettingBoxWarning: YQ
            })
          }), YQ && (0, ie.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: Ae("settingsMenu:fogChunkDistanceInfo")
          })]
        }), !ll.t && (0, ie.jsx)(te.d, {
          label: Ae(ke ? "settingsMenu:disableBlockTextureAtlasUnavailableWithShaderPack" : "settingsMenu:disableBlockTextureAtlas"),
          checked: !ke && we.disableTexAtlas,
          onClick: ee => {
            Be.d.setClientEscMenuOptions({
              disableTexAtlas: ee
            })
          },
          circleInfoText: Ae("settingsMenu:disableBlockTextureAtlasInfo"),
          disabled: ke
        }), (0, ie.jsx)(jl, {}), (0, ie.jsx)(te.d, {
          label: Ae("settingsMenu:disableViewBobbing"),
          checked: we.disableBobbing,
          onClick: ee => {
            Be.d.setClientEscMenuOptions({
              disableBobbing: ee
            })
          },
          circleInfoText: Ae("settingsMenu:disableViewBobbingInfo")
        }), ll.t && (0, ie.jsx)(te.h, {
          label: Ae("settingsMenu:hitFreeze"),
          options: [{
            value: "off",
            label: Ae("general:off")
          }, {
            value: "light",
            label: Ae("settingsMenu:hitFreezeLight")
          }, {
            value: "full",
            label: Ae("settingsMenu:hitFreezeFull")
          }],
          value: vl(we),
          onChange: ee => {
            Be.d.setClientEscMenuOptions({
              hitFreeze: "off" !== ee,
              hitFreezeFull: "full" === ee
            })
          },
          circleInfoText: Ae("settingsMenu:hitFreezeInfo")
        }), (0, ie.jsx)(te.d, {
          label: Ae("settingsMenu:antiAliasing"),
          checked: we.antiAliasing,
          onClick: ee => {
            Ee({
              antiAliasing: ee
            }), (0, wl.f)("antiAliasing"), Be.d.setClientEscMenuOptions({
              antiAliasing: ee
            })
          },
          circleInfoText: Ae("settingsMenu:antiAliasingInfo")
        }), (0, ie.jsx)(Nl, {}), (0, ie.jsx)(te.d, {
          label: Ae("settingsMenu:pixelSmoothing"),
          checked: we.pixelSmoothing,
          onClick: ee => {
            Be.d.setClientEscMenuOptions({
              pixelSmoothing: ee
            })
          },
          circleInfoText: Ae("settingsMenu:pixelSmoothingInfo")
        }), ll.t && (0, ie.jsx)(te.d, {
          label: Ae("settingsMenu:distantNametags"),
          checked: (0, ml.d)(),
          onClick: ee => {
            Be.d.set({
              showDistantNametags: ee
            })
          },
          circleInfoText: Ae("settingsMenu:distantNametagsInfo")
        }), (0, ie.jsx)(te.d, {
          label: Ae(de.translationKey),
          checked: de.checked,
          onClick: ee => {
            Ee({
              useWebGpu: ee
            }), Ge ? (Le(ee), Be.d.storeWebGpuTick(ee, Ce)) : Be.d.setClientEscMenuOptions({
              useWebGpu: ee
            })
          },
          circleInfoText: Ae("settingsMenu:newWebGpuInfo"),
          disabled: de.disabled
        })]
      })
    }
    var hl = je(11194),
      Gl = je(37037),
      Fl = je(11207),
      gl = je(11288),
      tl = je(37041);
    const Bl = {
        color: 16777215,
        name: "white"
      },
      zl = {
        color: 0,
        name: "black"
      },
      Ll = [Bl, {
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
      }, zl],
      Tl = [zl, Bl];

    function Ul(ee) {
      return `${ee} px`
    }

    function ql(ee) {
      return `${ee}%`
    }

    function Jl(ee) {
      let {
        settings: Qe,
        onChange: je
      } = ee;
      const {
        t: le
      } = (0, Ye.F)(), Me = (ee, le) => {
        je((0, tl.v)(Qe, ee, le))
      }, ae = function(ee, je) {
        let le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ul;
        const {
          min: ae,
          max: Re,
          step: ne
        } = tl.e[ee];
        return (0, ie.jsx)(te.i, {
          name: je,
          min: ae,
          max: Re,
          step: ne,
          initValue: Qe[ee],
          format: le,
          onChange: Qe => {
            Me(ee, Qe)
          }
        }, ee)
      }, Re = (ee, je, ae) => (0, ie.jsx)(gl.c, {
        label: ee,
        value: (0, tl.m)(Qe[je]),
        swatches: ae.map((ee => {
          let {
            color: Qe,
            name: je
          } = ee;
          return {
            colour: (0, tl.m)(Qe),
            label: le(`crosshairSettings:color_${je}`)
          }
        })),
        customLabel: le("crosshairSettings:customColor"),
        onChange: ee => {
          const Qe = (0, tl.q)(ee);
          null !== Qe && Me(je, Qe)
        }
      }), ne = ["lines", "dot", "circle"].filter((ee => Qe[ee])), re = (ee, je, le) => (0, ie.jsx)(te.d, {
        label: je,
        checked: Qe[ee],
        disabled: 1 === ne.length && ne[0] === ee,
        circleInfoText: le,
        onClick: Qe => {
          Me(ee, Qe)
        }
      }, ee), oe = "shapes" === Qe.style;
      return (0, ie.jsxs)(ie.Fragment, {
        children: [(0, ie.jsx)(te.h, {
          label: le("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: le("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: le("crosshairSettings:styleShapes")
          }],
          value: Qe.style,
          onChange: ee => {
            Me("style", ee)
          }
        }), Re(le("crosshairSettings:color"), "color", Ll), ae("opacity", le("crosshairSettings:opacity"), ql), !oe && ae("size", le("crosshairSettings:size"), ql), oe && (0, ie.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [re("lines", le("crosshairSettings:lines")), Qe.lines && ae("lineLength", le("crosshairSettings:lineLength")), Qe.lines && ae("lineThickness", le("crosshairSettings:lineThickness")), Qe.lines && ae("gap", le("crosshairSettings:gap")), Qe.lines && re("tStyle", le("crosshairSettings:tStyle"))]
        }), oe && (0, ie.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [re("dot", le("crosshairSettings:dot")), Qe.dot && ae("dotSize", le("crosshairSettings:dotSize"))]
        }), oe && (0, ie.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [re("circle", le("crosshairSettings:circle")), Qe.circle && ae("circleRadius", le("crosshairSettings:circleRadius")), Qe.circle && ae("circleThickness", le("crosshairSettings:circleThickness"))]
        }), (0, ie.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [ae("outline", le("crosshairSettings:outline"), (ee => ee > 0 ? Ul(ee) : le("crosshairSettings:off"))), Qe.outline > 0 && Re(le("crosshairSettings:outlineColor"), "outlineColor", Tl)]
        }), re("growOnClick", le("crosshairSettings:growOnClick")), oe && re("forGuns", le("crosshairSettings:forGuns"), le("crosshairSettings:forGunsInfo"))]
      })
    }
    var Wl = je(1504),
      Cl = je(6426),
      yl = je(6561),
      Il = je(6602),
      Hl = je(6611);
    const sl = ["sky", "grass", "stone", "sand", "snow", "night"],
      bl = "4rem";

    function dl(ee) {
      return {
        backgroundImage: `url(${ee})`,
        backgroundSize: `${bl} ${bl}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function kl(ee) {
      return {
        ...(() => {
          switch (ee) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return dl(Cl);
            case "stone":
              return dl(yl);
            case "sand":
              return dl(Il);
            case "snow":
              return dl(Hl);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function Ol(ee) {
      return Object.freeze({
        ...tl.g,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...ee
      })
    }
    const Xl = [{
        id: "default",
        settings: tl.g
      }, {
        id: "cross",
        settings: Ol({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: Ol({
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
        settings: Ol({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: Ol({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: Ol({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: Ol({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: Ol({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      xl = ["growOnClick", "forGuns"];
    var El = je(37047);

    function Vl(ee) {
      let {
        label: Qe,
        selected: je,
        onClick: le,
        className: Me,
        style: ae,
        children: ne
      } = ee;
      return (0, ie.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": je,
        title: Qe,
        "aria-label": Qe,
        "data-pad-focusable": !0,
        className: Re()("CrosshairBackdropSwatch", Me, {
          Selected: je
        }),
        style: ae,
        onClick: le,
        children: ne
      })
    }

    function ul(ee) {
      let {
        backdrop: Qe,
        onChange: je,
        game: le
      } = ee;
      const {
        t: Me
      } = (0, Ye.F)();
      return (0, ie.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": Me("crosshairSettings:background"),
        children: [le && (0, ie.jsx)(Vl, {
          label: Me("crosshairSettings:bg_game"),
          selected: le.selected,
          onClick: le.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, ie.jsx)(ne.e, {
            name: "cube"
          })
        }), sl.map((ee => (0, ie.jsx)(Vl, {
          label: Me(`crosshairSettings:bg_${ee}`),
          selected: !(null !== le && void 0 !== le && le.selected) && ee === Qe,
          style: kl(ee),
          onClick: () => {
            je(ee)
          }
        }, ee)))]
      })
    }

    function Zl(ee) {
      let {
        settings: Qe,
        touch: je,
        backdrop: le,
        onChange: Me
      } = ee;
      const {
        t: ae
      } = (0, Ye.F)(), ne = function(ee) {
        var Qe;
        return null !== (Qe = Xl.find((Qe => (0, tl.r)(Qe.settings, ee, xl)))) && void 0 !== Qe ? Qe : null
      }(Qe);
      return (0, ie.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": ae("crosshairSettings:presets"),
        children: Xl.map((ee => {
          const Ye = (null === ne || void 0 === ne ? void 0 : ne.id) === ee.id;
          return (0, ie.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": Ye,
            "data-pad-focusable": !0,
            className: Re()("CrosshairPreset", {
              Selected: Ye
            }),
            onClick: () => {
              Me(function(ee, Qe) {
                return {
                  ...Qe.settings,
                  growOnClick: ee.growOnClick,
                  forGuns: ee.forGuns
                }
              }(Qe, ee))
            },
            children: [(0, ie.jsx)("div", {
              className: "CrosshairPresetStage",
              style: kl(le),
              children: (0, ie.jsx)(El.d, {
                settings: ee.settings,
                touch: je,
                inPreview: !0
              })
            }), (0, ie.jsx)("div", {
              className: "CrosshairPresetName",
              children: ae(`crosshairSettings:preset_${ee.id}`)
            })]
          }, ee.id)
        }))
      })
    }
    var Dl = je(2045);

    function eM(ee, Qe) {
      const [je, Me] = (0, le.useState)(!1), ae = () => {
        Me(!1)
      }, [Re, ne] = (0, le.useState)(!1), Ye = (0, le.useRef)({
        growOnClick: ee.growOnClick,
        forGuns: ee.forGuns
      });
      (0, le.useEffect)((() => {
        const Qe = Ye.current;
        Ye.current = {
          growOnClick: ee.growOnClick,
          forGuns: ee.forGuns
        }, (ee.growOnClick && !Qe.growOnClick || ee.forGuns && !Qe.forGuns) && ne(!0)
      }), [ee.growOnClick, ee.forGuns]), (0, le.useEffect)((() => {
        if (!Re) return;
        const ee = setTimeout((() => {
          ne(!1)
        }), 600);
        return () => {
          clearTimeout(ee)
        }
      }), [Re]);
      const re = je || Re;
      return {
        view: {
          pressed: re,
          spread: re && ee.forGuns && !ee.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: ee => {
            !ee.target.closest(Qe) && (0, Dl.d)(ee.currentTarget, ee.pointerId) && Me(!0)
          },
          onPointerUp: ae,
          onPointerCancel: ae,
          onLostPointerCapture: ae
        }
      }
    }

    function QM(ee) {
      let {
        settings: Qe,
        touch: je,
        backdrop: le,
        className: Me,
        children: ae,
        label: ne
      } = ee;
      const Ye = eM(Qe, ".CrosshairStageControls");
      return (0, ie.jsxs)("div", {
        className: Re()("CrosshairStage", Me),
        style: kl(le),
        ...Ye.handlers,
        children: [(0, ie.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": ne,
          children: (0, ie.jsx)(El.d, {
            settings: Qe,
            touch: je,
            inPreview: !0,
            ...Ye.view
          })
        }), ae]
      })
    }
    const jM = "crosshairFullScreen";

    function lM(ee) {
      let {
        settings: Qe,
        touch: je,
        backdrop: ae,
        onBackdrop: re,
        inGame: Ke,
        onChange: Ae,
        onClose: we
      } = ee;
      const {
        t: fe
      } = (0, Ye.F)(), Ne = (0, le.useRef)(null);
      (0, Wl.u)("popup", Ne, we),
      function(ee) {
        const Qe = (0, le.useRef)(ee);
        Qe.current = ee, (0, le.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [jM]: !0
          }, "");
          let ee = !1;
          const je = () => {
            ee = !0, Qe.current()
          };
          return window.addEventListener("popstate", je), () => {
            var Qe;
            window.removeEventListener("popstate", je), !ee && null !== (Qe = window.history.state) && void 0 !== Qe && Qe[jM] && window.history.back()
          }
        }), [])
      }(we);
      const Pe = (0, le.useRef)(we);
      Pe.current = we, (0, le.useEffect)((() => {
        function ee(ee) {
          "Escape" === ee.key && (ee.stopPropagation(), Pe.current())
        }
        return window.addEventListener("keydown", ee, !0), () => {
          window.removeEventListener("keydown", ee, !0)
        }
      }), []);
      const me = eM(Qe, ".CrosshairFullScreenPanel"),
        [pe, ce] = (0, le.useState)(!0),
        ve = pe && Ke;
      (0, le.useEffect)((() => {
        if (ve) return Be.d.set({
          crosshairGameView: !0
        }), () => {
          Be.d.set({
            crosshairGameView: !1
          })
        }
      }), [ve]);
      const [Se, he] = (0, le.useState)(!0);
      return (0, Me.createPortal)((0, ie.jsxs)("div", {
        ref: Ne,
        className: "CrosshairFullScreen",
        style: ve ? void 0 : kl(ae),
        ...me.handlers,
        children: [(0, ie.jsx)(El.d, {
          settings: Qe,
          touch: je,
          inEditor: !0,
          ...me.view
        }), (0, ie.jsxs)("div", {
          className: Re()("CrosshairFullScreenPanel", {
            Collapsed: !Se
          }),
          children: [(0, ie.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, ie.jsx)(ul, {
              backdrop: ae,
              onChange: ee => {
                ce(!1), re(ee)
              },
              game: Ke ? {
                selected: ve,
                onSelect: () => {
                  ce(!0)
                }
              } : void 0
            }), (0, ie.jsx)(oe.$, {
              className: "CrosshairPanelToggle",
              ariaLabel: fe(Se ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                he(!Se)
              },
              children: (0, ie.jsx)(ne.e, {
                name: Se ? "caret-up" : "pen"
              })
            }), (0, ie.jsx)(oe.i, {
              className: "CrosshairFullScreenDone",
              onClick: we,
              padDefaultFocus: !0,
              children: fe("crosshairSettings:done")
            })]
          }), Se && (0, ie.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, ie.jsx)(Zl, {
              settings: Qe,
              touch: je,
              backdrop: ae,
              onChange: Ae
            }), (0, ie.jsx)(Jl, {
              settings: Qe,
              onChange: Ae
            })]
          })]
        })]
      }), document.body)
    }
    var MM = je(4811),
      aM = je(37054);

    function RM(ee) {
      let {
        settings: Qe,
        onChange: je
      } = ee;
      const {
        t: Me
      } = (0, Ye.F)(), ae = (0, aM.l)(Qe), [re, Ke] = (0, MM.g)(), [Ae, we] = (0, le.useState)(!1), fe = (0, le.useRef)(null), [Ne, Pe] = (0, MM.g)(), [me, pe] = (0, le.useState)(!1);
      return (0, ie.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, ie.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, ie.jsxs)(oe.$, {
            className: Re()("CrosshairCopy", {
              ActiveSecondaryButton: re
            }),
            onClick: () => {
              (0, MM.f)(ae, {
                useShareSheet: !1,
                onOutcome: ee => {
                  we("failed" === ee), "copied" === ee && Ke()
                }
              })
            },
            children: [(0, ie.jsx)(ne.e, {
              name: re ? "check" : "copy"
            }), " ", Me(re ? "general:copied" : "crosshairSettings:copy")]
          }), (0, ie.jsx)(Fe.b, {
            className: "CrosshairPaste",
            domRef: fe,
            ariaLabel: Me("crosshairSettings:paste"),
            placeholderText: Me("crosshairSettings:paste"),
            onValueChange: ee => {
              const Qe = (0, aM.h)(ee);
              pe(!Qe && ee.trim().length >= aM.e), Qe && (je(Qe), fe.current.value = "", Pe())
            }
          })]
        }), Ae && (0, ie.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: ae,
          "aria-label": Me("crosshairSettings:copy"),
          onFocus: ee => {
            ee.currentTarget.select()
          }
        }), (0, ie.jsxs)("div", {
          "aria-live": "polite",
          children: [me && (0, ie.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: Me("crosshairSettings:pasteInvalid")
          }), Ne && !me && (0, ie.jsx)("div", {
            className: "CrosshairShareNote",
            children: Me("crosshairSettings:applied")
          })]
        })]
      })
    }
    var nM = je(37056);
    let YM = "sky";

    function rM(ee) {
      let {
        showing: Qe
      } = ee;
      const {
        t: je
      } = (0, Ye.F)(), {
        isTouchScreen: Me,
        gameState: ae,
        clientEscMenuOptions: Re
      } = (0, Be.n)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), re = (0, nM.i)(), [Ke, Ae] = (0, le.useState)(YM), we = ee => {
        YM = ee, Ae(ee)
      }, [fe, Ne] = (0, le.useState)(!1);
      return (0, le.useEffect)((() => {
        Qe || Ne(!1)
      }), [Qe]), (0, ie.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, ie.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, ie.jsx)(QM, {
            className: "CrosshairPreviewStage",
            settings: re,
            touch: Me,
            backdrop: Ke,
            label: je("crosshairSettings:preview"),
            children: (0, ie.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, ie.jsx)(ul, {
                backdrop: Ke,
                onChange: we
              }), (0, ie.jsxs)(oe.$, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  Ne(!0)
                },
                children: [(0, ie.jsx)(ne.e, {
                  name: "expand"
                }), " ", je("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, ie.jsx)("div", {
          className: "SettingBox",
          children: (0, ie.jsx)(Zl, {
            settings: re,
            touch: Me,
            backdrop: Ke,
            onChange: nM.d
          })
        }), (0, ie.jsx)(RM, {
          settings: re,
          onChange: nM.d
        }), Me && (0, ie.jsx)(Fl.e, {
          note: (0, Gl.g)(Me, Re.touchActionButtons) ? je("crosshairSettings:touchNote") : void 0
        }), (0, ie.jsx)(Jl, {
          settings: re,
          onChange: nM.d
        }), fe && (0, ie.jsx)(lM, {
          settings: re,
          touch: Me,
          backdrop: Ke,
          onBackdrop: we,
          inGame: "inGame" === ae,
          onChange: nM.d,
          onClose: () => {
            Ne(!1)
          }
        })]
      })
    }
    var oM = je(11203),
      KM = je(1718),
      iM = je(7044),
      AM = je(37063),
      wM = je(5762),
      fM = je(2328),
      NM = je(37071),
      PM = je(11323),
      mM = je(1143);
    const pM = (0, le.memo)((function() {
      const {
        clientEscMenuOptions: ee
      } = (0, Be.n)(["clientEscMenuOptions"]), {
        recording: Qe,
        clipping: je,
        hasClipBuffer: Me
      } = (0, Nj.m)("replayRecorder"), ae = (0, Nj.i)("connectedGame", (ee => ee.replay)), ne = (0, wM.k)(), Ye = !1 === (0, pe.k)("canRecordReplays"), re = !(0, NM.i)();
      (0, le.useEffect)((() => {
        Se.gameBridge.send("setRecorderPrefs", {
          clipping: ee.enableClipping,
          clipSeconds: ee.clipDurationSeconds
        })
      }), [ee.enableClipping, ee.clipDurationSeconds]);
      const Ke = ne || ae,
        Ae = !Ke && !Ye && !re,
        we = Qe || Ae,
        fe = Ae,
        Ne = fe && je && !Qe;

      function Pe() {
        we && Se.gameBridge.send("toggleRecording", null)
      }
      return (0, ie.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, ie.jsxs)("div", {
          className: "SettingBox",
          children: [(0, ie.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: Qe ? (0, ie.jsxs)(ie.Fragment, {
              children: [(0, ie.jsxs)(oe.T, {
                className: "ReplayViewerCategoryButton",
                onClick: Pe,
                disabled: !we,
                children: [(0, ie.jsx)("span", {
                  children: "Stop Recording"
                }), (0, ie.jsx)(fM.b, {
                  noaAction: "recordGame"
                })]
              }), (0, ie.jsx)(AM.d, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, ie.jsxs)(oe.i, {
              className: "ReplayViewerCategoryButton",
              onClick: Pe,
              disabled: !we,
              children: [(0, ie.jsx)("span", {
                children: "Start Recording"
              }), (0, ie.jsx)(fM.b, {
                noaAction: "recordGame"
              })]
            })
          }), re && (0, ie.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: PM.e.appCantSave.text
          }), Ye && !re && (0, ie.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), Ke && !Qe && !re && (0, ie.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, ie.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, ie.jsx)(te.d, {
            label: "Enable clipping",
            checked: ee.enableClipping,
            disabled: !fe,
            onClick: function(ee) {
              fe && Be.d.setClientEscMenuOptions({
                enableClipping: ee
              })
            },
            className: Re()({
              SettingBoxDisabled: !fe
            })
          }), (0, ie.jsx)(te.i, {
            name: "Clip duration (seconds)",
            min: mM.i,
            max: mM.g,
            step: mM.c,
            initValue: ee.clipDurationSeconds,
            onChange: function(ee) {
              Be.d.setClientEscMenuOptions({
                clipDurationSeconds: ee
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !fe || !ee.enableClipping
          })]
        }), (0, ie.jsxs)("div", {
          className: "SettingBox",
          children: [(0, ie.jsxs)(oe.i, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              Ne && Se.gameBridge.send("saveClip", null)
            },
            disabled: !Ne,
            children: [(0, ie.jsx)("span", {
              children: "Record clip"
            }), (0, ie.jsx)(fM.b, {
              noaAction: "recordClip"
            })]
          }), ee.enableClipping && !Me && fe && !Qe && (0, ie.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), Qe && (0, ie.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, ie.jsxs)("div", {
          className: "SettingBox",
          children: [(0, ie.jsxs)(oe.i, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, wM.h)(!0), Be.d.set({
                openEverythingMenuName: null
              })
            },
            disabled: ne,
            children: [(0, ie.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, ie.jsx)(fM.b, {
              noaAction: "replayViewerOpen"
            })]
          }), ne && (0, ie.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, ie.jsxs)("div", {
          className: "SettingBox",
          children: [(0, ie.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, ie.jsx)("iframe", {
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
    var cM = je(4558);

    function vM() {
      return Promise.all([je.e(101), je.e(164), je.e(162), je.e(158)]).then((() => je(45490))).then((ee => ({
        default: ee.ShaderPackCategory
      })), (ee => (console.error("Failed to load the shader pack settings", ee), {
        default: SM
      })))
    }

    function SM() {
      const {
        t: ee
      } = (0, Ye.F)();
      return (0, ie.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: ee("shaderPack:tabLoadFailed")
      })
    }
    var hM = je(1704),
      GM = je(856);
    const FM = /party\s*voice/i;
    let gM = !1;

    function tM(ee) {
      return Object.keys(ee).some((ee => ee.startsWith("__reactFiber$")))
    }
    const BM = ".MenuSideBarBody, .MenuSideBarSection";

    function zM(ee) {
      var Qe;
      return (null !== (Qe = ee.textContent) && void 0 !== Qe ? Qe : "").replace(/\s+/g, " ").trim()
    }

    function LM(ee) {
      for (const Qe of function(ee) {
          const Qe = new Set;
          for (const je of ee.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) Qe.add(je);
          for (const je of [ee, ...ee.querySelectorAll(BM)])
            for (const ee of je.children) Qe.add(ee);
          return [...Qe]
        }(ee))
        if (!tM(Qe) || !Qe.matches(BM) && FM.test(zM(Qe))) return Qe;
      return null
    }

    function TM(ee) {
      return ee.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const UM = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function qM(ee) {
      const Qe = document.createTreeWalker(ee, NodeFilter.SHOW_TEXT, {
        acceptNode: ee => {
          var Qe, je;
          return UM.has(null !== (Qe = null === (je = ee.parentElement) || void 0 === je ? void 0 : je.tagName.toUpperCase()) && void 0 !== Qe ? Qe : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let ae = Qe.nextNode(); null !== ae; ae = Qe.nextNode()) {
        var je;
        const ee = (null !== (je = ae.textContent) && void 0 !== je ? je : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== ee) {
          var le, Me;
          return (null !== (le = null === (Me = ee.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === Me ? void 0 : Me[0]) && void 0 !== le ? le : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function JM(ee, Qe) {
      const je = TM(Qe).slice(0, 40) || "blank";
      return `${(TM(ee.toLowerCase())||"none").slice(0,Math.max(23,GM.R-1-je.length))}:${je}`.slice(0, GM.R)
    }

    function WM(ee, Qe) {
      const je = 10 ** Qe;
      return Math.round(ee * je) / je
    }

    function CM(ee, Qe) {
      return `${WM(ee,1)}x${WM(Qe,1)}`
    }

    function yM(ee, Qe, je, le) {
      return `${CM(ee,Qe)}+${WM(je,1)}+${WM(le,1)}`
    }

    function IM() {
      var ee, Qe;
      const je = [`inner ${CM(window.innerWidth,window.innerHeight)}`, `screen ${CM(window.screen.width,window.screen.height)}`],
        le = window.visualViewport;
      le && je.push(`visual ${yM(le.width,le.height,le.offsetLeft,le.offsetTop)}@${WM(le.scale,2)}`), je.push(`dpr ${WM(window.devicePixelRatio,2)}`, "fullscreen " + ((0, fj.p)() ? "yes" : "no"));
      const Me = null === (ee = window.screen.orientation) || void 0 === ee ? void 0 : ee.type;
      Me && je.push(`orientation ${Me}`);
      const ae = null !== (Qe = document.getElementById("wasm-game-canvas")) && void 0 !== Qe ? Qe : document.getElementById("noa-canvas");
      if (ae) {
        const ee = ae.getBoundingClientRect(),
          Qe = "hidden" === getComputedStyle(ae).visibility ? " hidden" : "";
        je.push(`canvas ${yM(ee.width,ee.height,ee.left,ee.top)}${Qe}`)
      } else je.push("canvas none");
      return je.join(" ")
    }
    let HM = null;
    const sM = ["bug", "feedback"],
      bM = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      dM = ["idea", "balance", "like", "dislike", "other"],
      kM = {
        bug: bM,
        feedback: dM
      },
      OM = ["minor", "moderate", "urgent"];
    const XM = ["image/png", "image/jpeg", "image/webp"],
      xM = [...XM, "video/mp4", "video/webm"];
    const EM = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      VM = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var uM = je(37079),
      ZM = je(1441);
    const DM = 1024 * Number.parseInt("32KB", 10),
      ea = ["recentErrors", "deviceLines"];

    function Qa(ee) {
      var Qe;
      return (new TextEncoder).encode(null !== (Qe = JSON.stringify(ee)) && void 0 !== Qe ? Qe : "").length
    }

    function ja(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var ee, Qe;
          const je = null !== (ee = null === (Qe = qe.userContextManager.peekCurrentUserContext()) || void 0 === Qe ? void 0 : Qe.getMetricsCookies()) && void 0 !== ee ? ee : null;
          return DM - (null === je ? 4096 : Qa(je) + 512)
        }(),
        je = ee;
      for (const le of ea) {
        if (Qa(je) <= Qe) break;
        const ee = {
          ...je.context
        };
        delete ee[le], je = {
          ...je,
          context: ee
        }
      }
      return je
    }
    var la = je(742),
      Ma = je(430),
      aa = je(1823),
      Ra = je(2060),
      na = je(5222),
      Ya = je(1624),
      ra = je(1048);
    async function oa(ee, Qe) {
      let je;
      const le = new Promise((ee => {
        je = setTimeout((() => {
          ee(!1)
        }), Qe)
      }));
      try {
        return await Promise.race([ee.then((() => !0)), le])
      } finally {
        clearTimeout(je)
      }
    }
    var Ka = je(1039),
      ia = je(1626),
      Aa = je(2201);
    async function wa(ee) {
      const Qe = EM,
        le = (0, ra.c)(),
        Me = {
          build: "" === le ? String(la.b) : `${la.b}+${le}`,
          client: ll.l.client,
          site: Ue.siteUsed,
          userAgent: navigator.userAgent.slice(0, Qe.userAgentLength),
          language: vQ.h.get().getCurrentLanguageCode()
        },
        ae = (0, Ka.peekVisitSessionId)();
      null !== ae && (Me.visitSessionId = ae);
      const Re = (0, aa.b)().route.slice(0, Qe.routeLength);
      "" !== Re && (Me.route = Re), Me.viewport = function() {
        var ee;
        return null !== (ee = HM) && void 0 !== ee ? ee : IM()
      }().slice(0, Qe.stringLength);
      const ne = (0, na.i)();
      null !== ne && (Me.replayRecordingId = ne);
      const Ye = Ra.appBridge.appHello;
      if (Ye) {
        Me.app = {
          platform: Ye.platform
        };
        const ee = [Ye.appVersion, "" === Ye.build ? "" : `(${Ye.build})`].filter(Boolean).join(" ");
        "" !== ee && (Me.app.version = ee.slice(0, Qe.stringLength))
      }
      const re = (0, ia.m)();
      null !== re.renderBackend && (Me.renderBackend = re.renderBackend.slice(0, Qe.stringLength));
      const oe = (0, Ya.d)();
      if (null !== oe.gameNameWithVariation) {
        Me.game = oe.gameNameWithVariation, null !== oe.lobbyName && (Me.lobby = (0, Ma.J)(oe.lobbyName) ? String(oe.lobbyName) : "private");
        const ee = function(ee) {
          if (null !== ee) try {
            return new URL(ee).host || void 0
          } catch {
            return
          }
        }(oe.websocketUrl);
        void 0 !== ee && (Me.serverId = ee.slice(0, Qe.stringLength)), null !== re.fps && (Me.fps = Math.round(10 * re.fps) / 10), null !== re.pingMs && (Me.pingMs = Math.round(re.pingMs))
      } else void 0 !== ee && "" !== ee && (Me.game = ee.slice(0, Qe.stringLength));
      const Ke = function() {
        const ee = EM.recentErrorFieldLength;
        return (0, Aa.o)().slice(-EM.recentErrors).map((Qe => {
          let {
            atMs: je,
            kind: le,
            code: Me,
            message: ae,
            fingerprint: Re
          } = Qe;
          const ne = {
            atMs: Math.round(je),
            kind: le.slice(0, ee),
            code: Me.slice(0, ee),
            message: ae
          };
          return null !== Re && (ne.fingerprint = Re), ne
        }))
      }();
      Ke.length > 0 && (Me.recentErrors = Ke);
      const ie = await async function() {
        let ee;
        return await oa((async () => {
          const Qe = await je.e(38).then((() => je(36845)));
          await oa(Qe.clientHintsRead, 300), ee = Qe.debugDeviceLines().slice(0, EM.deviceLines).map((ee => ee.slice(0, EM.deviceLineLength)))
        })().catch((ee => {
          console.warn("The player report's device lines didn't load", ee)
        })), 1500), ee
      }();
      return void 0 !== ie && (Me.deviceLines = ie), Me
    }
    var fa = je(957),
      Na = je(1583);
    let Pa = null,
      ma = !1,
      pa = null,
      ca = 0;
    const va = new Set;

    function Sa() {
      return !0 === Pa && !ma
    }

    function ha() {
      for (const Qe of [...va]) try {
        Qe()
      } catch (ee) {
        console.warn("A player report listener threw", ee)
      }
    }

    function Ga() {
      return null !== pa || null !== Pa || performance.now() < ca || (pa = (0, Na.n)(fa.v).catch((ee => (console.warn("The player reports flag couldn't be read", ee), null))).then((ee => {
        if (pa = null, null === ee) return void(ca = performance.now() + 6e4);
        const Qe = Sa();
        Pa = ee, Sa() !== Qe && ha()
      }))), Sa()
    }

    function Fa(ee) {
      const {
        maxAttachments: Qe,
        contentTypes: je
      } = function(ee) {
        return ee ? {
          maxAttachments: 2,
          contentTypes: XM
        } : {
          maxAttachments: 5,
          contentTypes: xM
        }
      }(ee);
      return {
        maxFiles: Qe,
        contentTypes: je,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function ga() {
      return Fa(function() {
        var ee;
        const Qe = null === (ee = qe.userContextManager.peekCurrentUserContext()) || void 0 === ee ? void 0 : ee.signedInAccountId();
        return void 0 === Qe || null === Qe
      }())
    }

    function ta(ee, Qe) {
      let {
        kind: je,
        category: le,
        severity: Me,
        text: ae,
        files: Re
      } = ee;
      if (!(je in kM)) return "invalid";
      if (!kM[je].includes(le)) return "badCategory";
      if (! function(ee, Qe) {
          return void 0 === Qe || null === Qe ? "bug" !== ee : OM.includes(Qe)
        }(je, Me)) return "badSeverity";
      if (ae.length < Qe.minTextLength) return "textTooShort";
      if (ae.length > Qe.maxTextLength) return "textTooLong";
      if (Re.length > Qe.maxFiles) return "tooManyAttachments";
      for (const ne of Re) {
        if (!Qe.contentTypes.includes(ne.type)) return "attachmentTypeNotAllowed";
        if (ne.size < 1) return "invalid";
        if (ne.size > Qe.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function Ba(ee, Qe) {
      const je = new Set,
        le = new Set;
      return await Promise.all(ee.map((async ee => {
        const Me = Qe[ee.index];
        void 0 === Me || le.has(ee.index) || (le.add(ee.index), await async function(ee, Qe) {
          try {
            const je = await fetch(ee.uploadUrl, {
                method: "PUT",
                headers: ee.headers,
                body: Qe,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, ZM.A)(uM.t + (0, uM.u)(Qe.size))
              }),
              le = je.ok || 412 === je.status;
            return le || console.warn(`A player report attachment's upload was answered ${je.status}`), le
          } catch (je) {
            return console.warn("A player report attachment didn't upload", je instanceof Error ? je.name : ""), !1
          }
        }(ee, Me) && je.add(ee.index))
      }))), Qe.flatMap(((ee, Qe) => je.has(Qe) ? [] : [Qe]))
    }

    function za(ee) {
      if (!(ee instanceof Ze.c)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === ee.httpCode) {
        const Qe = ee.responseBody,
          je = function(ee) {
            return "string" === typeof ee && VM.includes(ee)
          }(null === Qe || void 0 === Qe ? void 0 : Qe.reason) ? Qe.reason : "invalid";
        return "disabled" === je ? (function() {
          const ee = Sa();
          ma = !0, ee && ha()
        }(), {
          ok: !1,
          reason: je
        }) : "rateLimited" === je ? {
          ok: !1,
          reason: je
        } : {
          ok: !1,
          reason: "refused",
          refusal: je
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

    function La(ee) {
      return (0, qe.postJsonWithMetricsCookiesAndJsonResponse)(`${VQ.clientSideServerUrls.indexUrl}/index/player-report/submit`, ee, {
        retries: 0
      })
    }
    async function Ta(ee) {
      try {
        if (!1 === Pa || ma) return {
          ok: !1,
          reason: "disabled"
        };
        const je = {
            ...ee,
            text: ee.text.trim(),
            files: [...ee.files]
          },
          le = ta(je, ga());
        if (null !== le) return {
          ok: !1,
          reason: "refused",
          refusal: le
        };
        const Me = je.files.map((ee => ({
            contentType: ee.type,
            byteLength: ee.size
          }))),
          ae = await wa(je.game).catch((ee => (console.warn("A player report's context couldn't be read", ee), {}))),
          Re = {
            kind: je.kind,
            category: je.category,
            text: je.text,
            attachments: Me,
            context: ae
          };
        let ne;
        void 0 !== je.severity && (Re.severity = je.severity);
        try {
          ne = await async function(ee) {
            const Qe = ja(ee);
            try {
              return await La(Qe)
            } catch (je) {
              const le = ja(ee, 0);
              if (!(je instanceof Ze.c) || 413 !== je.httpCode || JSON.stringify(le) === JSON.stringify(Qe)) throw je;
              return await La(le)
            }
          }(Re)
        } catch (Qe) {
          return za(Qe)
        }
        const Ye = !0 === ne.attachmentsRefused,
          re = Ye ? [] : await Ba(Array.isArray(ne.uploads) ? ne.uploads : [], je.files);
        return {
          ok: !0,
          reportId: String(ne.reportId),
          attachmentsFailed: re.length,
          attachmentsRefused: Ye
        }
      } catch (je) {
        return console.warn("A player report couldn't be sent", je instanceof Error ? je.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var Ua = je(4521);
    const qa = {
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
    let Ja = qa,
      Wa = null,
      Ca = 0;

    function ya() {
      var ee;
      const Qe = qe.userContextManager.peekCurrentUserContextOwner();
      return null === Qe ? null : null !== (ee = Qe.signedInAccountId()) && void 0 !== ee ? ee : "guest"
    }

    function Ia(ee, Qe) {
      return ee.kind === Qe.kind && ee.categories.bug === Qe.categories.bug && ee.categories.feedback === Qe.categories.feedback && ee.severities.bug === Qe.severities.bug && ee.severities.feedback === Qe.severities.feedback && ee.text === Qe.text && ee.game === Qe.game
    }

    function Ha() {
      const ee = ya();
      return null !== ee && null !== Wa && ee !== Wa && ba(), {
        opened: Ja,
        owner: null !== ee && void 0 !== ee ? ee : Wa,
        confirmedSends: Ca
      }
    }

    function sa(ee, Qe) {
      Ja = function(ee) {
        let {
          categories: Qe,
          text: je,
          game: le
        } = ee;
        return null === Qe.bug && null === Qe.feedback && "" === je && "" === le
      }(ee) ? qa : ee, Wa = null !== Qe && void 0 !== Qe ? Qe : ya()
    }

    function ba() {
      Ja = qa, Wa = null
    }
    const da = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      ka = {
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
      Oa = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      Xa = {
        minor: "feedback:severityMinor",
        moderate: "feedback:severityModerate",
        urgent: "feedback:severityUrgent"
      },
      xa = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      Ea = 1048576;

    function Va(ee) {
      return ee.contentTypes.some((ee => ee.startsWith("video/")))
    }

    function ua(ee) {
      return {
        min: String(ee.minTextLength),
        max: String(ee.maxFiles),
        size: String(Math.floor(ee.maxFileBytes / Ea))
      }
    }
    const Za = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function Da(ee, Qe) {
      return "attachmentTypeNotAllowed" !== ee || Va(Qe) ? Za[ee] : "feedback:fileTypeImages"
    }
    var eR = je(5275);
    const QR = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function jR(ee) {
      var Qe;
      const je = null === (Qe = /\.([a-z0-9]+)$/i.exec(ee.name)) || void 0 === Qe ? void 0 : Qe[1].toLowerCase(),
        le = "" === ee.type && void 0 !== je ? QR[je] : void 0;
      return void 0 === le ? ee : new File([ee], ee.name, {
        type: le,
        lastModified: ee.lastModified
      })
    }

    function lR(ee, Qe) {
      return ee.contentTypes.some((ee => ee === Qe))
    }

    function MR(ee) {
      let {
        files: Qe,
        onChange: je,
        limits: Me,
        disabled: ae
      } = ee;
      const {
        t: Re
      } = (0, Ye.F)(), re = (0, le.useRef)(null), [Ke, Ae] = (0, le.useState)(null), we = ua(Me);
      return (0, ie.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, ie.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, ie.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [Va(Me) && Re("feedback:attachHintClips", we), !Va(Me) && Re("feedback:attachHintImages", we)]
          }), (0, ie.jsx)("input", {
            ref: re,
            type: "file",
            accept: Me.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: ee => {
              var le;
              const ae = Array.from(null !== (le = ee.target.files) && void 0 !== le ? le : []);
              ee.target.value = "";
              const Re = function(ee, Qe, je) {
                const le = [...ee];
                let Me = null;
                for (const ae of Qe.map(jR)) {
                  let ee = null;
                  lR(je, ae.type) ? 0 === ae.size ? ee = "invalid" : ae.size > je.maxFileBytes ? ee = "attachmentTooLarge" : le.length >= je.maxFiles && (ee = "tooManyAttachments") : ee = "attachmentTypeNotAllowed", null === ee ? le.push(ae) : Me ??= ee
                }
                return {
                  files: le,
                  refusal: Me
                }
              }(Qe, ae, Me);
              Ae(Re.refusal), je(Re.files)
            }
          }), (0, ie.jsx)(oe.i, {
            className: "PlayerFeedbackAttachButton",
            disabled: ae || Qe.length >= Me.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, eR.f)(re.current)
            },
            children: Re("feedback:attach")
          })]
        }), Qe.length > 0 && (0, ie.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: Qe.map(((ee, le) => {
            return (0, ie.jsxs)("li", {
              className: "PlayerFeedbackFile",
              children: [(0, ie.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: ee.name
              }), (0, ie.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (Me = ee.size, Me >= Ea ? `${(Me/Ea).toFixed(1)} MB` : `${Math.max(1,Math.round(Me/1024))} KB`)
              }), (0, ie.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": Re("feedback:removeFile", {
                  name: ee.name
                }),
                onClick: () => {
                  Ae(null), je(Qe.filter(((ee, Qe) => Qe !== le)))
                },
                children: (0, ie.jsx)(ne.e, {
                  name: "xmark"
                })
              })]
            }, `${le}:${ee.name}`);
            var Me
          }))
        }), null !== Ke && (0, ie.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: Re(Da(Ke, Me), we)
        })]
      })
    }

    function aR(ee, Qe) {
      return ee.attachmentsRefused && Qe > 0 ? "feedback:sentWithoutAttachments" : ee.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : "feedback:sent"
    }

    function RR(ee) {
      let {
        shown: Qe,
        onSent: je
      } = ee;
      const {
        t: Me
      } = (0, Ye.F)(), {
        gameState: ae
      } = (0, Be.n)(["gameState"]), Re = ga(), [ne] = (0, le.useState)(Ha), {
        opened: re
      } = ne, [Ke, Ae] = (0, le.useState)(re.kind), [we, fe] = (0, le.useState)(re.categories), [Ne, Pe] = (0, le.useState)(re.severities), [me, pe] = (0, le.useState)(re.text), [ce, Se] = (0, le.useState)(re.game), [he, Ge] = (0, le.useState)([]), [ge, te] = (0, le.useState)(!1), [ze, Le] = (0, le.useState)(null), [Te, Ue] = (0, le.useState)(0), qe = (0, le.useRef)(!0), Je = (0, le.useRef)(Qe);
      Je.current = Qe;
      const We = (0, le.useRef)(!1),
        Ce = (0, le.useRef)(re);
      Ce.current = {
        kind: Ke,
        categories: we,
        severities: Ne,
        text: me,
        game: ce
      }, (0, le.useEffect)((() => () => {
        qe.current = !1, We.current || function(ee, Qe) {
          Qe.confirmedSends !== Ca && Ia(ee, Qe.opened) || sa(ee, Qe.owner)
        }(Ce.current, ne)
      }), [ne]);
      const ye = "bug" === Ke,
        Ie = we[Ke],
        He = Ne[Ke],
        se = me.trim(),
        be = se.length >= Re.minTextLength,
        de = null !== Ie && be && !ge,
        ke = "inGame" !== ae,
        Oe = !(0, ve.isMobileApp)(),
        Xe = ua(Re),
        xe = async () => {
          if (null === Ie || !de) return;
          te(!0), Le(null);
          const ee = ce.trim(),
            Qe = {
              kind: Ke,
              category: Ie,
              ...null === He ? {} : {
                severity: He
              },
              text: se,
              files: he,
              ...ke && "" !== ee ? {
                game: ee
              } : {}
            },
            le = Ce.current;
          let Me;
          We.current = !0, sa(le, ne.owner);
          try {
            Me = await Ta(Qe)
          } catch (Ye) {
            console.warn("The feedback form's report threw", Ye), Me = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === Me.ok) return Ca++, Ia(Ja, le) && ba(), Uj.h.showMessage({
            translationKey: aR(Me, he.length)
          }), void je();
          if (!qe.current || !Je.current) {
            const ee = "disabled" === Me.reason ? "feedback:disabled" : function(ee) {
              const Qe = ya();
              return Ia(Ja, ee) && (null === Qe || null === Wa || Qe === Wa)
            }(le) ? "feedback:failedKept" : "feedback:failed";
            Uj.h.showMessage({
              translationKey: ee
            })
          }
          if (!qe.current) return;
          const ae = function(ee, Qe) {
            switch (ee.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return Da(ee.refusal, Qe);
              default:
                return "feedback:failed"
            }
          }(Me, Re);
          We.current = !1, te(!1), Le(ae)
        }, Ee = ye ? bM.map((ee => ({
          value: ee,
          label: Me(ka[ee])
        }))) : dM.map((ee => ({
          value: ee,
          label: Me(Oa[ee])
        })));
      return (0, ie.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, ie.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: ge,
          children: (0, ie.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, ie.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, ie.jsx)(Ua.b, {
                className: "PlayerFeedbackKind",
                ariaLabel: Me("feedback:title"),
                options: sM.map((ee => ({
                  value: ee,
                  label: Me(da[ee])
                }))),
                value: Ke,
                onChange: Ae
              })
            }), (0, ie.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, ie.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Me("feedback:type")
              }), (0, ie.jsx)(wj.c, {
                options: Ee,
                value: null !== Ie && void 0 !== Ie ? Ie : "",
                placeholder: Me("feedback:chooseType"),
                disabled: ge,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: ee => {
                  if (ye && "social" === ee.value) return Ue(Te + 1), void
                  function(ee) {
                    "inGame" === ee ? (Be.d.set({
                      openEverythingMenuName: ZQ.r.LOBBY_LEADERBOARD
                    }), Uj.h.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : ve.featureFlags.useSocialFeatures ? (Be.d.set({
                      openEverythingMenuName: ZQ.r.SOCIAL
                    }), Uj.h.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : Uj.h.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(ae);
                  fe(ye ? {
                    ...we,
                    bug: ee.value
                  } : {
                    ...we,
                    feedback: ee.value
                  })
                }
              }, `${Ke}-${Te}`)]
            }), (0, ie.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, ie.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Me("feedback:howBad")
              }), (0, ie.jsx)(Ua.b, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: Me("feedback:howBad"),
                options: OM.map((ee => ({
                  value: ee,
                  label: Me(Xa[ee])
                }))),
                value: He,
                onChange: ee => {
                  Pe({
                    ...Ne,
                    [Ke]: ee
                  })
                }
              })]
            }), ke && (0, ie.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, ie.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Me("general:game")
              }), (0, ie.jsx)(Fe.b, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: re.game,
                placeholderText: Me("feedback:gamePlaceholder"),
                ariaLabel: Me("feedback:gamePlaceholder"),
                onValueChange: Se
              })]
            }), (0, ie.jsx)(Fe.b, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: Re.maxTextLength,
              defaultValue: re.text,
              placeholderText: Me(xa[Ke]),
              ariaLabel: Me(xa[Ke]),
              onValueChange: pe
            }), (0, ie.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, ie.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!be && Me("feedback:tooShort", Xe), be && null === Ie && Me("feedback:chooseTypeToSend")]
              }), (0, ie.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${me.length} / ${Re.maxTextLength}`
              })]
            }), Oe && (0, ie.jsx)(MR, {
              files: he,
              onChange: Ge,
              limits: Re,
              disabled: ge
            }), ye && (0, ie.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: Me("feedback:playerReportNote")
            })]
          })
        }), null !== ze && (0, ie.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: Me(ze, Xe)
        }), (0, ie.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, ie.jsx)(oe.i, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              xe()
            },
            disabled: !de,
            loading: ge,
            children: Me("feedback:send")
          })
        })]
      })
    }

    function nR(ee) {
      let {
        showing: Qe
      } = ee;
      const [je, Me] = (0, le.useState)(0);
      return (0, le.useEffect)((() => {
        Qe && function() {
          try {
            HM = IM()
          } catch (ee) {
            HM = null, console.warn("The player report's viewport wasn't read", ee)
          }
        }()
      }), [Qe]), (0, ie.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, ie.jsx)(RR, {
          shown: Qe,
          onSent: () => {
            Me((ee => ee + 1))
          }
        }, je)
      })
    }

    function YR() {
      const [ee, Qe] = (0, le.useState)(Ga);
      return (0, le.useEffect)((() => {
        const ee = () => {
          Qe(Ga())
        };
        return ee(), je = ee, va.add(je), () => {
          va.delete(je)
        };
        var je
      }), []), ee
    }
    const rR = (0, le.lazy)((() => je.e(348).then((() => je(45475))).then((ee => ({
        default: ee.BloxdInformation
      }))))),
      oR = (0, le.lazy)(vM);

    function KR(ee) {
      return ee ? "general" : "account"
    }
    const iR = new Map,
      AR = (0, le.memo)((function(ee) {
        let {
          show: Qe,
          setBeforeResumeCallback: je
        } = ee;
        (0, ce.e)();
        const {
          gameState: Me,
          openSettingsCategory: ae
        } = (0, Be.n)(["gameState", "openSettingsCategory"]), {
          userContext: Re
        } = (0, me.c)(), {
          t: re
        } = (0, Ye.F)(), Ke = (0, Pe.d)(), Ae = YR(), we = (0, pe.k)("minChunkAddDist"), fe = "inGame" === Me, [Fe, ge] = (0, le.useState)(KR(fe)), [te, ze] = (0, le.useState)(null), [Te, qe] = (0, le.useState)([]), Je = (0, le.useRef)(function() {
          const ee = new Date,
            Qe = 6 * (ee.getMonth() + ee.getDate()) % ZQ.E.length;
          return [...ZQ.E, ...ZQ.E].slice(Qe, Qe + 6)
        }()), We = (0, le.useRef)(null), Ce = (0, le.useRef)(null), ye = (0, Gj.f)(KM.i, (0, KM.c)()), Ie = Object.keys(cM.c).filter((ee => {
          switch (ee) {
            case "replayViewer":
              return fe;
            case "developerTools":
              return Re.playerHasRank("developer") || !1;
            case "texturePack":
              return ve.featureFlags.settings.canChangeTexturePack;
            case "Uw":
              return ve.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return ve.featureFlags.useSocialFeatures || null !== Re.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== Ue.siteUsed;
            case "controller":
              return ve.featureFlags.useControllerSupport && (ye || "controller" === Fe);
            case "feedback":
              return Ae;
            default:
              return !0
          }
        }));
        (0, Gj.e)("toggleFullCoordinateOverlay", (() => {
          const ee = rl("showCoordinates") && rl("showChunkCoordinates") && rl("showFPS");
          Al("showCoordinates", !ee), Al("showChunkCoordinates", !ee), Al("showFPS", !ee), Ke()
        })), (0, Gj.e)("updatedChunkLoadDist", (() => {
          Ke()
        })), (0, le.useEffect)((() => {
          if (ze(null), null === Be.d.get("openSettingsCategory")) {
            const ee = (0, hM.k)() ? iR.get(fe) : void 0;
            ge(ee && Ie.includes(ee) ? ee : KR(fe))
          }
        }), [Qe]), (0, le.useEffect)((() => {
          if (Qe && Ce.current) return function(ee) {
            if (gM) return () => {};
            let Qe = null,
              je = null;
            const le = () => {
                var ee;
                null !== je && (clearTimeout(je), je = null), null === (ee = Qe) || void 0 === ee || ee.disconnect(), Qe = null
              },
              Me = () => {
                const Qe = LM(ee);
                null !== Qe && (gM = !0, le(), (0, dQ.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: JM(window.location.hostname, qM(Qe))
                }))
              };
            return je = setTimeout((() => {
              je = null, Me(), gM || (Qe = new MutationObserver(Me), Qe.observe(ee, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), le
          }(Ce.current)
        }), [Qe]), (0, le.useEffect)((() => {
          null !== ae && (ge(ae), iR.set(fe, ae), Be.d.set({
            openSettingsCategory: null
          }))
        }), [ae, fe]), (0, le.useLayoutEffect)((() => {
          We.current && (We.current.scrollTop = 0)
        }), [Fe, Qe]), (0, le.useEffect)((() => {
          "updateLog" === Fe && (0, Ge.b)().then(qe)
        }), [Fe]), (0, le.useEffect)((() => {
          if ((0, uj.F)(we)) return;
          const [ee, Qe] = (0, al.d)(), [je, le] = (0, dj.e)(we), Me = (0, Ml.e)(we[0], ee, je), ae = (0, Ml.e)(we[1], Qe, le);
          Se.gameBridge.send("setChunkAddDistance", {
            horizontal: Me,
            vertical: ae
          })
        }), [we]);
        const He = (0, le.useCallback)((async () => {
          te && (await te(), ze(null))
        }), [te]);

        function se() {
          Be.d.set({
            openEverythingMenuName: null
          })
        }
        return (0, le.useEffect)((() => {
          je((() => He))
        }), [He, je]), (0, ie.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: Qe ? {} : {
            display: "none"
          },
          children: [(0, ie.jsx)(Ne, {
            columnRef: Ce,
            shown: Qe,
            items: Ie.map((ee => {
              const Qe = cM.c[ee].icon;
              return {
                id: ee,
                faIcon: "string" === typeof Qe ? Qe : void 0,
                iconElement: "string" === typeof Qe ? void 0 : (0, ie.jsx)(Qe, {}),
                title: re(cM.c[ee].displayName),
                redDot: !1
              }
            })),
            selectedItemId: Fe,
            onClick: ee => {
              !async function(ee) {
                await He(), ge(ee), iR.set(fe, ee)
              }(ee)
            }
          }), (0, ie.jsxs)("div", {
            ref: We,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === Fe && (0, ie.jsx)(Kj, {
              showing: Qe,
              inGame: fe
            }), "general" === Fe && (0, ie.jsx)(vj, {
              inGame: fe
            }), "audio" === Fe && (0, ie.jsx)(Sj, {}), "notifications" === Fe && (0, ie.jsx)(bj, {}), "graphics" === Fe && (0, ie.jsx)(Sl, {
              minChunkAddDist: null !== we && void 0 !== we ? we : [2, 2],
              getValue: rl,
              onChange: Al,
              setApplySettingsCallback: ze
            }), "controls" === Fe && (0, ie.jsx)(hl.i, {}), "crosshair" === Fe && (0, ie.jsx)(rM, {
              showing: Qe
            }), "controller" === Fe && ve.featureFlags.useControllerSupport && (0, ie.jsx)(oM.b, {}), ve.featureFlags.settings.canChangeTexturePack && "texturePack" === Fe && (0, ie.jsx)(iM.c, {
              setApplySettingsCallback: ze
            }), ve.featureFlags.settings.canUseShaderPacks && "Uw" === Fe && (0, ie.jsx)(le.Suspense, {
              fallback: null,
              children: (0, ie.jsx)(oR, {
                setApplySettingsCallback: ze
              })
            }), "updateLog" === Fe && (0, ie.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, ie.jsx)("div", {
                className: "UpdateLogsContainer",
                children: Te.map(((ee, Qe) => (0, ie.jsx)(he.d, {
                  updateLog: ee,
                  index: Qe,
                  close: se
                }, Qe)))
              })
            }), "information" === Fe && (0, ie.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, ie.jsx)(le.Suspense, {
                fallback: null,
                children: (0, ie.jsx)(rR, {})
              })
            }), "alternativeDomains" === Fe && (0, ie.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, ie.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: re("settingsMenu:unblockedDomainsDescription")
              }), (0, ie.jsx)("div", {
                className: "AlternativeDomainsList",
                children: Je.current.map((ee => (0, ie.jsxs)(oe.i, {
                  onClick: () => {
                    window.open(`https://${ee}`)
                  },
                  children: [(0, ie.jsx)(ne.e, {
                    name: "arrow-up-right-from-square"
                  }), " ", ee]
                }, ee)))
              })]
            }), "replayViewer" === Fe && (0, ie.jsx)(pM, {}), "developerTools" === Fe && (0, ie.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, ie.jsx)(Le, {
                setApplySettingsCallback: ze
              })
            }), "feedback" === Fe && (0, ie.jsx)(nR, {
              showing: Qe
            }), null !== te && (0, ie.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, ie.jsx)(oe.i, {
                className: "SettingsMenuRightFooterButton",
                onClick: He,
                children: re("general:apply")
              })
            })]
          })]
        })
      }));
    var wR = je(4382),
      fR = je(1910),
      NR = je(2906),
      PR = je(5893);
    const mR = (0, le.lazy)((() => Promise.resolve().then((() => je(6351))).then((ee => (ee.needGameClientAfterPaint(), (0, wR.b)((ee => ee.loadCharacterCustomisationUI()), (ee => ee.CharacterCustomisationUI))))))),
      pR = "openCustomisationTab";

    function cR(ee) {
      var Qe, je, Me;
      let {
        show: ae
      } = ee;
      const {
        userContext: Re
      } = (0, me.c)(), ne = (0, YQ.usePurchasesAllowed)(), Ye = (0, le.useRef)(null);
      var re, oe;
      Re !== qe.NULL_USER_CONTEXT && (null === (Qe = Ye.current) || void 0 === Qe ? void 0 : Qe.whamm) !== Re.whamm && (Ye.current = {
        whamm: Re.whamm,
        mountKey: (null !== (re = null === (oe = Ye.current) || void 0 === oe ? void 0 : oe.mountKey) && void 0 !== re ? re : -1) + 1
      });
      const [Ke, Ae] = (0, le.useState)("characters"), [we, fe] = (0, le.useState)({
        tab: "characters",
        seq: 0
      }), Pe = ee => {
        fe((Qe => ({
          tab: ee,
          seq: Qe.seq + 1
        })))
      };
      (0, Gj.e)(pR, Pe);
      const pe = null !== (0, fR.i)(Date.now()),
        ce = Re.getOwnedCosmeticPacks(),
        ve = ZQ.Wb.filter((ee => "pet" === ee || "aura" === ee || "hands" === ee || "walk" === ee ? pe || (0, NR.o)(ee).some((Qe => Qe !== `${ee}_none` && (0, NR.G)(ee, Qe, ce))) : "cape" !== ee && "nameColour" !== ee || ((0, Xe.c)(Re.getPlayerRanks()) || ne || "cape" === ee && (0, NR.o)(ee).some((Qe => !(0, NR.u)(ee, Qe) && (0, NR.G)(ee, Qe, ce)))))).join(),
        Se = (0, le.useMemo)((() => ve.split(",")), [ve]);
      if (!ae) return null;
      const he = Se.map((ee => ({
        id: ee,
        faIcon: ZQ.L[ee],
        title: ZQ.M[ee],
        redDot: !1
      })));
      return (0, ie.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, ie.jsx)(Ne, {
          items: he,
          selectedItemId: Ke,
          onClick: ee => {
            Pe(ee)
          }
        }), (0, ie.jsx)("div", {
          className: "MenuBody",
          children: (0, ie.jsx)(le.Suspense, {
            fallback: (0, ie.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, ie.jsx)(ge.d, {})
            }),
            children: (0, ie.jsx)(mR, {
              sections: Se,
              jump: we,
              onSectionShown: Ae,
              noWebGlFallback: SR
            }, null !== (je = null === (Me = Ye.current) || void 0 === Me ? void 0 : Me.mountKey) && void 0 !== je ? je : 0)
          })
        })]
      })
    }

    function vR() {
      const {
        t: ee
      } = (0, Ye.F)();
      return (0, ie.jsx)("div", {
        className: "CharacterCustomisationNoWebGl SmallTextBold",
        children: ee((0, PR.g)((0, PR.d)()))
      })
    }
    const SR = (0, ie.jsx)(vR, {});
    var hR = je(1805),
      GR = je(1813),
      FR = je(37090),
      gR = je(6152),
      tR = je(5553),
      BR = je(5636),
      zR = je(11099),
      LR = je(37097),
      TR = je(37111),
      UR = je(2516),
      qR = je(6941);

    function JR(ee) {
      let {
        item: Qe,
        size: je
      } = ee;
      const {
        image: le,
        schematicId: Me,
        imageColour: ae
      } = Qe;
      if (Me) return (0, ie.jsx)("div", {
        className: "ShopSchematic",
        style: je && {
          width: `${je.width}rem`,
          height: `${je.height}rem`
        },
        children: (0, ie.jsx)(qR.b, {
          game: {
            schematicId: Me
          }
        })
      });
      var Re, Ye, re;
      if ((0, UR.g)(le)) return je ? (0, ie.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${je.width}rem`,
          height: "0",
          minHeight: `${je.height}rem`
        },
        children: (0, ie.jsx)(UR.c, {
          itemName: le,
          amount: null !== (Re = Qe.amount) && void 0 !== Re ? Re : 0,
          amountFontSize: je.height / 4 + "rem",
          enchantmentTier: null === (Ye = Qe.enchant) || void 0 === Ye ? void 0 : Ye.tier
        })
      }) : (0, ie.jsx)(UR.c, {
        itemName: le,
        amount: 0,
        enchantmentTier: null === (re = Qe.enchant) || void 0 === re ? void 0 : re.tier
      });
      const oe = le.slice(-4);
      return ".jpg" === oe || ".png" === oe ? (0, ie.jsx)(WR, {
        image: le,
        width: null === je || void 0 === je ? void 0 : je.width
      }) : (0, ie.jsx)(ne.e, {
        name: le,
        className: "SelectedItemImage",
        style: {
          color: ae
        }
      })
    }

    function WR(ee) {
      let {
        image: Qe,
        width: je
      } = ee;
      const {
        gameNameWithVariation: le
      } = (0, Nj.m)("connectedGame"), Me = Qe.endsWith(".jpg");
      return (0, ie.jsx)("img", {
        className: Re()({
          ShopPixelImage: !Me
        }),
        style: void 0 === je ? void 0 : {
          width: `${Me?1.6*je:je}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,Oe.dc)(le)}/${Qe}`,
        alt: Qe,
        draggable: !1
      })
    }
    var CR = je(2320),
      yR = je(37120),
      IR = je(1486),
      HR = je(2043),
      sR = je(11180),
      bR = je(3901),
      dR = je(3904),
      kR = je(37123);
    const OR = [{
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

    function XR(ee) {
      for (const {
          threshold: Qe,
          suffix: je
        }
        of OR)
        if (ee >= Qe) {
          const le = ee / Qe;
          return le >= 100 ? `${Math.floor(le)}${je}` : le >= 10 ? `${le.toFixed(1).replace(/\.0$/,"")}${je}` : `${le.toFixed(2).replace(/\.?0+$/,"")}${je}`
        } return String(ee)
    }
    const xR = {
        normal: "0.8em",
        big: "1em"
      },
      ER = (0, le.memo)((function(ee) {
        let {
          item: Qe,
          amount: je = 0,
          size: le = "normal",
          tier: Me = null
        } = ee;
        return (0, ie.jsx)("div", {
          className: Re()("SmpSlot", `SmpSlot-${le}`),
          children: Qe && (0, ie.jsx)(UR.c, {
            itemName: Qe,
            amount: je > 1 ? je : 0,
            amountFontSize: xR[le],
            enchantmentTier: Me
          })
        })
      }));

    function VR(ee) {
      let {
        amount: Qe,
        exact: je = !1,
        className: le
      } = ee;
      return (0, ie.jsxs)("span", {
        className: Re()("SmpGold", le),
        children: [(0, ie.jsx)("span", {
          className: "SmpCoin",
          children: (0, ie.jsx)(UR.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), je ? Qe.toLocaleString("en-US") : XR(Qe)]
      })
    }

    function uR(ee) {
      let {
        count: Qe = 5,
        grid: je = !1
      } = ee;
      return (0, ie.jsx)("div", {
        className: je ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: Qe
        }, ((ee, Qe) => (0, ie.jsxs)("div", {
          className: Re()(je ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, ie.jsx)("div", {
            className: Re()("SmpSlot", je ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, ie.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, ie.jsx)("b", {}), (0, ie.jsx)("small", {})]
          }), (0, ie.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, Qe)))
      })
    }

    function ZR(ee) {
      let {
        title: Qe,
        children: je
      } = ee;
      return (0, ie.jsxs)("div", {
        className: "SmpEmpty",
        children: [(0, ie.jsx)("b", {
          children: Qe
        }), je && (0, ie.jsx)("small", {
          children: je
        })]
      })
    }

    function DR(ee) {
      let {
        entry: Qe
      } = ee;
      return (0, ie.jsx)(ZR, {
        title: (0, ie.jsx)(CR.e, {
          text: Qe.item.customTitle
        }),
        children: (0, ie.jsx)(CR.e, {
          text: Qe.item.description
        })
      })
    }

    function en(ee) {
      return (0, ie.jsx)(Ua.b, {
        ...ee,
        className: Re()("SmpChoice", ee.className),
        reselectable: !0
      })
    }

    function Qn() {
      return (0, ie.jsx)("span", {
        className: "SmpLoader",
        children: (0, ie.jsx)(ge.d, {})
      })
    }

    function jn(ee) {
      let {
        value: Qe,
        onChange: je,
        min: Me = 1,
        max: ae,
        step: Re = 1,
        label: ne
      } = ee;
      const Ye = (0, le.useRef)(null),
        re = (0, le.useRef)(Qe);
      re.current = Qe;
      const [oe, Ke] = (0, le.useState)(null), Ae = ee => Math.max(Me, Math.min(ae, Math.floor(ee))), we = ee => {
        const Qe = re.current,
          le = "function" === typeof Re ? Re(Qe, ee) : Re,
          Me = Ae(Qe + le * ee);
        re.current = Me, je(Me)
      };
      (0, le.useEffect)((() => {
        if (null === oe) return;
        let ee;
        const Qe = () => {
            Ke(null)
          },
          je = setTimeout((() => {
            ee = setInterval((() => {
              we(oe);
              const ee = re.current;
              (oe > 0 ? ee >= ae : ee <= Me) && Qe()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", Qe), window.addEventListener("pointercancel", Qe), window.addEventListener("blur", Qe), () => {
          clearTimeout(je), clearInterval(ee), window.removeEventListener("pointerup", Qe), window.removeEventListener("pointercancel", Qe), window.removeEventListener("blur", Qe)
        }
      }), [oe]), (0, le.useEffect)((() => {
        const ee = Ye.current;
        ee && document.activeElement !== ee && ee.value !== String(Qe) && (ee.value = String(Qe))
      }), [Qe]), (0, le.useEffect)((() => {
        const ee = Ye.current;
        if (!ee) return;
        const Qe = () => {
          ee.value = String(re.current)
        };
        return ee.addEventListener("blur", Qe), () => {
          ee.removeEventListener("blur", Qe)
        }
      }), []);
      const fe = ee => (0, ie.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${ee>0?"More":"Less"} ${ne}`,
        disabled: ee > 0 ? Qe >= ae : Qe <= Me,
        onPointerDown: Qe => {
          0 === Qe.button && (we(ee), Ke(ee))
        },
        onKeyDown: Qe => {
          "Enter" !== Qe.key && " " !== Qe.key || we(ee)
        },
        onContextMenu: ee => {
          ee.preventDefault()
        },
        children: ee > 0 ? "+" : "\u2212"
      });
      return (0, ie.jsxs)("div", {
        className: "SmpStepper",
        children: [fe(-1), (0, ie.jsx)(Fe.b, {
          className: "SmpStepperInput",
          domRef: Ye,
          defaultValue: String(Qe),
          ariaLabel: ne,
          type: "text",
          blurOnEnter: !0,
          onValueChange: ee => {
            const Qe = ee.replace(/[^\d]/g, "");
            Ye.current && Qe !== ee && (Ye.current.value = Qe), "" !== Qe && je(Ae(Number(Qe)))
          }
        }), fe(1)]
      })
    }

    function Mn(ee) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, ee))) - 1))
    }
    var an = je(37130),
      Rn = je(767);
    const nn = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    Rn.z, Oe.Pc.length;
    new Map;
    var Yn = je(5422);

    function rn(ee, Qe) {
      var je;
      return Qe && (null === (je = ee[Qe]) || void 0 === je ? void 0 : je.smp) || null
    }

    function Kn(ee, Qe) {
      const je = [];
      for (const Me of (0, kR.l)(ee)) {
        var le;
        const ae = ee[Me];
        (null === (le = ae.smp) || void 0 === le ? void 0 : le.kind) === Qe && je.push({
          key: Me,
          item: ae,
          meta: ae.smp
        })
      }
      return je
    }

    function An(ee, Qe) {
      var je;
      return null !== (je = Kn(ee, Qe)[0]) && void 0 !== je ? je : null
    }
    const wn = "50% 0% 50% 0%",
      fn = [{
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

    function Nn(ee) {
      const Qe = ee - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: je,
          suffix: le
        }
        of fn)
        if (Qe >= je) return `${Math.floor(Qe/je)}${le}`;
      return "<1s"
    }

    function Pn(ee) {
      const Qe = ee.map(zR.g),
        je = [];
      return Qe.forEach(((ee, le) => {
        const Me = function(ee) {
            const Qe = ee.match(/\d+/);
            return Qe ? Number(Qe[0]) : 0
          }(ee),
          ae = le === Qe.length - 1;
        (ae || 1 === Me || 10 === Me || 100 === Me) && je.push({
          label: ee,
          quantity: Me,
          isAll: ae
        })
      })), je
    }
    let mn = null;

    function pn(ee, Qe) {
      const je = Qe.trim().toLowerCase();
      if (!je) return [];
      const le = ee => {
          if (ee === je) return 0;
          if (ee.startsWith(je)) return 1;
          const Qe = ee.indexOf(je);
          return -1 === Qe ? -1 : 2 + Qe
        },
        Me = [];
      for (const ne of ee) {
        const ee = [le(ne.lowerLabel), le(ne.lowerName)].filter((ee => -1 !== ee));
        ee.length && Me.push({
          item: ne,
          rank: Math.min(...ee)
        })
      }
      if (Me.length > 0) return Me.sort(((ee, Qe) => ee.rank - Qe.rank)).map((ee => ee.item));
      const ae = [...je],
        Re = ee => {
          let Qe = 0;
          for (const je of ae) {
            if (Qe = ee.indexOf(je, Qe), -1 === Qe) return !1;
            Qe++
          }
          return !0
        };
      return ee.filter((ee => Re(ee.lowerLabel) || Re(ee.lowerName)))
    }

    function cn(ee, Qe) {
      var je;
      return null !== (je = null === ee || void 0 === ee ? void 0 : ee[Qe]) && void 0 !== je ? je : Qe
    }

    function vn(ee, Qe) {
      const je = ee.userInput;
      return void 0 !== Qe && "dropdown" === (null === je || void 0 === je ? void 0 : je.type) && je.dropdownOptions.map(zR.g).includes(Qe) ? Qe : function(ee) {
        const Qe = ee.userInput;
        if ("dropdown" !== (null === Qe || void 0 === Qe ? void 0 : Qe.type) || 0 === Qe.dropdownOptions.length) return null;
        const je = Qe.dropdownOptions.map(zR.g);
        return Qe.initialValue && je.includes(Qe.initialValue) ? Qe.initialValue : je[je.length - 1]
      }(ee)
    }

    function Sn(ee) {
      return void 0 === ee ? "" : JSON.stringify(ee)
    }
    const hn = (0, le.createContext)(null);

    function Gn() {
      return (0, le.useContext)(hn)
    }
    var Fn = je(4820);
    const gn = (0, le.memo)((function(ee) {
        let {
          name: Qe,
          label: je,
          onPick: le
        } = ee;
        return (0, ie.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: je,
          onClick: () => {
            le(Qe)
          },
          children: [(0, ie.jsx)(ER, {
            item: Qe,
            size: "big"
          }), (0, ie.jsx)("span", {
            children: je
          })]
        })
      })),
      tn = (0, le.memo)((function(ee) {
        let {
          items: Qe,
          query: je,
          onPick: Me
        } = ee;
        const {
          t: ae
        } = (0, Ye.F)(), [Re, ne] = (0, le.useState)(new Set), re = (0, le.useMemo)((() => function(ee) {
          const Qe = new Map;
          for (const je of ee) {
            let ee = Qe.get(je.category);
            ee || (ee = [], Qe.set(je.category, ee)), ee.push(je)
          }
          return [...nn, "other"].filter((ee => Qe.has(ee))).map((ee => ({
            category: ee,
            items: Qe.get(ee)
          })))
        }(Qe)), [Qe]), oe = (0, le.useMemo)((() => pn(Qe, je).slice(0, 60)), [Qe, je]);
        return je.trim() ? 0 === oe.length ? (0, ie.jsx)(ZR, {
          title: ae("smpShop:noItemsFound", {
            query: je.trim()
          }),
          children: ae("smpShop:tryShorterName")
        }) : (0, ie.jsx)(Fn.e, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: wn,
          observerUpdateDeps: [je],
          children: oe.map((ee => (0, ie.jsx)(gn, {
            name: ee.name,
            label: ee.label,
            onPick: Me
          }, ee.name)))
        }) : (0, ie.jsx)(ie.Fragment, {
          children: re.map((ee => {
            let {
              category: Qe,
              items: je
            } = ee;
            const le = Re.has(Qe) || je.length <= 48,
              Ye = le ? je : je.slice(0, 48);
            return (0, ie.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, ie.jsxs)("h4", {
                children: [ae("other" === Qe ? "smpShop:otherItems" : `creativeInventory:${Qe}`), !le && (0, ie.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    ne(new Set([...Re, Qe]))
                  },
                  children: ae("smpShop:showAll", {
                    count: je.length
                  })
                })]
              }), (0, ie.jsx)(Fn.e, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: wn,
                observerUpdateDeps: [le],
                children: Ye.map((ee => (0, ie.jsx)(gn, {
                  name: ee.name,
                  label: ee.label,
                  onPick: Me
                }, ee.name)))
              })]
            }, Qe)
          }))
        })
      }));

    function Bn(ee, Qe) {
      const {
        searched: je,
        shown: Me,
        searchFor: ae,
        loading: Re
      } = function(ee, Qe) {
        var je;
        const Me = Gn(),
          [ae, Re] = (0, le.useState)(void 0),
          ne = (0, le.useRef)(void 0),
          Ye = (0, le.useRef)(0),
          re = (0, le.useRef)(void 0),
          oe = null !== (je = null === ee || void 0 === ee ? void 0 : ee.meta.item) && void 0 !== je ? je : null,
          Ke = !!ee && Me.isPending(ee.key);
        (0, le.useEffect)((() => {
          if (!ee || Ke || !Qe || void 0 === ae || ae === oe) return;
          const je = ae === ne.current && Me.gaveUpAt(ee.key) > Ye.current && re.current !== ae;
          (ae !== ne.current || je) && Me.act(ee.key, null !== ae && void 0 !== ae ? ae : "*", je) && (je && (re.current = ae), ne.current = ae, Ye.current = Date.now())
        }), [ee, Ke, Qe, ae, oe, Me]);
        const ie = (0, le.useCallback)((ee => {
            ne.current = void 0, re.current = void 0, Re(ee)
          }), []),
          Ae = void 0 !== ae && ae !== oe && (Ke || ne.current !== ae);
        return {
          searched: oe,
          shown: Ae ? ae : oe,
          searchFor: ie,
          loading: Ae || Ke || null !== oe && !Qe
        }
      }(ee, Qe), ne = (0, le.useMemo)((() => function() {
        var ee;
        let Qe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Me = `${(0,Yn.g)()}\x1f${Qe.join("\x1e")}\x1f${je.join("\x1e")}\x1f${JSON.stringify(le)}`;
        if ((null === (ee = mn) || void 0 === ee ? void 0 : ee.key) === Me) return mn.items;
        const ae = new Set(je),
          Re = new Set,
          ne = [],
          Ye = (ee, Qe) => {
            var je;
            if (!ee || Re.has(ee) || ae.has(ee)) return;
            Re.add(ee);
            const Me = null !== (je = le[ee]) && void 0 !== je ? je : ee;
            ne.push({
              name: ee,
              label: Me,
              lowerLabel: Me.toLowerCase(),
              lowerName: ee.toLowerCase(),
              category: Qe
            })
          };
        for (const oe of (0, an.creativeItemIds)()) {
          var re;
          (0, an.itemIsDisabled)(oe, !0, !0, !1) || (0, an.showOnlyInCreativeSearch)(oe) || Ye((0, Yn.f)(oe), null !== (re = (0, an.creativeCategoryOf)(oe)) && void 0 !== re ? re : "other")
        }
        for (const oe of Qe) Ye(oe, "other");
        return mn = {
          key: Me,
          items: ne
        }, ne
      }(null === ee || void 0 === ee ? void 0 : ee.meta.extra, null === ee || void 0 === ee ? void 0 : ee.meta.excluded, null === ee || void 0 === ee ? void 0 : ee.meta.names)), [null === ee || void 0 === ee ? void 0 : ee.meta.extra, null === ee || void 0 === ee ? void 0 : ee.meta.excluded, null === ee || void 0 === ee ? void 0 : ee.meta.names]), [Ye, re] = (0, le.useState)(""), [oe, Ke] = (0, le.useState)(0), [ie, Ae] = (0, le.useState)("recent"), we = (0, le.useCallback)((ee => {
        re(""), Ke((ee => ee + 1)), ae(ee)
      }), [ae]), fe = "browse" === ie || "" !== Ye.trim();
      return {
        searched: je,
        shown: Me,
        searchFor: ae,
        loading: Re,
        catalogue: ne,
        names: null === ee || void 0 === ee ? void 0 : ee.meta.names,
        query: Ye,
        setQuery: re,
        searchBoxKey: oe,
        pickItem: we,
        setView: Ae,
        browsing: fe
      }
    }

    function zn(ee) {
      let {
        browser: Qe,
        children: je
      } = ee;
      const {
        t: le
      } = (0, Ye.F)(), Me = Gn();
      return (0, ie.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, ie.jsx)("div", {
          className: "SmpSearch",
          children: (0, ie.jsx)(Fe.b, {
            className: "SmpSearchInput",
            placeholderText: le("smpShop:searchPlaceholder"),
            defaultValue: Qe.query,
            onValueChange: ee => {
              Qe.setQuery(ee), Qe.searched && ee.trim() && Qe.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const ee = pn(Qe.catalogue, Qe.query)[0];
              ee ? Qe.pickItem(ee.name) : Qe.query.trim() && Me.notify(le("smpShop:noItemsFound", {
                query: Qe.query.trim()
              }))
            }
          }, Qe.searchBoxKey)
        }), je]
      })
    }

    function Ln(ee) {
      let {
        browser: Qe,
        recentLabel: je,
        children: le
      } = ee;
      const {
        t: Me
      } = (0, Ye.F)();
      return (0, ie.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, ie.jsx)(en, {
          options: [{
            value: "recent",
            label: je
          }, {
            value: "browse",
            label: Me("smpShop:browseItems")
          }],
          value: Qe.browsing ? "browse" : "recent",
          onChange: Qe.setView,
          ariaLabel: Me("smpShop:show")
        }), !Qe.browsing && le]
      })
    }

    function Tn(ee) {
      let {
        item: Qe,
        names: je,
        summary: le,
        onBack: Me,
        children: ae
      } = ee;
      const {
        t: Re
      } = (0, Ye.F)();
      return (0, ie.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, ie.jsx)(oe.e, {
          className: "SmpBackButton",
          onClick: Me,
          children: Re("general:back")
        }), (0, ie.jsx)(ER, {
          item: Qe,
          size: "big"
        }), (0, ie.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, ie.jsx)("b", {
            children: cn(je, Qe)
          }), le && (0, ie.jsx)("small", {
            children: le
          })]
        }), ae]
      })
    }

    function Un(ee) {
      let {
        browser: Qe,
        className: je,
        action: le,
        above: Me,
        list: ae,
        summary: ne,
        recentLabel: Ye,
        listControls: re,
        onBack: oe
      } = ee;
      return (0, ie.jsxs)("div", {
        className: Re()("SmpScreen", je),
        children: [(0, ie.jsx)(zn, {
          browser: Qe,
          children: le
        }), Qe.shown && (0, ie.jsx)(Tn, {
          item: Qe.shown,
          names: Qe.names,
          summary: !Qe.loading && ne,
          onBack: () => {
            null === oe || void 0 === oe || oe(), Qe.searchFor(null)
          },
          children: re
        }), Me, Qe.shown ? ae : (0, ie.jsxs)(ie.Fragment, {
          children: [(0, ie.jsx)(Ln, {
            browser: Qe,
            recentLabel: Ye,
            children: re
          }), Qe.browsing ? (0, ie.jsx)(tn, {
            items: Qe.catalogue,
            query: Qe.query,
            onPick: Qe.pickItem
          }) : ae]
        })]
      })
    }

    function qn(ee, Qe) {
      const je = ee.map((ee => {
        let {
          meta: Qe
        } = ee;
        return Qe.pricePerItem
      }));
      return "min" === Qe ? Math.min(...je) : Math.max(...je)
    }
    var Jn = je(8608);
    const Wn = (0, le.memo)((function(ee) {
      var Qe;
      const {
        t: je
      } = (0, Ye.F)(), le = null === ee.seller, Me = ee.quantity * ee.pricePerItem;
      return (0, ie.jsxs)("div", {
        className: ee.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, ie.jsx)(ER, {
          item: ee.item,
          amount: ee.quantity,
          size: ee.grid ? "big" : "normal",
          tier: ee.tier
        }), (0, ie.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, ie.jsx)("b", {
            children: (0, ie.jsx)(CR.e, {
              text: null !== (Qe = ee.title) && void 0 !== Qe ? Qe : `${ee.quantity}x ${ee.item}`
            })
          }), (0, ie.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, ie.jsx)("span", {
              children: le ? je("smpShop:you") : (0, ie.jsx)(CR.e, {
                text: [{
                  entityName: ee.seller
                }]
              })
            }), (0, ie.jsx)("span", {
              children: je("smpShop:timeLeft", {
                time: Nn(ee.expiresAt)
              })
            })]
          })]
        }), (0, ie.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, ie.jsx)(VR, {
            amount: ee.pricePerItem
          }), (0, ie.jsx)("small", {
            children: je("smpShop:each")
          })]
        }), (0, ie.jsx)(oe.i, {
          className: "SmpBuyButton",
          disabled: le || !ee.canAfford && !ee.busy,
          loading: ee.busy,
          onClick: () => {
            ee.onBuy(ee.itemKey)
          },
          children: le ? je("smpShop:yours") : (0, ie.jsx)(VR, {
            amount: Me
          })
        })]
      })
    }));

    function Cn(ee) {
      let {
        view: Qe,
        onChange: je
      } = ee;
      const {
        t: le
      } = (0, Ye.F)();
      return (0, ie.jsx)(Ua.b, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: le("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, ie.jsx)(ne.e, {
            name: "list"
          }),
          ariaLabel: le("smpShop:listView")
        }, {
          value: "grid",
          label: (0, ie.jsx)(ne.e, {
            name: "grid-2"
          }),
          ariaLabel: le("smpShop:gridView")
        }],
        value: Qe,
        onChange: je
      })
    }

    function yn(ee) {
      let {
        entries: Qe,
        view: je
      } = ee;
      const {
        t: le
      } = (0, Ye.F)(), Me = Gn(), ae = "grid" === je;
      return (0, ie.jsxs)(ie.Fragment, {
        children: [!ae && (0, ie.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, ie.jsx)("span", {}), (0, ie.jsx)("span", {
            children: le("smpShop:columnItem")
          }), (0, ie.jsx)("span", {
            children: le("smpShop:columnPriceEach")
          }), (0, ie.jsx)("span", {
            children: le("smpShop:columnTotal")
          })]
        }), (0, ie.jsx)(Fn.e, {
          lazyLoadedClassName: ae ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: wn,
          observerUpdateDeps: [Qe.length],
          children: Qe.map((ee => {
            var Qe, je;
            let {
              key: le,
              item: Re,
              meta: ne
            } = ee;
            const Ye = ne.quantity * ne.pricePerItem;
            return (0, ie.jsx)(Wn, {
              itemKey: le,
              item: ne.item,
              title: Re.customTitle,
              quantity: ne.quantity,
              pricePerItem: ne.pricePerItem,
              seller: ne.seller,
              expiresAt: ne.expiresAt,
              tier: null !== (Qe = null === (je = Re.enchant) || void 0 === je ? void 0 : je.tier) && void 0 !== Qe ? Qe : null,
              busy: Me.isPending(le) || null !== ne.seller && !1 === Re.canBuy,
              canAfford: Me.canAfford(Re, Ye),
              grid: ae,
              onBuy: Me.act
            }, le)
          }))
        }, je)]
      })
    }
    const In = [1, 10, 100],
      Hn = [1, 10, 100, 999];

    function sn(ee) {
      var Qe, je, Me, ae, re, Ke, Ae, we, fe, Ne;
      const {
        t: Pe
      } = (0, Ye.F)(), me = Gn(), {
        creator: pe,
        mode: ce
      } = ee, [ve, Se] = (0, le.useState)(null !== (Qe = null === pe || void 0 === pe ? void 0 : pe.meta.item) && void 0 !== Qe ? Qe : null), [he, Ge] = (0, le.useState)(1), [ge, te] = (0, le.useState)(0), [Be, ze] = (0, le.useState)(""), [Le, Te] = (0, le.useState)(0), Ue = (0, le.useRef)(ve), qe = (0, le.useRef)(!1), [Je, We] = (0, le.useState)(!1), Ce = null !== (je = null === pe || void 0 === pe ? void 0 : pe.meta.item) && void 0 !== je ? je : null, ye = null !== (Me = null === pe || void 0 === pe ? void 0 : pe.meta.owned) && void 0 !== Me ? Me : 0;
      (0, le.useEffect)((() => {
        ee.searching || null === Ce || Ce === Ue.current || (Ue.current = Ce, qe.current = !1, Se(Ce), te(0), Ge("list" === ce ? Math.max(1, ye) : 1))
      }), [Ce, ee.searching]);
      const Ie = !!pe && !!ve && pe.meta.item === ve,
        He = Ie ? pe.meta.owned : null !== (ae = null === (re = ee.inventory) || void 0 === re || null === (Ke = re.find((ee => ee.item === ve))) || void 0 === Ke ? void 0 : Ke.quantity) && void 0 !== ae ? ae : 0,
        se = "list" === ce ? Math.max(1, He) : 45954,
        be = null !== (Ae = ee.prices[0]) && void 0 !== Ae ? Ae : null,
        de = ee.prices.length ? Math.round(ee.prices.reduce(((ee, Qe) => ee + Qe), 0) / ee.prices.length) : null,
        ke = null === (we = ee.inventory) || void 0 === we || null === (fe = we.find((ee => ee.item === ve))) || void 0 === fe ? void 0 : fe.sellPrice;
      (0, le.useEffect)((() => {
        var ee;
        Ie && (Ge((ee => "list" === ce ? Math.min(Math.max(1, ee), Math.max(1, He)) : ee)), qe.current || te(null !== (ee = null !== be && void 0 !== be ? be : de) && void 0 !== ee ? ee : Math.max(1, null !== ke && void 0 !== ke ? ke : 1)))
      }), [Ie, He, ve, be, de]);
      const Oe = ee => {
          qe.current = !0, te(ee)
        },
        Xe = Qe => {
          var je, le, Me;
          Ue.current = Qe, qe.current = !1, We(!1), ze(""), Te((ee => ee + 1)), Se(Qe), te(0), Ge("list" === ce && null !== (je = null === (le = ee.inventory) || void 0 === le || null === (Me = le.find((ee => ee.item === Qe))) || void 0 === Me ? void 0 : Me.quantity) && void 0 !== je ? je : 1), (null === pe || void 0 === pe ? void 0 : pe.meta.item) !== Qe && ee.onPickItem(Qe)
        },
        xe = he * ge,
        Ee = "list" === ce && null !== pe && void 0 !== pe && pe.meta.fee ? function(ee, Qe) {
          const je = Math.max(0, Qe - ee.taxFreeAllowance);
          return Math.ceil(Math.round(je * ee.rate * 1e6) / 1e6)
        }(pe.meta.fee, xe) : 0,
        Ve = !!pe && me.isPending(pe.key),
        ue = Ie && !ee.searching && he >= 1 && ge >= 1 && ("order" === ce || He >= he) && !Ve,
        Ze = !!ve && !Ie && !ee.searching && he >= 1 && ge >= 1,
        De = () => {
          ue ? me.act(pe.key, `${he}|${ge}`) : Ze && (ee.onPickItem(ve), We(!0))
        };
      (0, le.useEffect)((() => {
        Je && Ie && !ee.searching && (We(!1), De())
      }), [Je, Ie, ee.searching]);
      const eQ = !!ve && !Ie && (ee.searching || Je),
        QQ = ve ? cn(ee.names, ve) : "",
        jQ = (0, le.useMemo)((() => pn(ee.catalogue, Be).slice(0, 8)), [ee.catalogue, Be]),
        lQ = ("list" === ce ? In.filter((ee => ee < He)) : Hn).map((ee => ({
          value: ee,
          label: String(ee)
        })));
      "list" === ce && He > 0 && lQ.push({
        value: He,
        label: Pe("smpShop:all", {
          count: He
        })
      });
      const MQ = [];
      return null !== be && (be > 1 && MQ.push({
        value: be - 1,
        label: Pe("smpShop:undercut", {
          price: XR(be - 1)
        })
      }), MQ.push({
        value: be,
        label: Pe("smpShop:lowest", {
          price: XR(be)
        })
      })), null !== de && de !== be && MQ.push({
        value: de,
        label: Pe("smpShop:average", {
          price: XR(de)
        })
      }), (0, ie.jsxs)("div", {
        className: "SmpTradeForm",
        children: [(0, ie.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, ie.jsx)("b", {
            children: Pe("list" === ce ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, ie.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": Pe("smpShop:close"),
            onClick: ee.onClose,
            children: (0, ie.jsx)(ne.e, {
              name: "xmark"
            })
          })]
        }), "list" === ce && (0, ie.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (Ne = ee.inventory) && void 0 !== Ne && Ne.length ? ee.inventory.map((ee => {
            let {
              item: Qe,
              quantity: je
            } = ee;
            return (0, ie.jsx)("button", {
              type: "button",
              title: Qe,
              className: Re()("SmpPickerSlot", {
                SmpPickerSlotOn: Qe === ve
              }),
              onClick: () => {
                Xe(Qe)
              },
              children: (0, ie.jsx)(ER, {
                item: Qe,
                amount: je
              })
            }, Qe)
          })) : (0, ie.jsx)("span", {
            className: "SmpMuted",
            children: Pe("smpShop:nothingToList")
          })
        }), ("list" === ce || !ve) && (0, ie.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, ie.jsx)(Fe.b, {
            className: "SmpSearchInput",
            placeholderText: Pe("list" === ce ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: Be,
            onValueChange: ze,
            blurOnEnter: !0,
            onEnter: () => {
              jQ[0] && Xe(jQ[0].name)
            }
          }, Le), jQ.length > 0 && (0, ie.jsx)("div", {
            className: "SmpPicker",
            children: jQ.map((ee => {
              let {
                name: Qe
              } = ee;
              return (0, ie.jsx)("button", {
                type: "button",
                title: Qe,
                className: Re()("SmpPickerSlot", {
                  SmpPickerSlotOn: Qe === ve
                }),
                onClick: () => {
                  Xe(Qe)
                },
                children: (0, ie.jsx)(ER, {
                  item: Qe
                })
              }, Qe)
            }))
          })]
        }), ve && (0, ie.jsxs)(ie.Fragment, {
          children: [(0, ie.jsxs)("div", {
            className: "SmpPickedName",
            children: [QQ, eQ && (0, ie.jsx)(Qn, {})]
          }), (0, ie.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, ie.jsxs)("div", {
              className: "SmpField",
              children: [(0, ie.jsxs)("span", {
                children: [Pe("smpShop:quantity"), "list" === ce && Ie && (0, ie.jsx)("small", {
                  children: Pe("smpShop:youHave", {
                    count: He
                  })
                })]
              }), (0, ie.jsx)(jn, {
                value: he,
                onChange: Ge,
                max: se,
                label: Pe("smpShop:quantity")
              }), (0, ie.jsx)(en, {
                options: lQ,
                value: he,
                onChange: Ge,
                ariaLabel: Pe("smpShop:quantity")
              })]
            }), (0, ie.jsxs)("div", {
              className: "SmpField",
              children: [(0, ie.jsx)("span", {
                children: Pe("smpShop:pricePerItem")
              }), (0, ie.jsx)(jn, {
                value: Math.max(1, ge),
                onChange: Oe,
                max: 9999999,
                step: Mn,
                label: Pe("smpShop:pricePerItem")
              }), (0, ie.jsx)(en, {
                options: MQ,
                value: ge,
                onChange: Oe,
                ariaLabel: Pe("smpShop:pricePerItem")
              })]
            })]
          }), "list" === ce && (0, ie.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, ie.jsxs)("span", {
              children: [Pe("smpShop:youGet"), " ", (0, ie.jsx)(VR, {
                amount: Math.max(0, xe - Ee),
                exact: !0
              })]
            }), (0, ie.jsx)("small", {
              children: Ee > 0 ? Pe("smpShop:listingFee", {
                fee: Ee.toLocaleString("en-US")
              }) : Pe("smpShop:listingRules")
            })]
          }), (0, ie.jsx)(oe.w, {
            className: "SmpSubmit",
            disabled: !ue && !Ze && !Ve,
            loading: Ve || eQ || Ie && ee.searching,
            onClick: De,
            children: "list" === ce ? Pe("smpShop:listButton", {
              count: he,
              item: QQ
            }) : (0, ie.jsxs)(ie.Fragment, {
              children: [Pe("smpShop:orderButton", {
                count: he,
                item: QQ
              }), " ", ge >= 1 && (0, ie.jsx)(VR, {
                amount: xe
              })]
            })
          })]
        })]
      })
    }

    function bn() {
      var ee;
      const {
        t: Qe
      } = (0, Ye.F)(), je = Gn(), Me = null === (ee = je.shopInfo[je.categoryKey]) || void 0 === ee ? void 0 : ee.items, ae = An(Me, "search"), Re = An(Me, "creator"), ne = Kn(Me, "enchantedCreator"), re = Kn(Me, "listing"), Ke = An(Me, "empty"), Ae = Bn(ae, re.length > 0 || null !== Ke), {
        searched: we,
        shown: fe,
        loading: Ne
      } = Ae, [Pe, me] = (0, le.useState)(!1), [pe, ce] = function() {
        const [ee, Qe] = (0, Jn.d)("smpMarketView", "list");
        return ["grid" === ee ? "grid" : "list", Qe]
      }(), ve = "grid" === pe, Se = (0, le.useMemo)((() => re.filter((ee => {
        let {
          meta: Qe
        } = ee;
        return null !== Qe.seller && Qe.item === we
      })).map((ee => {
        let {
          meta: Qe
        } = ee;
        return Qe.pricePerItem
      })).sort(((ee, Qe) => ee - Qe))), [re, we]), he = (0, le.useMemo)((() => {
        const ee = new Set(Ae.catalogue.map((ee => {
          let {
            name: Qe
          } = ee;
          return Qe
        })));
        return function(ee) {
          for (const Qe in ee)
            if ("sell" === ee[Qe].smp) return Kn(ee[Qe].items, "sell").filter((ee => {
              let {
                item: Qe
              } = ee;
              return !Qe.enchant
            })).map((ee => {
              let {
                meta: Qe
              } = ee;
              return {
                item: Qe.item,
                quantity: Qe.quantity,
                sellPrice: Qe.pricePerItem
              }
            }));
          return []
        }(je.shopInfo).filter((Qe => {
          let {
            item: je
          } = Qe;
          return ee.has(je)
        }))
      }), [je.shopInfo, Ae.catalogue]);
      return (0, ie.jsx)(Un, {
        browser: Ae,
        className: "SmpMarketTab",
        recentLabel: Qe("smpShop:recentlyListed"),
        action: (0, ie.jsx)(oe.w, {
          className: "SmpSellButton",
          onClick: () => {
            me((ee => !ee))
          },
          children: Qe("smpShop:sell")
        }),
        above: Pe && (0, ie.jsxs)(ie.Fragment, {
          children: [(0, ie.jsx)(sn, {
            mode: "list",
            creator: Re,
            inventory: he,
            catalogue: Ae.catalogue,
            names: Ae.names,
            searching: Ne,
            prices: Se,
            onPickItem: Ae.searchFor,
            onClose: () => {
              me(!1)
            }
          }), ne.length > 0 && (0, ie.jsx)(dn, {
            entries: ne
          })]
        }),
        listControls: (0, ie.jsx)(Cn, {
          view: pe,
          onChange: ce
        }),
        summary: fe && (re.length > 0 ? Qe(1 === re.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: re.length,
          price: XR(qn(re, "min"))
        }) : Qe("smpShop:noOneSelling", {
          item: cn(Ae.names, fe)
        })),
        list: Ne ? (0, ie.jsx)(uR, {
          grid: ve
        }) : re.length > 0 ? (0, ie.jsx)(yn, {
          entries: re,
          view: pe
        }) : Ke ? (0, ie.jsx)(DR, {
          entry: Ke
        }) : (0, ie.jsx)(uR, {
          count: 3,
          grid: ve
        })
      })
    }

    function dn(ee) {
      let {
        entries: Qe
      } = ee;
      const {
        t: je
      } = (0, Ye.F)(), Me = Gn(), [ae, Re] = (0, le.useState)({});
      return (0, ie.jsx)("div", {
        className: "SmpList",
        children: Qe.map((ee => {
          var Qe, le, ne;
          let {
            key: Ye,
            item: re,
            meta: Ke
          } = ee;
          const Ae = null !== (Qe = ae[Ye]) && void 0 !== Qe ? Qe : 1;
          return (0, ie.jsxs)("div", {
            className: "SmpRow",
            children: [(0, ie.jsx)(ER, {
              item: Ke.item,
              amount: Ke.quantity,
              tier: null !== (le = null === (ne = re.enchant) || void 0 === ne ? void 0 : ne.tier) && void 0 !== le ? le : null
            }), (0, ie.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, ie.jsx)("b", {
                children: (0, ie.jsx)(CR.e, {
                  text: re.customTitle
                })
              }), (0, ie.jsx)("small", {
                children: je("smpShop:enchantedListing")
              })]
            }), (0, ie.jsx)(jn, {
              value: Ae,
              onChange: ee => {
                Re({
                  ...ae,
                  [Ye]: ee
                })
              },
              max: 9999999,
              step: Mn,
              label: je("smpShop:pricePerItem")
            }), (0, ie.jsxs)(oe.w, {
              loading: Me.isPending(Ye),
              onClick: () => {
                Me.act(Ye, String(Ae))
              },
              children: [je("smpShop:list"), " ", (0, ie.jsx)(VR, {
                amount: Ae
              })]
            })]
          }, Ye)
        }))
      })
    }
    const kn = (0, le.memo)((function(ee) {
      let {
        itemKey: Qe,
        item: je,
        quantity: le,
        pricePerItem: Me,
        tier: ae,
        selected: ne,
        onSelect: Ye
      } = ee;
      return (0, ie.jsxs)("button", {
        type: "button",
        className: Re()("SmpInventorySlot", {
          SmpInventorySlotOn: ne
        }),
        title: je,
        onClick: () => {
          Ye(Qe)
        },
        children: [(0, ie.jsx)(ER, {
          item: je,
          amount: le,
          tier: ae
        }), (0, ie.jsx)(VR, {
          amount: Me
        })]
      })
    }));

    function On() {
      var ee;
      const {
        t: Qe
      } = (0, Ye.F)(), je = Gn(), Me = null === (ee = je.shopInfo[je.categoryKey]) || void 0 === ee ? void 0 : ee.items, ae = Kn(Me, "sell"), ne = An(Me, "empty"), [re, oe] = (0, le.useState)(null), [Ke, Ae] = (0, le.useState)({}), we = ae.find((ee => {
        let {
          key: Qe
        } = ee;
        return Qe === re
      }));
      return 0 === ae.length ? (0, ie.jsx)("div", {
        className: "SmpScreen",
        children: (0, ie.jsx)(ZR, {
          title: ne ? (0, ie.jsx)(CR.e, {
            text: ne.item.customTitle
          }) : Qe("smpShop:nothingToSell"),
          children: ne && (0, ie.jsx)(CR.e, {
            text: ne.item.description
          })
        })
      }) : (0, ie.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, ie.jsx)("div", {
          className: "SmpInventoryGrid",
          children: ae.map((ee => {
            var Qe, je;
            let {
              key: le,
              item: Me,
              meta: ae
            } = ee;
            return (0, ie.jsx)(kn, {
              itemKey: le,
              item: ae.item,
              quantity: ae.quantity,
              pricePerItem: ae.pricePerItem,
              tier: null !== (Qe = null === (je = Me.enchant) || void 0 === je ? void 0 : je.tier) && void 0 !== Qe ? Qe : null,
              selected: le === re,
              onSelect: oe
            }, le)
          }))
        }), (0, ie.jsx)("div", {
          className: Re()("SmpSellBar", {
            SmpSellBarIdle: !we
          }),
          children: we ? (0, ie.jsx)(Xn, {
            entry: we,
            choice: vn(we.item, Ke[we.key]),
            onChoose: ee => {
              Ae({
                ...Ke,
                [we.key]: ee
              })
            }
          }) : (0, ie.jsx)("span", {
            className: "SmpMuted",
            children: Qe("smpShop:tapToSell")
          })
        })]
      })
    }

    function Xn(ee) {
      var Qe, je, le, Me;
      let {
        entry: ae,
        choice: Re,
        onChoose: ne
      } = ee;
      const {
        t: re
      } = (0, Ye.F)(), Ke = Gn(), {
        key: Ae,
        item: we,
        meta: fe
      } = ae, Ne = Pn("dropdown" === (null === (Qe = we.userInput) || void 0 === Qe ? void 0 : Qe.type) ? we.userInput.dropdownOptions : []), Pe = null === Re ? 0 : -(0, zR.d)(we, Re);
      return (0, ie.jsxs)(ie.Fragment, {
        children: [(0, ie.jsx)(ER, {
          item: fe.item,
          amount: fe.quantity,
          tier: null !== (je = null === (le = we.enchant) || void 0 === le ? void 0 : le.tier) && void 0 !== je ? je : null
        }), (0, ie.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, ie.jsx)("b", {
            children: (0, ie.jsx)(CR.e, {
              text: null !== (Me = we.customTitle) && void 0 !== Me ? Me : fe.item
            })
          }), (0, ie.jsx)("small", {
            children: re("smpShop:sellEach", {
              count: fe.quantity
            })
          })]
        }), (0, ie.jsx)(en, {
          options: Ne.map((ee => {
            let {
              label: Qe,
              quantity: je,
              isAll: le
            } = ee;
            return {
              value: Qe,
              label: le ? re("smpShop:all", {
                count: je
              }) : String(je)
            }
          })),
          value: Re,
          onChange: ne,
          ariaLabel: re("smpShop:quantity")
        }), (0, ie.jsxs)(oe.w, {
          loading: Ke.isPending(Ae),
          disabled: null === Re,
          onClick: () => {
            Ke.act(Ae, Re)
          },
          children: [re("smpShop:sellButton"), " ", (0, ie.jsx)(VR, {
            amount: Pe
          })]
        })]
      })
    }
    var xn = je(3631),
      En = je(2540),
      Vn = je(2471),
      un = je(3628);

    function Zn(ee) {
      let {
        count: Qe
      } = ee;
      const {
        t: je
      } = (0, Ye.F)(), le = (0, me.c)().userContext.getPlayerRanks().includes(Xe.d.rank), Me = (0, Vn.c)(), ae = le ? xn.m : xn.h;
      return (0, ie.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [je(Qe > ae ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: Qe,
          limit: ae
        }), !le && Me && (0, ie.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, un.u)("smpListings", "hyperLimit")
          },
          children: [(0, ie.jsx)(En.c, {}), " ", je("smpShop:hyperRankUpTo", {
            count: xn.m
          })]
        })]
      })
    }

    function Dn() {
      var ee;
      const {
        t: Qe
      } = (0, Ye.F)(), je = Gn(), le = null === (ee = je.shopInfo[je.categoryKey]) || void 0 === ee ? void 0 : ee.items, Me = Kn(le, "collect"), ae = Kn(le, "myListing"), Re = (ee, Qe) => je.isPending(ee) || !1 === Qe.canBuy;
      return (0, ie.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, ie.jsx)("h3", {
          className: "SmpSectionTitle",
          children: Qe("smpShop:readyToCollect")
        }), Me.length > 0 ? (0, ie.jsx)("div", {
          className: "SmpList",
          children: Me.map((ee => {
            var le, Me;
            let {
              key: ae,
              item: ne,
              meta: Ye
            } = ee;
            return (0, ie.jsxs)("div", {
              className: "SmpRow",
              children: [(0, ie.jsx)(ER, {
                item: "sold" === Ye.type ? "Gold Coin" : Ye.item,
                amount: "sold" === Ye.type ? 0 : Ye.quantity,
                tier: null !== (le = null === (Me = ne.enchant) || void 0 === Me ? void 0 : Me.tier) && void 0 !== le ? le : null
              }), (0, ie.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, ie.jsx)("b", {
                  children: (0, ie.jsx)(CR.e, {
                    text: ne.customTitle
                  })
                }), (0, ie.jsx)("small", {
                  children: (0, ie.jsx)(CR.e, {
                    text: ne.description
                  })
                })]
              }), (0, ie.jsx)(oe.t, {
                loading: Re(ae, ne),
                onClick: () => {
                  je.act(ae)
                },
                children: Qe("smpShop:collect")
              })]
            }, ae)
          }))
        }) : (0, ie.jsx)(ZR, {
          title: Qe("smpShop:nothingToCollect"),
          children: Qe("smpShop:nothingToCollectHint")
        }), (0, ie.jsx)(Zn, {
          count: ae.length
        }), ae.length > 0 ? (0, ie.jsx)("div", {
          className: "SmpList",
          children: ae.map((ee => {
            var le, Me;
            let {
              key: ae,
              item: ne,
              meta: Ye
            } = ee;
            return (0, ie.jsxs)("div", {
              className: "SmpRow",
              children: [(0, ie.jsx)(ER, {
                item: Ye.item,
                amount: Ye.quantity,
                tier: null !== (le = null === (Me = ne.enchant) || void 0 === Me ? void 0 : Me.tier) && void 0 !== le ? le : null
              }), (0, ie.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, ie.jsx)("b", {
                  children: (0, ie.jsx)(CR.e, {
                    text: ne.customTitle
                  })
                }), (0, ie.jsx)("small", {
                  children: Qe("smpShop:timeLeft", {
                    time: Nn(Ye.expiresAt)
                  })
                })]
              }), (0, ie.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, ie.jsx)(VR, {
                  amount: Ye.pricePerItem
                }), (0, ie.jsx)("small", {
                  children: Qe("smpShop:each")
                })]
              }), (0, ie.jsx)(oe.T, {
                loading: Re(ae, ne),
                onClick: () => {
                  je.act(ae)
                },
                children: Qe("smpShop:cancel")
              })]
            }, ae)
          }))
        }) : (0, ie.jsx)(ZR, {
          title: Qe("smpShop:noActiveListings"),
          children: Qe("smpShop:noActiveListingsHint")
        })]
      })
    }

    function eY(ee) {
      let {
        done: Qe,
        of: je
      } = ee;
      return (0, ie.jsx)("span", {
        className: "SmpProgress",
        children: (0, ie.jsx)("i", {
          style: {
            width: `${Math.min(100,Qe/Math.max(1,je)*100)}%`
          }
        })
      })
    }

    function QY(ee) {
      var Qe, je, le;
      let {
        entry: Me,
        choice: ae,
        onChoose: Re
      } = ee;
      const {
        t: ne
      } = (0, Ye.F)(), re = Gn(), {
        key: Ke,
        item: Ae,
        meta: we
      } = Me, fe = "dropdown" === (null === (Qe = Ae.userInput) || void 0 === Qe ? void 0 : Qe.type) ? Ae.userInput.dropdownOptions : [], Ne = !0 === we.processing, Pe = null !== we.creator && (we.owned > 0 || Ne), me = Pe && we.owned > 0 ? Pn(fe) : [], pe = null === ae ? 0 : null !== (je = null === (le = me.find((ee => ee.label === ae))) || void 0 === le ? void 0 : le.quantity) && void 0 !== je ? je : 0;
      return (0, ie.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, ie.jsx)(ER, {
          item: we.item
        }), (0, ie.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, ie.jsx)("b", {
            children: (0, ie.jsx)(CR.e, {
              text: Ae.customTitle
            })
          }), (0, ie.jsxs)("small", {
            children: [(0, ie.jsx)(VR, {
              amount: we.pricePerItem
            }), " ", ne("smpShop:each"), " \xb7", " ", null === we.creator ? ne("smpShop:you") : (0, ie.jsx)(CR.e, {
              text: [{
                entityName: we.creator
              }]
            })]
          }), (0, ie.jsx)(eY, {
            done: we.delivered,
            of: we.wanted
          })]
        }), Pe ? (0, ie.jsxs)(ie.Fragment, {
          children: [(0, ie.jsx)(en, {
            options: me.map((ee => {
              let {
                label: Qe,
                quantity: je,
                isAll: le
              } = ee;
              return {
                value: Qe,
                label: le ? ne("smpShop:max", {
                  count: je
                }) : String(je)
              }
            })),
            value: ae,
            onChange: Re,
            ariaLabel: ne("smpShop:quantity")
          }), (0, ie.jsxs)(oe.w, {
            loading: re.isPending(Ke) || Ne,
            disabled: null === ae,
            onClick: () => {
              re.act(Ke, ae)
            },
            children: [ne("smpShop:deliver"), " ", (0, ie.jsx)(VR, {
              amount: pe * we.pricePerItem
            })]
          })]
        }) : (0, ie.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === we.creator ? ne("smpShop:yourOrder") : ne("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function jY() {
      var ee;
      const {
        t: Qe
      } = (0, Ye.F)(), je = Gn(), Me = null === (ee = je.shopInfo[je.categoryKey]) || void 0 === ee ? void 0 : ee.items, ae = An(Me, "search"), Re = An(Me, "creator"), ne = Kn(Me, "order"), re = An(Me, "empty"), Ke = Bn(ae, ne.length > 0 || null !== re), [Ae, we] = (0, le.useState)(!1), [fe, Ne] = (0, le.useState)({});
      return (0, ie.jsx)(Un, {
        browser: Ke,
        recentLabel: Qe("smpShop:recentOrders"),
        action: (0, ie.jsx)(oe.w, {
          onClick: () => {
            we((ee => !ee))
          },
          children: Qe("smpShop:createOrder")
        }),
        above: Ae && (0, ie.jsx)(sn, {
          mode: "order",
          creator: Re,
          catalogue: Ke.catalogue,
          names: Ke.names,
          searching: Ke.loading,
          prices: [],
          onPickItem: Ke.searchFor,
          onClose: () => {
            we(!1)
          }
        }),
        onBack: () => {
          we(!1)
        },
        summary: ne.length > 0 && Qe(1 === ne.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: ne.length,
          price: XR(qn(ne, "max"))
        }),
        list: Ke.loading ? (0, ie.jsx)(uR, {}) : ne.length > 0 ? (0, ie.jsx)(Fn.e, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: wn,
          observerUpdateDeps: [ne.length],
          children: ne.map((ee => (0, ie.jsx)(QY, {
            entry: ee,
            choice: vn(ee.item, fe[ee.key]),
            onChoose: Qe => {
              Ne({
                ...fe,
                [ee.key]: Qe
              })
            }
          }, ee.key)))
        }) : re ? (0, ie.jsx)(DR, {
          entry: re
        }) : (0, ie.jsx)(uR, {
          count: 3
        })
      })
    }

    function lY() {
      var ee;
      const {
        t: Qe
      } = (0, Ye.F)(), je = Gn(), le = Kn(null === (ee = je.shopInfo[je.categoryKey]) || void 0 === ee ? void 0 : ee.items, "myOrder");
      return 0 === le.length ? (0, ie.jsx)("div", {
        className: "SmpScreen",
        children: (0, ie.jsx)(ZR, {
          title: Qe("smpShop:noOrders"),
          children: Qe("smpShop:noOrdersHint")
        })
      }) : (0, ie.jsx)("div", {
        className: "SmpScreen",
        children: (0, ie.jsx)("div", {
          className: "SmpList",
          children: le.map((ee => {
            let {
              key: le,
              item: Me,
              meta: ae
            } = ee;
            const Re = je.isPending(le) || !1 === Me.canBuy;
            return (0, ie.jsxs)("div", {
              className: "SmpRow",
              children: [(0, ie.jsx)(ER, {
                item: ae.item,
                amount: ae.collectable
              }), (0, ie.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, ie.jsx)("b", {
                  children: (0, ie.jsx)(CR.e, {
                    text: Me.customTitle
                  })
                }), (0, ie.jsxs)("small", {
                  children: [(0, ie.jsx)(VR, {
                    amount: ae.pricePerItem
                  }), " ", Qe("smpShop:each"), ae.collectable > 0 && ` \xb7 ${Qe("smpShop:readyCount",{count:ae.collectable})}`]
                }), (0, ie.jsx)(eY, {
                  done: ae.delivered,
                  of: ae.wanted
                })]
              }), ae.collectable > 0 ? (0, ie.jsx)(oe.t, {
                loading: Re,
                onClick: () => {
                  je.act(le)
                },
                children: Qe("smpShop:collectCount", {
                  count: ae.collectable
                })
              }) : (0, ie.jsx)(oe.T, {
                loading: Re,
                onClick: () => {
                  je.act(le)
                },
                children: Qe("smpShop:cancel")
              })]
            }, le)
          }))
        })
      })
    }
    const MY = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      aY = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function RY(ee, Qe) {
      let je = !1;
      const le = {};
      for (const Me in ee) Qe(Me, ee[Me]) ? le[Me] = ee[Me] : je = !0;
      return je ? le : ee
    }

    function nY(ee) {
      var Qe, je, Me, ae;
      const {
        show: re,
        shopInfo: oe,
        selectedCategoryKey: Ke
      } = ee, {
        t: Ae
      } = (0, Ye.F)(), we = null !== Ke && void 0 !== Ke ? Ke : "", fe = rn(oe, we), Ne = null === (Qe = oe[we]) || void 0 === Qe ? void 0 : Qe.items, Pe = null !== fe, [me, pe] = (0, le.useState)({}), [ce, ve] = (0, le.useState)([]), [Se, he] = (0, le.useState)(!1), [Ge, Fe] = (0, le.useState)(null), [, ge] = (0, le.useState)(0), te = (0, le.useRef)(0), Be = (0, le.useRef)({}), ze = (0, le.useRef)({
        items: Ne,
        pending: me,
        shopInfo: oe,
        active: Pe,
        show: re,
        canAfford: ee.canAfford,
        buy: ee.buy
      });
      ze.current = {
        items: Ne,
        pending: me,
        shopInfo: oe,
        active: Pe,
        show: re,
        canAfford: ee.canAfford,
        buy: ee.buy
      };
      const Le = (0, le.useCallback)((ee => {
        te.current++;
        const Qe = te.current;
        ve((je => [{
          id: Qe,
          text: ee
        }, ...je].slice(0, 8))), Fe(Qe)
      }), []);
      (0, le.useEffect)((() => {
        if (null === Ge) return;
        const ee = setTimeout((() => {
          Fe(null)
        }), kR.c);
        return () => {
          clearTimeout(ee)
        }
      }), [Ge]), (0, le.useEffect)((() => {
        const Qe = ee.message;
        if (!Qe) return;
        const {
          shopInfo: je,
          active: le,
          items: Me
        } = ze.current, ae = null !== Qe.categoryKey ? null !== rn(je, Qe.categoryKey) : le;
        (ae || le) && Le(Qe.text), ae && pe((ee => RY(ee, (ee => {
          var Qe, je;
          return !MY.has(null === Me || void 0 === Me || null === (Qe = Me[ee]) || void 0 === Qe || null === (je = Qe.smp) || void 0 === je ? void 0 : je.kind)
        }))))
      }), [ee.message, Le]), (0, le.useEffect)((() => {
        pe((ee => RY(ee, ((ee, Qe) => Sn(null === Ne || void 0 === Ne ? void 0 : Ne[ee]) === Qe.snapshot))))
      }), [oe, Ne]);
      const Te = Object.keys(me).length > 0;
      (0, le.useEffect)((() => {
        if (!Te) return;
        const ee = setInterval((() => {
          const {
            pending: ee,
            items: Qe,
            show: je
          } = ze.current;
          if (!je) return;
          ge((ee => ee + 1));
          const le = Date.now(),
            Me = Object.keys(ee).filter((je => le - ee[je].at >= 12e3 && Sn(null === Qe || void 0 === Qe ? void 0 : Qe[je]) === ee[je].snapshot));
          if (0 === Me.length) return;
          const ae = Me.some((je => {
            var le, Me;
            return "search" !== (null === Qe || void 0 === Qe || null === (le = Qe[je]) || void 0 === le || null === (Me = le.smp) || void 0 === Me ? void 0 : Me.kind) || ee[je].resend
          }));
          for (const Re of Me) Be.current[Re] = le;
          pe((ee => RY(ee, (ee => !Me.includes(ee))))), ae && Le(Ae("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(ee)
        }
      }), [Te]), (0, le.useEffect)((() => {
        pe({})
      }), [we]), (0, le.useEffect)((() => {
        re || he(!1)
      }), [re]);
      const Ue = (0, le.useCallback)((function(ee, Qe) {
          let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: le,
            pending: Me,
            canAfford: ae,
            buy: Re
          } = ze.current, ne = null === le || void 0 === le ? void 0 : le[ee];
          if (!ne || ee in Me || !1 === ne.canBuy) return !1;
          if (!ae(ne, (0, zR.d)(ne, Qe))) return !1;
          Re(ee, ne, Qe);
          const Ye = {
            snapshot: Sn(ne),
            at: Date.now(),
            resend: je
          };
          return ze.current.pending = {
            ...ze.current.pending,
            [ee]: Ye
          }, pe((Qe => ({
            ...Qe,
            [ee]: Ye
          }))), !0
        }), []),
        qe = (0, le.useMemo)((() => ({
          shopInfo: oe,
          categoryKey: we,
          canAfford: ee.canAfford,
          isPending: ee => ee in me,
          gaveUpAt: ee => {
            var Qe;
            return null !== (Qe = Be.current[ee]) && void 0 !== Qe ? Qe : 0
          },
          act: Ue,
          notify: Le
        })), [oe, we, ee.canAfford, me, Ue, Le]),
        Je = Math.min(...Object.values(me).map((ee => ee.at))),
        We = Te && Date.now() - Je > 1500,
        Ce = ce.length > 1,
        ye = null !== (je = null === (Me = oe[we]) || void 0 === Me ? void 0 : Me.customTitle) && void 0 !== je ? je : we,
        Ie = null === (ae = oe[we]) || void 0 === ae ? void 0 : ae.description;
      let He = null;
      return "market" === fe ? He = (0, ie.jsx)(bn, {}) : "sell" === fe ? He = (0, ie.jsx)(On, {}) : "collect" === fe ? He = (0, ie.jsx)(Dn, {}) : "orders" === fe ? He = (0, ie.jsx)(jY, {}) : "myOrders" === fe && (He = (0, ie.jsx)(lY, {})), (0, ie.jsx)(hn.Provider, {
        value: qe,
        children: (0, ie.jsx)("div", {
          className: "SmpShopHost",
          hidden: !Pe,
          children: (0, ie.jsxs)("div", {
            className: "SmpShop",
            children: [(0, ie.jsx)("header", {
              className: "SmpHeader",
              children: (0, ie.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, ie.jsxs)("h2", {
                  children: [fe && (0, ie.jsx)(ne.e, {
                    name: aY[fe]
                  }), Ae(ye)]
                }), Ie && (0, ie.jsx)("p", {
                  children: (0, ie.jsx)(CR.e, {
                    text: Ie
                  })
                })]
              })
            }), (0, ie.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: re && He
            }), (0, ie.jsxs)("button", {
              type: "button",
              className: Re()("SmpStatus", {
                SmpStatusWaiting: Te,
                SmpStatusFresh: !Te && null !== Ge,
                SmpStatusHasHistory: Ce
              }),
              "aria-live": "polite",
              "aria-expanded": Ce ? Se : void 0,
              onClick: () => {
                Ce && he((ee => !ee))
              },
              children: [Te ? (0, ie.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, ie.jsx)(Qn, {}), Ae(We ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : ce[0] ? (0, ie.jsx)("span", {
                className: "SmpStatusText",
                children: (0, ie.jsx)(CR.e, {
                  text: ce[0].text
                })
              }, ce[0].id) : (0, ie.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: Ae("smpShop:ready")
              }), Ce && (0, ie.jsx)("small", {
                children: Ae("smpShop:recentMessages", {
                  count: ce.length
                })
              })]
            }), Se && Ce && (0, ie.jsx)("div", {
              className: "SmpStatusHistory",
              children: ce.map((ee => (0, ie.jsx)("div", {
                children: (0, ie.jsx)(CR.e, {
                  text: ee.text
                })
              }, ee.id)))
            })]
          })
        })
      })
    }
    var YY = je(2407),
      rY = je(37137);
    const oY = "\x1floadout";

    function KY(ee) {
      const Qe = [];
      for (const je in ee) {
        const le = ee[je].loadout;
        le && Qe.push({
          categoryKey: je,
          config: le
        })
      }
      return Qe.sort(((ee, Qe) => iY(ee.config) - iY(Qe.config)))
    }

    function iY(ee) {
      return "gun" === ee.slot ? 0 : ee.tier
    }

    function AY(ee) {
      const Qe = [];
      for (const je of (0, kR.l)(ee)) ee[je].loadout ? Qe.includes(oY) || Qe.push(oY) : Qe.push(je);
      return Qe
    }

    function wY(ee, Qe) {
      const je = [];
      for (const le in ee) {
        const Me = ee[le].loadout;
        (null === Me || void 0 === Me ? void 0 : Me.kind) === Qe && je.push({
          key: le,
          item: ee[le],
          meta: Me
        })
      }
      return je.sort(((ee, Qe) => {
        const je = NY(ee.meta) - NY(Qe.meta);
        return 0 !== je ? je : ee.meta.free !== Qe.meta.free ? ee.meta.free ? -1 : 1 : ee.key.localeCompare(Qe.key)
      }))
    }
    const fY = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function NY(ee) {
      return "gun" === ee.kind ? fY.indexOf(ee.gunClass) : 0
    }
    const PY = ["damage", "fireRate", "accuracy"];

    function mY(ee, Qe) {
      var je, le, Me;
      const ae = rY.e[ee];
      if (!ae) return null;
      const Re = {
        ...ae,
        ...Qe
      };
      return {
        damage: Re.damage * (null !== (je = Re.shotPelletCount) && void 0 !== je ? je : 1),
        fireRate: pY(Re.fireRate, null !== (le = Re.burstCount) && void 0 !== le ? le : 1, null !== (Me = Re.burstDelay) && void 0 !== Me ? Me : 0),
        accuracy: -(Re.altInaccuracyStanding + Re.altInaccuracyFromShot),
        clipSize: Re.clipSize
      }
    }

    function pY(ee, Qe, je) {
      return 6e4 * Qe / (6e4 / ee + (Qe - 1) * je)
    }

    function cY(ee, Qe, je, le) {
      if ("accuracy" !== ee) return je <= 0 ? 1 : Qe / je;
      const Me = Math.sqrt(-le) - Math.sqrt(-je);
      return Me <= 0 ? 1 : 1 - (Math.sqrt(-Qe) - Math.sqrt(-je)) / Me * .94
    }

    function vY(ee) {
      let {
        iconName: Qe
      } = ee;
      return Se.gameBridge.lookup("isItemName", Qe) ? (0, ie.jsx)(UR.c, {
        itemName: Qe,
        amount: 1
      }) : (0, ie.jsx)(ne.e, {
        name: Qe,
        className: "2x"
      })
    }

    function SY(ee) {
      let {
        currency: Qe,
        className: je,
        iconRef: le
      } = ee;
      return (0, ie.jsx)("span", {
        ref: le,
        className: je,
        style: {
          color: Qe.iconColour
        },
        children: (0, ie.jsx)(vY, {
          iconName: Qe.icon
        })
      })
    }
    const hY = {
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

    function GY(ee) {
      let {
        entry: Qe,
        stats: je,
        bars: le,
        compared: Me,
        buy: ae,
        canAfford: re,
        currency: oe
      } = ee;
      const {
        t: Ke
      } = (0, Ye.F)(), {
        meta: Ae
      } = Qe;
      return (0, ie.jsxs)("div", {
        className: Re()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: Ae.equipped,
          LoadoutCardLocked: !Ae.unlocked
        }),
        children: [!Ae.unlocked && (0, ie.jsx)(ne.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, ie.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, ie.jsx)(UR.c, {
            itemName: Ae.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, ie.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, ie.jsx)("b", {
            children: Qe.key
          }), (0, ie.jsxs)("small", {
            children: [Ke(hY[Ae.gunClass]), je && (0, ie.jsxs)(ie.Fragment, {
              children: [" \xb7 ", Ke("loadoutShop:rounds", {
                count: je.clipSize
              })]
            })]
          })]
        }), je && le && (0, ie.jsx)("div", {
          className: "LoadoutStats",
          children: PY.map((ee => {
            const Qe = Me ? function(ee, Qe) {
              const je = Math.max(Math.abs(ee), Math.abs(Qe), 1);
              return Math.abs(ee - Qe) / je < .05 ? null : ee > Qe ? "better" : "worse"
            }(je[ee], Me[ee]) : null;
            return (0, ie.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, ie.jsx)("span", {
                children: Ke(`loadoutShop:${ee}`)
              }), (0, ie.jsx)("div", {
                className: "LoadoutBar",
                children: (0, ie.jsx)("i", {
                  className: Re()({
                    LoadoutBarBetter: "better" === Qe,
                    LoadoutBarWorse: "worse" === Qe
                  }),
                  style: {
                    width: 100 * le[ee] + "%"
                  }
                })
              })]
            }, ee)
          }))
        }), (0, ie.jsx)(gY, {
          entry: Qe,
          buy: ae,
          canAfford: re,
          currency: oe
        })]
      })
    }

    function FY(ee) {
      let {
        entry: Qe,
        buy: je,
        canAfford: le,
        currency: Me
      } = ee;
      const {
        meta: ae
      } = Qe;
      return (0, ie.jsxs)("div", {
        className: Re()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: ae.equipped,
          LoadoutCardLocked: !ae.unlocked
        }),
        children: [!ae.unlocked && (0, ie.jsx)(ne.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, ie.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, ie.jsx)(ne.e, {
            name: ae.icon
          })
        }), (0, ie.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, ie.jsx)("b", {
            children: Qe.key
          }), (0, ie.jsx)("small", {
            children: ae.description
          })]
        }), (0, ie.jsx)(gY, {
          entry: Qe,
          buy: je,
          canAfford: le,
          currency: Me
        })]
      })
    }

    function gY(ee) {
      let {
        entry: Qe,
        buy: je,
        canAfford: le,
        currency: Me
      } = ee;
      const {
        t: ae
      } = (0, Ye.F)(), {
        meta: re,
        item: Ke
      } = Qe, Ae = () => {
        je(Qe.key, Ke)
      };
      return (0, ie.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [re.equipped && (0, ie.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, ie.jsx)(ne.e, {
            name: "check"
          }), ae("loadoutShop:equipped")]
        }), re.unlocked && !re.equipped && (0, ie.jsxs)(ie.Fragment, {
          children: [(0, ie.jsx)("span", {
            className: "LoadoutCardState",
            children: re.free ? ae("loadoutShop:free") : ae("loadoutShop:owned")
          }), (0, ie.jsx)(oe.i, {
            className: "LoadoutCardButton",
            disabled: !le,
            onClick: Ae,
            children: ae("loadoutShop:equip")
          })]
        }), !re.unlocked && (0, ie.jsxs)(ie.Fragment, {
          children: [(0, ie.jsxs)("span", {
            className: Re()("LoadoutPrice", {
              LoadoutPriceShort: !le
            }),
            children: [Me && (0, ie.jsx)(SY, {
              currency: Me,
              className: "LoadoutPriceIcon"
            }), Ke.cost]
          }), (0, ie.jsx)(oe.t, {
            className: "LoadoutCardButton",
            disabled: !le,
            onClick: Ae,
            children: ae("loadoutShop:unlock")
          })]
        })]
      })
    }

    function tY(ee) {
      let {
        shopInfo: Qe,
        selectedCategoryKey: je,
        selectCategory: Me,
        buy: ae,
        canAfford: Re,
        currencyAmounts: ne
      } = ee;
      const {
        t: re
      } = (0, Ye.F)(), oe = KY(Qe), {
        loadout: Ke,
        items: Ae
      } = Qe[je], we = ee => Re(ee, (0, zR.d)(ee, null)), fe = {
        buy: (ee, Qe) => {
          we(Qe) && ae(ee, Qe)
        },
        affordable: we,
        currencyAmounts: ne
      };
      return (0, ie.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, ie.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, ie.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, ie.jsx)("h2", {
              children: re("loadoutShop:title")
            }), (0, ie.jsx)("p", {
              children: re("loadoutShop:subtitle")
            })]
          }), (0, ie.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: oe.map((ee => {
              var ae, Re;
              const {
                config: Ye
              } = ee;
              return (0, ie.jsxs)(le.Fragment, {
                children: ["perk" === Ye.slot && (0, ie.jsx)(zY, {
                  points: Ye.points,
                  reached: (null !== (ae = null === ne || void 0 === ne || null === (Re = ne[Ye.pointsCurrency]) || void 0 === Re ? void 0 : Re.amount) && void 0 !== ae ? ae : 0) >= Ye.points
                }), (0, ie.jsx)(LY, {
                  slot: ee,
                  items: Qe[ee.categoryKey].items,
                  selected: ee.categoryKey === je,
                  onClick: () => {
                    Me(ee.categoryKey)
                  }
                })]
              }, ee.categoryKey)
            }))
          }), (0, ie.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === Ke || void 0 === Ke ? void 0 : Ke.slot) && (0, ie.jsx)(UY, {
              items: Ae,
              ...fe
            }), "perk" === (null === Ke || void 0 === Ke ? void 0 : Ke.slot) && (0, ie.jsxs)(ie.Fragment, {
              children: [(0, ie.jsx)("p", {
                className: "LoadoutPickerNote",
                children: re("loadoutShop:tierPicker", {
                  tier: Ke.tier,
                  points: Ke.points
                })
              }), (0, ie.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: wY(Ae, "perk").map((ee => (0, ie.jsx)(FY, {
                  entry: ee,
                  buy: fe.buy,
                  canAfford: we(ee.item),
                  currency: BY(ne, ee.item)
                }, ee.key)))
              })]
            })]
          })]
        })
      })
    }

    function BY(ee, Qe) {
      return Qe.currency ? null === ee || void 0 === ee ? void 0 : ee[Qe.currency] : void 0
    }

    function zY(ee) {
      let {
        points: Qe,
        reached: je
      } = ee;
      const {
        t: le
      } = (0, Ye.F)();
      return (0, ie.jsxs)("div", {
        className: Re()("LoadoutStep", {
          LoadoutStepReached: je
        }),
        title: le("loadoutShop:pointsTooltip", {
          points: Qe
        }),
        children: [(0, ie.jsx)(ne.e, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, ie.jsxs)("span", {
          children: [je && (0, ie.jsx)(ne.e, {
            name: "check"
          }), le("loadoutShop:points", {
            points: Qe
          })]
        })]
      })
    }

    function LY(ee) {
      let {
        slot: Qe,
        items: je,
        selected: le,
        onClick: Me
      } = ee;
      const {
        t: ae
      } = (0, Ye.F)(), {
        config: re
      } = Qe, oe = "gun" === re.slot ? TY(wY(je, "gun")) : TY(wY(je, "perk")), Ke = "gun" === re.slot ? ae("loadoutShop:gun") : ae("loadoutShop:tier", {
        tier: re.tier
      });
      return (0, ie.jsxs)("button", {
        type: "button",
        className: Re()("LoadoutSlot", {
          LoadoutSlotSelected: le,
          LoadoutSlotEmpty: !oe
        }),
        "data-pad-tab": !0,
        "data-pad-selected": le ? "true" : void 0,
        "aria-pressed": le,
        onClick: Me,
        children: [(0, ie.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === oe || void 0 === oe ? void 0 : oe.meta.kind) && (0, ie.jsx)(UR.c, {
            itemName: oe.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === oe || void 0 === oe ? void 0 : oe.meta.kind) && (0, ie.jsx)(ne.e, {
            name: oe.meta.icon
          }), !oe && (0, ie.jsx)(ne.e, {
            name: "plus"
          })]
        }), (0, ie.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, ie.jsx)("small", {
            children: Ke
          }), (0, ie.jsx)("b", {
            children: oe ? oe.key : ae("gun" === re.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function TY(ee) {
      var Qe;
      return null !== (Qe = ee.find((ee => ee.meta.equipped))) && void 0 !== Qe ? Qe : null
    }

    function UY(ee) {
      let {
        items: Qe,
        buy: je,
        affordable: le,
        currencyAmounts: Me
      } = ee;
      const {
        t: ae
      } = (0, Ye.F)(), Re = wY(Qe, "gun"), ne = TY(Re), re = {};
      for (const {
          meta: Ye
        }
        of Re) {
        const ee = YY.e.get(`${Ye.gun}GunStats`),
          Qe = mY(Ye.gun, ee);
        Qe && (re[Ye.gun] = Qe)
      }
      const oe = function(ee) {
          const Qe = {},
            je = {};
          for (const Me of PY) {
            Qe[Me] = -1 / 0, je[Me] = 1 / 0;
            for (const le in ee) Qe[Me] = Math.max(Qe[Me], ee[le][Me]), je[Me] = Math.min(je[Me], ee[le][Me])
          }
          const le = {};
          for (const Me in ee) {
            le[Me] = {};
            for (const ae of PY) le[Me][ae] = Math.max(.06, cY(ae, ee[Me][ae], Qe[ae], je[ae]))
          }
          return le
        }(re),
        Ke = ne ? re[ne.meta.gun] : void 0,
        [Ae, we] = ae("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, ie.jsxs)(ie.Fragment, {
        children: [ne && (0, ie.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [Ae, (0, ie.jsx)("b", {
            className: "LoadoutGold",
            children: ne.key
          }), we]
        }), (0, ie.jsx)("div", {
          className: "LoadoutGunGrid",
          children: Re.map((ee => (0, ie.jsx)(GY, {
            entry: ee,
            stats: re[ee.meta.gun],
            bars: oe[ee.meta.gun],
            compared: ee.meta.equipped ? void 0 : Ke,
            buy: je,
            canAfford: le(ee.item),
            currency: BY(Me, ee.item)
          }, ee.key)))
        })]
      })
    }
    var qY = je(2119);
    const JY = (0, le.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var WY = je(5551),
      CY = je(37143);

    function yY(ee, Qe, je) {
      const le = ee.filter((ee => ee !== Qe));
      return le.splice(je, 0, Qe), le
    }

    function IY(ee, Qe) {
      return ee.length === Qe.length && ee.every(((ee, je) => ee === Qe[je]))
    }
    var HY = je(37150);

    function sY(ee) {
      let {
        count: Qe,
        max: je,
        canReset: Me,
        onReset: ae,
        onDone: re
      } = ee;
      const {
        t: oe
      } = (0, Ye.F)(), [Ke, Ae] = (0, le.useState)(!1);
      return (0, le.useEffect)((() => {
        if (!Ke) return;
        const ee = window.setTimeout((() => {
          Ae(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(ee)
        }
      }), [Ke]), (0, ie.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, ie.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: oe("bedwarsShop:editing")
        }), (0, ie.jsxs)("span", {
          className: Re()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: Qe >= je
          }),
          title: oe("bedwarsShop:pinnedCount", {
            pinned: Qe,
            max: je
          }),
          children: [(0, ie.jsx)(ne.e, {
            name: "thumbs-up"
          }), Qe, "/", je]
        }), (0, ie.jsxs)("button", {
          type: "button",
          className: Re()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: Ke
          }),
          disabled: !Me,
          "aria-label": oe("bedwarsShop:resetQuickBuy"),
          title: oe("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            Ke ? (Ae(!1), ae()) : Ae(!0)
          },
          children: [(0, ie.jsx)(ne.e, {
            name: "rotate-left"
          }), Ke && oe("bedwarsShop:resetConfirm")]
        }), (0, ie.jsxs)("button", {
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: re,
          children: [(0, ie.jsx)(ne.e, {
            name: "check"
          }), oe("bedwarsShop:done")]
        })]
      })
    }
    var bY = je(37153);

    function dY(ee) {
      let {
        item: Qe,
        state: je,
        currency: le
      } = ee;
      const {
        t: Me
      } = (0, Ye.F)();
      if ("done" === je || "lost" === je) {
        var ae;
        const ee = null === (ae = Qe.bedwars) || void 0 === ae ? void 0 : ae.tiers,
          le = void 0 !== ee && ee.owned >= ee.total;
        return (0, ie.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, ie.jsx)(ne.e, {
            name: "done" === je ? "check" : "xmark"
          }), le && Me("bedwarsShop:max"), !le && Qe.buyButtonText && (0, ie.jsx)(CR.e, {
            text: Qe.buyButtonText
          })]
        })
      }
      return (0, ie.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [le && (0, ie.jsx)(SY, {
          currency: le,
          className: "BedwarsTilePriceIcon"
        }), (0, ie.jsx)("b", {
          children: (0, zR.d)(Qe, null)
        }), "short" === je && (0, ie.jsx)(ne.e, {
          name: "lock"
        })]
      })
    }

    function kY(ee) {
      var Qe;
      let {
        item: je
      } = ee;
      return (0, ie.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, ie.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [je.image && (0, ie.jsx)(JR, {
            item: je
          }), (null !== (Qe = je.amount) && void 0 !== Qe ? Qe : 0) > 1 && (0, ie.jsx)("b", {
            className: "BedwarsTileAmount",
            children: je.amount
          })]
        })
      })
    }

    function OY(ee) {
      var Qe, je, Me, ae, re;
      let {
        itemKey: oe,
        keyCode: Ke,
        touch: Ae,
        item: we,
        state: fe,
        currency: Ne,
        waiting: Pe,
        actions: me
      } = ee;
      const {
        t: pe
      } = (0, Ye.F)(), ce = (0, le.useRef)(null), ve = (0, le.useRef)({
        itemKey: oe,
        state: fe,
        actions: me
      });
      ve.current = {
        itemKey: oe,
        state: fe,
        actions: me
      };
      const Se = (0, le.useRef)(null),
        he = (0, le.useRef)(0),
        Ge = (0, le.useRef)(0),
        Fe = (0, le.useRef)(null),
        ge = (0, le.useRef)(!1),
        te = !0 === (null === (Qe = we.bedwars) || void 0 === Qe ? void 0 : Qe.stackable),
        Be = null === (je = we.bedwars) || void 0 === je ? void 0 : je.board,
        ze = () => {
          var ee, Qe;
          window.clearTimeout(he.current), window.clearInterval(Ge.current), null === (ee = Fe.current) || void 0 === ee || ee.abort(), Fe.current = null, Se.current = null, null === (Qe = ce.current) || void 0 === Qe || Qe.classList.remove("BedwarsTileHolding")
        };
      (0, le.useEffect)((() => ze), []);
      return (0, ie.jsxs)("button", {
        ref: ce,
        type: "button",
        className: Re()("BedwarsTile", `BedwarsTile-${fe}`),
        "data-key-code": null !== Ke && void 0 !== Ke ? Ke : void 0,
        "aria-disabled": "done" === fe || "lost" === fe || void 0,
        "data-pad-repeat": null !== (Me = (0, sR.b)(we)) && void 0 !== Me ? Me : void 0,
        "data-pad-repeat-wait": Pe || void 0,
        onPointerDown: ee => {
          if (ee.button > 0 || (0, HR.r)(ee.nativeEvent)) return;
          ze(), ge.current = !1, Se.current = {
            x: ee.clientX,
            y: ee.clientY
          };
          const Qe = "mouse" !== ee.pointerType;
          he.current = window.setTimeout((() => {
            (ee => {
              const Qe = ce.current;
              if (!Se.current || !Qe) return;
              const je = te && "buy" === ve.current.state;
              if ((je || ee) && (ge.current = !0, ee && ve.current.actions.showTip(ve.current.itemKey, Qe), je && ve.current.actions.attempt(ve.current.itemKey, Qe, !1))) {
                Qe.classList.add("BedwarsTileHolding");
                const ee = new AbortController;
                window.addEventListener("pointerdown", ze, {
                  capture: !0,
                  signal: ee.signal
                }), window.addEventListener("blur", ze, {
                  signal: ee.signal
                }), document.addEventListener("visibilitychange", ze, {
                  signal: ee.signal
                }), Fe.current = ee;
                let je = 0;
                Ge.current = window.setInterval((() => {
                  (++je > 16 || !ve.current.actions.attempt(ve.current.itemKey, Qe, !0)) && ze()
                }), 250)
              }
            })(Qe)
          }), 380)
        },
        onPointerMove: ee => {
          const Qe = Se.current;
          !Qe || ge.current || (0, GR.e)(Qe, ee) || window.clearTimeout(he.current)
        },
        onPointerUp: ze,
        onPointerCancel: ze,
        onPointerLeave: ee => {
          ze(), "mouse" === ee.pointerType && me.showTip(null, null)
        },
        onPointerEnter: ee => {
          "mouse" === ee.pointerType && ce.current && me.showTip(oe, ce.current)
        },
        onContextMenu: ee => {
          ee.preventDefault()
        },
        onClick: ee => {
          const Qe = ge.current && ee.detail > 0;
          ee.detail > 0 && (ge.current = !1), Qe || ce.current && me.attempt(oe, ce.current, !1)
        },
        children: [(Ke || Ae || we.badge) && (0, ie.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [Ke && (0, ie.jsx)(fM.b, {
            keyCode: Ke,
            padHidesKey: !0
          }), Ae && (0, ie.jsx)("span", {
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: ee => {
              ee.stopPropagation()
            },
            onClick: ee => {
              ee.stopPropagation(), me.showTip(oe, ce.current)
            },
            children: (0, ie.jsx)(ne.e, {
              name: "circle-info"
            })
          }), we.badge && (0, ie.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, ie.jsx)(CR.e, {
              text: we.badge.text
            })
          })]
        }), (null === (ae = we.bedwars) || void 0 === ae ? void 0 : ae.tiers) && (0, ie.jsx)(bY.c, {
          owned: we.bedwars.tiers.owned,
          total: we.bedwars.tiers.total
        }), (0, ie.jsx)(kY, {
          item: we
        }), (0, ie.jsxs)("span", {
          className: "BedwarsTileName",
          children: [Be && pe(`bedwarsShop:${Be}`), !Be && (0, ie.jsx)(CR.e, {
            text: null !== (re = we.customTitle) && void 0 !== re ? re : oe
          })]
        }), Be && (0, ie.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, ie.jsx)(CR.e, {
            text: we.description
          })
        }), (0, ie.jsx)(dY, {
          item: we,
          state: fe,
          currency: Ne
        })]
      })
    }

    function XY(ee) {
      ee.animate([{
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

    function xY(ee) {
      var Qe, je;
      let {
        itemKey: le,
        item: Me,
        className: ae,
        corner: ne,
        extra: Ye,
        bar: re,
        ...oe
      } = ee;
      return (0, ie.jsxs)("button", {
        type: "button",
        className: Re()("BedwarsTile", "BedwarsEditTile", ae),
        onContextMenu: ee => {
          ee.preventDefault()
        },
        ...oe,
        children: [(0, ie.jsx)("span", {
          className: "BedwarsTileCorner",
          children: ne
        }), Ye, (null === (Qe = Me.bedwars) || void 0 === Qe ? void 0 : Qe.tiers) && (0, ie.jsx)(bY.c, {
          owned: Me.bedwars.tiers.owned,
          total: Me.bedwars.tiers.total
        }), (0, ie.jsx)(kY, {
          item: Me
        }), (0, ie.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, ie.jsx)(CR.e, {
            text: null !== (je = Me.customTitle) && void 0 !== je ? je : le
          })
        }), re]
      })
    }

    function EY(ee) {
      let {
        shopInfo: Qe,
        categoryKey: je,
        editable: Me,
        draft: ae,
        setDraft: re,
        touch: oe,
        tileStateOf: Ke,
        currencyOf: Ae,
        keyCodes: we
      } = ee;
      const {
        t: fe
      } = (0, Ye.F)(), Ne = Me.maxPins, [Pe, me] = (0, le.useState)(null), pe = null !== Pe && ae.includes(Pe) ? Pe : null, ce = function(ee) {
        const [Qe, je] = (0, le.useState)(null), Me = (0, le.useRef)(null), ae = (0, le.useRef)(null), Re = (0, le.useRef)(!1), ne = (0, le.useRef)(ee);
        return ne.current = ee, (0, le.useEffect)((() => () => {
          var ee;
          null === (ee = ae.current) || void 0 === ee || ee.abort()
        }), []), {
          dragging: Qe,
          ghostRef: Me,
          onPointerDown: (ee, Qe) => {
            var le;
            if (Re.current = !1, Qe.button > 0 || (0, HR.r)(Qe.nativeEvent)) return;
            null === (le = ae.current) || void 0 === le || le.abort();
            const Ye = new AbortController;
            ae.current = Ye;
            const re = {
                x: Qe.clientX,
                y: Qe.clientY
              },
              oe = Qe.pointerId;
            let Ke = !1;
            window.addEventListener("pointermove", (Qe => {
              if (Qe.pointerId !== oe || !Ke && (0, GR.e)(re, Qe)) return;
              Ke || (Ke = !0, je({
                pin: ee,
                x: Qe.clientX,
                y: Qe.clientY
              }));
              const le = Me.current;
              le && (le.style.left = `${Qe.clientX}px`, le.style.top = `${Qe.clientY}px`), ne.current(ee, Qe.clientX, Qe.clientY)
            }), {
              signal: Ye.signal
            });
            const ie = ee => {
              ee.pointerId === oe && (Ye.abort(), Ke && (Re.current = !0, je(null)))
            };
            window.addEventListener("pointerup", ie, {
              signal: Ye.signal
            }), window.addEventListener("pointercancel", ie, {
              signal: Ye.signal
            })
          },
          endsDrag: () => {
            const ee = Re.current;
            return Re.current = !1, ee
          }
        }
      }(((ee, Qe, je) => {
        var le;
        const Me = null === (le = document.elementFromPoint(Qe, je)) || void 0 === le ? void 0 : le.closest("[data-qb-slot]"),
          Re = Me ? Math.min(Number(Me.dataset.qbSlot), ae.length - 1) : -1; - 1 !== Re && ae[Re] !== ee && re(yY(ae, ee, Re))
      })), ve = Qe[je].items;
      if (je !== Me.categoryKey) return (0, ie.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, CY.u)(ve).map((ee => {
          var Qe;
          const je = ve[ee],
            le = null === (Qe = je.bedwars) || void 0 === Qe ? void 0 : Qe.pin,
            Me = void 0 !== le && ae.includes(le);
          return (0, ie.jsx)(xY, {
            itemKey: ee,
            item: je,
            className: Re()({
              BedwarsEditTilePinned: Me,
              BedwarsEditTileOff: void 0 === le || !Me && ae.length >= Ne
            }),
            "aria-disabled": void 0 === le || void 0,
            "aria-pressed": Me,
            corner: null,
            bar: (0, ie.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, ie.jsx)(ne.e, {
                name: Me ? "check" : "plus"
              }), fe(Me ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: ee => {
              const Qe = void 0 === le ? null : function(ee, Qe, je) {
                return ee.includes(Qe) ? ee.filter((ee => ee !== Qe)) : ee.length < je ? [...ee, Qe] : null
              }(ae, le, Ne);
              Qe ? re(Qe) : XY(ee.currentTarget)
            }
          }, ee)
        }))
      });
      const Se = function(ee) {
          const Qe = new Map;
          for (const {
              categoryKey: le,
              tab: Me
            }
            of(0, CY.i)(ee)) {
            if (null === Me || "quickBuy" === Me) continue;
            const ae = ee[le].items;
            for (const ee in ae) {
              var je;
              const Me = null === (je = ae[ee].bedwars) || void 0 === je ? void 0 : je.pin;
              void 0 === Me || Qe.has(Me) || Qe.set(Me, {
                categoryKey: le,
                itemKey: ee
              })
            }
          }
          return Qe
        }(Qe),
        he = ae.flatMap((ee => {
          const je = Se.get(ee);
          return je ? [{
            pin: ee,
            ...je,
            item: Qe[je.categoryKey].items[je.itemKey]
          }] : []
        })),
        Ge = function(ee) {
          return (0, CY.u)(ee).filter((Qe => {
            var je;
            return void 0 === (null === (je = ee[Qe].bedwars) || void 0 === je ? void 0 : je.pin)
          }))
        }(ve),
        Fe = Math.max(0, Ne - he.length),
        ge = ce.dragging && Se.get(ce.dragging.pin),
        te = ee => {
          null !== pe && re(yY(ae, pe, Math.min(ee, ae.length - 1))), me(null)
        };
      return (0, ie.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [he.map(((ee, Qe) => {
          var je, le;
          let {
            pin: Me,
            itemKey: Ye,
            item: Ne
          } = ee;
          const Pe = oe ? null : null !== (je = we[Qe]) && void 0 !== je ? je : null;
          return (0, ie.jsx)(xY, {
            itemKey: Ye,
            item: Ne,
            className: Re()("BedwarsEditTileMovable", `BedwarsTile-${Ke(Ne)}`, {
              BedwarsEditTileSelected: pe === Me,
              BedwarsEditTileDragging: (null === (le = ce.dragging) || void 0 === le ? void 0 : le.pin) === Me
            }),
            "data-qb-slot": Qe,
            "data-pad-key": `quickBuy-${Me}`,
            "aria-pressed": pe === Me,
            corner: (0, ie.jsxs)(ie.Fragment, {
              children: [Pe && (0, ie.jsx)(fM.b, {
                keyCode: Pe,
                padHidesKey: !0
              }), oe && (0, ie.jsx)(ne.e, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, ie.jsx)("span", {
              className: "BedwarsEditRemove",
              "aria-label": fe("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: ee => {
                ee.stopPropagation()
              },
              onClick: ee => {
                ee.stopPropagation(), me(null), re(ae.filter((ee => ee !== Me)))
              },
              children: (0, ie.jsx)(ne.e, {
                name: "xmark"
              })
            }),
            bar: (0, ie.jsx)(dY, {
              item: Ne,
              state: Ke(Ne),
              currency: Ae(Ne)
            }),
            onPointerDown: ee => {
              ce.onPointerDown(Me, ee)
            },
            onClick: () => {
              ce.endsDrag() || (null === pe || pe === Me ? me(pe === Me ? null : Me) : te(Qe))
            }
          }, Me)
        })), Ge.map(((ee, Qe) => {
          var je;
          const le = ve[ee],
            Me = oe ? null : null !== (je = we[he.length + Qe]) && void 0 !== je ? je : null;
          return (0, ie.jsx)(xY, {
            itemKey: ee,
            item: le,
            className: Re()("BedwarsEditTileLocked", `BedwarsTile-${Ke(le)}`),
            "data-qb-slot": he.length + Qe,
            title: fe("bedwarsShop:luckyLocked"),
            corner: (0, ie.jsxs)(ie.Fragment, {
              children: [Me && (0, ie.jsx)(fM.b, {
                keyCode: Me,
                padHidesKey: !0
              }), le.badge && (0, ie.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, ie.jsx)(CR.e, {
                  text: le.badge.text
                })
              })]
            }),
            extra: (0, ie.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, ie.jsx)(ne.e, {
                name: "lock"
              })
            }),
            bar: (0, ie.jsx)(dY, {
              item: le,
              state: Ke(le),
              currency: Ae(le)
            }),
            onClick: ee => {
              null === pe ? XY(ee.currentTarget) : te(ae.length - 1)
            }
          }, ee)
        })), Array.from({
          length: Fe
        }, ((ee, Qe) => (0, ie.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": he.length + Ge.length + Qe,
          children: (0, ie.jsx)(ne.e, {
            name: "plus"
          })
        }, Qe))), ce.dragging && ge && (0, ie.jsx)("span", {
          ref: ce.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: ce.dragging.x,
            top: ce.dragging.y
          },
          children: (0, ie.jsx)(JR, {
            item: Qe[ge.categoryKey].items[ge.itemKey]
          })
        })]
      })
    }
    var VY = je(2412);
    const uY = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up"
      },
      ZY = new Map([
        [VY.h, "shield-halved"],
        [VY.k, "gavel"],
        [VY.o, "hammer"]
      ]);

    function DY(ee) {
      let {
        tabs: Qe,
        labels: je,
        named: le,
        selectedCategoryKey: Me,
        selectCategory: ae,
        quickBuyDot: oe,
        disabled: Ke,
        editKey: Ae,
        manageLobby: we
      } = ee;
      const {
        t: fe
      } = (0, Ye.F)();
      return (0, ie.jsxs)("nav", {
        className: Re()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: le
        }),
        "data-pad-tabs": "2",
        children: [Qe.map(((ee, Qe) => {
          var Ye;
          const {
            categoryKey: Ae,
            tab: we
          } = ee, fe = Ae === Me, Ne = je[Qe];
          return (0, ie.jsxs)("button", {
            type: "button",
            className: Re()("BedwarsShopTab", {
              BedwarsShopTabSelected: fe
            }),
            "aria-label": le ? void 0 : Ne,
            title: le ? void 0 : Ne,
            "aria-pressed": fe,
            disabled: Ke(ee),
            "data-pad-tab": !0,
            "data-pad-selected": fe ? "true" : void 0,
            "data-pad-default-focus": fe && (0, sR.c)(Ae) || void 0,
            onClick: () => {
              ae(Ae)
            },
            children: [(0, ie.jsx)(ne.e, {
              name: null === we ? null !== (Ye = ZY.get(Ae)) && void 0 !== Ye ? Ye : "list" : uY[we]
            }), le && (0, ie.jsx)("span", {
              className: "BedwarsShopTabName",
              children: Ne
            }), "quickBuy" === we && !fe && oe && (0, ie.jsx)(re.d, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, Ae)
        })), Ae && (0, ie.jsx)("button", {
          type: "button",
          className: Re()("BedwarsShopTab", {
            BedwarsShopTabSelected: Ae.editing
          }),
          "aria-label": fe(Ae.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: fe(Ae.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": Ae.editing,
          disabled: Ae.disabled,
          onClick: Ae.toggle,
          children: (0, ie.jsx)(ne.e, {
            name: Ae.editing ? "check" : "pen"
          })
        }), we && (0, ie.jsx)("button", {
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": fe("lobbyManageEntry:manageLobby"),
          title: fe("lobbyManageEntry:manageLobby"),
          onClick: we,
          "data-pad-destructive": !0,
          children: (0, ie.jsx)(ne.e, {
            name: "users-gear"
          })
        })]
      })
    }

    function er(ee) {
      var Qe;
      const je = function(ee) {
          var Qe;
          const je = (0, CY.i)(ee).find((ee => {
              let {
                tab: Qe
              } = ee;
              return "quickBuy" === Qe
            })),
            le = je && (null === (Qe = ee[je.categoryKey].bedwars) || void 0 === Qe ? void 0 : Qe.quickBuy);
          return je && le ? {
            categoryKey: je.categoryKey,
            ...le
          } : null
        }(ee),
        [Me, ae] = (0, le.useState)(null),
        Re = (0, le.useRef)(Me);
      Re.current = Me;
      const ne = null === je || void 0 === je ? void 0 : je.pins,
        Ye = (0, le.useRef)(ne);
      Ye.current = ne;
      const [re, oe] = (0, le.useState)(null), Ke = () => {
        var ee;
        const Qe = Re.current;
        if (!Qe) return null;
        const je = null !== (ee = Ye.current) && void 0 !== ee ? ee : Qe.from;
        return IY(Qe.pins, Qe.from) || IY(Qe.pins, je) ? null : (Se.gameBridge.send("saveBedwarsQuickBuy", {
          pins: Qe.pins
        }), je)
      }, ie = () => {
        const ee = Ke();
        ee && oe(ee), ae(null)
      }, Ae = null !== je;
      (0, le.useEffect)((() => {
        !Ae && Re.current && ie()
      }), [Ae]), (0, le.useEffect)((() => () => {
        Ke()
      }), []);
      const we = null !== re && void 0 !== ne && IY(ne, re);
      return re && !we && oe(null), {
        editable: je,
        saving: we,
        draft: null !== (Qe = null === Me || void 0 === Me ? void 0 : Me.pins) && void 0 !== Qe ? Qe : null,
        setDraft: ee => {
          ae((Qe => Qe && {
            from: Qe.from,
            pins: ee
          }))
        },
        start: () => {
          je && ae({
            from: je.pins,
            pins: [...je.pins]
          })
        },
        finish: ie
      }
    }

    function Qr(ee) {
      let {
        scrollerRef: Qe
      } = ee;
      const je = (0, le.useRef)(null),
        Me = (0, le.useRef)(null);
      (0, le.useEffect)((() => {
        const ee = Qe.current,
          le = je.current,
          ae = Me.current;
        if (!ee || !le || !ae) return;
        const Re = () => {
          const Qe = ee.clientHeight / Math.max(1, ee.scrollHeight);
          le.classList.toggle("BedwarsShopScrollbarIdle", ee.scrollHeight - ee.clientHeight <= 1);
          const je = Math.max(28, Math.round(le.clientHeight * Math.min(1, Qe))),
            Me = Math.max(1, ee.scrollHeight - ee.clientHeight);
          ae.style.height = `${je}px`, ae.style.transform = `translateY(${Math.round((le.clientHeight-je)*ee.scrollTop/Me)}px)`
        };
        Re(), ee.addEventListener("scroll", Re, {
          passive: !0
        });
        const ne = new ResizeObserver(Re);
        return ne.observe(ee), ee.firstElementChild && ne.observe(ee.firstElementChild), () => {
          ee.removeEventListener("scroll", Re), ne.disconnect()
        }
      }), [Qe]);
      return (0, ie.jsx)("div", {
        ref: je,
        className: "BedwarsShopScrollbar",
        onPointerDown: ee => {
          const je = Qe.current,
            le = Me.current;
          if (!je || !le || ee.target !== ee.currentTarget) return;
          const ae = ee.clientY < le.getBoundingClientRect().top;
          je.scrollBy({
            top: (ae ? -1 : 1) * je.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, ie.jsx)("div", {
          ref: Me,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: ee => {
            const le = Qe.current,
              ae = je.current,
              Re = Me.current;
            if (!le || !ae || !Re) return;
            ee.preventDefault(), ee.stopPropagation(), Re.setPointerCapture(ee.pointerId);
            const ne = ee.clientY,
              Ye = le.scrollTop,
              re = (le.scrollHeight - le.clientHeight) / Math.max(1, ae.clientHeight - Re.offsetHeight),
              oe = ee => {
                le.scrollTop = Ye + (ee.clientY - ne) * re
              },
              Ke = () => {
                Re.removeEventListener("pointermove", oe), Re.removeEventListener("pointerup", Ke), Re.removeEventListener("pointercancel", Ke)
              };
            Re.addEventListener("pointermove", oe), Re.addEventListener("pointerup", Ke), Re.addEventListener("pointercancel", Ke)
          }
        })
      })
    }
    var jr = je(37165),
      lr = je(37159),
      Mr = je(37161);

    function ar(ee) {
      let {
        currencyAmounts: Qe,
        fx: je,
        onFxEnd: le
      } = ee;
      return (0, ie.jsx)("div", {
        className: "BedwarsShopWallet",
        children: Qe && Rr(Object.keys(Qe)).map((ee => {
          const Me = Qe[ee];
          return Me.hidden ? null : (0, ie.jsx)(nr, {
            currency: ee,
            info: Me,
            fx: je.filter((Qe => Qe.currency === ee)),
            onFxEnd: le
          }, ee)
        }))
      })
    }

    function Rr(ee) {
      const Qe = ee => {
        const Qe = Mr.c.indexOf(ee);
        return -1 === Qe ? Mr.c.length : Qe
      };
      return [...ee].sort(((ee, je) => Qe(ee) - Qe(je)))
    }

    function nr(ee) {
      var Qe;
      let {
        currency: je,
        info: Me,
        fx: ae,
        onFxEnd: ne
      } = ee;
      const Ye = (0, le.useRef)(null),
        re = (0, le.useRef)(null);
      (0, lr.h)(je, re);
      const oe = (0, lr.i)(je, Me.amount),
        Ke = null === (Qe = ae.findLast((ee => null === ee.amount))) || void 0 === Qe ? void 0 : Qe.id;
      return (0, le.useEffect)((() => {
        var ee;
        void 0 !== Ke && (null === (ee = Ye.current) || void 0 === ee || ee.animate([{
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
      }), [Ke]), (0, ie.jsxs)("span", {
        ref: Ye,
        className: Re()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === oe
        }),
        title: je,
        children: [(0, ie.jsx)(SY, {
          currency: Me,
          className: "BedwarsShopChipIcon",
          iconRef: re
        }), (0, ie.jsx)("b", {
          children: (0, jr.c)(oe, 4)
        }), ae.map((ee => (0, ie.jsx)("i", {
          className: null === ee.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            ne(ee.id)
          },
          children: null !== ee.amount && `-${ee.amount}`
        }, ee.id)))]
      })
    }
    const Yr = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDivShop", "EverythingMenuBody"];
    let rr = !1;

    function or() {
      return !rr
    }
    const Kr = ["upgrades", "luckyUpgrades"],
      ir = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function Ar(ee) {
      var Qe, je, Me;
      const {
        shopInfo: ae,
        selectedCategoryKey: ne,
        selectCategory: re,
        canAfford: oe,
        currencyAmounts: Ae,
        awaitingPurchase: we,
        message: fe,
        renderCategoryRows: Ne,
        manageLobby: Pe
      } = ee, {
        t: me
      } = (0, Ye.F)(), {
        isTouchScreen: pe
      } = (0, Be.n)(["isTouchScreen"]), ce = !0 === (null === (Qe = (0, HY.i)()) || void 0 === Qe ? void 0 : Qe.goldDot), ve = (0, le.useContext)(JY), Se = (0, Ql.h)(Ke.j) ? CY.d : CY.f, he = (0, CY.q)(ae, Se), Ge = he > Se.maxRows, Fe = (0, le.useRef)(null), ge = (0, le.useRef)(0), [te, ze] = (0, le.useState)(null), [Le, Te] = (0, le.useState)([]), [Ue, qe] = (0, le.useState)([]), Je = er(ae), We = Je.draft, Ce = (0, CY.i)(ae), ye = (0, le.useRef)(null), Ie = Ce.map((ee => {
        var Qe;
        let {
          categoryKey: je,
          tab: le
        } = ee;
        return me(null === le ? null !== (Qe = ae[je].customTitle) && void 0 !== Qe ? Qe : je : `bedwarsShop:${le}`)
      })), He = function(ee, Qe) {
        const [je, Me] = (0, le.useState)(""), [ae, Re] = (0, le.useState)("measureIcons"), ne = (0, le.useRef)(0);
        return (0, le.useLayoutEffect)((() => {
          const Qe = ee.current,
            je = null === Qe || void 0 === Qe ? void 0 : Qe.querySelector(".BedwarsShopWallet");
          if (!Qe || !je) return;
          const le = new ResizeObserver((() => {
            Me(`${Qe.offsetWidth}:${je.offsetWidth}`)
          }));
          return le.observe(Qe), le.observe(je), () => {
            le.disconnect()
          }
        }), [ee]), (0, le.useLayoutEffect)((() => {
          Re("measureIcons")
        }), [je, Qe]), (0, le.useLayoutEffect)((() => {
          const Qe = ee.current;
          Qe && 0 !== Qe.offsetWidth && ("measureIcons" === ae ? (ne.current = Qe.offsetHeight, Re("measureNames")) : "measureNames" === ae && Re(Qe.offsetHeight > ne.current || Qe.scrollWidth > Qe.clientWidth + 1 ? "icons" : "names"))
        }), [ae, je, ee]), "names" === ae || "measureNames" === ae
      }(ye, [...Ie, Pe && "manageLobby", Je.editable && "editQuickBuy", We && "editing"].join()), se = null === (je = Ce.find((ee => ee.categoryKey === ne))) || void 0 === je ? void 0 : je.tab, be = null === se, de = ae[ne].items, ke = (0, CY.j)(de), Oe = ee => oe(ee, (0, zR.d)(ee, null)), Xe = ee => ee.currency ? null === Ae || void 0 === Ae ? void 0 : Ae[ee.currency] : void 0, xe = (0, le.useRef)({
        props: ee,
        items: de,
        selectedTab: se
      });
      xe.current = {
        props: ee,
        items: de,
        selectedTab: se
      }, (0, le.useEffect)((() => {
        var ee;
        null === (ee = Fe.current) || void 0 === ee || ee.scrollTo({
          top: 0
        }), ze(null)
      }), [ne]), (0, WY.b)((ee => !pe && ir.includes(ee.code) && !ee.ctrlKey && !ee.altKey && !ee.metaKey && !(0, qY.isTypingInInput)()), (ee => {
        var Qe, je;
        (ee.stopPropagation(), ee.repeat) || (null === (Qe = Fe.current) || void 0 === Qe || null === (je = Qe.querySelector(`.BedwarsTile[data-key-code="${ee.code}"]`)) || void 0 === je || je.click())
      }));
      const Ee = ee => {
          Te((Qe => [...Qe, ee]))
        },
        Ve = {
          attempt: (ee, Qe, je) => {
            const {
              props: le,
              items: Me,
              selectedTab: ae
            } = xe.current, Re = Me[ee];
            if (!Re) return !1;
            if (je && le.awaitingPurchase) return !0;
            const ne = (0, zR.d)(Re, null),
              Ye = (0, CY.v)(Re, le.canAfford(Re, ne));
            if ("buy" !== Ye) return Qe.animate([{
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
            }), "short" === Ye && Re.currency && Ee({
              id: ge.current++,
              currency: Re.currency,
              amount: null
            }), !1;
            le.buy(ee, Re), Qe.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), Re.currency && ne > 0 && Ee({
              id: ge.current++,
              currency: Re.currency,
              amount: ne
            });
            const re = Qe.querySelector(".BedwarsTileArtBox");
            if (re && ae && !Kr.includes(ae)) {
              const ee = re.getBoundingClientRect(),
                Qe = {
                  id: ge.current++,
                  item: Re,
                  left: ee.left,
                  top: ee.top,
                  size: ee.width,
                  drop: window.innerHeight - ee.top
                };
              qe((ee => [...ee, Qe]))
            }
            return !0
          },
          showTip: (ee, Qe) => {
            if (null === ee || null === Qe) return void ze(null);
            const je = Qe.getBoundingClientRect();
            ze({
              itemKey: ee,
              left: je.left + je.width / 2,
              top: je.top,
              bottom: je.bottom
            })
          }
        },
        ue = (ee, Qe, je) => {
          var le;
          const Me = de[Qe];
          return (0, ie.jsx)(OY, {
            itemKey: Qe,
            keyCode: null !== (le = ir[je]) && void 0 !== le ? le : null,
            touch: pe,
            item: Me,
            state: (0, CY.v)(Me, Oe(Me)),
            currency: Xe(Me),
            waiting: we,
            actions: Ve
          }, ee)
        },
        Ze = Je.editable,
        De = Ze && {
          editing: null !== We,
          disabled: Je.saving,
          toggle: () => {
            null === We ? Je.start() : Je.finish(), re(Ze.categoryKey)
          }
        },
        eQ = te ? de[te.itemKey] : void 0;
      ! function(ee, Qe) {
        const je = (0, le.useRef)(ee);
        je.current = ee, (0, le.useEffect)((() => {
          const ee = () => {
            rr = je.current, Qe(null)
          };
          return window.addEventListener("pointerdown", ee, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", ee, {
              capture: !0
            }), rr = !1
          }
        }), [Qe])
      }(void 0 !== eQ, ze);
      const QQ = {
        "--bwRows": Math.min(Se.maxRows, he),
        "--bwCols": Se.columns,
        "--bwRepeat": "250ms"
      };
      return (0, ie.jsxs)("div", {
        className: Re()("BedwarsShopHost", {
          BedwarsShopTouch: pe,
          BedwarsShopScrolls: Ge
        }),
        style: QQ,
        children: [(0, ie.jsxs)("div", {
          className: Re()("BedwarsShop", {
            BedwarsShopEditing: We
          }),
          children: [(0, ie.jsx)("div", {
            ref: ve,
            className: "BedwarsShopClose"
          }), (0, ie.jsxs)("header", {
            ref: ye,
            className: "BedwarsShopHead",
            children: [(0, ie.jsx)(DY, {
              tabs: Ce,
              labels: Ie,
              named: He,
              selectedCategoryKey: ne,
              selectCategory: re,
              quickBuyDot: ce,
              disabled: ee => {
                let {
                  categoryKey: Qe,
                  tab: je
                } = ee;
                return null !== We && ! function(ee, Qe) {
                  return "quickBuy" === ee || Object.values(Qe).some((ee => {
                    var Qe;
                    return void 0 !== (null === (Qe = ee.bedwars) || void 0 === Qe ? void 0 : Qe.pin)
                  }))
                }(je, ae[Qe].items)
              },
              editKey: De,
              manageLobby: Pe
            }), We && Ze && De && (0, ie.jsx)(sY, {
              count: We.length,
              max: Ze.maxPins,
              canReset: !IY(We, Ze.defaults),
              onReset: () => {
                Je.setDraft([...Ze.defaults])
              },
              onDone: De.toggle
            }), !We && (0, ie.jsx)(ar, {
              currencyAmounts: Ae,
              fx: Le,
              onFxEnd: ee => {
                Te((Qe => Qe.filter((Qe => Qe.id !== ee))))
              }
            })]
          }), (0, ie.jsxs)("div", {
            className: "BedwarsShopMain",
            children: [(0, ie.jsx)("div", {
              ref: Fe,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                ze(null)
              },
              children: (0, ie.jsxs)("div", {
                className: "BedwarsShopWellInner",
                children: [be && (0, ie.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: Ne()
                }), ke.length > 0 && (0, ie.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": ke.length
                  },
                  children: ke.map(((ee, Qe) => {
                    let {
                      stat: je,
                      itemKey: le
                    } = ee;
                    return ue(je, le, Qe)
                  }))
                }), We && Ze && !be && (0, ie.jsx)(EY, {
                  shopInfo: ae,
                  categoryKey: ne,
                  editable: Ze,
                  draft: We,
                  setDraft: Je.setDraft,
                  touch: pe,
                  tileStateOf: ee => (0, CY.v)(ee, Oe(ee)),
                  currencyOf: Xe,
                  keyCodes: ir
                }, ne), !We && !be && (0, ie.jsx)("div", {
                  className: "BedwarsShopGrid",
                  children: (0, CY.u)(de).map(((ee, Qe) => ue(ee, ee, ke.length + Qe)))
                })]
              })
            }), (0, ie.jsx)(Qr, {
              scrollerRef: Fe
            })]
          }), fe]
        }), te && eQ && (0, ie.jsxs)("div", {
          className: Re()("BedwarsShopTip", {
            BedwarsShopTipBelow: te.top < 120
          }),
          style: {
            "--bwTipX": `${te.left}px`,
            top: te.top < 120 ? te.bottom : te.top
          },
          children: [(0, ie.jsx)("b", {
            children: (0, ie.jsx)(CR.e, {
              text: null !== (Me = eQ.customTitle) && void 0 !== Me ? Me : te.itemKey
            })
          }), (0, ie.jsx)(CR.e, {
            text: eQ.description
          })]
        }), Ue.map((ee => (0, ie.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: ee.left,
            top: ee.top,
            width: ee.size,
            height: ee.size,
            "--bwDrop": `${ee.drop}px`
          },
          onAnimationEnd: () => {
            qe((Qe => Qe.filter((Qe => Qe.id !== ee.id))))
          },
          children: ee.item.image && (0, ie.jsx)(JR, {
            item: ee.item
          })
        }, ee.id)))]
      })
    }

    function wr(ee) {
      let {
        currency: Qe,
        info: je,
        smaller: Me,
        show: ae
      } = ee;
      const ne = (0, le.useRef)(null);
      (0, lr.h)(Qe, ne, ae);
      const Ye = (0, lr.i)(Qe, je.amount);
      return (0, ie.jsxs)("div", {
        className: Re()("ShopCurrencyDiv", {
          SmallText: Me
        }),
        children: [(0, ie.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, ie.jsx)("div", {
            ref: ne,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: je.iconColour
            },
            children: (0, ie.jsx)(vY, {
              iconName: je.icon
            })
          }), "\xa0", (0, jr.c)(Ye, 6)]
        }), void 0 !== je.subtext && je.subtext.length > 0 && (0, ie.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, ie.jsx)(CR.e, {
            text: je.subtext
          })
        })]
      })
    }
    class fr {
      constructor(ee) {
        this.info = ee
      }
      static fromShopInfo(ee) {
        const Qe = {};
        for (const je in ee) {
          const le = !0 === ee[je].redDot && !0 !== ee[je].forceRemoveRedDot;
          Qe[je] = {
            redDot: le,
            items: {}
          };
          for (const Me in ee[je].items) {
            const le = ee[je].items[Me],
              ae = !0 === le.redDot && !0 !== le.forceRemoveRedDot;
            Qe[je].items[Me] = {
              redDot: ae
            }
          }
        }
        return new fr(Qe)
      }
      anyCategoryHasRedDots() {
        for (const ee in this.info)
          if (this.categoryHasRedDot(ee)) return !0;
        return !1
      }
      doesCategoryExist(ee) {
        return !(0, uj.F)(this.info[ee])
      }
      categoryHasRedDot(ee) {
        return !0 === this.info[ee].redDot
      }
      updateCategoryRedDot(ee, Qe) {
        this.info[ee].redDot = Qe
      }
      doesItemExist(ee, Qe) {
        return this.doesCategoryExist(ee) && !(0, uj.F)(this.info[ee].items[Qe])
      }
      itemHasRedDot(ee, Qe) {
        return !0 === this.info[ee].items[Qe].redDot
      }
      updateItemRedDot(ee, Qe, je) {
        this.info[ee].items[Qe].redDot = je
      }
      shallowCopy() {
        return new fr(this.info)
      }
    }

    function Nr(ee, Qe) {
      return `${ee}\x1f${Qe}`
    }

    function Pr(ee, Qe, je) {
      const le = fr.fromShopInfo(ee);
      for (const ne in ee) {
        var Me;
        if (je.doesCategoryExist(ne)) {
          (null === (Me = Qe[ne]) || void 0 === Me ? void 0 : Me.redDot) === ee[ne].redDot && le.updateCategoryRedDot(ne, je.categoryHasRedDot(ne));
          for (const Me in ee[ne].items) {
            var ae, Re;
            je.doesItemExist(ne, Me) && ((null === (ae = Qe[ne]) || void 0 === ae || null === (Re = ae.items[Me]) || void 0 === Re ? void 0 : Re.redDot) === ee[ne].items[Me].redDot && le.updateItemRedDot(ne, Me, je.itemHasRedDot(ne, Me)))
          }
        }
      }
      return le
    }

    function mr(ee, Qe, je, le, Me) {
      if (null !== Qe && !le) return Qe;
      if (null === je || !ee[je] || Me && !le) {
        const Qe = (0, CY.m)(ee);
        return Qe.length > 0 ? Qe[0] : null
      }
      return je
    }

    function pr(ee, Qe, je) {
      if ((0, uj.F)(ee) || 0 === Object.keys(ee).length) return {
        shopInfo: {},
        redDotInfo: fr.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: le,
        autoSelectCategory: Me
      } = function(ee) {
        const Qe = Ue.siteUsedData[Ue.siteUsed].adConfig.showRewardedAds,
          je = {};
        let le = null;
        for (const Me in ee) {
          const ae = ee[Me],
            Re = {};
          let ne = !1;
          for (const ee in ae.items) {
            const je = ae.items[ee];
            (0, zR.k)(je, Qe) && (Re[ee] = je, ne = !0)
          }
          ne && (je[Me] = {
            ...ae,
            items: Re
          }, !0 === ae.autoSelectCategory && (le = Me))
        }
        return {
          shopInfo: je,
          autoSelectCategory: le
        }
      }(ee);
      return {
        shopInfo: le,
        redDotInfo: Pr(le, Qe.shopInfo, Qe.redDotInfo),
        selectedCategoryKey: mr(le, Me, Qe.selectedCategoryKey, je, (0, CY.p)(le) && !(0, CY.p)(Qe.shopInfo))
      }
    }

    function cr(ee, Qe, je, le, Me) {
      const ae = {},
        Re = (ee, Qe, Re, ne) => {
          var Ye, re;
          const oe = Nr(ee, Qe),
            Ke = null !== (Ye = je[oe]) && void 0 !== Ye ? Ye : je[Qe];
          if (null !== (re = ne.userInput) && void 0 !== re && re.type) switch (ne.userInput.type) {
            case "dropdown": {
              var ie;
              const ee = !Ke || !ne.userInput.dropdownOptions.some((ee => (0, zR.g)(ee) === Ke)),
                Qe = ne.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === Re || void 0 === Re || null === (ie = Re.userInput) || void 0 === ie ? void 0 : ie.type) || JSON.stringify(Re.userInput.dropdownOptions) !== JSON.stringify(ne.userInput.dropdownOptions)),
                je = ne.userInput,
                le = !(0, uj.F)(je.initialValue) && je.dropdownOptions.some((ee => (0, zR.g)(ee) === je.initialValue));
              var Ae;
              if (ee || Qe)
                if (le) ae[oe] = null !== (Ae = ne.userInput.initialValue) && void 0 !== Ae ? Ae : null;
                else ne.userInput.dropdownOptions.length > 0 ? ae[oe] = (0, zR.g)(ne.userInput.dropdownOptions[0]) : ae[oe] = null;
              else ae[oe] = Ke;
              return
            }
            case "text":
            case "number":
              var we, fe, Ne;
              if ((null === Re || void 0 === Re ? void 0 : Re.userInput) !== ne.userInput) ae[oe] = null !== (we = null !== (fe = ne.userInput.initialValue) && void 0 !== fe ? fe : Ke) && void 0 !== we ? we : "";
              else ae[oe] = null !== (Ne = null !== Ke && void 0 !== Ke ? Ke : ne.userInput.initialValue) && void 0 !== Ne ? Ne : "";
              return;
            case "color":
              var Pe, me, pe;
              if ((null === Re || void 0 === Re ? void 0 : Re.userInput) !== ne.userInput) ae[oe] = null !== (Pe = null !== (me = ne.userInput.initialValue) && void 0 !== me ? me : Ke) && void 0 !== Pe ? Pe : "#000000";
              else ae[oe] = null !== (pe = null !== Ke && void 0 !== Ke ? Ke : ne.userInput.initialValue) && void 0 !== pe ? pe : "#000000";
              return;
            case "player": {
              const ee = (0, zR.i)(le, Me, ne.userInput);
              return void(Ke && ee.includes(Ke) ? ae[oe] = Ke : ae[oe] = ee.length > 0 ? ee[0] : null)
            }
          }
        };
      for (const Ye in ee)
        for (const je in ee[Ye].items) {
          var ne;
          const le = ee[Ye].items[je];
          Re(Ye, je, null === (ne = Qe[Ye]) || void 0 === ne ? void 0 : ne.items[je], le)
        }
      return ae
    }
    const vr = (0, le.memo)((function(ee) {
      let {
        show: Qe
      } = ee;
      const je = (0, Nj.i)("players", Fr),
        Me = (0, Nj.i)("players", gr),
        ae = (0, bR.e)(),
        [ne, Ye] = (0, le.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: fr.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        Ke = (0, le.useRef)(""),
        Ae = (0, le.useRef)(null),
        fe = (0, le.useRef)(0),
        Ne = (0, le.useRef)(void 0),
        Pe = (0, le.useRef)(null),
        me = (0, le.useRef)(ne),
        ce = (0, le.useRef)(null),
        ve = (0, le.useRef)(!1),
        he = ne.redDotInfo.anyCategoryHasRedDots(),
        [Ge, Fe] = (0, le.useState)(null),
        ge = (0, le.useRef)(!1);
      let te = !1,
        ze = 0,
        Le = 0;
      if (ne.currencyAmounts) {
        for (const ee in ne.currencyAmounts) {
          var Te;
          const Qe = ne.currencyAmounts[ee];
          Qe.hidden || (ze++, (null === (Te = Qe.subtext) || void 0 === Te ? void 0 : Te.length) > 0 && Le++)
        }
        te = ze + Le > 4
      }(0, le.useEffect)((() => {
        Zj.i.iK("showShopIconRedDot", he, !0)
      }), [he]), (0, le.useEffect)((() => {
        Se.gameBridge.send("setShopOpen", Qe), Qe || (clearTimeout(Ne.current), Ye((ee => ee.awaitingPurchase ? {
          ...ee,
          awaitingPurchase: !1
        } : ee)))
      }), [Qe]), (0, le.useEffect)((() => () => {
        Se.gameBridge.send("setShopOpen", !1), clearTimeout(Ne.current)
      }), []), (0, le.useEffect)((() => {
        var ee;
        me.current = ne, (0, HY.e)((null !== (ee = ce.current) && void 0 !== ee ? ee : ne).shopInfo, ne.currencyAmounts)
      }), [ne]), (0, le.useEffect)((() => {
        if (null === Ge) return;
        return (0, HR.d)("pointerdown", (ee => {
          const Qe = ee.target;
          null !== Qe && void 0 !== Qe && Qe.closest(".ShopItem") || Fe(null)
        }))
      }), [Ge]);
      const Ue = ee => {
          Ye((Qe => ({
            ...Qe,
            ...ee
          })))
        },
        qe = ee => {
          var Qe;
          clearTimeout(null === (Qe = ne.onBoughtInfo) || void 0 === Qe ? void 0 : Qe.timeout);
          const je = setTimeout((() => {
            Ue({
              onBoughtInfo: null
            })
          }), kR.c);
          Ke.current = ee, Ue({
            onBoughtInfo: {
              text: ee,
              timeout: je,
              categoryKey: Ae.current
            }
          })
        },
        Je = ee => {
          const Qe = pr(ee, ne, !0);
          return (0 === Object.keys(Qe.shopInfo).length || ve.current && !(0, CY.p)(Qe.shopInfo)) && Be.d.set({
            openEverythingMenuName: null
          }), {
            ...Qe,
            userInputsPerItem: cr(Qe.shopInfo, ne.shopInfo, ne.userInputsPerItem, je, Me)
          }
        },
        We = () => {
          var ee;
          return null !== (ee = ce.current) && void 0 !== ee ? ee : ne
        },
        Ce = ee => {
          const Qe = We(),
            je = pr(ee, Qe, !1);
          ce.current = je, (0, HY.e)(je.shopInfo, me.current.currencyAmounts);
          const le = je.redDotInfo.anyCategoryHasRedDots();
          le !== Qe.redDotInfo.anyCategoryHasRedDots() && Zj.i.iK("showShopIconRedDot", le, !0)
        },
        ye = () => {
          const ee = ce.current;
          null !== ee && (ce.current = null, Ye((Qe => {
            const le = cr(ee.shopInfo, Qe.shopInfo, Qe.userInputsPerItem, je, Me);
            return {
              ...Qe,
              ...ee,
              userInputsPerItem: le
            }
          })))
        },
        Ie = (ee, Qe, je) => {
          const le = ne.selectedCategoryKey,
            Me = Nr(le, ee),
            ae = null !== je && void 0 !== je ? je : ne.userInputsPerItem[Me],
            Re = {
              categoryKey: le,
              itemKey: ee,
              userInput: ae
            };
          if (Ae.current = le, Qe.isRewardedAd) {
            if (Date.now() - fe.current < 5e3) return;
            (0, uQ.T)((() => {
              var je, le, ae;
              console.log("bought rewarded ad");
              const ne = ce.current,
                Ye = (null !== ne && void 0 !== ne ? ne : me.current).shopInfo,
                re = Re.categoryKey ? null === (je = Ye[Re.categoryKey]) || void 0 === je ? void 0 : je.items[ee] : null;
              if (!re || !re.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (le = Qe.userInput) || void 0 === le ? void 0 : le.type) === (null === re || void 0 === re || null === (ae = re.userInput) || void 0 === ae ? void 0 : ae.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: oe,
                userInputsPerItem: Ke
              } = me.current, ie = be.current;
              Re.userInput = (null === ne ? Ke : cr(ne.shopInfo, oe, Ke, ie.playerIds, ie.localPlayerId))[Me], Se.gameBridge.send("buyShopItem", Re), Qe.onBoughtMessage && qe(Qe.onBoughtMessage)
            })), fe.current = Date.now()
          } else {
            Se.gameBridge.send("buyShopItem", Re), Ue({
              awaitingPurchase: !0
            }), clearTimeout(Ne.current), Ne.current = setTimeout((() => {
              Pe.current = null, Ue({
                awaitingPurchase: !1
              })
            }), 1e3);
            const ee = (0, zR.d)(Qe, ae);
            if (Pe.current = null, !isNaN(ee) && (0, kR.g)(ne.currencyAmounts, Qe.currency)) {
              0 !== ee && (Pe.current = {
                currency: Qe.currency,
                amountBefore: ne.currencyAmounts[Qe.currency].amount
              });
              const je = {
                ...ne.currencyAmounts
              };
              je[Qe.currency].amount -= ee, Ue({
                currencyAmounts: je
              })
            }
            Qe.onBoughtMessage && qe(Qe.onBoughtMessage)
          }
        },
        He = (ee, Qe) => {
          if (null === Qe || !ee.shopInfo[Qe]) return ee;
          let je = ee.redDotInfo;
          return je.categoryHasRedDot(Qe) && (je.updateCategoryRedDot(Qe, !1), je = je.shallowCopy()), {
            ...ee,
            selectedCategoryKey: Qe,
            redDotInfo: je
          }
        },
        se = ee => {
          ye(), Ye((Qe => He(Qe, ee)))
        };
      (0, Gj.e)(sR.i, (() => {
        ye(), Ye((ee => {
          const Qe = (0, sR.j)((0, CY.m)(ee.shopInfo), ee.selectedCategoryKey, (Qe => (0, sR.g)(ee.shopInfo[Qe].items)));
          return Qe === ee.selectedCategoryKey ? ee : He(ee, Qe)
        }))
      })), (0, Gj.e)("showShopFromServer", (ee => {
        let {
          toggle: je,
          IQ: le
        } = ee;
        const Me = 0 !== Object.keys(We().shopInfo).length;
        le && se(le), !Me || je && Qe ? Be.d.set({
          openEverythingMenuName: null
        }) : Be.d.set({
          openEverythingMenuName: ZQ.r.SHOP
        })
      })), (0, Gj.e)(kR.k, (ee => {
        se(ee), Be.d.set({
          openEverythingMenuName: ZQ.r.SHOP
        })
      })), (0, Gj.e)("closeShopOnDamaged", (() => {
        Qe && Be.d.set({
          openEverythingMenuName: null
        })
      })), (0, Gj.e)("overShopInfo", (ee => {
        qe(ee)
      })), (0, pe.i)("currencyAmounts", (ee => {
        var Qe;
        const je = Pe.current;
        je && (null === ee || void 0 === ee || null === (Qe = ee[je.currency]) || void 0 === Qe ? void 0 : Qe.amount) === je.amountBefore ? Ue({
          currencyAmounts: ee
        }) : (Pe.current = null, Ue({
          currencyAmounts: ee,
          awaitingPurchase: !1
        }))
      })), (0, pe.i)("shopInfo", (ee => {
        Qe ? Ue({
          ...Je(ee),
          awaitingPurchase: !1
        }) : Ce(ee)
      })), (0, le.useLayoutEffect)((() => {
        Qe && (ve.current = (0, CY.p)(We().shopInfo), ye())
      }), [Qe]);
      const be = (0, le.useRef)({
        playerIds: je,
        localPlayerId: Me
      });
      (0, le.useEffect)((() => {
        be.current.playerIds === je && be.current.localPlayerId === Me || (be.current = {
          playerIds: je,
          localPlayerId: Me
        }, Qe ? Ye((ee => {
          const Qe = Je(ee.shopInfo);
          return {
            ...ee,
            ...Qe
          }
        })) : Ce(We().shopInfo))
      }), [je, Me]);
      const de = ne.selectedCategoryKey,
        ke = (0, Vn.c)(),
        Xe = (ee, Qe) => (0, kR.e)(ne.currencyAmounts, ee, Qe),
        xe = (ee, Qe) => {
          var je, le, Me;
          const ae = Nr(de, ee),
            Ye = ne.shopInfo[de].items[ee],
            Ke = ke ? Ye : function(ee) {
              var Qe, je, le, Me, ae;
              const Re = ee.ifHyperRankUnsold;
              if (!Re) return ee;
              return {
                ...ee,
                canBuy: null !== (Qe = Re.canBuy) && void 0 !== Qe ? Qe : ee.canBuy,
                buyButtonText: null !== (je = Re.buyButtonText) && void 0 !== je ? je : ee.buyButtonText,
                customTitle: null !== (le = Re.customTitle) && void 0 !== le ? le : ee.customTitle,
                description: null !== (Me = Re.description) && void 0 !== Me ? Me : ee.description,
                hidden: null !== (ae = Re.hidden) && void 0 !== ae ? ae : ee.hidden
              }
            }(Ye);
          if (Ke.hidden) return null;
          const Ae = ne.userInputsPerItem[ae],
            we = (0, zR.d)(Ke, Ae),
            fe = Xe(Ke, we),
            Ne = Ke.enchant,
            Pe = Ne ? (0, Oe.Bb)(null !== (je = Ke.customTitle) && void 0 !== je ? je : ee, {
              colour: Oe.ub[Ne.tier]
            }) : null !== (le = Ke.customTitle) && void 0 !== le ? le : ee,
            me = Qe => {
              const je = null !== Qe && void 0 !== Qe ? Qe : Ae,
                le = void 0 !== Qe ? (0, zR.d)(Ke, Qe) : we;
              Xe(Ke, le) && null !== je && Ie(ee, Ke, Qe);
              let Me = ne.redDotInfo;
              Me.itemHasRedDot(de, ee) && (Me.updateItemRedDot(de, ee, !1), Me = Me.shallowCopy()), Ue({
                redDotInfo: Me
              })
            };
          return Ke.hyperRankOffer && !Ke.userInput ? (0, ie.jsx)(yR.c, {
            title: Pe,
            buttonText: Ke.buyButtonText,
            onClick: () => {
              me()
            }
          }, ae) : (0, ie.jsxs)("div", {
            className: Re()("ShopItem", {
              ShopItemNoInput: !Ke.userInput,
              ShopItemNoInputCanBuy: !Ke.userInput && fe,
              ShopItemNoInputSelected: Ke.isSelected,
              ShopItemEnchant: !!Ne
            }),
            "data-pad-focusable": !Ke.userInput || void 0,
            "data-pad-unavailable": !Ke.userInput && !fe || void 0,
            "data-pad-repeat": null !== (Me = (0, sR.b)(Ke)) && void 0 !== Me ? Me : void 0,
            "data-pad-repeat-wait": ne.awaitingPurchase || void 0,
            onClick: () => {
              if (Ne && ge.current) {
                if (Ge !== ae) return void Fe(ae);
                Fe(null)
              }
              Ke.userInput || me()
            },
            onPointerDown: ee => {
              Ne && (ge.current = (0, TR.s)(ee))
            },
            onPointerEnter: ee => {
              Ne && !(0, TR.s)(ee) && Fe(ae)
            },
            onPointerLeave: ee => {
              Ne && !(0, TR.s)(ee) && Fe((ee => ee === ae ? null : ee))
            },
            style: {
              zIndex: Object.keys(ne.shopInfo[de].items).length - Qe
            },
            children: [ne.redDotInfo.itemHasRedDot(de, ee) && (0, ie.jsx)(re.d, {
              top: "-6px",
              right: "-6px"
            }), Ke.badge && (0, ie.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, ie.jsx)("div", {
                className: Re()("ShopBadgeMain", Ke.badge.type),
                children: (0, ie.jsx)(CR.e, {
                  text: Ke.badge.text
                })
              })
            }), (0, ie.jsx)("div", {
              className: "ShopItemLeft",
              children: Ke.image && (0, ie.jsx)(JR, {
                item: Ke,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, ie.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, ie.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, ie.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, ie.jsx)(CR.e, {
                    text: Pe
                  })
                }), (0, ie.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, ie.jsx)(CR.e, {
                    text: Ke.description
                  })
                })]
              }), Ke.userInput && (0, ie.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: ee => {
                  ee.stopPropagation()
                },
                children: [(0, ie.jsx)(hr, {
                  item: Ke,
                  currInput: Ae,
                  updateInput: Qe => {
                    ((ee, Qe, je) => {
                      const le = Nr(ee, Qe),
                        Me = {
                          ...ne.userInputsPerItem
                        };
                      Me[le] = je, Ue({
                        userInputsPerItem: Me
                      })
                    })(de, ee, Qe)
                  },
                  onSubmit: ee => {
                    me(ee)
                  }
                }), ("dropdown" !== Ke.userInput.type || !Ke.userInput.autoSubmit) && (0, ie.jsx)(oe.i, {
                  className: "ItemCostButton",
                  disabled: !fe && null !== Ae,
                  onClick: () => {
                    me()
                  },
                  children: (0, ie.jsx)(Sr, {
                    item: Ke,
                    cost: we,
                    currencyAmounts: ne.currencyAmounts
                  })
                })]
              })]
            }), !Ke.userInput && (0, ie.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, ie.jsx)(Sr, {
                item: Ke,
                cost: we,
                currencyAmounts: ne.currencyAmounts
              })
            }), Ne && Ge === ae && (0, ie.jsxs)("div", {
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, ie.jsx)(CR.e, {
                text: Pe
              }), (0, ie.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, ie.jsx)(CR.e, {
                  text: (0, LR.e)("", Ne.enchantments, Ne.enchantmentData)
                })
              })]
            })]
          }, ae)
        },
        Ee = function(ee) {
          for (const Qe in ee)
            if (ee[Qe].smp) return !0;
          return !1
        }(ne.shopInfo),
        Ve = rn(ne.shopInfo, de),
        ue = function(ee, Qe) {
          var je;
          return !!Qe && !(null === (je = ee[Qe]) || void 0 === je || !je.loadout)
        }(ne.shopInfo, de),
        Ze = () => {
          (0, dR.d)({
            page: (0, dR.b)(),
            source: "shop"
          })
        },
        De = (0, CY.p)(ne.shopInfo),
        eQ = De && Qe,
        QQ = () => {
          var ee, je;
          return (0, ie.jsxs)(ie.Fragment, {
            children: [(null === (ee = ne.shopInfo[de]) || void 0 === ee ? void 0 : ee.description) && (0, ie.jsx)("div", {
              className: "ShopCategoryDescription",
              children: (0, ie.jsx)(CR.e, {
                text: ne.shopInfo[de].description
              })
            }), Qe && (0, ie.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, kR.l)(null === (je = ne.shopInfo[de]) || void 0 === je ? void 0 : je.items).map(((ee, Qe) => xe(ee, Qe)))
            })]
          })
        },
        jQ = (0, ie.jsx)("div", {
          className: Re()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== ne.onBoughtInfo
          }),
          children: (0, ie.jsx)(CR.e, {
            text: Ke.current
          })
        });
      return (0, ie.jsxs)(tR.d, {
        className: Re()("Menu ShopBody", {
          ShopBodyBedwars: eQ
        }),
        show: Qe,
        children: [eQ && ne.shopInfo[de] && (0, ie.jsx)(Ar, {
          shopInfo: ne.shopInfo,
          selectedCategoryKey: de,
          selectCategory: se,
          buy: Ie,
          canAfford: Xe,
          currencyAmounts: ne.currencyAmounts,
          awaitingPurchase: ne.awaitingPurchase,
          message: jQ,
          renderCategoryRows: QQ,
          manageLobby: ae ? Ze : null
        }), 0 !== Object.keys(ne.shopInfo).length && !De && (0, ie.jsxs)(ie.Fragment, {
          children: [(0, ie.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, ie.jsx)(we, {
              items: AY(ne.shopInfo).map((ee => {
                var Qe;
                return ee === oY ? {
                  id: ee,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: ee,
                  title: null !== (Qe = ne.shopInfo[ee].customTitle) && void 0 !== Qe ? Qe : ee,
                  redDot: ne.redDotInfo.categoryHasRedDot(ee)
                }
              })),
              link: ae ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: Ze
              } : void 0,
              selectedItemId: ue ? oY : de,
              onClick: ee => {
                ee !== oY ? se(ee) : ue || se(KY(ne.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, sR.c)(de)
            }), (0, ie.jsx)("div", {
              className: "MenuSideBarFooter",
              children: ne.currencyAmounts && Object.keys(ne.currencyAmounts).map((ee => {
                const je = ne.currencyAmounts[ee];
                return je.hidden ? null : (0, ie.jsx)(wr, {
                  currency: ee,
                  info: je,
                  smaller: te,
                  show: Qe
                }, ee)
              }))
            })]
          }), (0, ie.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [Ee && (0, ie.jsx)(nY, {
              show: Qe,
              shopInfo: ne.shopInfo,
              selectedCategoryKey: de,
              buy: (ee, Qe, je) => {
                Ie(ee, Qe, je)
              },
              canAfford: Xe,
              message: ne.onBoughtInfo
            }), ue && Qe && (0, ie.jsxs)(ie.Fragment, {
              children: [jQ, (0, ie.jsx)(tY, {
                shopInfo: ne.shopInfo,
                selectedCategoryKey: de,
                selectCategory: se,
                buy: Ie,
                canAfford: Xe,
                currencyAmounts: ne.currencyAmounts
              })]
            }), null === Ve && !ue && (0, ie.jsxs)(ie.Fragment, {
              children: [jQ, (0, ie.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, ie.jsx)("div", {
                  className: "ShopItemsInner",
                  children: QQ()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function Sr(ee) {
      let {
        item: Qe,
        cost: je,
        currencyAmounts: le
      } = ee;
      const Me = !isNaN(je) && 0 !== je && (0, kR.g)(le, Qe.currency);
      let ae = null;
      return Qe.buyButtonText ? ae = Qe.buyButtonText : Me ? (ae = je, Qe.sell && (ae = -1 * je), ae = ae.toString()) : 0 === je ? ae = "Free" : Qe.isRewardedAd && (ae = "Watch ad"), (0, uj.F)(ae) || " " === ae ? null : (0, ie.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [Me && (0, ie.jsx)("div", {
          style: {
            color: le[Qe.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, ie.jsx)(vY, {
            iconName: le[Qe.currency].icon
          })
        }), (0, ie.jsx)("div", {
          className: "BuyItemCost",
          children: (0, ie.jsx)(CR.e, {
            text: ae
          })
        })]
      })
    }

    function hr(ee) {
      let {
        item: Qe,
        currInput: je,
        updateInput: Me,
        onSubmit: ae
      } = ee;
      const {
        t: Re
      } = (0, Ye.F)(), ne = (0, le.useRef)(null);
      if ((0, le.useEffect)((() => {
          const ee = ne.current;
          ee && ee.value !== je && document.activeElement !== ee && (ee.value = null !== je && void 0 !== je ? je : "")
        }), [je]), !Qe.userInput) return null;
      let re = Qe.userInput;
      if (ve.featureFlags.sanitizeShopInput && "text" === Qe.userInput.type && (re = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === re.type || "number" === re.type) {
        var oe, Ke;
        console.assert(void 0 !== je, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Qe)}`);
        const ee = "text" === re.type && re.wordCharsOnly;
        return (0, ie.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, ie.jsx)(Fe.b, {
            className: "ShopItemUserInputText",
            placeholderText: Re(re.placeholderText),
            defaultValue: je,
            domRef: ne,
            onValueChange: (Qe, je) => {
              !0 === ee && (Qe = (0, Ma.jb)(Qe)), ne.current.value = Qe, Me(Qe)
            },
            onEnter: ae,
            type: re.type
          }, (null !== (oe = re.initialValue) && void 0 !== oe ? oe : "") + (null !== (Ke = re.placeholderText) && void 0 !== Ke ? Ke : ""))
        })
      }
      if ("dropdown" === re.type) {
        console.assert(void 0 !== je, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Qe)}`);
        const ee = re.autoSubmit;
        return (0, ie.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, ie.jsx)(wj.c, {
            revealOnOpen: !0,
            options: re.dropdownOptions.map((ee => (0, zR.g)(ee))),
            value: je,
            onChange: Qe => {
              let {
                value: je
              } = Qe;
              Me(je), ee && ae(je)
            }
          })
        })
      }
      return "player" === re.type ? (0, ie.jsx)(Gr, {
        userInput: re,
        currInput: je,
        updateInput: Me
      }) : "color" === re.type ? (0, ie.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, ie.jsx)("input", {
          type: "color",
          value: je,
          onChange: ee => {
            Me(ee.target.value)
          }
        })
      }) : null
    }

    function Gr(ee) {
      let {
        userInput: Qe,
        currInput: je,
        updateInput: le
      } = ee;
      const Me = (0, Nj.m)("players"),
        ae = (0, Nj.m)("hiddenPlayerNames"),
        Re = (0, zR.i)(Me.ids, Me.localId, Qe);
      return (0, ie.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, ie.jsx)(wj.c, {
          revealOnOpen: !0,
          options: Re.map((ee => {
            const {
              name: Qe
            } = Me.byId[ee];
            return {
              value: ee,
              label: null === Qe ? "" : (0, IR.g)(Qe, ae)
            }
          })),
          value: je,
          onChange: ee => {
            let {
              value: Qe
            } = ee;
            le(Qe)
          }
        })
      })
    }

    function Fr(ee) {
      let {
        ids: Qe
      } = ee;
      return Qe
    }

    function gr(ee) {
      let {
        localId: Qe
      } = ee;
      return Qe
    }
    var tr = je(1974);
    const Br = (0, je(1726).j)((ee => ee.PadLobbyShortcuts)),
      zr = (0, le.lazy)((() => Promise.resolve().then((() => je(6351))).then((ee => ({
        default: ee.Lobbyleaderboard
      }))))),
      Lr = (0, le.lazy)((() => je.e(289).then((() => je(45492))).then((ee => ({
        default: ee.LobbyManageView
      })))));

    function Tr(ee) {
      let {
        show: Qe
      } = ee;
      return Qe ? (0, ie.jsx)(Ur, {}) : null
    }

    function Ur() {
      const ee = (0, bR.e)();
      return (0, ie.jsxs)(ie.Fragment, {
        children: [(0, ie.jsx)(Br, {}), (0, ie.jsxs)(le.Suspense, {
          fallback: (0, ie.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, ie.jsx)(ge.d, {})
          }),
          children: [ee && (0, ie.jsx)(Lr, {
            leaderboard: (0, ie.jsx)(zr, {})
          }), !ee && (0, ie.jsx)(zr, {})]
        })]
      })
    }
    je(4251);
    var qr = je(1893),
      Jr = je(3802),
      Wr = je(4278),
      Cr = je(1777),
      yr = je(4354),
      Ir = je(4287),
      Hr = je(4525),
      sr = je(2925),
      br = je(4677),
      dr = je(2919),
      kr = je(6355),
      Or = je(893),
      Xr = je(4458);
    const xr = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var Er = je(2848),
      Vr = je(4665),
      ur = je(4689),
      Zr = je(4641),
      Dr = je(1905),
      eo = je(5724),
      Qo = je(5242),
      jo = je(4905);

    function Mo(ee) {
      let {
        wearer: Qe
      } = ee;
      return (0, ie.jsx)(jo.c, {
        className: "HyperRankShowcase",
        wearer: Qe,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var ao = je(4614),
      Ro = je(2870);
    const no = je.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function Yo() {
      (0, Ro.m)(no, {
        lowPriority: !1
      })
    }

    function ro() {
      const {
        t: ee
      } = (0, Ye.F)(), [Qe, je] = (0, le.useState)("starting"), Me = (0, le.useRef)(null), ae = (0, tj.b)(), Re = (0, le.useRef)(null), re = (0, le.useCallback)((() => {
        const ee = Me.current;
        null !== ee.error && ee.load();
        const Qe = ee.play();
        Re.current = Qe, Qe.catch((ee => {
          (0, eo.c)("Failed to play Super Rank video", ee), ae.current && Re.current === Qe && je("failed")
        }))
      }), [ae]);
      return (0, le.useEffect)((() => {
        const ee = Me.current;
        let Qe;

        function je() {
          clearTimeout(Qe), Qe = setTimeout(re, 3e3)
        }
        return re(), ee.addEventListener("ended", je), () => {
          clearTimeout(Qe), ee.removeEventListener("ended", je)
        }
      }), [re]), (0, ie.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, ie.jsx)("video", {
          ref: Me,
          src: `${VQ.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: no,
          muted: !0,
          playsInline: !0,
          controls: "playing" === Qe,
          onPlaying: () => {
            je("playing")
          },
          onError: () => {
            je("failed")
          }
        }), ("failed" === Qe || "loading" === Qe) && (0, ie.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, ie.jsx)(oe.i, {
            ariaLabel: ee("general:play"),
            loading: "loading" === Qe,
            onClick: () => {
              je("loading"), re()
            },
            touchPressOn: "pointerup",
            children: (0, ie.jsx)(ne.e, {
              name: "play"
            })
          })
        })]
      })
    }

    function oo(ee) {
      let {
        tierId: Qe,
        wearer: je,
        onBack: le,
        cta: Me,
        recipient: ae,
        afterCta: ne
      } = ee;
      const {
        t: re
      } = (0, Ye.F)(), Ke = "hyper" === (0, xe.i)(Qe).look;
      return (0, ie.jsxs)("div", {
        className: Re()("StoreSuperRankDetail", {
          StoreHyperRankDetail: Ke
        }),
        children: [(0, ie.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, ie.jsx)(oe.e, {
            className: "StoreDetailBackButton",
            onClick: le,
            padBack: !0,
            children: re("general:back")
          }), (0, ie.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, ie.jsx)(xe.d, {
              tierId: Qe
            })
          }), ae]
        }), (0, ie.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [Ke && (0, ie.jsx)(Mo, {
            wearer: je
          }), !Ke && (0, ie.jsx)(ro, {}), (0, ie.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [Ke && (0, ie.jsx)(ao.b, {}), !Ke && (0, ie.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, ie.jsx)(Qo.d, {
                tierId: Qe
              })
            }), (0, ie.jsxs)("div", {
              className: "StoreTileActions",
              children: [Me, ne]
            })]
          })]
        })]
      })
    }

    function Ko() {
      const {
        t: ee
      } = (0, Ye.F)();
      return (0, ie.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, ie.jsxs)("li", {
          children: [(0, ie.jsx)(ne.e, {
            name: "check"
          }), (0, ie.jsx)(Zr.f, {
            text: ee("store:colourfulNames")
          })]
        }), (0, ie.jsxs)("li", {
          children: [(0, ie.jsx)(ne.e, {
            name: "check"
          }), ee("store:perkCapes")]
        }), (0, ie.jsxs)("li", {
          children: [(0, ie.jsx)(ne.e, {
            name: "check"
          }), ee("store:perkNoAdverts")]
        }), (0, ie.jsxs)("li", {
          children: [(0, ie.jsx)(ne.e, {
            name: "check"
          }), ee("store:perkFriends", {
            count: (0, sQ.c)(["super"])
          })]
        })]
      })
    }

    function io(ee, Qe) {
      return 1 === Qe ? ee("store:oneDayLeft") : ee("store:daysLeft", {
        days: Qe
      })
    }

    function Ao(ee) {
      let {
        daysLeft: Qe,
        totalDays: je,
        urgent: le
      } = ee;
      const {
        t: Me
      } = (0, Ye.F)(), ae = je > 0 ? Math.min(1, Math.max(.03, Qe / je)) : 1;
      return (0, ie.jsxs)("div", {
        className: Re()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: le
        }),
        children: [(0, ie.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: io(Me, Qe)
        }), (0, ie.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, ie.jsx)("i", {
            style: {
              width: 100 * ae + "%"
            }
          })
        })]
      })
    }

    function wo(ee) {
      var Qe;
      let {
        state: je,
        urgent: Me,
        daysLeft: ae,
        totalDays: ne,
        recipientHasSuperRank: re,
        busy: oe,
        highlight: Ke,
        onOpen: Ae,
        onAct: we,
        onNeedRecipient: fe,
        wearer: Ne,
        live: Pe,
        portrait: me
      } = ee;
      const {
        t: pe
      } = (0, Ye.F)(), ce = Date.now(), Se = (0, xe.n)(ce), he = "hyper" === Se.look, Ge = he ? void 0 : Yo, Fe = (0, Zr.l)(je), ge = (0, xe.o)(ce), {
        days: te
      } = ge.product, Be = pe("store:recipientHasSuperRank", {
        giftDays: te
      }), ze = null === (Qe = CQ("subscribed" === je)) || void 0 === Qe ? void 0 : Qe.text, Le = he && !Fe && "subscribed" !== je && "pending" !== je && (0, YQ.subscriptionsSold)() && !(0, ve.isMobileApp)(), [Te, Ue] = (0, le.useState)(!0);
      return (0, ie.jsxs)("div", {
        className: Re()("StoreTile StoreSuperRankTile", {
          StoreTileGift: Fe,
          StoreSuperRankTileUrgent: "recharge" === je && Me,
          StoreSuperRankTileWithChip: re,
          StoreSuperRankTileGiftReady: "gift" === je,
          StoreHyperRankTile: he
        }),
        ...(0, Zr.h)(pe(Se.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: Ge,
        onFocus: Ge,
        onClick: Ae,
        children: [he && (0, ie.jsx)(jo.c, {
          className: "StoreHyperRankTileStage",
          wearer: Ne,
          active: Pe,
          turnable: !0
        }), !he && (0, ie.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${Se.artUrl})`
          }
        }), Fe && (0, ie.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, ie.jsxs)("div", {
          className: "StoreTileContent",
          children: [re && (0, ie.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: Be,
            children: Be
          }), (0, ie.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, ie.jsx)(xe.d, {
              tierId: (0, Ee.g)(ce).id
            })
          }), Fe && (0, ie.jsx)("div", {
            className: "StoreTilePitch",
            children: pe("store:giftPitch", {
              days: te
            })
          }), "recharge" === je && (0, ie.jsx)(Ao, {
            daysLeft: ae,
            totalDays: ne,
            urgent: Me
          }), ze && (0, ie.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, ie.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: ze
            })
          }), he && (0, ie.jsx)(ao.f, {
            portrait: me
          }), !he && (0, ie.jsx)(Ko, {}), (0, ie.jsxs)("div", {
            className: "StoreTileActions",
            children: [Le && (0, ie.jsx)(IQ.c, {
              onOfferedChange: Ue
            }), (0, Dr.e)(ge.product.tierId, ce) && (0, ie.jsx)(Zr.g, {
              state: je,
              item: "superRank",
              price: ge.price,
              busy: oe,
              highlight: Ke,
              quiet: Le && Te,
              onAct: we,
              onNeedRecipient: fe
            }), "needsRecipient" === je && (0, ie.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: pe("store:pickRecipientFirst")
            }), "recharge" === je && Me && (0, ie.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === ae ? pe("store:endsInOneDay") : pe("store:endsInDays", {
                days: ae
              })
            })]
          })]
        })]
      })
    }
    var fo = je(1886),
      No = je(1796),
      Po = je(4565);

    function mo() {
      return (0, ie.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var po = je(1788),
      co = je(1902),
      vo = je(37179),
      So = je(4377);

    function ho(ee) {
      let {
        character: Qe,
        drawn: je,
        onDrawn: Me
      } = ee;
      const ae = (0, le.useRef)(null),
        ne = (0, vo.b)(Qe);
      return (0, ie.jsx)("div", {
        className: Re()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: je
        }),
        children: (0, ie.jsx)(le.Suspense, {
          fallback: null,
          children: (0, ie.jsx)(So.b, {
            ref: ae,
            framing: "store",
            turntableFromYaw: je ? ne.yaw : null,
            onReady: () => {
              var ee, je;
              null === (ee = ae.current) || void 0 === ee || ee.setOrbit(ne), null === (je = ae.current) || void 0 === je || je.setAllCosmetics(co.d[Qe].cosmetics)
            },
            onDrawn: Me
          })
        })
      })
    }
    var Go = je(4427),
      Fo = je(4433),
      go = je(4435);
    const to = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      Bo = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function zo(ee) {
      var Qe;
      let {
        tile: je,
        seasonPass: Me,
        canGoLive: ae,
        live: re,
        busy: oe,
        highlight: Ke,
        onLiveStart: Ae,
        onLiveEnd: we,
        onOpen: fe,
        onAct: Ne,
        onNeedRecipient: Pe
      } = ee;
      const {
        t: me
      } = (0, Ye.F)(), {
        pack: pe,
        state: ce
      } = je, ve = qr.d[pe], Se = (0, qr.f)(pe), he = (0, Er.n)(pe), Ge = yr.k[he], Fe = Bo.has(he), {
        tier: ge
      } = ve, te = (0, go.g)(pe), Be = "legendary" === ge || "mythic" === ge || "ultra" === ge, ze = (0, le.useRef)(null);
      (0, po.b)(ze, "epic" === ge || Be || Fe);
      const [Le, Te] = (0, le.useState)(!1);
      return !re && Le && Te(!1), (0, ie.jsxs)("div", {
        ref: ze,
        className: Re()("StoreCharacterCard", to[ge], {
          StoreCharacterCardOwned: "owned" === ce || "recipientOwns" === ce,
          StoreCharacterCardGift: (0, Zr.l)(ce),
          StoreCharacterCardItem: void 0 === Se
        }),
        onPointerMove: ee => {
          "mouse" !== ee.pointerType || 0 === ee.movementX && 0 === ee.movementY || !ae || re || void 0 === Se || Ae()
        },
        onPointerLeave: we,
        children: [(0, ie.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: Ge && (0, ie.jsx)(Ge, {
            simple: !0
          })
        }), Be && (0, ie.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, ie.jsxs)(Ie.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, fo.g)({
            kind: "pack",
            pack: pe
          }, Date.now()),
          "data-store-item": pe,
          onClick: ee => {
            (0, No.e)(ee) && (ee.preventDefault(), fe())
          },
          children: [(0, ie.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, ie.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, ie.jsx)("div", {
              className: Re()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: Le
              }),
              style: {
                backgroundImage: `url(${(0,Er.u)(pe)})`
              }
            }), re && void 0 !== Se && (0, ie.jsx)(ho, {
              character: Se,
              drawn: Le,
              onDrawn: () => {
                Te(!0)
              }
            })]
          }), (0, ie.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (Qe = ve.displayName) && void 0 !== Qe ? Qe : pe
          }), (0, ie.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, ie.jsx)(Go.d, {
              tier: ge
            }), te && (0, ie.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, ie.jsx)(ne.e, {
                name: "film"
              }), me("packPerks:badgeAnimated")]
            }), null !== Me && (0, Po.N)(Me, pe) && (0, ie.jsx)("span", {
              className: "StoreTierLabel StoreCharacterInSeasonPass",
              children: me("store:inBlockPass", {
                emoji: Me.emoji
              })
            })]
          })]
        }), (0, ie.jsx)("div", {
          className: "StoreCharacterScrim"
        }), Fe && (0, ie.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, ie.jsx)(mo, {})
        }), (0, ie.jsx)(Fo.c, {
          pack: pe,
          iconOnly: !0,
          className: Re()({
            PackAnimatedBadgeBelowOwned: "owned" === ce
          })
        }), "owned" === ce && (0, ie.jsx)("span", {
          className: "StoreCharacterOwned",
          title: me("general:owned"),
          "aria-label": me("general:owned"),
          children: (0, ie.jsx)(ne.e, {
            name: "check"
          })
        }), (0, ie.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, ie.jsx)(Zr.g, {
            state: ce,
            item: pe,
            price: (0, Jr.f)(pe),
            busy: oe,
            highlight: Ke,
            onAct: Ne,
            onNeedRecipient: Pe
          })
        })]
      })
    }

    function Lo(ee) {
      let {
        tiles: Qe,
        busy: je,
        highlightItem: Me,
        onOpen: ae,
        onAct: Re,
        onNeedRecipient: ne,
        livePack: Ye,
        setLivePack: re
      } = ee;
      const [oe] = (0, le.useState)(Xr.h), Ke = (0, fR.g)(Date.now());
      return (0, ie.jsx)("div", {
        className: "StoreCharacterGrid",
        children: Qe.map((ee => (0, ie.jsx)(zo, {
          tile: ee,
          seasonPass: Ke,
          canGoLive: !oe,
          live: Ye === ee.pack,
          busy: je,
          highlight: Me === ee.pack,
          onLiveStart: () => {
            re(ee.pack)
          },
          onLiveEnd: () => {
            re((Qe => Qe === ee.pack ? null : Qe))
          },
          onOpen: () => {
            ae(ee.pack)
          },
          onAct: () => {
            Re(ee.pack)
          },
          onNeedRecipient: ne
        }, ee.pack)))
      })
    }
    var To = je(37190);

    function Uo(ee) {
      let {
        title: Qe
      } = ee;
      return (0, ie.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, ie.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: Qe
        })
      })
    }

    function qo(ee) {
      let {
        mountAtOnce: Qe,
        children: je
      } = ee;
      const Me = (0, le.useRef)(null),
        [ae, Re] = (0, le.useState)(Qe),
        ne = (0, To.c)();
      return (0, le.useLayoutEffect)((() => {
        const ee = Me.current;
        ee && ee.getBoundingClientRect().top < ee.parentElement.getBoundingClientRect().bottom && Re(!0)
      }), []), ae || ne ? (0, ie.jsx)(ie.Fragment, {
        children: je
      }) : (0, ie.jsx)("div", {
        ref: Me
      })
    }

    function Jo(ee) {
      let {
        layout: Qe,
        mountAtOnce: je,
        bundleGift: Me,
        superRankTotalDays: ae,
        busy: Re,
        highlightItem: ne,
        onOpen: re,
        onAct: oe,
        onNeedRecipient: Ke,
        dailyDropTile: Ae,
        dealBanner: we,
        rankWearer: fe,
        portrait: Ne
      } = ee;
      const {
        t: Pe
      } = (0, Ye.F)(), me = Qe.packs.filter((ee => void 0 === (0, qr.f)(ee.pack) && !(0, qr.k)(ee.pack))), pe = Qe.packs.filter((ee => void 0 !== (0, qr.f)(ee.pack))), ce = Qe.packs.filter((ee => (0, qr.k)(ee.pack))), [ve, Se] = (0, le.useState)(null), he = null === ve;
      return (0, ie.jsxs)(ie.Fragment, {
        children: [(0, ie.jsx)(LQ.c, {
          className: "StoreSuperGems",
          gift: Me,
          highlightSku: ne,
          leadingTile: Ae,
          afterLeadingTile: we
        }), null !== Qe.superRank && (0, ie.jsxs)(ie.Fragment, {
          children: [(0, ie.jsx)(Uo, {
            title: Pe("store:rank")
          }), (0, ie.jsx)(wo, {
            state: Qe.superRank.state,
            urgent: Qe.superRank.urgent,
            daysLeft: Qe.superRankDaysLeft,
            totalDays: ae,
            recipientHasSuperRank: Qe.recipientHasSuperRank,
            wearer: fe,
            live: he,
            portrait: Ne,
            busy: Re,
            highlight: "superRank" === ne,
            onOpen: () => {
              re("superRank")
            },
            onAct: () => {
              oe("superRank")
            },
            onNeedRecipient: Ke
          })]
        }), (0, ie.jsxs)(qo, {
          mountAtOnce: je,
          children: [(0, ie.jsx)(Uo, {
            title: Pe("store:bundles")
          }), (0, ie.jsx)("div", {
            className: "StorePackGrid",
            children: me.map((ee => (0, ie.jsx)(Zr.e, {
              pack: ee.pack,
              state: ee.state,
              busy: Re,
              onOpen: () => {
                re(ee.pack)
              },
              onAct: () => {
                oe(ee.pack)
              },
              onNeedRecipient: Ke
            }, ee.pack)))
          }), (0, ie.jsxs)(qo, {
            mountAtOnce: je,
            children: [(0, ie.jsx)(Uo, {
              title: Pe("store:characters")
            }), (0, ie.jsx)(Lo, {
              tiles: pe,
              busy: Re,
              highlightItem: ne,
              onOpen: re,
              onAct: oe,
              onNeedRecipient: Ke,
              livePack: ve,
              setLivePack: Se
            }), ce.length > 0 && (0, ie.jsxs)(ie.Fragment, {
              children: [(0, ie.jsx)(Uo, {
                title: Pe("store:premiumItems")
              }), (0, ie.jsx)(Lo, {
                tiles: ce,
                busy: Re,
                highlightItem: ne,
                onOpen: re,
                onAct: oe,
                onNeedRecipient: Ke,
                livePack: ve,
                setLivePack: Se
              })]
            })]
          })]
        })]
      })
    }

    function Wo(ee) {
      let {
        giftName: Qe,
        onChooseRecipient: je
      } = ee;
      const {
        t: le
      } = (0, Ye.F)();
      return Qe ? (0, ie.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: le("store:giftFor", {
          name: Qe
        }),
        children: [sr.b, " ", le("store:giftFor", {
          name: Qe
        })]
      }) : (0, ie.jsxs)("div", {
        ...(0, oe.gb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: je,
        children: [sr.b, " ", le("store:chooseRecipient")]
      })
    }

    function Co(ee) {
      return (0, Ee.d)(Date.now()) ? (0, ie.jsx)(Io, {
        ...ee
      }) : (0, ie.jsx)(yo, {
        ...ee
      })
    }

    function yo(ee) {
      let {
        state: Qe,
        wearer: je,
        mode: le,
        giftName: Me,
        busy: ae,
        highlight: Re,
        purchaseError: ne,
        onBack: re,
        onChooseRecipient: oe,
        onAct: Ke
      } = ee;
      const {
        t: Ae
      } = (0, Ye.F)(), we = CQ("gift" !== le);
      return (0, ie.jsx)(oo, {
        tierId: Xe.k.id,
        wearer: je,
        onBack: re,
        recipient: "gift" === le && (0, ie.jsx)(Wo, {
          giftName: Me,
          onChooseRecipient: oe
        }),
        cta: (0, ie.jsx)(Zr.g, {
          state: Qe,
          item: "superRank",
          price: (0, xe.o)(Date.now()).price,
          busy: ae,
          highlight: Re,
          onAct: Ke,
          onNeedRecipient: oe
        }),
        afterCta: (0, ie.jsxs)(ie.Fragment, {
          children: [we && (0, ie.jsx)("span", {
            className: "StoreTileNote",
            children: we.text
          }), (null === we || void 0 === we ? void 0 : we.manageUrl) && (0, ie.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: we.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: ee => {
              (0, SQ.i)(ee, we.manageUrl)
            },
            children: Ae("payments:manageSubscription")
          }), ne && (0, ie.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: Ae(ne)
          })]
        })
      })
    }

    function Io(ee) {
      let {
        state: Qe,
        daysLeft: je,
        wearer: Me,
        mode: ae,
        giftName: Re,
        busy: ne,
        highlight: re,
        purchaseError: oe,
        onBack: Ke,
        onChooseRecipient: Ae,
        onAct: we
      } = ee;
      const {
        t: fe
      } = (0, Ye.F)(), Ne = Date.now(), Pe = "gift" !== ae, me = Pe && "subscribed" === Qe, pe = Pe && !me && "pending" !== Qe && (0, YQ.subscriptionsSold)(), [ce, ve] = (0, le.useState)(!0);
      return (0, ie.jsx)(oo, {
        tierId: Xe.d.id,
        wearer: Me,
        onBack: Ke,
        recipient: !Pe && (0, ie.jsx)(Wo, {
          giftName: Re,
          onChooseRecipient: Ae
        }),
        cta: (0, ie.jsxs)(ie.Fragment, {
          children: ["recharge" === Qe && je > 0 && (0, ie.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: io(fe, je)
          }), pe && (0, ie.jsx)(IQ.c, {
            onOfferedChange: ve
          }), Pe && (0, ie.jsx)(UQ, {
            showing: !0
          }), !me && (0, Dr.e)(Xe.d.id, Ne) && (0, ie.jsx)(Zr.g, {
            state: Qe,
            item: "superRank",
            price: (0, xe.o)(Ne).price,
            busy: ne,
            highlight: re,
            quiet: pe && ce,
            onAct: we,
            onNeedRecipient: Ae
          })]
        }),
        afterCta: oe && (0, ie.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: fe(oe)
        })
      })
    }
    var Ho = je(4364);
    var so = je(4148);

    function bo(ee) {
      let {
        state: Qe,
        view: je,
        claiming: Me,
        onOpen: ae
      } = ee;
      const {
        t: ne
      } = (0, Ye.F)(), Ke = (0, le.useRef)(null), Ae = "ready" === je.kind;
      return (0, po.b)(Ke, Ae), (0, ie.jsxs)("div", {
        ref: Ke,
        className: Re()("DailyDropTile", {
          DailyDropTileReady: Ae
        }),
        children: [Ae && (0, ie.jsx)(re.d, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, ie.jsx)("div", {
          className: "DailyDropTileTitle",
          children: ne("dailyDrop:name")
        }), (0, ie.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, ie.jsx)(so.d, {
            className: "DailyDropTileBlock"
          }), (0, ie.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, ie.jsx)("span", {
              children: ne("dailyDrop:basicItems")
            }), " ", (0, ie.jsx)("span", {
              children: ne("dailyDrop:collected", {
                count: Qe.collected.length,
                total: Qe.total
              })
            })]
          })]
        }), "ready" === je.kind && (0, ie.jsx)(oe.t, {
          className: "DailyDropTileOpen",
          onClick: ae,
          loading: Me,
          children: ne("dailyDrop:open")
        }), "waiting" === je.kind && (0, ie.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: ne("dailyDrop:nextIn", {
            count: je.hours
          })
        })]
      })
    }
    var ko = je(2913),
      Oo = je(2665);
    const Xo = Math.PI / 180;

    function xo(ee) {
      return ee / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function Eo(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const le = (ee / (2 * Math.PI / je) % je + je) % je;
      let Me = null,
        ae = 1 / 0;
      for (let Re = 0; Re < je; Re++) {
        if (!Qe[Re]) continue;
        const ee = Math.abs(Re - le),
          ne = Math.min(ee, je - ee);
        ne < ae && (Me = Re, ae = ne)
      }
      return Me
    }

    function Vo(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const le = Eo(ee, Qe, je);
      if (null === le) return ee;
      const Me = xo(le, je) - ee;
      return ee + Me - 2 * Math.PI * Math.round(Me / (2 * Math.PI))
    }
    const uo = 32;

    function Zo(ee) {
      if (0 === ee.width || 0 === ee.height) return !0;
      const Qe = document.createElement("canvas");
      Qe.width = uo, Qe.height = uo;
      const je = Qe.getContext("2d", {
        willReadFrequently: !0
      });
      if (!je) return !0;
      je.drawImage(ee, 0, 0, uo, uo);
      const {
        data: le
      } = je.getImageData(0, 0, uo, uo);
      for (let Me = 3; Me < le.length; Me += 4)
        if (le[Me] > 0) return !1;
      return !0
    }

    function Do(ee) {
      ee.width = 0, ee.height = 0
    }

    function eK() {
      return "hidden" === document.visibilityState
    }
    async function QK(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (eK() ? new Promise((ee => {
          const Qe = () => {
            eK() || (document.removeEventListener("visibilitychange", Qe), ee())
          };
          document.addEventListener("visibilitychange", Qe)
        })) : Promise.resolve());
        const je = Math.min(Qe(), 1e3);
        if (je <= 0) return null;
        const le = await ee.captureFrame(je);
        if (null !== le || !eK()) return null !== le && Zo(le) ? (Do(le), null) : le
      }
    }
    async function jK(ee, Qe) {
      const je = performance.now();
      let le = 0,
        Me = eK() ? je : null;
      const ae = () => {
          eK() ? Me ??= performance.now() : null !== Me && (le += performance.now() - Me, Me = null)
        },
        Re = () => {
          const ee = performance.now();
          return 3e3 - (ee - je - le - (null === Me ? 0 : ee - Me))
        };
      document.addEventListener("visibilitychange", ae);
      try {
        let je = await QK(ee);
        for (; null === je && Qe() && Re() > 0;) je = await QK(ee, Re);
        return je
      } finally {
        document.removeEventListener("visibilitychange", ae)
      }
    }
    var lK = je(3830);

    function MK(ee) {
      let {
        cosmetics: Qe
      } = ee;
      return (0, ie.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, ie.jsx)(lK.d, {
          cosmetics: Qe
        })
      })
    }

    function aK(ee) {
      let {
        worn: Qe,
        Ul: je,
        ql: Me,
        prompting: ae,
        className: re
      } = ee;
      const {
        t: oe
      } = (0, Ye.F)(), Ke = (0, le.useRef)(null), [Ae, we] = (0, le.useState)(null), [fe, Ne] = (0, le.useState)(!1), [Pe, me] = (0, le.useState)(!1), pe = (0, le.useRef)([]), ce = (0, le.useRef)(null), ve = (0, le.useRef)(0), Se = (0, le.useRef)(null), he = (0, le.useRef)(!0), Ge = (0, le.useCallback)((() => {
        const ee = ce.current,
          Qe = pe.current,
          je = Eo(ve.current, Qe),
          le = null === je ? null : Qe[je],
          Me = null === ee || void 0 === ee ? void 0 : ee.getContext("2d");
        ee && le && Me && (ee.width === le.width && ee.height === le.height || (ee.width = le.width, ee.height = le.height), Me.clearRect(0, 0, ee.width, ee.height), Me.drawImage(le, 0, 0))
      }), []);
      async function Fe(ee, Qe) {
        const je = performance.now(),
          le = () => Ke.current === ee;
        let Me = 0;
        for (const ae of function() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const Qe = [],
              je = new Set;
            for (let le = ee / 2; le >= 1 && Number.isInteger(le); le /= 2)
              for (let Me = 0; Me < ee; Me += le) je.has(Me) || (je.add(Me), Qe.push(Me));
            for (let le = 0; le < ee; le++) je.has(le) || Qe.push(le);
            return Qe
          }()) {
          if (!le()) break;
          ee.turnCamera(xo(ae));
          const je = 0 === ae ? await jK(Qe, le) : await QK(Qe);
          if (!le()) {
            null !== je && Do(je);
            break
          }
          if (null !== je) pe.current[ae] = je, Me++, 0 === ae && we("stills");
          else if (0 === ae) break
        }
        Me > 0 && console.info(`Lucky Skin Block's Before: ${Me} stills in ${Math.round(performance.now()-je)} ms`)
      }

      function te(ee) {
        var Qe, je;
        (null === (Qe = Se.current) || void 0 === Qe ? void 0 : Qe.pointerId) === ee.pointerId && (Se.current = null, he.current || (ve.current = Vo(ve.current, pe.current), Ge(), null === (je = Ke.current) || void 0 === je || je.turnCamera(ve.current)))
      }(0, le.useEffect)((() => {
        "stills" === Ae && Ge()
      }), [Ae, Ge]), (0, le.useEffect)((() => () => {
        for (const ee of pe.current) ee && Do(ee);
        pe.current = []
      }), []);
      const Be = ae && !Pe,
        ze = Be ? {
          onPointerDown: ee => {
            null === Se.current && (ee.currentTarget.setPointerCapture(ee.pointerId), Se.current = {
              pointerId: ee.pointerId,
              startX: ee.clientX,
              startTurn: ve.current
            })
          },
          onPointerMove: ee => {
            const Qe = Se.current;
            var je;
            null !== Qe && Qe.pointerId === ee.pointerId && (ve.current = Qe.startTurn - (ee.clientX - Qe.startX) * Xo, Ge(), he.current || null === (je = Ke.current) || void 0 === je || je.turnCamera(ve.current))
          },
          onPointerUp: te,
          onPointerCancel: te
        } : {};
      return (0, ie.jsxs)("div", {
        className: Re()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: Be
        }, re),
        children: [(0, ie.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, ie.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            ...ze,
            children: ["stills" === Ae && (0, ie.jsx)("canvas", {
              ref: ce,
              className: "DailyDropRevealBeforeStill"
            }), "head" === Ae && (0, ie.jsx)(MK, {
              cosmetics: Qe
            }), null === Ae && (0, ie.jsx)(ge.d, {})]
          }), (0, ie.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: oe("dailyDrop:before")
          })]
        }), (0, ie.jsx)(ne.e, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, ie.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, ie.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            children: [(0, ie.jsx)("div", {
              className: Re()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: fe
              }),
              children: (0, ie.jsx)(le.Suspense, {
                fallback: null,
                children: (0, ie.jsx)(So.b, {
                  onNoWebGl: () => {
                    we("head"), me(!0)
                  },
                  ref: Ke,
                  onReady: () => {
                    var ee, je;
                    null === (ee = Ke.current) || void 0 === ee || ee.resetCamera(), null === (je = Ke.current) || void 0 === je || je.setAllCosmetics(Qe)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const ee = Ke.current;
                        if (!ee) return;
                        const Qe = ee.getDevTools();
                        try {
                          Qe && await Fe(ee, Qe)
                        } catch (ae) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", ae)
                        } finally {
                          he.current = !1
                        }
                        if (Ke.current !== ee) return;
                        pe.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, Lj.p)("daily_drop.before_head", "no_front_still"), we("head")), null === Se.current && (ve.current = Vo(ve.current, pe.current)), ee.turnCamera(ve.current), Ge(), ee.updateCosmetic(je, Me);
                        const le = new Promise((ee => {
                          setTimeout(ee, 1e4)
                        }));
                        await Promise.race([ee.ensureReadyForCapture(je), le]).catch((ee => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", ee)
                        })), Ke.current === ee && Ne(!0)
                      }()
                    }))
                  }
                })
              })
            }), Pe && (Rn.R.includes(je) ? (0, ie.jsx)(MK, {
              cosmetics: {
                ...Qe,
                [je]: Me
              }
            }) : (0, ie.jsx)("img", {
              className: "DailyDropRevealAfterPiece",
              src: `/textures/charSkins/previews/${(0,ko.m)(je,Me).previewTex}.png`,
              alt: "",
              draggable: !1
            })), !fe && !Pe && (0, ie.jsx)(ge.d, {}), (0, ie.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...ze
            })]
          }), (0, ie.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: oe("dailyDrop:after")
          })]
        })]
      })
    }
    const RK = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      nK = {
        opening: 900,
        shrinking: 700
      };

    function YK(ee) {
      let {
        drop: Qe,
        onClose: je
      } = ee;
      const {
        t: Me
      } = (0, Ye.F)(), {
        userContext: ae
      } = (0, me.c)(), {
        state: re,
        view: Ke
      } = (0, Lj.r)(), [Ae, we] = (0, le.useState)("closed"), [fe] = (0, le.useState)((() => ({
        ...ae.getPlayerCosmetics()
      }))), [Ne] = (0, le.useState)((() => (0, Lj.g)(Qe, fe))), [Pe, pe] = (0, le.useState)(!1), [ce, ve] = (0, le.useState)(!1), [Se] = (0, le.useState)((() => null === re ? Promise.resolve(null) : Wj(re))), [he, Ge] = (0, le.useState)(null), Fe = (0, tj.b)(), {
        gameState: ge
      } = (0, Be.n)(["gameState"]);
      async function te() {
        const ee = await Se;
        Fe.current && (null === ee ? (je(), async function(ee) {
          let Qe = null;
          try {
            const je = await Jj();
            null === ee || ee.remindersOn || null !== qj.i.getItem(je) || (Qe = je)
          } catch (le) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", le)
          }
          if (null === Qe) return void await (0, Tj.i)("dailyDrop");
          const je = Qe;
          await (0, Tj.i)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              qj.i.setItem(je, !0), yj(null)
            }
          })
        }(re)) : ((0, Tj.c)(), Ge(ee), we("remind")))
      }

      function ze(ee) {
        null !== he && function(ee, Qe) {
          qj.i.setItem(ee.askedKey, !0), (0, gj.i)(), (0, Lj.p)("daily_drop.remind", Qe ? "yes" : "no"), Qe && yj(ee.requester)
        }(he, ee), je()
      }(0, le.useEffect)((() => {
        (0, Lj.p)("daily_drop.reveal_step", Ae)
      }), [Ae]), (0, le.useEffect)((() => {
        const ee = nK[Ae];
        if (void 0 === ee) return;
        const Qe = setTimeout((() => {
          we(RK[Ae])
        }), ee);
        return () => {
          clearTimeout(Qe)
        }
      }), [Ae]);
      const Le = Me(`dailyDrop:kind_${Ne.Ul}`),
        Te = re && Me("dailyDrop:collected", {
          count: re.collected.length,
          total: re.total
        }),
        Ue = "revealed" === Ae || "shrinking" === Ae,
        qe = "equip" !== Ae && "remind" !== Ae;
      return (0, ie.jsx)(gR.d, {
        className: "DailyDropRevealScreen",
        close: "remind" === Ae ? () => {
          ze(!1)
        } : je,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, ie.jsxs)("div", {
          className: Re()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === Ae,
            DailyDropRevealShrinking: "shrinking" === Ae,
            DailyDropRevealFiguresShown: "shrinking" === Ae || "equip" === Ae || "remind" === Ae
          }),
          children: [(0, ie.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, ie.jsx)(aK, {
              className: "DailyDropRevealStageFigures",
              worn: fe,
              Ul: Ne.Ul,
              ql: Ne.ql,
              prompting: !qe
            }), ("closed" === Ae || "opening" === Ae) && (0, ie.jsx)(so.d, {
              className: "DailyDropRevealBlock",
              open: "opening" === Ae
            }), Ue && (0, ie.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, ie.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,ko.m)(Ne.Ul,Ne.ql).previewTex}.png`,
                alt: Le,
                draggable: !1
              })
            })]
          }), qe && (0, ie.jsxs)(ie.Fragment, {
            children: [(0, ie.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, ie.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: Ue ? Le : Me("dailyDrop:name")
              }), "closed" === Ae && (0, ie.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Me("dailyDrop:tapToOpen")
              }), "revealed" === Ae && (0, ie.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Me("dailyDrop:tapToContinue")
              })]
            }), (0, ie.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": Me("closed" === Ae ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                we(RK[Ae])
              }
            })]
          }), "equip" === Ae && (0, ie.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, ie.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Le
            }), (0, ie.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Me("dailyDrop:equipQuestion")
            }), (0, ie.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, ie.jsx)(oe.i, {
                className: "DailyDropRevealButton",
                disabled: Pe,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, Lj.p)("daily_drop.not_now", Qe), te()
                },
                children: Me("dailyDrop:notNow")
              }), (0, ie.jsx)(oe.i, {
                className: "DailyDropRevealButton",
                loading: Pe,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, Lj.p)("daily_drop.equip", Qe), pe(!0), ve(!1);
                    try {
                      await (0, Lj.d)(ae, Ne.Ul, Ne.ql)
                    } catch (ee) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", ee), pe(!1), void ve(!0)
                    }
                    await te()
                  }()
                },
                children: Me("dailyDrop:equip")
              })]
            }), ce && (0, ie.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: Me("dailyDrop:equipFailed")
            }), !(0, Be.f)(ge) && (0, ie.jsxs)(Oo.e, {
              disabled: Pe,
              onClick: () => {
                var ee;
                (0, Lj.p)("daily_drop.customise", Qe), ee = Ne.Ul, Zj.i.iK(pR, ee), Be.d.set({
                  openEverythingMenuName: ZQ.r.CUSTOMISATION
                }), je()
              },
              children: [Me("dailyDrop:customise"), " ", (0, ie.jsx)(ne.e, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), Te && (0, ie.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [Te, "waiting" === (null === Ke || void 0 === Ke ? void 0 : Ke.kind) && ` \xb7 ${Me("dailyDrop:nextInInline",{count:Ke.hours})}`]
            })]
          }), "remind" === Ae && (0, ie.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, ie.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Me("dailyDrop:remindTitle")
            }), (0, ie.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Me("dailyDrop:remindSubtitle")
            }), (0, ie.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, ie.jsx)(oe.i, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  ze(!1)
                },
                children: Me("dailyDrop:remindNo")
              }), (0, ie.jsx)(oe.t, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  ze(!0)
                },
                children: Me("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function rK() {
      const ee = null !== Ra.appBridge.appHello && null === (0, YQ.appHelloStore)(),
        [Qe, je] = (0, le.useState)((() => ee && !0 === (0, Na.f)(fa.C)));
      return (0, le.useEffect)((() => {
        if (!ee) return;
        let Qe = !0;
        return (0, Na.n)(fa.C).then((ee => {
          Qe && null !== ee && je(ee)
        })), () => {
          Qe = !1
        }
      }), [ee]), ee && Qe
    }

    function oK() {
      const {
        t: ee
      } = (0, Ye.F)();
      return rK() ? (0, ie.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: ee("dailyDrop:updateAppToBuy")
      }) : null
    }

    function KK(ee, Qe) {
      const {
        t: je
      } = (0, Ye.F)(), Me = function(ee, Qe) {
        const {
          state: je,
          view: Me
        } = (0, Lj.r)(), [ae, Re] = (0, le.useState)(!1), [ne, Ye] = (0, le.useState)(!1), [re, oe] = (0, le.useState)(null), Ke = (0, le.useRef)(null), ie = (0, le.useRef)(!1), Ae = Qe && "ready" === (null === Me || void 0 === Me ? void 0 : Me.kind);
        (0, le.useEffect)((() => {
          ee ? Ae && !ie.current && (ie.current = !0, (0, Lj.p)("daily_drop.shown", "tile")) : ie.current = !1
        }), [ee, Ae]), (0, le.useEffect)((() => {
          ee || (Pe(), Ye(!1))
        }), [ee]);
        const we = ee && null === re && !(0, Lj.m)(Me);
        (0, le.useEffect)((() => {
          we && Be.d.set({
            openEverythingMenuName: ZQ.r.CUSTOMISATION
          })
        }), [we]);
        const fe = (0, le.useRef)(!1),
          Ne = (0, le.useRef)(ee);

        function Pe() {
          null !== Ke.current && (Ke.current = null, oe(null))
        }
        return Ne.current = ee, {
          state: je,
          view: Me,
          claiming: ae,
          claimFailed: ne,
          reveal: re,
          open: async function() {
            if (!fe.current) {
              fe.current = !0, Re(!0), Ye(!1);
              try {
                const {
                  state: ee,
                  drop: Qe
                } = await (0, Lj.c)();
                if (null === ee || null === Qe) return;
                if (!Ne.current) return;
                (0, Lj.p)("daily_drop.open", Qe), Ke.current = {
                  state: ee,
                  drop: Qe
                }, oe(Ke.current)
              } catch (ee) {
                console.error("Failed to claim the Lucky Skin Block", ee), Ne.current && Ye(!0)
              } finally {
                fe.current = !1, Re(!1)
              }
            }
          },
          closeReveal: Pe
        }
      }(ee, Qe);
      return {
        shown: (0, Lj.m)(Me.view) || null !== Me.reveal,
        tile: Me.state && Me.view && (0, ie.jsx)(bo, {
          state: Me.state,
          view: Me.view,
          claiming: Me.claiming,
          onOpen: Me.open
        }),
        claimFailed: Me.claimFailed && (0, ie.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: je("dailyDrop:claimFailed")
        }),
        reveal: Me.reveal && (0, ie.jsx)(YK, {
          drop: Me.reveal.drop,
          onClose: Me.closeReveal
        })
      }
    }

    function iK(ee) {
      let {
        show: Qe
      } = ee;
      const je = KK(Qe, Qe);
      return (0, qQ.E)(Qe && je.shown, (0, qQ.F)(), (ee => {
        (0, Lj.p)("daily_drop.store_only_open", ee)
      })), Qe && je.shown ? (0, ie.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [je.claimFailed, je.tile && (0, ie.jsxs)("div", {
          className: "StoreDailyDropOnlyTile",
          children: [je.tile, (0, ie.jsx)(oK, {})]
        }), je.reveal]
      }) : null
    }
    var AK = je(4156),
      wK = je(4506),
      fK = je(37198),
      NK = je(37209);

    function PK(ee) {
      let {
        view: Qe,
        highlight: je,
        scrollSignal: Me,
        onScrolledIntoView: ae
      } = ee;
      const {
        t: Re
      } = (0, Ye.F)(), {
        purchaseUnderWay: ne,
        notice: re,
        needsLogin: oe,
        buyPack: Ke
      } = (0, NK.g)("banner");
      (0, AK.U)(Qe.arm, "banner");
      const Ae = (0, le.useRef)(null);
      return (0, le.useEffect)((() => {
        var ee;
        Me > 0 && (null === (ee = Ae.current) || void 0 === ee || ee.scrollIntoView({
          block: "nearest"
        }), ae())
      }), [Me]), (0, ie.jsxs)("div", {
        ref: Ae,
        className: "NewPlayerDealBanner",
        children: [(0, ie.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, ie.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: Re("newPlayerDeal:title")
          }), (0, ie.jsx)(fK.b, {
            endsAt: Qe.endsAt
          })]
        }), (0, ie.jsx)(fK.d, {
          view: Qe,
          needsLogin: oe,
          busy: ne,
          highlight: je,
          onBuy: ee => {
            Ke(Qe, ee)
          }
        }), (0, ie.jsx)(wK.d, {
          notice: re,
          className: "SmallTextBold NewPlayerDealNotice"
        })]
      })
    }
    je(37206);
    var mK = je(3838),
      pK = je(4165);

    function cK(ee) {
      let {
        wallet: Qe,
        close: je
      } = ee;
      const {
        t: le
      } = (0, Ye.F)();
      return (0, ie.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, ie.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, ie.jsx)("span", {
            children: le("newPlayerDeal:giftable")
          }), (0, ie.jsx)(mK.e, {
            amount: (0, QQ.getGiftableBalance)(Qe)
          }), (0, ie.jsx)("span", {
            children: le("newPlayerDeal:ungiftable")
          }), (0, ie.jsx)(mK.e, {
            amount: Qe.ungiftable
          })]
        }), (0, ie.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: le("newPlayerDeal:ungiftableWhy")
        }), (0, ie.jsx)(oe.t, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: je,
          children: le("general:ok")
        })]
      })
    }

    function vK(ee) {
      eQ.NotificationProvider.showCustomPopup({
        body: Qe => (0, ie.jsx)(cK, {
          wallet: ee,
          close: Qe
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const SK = {
      kind: "board"
    };
    let hK = !1;
    (0, qQ.y)(FQ.prefetchBillingOfferings);
    const GK = (0, le.memo)((function(ee) {
      var Qe;
      let {
        show: Me
      } = ee;
      const {
        t: ae
      } = (0, Ye.F)(), {
        userContext: ne
      } = (0, me.c)(), re = (0, YQ.usePurchasesAllowed)(), oe = ne !== qe.NULL_USER_CONTEXT, Ke = (0, br.l)(ne, Me), [Ae, we] = (0, ce.e)(), {
        page: fe,
        urlMode: Ne,
        goTo: Pe
      } = (0, dr.g)(), pe = function(ee) {
        return "superRank" === ee.kind ? "superRank" : "pack" === ee.kind ? ee.pack : null
      }(fe), {
        openEverythingMenuName: ve,
        gameState: Se
      } = (0, Be.n)(["openEverythingMenuName", "gameState"]), he = null !== ve, Ge = "landingPage" === Se;
      ! function(ee, Qe) {
        const [Me] = (0, le.useState)(Xr.h), [ae, Re] = (0, le.useState)(!1);
        Me && Qe && !ae && Re(!0);
        const ne = (0, hM.v)(),
          Ye = Me && ae && ee && !ne;
        (0, le.useEffect)((() => {
          if (!Ye) return;
          let ee = null,
            Qe = null,
            le = null;
          const Me = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, iQ.getBillingClient)().purchaseUnderWay,
            ae = () => {
              var je;
              null === (je = le) || void 0 === je || je(), le = null, null !== ee && (clearTimeout(ee), ee = null), null !== Qe && (clearTimeout(Qe), Qe = null)
            },
            Re = () => {
              (0, kr.r)(!1), (0, kr.o)(!1), ae(), ee = setTimeout((() => {
                ee = null, le = (0, Or.b)((() => {
                  le = null, Me() ? Re() : ((0, kr.r)(!0), Qe = setTimeout((() => {
                    Qe = null, le = (0, Or.b)((() => {
                      le = null, Me() ? Re() : (0, kr.o)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => je(6351))).then((ee => {
                    ee.startBackgroundGameSetup()
                  }), (ee => {
                    console.warn("Background game setup: its chunk failed to load", ee)
                  })))
                }))
              }), 2e3)
            };
          for (const je of xr) window.addEventListener(je, Re, {
            capture: !0,
            passive: !0
          });
          return Re(), () => {
            for (const ee of xr) window.removeEventListener(ee, Re, {
              capture: !0
            });
            ae(), (0, kr.r)(!1), (0, kr.o)(!1)
          }
        }), [Ye])
      }(Me && he && Ge, "pack" === fe.kind), (0, nQ.g)(Me), (0, le.useEffect)((() => {
        he && (0, FQ.prefetchBillingOfferings)()
      }), [he]), (0, le.useEffect)((() => {
        he && !Me && Ge && (0, Er.v)()
      }), [he, Me, Ge]);
      const [Fe, ge] = (0, le.useState)(0), [te, ze] = (0, le.useState)(null), [Le, Te] = (0, le.useState)(null), [Ue, Je] = (0, le.useState)(null), [We, Ce] = (0, le.useState)(null), [Ie, He] = (0, le.useState)(0), se = (0, le.useRef)(null), be = (0, le.useRef)(null), de = (0, le.useRef)(null), ke = (0, le.useRef)(null), Oe = (0, le.useRef)(!1), Xe = (0, qQ.F)(), Ee = (0, le.useRef)(0);

      function Ve() {
        ge((ee => ee + 1))
      }(0, le.useEffect)((() => {
        if (Me) {
          if (hK = !0, (0, qQ.p)(), Xe && Xe.seq !== Ee.current) {
            var ee;
            Ee.current = Xe.seq, "loginResume" !== Xe.source && (0, qQ.D)();
            const Qe = (0, qQ.e)(Xe);
            Ne || Pe(Qe), Ce(null !== (ee = Xe.highlight) && void 0 !== ee ? ee : null);
            const je = "newPlayerDeal" === Xe.source || "loginResume" === Xe.source && void 0 !== Xe.highlight && (0, AK.g)(ne).includes(Xe.highlight);
            He((ee => je ? ee + 1 : 0)), Te(null), "gift" === Xe.mode && Xe.giftRecipientName ? Ke.choose(Xe.giftRecipientName, "prefilled") : Ke.clear(), "gift" !== Xe.mode || Xe.giftRecipientName || Ve()
          }
        } else He(0)
      }), [Me, Xe]), (0, qQ.E)(Me, Xe, (ee => {
        (0, dQ.reportAnalyticsClick)({
          id: "store.open",
          value: ee
        })
      }));
      const ue = (0, AK.Q)(),
        Ze = null !== We && null === ue && null === (0, AK.j)((0, AK.c)(ne)) && (0, AK.g)(ne).includes(We);
      (0, le.useEffect)((() => {
        if (!We) return;
        const ee = setTimeout((() => {
          Ce(null)
        }), Ze ? 15e3 : 4e3);
        return () => {
          clearTimeout(ee)
        }
      }), [We, Ze]), (0, le.useLayoutEffect)((() => {
        const ee = se.current;
        if (!Me || !ee) return de.current = null, void(ke.current = null);
        var Qe;
        if (pe) de.current = pe, null === (Qe = ee.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === Qe || Qe.focus();
        else if (de.current) {
          const Qe = ke.current;
          null !== Qe && (ee.scrollTop = Qe);
          const je = ee.querySelector(`[data-store-item="${de.current}"]`);
          if (je) {
            const le = je.getBoundingClientRect(),
              Me = ee.getBoundingClientRect();
            je.focus({
              preventScroll: null !== Qe && le.bottom > Me.top && le.top < Me.bottom
            })
          }
          de.current = null
        }
      }), [pe, Me]), (0, le.useEffect)((() => {
        Te(null)
      }), [Ke.query, pe]), (0, le.useEffect)((() => {
        if (!Ue) return;
        const ee = setTimeout((() => {
          Je(null)
        }), 8e3);
        return () => {
          clearTimeout(ee)
        }
      }), [Ue]);
      const De = ne.superRankInfo,
        eQ = ne.getOwnedCosmeticPacks(),
        jQ = (0, sr.k)(Ke.query),
        lQ = (0, sr.e)({
          mode: jQ,
          playerKnown: oe,
          superRankInfo: De,
          soldTierId: (0, xe.o)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: eQ,
          packs: qr.q,
          recipient: Ke.recipient
        }),
        MQ = ne.isLoggedIn();
      (0, le.useEffect)((() => {
        if (!MQ || !Me) return;
        const ee = (0, AK.g)(ne),
          Qe = (0, qQ.D)((Qe => !0 !== Qe.newPlayerDeal && !ee.includes(Qe.item))),
          je = Qe && (0, sr.j)(Qe, qr.q);
        Qe && je && ((0, dQ.reportAnalyticsClick)({
          id: "store.login_resume",
          value: Qe.item
        }), (0, qQ.q)(je))
      }), [MQ, Me]);
      const aQ = Me && "gift" === jQ,
        RQ = (0, le.useRef)(aQ);
      RQ.current = aQ;
      const rQ = "none" !== Ke.recipient.status,
        oQ = (0, le.useRef)(!1);
      (0, le.useEffect)((() => {
        aQ ? rQ && !oQ.current && (oQ.current = !0, async function(ee) {
          var Qe;
          if ("gift" === (null === (Qe = (0, pK.j)()) || void 0 === Qe ? void 0 : Qe.show)) return void vK(pK.c);
          const je = await (0, QQ.getPremiumCurrencyWallet)();
          null !== je && je.ungiftable > 0 && ee() && vK(je)
        }((() => RQ.current))) : oQ.current = !1
      }), [aQ, rQ]);
      const KQ = (0, sr.l)({
        superRankDaysLeft: lQ.superRankDaysLeft,
        openedThisSession: hK || Me,
        seenNewItems: (0, qQ.o)()
      });
      (0, le.useEffect)((() => {
        (0, qQ.C)(KQ)
      }), [KQ]);
      const AQ = "self" === jQ,
        wQ = KK(Me, Me && AQ && "board" === fe.kind);
      if (!Me || !re) return null;
      const fQ = we > Ae && Ae <= 700,
        NQ = !fQ && we <= 420,
        PQ = "gift" === jQ ? (0, sr.i)(Ke.recipient) : null,
        mQ = null !== te,
        pQ = "gift" === jQ ? {
          name: PQ,
          cosmetics: Ke.recipientCosmetics,
          gift: !0
        } : {
          name: oe && ne.getPlayerName() || null,
          cosmetics: ne.getPlayerCosmetics(),
          gift: !1
        };

      function cQ(ee, Qe) {
        (0, dQ.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${Qe?"gift":"self"}:${ee}`
        }), Qe && (Ke.recordGift(Qe.name, ee), vQ(Qe))
      }

      function vQ(ee) {
        (0, br.j)({
          name: ee.name,
          cosmetics: ee.cosmetics
        }), Pe(SK), Je((Qe => {
          var je;
          return {
            name: ee.name,
            seq: (null !== (je = null === Qe || void 0 === Qe ? void 0 : Qe.seq) && void 0 !== je ? je : 0) + 1
          }
        }))
      }
      async function SQ(ee) {
        var Qe, je;
        if (Oe.current) return;
        Te(null), Ce(null);
        const le = "gift" === jQ ? {
          name: (0, sr.i)(Ke.recipient),
          cosmetics: Ke.recipientCosmetics
        } : null;
        if (le && !le.name) return void Ve();
        const Me = "superRank" === ee ? (0, xe.o)(Date.now()).id : (0, Jr.b)(ee),
          ae = (0, qQ.m)();
        Oe.current = !0;
        const Re = await (0, Ir.m)(Me, null !== (Qe = null === le || void 0 === le ? void 0 : le.name) && void 0 !== Qe ? Qe : null, ye.f, ae);
        if (Oe.current = !1, !Re) return;
        ze(ee);
        const ne = await QQ.premiumCurrencyWalletStore.purchase(Me, null !== (je = null === le || void 0 === le ? void 0 : le.name) && void 0 !== je ? je : null, Re, ae);
        if (ze(null), ne) return ne === Wr.e.rankTierNotSold && (0, nQ.c)(Me), void Te(ne);
        cQ(ee, le), le ? (0, Hr.j)(Re) : (0, Ho.b)(Me)
      }
      const hQ = Re()("Store", {
        StoreGift: "gift" === jQ,
        StorePortrait: fQ,
        StoreCompact: NQ
      });
      if ("pack" === fe.kind) {
        const ee = fe.pack,
          Qe = lQ.packs.find((Qe => Qe.pack === ee)),
          je = "error" === Ke.recipient.status ? Ke.recipient.error : null,
          le = null !== Le && void 0 !== Le ? Le : je;
        return (0, ie.jsx)("div", {
          ref: se,
          className: "CosmeticShopContainer",
          children: (0, ie.jsx)(yr.h, {
            pack: ee,
            onBack: () => {
              Pe(SK)
            },
            onPurchased: () => {
              cQ(ee, null)
            },
            giftCta: Qe && (0, ie.jsx)(Zr.g, {
              state: "gift" === jQ ? Qe.state : "needsRecipient",
              item: ee,
              price: (GQ = ee, "superRank" === GQ ? (0, xe.o)(Date.now()).price : (0, Jr.f)(GQ)),
              busy: mQ,
              onAct: () => {
                SQ(ee)
              },
              onNeedRecipient: () => {
                be.current ? be.current.focus() : (Pe(SK), Ve())
              },
              highlight: We === ee
            }),
            giftNote: le && ae(le),
            recipientInput: (0, ie.jsx)(ur.c, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: ae("socialBar:enterPlayerName"),
              giftRecipient: Ke,
              inputRef: be,
              text: Ke.query
            }),
            onBuyForYourself: Ke.clear,
            ownedPacks: eQ,
            startAsGift: "gift" === jQ,
            highlightCta: We === ee
          }, ee)
        })
      }
      var GQ;
      return "superRank" === fe.kind && null !== lQ.superRank ? (0, ie.jsx)("div", {
        ref: se,
        className: Re()(hQ, "StoreDetailView"),
        children: (0, ie.jsx)(Co, {
          state: lQ.superRank.state,
          daysLeft: lQ.superRankDaysLeft,
          wearer: pQ,
          mode: jQ,
          giftName: PQ,
          busy: mQ,
          highlight: "superRank" === We,
          purchaseError: Le,
          onBack: () => {
            Pe(SK)
          },
          onChooseRecipient: () => {
            Pe(SK), Ve()
          },
          onAct: () => {
            SQ("superRank")
          }
        })
      }) : (0, ie.jsxs)("div", {
        ref: se,
        className: hQ,
        onScroll: ee => {
          ke.current = ee.currentTarget.scrollTop
        },
        children: [(0, ie.jsx)("div", {
          className: "StoreTopRow",
          children: (0, ie.jsx)(Vr.e, {
            selfName: oe ? ne.getPlayerName() : "",
            giftRecipient: Ke,
            suggestionsVersion: null !== (Qe = null === Ue || void 0 === Ue ? void 0 : Ue.seq) && void 0 !== Qe ? Qe : 0,
            pulseSignal: Fe,
            disabled: mQ || !oe
          })
        }), Ue && (0, ie.jsxs)("div", {
          className: "StoreNotice StoreNoticeGiftSent",
          onClick: () => {
            Je(null)
          },
          children: [(0, ie.jsx)(Cr.c, {
            showSignal: Ue.seq
          }), sr.b, " ", ae("store:giftSent", {
            name: Ue.name
          })]
        }, Ue.seq), !Ue && Le && (0, ie.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: ae(Le)
        }), AQ && wQ.claimFailed, (0, ie.jsx)(Jo, {
          layout: lQ,
          mountAtOnce: null !== de.current,
          bundleGift: "gift" === jQ ? {
            recipientName: PQ,
            lookingUp: "pending" === Ke.recipient.status,
            busy: mQ,
            onNeedRecipient: Ve,
            onSent: ee => {
              (0, dQ.reportAnalyticsClick)({
                id: "store.purchase_done",
                value: "gift:superGems"
              }), vQ({
                name: ee,
                cosmetics: Ke.recipientCosmetics
              })
            }
          } : null,
          superRankTotalDays: (0, sr.n)(De),
          busy: mQ,
          highlightItem: We,
          onOpen: function(ee) {
            (0, dQ.reportAnalyticsClick)({
              id: "store.item_open",
              value: ee
            }), Pe((0, qQ.i)(ee))
          },
          onAct: SQ,
          onNeedRecipient: Ve,
          dailyDropTile: AQ && wQ.tile,
          rankWearer: pQ,
          portrait: fQ,
          dealBanner: "self" === jQ && null !== ue && (0, ie.jsx)(PK, {
            view: ue,
            highlight: We,
            scrollSignal: Ie,
            onScrolledIntoView: () => {
              He(0)
            }
          })
        }), wQ.reveal]
      })
    }));
    var FK = je(4199),
      gK = je(11178),
      tK = je(10984),
      BK = je(4939),
      zK = je(4184),
      LK = je(1652),
      TK = je(4751),
      UK = je(4766),
      qK = je(4772),
      JK = je(4777),
      WK = je(4847),
      CK = je(4831),
      yK = je(3820),
      IK = je(2762),
      HK = je(2771),
      sK = je(2447),
      bK = je(4791),
      dK = je(5258),
      kK = je(2819),
      OK = je(1246);

    function XK(ee) {
      let {
        show: Qe
      } = ee;
      return Qe ? (0, ie.jsx)(xK, {}) : null
    }

    function xK() {
      const {
        t: ee
      } = (0, Ye.F)(), {
        followsLeader: Qe
      } = (0, zK.f)(), {
        loading: je,
        friends: Me,
        requests: ae,
        invites: re,
        sameNetwork: Ke
      } = (0, cQ.m)(), {
        userContext: Ae
      } = (0, me.c)(), {
        hideSocialLocationFrom: we
      } = (0, Be.n)(["hideSocialLocationFrom"]), fe = OK.j && (0, sQ.n)(we), [Ne, Pe] = (0, le.useState)(kK.l);
      (0, le.useEffect)((() => {
        (0, kK.d)()
      }), []);
      const pe = ae.map((ee => ee.name)),
        {
          state: ce,
          recentRequesters: ve
        } = (0, CK.r)(),
        Se = new Map([...("loaded" === ce.status ? ce.recentPlayers : []).map((ee => [ee.preview.name, ee])), ...ve.map((ee => [ee.name, ee]))]);
      return (0, ie.jsx)("div", {
        className: "SocialMenu",
        children: (0, ie.jsxs)("div", {
          className: "SocialMenuInner",
          children: [(0, ie.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, ie.jsxs)("div", {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, ie.jsx)(JK.e, {
                label: ee("socialBar:addFriend")
              }), (0, ie.jsx)(dK.c, {
                analyticsValue: "social_menu"
              }), (0, ie.jsx)(bK.d, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), re.length > 0 && (0, ie.jsxs)("div", {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, ie.jsx)(JK.e, {
                label: ee("socialBar:invites"),
                meta: re.length
              }), re.map((Qe => (0, ie.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, ie.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, ie.jsx)(yK.c, {
                    invite: Qe
                  })
                }), (0, ie.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, ie.jsx)(yK.f, {
                    invite: Qe
                  })
                }), (0, ie.jsx)(oe.t, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, IK.e)(Qe)
                  },
                  analyticsClick: {
                    id: "social.accept_invite",
                    value: `social_menu:${Qe.destination.kind}`
                  },
                  children: ee("general:join")
                }), (0, ie.jsx)(LK.g, {
                  tooltipInner: (0, ie.jsx)(ie.Fragment, {
                    children: ee("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, ie.jsx)(oe.m, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === Ne || void 0 === Ne ? void 0 : Ne.kind) && Ne.inviteId === Qe.id,
                    onClick: () => {
                      cQ.c.declineInvite(Qe.id)
                    },
                    analyticsClick: {
                      id: "social.decline_invite",
                      value: `social_menu:${Qe.destination.kind}`
                    },
                    children: (0, ie.jsx)(ne.e, {
                      name: "xmark"
                    })
                  })
                })]
              }, Qe.id)))]
            }), (0, ie.jsxs)("div", {
              className: Re()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !je && 0 === ae.length
              }),
              children: [(0, ie.jsx)(JK.e, {
                label: (0, ie.jsxs)(ie.Fragment, {
                  children: [(0, ie.jsx)(ne.e, {
                    name: sK.e
                  }), " ", ee("socialBar:requests")]
                }),
                meta: (0, ie.jsxs)(ie.Fragment, {
                  children: [ae.length, ae.length === sQ.o && (0, ie.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: ee("socialBar:limitReached")
                  })]
                })
              }), je && (0, ie.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, ie.jsx)(ge.d, {})
              }), !je && 0 === ae.length && (0, ie.jsx)("div", {
                className: "SocialMenuEmpty",
                children: ee("socialBar:noFriendRequests")
              }), !je && ae.length > 0 && (0, ie.jsx)("div", {
                className: "PlayerRows",
                children: (0, ie.jsx)(Fn.e, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [ae],
                  children: ae.map(((Qe, je) => {
                    const le = Se.get(Qe.name);
                    return (0, ie.jsxs)(UK.c, {
                      playerSocialPreview: Qe,
                      zIndex: ae.length - je,
                      padDefaultFocus: (0, kK.j)(Ne, Qe.name, je),
                      status: le && (0, ie.jsx)(WK.c, {
                        gameNameWithVariation: le.gameNameWithVariation,
                        isPrivateLobby: le.isPrivateLobby
                      }),
                      children: [(0, ie.jsx)(LK.g, {
                        tooltipInner: (0, ie.jsx)(ie.Fragment, {
                          children: ee("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, ie.jsx)(oe.i, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            Pe((0, kK.f)(pe, je)), (0, HK.f)(Qe.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, ie.jsx)(ne.e, {
                            name: "check"
                          })
                        })
                      }), (0, ie.jsx)(LK.g, {
                        tooltipInner: (0, ie.jsx)(ie.Fragment, {
                          children: ee("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, ie.jsx)(oe.m, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            Pe((0, kK.f)(pe, je)), (0, HK.f)(Qe.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, ie.jsx)(ne.e, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${Qe.name}_${Qe.isError}`)
                  }))
                })
              })]
            }), (0, ie.jsx)(WK.i, {})]
          }), (0, ie.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, ie.jsxs)("div", {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, ie.jsx)(JK.e, {
                label: ee("socialBar:party")
              }), (0, ie.jsx)(TK.e, {})]
            }), OK.j && !je && Ke.length > 0 && (0, ie.jsxs)("div", {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, ie.jsx)(JK.e, {
                label: (0, ie.jsxs)(ie.Fragment, {
                  children: [(0, ie.jsx)(ne.e, {
                    name: "wifi"
                  }), " ", ee("socialBar:sameNetwork")]
                }),
                meta: Ke.length
              }), (0, ie.jsx)(qK.e, {
                players: Ke,
                friends: Me,
                followsLeader: Qe
              })]
            }), (0, ie.jsxs)("div", {
              className: "SocialMenuBox SocialMenuFriends",
              children: [fe && (0, ie.jsxs)("div", {
                className: "SocialMenuHiddenLocationWarning",
                children: [(0, ie.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningIcon",
                  children: (0, ie.jsx)(ne.e, {
                    name: "info-circle"
                  })
                }), (0, ie.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningText",
                  children: ee("socialBar:locationIsHidden")
                })]
              }), (0, ie.jsx)(JK.e, {
                label: (0, ie.jsxs)(ie.Fragment, {
                  children: [(0, ie.jsx)(ne.e, {
                    name: sK.c
                  }), " ", ee("socialBar:friends")]
                }),
                meta: (0, ie.jsxs)(ie.Fragment, {
                  children: [Me.length, Me.length >= (0, sQ.c)(Ae.getPlayerRanks()) && (0, ie.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: ee("socialBar:limitReached")
                  })]
                })
              }), je && (0, ie.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, ie.jsx)(ge.d, {})
              }), !je && 0 === Me.length && (0, ie.jsx)("div", {
                className: "SocialMenuEmpty",
                children: ee("socialBar:noFriends")
              }), !je && Me.length > 0 && (0, ie.jsx)("div", {
                className: "PlayerRows",
                children: (0, ie.jsx)(Fn.e, {
                  lazyLoadedClassName: "SocialMenuFriendsLazy",
                  observerUpdateDeps: [Me],
                  children: Me.map(((ee, je) => (0, ie.jsx)(UK.c, {
                    playerSocialPreview: ee,
                    isFriend: !0,
                    hideFriendBadge: !0,
                    onFriendRemoved: ee => {
                      cQ.c.removeFriendFromState(ee)
                    },
                    zIndex: Me.length - je,
                    children: (0, ie.jsx)(UK.b, {
                      friend: ee,
                      followsLeader: Qe,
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
    var EK = je(4103),
      VK = je(2825),
      uK = je(4735),
      ZK = je(4721);
    let DK = null;
    var ei = je(37218),
      Qi = je(1395),
      ji = je(4573);

    function li(ee) {
      let {
        count: Qe,
        claiming: je
      } = ee;
      const {
        t: le
      } = (0, Ye.F)();
      return 0 === Qe ? null : (0, ie.jsx)(oe.t, {
        className: "SeasonPassClaimAllButton",
        loading: je,
        onClick: () => {
          uK.d.claimAll().catch((ee => {
            console.error("Failed to claim all season pass rewards", ee)
          }))
        },
        children: le("seasonPass:claimAll", {
          count: Qe
        })
      })
    }

    function Mi(ee) {
      let {
        view: Qe,
        claiming: je,
        tabs: le
      } = ee;
      const {
        t: Me
      } = (0, Ye.F)(), {
        userContext: ae
      } = (0, me.c)(), {
        config: re,
        state: oe,
        tier: Ke,
        xpIntoTier: Ae,
        xpForNextTier: we,
        placeholder: fe
      } = Qe, Ne = Date.now(), Pe = (0, ZK.o)(Qe, Ne), pe = Ke >= re.tierCount, ce = !fe && Pe && !pe && we > 0, ve = we > 0 && !pe ? Math.min(100, Ae / we * 100) : 100, Se = (0, ZK.f)(Qe, Ne);
      return (0, ie.jsxs)("header", {
        className: Re()("SeasonPassHeader", {
          SeasonPassHeaderWithTabs: null !== le
        }),
        children: [(0, ie.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, ie.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, ie.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: Me("seasonPass:titleSeason", {
                season: (0, Po.J)(Me, oe.seasonId)
              })
            }), (0, ie.jsx)(LK.e, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, ie.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, ie.jsx)("li", {
                  children: Me("seasonPass:infoEarnXp", {
                    xp: ei.c
                  })
                }), (0, ie.jsx)("li", {
                  children: Me("seasonPass:infoTiers", {
                    xp: re.xpPerTier,
                    tiers: re.tierCount
                  })
                }), (0, ie.jsx)("li", {
                  children: Me("seasonPass:infoTracks")
                }), (0, ie.jsx)("li", {
                  children: Me("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, ie.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, ie.jsx)(ne.e, {
              name: "hourglass"
            }), " ", Pe ? Me("seasonPass:endsIn", {
              time: (0, ji.d)((Qe.endsAtMs - Ne) / 6e4)
            }) : (0, Po.e)(Qe.claimEndsAtMs, Me, Ne)]
          })]
        }), (0, ie.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, ie.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, ie.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: Me("seasonPass:tier"),
              "aria-label": fe ? void 0 : `${Me("seasonPass:tier")} ${Ke}`,
              children: !fe && Ke
            }), (0, ie.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": fe ? void 0 : Math.round(ve),
              "aria-busy": fe,
              children: [(0, ie.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${ve}%`
                }
              }), (0, ie.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!fe && pe && Me("seasonPass:passComplete"), ce && Me("seasonPass:xpProgress", {
                  xp: Ae,
                  xpForNextTier: we
                })]
              })]
            }), ce && (0, ie.jsxs)(ie.Fragment, {
              children: [(0, ie.jsx)(ne.e, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, ie.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: Ke + 1
              })]
            })]
          }), (0, ie.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [Pe && !pe && Se && (0, ie.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, ie.jsx)(ne.e, {
                name: "angles-up"
              }), " ", Me("seasonPass:xpBoostActive", {
                multiplier: Se.multiplier,
                time: (0, ji.d)(Math.ceil((Se.endsAtMs - Ne) / 6e4))
              })]
            }), Pe && !pe && !Se && (0, ie.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: Me("seasonPass:playToEarn")
            }), ae.type === Qi.c.ANONYMOUS && (0, ie.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: Me("seasonPass:logInToKeep")
            })]
          })]
        }), (0, ie.jsx)(li, {
          count: Qe.claimable.length,
          claiming: je
        }), null !== le && (0, ie.jsx)(Ua.b, {
          className: "SeasonPassHeaderTabs",
          ariaLabel: Me("seasonPass:title"),
          options: [{
            value: "pass",
            label: Me("seasonPass:passTab")
          }, {
            value: "gifting",
            label: `\ud83c\udf81 ${Me("seasonPass:giftingTab")}`
          }],
          value: le.value,
          onChange: le.onChange,
          padTabs: "2"
        })]
      })
    }
    var ai = je(4622),
      Ri = je(4497),
      ni = je(4605),
      Yi = je(37185),
      ri = je(706);
    var oi = je(4625),
      Ki = je(4393),
      ii = je(4416),
      Ai = je(37220),
      wi = je(4119),
      fi = je(4127);

    function Ni(ee) {
      let {
        reward: Qe
      } = ee;
      const {
        t: je
      } = (0, Ye.F)(), {
        userContext: le
      } = (0, me.c)(), Me = (0, Pe.d)(), ae = le.getOwnedCosmeticPacks(), Re = (0, Po.v)(Qe);
      if ("cosmetic" !== Qe.kind || null === Qe.pack || !ae.includes(Qe.pack) || null === Re) return null;
      const re = function(ee, Qe, je) {
        if (0 === Object.keys(je.cosmetics).length) return null === je.emote ? null : (0, wi.q)(ee).includes(je.emote) ? [] : [
          ["emote", (0, wi.i)(ee, je.emote)]
        ];
        const le = (0, fi.b)(ee.dailyDrop, Qe);
        return (0, wi.j)(je.cosmetics, ee.getPlayerCosmetics(), Qe, ((ee, Qe) => (0, fi.c)(le, ee, Qe)))
      }(le, ae, Re);
      if (null === re) return null;
      const Ke = 0 === re.length;
      return (0, ie.jsxs)(oe.i, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: Ke,
        onClick: () => {
          (0, Ai.c)(le, re), Me()
        },
        children: [Ke && (0, ie.jsx)(ne.e, {
          name: "check"
        }), je(Ke ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    je(4709);

    function Pi(ee, Qe, je, le, Me) {
      const ae = (0, ie.jsxs)(ie.Fragment, {
        children: [(0, ie.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, ie.jsx)(ai.c, {
            reward: je
          })
        }), (0, ie.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, ie.jsx)("b", {
            children: ee("seasonPass:skipCardTitle", {
              tier: le
            })
          }), (0, ie.jsx)("span", {
            children: ee("seasonPass:skipCardDetail", {
              reward: (0, Po.o)(je, ee, Qe)
            })
          })]
        })]
      });
      return (0, Ir.q)(ee("seasonPass:skipTitle"), ae, Me, "seasonPassSkip")
    }
    async function mi(ee, Qe) {
      const je = await uK.d.skipToTier(ee, Qe);
      return QQ.premiumCurrencyWalletStore.refresh(), null === je && (0, dQ.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${ee}:${Qe}`
      }), je
    }

    function ci(ee, Qe) {
      (0, YQ.usePurchasesAllowed)(), (0, nQ.g)();
      const je = Qe && (0, Dr.e)(Xe.d.id, Date.now());
      return (0, un.l)() && (!ee || je)
    }

    function vi(ee) {
      let {
        waitingCount: Qe,
        hasHyperRank: je,
        accruing: le
      } = ee;
      const {
        t: Me
      } = (0, Ye.F)(), ae = ci(je, le), Re = le && (0, Dr.e)(Xe.d.id, Date.now());
      if (!ae) return null;
      const ne = () => {
        (0, JQ.e)({
          productId: Jr.k.id,
          start: "ask",
          source: "seasonPassGift"
        })
      };
      return je ? (0, ie.jsx)("div", {
        className: "SeasonPassHyperUpsell",
        children: (0, ie.jsxs)(oe.z, {
          className: "SeasonPassHyperUpsellButton",
          onClick: ne,
          children: [sr.b, " ", Me("homePage:giftHyperRank")]
        })
      }) : (0, ie.jsxs)("div", {
        className: "SeasonPassHyperUpsell",
        children: [Qe > 0 && (0, ie.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === Qe ? Me("seasonPass:hyperRewardWaiting") : Me("seasonPass:hyperRewardsWaiting", {
            count: Qe
          })
        }), (0, ie.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, ie.jsxs)(oe.z, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              Si("seasonPass")
            },
            children: [(0, ie.jsx)(En.c, {}), " ", Me("homePage:getHyperRank")]
          }), Qe > 0 && (0, ie.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: Qe
          })]
        }), Re && (0, ie.jsxs)(oe.$, {
          className: "SeasonPassHyperUpsellGift",
          ariaLabel: Me("homePage:giftHyperRank"),
          onClick: ne,
          children: [sr.b, (0, ie.jsxs)("span", {
            className: "SeasonPassHyperUpsellGiftText",
            children: [" ", Me("general:gift")]
          })]
        })]
      })
    }

    function Si(ee) {
      (0, Dr.e)(Xe.d.id, Date.now()) ? (0, JQ.e)({
        productId: Jr.k.id,
        start: "me",
        source: ee
      }) : (0, qQ.q)({
        mode: "self",
        source: ee,
        openItem: "superRank"
      })
    }

    function Gi(ee) {
      let {
        reward: Qe,
        rewardKey: je,
        tileState: Me,
        claiming: ae,
        hasHyperRank: Re,
        skipPrice: re,
        confirmedSkipPrice: Ke,
        onClaim: Ae,
        closePreview: we,
        reopenPreview: fe
      } = ee;
      const {
        t: Ne,
        selectedLanguage: Pe
      } = (0, Ye.F)(), me = (0, YQ.usePurchasesAllowed)(), [pe, ce] = (0, le.useState)(!1), [ve, Se] = (0, le.useState)(null), he = (0, le.useRef)(!1), Ge = (0, le.useRef)(!0), {
        tier: Fe
      } = je;
      (0, le.useEffect)((() => (Ge.current = !0, () => {
        Ge.current = !1
      })), []), (0, le.useEffect)((() => {
        null === Ke || he.current || (he.current = !0, ce(!0), mi(Fe, Ke).then((ee => {
          Ge.current ? (ce(!1), Se(ee)) : null !== ee && Uj.h.showMessage({
            translationKey: ee
          })
        })))
      }), [Ke, Fe]);
      return (0, ie.jsxs)(ie.Fragment, {
        children: [(0, ie.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === Me && (0, ie.jsx)(Ni, {
            reward: Qe
          }), "claimable" === Me && (0, ie.jsx)(oe.t, {
            loading: ae,
            padDefaultFocus: !0,
            onClick: Ae,
            children: Ne("seasonPass:claimShort")
          }), (null !== re || pe) && (0, ie.jsx)(oe.t, {
            className: "SeasonPassRewardPreviewSkip",
            loading: pe,
            padDefaultFocus: !0,
            onClick: () => {
              null !== re && (async ee => {
                we();
                const je = await Pi(Ne, Pe.code, Qe, Fe, ee);
                fe(je ? ee : null)
              })(re)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${Fe}:${re}`
            },
            children: (0, ie.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [Ne("seasonPass:skipToTier", {
                tier: Fe
              }), (0, ie.jsx)("span", {
                children: "\xb7"
              }), (0, ie.jsx)(mK.e, {
                amount: null !== re && void 0 !== re ? re : Ke
              })]
            })
          }), !Re && me && (0, ie.jsxs)(oe.z, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              we(), Si("seasonPassLocked")
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: "cosmetic" === Qe.kind ? Qe.id : Qe.kind
            },
            children: [(0, ie.jsx)(En.c, {}), " ", Ne("homePage:getHyperRank")]
          })]
        }), null !== ve && (0, ie.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, ie.jsx)(ne.e, {
            name: "triangle-exclamation"
          }), " ", Ne(ve)]
        })]
      })
    }
    let Fi = null;

    function gi(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      ti((0, ie.jsx)(Li, {
        reward: ee,
        rewardKey: Qe,
        confirmedSkipPrice: je
      }))
    }

    function ti(ee) {
      const Qe = eQ.NotificationProvider.showCustomPopup({
        body: ee
      });
      Fi = Qe, Qe.getResult().finally((() => {
        Fi === Qe && (Fi = null)
      }))
    }

    function Bi() {
      var ee;
      null === (ee = Fi) || void 0 === ee || ee.tearDownNotification()
    }
    const zi = {
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function Li(ee) {
      var Qe;
      let {
        reward: je,
        rewardKey: Me,
        confirmedSkipPrice: ae
      } = ee;
      const {
        t: re,
        selectedLanguage: oe
      } = (0, Ye.F)(), {
        userContext: Ke
      } = (0, me.c)(), Ae = (0, uK.e)("listen"), we = "loaded" === Ae.status ? Ae.view : null, fe = (0, Po.B)(je), Ne = (0, le.useMemo)((() => null === fe ? (0, Po.v)(je) : null), [je, fe]), {
        tier: Pe,
        track: pe
      } = Me, ce = null !== we && Pe === we.config.tierCount, ve = null !== (Qe = null === we || void 0 === we ? void 0 : we.tileState(Me)) && void 0 !== Qe ? Qe : null, Se = (0, oi.c)((0, Po.s)(je));
      return (0, ie.jsxs)("div", {
        className: Re()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${pe}`, {
          SeasonPassRewardPreviewFinal: ce
        }),
        children: [(0, ie.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, ie.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: re("seasonPass:previewTier", {
              tier: Pe
            })
          }), (0, ie.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === pe ? (0, ie.jsx)(En.c, {}) : (0, ie.jsx)(ne.e, {
              name: "star"
            }), re("hyper" === pe ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), ce && (0, ie.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: re("seasonPass:finalReward")
          })]
        }), (0, ie.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: (0, Po.o)(je, re, oe.code)
        }), (0, ie.jsxs)("div", {
          className: Re()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== Se.src
          }),
          style: null !== Se.src ? {
            "--previewGameArt": `url("${Se.src}")`
          } : void 0,
          children: [null !== fe && (0, ie.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, ie.jsx)(Ki.c, {
              profileEffect: fe,
              name: Ke.getPlayerName(),
              cosmetics: Ke.getPlayerCosmetics()
            })
          }), null !== Ne && (0, ie.jsx)(qi, {
            outfit: Ne
          }), null === fe && null === Ne && (0, ie.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, ie.jsx)(ai.c, {
              reward: je
            })
          })]
        }), null !== we && null !== ve && "empty" !== ve && (0, ie.jsxs)(ie.Fragment, {
          children: [(0, ie.jsxs)("div", {
            className: Re()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${ve}`),
            children: [(0, ie.jsx)(ne.e, {
              name: zi[ve]
            }), Ti(re, we, Me, ve)]
          }), (0, ie.jsx)(Gi, {
            reward: je,
            rewardKey: Me,
            tileState: ve,
            claiming: "loaded" === Ae.status && Ae.claimingKeys.has((0, ZK.q)(Me)),
            hasHyperRank: we.state.hasHyperRank,
            skipPrice: (0, ZK.o)(we) && ("free" === pe || we.state.hasHyperRank) ? (0, ni.i)(we.config, we.state.xp, Pe) : null,
            confirmedSkipPrice: ae,
            onClaim: () => {
              uK.d.claim(Me)
            },
            closePreview: Bi,
            reopenPreview: ee => {
              gi(je, Me, ee)
            }
          })]
        })]
      })
    }

    function Ti(ee, Qe, je, le) {
      let {
        tier: Me,
        track: ae
      } = je;
      const Re = "hyper" === ae && !Qe.state.hasHyperRank;
      switch (le) {
        case "claimed":
          return ee("seasonPass:claimed");
        case "claimable":
          return ee("seasonPass:previewClaimable");
        case "needsHyper":
          return ee("seasonPass:previewNeedsHyper");
        default:
          return (0, ZK.o)(Qe) ? ee(Re ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: Me
          }) : ee("seasonPass:seasonOver")
      }
    }

    function Ui(ee) {
      return void 0 !== ee && !((Qe = ee).endsWith("_none") || Qe === ri.c);
      var Qe
    }

    function qi(ee) {
      let {
        outfit: Qe
      } = ee;
      const {
        userContext: je
      } = (0, me.c)(), Me = (0, le.useRef)(null), {
        previewEmote: ae,
        playEmote: Re
      } = (0, ii.b)(), ne = Qe.emote;
      return (0, ie.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, ie.jsx)(le.Suspense, {
          fallback: (0, ie.jsx)(ge.d, {}),
          children: (0, ie.jsx)(So.b, {
            ref: Me,
            framing: "showcase",
            forcedCosmetics: Qe.cosmetics,
            turntableFromYaw: Ui(Qe.cosmetics.cape) || Ui(Qe.cosmetics.back) ? Yi.d.showcase.yaw : null,
            sR: ae.id,
            emotePlaySeq: ae.seq,
            onReady: () => {
              var ee, Qe;
              null === (ee = Me.current) || void 0 === ee || ee.resetCamera(), null === (Qe = Me.current) || void 0 === Qe || Qe.setAllCosmetics(je.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== ne && Re(ne)
            }
          })
        })
      })
    }

    function Ji(ee) {
      let {
        view: Qe
      } = ee;
      const {
        t: je,
        selectedLanguage: Me
      } = (0, Ye.F)(), {
        config: ae,
        state: Re
      } = Qe, ne = ae.tierCount, re = (0, ZK.o)(Qe) ? (0, ni.i)(ae, Re.xp, ne) : null, [Ke, Ae] = (0, le.useState)(null), we = (0, le.useRef)(!0);
      if ((0, le.useEffect)((() => (we.current = !0, () => {
          we.current = !1
        })), []), null === re && null === Ke) return null;
      return (0, ie.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, ie.jsx)(LK.g, {
          tooltipInner: (0, ie.jsx)("div", {
            className: "CircleInfoTooltip",
            children: je(Re.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, ie.jsx)(oe.t, {
            loading: null !== Ke,
            onClick: () => {
              null !== re && null === Ke && (async ee => {
                const Qe = (0, ni.e)(ae, {
                  tier: ne,
                  track: Re.hasHyperRank ? "hyper" : "free"
                });
                if (!await Pi(je, Me.code, Qe, ne, ee)) return;
                Ae(ee);
                const le = await mi(ne, ee);
                we.current && Ae(null), null !== le && Uj.h.showMessage({
                  translationKey: le
                })
              })(re)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${ne}:${re}`
            },
            children: (0, ie.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [je("seasonPass:unlockAll"), (0, ie.jsx)("span", {
                children: "\xb7"
              }), (0, ie.jsx)(mK.e, {
                amount: null !== re && void 0 !== re ? re : Ke
              })]
            })
          })
        })
      })
    }
    var Wi = je(37226),
      Ci = je(37233);

    function yi(ee) {
      var Qe, je;
      let {
        view: Me,
        claimingKeys: ae,
        hyperWaitingCount: ne,
        onClaim: re
      } = ee;
      const {
        t: oe
      } = (0, Ye.F)(), Ke = (0, le.useRef)(null), Ae = (0, le.useRef)(null);
      (0, po.b)(Ae);
      const {
        config: we,
        tier: fe,
        xpIntoTier: Ne,
        xpForNextTier: Pe,
        state: pe
      } = Me, ce = (0, me.c)().userContext.getOwnedCosmeticPacks(), ve = (0, ZK.o)(Me), Se = ci(pe.hasHyperRank, ve), he = (0, le.useRef)(!1);
      (0, le.useLayoutEffect)((() => {
        Me.placeholder || (he.current = !1)
      }), [Me.placeholder]);
      const Ge = null !== (Qe = null === (je = Me.claimable[0]) || void 0 === je ? void 0 : je.tier) && void 0 !== Qe ? Qe : Math.min(fe + 1, we.tierCount),
        [Fe, ge] = (0, le.useState)(Ii),
        te = (0, le.useRef)(!1),
        Be = (0, le.useRef)(null);
      (0, le.useLayoutEffect)((() => {
        const ee = Ke.current;
        if (!he.current) {
          const Qe = ee.querySelector(`[data-tier="${Ge}"]`).getBoundingClientRect(),
            je = ee.getBoundingClientRect();
          ee.scrollLeft += Qe.left - je.left - .3 * ee.clientWidth, ee.scrollTop += Qe.top - je.top - .3 * ee.clientHeight, Be.current = {
            left: ee.scrollLeft,
            top: ee.scrollTop
          }
        }
        if (te.current) return;
        const Qe = function(ee) {
          const Qe = ee.getBoundingClientRect();
          let je = 1 / 0,
            le = -1 / 0;
          for (const Me of ee.querySelectorAll(".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)")) {
            const ee = Me.getBoundingClientRect();
            if (ee.right > Qe.left && ee.left < Qe.right && ee.bottom > Qe.top && ee.top < Qe.bottom) {
              const ee = Number(Me.getAttribute("data-tier"));
              je = Math.min(je, ee - 1), le = Math.max(le, ee + 1)
            }
          }
          return {
            from: je,
            to: le
          }
        }(ee);
        ge((ee => Qe.from >= ee.from && Qe.to <= ee.to ? ee : {
          from: Math.min(ee.from, Qe.from),
          to: Math.max(ee.to, Qe.to)
        }))
      }), [Ge, Me.placeholder]);
      const ze = we.tierCount;
      (0, Ci.c)((() => {
        let ee, Qe = Math.ceil(ze / si),
          je = 0;
        return function le() {
          if (Qe--, Qe <= 0) return te.current = !0, void ge(Hi);
          ge((ee => Number.isFinite(ee.from) ? {
            from: ee.from - si,
            to: ee.to + si
          } : Hi)), je = requestAnimationFrame((() => {
            ee = setTimeout(le, 0)
          }))
        }(), () => {
          cancelAnimationFrame(je), clearTimeout(ee)
        }
      }), [ze]), (0, le.useEffect)((() => {
        const ee = Ke.current;

        function Qe(Qe) {
          he.current = !0, Math.abs(Qe.deltaY) <= Math.abs(Qe.deltaX) || ee.scrollWidth <= ee.clientWidth || (Qe.preventDefault(), ee.scrollLeft += Qe.deltaY)
        }
        return ee.addEventListener("wheel", Qe, {
          passive: !1
        }), () => {
          ee.removeEventListener("wheel", Qe)
        }
      }), []);
      const Le = Pe > 0 ? Ne / Pe : 1;
      return (0, ie.jsxs)("div", {
        className: Re()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !pe.hasHyperRank
        }),
        children: [(0, ie.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, ie.jsxs)("div", {
            className: Re()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !pe.hasHyperRank || Se
            }),
            ref: Ae,
            children: [(0, ie.jsx)(Ri.b, {
              track: "hyper",
              name: oe("seasonPass:hyperTrack"),
              locked: !pe.hasHyperRank
            }), (0, ie.jsx)(vi, {
              waitingCount: ne,
              hasHyperRank: pe.hasHyperRank,
              accruing: ve
            })]
          }), (0, ie.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, ie.jsx)(Ri.b, {
              track: "free",
              name: oe("seasonPass:freeTrack")
            })
          })]
        }), (0, ie.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: Ke,
          onPointerDown: () => {
            he.current = !0
          },
          onScroll: ee => {
            const Qe = Be.current,
              {
                scrollLeft: je,
                scrollTop: le
              } = ee.currentTarget;
            te.current || (null === Qe || void 0 === Qe ? void 0 : Qe.left) === je && Qe.top === le || (te.current = !0, ge(Hi))
          },
          children: (0, ie.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [we.tiers.map((ee => {
              const Qe = ee.tier,
                je = function(ee, Qe, je) {
                  if (ee <= Qe) return "reached";
                  return je && ee === Qe + 1 ? "earning" : "locked"
                }(Qe, fe, ve),
                le = "earning" === je,
                Re = Qe === we.tierCount;
              return (0, ie.jsx)(bi, {
                tierRewards: ee,
                final: Re,
                drawTiles: Re || Qe >= Fe.from && Qe <= Fe.to,
                nodeState: je,
                progress: le ? Le : 0,
                freeState: Me.tileState({
                  tier: Qe,
                  track: "free"
                }),
                hyperState: Me.tileState({
                  tier: Qe,
                  track: "hyper"
                }),
                freeClaiming: ae.has((0, ZK.q)({
                  tier: Qe,
                  track: "free"
                })),
                hyperClaiming: ae.has((0, ZK.q)({
                  tier: Qe,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, Po.k)(we, {
                  tier: Qe,
                  track: "free"
                }, ce),
                hyperOwnedSuperGems: (0, Po.k)(we, {
                  tier: Qe,
                  track: "hyper"
                }, ce),
                hasHyperRank: pe.hasHyperRank,
                onClaim: re
              }, Qe)
            })), !Me.placeholder && (0, ie.jsx)(Ji, {
              view: Me
            })]
          })
        })]
      })
    }
    const Ii = {
        from: 1 / 0,
        to: -1 / 0
      },
      Hi = {
        from: -1 / 0,
        to: 1 / 0
      },
      si = 3;
    const bi = (0, le.memo)((function(ee) {
      let {
        tierRewards: Qe,
        final: je,
        drawTiles: le,
        nodeState: Me,
        progress: ae,
        freeState: ne,
        hyperState: Ye,
        freeClaiming: re,
        hyperClaiming: oe,
        freeOwnedSuperGems: Ke,
        hyperOwnedSuperGems: Ae,
        hasHyperRank: we,
        onClaim: fe
      } = ee;
      const {
        tier: Ne
      } = Qe;
      return (0, ie.jsxs)("div", {
        className: Re()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: je
        }),
        "data-tier": Ne,
        children: [(0, ie.jsx)(ki, {
          tier: Ne,
          track: "hyper",
          reward: le ? Qe.hyper : null,
          tileState: Ye,
          claiming: oe,
          ownedSuperGems: Ae,
          hyperMark: di(we, Ye),
          final: je,
          onClaim: fe
        }), (0, ie.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, ie.jsx)("span", {
            className: Re()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
              SeasonPassTrackRoadFilled: "reached" === Me
            }),
            children: "earning" === Me && (0, ie.jsx)("span", {
              className: "SeasonPassTrackRoadProgress",
              style: {
                "--seasonPassRoadProgress": 100 * ae + "%"
              }
            })
          }), (0, ie.jsx)("span", {
            className: Re()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
              SeasonPassTrackRoadFilled: "reached" === Me
            })
          }), (0, ie.jsx)(Wi.e, {
            tier: Ne,
            state: Me,
            progress: ae
          })]
        }), (0, ie.jsx)(ki, {
          tier: Ne,
          track: "free",
          reward: le ? Qe.free : null,
          tileState: ne,
          claiming: re,
          ownedSuperGems: Ke,
          hyperMark: null,
          final: je,
          onClaim: fe
        })]
      })
    }));

    function di(ee, Qe) {
      return ee ? null : "claimed" === Qe ? "bolt" : "padlock"
    }

    function ki(ee) {
      let {
        tier: Qe,
        track: je,
        reward: le,
        tileState: Me,
        claiming: ae,
        ownedSuperGems: Re,
        hyperMark: ne,
        final: re,
        onClaim: oe
      } = ee;
      const {
        t: Ke
      } = (0, Ye.F)();
      return le ? (0, ie.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${je}`,
        children: (0, ie.jsx)(ai.d, {
          reward: le,
          tileState: Me,
          track: je,
          size: "large",
          onClaim: () => {
            oe({
              tier: Qe,
              track: je
            })
          },
          claiming: ae,
          hyperMark: ne,
          ownedSuperGems: Re,
          onPreview: () => {
            gi(le, {
              tier: Qe,
              track: je
            })
          },
          children: re && (0, ie.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: Ke("seasonPass:finalReward")
          })
        })
      }) : (0, ie.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${je}`
      })
    }
    var Oi = je(6311),
      Xi = je(4438);

    function xi(ee, Qe) {
      return null === ee ? {
        name: Qe("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : Ei(ee)
    }

    function Ei(ee) {
      var Qe;
      return {
        name: null !== (Qe = qr.d[ee].displayName) && void 0 !== Qe ? Qe : ee,
        previewUrl: (0, Xi.d)(ee)
      }
    }

    function Vi(ee) {
      let {
        className: Qe,
        onBeforeOpen: je
      } = ee;
      const {
        t: le
      } = (0, Ye.F)();
      return (0, YQ.usePurchasesAllowed)() ? (0, ie.jsxs)(oe.t, {
        className: Qe,
        onClick: () => {
          null === je || void 0 === je || je(), (0, qQ.q)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, ie.jsx)(ne.e, {
          name: "gift"
        }), " ", le("store:sendGift")]
      }) : null
    }

    function ui(ee, Qe, je) {
      let le = null;
      return null !== je && (le = je.unlocked[Qe] ? 0 : ee.superGems - je.superGems), {
        pack: ee.pack,
        earnedBy: (0, ie.jsx)(mK.e, {
          amount: ee.superGems
        }),
        toGo: le
      }
    }

    function Zi(ee, Qe) {
      ti((0, ie.jsx)(Di, {
        prize: ee,
        accruing: Qe
      }))
    }

    function Di(ee) {
      let {
        prize: {
          pack: Qe,
          earnedBy: je,
          toGo: Me
        },
        accruing: ae
      } = ee;
      const {
        t: re
      } = (0, Ye.F)(), oe = xi(Qe, re), Ke = (0, le.useMemo)((() => null === Qe ? null : (0, Po.m)(Qe)), [Qe]), Ae = function(ee, Qe, je) {
        if (null === Qe) return null;
        if (0 === Qe) return ee("seasonPass:giftingUnlocked");
        return je ? ee("seasonPass:giftingPreviewLocked", {
          superGems: Qe.toLocaleString()
        }) : ee("seasonPass:seasonOver")
      }(re, Me, ae);
      return (0, ie.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, ie.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, ie.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: je
          }), (0, ie.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, ie.jsx)(ne.e, {
              name: "gift"
            }), re("seasonPass:giftingTab")]
          })]
        }), (0, ie.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: oe.name
        }), (0, ie.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== Ke && (0, ie.jsx)(qi, {
            outfit: Ke
          }), null === Ke && (0, ie.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, ie.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== oe.previewUrl && (0, ie.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: oe.previewUrl,
                alt: "",
                draggable: !1
              }), null === oe.previewUrl && (0, ie.jsx)(ne.e, {
                name: "crown"
              })]
            })
          })]
        }), null === Qe && (0, ie.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: re("seasonPass:giftingUltraCharacterText")
        }), null !== Ae && (0, ie.jsxs)("div", {
          className: Re()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === Me
          }),
          children: [(0, ie.jsx)(ne.e, {
            name: 0 === Me ? "check" : "lock"
          }), Ae]
        }), 0 !== Me && ae && (0, ie.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, ie.jsx)(Vi, {
            onBeforeOpen: Bi
          })
        })]
      })
    }

    function eA(ee) {
      let {
        config: Qe,
        own: je,
        accruing: le
      } = ee;
      const {
        t: Me
      } = (0, Ye.F)();
      return (0, ie.jsxs)("aside", {
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, ie.jsxs)("div", {
          children: [(0, ie.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, ie.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: Me("seasonPass:giftingExplainerTitle")
            }), (0, ie.jsx)(LK.e, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, ie.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, ie.jsx)("li", {
                  children: Me("seasonPass:giftingUltraCharacterText")
                }), (0, ie.jsx)("li", {
                  children: Me("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, ie.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: Me("seasonPass:giftingExplainerText")
          })]
        }), (0, ie.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [Qe.tiers.map(((ee, Qe) => (0, ie.jsx)(QA, {
            prize: ui(ee, Qe, je),
            accruing: le
          }, ee.pack))), (0, ie.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), Qe.topPacks.map(((ee, Qe) => {
            let {
              pack: ae,
              places: Re
            } = ee;
            return (0, ie.jsx)(QA, {
              prize: {
                pack: ae,
                earnedBy: Me("seasonPass:giftingTopPlaces", {
                  places: Re
                }),
                toGo: null !== je && void 0 !== je && je.topPacksOwned[Qe] ? 0 : null
              },
              accruing: le
            }, ae)
          })), (0, ie.jsx)(QA, {
            prize: {
              pack: null,
              earnedBy: Me("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: le
          })]
        }), le && (0, ie.jsx)(Vi, {
          className: "SeasonGiftingExplainerCta"
        })]
      })
    }

    function QA(ee) {
      let {
        prize: Qe,
        accruing: je
      } = ee;
      const {
        t: le
      } = (0, Ye.F)(), Me = xi(Qe.pack, le);
      return (0, ie.jsxs)("button", {
        type: "button",
        className: Re()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === Qe.pack
        }),
        onClick: () => {
          Zi(Qe, je)
        },
        children: [(0, ie.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== Me.previewUrl && (0, ie.jsx)("img", {
            src: Me.previewUrl,
            alt: "",
            draggable: !1
          }), null === Me.previewUrl && (0, ie.jsx)(ne.e, {
            name: "crown"
          })]
        }), (0, ie.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: Me.name
        }), (0, ie.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: Qe.earnedBy
        })]
      })
    }
    var jA = je(6318),
      lA = je(4598),
      MA = je(4395);

    function aA(ee) {
      let {
        leaderboard: Qe,
        config: je
      } = ee;
      const {
        t: le
      } = (0, Ye.F)(), Me = (0, Oi.c)(Qe), ae = (0, Xi.d)((0, jA.e)(je).pack), {
        userContext: re
      } = (0, me.c)(), oe = (0, jA.f)(je.tiers, Qe.own.superGems, re.playerHasRank("developer")) ? Qe.own.superGems : null, Ke = je.tiers.length;
      return (0, ie.jsxs)("section", {
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, ie.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: le("seasonPass:giftingLeaderboard")
        }), 0 === Qe.entries.length && (0, ie.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: le("seasonPass:giftingEmpty")
        }), Qe.entries.length > 0 && (0, ie.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: Qe.entries.map((ee => (0, ie.jsxs)("li", {
            className: Re()("SeasonGiftingRow", {
              SeasonGiftingRowOwn: ee.isOwn,
              SeasonGiftingRowTop: null !== ee.topPlace
            }),
            children: [(0, ie.jsx)("span", {
              className: "SeasonGiftingRank",
              children: ee.rank
            }), (0, ie.jsx)("div", {
              className: "SeasonGiftingPlayer",
              children: (0, ie.jsx)(MA.d, {
                playerSocialPreview: {
                  ...ee.player,
                  location: {
                    status: "offline"
                  }
                },
                showLocation: !1
              })
            }), 1 === ee.topPlace && (0, ie.jsx)("span", {
              className: "SeasonGiftingRowCrown",
              title: le("seasonPass:giftingWinsCharacter"),
              "aria-label": le("seasonPass:giftingWinsCharacter"),
              role: "img",
              children: (0, ie.jsx)(ne.e, {
                name: "crown"
              })
            }), null !== ee.topPlace && null !== ae && (0, ie.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: ae,
              alt: le("seasonPass:giftingWinsCape"),
              title: le("seasonPass:giftingWinsCape"),
              draggable: !1
            }), (0, ie.jsx)(RA, {
              superGems: ee.superGems,
              lastTier: Ke
            })]
          }, ee.player.name)))
        }), null !== Me && (0, ie.jsxs)("div", {
          className: "SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow",
          children: ["number" === typeof Me && (0, ie.jsxs)(ie.Fragment, {
            children: [(0, ie.jsx)("span", {
              className: "SeasonGiftingRank",
              children: Me.toLocaleString()
            }), (0, ie.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: le("seasonPass:giftingYou")
            })]
          }), "unnumbered" === Me && (0, ie.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: le("seasonPass:giftingYou")
          }), "unranked" === Me && (0, ie.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: le("seasonPass:giftingNotRanked", {
              places: lA.d.toLocaleString()
            })
          }), (0, ie.jsx)(RA, {
            superGems: oe,
            lastTier: Ke
          })]
        })]
      })
    }

    function RA(ee) {
      let {
        superGems: Qe,
        lastTier: je
      } = ee;
      const {
        t: le
      } = (0, Ye.F)();
      return null === Qe ? (0, ie.jsx)(LK.e, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: le("seasonPass:giftingTotalsHidden", {
          tier: je
        })
      }) : (0, ie.jsx)(mK.e, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: Qe
      })
    }

    function nA(ee) {
      var Qe, je;
      let {
        config: Me,
        own: ae,
        accruing: re
      } = ee;
      const {
        t: oe
      } = (0, Ye.F)(), Ke = null !== (Qe = null === ae || void 0 === ae ? void 0 : ae.superGems) && void 0 !== Qe ? Qe : 0, Ae = null !== (je = null === ae || void 0 === ae ? void 0 : ae.unlocked) && void 0 !== je ? je : [], we = Me.tiers[Me.tiers.length - 1], fe = null !== ae && Ae.every(Boolean), Ne = Math.min((0, jA.d)(Me.tiers, Ke), Me.tiers.length - 1);
      return (0, ie.jsxs)("section", {
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, ie.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, ie.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: oe("seasonPass:giftingYourGifts")
          }), fe && re && (0, ie.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: oe("seasonPass:giftingAllUnlocked")
          }), !re && (0, ie.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: oe("seasonPass:seasonOver")
          })]
        }), null !== ae && (0, ie.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": oe("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": we.superGems,
          "aria-valuenow": Math.min(Ke, we.superGems),
          "aria-valuetext": oe("seasonPass:giftingTotalA11y", {
            superGems: Ke.toLocaleString()
          })
        }), (0, ie.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: Me.tiers.map(((ee, Qe) => {
            const je = Ei(ee.pack),
              Ye = (0, Oi.b)(Me.tiers, Qe, Ke);
            return (0, ie.jsxs)(le.Fragment, {
              children: [(0, ie.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, ie.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * Ye + "%"
                  }
                }), null !== ae && Qe === Ne && (0, ie.jsx)("span", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": Ye
                  },
                  children: (0, ie.jsx)(mK.e, {
                    amount: Ke
                  })
                })]
              }), (0, ie.jsxs)("button", {
                type: "button",
                className: Re()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: Ae[Qe]
                }),
                onClick: () => {
                  Zi(ui(ee, Qe, ae), re)
                },
                children: [(0, ie.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, ie.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: oe("seasonPass:previewTier", {
                      tier: Qe + 1
                    })
                  }), null !== je.previewUrl && (0, ie.jsx)("img", {
                    src: je.previewUrl,
                    alt: "",
                    draggable: !1
                  }), Ae[Qe] && (0, ie.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: oe("seasonPass:giftingUnlocked"),
                    children: (0, ie.jsx)(ne.e, {
                      name: "check"
                    })
                  })]
                }), (0, ie.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: je.name
                }), (0, ie.jsx)(mK.e, {
                  className: "SeasonGiftingRoadAmount",
                  amount: ee.superGems
                })]
              })]
            }, ee.pack)
          }))
        })]
      })
    }

    function YA(ee) {
      let {
        message: Qe,
        onRetry: je
      } = ee;
      const {
        t: le
      } = (0, Ye.F)();
      return (0, ie.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, ie.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: Qe
        }), (0, ie.jsx)(oe.i, {
          className: "SeasonPassScreenRetry",
          onClick: je,
          children: le("seasonPass:retry")
        })]
      })
    }
    var rA = je(6325);

    function oA(ee) {
      let {
        seasonId: Qe,
        config: je,
        accruing: le
      } = ee;
      const {
        t: Me
      } = (0, Ye.F)(), {
        state: ae,
        retry: Re
      } = (0, rA.e)(Qe, !0), ne = (0, me.c)().userContext.getOwnedCosmeticPacks(), re = "loaded" === ae.status ? {
        superGems: ae.leaderboard.own.superGems,
        unlocked: (0, Oi.d)(je.tiers, ae.leaderboard.own.superGems, ne),
        topPacksOwned: je.topPacks.map((ee => {
          let {
            pack: Qe
          } = ee;
          return ne.includes(Qe)
        }))
      } : null;
      return (0, ie.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, ie.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === ae.status && (0, ie.jsxs)(ie.Fragment, {
            children: [(0, ie.jsx)(nA, {
              config: je,
              own: null,
              accruing: le
            }), (0, ie.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, ie.jsx)(ge.d, {})
            })]
          }), "error" === ae.status && (0, ie.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, ie.jsx)(YA, {
              message: Me("seasonPass:errorLoadGifting"),
              onRetry: Re
            })
          }), "loaded" === ae.status && null !== re && (0, ie.jsxs)(ie.Fragment, {
            children: [(0, ie.jsx)(nA, {
              config: je,
              own: re,
              accruing: le
            }), (0, ie.jsx)(aA, {
              leaderboard: ae.leaderboard,
              config: je
            })]
          })]
        }), (0, ie.jsx)(eA, {
          config: je,
          own: re,
          accruing: le
        })]
      })
    }

    function KA(ee) {
      let {
        show: Qe
      } = ee;
      return Qe ? (0, ie.jsx)(iA, {}) : null
    }

    function iA() {
      const {
        t: ee
      } = (0, Ye.F)(), Qe = (0, uK.e)();
      (0, le.useEffect)((() => Bi), []);
      const [je, Me] = (0, VK.f)((ee => {
        (0, dQ.reportAnalyticsClick)({
          id: "season_pass.open",
          value: ee
        })
      })), {
        userContext: ae
      } = (0, me.c)(), Re = "loaded" === Qe.status ? Qe.view : "noSeason" === Qe.status ? null : function(ee) {
        var Qe;
        let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const le = (0, fR.i)(je);
        if (null === le) return null;
        if ((null === (Qe = DK) || void 0 === Qe ? void 0 : Qe.config) !== le || DK.state.hasHyperRank !== ee) {
          const Qe = {
            seasonId: le.seasonId,
            seasonNumber: le.seasonNumber,
            xp: 0,
            endsInMs: le.endsAtMs - je,
            claimEndsInMs: le.endsAtMs + le.claimGraceMs - je,
            hasHyperRank: ee,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          DK = {
            ...(0, ZK.d)(le, Qe, je),
            claimable: [],
            placeholder: !0
          }
        }
        return DK
      }(ae.getPlayerRanks().includes("hyper"));
      return (0, ie.jsxs)("div", {
        className: "SeasonPassScreen",
        children: [null === Re && "loading" === Qe.status && (0, ie.jsx)(ge.d, {}), null === Re && "error" === Qe.status && (0, ie.jsx)(AA, {}), "noSeason" === Qe.status && (0, ie.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, ie.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, Po.h)(ee)
          })
        }), null !== Re && (0, ie.jsx)(fA, {
          view: Re,
          claimingKeys: "loaded" === Qe.status ? Qe.claimingKeys : wA,
          loadFailed: "error" === Qe.status,
          tab: je,
          onTabChange: Me
        })]
      })
    }

    function AA() {
      const {
        t: ee
      } = (0, Ye.F)();
      return (0, ie.jsx)(YA, {
        message: ee("seasonPass:errorLoad"),
        onRetry: () => {
          uK.d.retry()
        }
      })
    }
    const wA = new Set;

    function fA(ee) {
      let {
        view: Qe,
        claimingKeys: je,
        loadFailed: le,
        tab: Me,
        onTabChange: ae
      } = ee;
      const ne = Qe.config.gifting,
        Ye = null !== ne && "gifting" === Me,
        re = Qe.config.tiers.filter((ee => "needsHyper" === Qe.tileState({
          tier: ee.tier,
          track: "hyper"
        }))).length,
        oe = je.size > 0;
      return (0, ie.jsxs)("div", {
        className: Re()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: Ye,
          SeasonPassScreenPlaceholder: Qe.placeholder
        }),
        children: [(0, ie.jsx)(Mi, {
          view: Qe,
          claiming: oe,
          tabs: null !== ne ? {
            value: Me,
            onChange: ae
          } : null
        }), Ye && (0, ie.jsx)(oA, {
          seasonId: Qe.state.seasonId,
          config: ne,
          accruing: (0, ZK.o)(Qe)
        }, Qe.state.seasonId), !Ye && le && (0, ie.jsx)(AA, {}), !Ye && !le && (0, ie.jsxs)(ie.Fragment, {
          children: [(0, ie.jsx)(yi, {
            view: Qe,
            claimingKeys: je,
            hyperWaitingCount: re,
            onClaim: NA
          }), (0, ie.jsxs)("div", {
            className: "SeasonPassScreenActions",
            children: [(0, ie.jsx)(li, {
              count: Qe.claimable.length,
              claiming: oe
            }), (0, ie.jsx)(vi, {
              waitingCount: re,
              hasHyperRank: Qe.state.hasHyperRank,
              accruing: (0, ZK.o)(Qe)
            })]
          })]
        })]
      })
    }

    function NA(ee) {
      uK.d.claim(ee).catch((ee => {
        console.error("Failed to claim season pass reward", ee)
      }))
    }
    var PA = je(3764),
      mA = je(6705);
    var pA = je(5159),
      cA = je(37240);
    const vA = (0, je(4067).d)() ? {
        Label: (0, le.lazy)((() => Promise.all([je.e(284), je.e(346), je.e(283), je.e(291), je.e(347), je.e(345)]).then((() => je(45327))).then((ee => ({
          default: ee.AchievementsTabLabel
        }))))),
        Shown: (0, le.lazy)((() => Promise.all([je.e(284), je.e(346), je.e(283), je.e(291), je.e(347), je.e(345)]).then((() => je(45327))).then((ee => ({
          default: ee.AchievementsTabShown
        }))))),
        Body: (0, le.lazy)((() => Promise.all([je.e(284), je.e(346), je.e(283), je.e(291), je.e(347), je.e(345)]).then((() => je(45327)))))
      } : null,
      SA = ee => {
        let {
          action: Qe,
          padAction: je
        } = ee;
        const {
          isTouchScreen: le
        } = (0, Be.n)(["isTouchScreen"]), Me = (0, hM.v)();
        return le && !Me ? null : (0, ie.jsx)(fM.b, {
          className: "EverythingMenuTabKey",
          noaAction: Qe,
          padHidesKey: !0,
          padMenuShortcut: je
        })
      },
      hA = (0, le.memo)((function() {
        const {
          t: ee
        } = (0, Ye.F)(), {
          gameState: Qe,
          openEverythingMenuName: je,
          crosshairGameView: ae,
          everythingMenuOverLoadingScreen: ne
        } = (0, Be.n)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: re
        } = (0, me.c)(), Ke = (0, fR.i)(Date.now()), Ae = (0, YQ.usePurchasesAllowed)(), we = (0, qQ.J)(), {
          view: fe
        } = (0, Lj.r)(), Ne = "dot" === we || null === we && "ready" === (null === fe || void 0 === fe ? void 0 : fe.kind), Pe = (ee, Qe) => (0, ie.jsx)(SA, {
          action: ee,
          padAction: Qe
        }), [pe, ce] = (0, le.useState)(null), [Se, he] = (0, le.useState)(null), Ge = (0, le.useRef)(null), Fe = (0, le.useRef)(null);
        (0, le.useEffect)((() => {
          var ee;
          const Qe = null === (ee = Fe.current) || void 0 === ee ? void 0 : ee.querySelector(".EverythingMenuTabActive");
          null === Qe || void 0 === Qe || Qe.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [je]);
        const ge = {
            ..."inGame" === Qe ? {} : (0, oe.gb)({
              focusOnClick: !1
            }),
            ...hR.g
          },
          te = ee => {
            const Qe = (0, GR.g)((Qe => {
              (0, oe.fb)(Qe.currentTarget), Be.d.set({
                openEverythingMenuName: ee
              })
            }), "pointerup");
            return {
              ...ge,
              onPointerDown: ee => {
                ge.onPointerDown(ee), Qe.onPointerDown(ee)
              },
              onPointerUp: ee => {
                ge.onPointerUp(ee), Qe.onPointerUp(ee)
              },
              onClick: Qe.onClick
            }
          },
          ze = vA && (0, ie.jsx)("div", {
            ...te(ZQ.A),
            "data-pad-tab": !0,
            "data-pad-selected": je === ZQ.A ? "true" : void 0,
            className: Re()("EverythingMenuTab EverythingMenuTabAchievements", {
              EverythingMenuTabActive: je === ZQ.A
            }),
            children: (0, ie.jsx)(le.Suspense, {
              fallback: null,
              children: (0, ie.jsx)(vA.Label, {})
            })
          }),
          Le = null !== je;
        (0, le.useEffect)((() => {
          je === ZQ.r.CUSTOMISATION ? (0, dQ.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, PA.d)()
          }) : null === je && Be.d.get("everythingMenuOverLoadingScreen") && Be.d.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [je]);
        const Te = je !== ZQ.r.COSMETIC_SHOP && !ae,
          qe = je === ZQ.r.SHOP;
        async function Je() {
          await async function() {
            if (!pe) return;
            await pe(), ce(null)
          }(), Be.d.set({
            openEverythingMenuName: null
          })
        }
        const We = (0, le.useRef)(null),
          Ce = (0, le.useCallback)((() => null !== We.current && (0, tK.f)(We.current)), []);

        function ye() {
          Ce() || Je()
        }(0, le.useEffect)((() => (0, tr.P)(Ce)), [Ce]);
        const Ie = (0, le.useMemo)((() => "inGame" === Qe ? {
            text: ee("settingsMenu:exitGame"),
            onClick: () => {
              (0, gK.c)()
            }
          } : (0, Ue.isDiscordClient)() ? {
            text: ee("settingsMenu:exitGame"),
            onClick: () => {
              uQ.bloxdSdkManager.discordActivity().then((ee => {
                ee.exit("User exited the game")
              }))
            }
          } : null), [Qe, ee]),
          He = Le && !ae,
          se = "inGame" !== Qe,
          be = He && se,
          de = se || je === ZQ.A;
        (0, le.useLayoutEffect)((() => {
          if (be) return Be.d.set({
            menuCoversPage: !0
          }), () => {
            Be.d.set({
              menuCoversPage: !1
            })
          }
        }), [be]);
        const ke = (0, le.useRef)(null);
        ! function(ee, Qe) {
          (0, le.useEffect)((() => {
            var je;
            const le = (0, mA.f)();
            if (!Qe || null === le || !(0, mA.b)({
                site: Ue.siteUsed,
                isMobileApp: (0, ve.isMobileApp)(),
                isTouchScreen: Be.d.get("isTouchScreen")
              })) return;
            const Me = null === (je = ee.current) || void 0 === je ? void 0 : je.querySelector(".EverythingMenuBackButton");
            return Me ? le(Me) : void 0
          }), [ee, Qe])
        }(ke, He && !(0, tr.k)(je) && "inGame" === Qe);
        const Oe = (0, ie.jsx)("div", {
          className: Re()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== Se
          }),
          onClick: ye,
          children: (0, ie.jsx)(oe.p, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, ie.jsx)(FR.e, {
          showing: Le,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: qe,
          doGameplayStartStopOnShow: "inGame" === Qe,
          children: (0, ie.jsx)(tR.d, {
            className: Re()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: ne
            }),
            show: He,
            children: (0, ie.jsx)(gR.d, {
              close: ye,
              togglePointerLock: !1,
              closeClassnameList: null !== Se ? Yr : void 0,
              closeOnPressBackground: or,
              children: (0, ie.jsxs)("div", {
                className: "EverythingMenu",
                ref: ke,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": de ? "1" : "0.85"
                },
                children: [!(0, tr.k)(je) && (0, ie.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, ie.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [Ie && (0, ie.jsx)(oe.e, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: () => {
                        Ie.onClick()
                      },
                      children: Ie.text
                    }), Le && Ae && (0, ie.jsx)("div", {
                      ...ge,
                      className: "EverythingMenuWallet",
                      title: ee("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, qQ.q)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, ie.jsx)(FK.h, {})
                    })]
                  }), (0, ie.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: Fe,
                    "data-pad-tabs": "1",
                    children: [(0, ie.jsxs)("div", {
                      ...te(ZQ.r.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": je === ZQ.r.SETTINGS ? "true" : void 0,
                      className: Re()("EverythingMenuTab", {
                        EverythingMenuTabActive: je === ZQ.r.SETTINGS
                      }),
                      children: [ee("general:settings"), Pe("OpenSettings", "pause")]
                    }), (0, ie.jsxs)("div", {
                      ...te(ZQ.r.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": je === ZQ.r.CUSTOMISATION ? "true" : void 0,
                      className: Re()("EverythingMenuTab", {
                        EverythingMenuTabActive: je === ZQ.r.CUSTOMISATION
                      }),
                      children: [ee("general:player"), Pe("OpenCharacterCustomization")]
                    }), ve.featureFlags.useSocialFeatures && (0, ie.jsxs)("div", {
                      ...te(ZQ.r.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": je === ZQ.r.SOCIAL ? "true" : void 0,
                      className: Re()("EverythingMenuTab", {
                        EverythingMenuTabActive: je === ZQ.r.SOCIAL
                      }),
                      ...(0, dQ.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, je === ZQ.r.SOCIAL),
                      children: [ee("socialBar:social"), (0, ie.jsx)(EK.c, {})]
                    }), Ke && (0, ie.jsx)("div", {
                      ...te(ZQ.r.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": je === ZQ.r.SEASON_PASS ? "true" : void 0,
                      className: Re()("EverythingMenuTab", {
                        EverythingMenuTabActive: je === ZQ.r.SEASON_PASS
                      }),
                      children: (0, Po.J)(ee, Ke.seasonId)
                    }), ze && vA && (0, ie.jsx)(le.Suspense, {
                      fallback: ze,
                      children: (0, ie.jsx)(vA.Shown, {
                        children: ze
                      })
                    }), (0, Lj.m)(fe) && (0, ie.jsxs)("div", {
                      ...te(ZQ.r.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": je === ZQ.r.COSMETIC_SHOP ? "true" : void 0,
                      className: Re()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: je === ZQ.r.COSMETIC_SHOP
                      }),
                      children: [(0, ie.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: ee("store:title")
                      }), "new" === we && (0, ie.jsx)(mo, {}), Ne && (0, ie.jsx)("span", {
                        className: "EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === Qe && (0, ie.jsxs)("div", {
                      ...te(ZQ.r.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": je === ZQ.r.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: Re()("EverythingMenuTab", {
                        EverythingMenuTabActive: je === ZQ.r.LOBBY_LEADERBOARD
                      }),
                      children: [ee("general:lobby"), Pe("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, ie.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: Oe
                  })]
                }), (0, tr.k)(je) && null === Se && Oe, (0, tr.k)(je) && null !== Se && (0, Me.createPortal)(Oe, Se), (0, ie.jsxs)("div", {
                  ref: We,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  children: [(0, ie.jsx)(AR, {
                    show: je === ZQ.r.SETTINGS,
                    setBeforeResumeCallback: ce
                  }), (0, ie.jsx)(cR, {
                    show: je === ZQ.r.CUSTOMISATION
                  }), (0, ie.jsx)(JY.Provider, {
                    value: he,
                    children: (0, ie.jsx)(le.Suspense, {
                      fallback: null,
                      children: (0, ie.jsx)(vr, {
                        show: je === ZQ.r.SHOP
                      })
                    })
                  }), (0, ie.jsx)(Tr, {
                    show: je === ZQ.r.LOBBY_LEADERBOARD
                  }), Ae && (0, ie.jsx)(GK, {
                    show: je === ZQ.r.COSMETIC_SHOP
                  }), !Ae && (0, ie.jsx)(iK, {
                    show: je === ZQ.r.COSMETIC_SHOP
                  }), (0, ie.jsx)(XK, {
                    show: je === ZQ.r.SOCIAL
                  }), (0, ie.jsx)(KA, {
                    show: je === ZQ.r.SEASON_PASS
                  }), vA && je === ZQ.A && (0, ie.jsx)(le.Suspense, {
                    fallback: null,
                    children: (0, ie.jsx)(vA.Body, {})
                  })]
                }), (0, ie.jsx)(le.Suspense, {
                  fallback: null,
                  children: (0, ie.jsx)(cA.f, {})
                }), !(0, ve.isMobileApp)() && (0, pA.k)() && (0, BR.h)(re.getPlayerRanks()) && (0, ie.jsx)(tR.d, {
                  ref: Ge,
                  className: Re()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: qe
                  }),
                  show: Te,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, ie.jsx)(BK.c, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: Ge
                    },
                    showing: Le && Te,
                    verticalAlign: "center",
                    horizontalAlign: qe ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  37198: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => we,
      d: () => Ne
    });
    je(37206);
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(1412),
      ne = je(1768),
      Ye = je(4182),
      re = je(1676),
      oe = je(3838),
      Ke = je(4483),
      ie = je(2848),
      Ae = je(1515);

    function we(ee) {
      let {
        endsAt: Qe,
        className: je,
        children: le
      } = ee;
      return (0, Ae.jsxs)("span", {
        className: ae()("NewPlayerDealClock", je),
        children: [(0, Ae.jsx)(re.e, {
          name: "hourglass"
        }), (0, Ae.jsx)(Ye.g, {
          toTime: Qe
        }), le]
      })
    }

    function fe(ee) {
      let {
        offered: Qe,
        needsLogin: je,
        busy: le,
        highlight: Me,
        lit: Ye,
        onBuy: re
      } = ee;
      const {
        t: we
      } = (0, Re.F)(), {
        pack: fe
      } = Qe, Ne = (0, Ke.g)(Qe.package);
      return (0, Ae.jsxs)("div", {
        className: ae()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Me
        }),
        children: [(0, Ae.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [Ye && (0, Ae.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, Ae.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, Ae.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Ae.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Ae.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, Ae.jsx)("img", {
            src: ie.b[Qe.tier],
            alt: "",
            draggable: !1
          }), (0, Ae.jsx)("span", {
            className: "NewPlayerDealTag",
            children: we("newPlayerDeal:tag")
          })]
        }), (0, Ae.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, Ae.jsx)(oe.e, {
            className: "NewPlayerDealPackAmount",
            amount: fe.gems
          }), (0, Ae.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: we("newPlayerDeal:split", {
              usual: fe.usualGems.toLocaleString(),
              bonus: (fe.gems - fe.usualGems).toLocaleString()
            })
          })]
        }), (0, Ae.jsx)(ne.t, {
          className: "NewPlayerDealBuy",
          loading: le,
          onClick: re,
          ariaLabel: we("newPlayerDeal:buyLabel", {
            amount: fe.gems.toLocaleString(),
            price: Ne
          }),
          children: we(je ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: Ne
          })
        })]
      })
    }

    function Ne(ee) {
      let {
        view: Qe,
        needsLogin: je,
        busy: Me,
        highlight: ne,
        lit: Ye = !1,
        limitBelow: re = !0,
        onBuy: oe
      } = ee;
      const {
        t: Ke
      } = (0, Re.F)();
      return (0, Ae.jsxs)("div", {
        className: ae()("NewPlayerDealPacks", Qe.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [Qe.packs.map(((ee, Qe) => (0, Ae.jsxs)(le.Fragment, {
          children: [Qe > 0 && (0, Ae.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, Ae.jsx)("i", {})
          }), (0, Ae.jsx)(fe, {
            offered: ee,
            needsLogin: je,
            busy: Me,
            highlight: ne === ee.pack.packageId,
            lit: Ye,
            onBuy: () => {
              oe(ee)
            }
          })]
        }, ee.pack.packageId))), re && (0, Ae.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, Ae.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: Ke("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  37209: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Se,
      g: () => Ge
    });
    je(37206);
    var le = je(4278),
      Me = je(1815),
      ae = je(4263),
      Re = je(4306),
      ne = je(4329),
      Ye = je(4296),
      re = je(1412),
      oe = je(1638),
      Ke = je(1333),
      ie = je(1768),
      Ae = je(1676),
      we = je(3838),
      fe = je(4205),
      Ne = je(4156),
      Pe = je(4165),
      me = je(4170),
      pe = je(1515);
    const ce = new ne.d(Ye.getBillingClient, Ye.addPurchaseRecordListener);

    function ve(ee, Qe) {
      null !== ee && (0, Ne.q)(ee) || ((0, Me.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${Qe.pack.packageId}`
      }), null !== ee && (0, Ne.y)(ee), Se(Qe.pack.gems))
    }

    function Se(ee) {
      oe.NotificationProvider.showCustomPopup({
        body: Qe => (0, pe.jsx)(he, {
          gems: ee,
          close: Qe
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function he(ee) {
      let {
        gems: Qe,
        close: je
      } = ee;
      const {
        t: le
      } = (0, re.F)();
      return (0, pe.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, pe.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, pe.jsx)(Ae.e, {
            name: "circle-check"
          }), (0, pe.jsx)(we.e, {
            amount: Qe
          }), (0, pe.jsx)("span", {
            children: le("newPlayerDeal:added")
          })]
        }), (0, pe.jsx)(ie.t, {
          className: "NewPlayerDealAddedOk",
          onClick: je,
          children: le("general:ok")
        })]
      })
    }

    function Ge(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: je
      } = (0, Ke.c)(), Me = (ee, je) => {
        Qe(), (0, ae.d)(ee, je, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: ne,
        notice: re,
        buy: oe
      } = (0, Re.e)(Me), ie = (0, Ye.usePageBillingEligible)(je), Ae = (0, Pe.j)(), we = null === Ae ? !ie : Ae.guest && !je.isLoggedIn();
      return {
        purchaseUnderWay: ne,
        notice: re,
        needsLogin: we,
        buyPack: function(Qe, ae) {
          (0, Ne.D)("new_player_deal.buy", (0, me.b)(Qe.arm, ee, ae.pack.packageId)), null === Ae ? oe(function(ee) {
            return {
              sku: ee.pack.packageId,
              tier: ee.tier,
              amount: ee.pack.gems,
              bonusPercent: 0,
              package: ee.package
            }
          }(ae), null, "newPlayerDeal", {
            followPending: !1
          }).then((ee => {
            ! function(ee, Qe, je) {
              const Me = (0, Ne.c)(Qe);
              switch (ee.kind) {
                case "completed":
                  ve(Me, je);
                  break;
                case "pending":
                case "blocked":
                  ce.followForPage(ee.intentId, (() => {
                    fe.premiumCurrencyWalletStore.refresh(), ve(Me, je)
                  }));
                  break;
                case "unknownPackage":
                  (0, Ne.L)(Qe, null);
                  break;
                case "failed":
                  ee.errorKey === le.e.newPlayerDealUnavailable && (0, Ne.L)(Qe, null)
              }
            }(ee, je, ae)
          })) : we ? Me(ae.pack.packageId, null) : ve((0, Ne.c)(je), ae)
        }
      }
    }
  },
  37120: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ke
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(1815),
      Re = je(1813),
      ne = je(2540),
      Ye = je(2320),
      re = je(1515);

    function oe(ee) {
      return Array.isArray(ee) ? ee.map((ee => "object" === typeof ee && "style" in ee && ee.style ? {
        ...ee,
        style: {
          ...ee.style,
          colour: void 0,
          color: void 0
        }
      } : ee)) : ee
    }

    function Ke(ee) {
      var Qe, je;
      let {
        title: le,
        buttonText: Ke,
        onClick: ie,
        analyticsClick: Ae,
        touchPressOn: we,
        compact: fe = !1
      } = ee;
      return (0, re.jsxs)("div", {
        className: Me()("ShopHyperOffer", {
          Compact: fe
        }),
        "data-pad-focusable": !0,
        ...(0, ae.getAnalyticsClickAttributes)(Ae),
        ...we ? (0, Re.g)(ie, we) : {
          onClick: ie
        },
        children: [(0, re.jsx)(ne.c, {
          className: "ShopHyperOfferLogo"
        }), (0, re.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, re.jsx)(Ye.e, {
            text: null !== (Qe = oe(le)) && void 0 !== Qe ? Qe : ""
          })
        }), !fe && void 0 !== Ke && (0, re.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, re.jsx)(Ye.e, {
            text: null !== (je = oe(Ke)) && void 0 !== je ? je : ""
          })
        })]
      })
    }
  },
  36973: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ne
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(6274),
      Re = je(1412),
      ne = je(1676),
      Ye = je(1768),
      re = je(1837),
      oe = je(1638),
      Ke = je(4034),
      ie = je(1515);
    const Ae = {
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

    function we(ee) {
      let {
        platform: Qe
      } = ee;
      const je = "youtube" === Qe;
      return (0, ie.jsxs)("span", {
        className: Me()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: je
        }),
        children: [je && (0, ie.jsx)(Ke.c, {
          variant: "white"
        }), !je && (0, ie.jsx)(ne.e, {
          name: Ae[Qe].icon,
          kit: "brands"
        })]
      })
    }

    function fe(ee) {
      let {
        platform: Qe,
        link: je,
        editable: le,
        userContext: Me,
        onLinksUpdated: Ke
      } = ee;
      const {
        t: fe
      } = (0, Re.F)(), Ne = Ae[Qe];
      if (!je && !le) return null;

      function Pe() {
        var ee;
        if (!Me || !Ke) return;
        oe.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Ne.name
            }
          },
          prefixText: ae.s[Qe],
          placeholderText: "playBloxd",
          initialValue: null !== (ee = null === je || void 0 === je ? void 0 : je.handle) && void 0 !== ee ? ee : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: je ? "general:remove" : void 0
        }).getResult().then((async ee => {
          if ("notificationTornDown" !== ee && null !== ee) try {
            "submit" === ee.type ? await re.b.setSocialLink(Me, Qe, ee.value) : await re.b.clearSocialLink(Me, Qe), Ke()
          } catch (je) {
            console.error("Failed to update social link", je), oe.NotificationProvider.showAlertPopup({
              title: je.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (je) {
        const ee = `@${je.handle}`;
        return (0, ie.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: Ne.color
          },
          href: je.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, ie.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, ie.jsx)(we, {
              platform: Qe
            }), (0, ie.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, ie.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: ee
              })
            })]
          }), le && (0, ie.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Ye.gb)({
              stopPropagation: !0
            }),
            onClick: ee => {
              ee.stopPropagation(), ee.preventDefault(), Pe()
            },
            children: (0, ie.jsx)(ne.e, {
              name: "pen-to-square"
            })
          }), !le && (0, ie.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, ie.jsx)(ne.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, ie.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: Ne.color
        },
        ...(0, Ye.gb)(),
        onClick: () => {
          Pe()
        },
        children: [(0, ie.jsx)(we, {
          platform: Qe
        }), (0, ie.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, ie.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Ne.name
          }), (0, ie.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: fe("homePage:profileSocialLinkAdd")
          })]
        }), (0, ie.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, ie.jsx)(ne.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Ne(ee) {
      let {
        socialLinks: Qe,
        editable: je = !1,
        userContext: le,
        onLinksUpdated: Me
      } = ee;
      if (!je && 0 === Qe.length) return null;
      const Re = new Map(Qe.map((ee => [ee.platform, ee]))),
        ne = je ? ae.q : Qe.map((ee => ee.platform));
      return (0, ie.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, ie.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: ne.map((ee => (0, ie.jsx)(fe, {
            platform: ee,
            link: Re.get(ee),
            editable: je,
            userContext: le,
            onLinksUpdated: Me
          }, ee)))
        })
      })
    }
  },
  37153: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(1515);

    function Re(ee) {
      let {
        owned: Qe,
        total: je
      } = ee;
      return je <= 1 ? null : (0, ae.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: je
        }, ((ee, je) => (0, ae.jsx)("span", {
          className: Me()("TierPip", {
            Filled: je < Qe
          })
        }, je)))
      })
    }
  },
  37190: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae
    });
    var le = je(69),
      Me = je(5582);

    function ae() {
      const [ee, Qe] = (0, le.useState)(!1);
      return (0, le.useLayoutEffect)((() => {
        let ee = !0;
        return (0, Me.f)().then((() => {
          ee && Qe(!0)
        })), () => {
          ee = !1
        }
      }), []), ee
    }
  },
  37220: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re
    });
    var le = je(2379),
      Me = je(1837);
    const ae = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(ee, Qe) {
        ee !== this.userContext && this.sendHeld(), this.userContext = ee;
        for (const [le, Me] of Qe) this.pending.set(le, Me);
        if (null !== this.timer) return;
        const je = this.lastSentAt + 1100 - Date.now();
        je <= 0 ? this.send(ee) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), je), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ee) {
        const Qe = Array.from(this.pending, (ee => {
          let [Qe, je] = ee;
          return {
            Ul: Qe,
            ql: je
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), Me.b.updateCosmetics(ee, Qe).catch((ee => {
          console.error("Failed to update cosmetics", ee)
        }))
      }
    };

    function Re(ee, Qe) {
      for (const [je, le] of Qe) ee.setPlayerCosmetics(je, le);
      if (null === le.gameBridge.latest("connectedGame").websocketUrl) ae.save(ee, Qe);
      else
        for (const [je, Me] of Qe) le.gameBridge.send("updateMyCosmetic", {
          Ul: je,
          ql: Me
        })
    }
  },
  37047: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => fe,
      h: () => we
    });
    je(37051);
    var le = je(1315),
      Me = je.n(le),
      ae = je(69),
      Re = je(37041);

    function ne(ee, Qe) {
      return Math.max(1, Math.round(ee * Qe))
    }

    function Ye(ee, Qe) {
      const je = Qe * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        le = function(ee, Qe) {
          if (ee.lines) return ne(ee.lineThickness, Qe) % 2;
          if (ee.dot) return ne(ee.dotSize, Qe) % 2;
          return re(ee, Qe) % 2
        }(ee, Qe),
        Me = oe(ee.lineThickness * je, le),
        ae = ne(ee.lineLength, je),
        Re = Math.round(ee.gap * je),
        Ye = ee.outline > 0 ? ne(ee.outline, je) : 0,
        ie = [];
      if (ee.lines && (ie.push({
          x: Me + Re,
          y: 0,
          w: ae,
          h: Me,
          arm: "right"
        }), ie.push({
          x: -Re - ae,
          y: 0,
          w: ae,
          h: Me,
          arm: "left"
        }), ie.push({
          x: 0,
          y: Me + Re,
          w: Me,
          h: ae,
          arm: "down"
        }), ee.tStyle || ie.push({
          x: 0,
          y: -Re - ae,
          w: Me,
          h: ae,
          arm: "up"
        }), 0 === Re && ie.push({
          x: 0,
          y: 0,
          w: Me,
          h: Me
        })), ee.dot) {
        const Qe = oe(ee.dotSize * je, le),
          ae = ee.lines && 0 === Re && ee.dotSize > ee.lineThickness ? Math.max(Qe, Me + 2) : Qe,
          ne = (Me - ae) / 2;
        ie.push({
          x: ne,
          y: ne,
          w: ae,
          h: ae
        })
      }
      const Ae = ie.map((ee => ({
        ...ee,
        x: ee.x - Ye,
        y: ee.y - Ye,
        w: ee.w + 2 * Ye,
        h: ee.h + 2 * Ye
      })));
      let we = null,
        fe = null;
      if (ee.circle) {
        const Qe = ne(ee.circleThickness, je),
          ae = function(ee, Qe) {
            return ee + (ee % 2 === Qe ? 0 : 1)
          }(re(ee, je), le),
          Re = (Me - ae) / 2;
        we = Ke(Re, ae, Qe), Ye > 0 && (fe = Ke(Re - Ye, ae + 2 * Ye, Qe + 2 * Ye))
      }
      return {
        cell: Me,
        fills: ie,
        outlines: Ye > 0 ? Ae : [],
        ring: we,
        ringOutline: fe
      }
    }

    function re(ee, Qe) {
      return Math.round(ee.circleRadius * Qe * 2 + ne(ee.circleThickness, Qe))
    }

    function oe(ee, Qe) {
      return Math.max(2 - Qe, 2 * Math.round((ee - Qe) / 2) + Qe)
    }

    function Ke(ee, Qe, je) {
      const le = 2 * je >= Qe - 1;
      return {
        x: ee,
        y: ee,
        size: Qe,
        border: Math.min(je, Math.floor(Qe / 2)),
        filled: le
      }
    }
    var ie = je(1515);
    const Ae = 1.4;

    function we(ee, Qe) {
      return ee && Qe ? `scale(${Ae})` : "scale(1)"
    }

    function fe(ee) {
      return "classic" === ee.settings.style ? (0, ie.jsx)(me, {
        ...ee
      }) : (0, ie.jsx)(Fe, {
        ...ee
      })
    }
    const Ne = .125;

    function Pe(ee, Qe) {
      const je = {};
      if (ee.color !== Re.g.color && (je.color = (0, Re.m)(ee.color)), ee.opacity !== Re.g.opacity && (je.opacity = ee.opacity / 100), ee.outline !== Re.g.outline || ee.outlineColor !== Re.g.outlineColor) {
        const Qe = ee.outline,
          le = (0, Re.m)(ee.outlineColor);
        je.textShadow = Qe > 0 ? `-${Qe}px 0 ${le}, 0 ${Qe}px ${le}, ${Qe}px 0 ${le}, 0 -${Qe}px ${le}` : "none"
      }
      if (ee.size !== Re.g.size) {
        const le = ee.size / 100;
        je.fontSize = Qe ? `calc(max(1.3rem, 18px) * ${le})` : `calc(1.3rem * ${le})`, je.marginTop = `-${Ne}em`, je.transformOrigin = `50% calc(50% + ${Ne}em)`
      }
      return je
    }

    function me(ee) {
      let {
        settings: Qe,
        touch: je,
        inPreview: le,
        inEditor: ae,
        pressed: Re = !1,
        pressRef: ne
      } = ee;
      return (0, ie.jsx)("div", {
        className: Me()("Crosshair", {
          Touch: je,
          CrosshairInPreview: le,
          CrosshairInEditor: ae || le
        }),
        ref: ne,
        style: {
          transform: we(Re, Qe.growOnClick),
          ...Pe(Qe, je)
        },
        children: "+"
      })
    }

    function pe(ee, Qe) {
      return ee / Qe + "px"
    }

    function ce(ee, Qe, je, le) {
      return {
        ...he(ee, Qe, je),
        width: pe(ee.w, je),
        height: pe(ee.h, je),
        background: le
      }
    }

    function ve(ee, Qe, je) {
      return {
        left: pe(ee.x, Qe),
        top: pe(ee.y, Qe),
        width: pe(ee.size, Qe),
        height: pe(ee.size, Qe),
        borderWidth: pe(ee.border, Qe),
        borderColor: je,
        background: ee.filled ? je : void 0
      }
    }
    const Se = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function he(ee, Qe, je) {
      const [le, Me] = ee.arm ? Se[ee.arm] : [0, 0], ae = Math.round(Qe * je);
      return {
        left: pe(ee.x + le * ae, je),
        top: pe(ee.y + Me * ae, je)
      }
    }

    function Ge(ee) {
      return ee.arm ? {
        "data-arm": ee.arm,
        "data-x": ee.x,
        "data-y": ee.y
      } : {}
    }

    function Fe(ee) {
      let {
        settings: Qe,
        inPreview: je,
        inEditor: le,
        pressed: ne = !1,
        spread: re,
        spreadRef: oe
      } = ee;
      const Ke = (0, ae.useRef)(null),
        {
          box: we,
          dpr: fe
        } = function(ee) {
          const [Qe, je] = (0, ae.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, ae.useLayoutEffect)((() => {
            const Qe = ee.current;
            if (!Qe) return;
            const le = () => {
              const ee = Qe.getBoundingClientRect(),
                le = window.devicePixelRatio || 1;
              je((Qe => Qe.dpr === le && Qe.box.left === ee.left && Qe.box.top === ee.top && Qe.box.width === ee.width && Qe.box.height === ee.height ? Qe : {
                box: {
                  left: ee.left,
                  top: ee.top,
                  width: ee.width,
                  height: ee.height
                },
                dpr: le
              }))
            };
            le();
            const Me = new ResizeObserver(le);
            return Me.observe(Qe), window.addEventListener("resize", le), window.addEventListener("scroll", le, !0), () => {
              Me.disconnect(), window.removeEventListener("resize", le), window.removeEventListener("scroll", le, !0)
            }
          }), [ee]), Qe
        }(Ke),
        Ne = (0, ae.useRef)(fe);
      Ne.current = fe;
      const Pe = Ye(Qe, fe, ne && Qe.growOnClick ? Ae : 1),
        me = function(ee, Qe, je) {
          const le = Math.round((ee.left + ee.width / 2) * je - Qe / 2),
            Me = Math.round((ee.top + ee.height / 2) * je - Qe / 2);
          return {
            x: le / je - ee.left,
            y: Me / je - ee.top
          }
        }(we, Pe.cell, fe),
        pe = (0, Re.m)(Qe.color),
        Se = (0, Re.m)(Qe.outlineColor),
        Fe = (0, ae.useRef)(0);
      (0, ae.useLayoutEffect)((() => {
        if (oe) return oe.current = ee => {
          var Qe;
          Fe.current = ee, null === (Qe = Ke.current) || void 0 === Qe || Qe.querySelectorAll("[data-arm]").forEach((Qe => {
            Object.assign(Qe.style, he(function(ee) {
              return {
                x: Number(ee.dataset.x),
                y: Number(ee.dataset.y),
                arm: ee.dataset.arm
              }
            }(Qe), ee, Ne.current))
          }))
        }, () => {
          oe.current = null
        }
      }), [oe]);
      const ge = null !== re && void 0 !== re ? re : Fe.current;
      return (0, ie.jsx)("div", {
        ref: Ke,
        className: Me()("CrosshairShapes", {
          CrosshairInPreview: je,
          CrosshairInEditor: le || je,
          CrosshairSpreads: void 0 !== oe
        }),
        children: (0, ie.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: me.x,
            top: me.y,
            opacity: Qe.opacity / 100
          },
          children: (0, ie.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [Pe.ringOutline && (0, ie.jsx)("div", {
              className: "CrosshairRing",
              style: ve(Pe.ringOutline, fe, Se)
            }), Pe.outlines.map(((ee, Qe) => (0, ie.jsx)("div", {
              className: "CrosshairPart",
              ...Ge(ee),
              style: ce(ee, ge, fe, Se)
            }, `o${Qe}`))), Pe.ring && (0, ie.jsx)("div", {
              className: "CrosshairRing",
              style: ve(Pe.ring, fe, pe)
            }), Pe.fills.map(((ee, Qe) => (0, ie.jsx)("div", {
              className: "CrosshairPart",
              ...Ge(ee),
              style: ce(ee, ge, fe, pe)
            }, `f${Qe}`)))]
          })
        })
      })
    }
  },
  37054: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => oe,
      h: () => Ne,
      l: () => fe
    });
    var le = je(37041);
    const Me = "XH1-",
      ae = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      Re = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      ne = ["color", "outlineColor"],
      Ye = 1 + 3 * ne.length + Re.length + 1,
      re = Math.ceil(8 * Ye / Math.log2(62)),
      oe = Me.length + re;

    function Ke(ee) {
      let Qe = 90;
      for (const je of ee) Qe = 31 * Qe + je & 255;
      return Qe
    }
    const ie = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      Ae = BigInt(ie.length);

    function we(ee, Qe) {
      let je = 0n;
      for (const Me of ee) {
        const ee = ie.indexOf(Me);
        if (ee < 0) return null;
        je = je * Ae + BigInt(ee)
      }
      if (je >> BigInt(8 * Qe) !== 0n) return null;
      const le = [];
      for (let Me = 0; Me < Qe; Me++) le.unshift(Number(0xffn & je)), je >>= 8n;
      return le
    }

    function fe(ee) {
      let Qe = "shapes" === ee.style ? 1 : 0;
      ae.forEach(((je, le) => {
        ee[je] && (Qe |= 1 << le + 1)
      }));
      const je = [Qe];
      for (const Me of ne) {
        const Qe = (0, le.k)(Me, ee[Me]);
        je.push(Qe >> 16 & 255, Qe >> 8 & 255, 255 & Qe)
      }
      for (const Me of Re) {
        const {
          min: Qe,
          step: ae
        } = le.e[Me];
        je.push(Math.round(((0, le.k)(Me, ee[Me]) - Qe) / ae))
      }
      return je.push(Ke(je)), Me + function(ee, Qe) {
        let je = 0n;
        for (const Me of ee) je = je << 8n | BigInt(Me);
        let le = "";
        for (let Me = 0; Me < Qe; Me++) le = ie[Number(je % Ae)] + le, je /= Ae;
        return le
      }(je, re)
    }

    function Ne(ee) {
      for (const Qe of ee.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${re}})`, "gi"))) {
        const ee = Pe(we(Qe[1], Ye));
        if (ee) return ee
      }
      return null
    }

    function Pe(ee) {
      if (!ee || ee.length !== Ye || Ke(ee.slice(0, -1)) !== ee[ee.length - 1]) return null;
      const Qe = ee[0],
        je = {
          ...le.g,
          style: 1 & Qe ? "shapes" : "classic"
        };
      ae.forEach(((ee, le) => {
        je[ee] = 0 !== (Qe & 1 << le + 1)
      }));
      let Me = 1;
      for (const le of ne) je[le] = ee[Me] << 16 | ee[Me + 1] << 8 | ee[Me + 2], Me += 3;
      for (const ae of Re) {
        const {
          min: Qe,
          step: Re
        } = le.e[ae];
        je[ae] = (0, le.k)(ae, Qe + ee[Me] * Re), Me++
      }
      return je
    }
  },
  37041: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le,
      g: () => Me,
      k: () => ae,
      m: () => re,
      p: () => Ye,
      q: () => oe,
      r: () => ne,
      v: () => Re
    });
    const le = {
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
      Me = Object.freeze({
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

    function ae(ee, Qe) {
      var je;
      const {
        min: ae,
        max: Re,
        step: ne
      } = le[ee];
      if (!Number.isFinite(Qe)) return Me[ee];
      const Ye = (null !== (je = String(ne).split(".")[1]) && void 0 !== je ? je : "").length,
        re = Number((Math.round(Qe / ne) * ne).toFixed(Ye));
      return Math.min(Re, Math.max(ae, re))
    }

    function Re(ee, Qe, je) {
      const le = "number" === typeof je ? ae(Qe, je) : je;
      return {
        ...ee,
        [Qe]: le
      }
    }

    function ne(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(Me).every((le => je.includes(le) || ee[le] === Qe[le]))
    }

    function Ye(ee) {
      return ne(ee, Me)
    }

    function re(ee) {
      return `#${ee.toString(16).padStart(6,"0")}`
    }

    function oe(ee) {
      const Qe = /^#?([0-9a-f]{6})$/i.exec(ee.trim());
      return Qe ? parseInt(Qe[1], 16) : null
    }
  },
  37056: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => oe,
      d: () => Ke,
      g: () => ie,
      i: () => Ae
    });
    var le = je(69),
      Me = je(42),
      ae = je(37054),
      Re = je(37041);
    const ne = "crosshairCode";
    let Ye = null;
    const re = new Set;

    function oe() {
      if (null === Ye) {
        var ee;
        const Qe = Me.i.getItem(ne);
        Ye = null !== (ee = "string" === typeof Qe ? (0, ae.h)(Qe) : null) && void 0 !== ee ? ee : Re.g
      }
      return Ye
    }

    function Ke(ee) {
      Ye = ee, (0, Re.p)(ee) ? Me.i.removeItem(ne) : Me.i.setItem(ne, (0, ae.l)(ee));
      for (const Qe of re) Qe()
    }

    function ie(ee) {
      return re.add(ee), () => {
        re.delete(ee)
      }
    }

    function Ae() {
      const [ee, Qe] = (0, le.useState)(oe);
      return (0, le.useEffect)((() => {
        const ee = () => {
          Qe(oe())
        };
        return ee(), ie(ee)
      }), []), ee
    }
  },
  37159: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me,
      h: () => Re,
      i: () => ae
    });
    var le = je(69);
    const Me = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(ee) {
        var Qe;
        return null !== (Qe = this.inFlight.get(ee)) && void 0 !== Qe ? Qe : 0
      }
      setInFlight(ee, Qe) {
        this.getInFlight(ee) !== Qe && (this.inFlight.set(ee, Qe), this.notify())
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      getLanding(ee) {
        var Qe, je;
        return null !== (Qe = null === (je = this.landings.get(ee)) || void 0 === je ? void 0 : je.at(-1)) && void 0 !== Qe ? Qe : null
      }
      hasLanding(ee, Qe) {
        var je, le;
        return null !== (je = null === (le = this.landings.get(ee)) || void 0 === le ? void 0 : le.includes(Qe)) && void 0 !== je && je
      }
      addLanding(ee, Qe) {
        var je;
        const le = null !== (je = this.landings.get(ee)) && void 0 !== je ? je : [];
        return this.landings.set(ee, [...le, Qe]), this.notify(), () => {
          this.landings.set(ee, this.landings.get(ee).filter((ee => ee !== Qe))), this.notify()
        }
      }
      notify() {
        for (const ee of this.listeners) ee()
      }
    };

    function ae(ee, Qe) {
      const [je, ae] = (0, le.useState)((() => Me.getInFlight(ee)));
      return (0, le.useLayoutEffect)((() => {
        const Qe = () => {
          ae(Me.getInFlight(ee))
        };
        return Qe(), Me.subscribe(Qe)
      }), [ee]), Math.max(0, Qe - je)
    }

    function Re(ee, Qe) {
      let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, le.useLayoutEffect)((() => {
        if (je) return Me.addLanding(ee, Qe.current)
      }), [ee, Qe, je])
    }
  },
  37071: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae,
      g: () => Re,
      i: () => Ye,
      m: () => re,
      q: () => ne
    });
    var le = je(117),
      Me = je(2132);
    const ae = ".bloxdreplay",
      Re = "application/octet-stream";

    function ne() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${ae}`
    }

    function Ye() {
      return !(0, le.isMobileApp)()
    }

    function re(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ne();
      return (0, Me.c)(new Blob([ee], {
        type: Re
      }), Qe), Qe
    }
  },
  37260: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re,
      f: () => ae
    });
    var le = je(11323);
    let Me = {
      open: async () => {
        throw new Error(le.e.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function ae(ee) {
      Me = ee
    }

    function Re() {
      return Me
    }
  },
  11323: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re,
      f: () => re,
      h: () => oe,
      i: () => Ye
    });
    var le = je(28);
    const Me = 1500,
      ae = 1e3,
      Re = {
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
      ne = new Set(Object.values(Re).filter((ee => "Error" === ee.type)).map((ee => ee.text)));

    function Ye(ee) {
      return ee instanceof Error && ne.has(ee.message) ? ee.message : void 0
    }

    function re(ee) {
      le.i.iK("hideBottomMessage", ee.text)
    }

    function oe(ee) {
      var Qe;
      const je = null !== (Qe = ee.timeoutMs) && void 0 !== Qe ? Qe : "Error" === ee.type ? Me : ae;
      le.i.iK("showBottomMessage", {
        message: ee.text,
        timeoutLength: je,
        type: ee.type
      })
    }
  },
  37037: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      g: () => Me
    });
    var le = je(20);

    function Me(ee, Qe) {
      return ee && !Qe
    }

    function ae() {
      return Me(le.d.get("isTouchScreen"), le.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  6705: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Re,
      f: () => ae,
      j: () => Me
    });
    let le = null;

    function Me(ee) {
      le = ee
    }

    function ae() {
      return le
    }

    function Re(ee) {
      return "bloxd" === ee.site && !ee.isMobileApp && !ee.isTouchScreen
    }
  },
  37161: (ee, Qe, je) => {
    je.d(Qe, {
      A: () => me,
      C: () => ie,
      F: () => Ye,
      I: () => oe,
      L: () => Pe,
      c: () => ae,
      e: () => Me,
      i: () => ne,
      l: () => Ke,
      o: () => re,
      r: () => Re,
      v: () => we,
      z: () => fe
    });
    var le = je(450);
    const Me = "bedwarsHud:",
      ae = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function Re(ee) {
      if ("" !== ee) return {
        "--team": (0, le.bb)(ee),
        "--teamText": (0, le.cb)(ee)
      }
    }

    function ne(ee) {
      return `${(0,le.Z)(ee)} Bed`
    }

    function Ye(ee) {
      const Qe = /^_?(\w+) Bed$/.exec(ee);
      return Qe ? (0, le.S)(Qe[1]) : null
    }

    function re(ee, Qe) {
      return ee(`${Me}team_${Qe}`)
    }

    function oe(ee, Qe) {
      return [...ee.filter((ee => {
        let [je] = ee;
        return je === Qe
      })), ...ee.filter((ee => {
        let [je] = ee;
        return je !== Qe
      }))]
    }

    function Ke(ee, Qe) {
      return ee(`${Me}phase_${Qe}`)
    }

    function ie(ee) {
      switch (ee) {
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
    const Ae = new Set(["armour", "damage", "generator"]);

    function we(ee, Qe, je) {
      return Ae.has(Qe) ? ee(`${Me}upgrade_${Qe}`, {
        level: (0, le.T)(je)
      }) : ee("alarm" === Qe && je >= 2 ? `${Me}upgrade_recallAlarm` : `${Me}upgrade_${Qe}`)
    }

    function fe(ee) {
      return ee.chest ? null : ae.map((Qe => {
        let je = 0;
        for (const Me of ee.player) {
          var le;
          if ((null === Me || void 0 === Me ? void 0 : Me.name) === Qe) je += null !== (le = Me.amount) && void 0 !== le ? le : 1
        }
        return je
      })).join(",")
    }

    function Ne(ee) {
      return ee.split(",").map(Number)
    }

    function Pe(ee, Qe) {
      const je = null === Qe ? void 0 : Ne(Qe);
      return Object.fromEntries(ae.map(((Qe, le) => {
        var Me;
        const ae = ee[Qe],
          Re = null !== (Me = null === ae || void 0 === ae ? void 0 : ae.amount) && void 0 !== Me ? Me : 0,
          ne = null === ae || void 0 === ae ? void 0 : ae.inventoryAmount;
        return [Qe, je && void 0 !== ne ? Math.max(0, Re + je[le] - ne) : Re]
      })))
    }

    function me(ee, Qe) {
      const je = Ne(Qe);
      return ae.every(((Qe, le) => {
        var Me;
        return (null === (Me = ee[Qe]) || void 0 === Me ? void 0 : Me.inventoryAmount) === je[le]
      }))
    }
  },
  37006: (ee, Qe, je) => {
    function le(ee, Qe) {
      return ee && !Qe
    }
    je.d(Qe, {
      b: () => le
    })
  },
  37024: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae
    });
    var le = je(1539);

    function Me() {
      var ee, Qe;
      return null !== (ee = null === (Qe = screen.orientation) || void 0 === Qe ? void 0 : Qe.type) && void 0 !== ee ? ee : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const ae = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && Me() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = Me(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, le.Ef)(new Error("Game view size held for 60 s"))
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
        let Qe = !1;
        return () => {
          if (Qe && this.isHeld()) return null;
          const je = ee();
          return Qe ||= null !== je, je
        }
      }
      onRelease(ee) {
        return this.resizers.add(ee), () => {
          this.resizers.delete(ee)
        }
      }
    }
  },
  36965: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => me,
      d: () => re,
      g: () => fe,
      j: () => we
    });
    var le = je(713),
      Me = je(1491),
      ae = je(1426),
      Re = je(1336),
      ne = je(2114);
    const Ye = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function re(ee) {
      return Ye[ee]
    }

    function oe(ee) {
      return (0, ne.e)(ee) ? "outdated" : ee instanceof le.c ? 429 === ee.httpCode ? "busy" : "server" : "offline"
    }

    function Ke(ee, Qe, je) {
      return (0, Re.postJsonWithMetricsCookiesAndJsonResponse)(`${ae.clientSideServerUrls.indexUrl}${Qe}`, je, {
        retries: 3
      }, ee.getMetricsCookies()).catch((ee => (console.error("Bad response from the server when trying to change name:", Qe, ee), {
        outcome: "failed",
        failure: oe(ee)
      })))
    }

    function ie(ee) {
      return "outcome" in ee && "failed" === ee.outcome
    }

    function Ae(ee) {
      return console.error("Error when trying to get with new name from DB", ee), {
        outcome: "refused",
        message: ee
      }
    }
    async function we(ee) {
      const Qe = await Ke(ee, "/index/name/random", {});
      return ie(Qe) ? Qe : "err" in Qe ? Ae(Qe.err) : (ee.setPlayerName(Qe.name), {
        outcome: "changed",
        name: Qe.name
      })
    }
    async function fe(ee, Qe) {
      const je = await Ke(ee, "/index/name/update", {
        name: Qe
      });
      return ie(je) ? je : "err" in je ? Ae(je.err) : je.nameExists ? {
        outcome: "taken"
      } : (ee.setPlayerName(Qe), {
        outcome: "changed",
        name: Qe
      })
    }

    function Ne(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const le = 1 === Qe ? 1 : 10 ** (Qe - 1),
        ae = String(le + Math.floor(je() * (10 ** Qe - le)));
      return `${ee.slice(0,Me.l-Qe)}${ae}`
    }
    const Pe = [1, 2, 3, 4];
    async function me(ee, Qe) {
      const je = await fe(ee, Qe);
      if ("taken" !== je.outcome) return je;
      for (const le of Pe) {
        const je = Ne(Qe, le),
          Me = await fe(ee, je);
        if ("taken" !== Me.outcome) return Me
      }
      return {
        outcome: "taken"
      }
    }
  },
  37029: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      h: () => Ye
    });
    var le = je(20);
    const Me = 24,
      ae = "farNametags",
      Re = 1e5;

    function ne() {
      var ee;
      return null === (ee = le.d.get("showDistantNametags")) || void 0 === ee || ee
    }

    function Ye() {
      var ee;
      return null !== (ee = function() {
        const ee = new URLSearchParams(window.location.search).get(ae),
          Qe = null === ee || "" === ee ? NaN : Number(ee);
        return Number.isFinite(Qe) && Qe >= 0 ? Math.min(Qe, Re) : null
      }()) && void 0 !== ee ? ee : ne() ? 0 : Me
    }
  },
  37031: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => re,
      f: () => ie,
      j: () => oe
    });
    var le = je(909),
      Me = je(117),
      ae = je(791),
      Re = je(1009);
    const ne = new Set(["mali_bifrost"]);

    function Ye() {
      return !1
    }

    function re() {
      if (Re.f) return;
      const ee = (0, Me.pageOperatingSystem)();
      if ("android" !== ee && "windows" !== ee) return;
      if ("windows" === ee) {
        if ((0, Re.d)("webgl_default")) return;
        return ee => "qualcomm" === (0, Me.normaliseGpuVendor)((0, ae.c)(ee).vendor)
      }
      const Qe = (0, le.q)();
      return null !== Qe && ne.has(Qe) ? (0, Re.d)("bifrost_webgl2") ? void 0 : ee => (0, le.m)((0, ae.c)(ee).vendor, Qe) : (0, Re.d)("webgl_default") ? void 0 : Ye
    }

    function oe(ee, Qe) {
      return "override" === ee ? () => !0 : "setting" === ee ? Ke : Qe()
    }

    function Ke(ee) {
      const {
        vendor: Qe,
        architecture: je
      } = (0, ae.c)(ee);
      return "powervr_rogue" !== (0, le.h)(Qe, je) || "powervr_b_d" === (0, le.q)()
    }
    async function ie(ee) {
      try {
        const Qe = oe(ee ? "setting" : "default", re),
          je = navigator.gpu;
        if (void 0 === Qe || Qe === Ye || void 0 === je) return !1;
        const le = await (0, ae.r)(je, {
          seed: !1,
          compatibility: Qe
        });
        return "string" !== typeof le && le.compatibility && !(0, ae.j)(le.adapter)
      } catch (Qe) {
        return console.error("WebGPU compatibility-mode adapter request failed.", Qe), !1
      }
    }
  },
  37165: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me,
      e: () => Re
    });
    const le = [{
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

    function Me(ee) {
      let Qe, je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ee) {
        if (!Number.isFinite(ee)) return "0";
        if (Math.abs(ee) < 100) {
          const Qe = ee < 0 ? "-" : "",
            je = Math.abs(ee);
          return je >= 10 ? `${Qe}${je.toFixed(1).replace(/\.0$/,"")}` : `${Qe}${je.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Qe = BigInt(Math.floor(ee))
      } else Qe = ee;
      const Me = Qe < 0n ? -Qe : Qe,
        ae = Qe < 0n ? "-" : "",
        Re = Me.toString();
      if (Re.length <= je) return `${ae}${Re}`;
      const ne = 3 * Math.floor((Re.length - 1) / 3);
      if (ne < 3) return `${ae}${Re}`;
      if (ne > 3 * le.length) {
        const ee = Re[0],
          Qe = Re.slice(1, 3).replace(/0+$/, "");
        return `${ae}${Qe?`${ee}.${Qe}`:ee}e${Re.length-1}`
      }
      const {
        threshold: Ye,
        suffix: re
      } = le[le.length - ne / 3], oe = Me / Ye, Ke = Number(1000n * (Me % Ye) / Ye), ie = Number(oe) + Ke / 1e3;
      let Ae;
      return Ae = ie >= 100 ? Math.floor(ie).toString() : ie >= 10 ? ie.toFixed(1).replace(/\.0$/, "") : ie.toFixed(2).replace(/\.?0+$/, ""), `${ae}${Ae}${re}`
    }
    const ae = le.map((ee => {
      let {
        threshold: Qe,
        suffix: je
      } = ee;
      return {
        threshold: Number(Qe),
        suffix: je
      }
    })).filter((ee => {
      let {
        threshold: Qe
      } = ee;
      return Number.isFinite(Qe)
    }));

    function Re(ee) {
      const Qe = Math.abs(ee),
        je = ee < 0 ? "-" : "";
      for (const {
          threshold: le,
          suffix: Me
        }
        of ae)
        if (Qe >= le) {
          const ee = Qe / le;
          if (ee >= 1e3) return `${je}${Qe.toExponential(2).replace("e+","e")}`;
          let ae;
          return ae = ee >= 100 ? Math.floor(ee).toString() : ee >= 10 ? ee.toFixed(1).replace(/\.0$/, "") : ee.toFixed(2).replace(/\.?0+$/, ""), `${je}${ae}${Me}`
        } return `${je}${Qe}`
    }
  },
  37105: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => oe,
      g: () => ie,
      j: () => Ke,
      l: () => Re,
      n: () => re,
      r: () => Ye
    });
    var le = je(450);
    const Me = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      ae = {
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

    function Re(ee) {
      var Qe;
      return null !== (Qe = ae[ee]) && void 0 !== Qe ? Qe : {
        translationKey: ""
      }
    }
    const ne = {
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

    function Ye(ee) {
      return Me.includes(ee)
    }

    function re(ee) {
      var Qe;
      return !0 === (null === ee || void 0 === ee || null === (Qe = ee.customAttributes) || void 0 === Qe ? void 0 : Qe.cannotEnchant)
    }

    function oe(ee, Qe) {
      const {
        max: je
      } = ne[ee].at(-1);
      return Qe <= je
    }

    function Ke(ee) {
      const Qe = Math.sin(ee / 80),
        je = ee => {
          if (ee <= 0) return 0;
          if (ee > 1) return 1;
          let Qe = 0;
          const je = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let le = 0; le < je.length; le++) {
            Qe += (le % 2 === 0 ? 1 : -1) * je[le] * Math.pow(ee, 2 + le) / (2 + le)
          }
          return 72 * Qe
        },
        le = .3 - .78 * Qe,
        Me = .5 - .78 * Qe,
        ae = .6 - .7 * Qe,
        Re = .8 - .6 * Qe;
      let ne = je(le),
        Ye = je(Me) - ne,
        re = je(ae) - Ye - ne,
        oe = je(Re) - re - Ye - ne;
      le < .041 && (Ye /= 1 - ne, re /= 1 - ne, oe /= 1 - ne, ne = 0), Me < .041 && (ne /= 1 - Ye, re /= 1 - Ye, oe /= 1 - Ye, Ye = 0), ae < .041 && (ne /= 1 - re, Ye /= 1 - re, oe /= 1 - re, re = 0), Re < .041 && (ne /= 1 - oe, Ye /= 1 - oe, re /= 1 - oe, oe = 0);
      return {
        commonProb: ne,
        uncommonProb: Ye,
        rareProb: re,
        epicProb: oe,
        legendaryProb: 1 - (oe + re + Ye + ne)
      }
    }

    function ie(ee, Qe) {
      const {
        min: je,
        max: Me
      } = ne[ee][Qe], ae = le.c.sampleUniformIntDistribution(je, Me, "includeMax");
      return {
        ...Ke(ae),
        level: ae
      }
    }
  },
  37218: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le
    });
    const le = 10
  },
  37087: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le,
      c: () => Me,
      g: () => ne,
      k: () => ae,
      o: () => Re
    });
    const le = 4194304,
      Me = 16777216,
      ae = 25,
      Re = 4096,
      ne = 8192
  },
  37079: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      g: () => Ye,
      h: () => Me,
      k: () => ne,
      o: () => Re,
      p: () => oe,
      t: () => re,
      u: () => Ke
    });
    var le = je(37087);
    const Me = "/v1/part",
      ae = "/v1/finish",
      Re = "/v1/release",
      ne = "/v1/relay",
      Ye = le.b,
      re = 6e4,
      oe = 15e3;

    function Ke(ee) {
      return Math.ceil(ee / 16384 * 1e3)
    }
  },
  37051: () => {},
  37206: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);