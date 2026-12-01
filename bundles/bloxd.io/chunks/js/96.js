export const id = 96;
export const ids = [96];
export const modules = {
  36047: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => yr,
      f: () => Sr,
      g: () => Rr,
      i: () => Nr
    });
    var pr = tr(3834),
      sr = tr(3837),
      Kr = tr(1595),
      Cr = tr(1317),
      br = tr(1239),
      kr = tr(1423);

    function Sr(rr, Lr) {
      return null === rr ? null : {
        collected: new Set(rr.collected),
        ownedPacks: Lr
      }
    }

    function Rr(rr, Lr, tr) {
      return null !== rr && !(0, pr.f)(sr.e, Lr, tr, rr.collected, rr.ownedPacks)
    }

    function Nr(rr, Lr) {
      return Object.entries(Lr).some((Lr => {
        let [tr, pr] = Lr;
        return Rr(rr, tr, pr)
      }))
    }

    function yr(rr) {
      let {
        locked: Lr,
        children: tr
      } = rr;
      return Lr ? (0, kr.jsx)(qr, {
        children: tr
      }) : tr
    }

    function qr(rr) {
      var Lr;
      let {
        children: tr
      } = rr;
      const {
        t: pr
      } = (0, Cr.z)(), {
        userContext: sr
      } = (0, br.b)(), Sr = null !== (Lr = sr.dailyDrop) && void 0 !== Lr && Lr.hidden ? pr("dailyDrop:lockedFromHidden") : pr("dailyDrop:lockedFrom");
      return (0, kr.jsx)(Kr.i, {
        tooltipInner: (0, kr.jsx)(kr.Fragment, {
          children: Sr
        }),
        children: tr
      })
    }
  },
  35802: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      EverythingMenu: () => ay
    });
    var pr = tr(72),
      sr = tr(88),
      Kr = tr(1218),
      Cr = tr.n(Kr),
      br = tr(1554),
      kr = tr(1317),
      Sr = tr(2423),
      Rr = tr(1678),
      Nr = tr(1231),
      yr = tr(1423);

    function qr(rr) {
      return !!rr.iconElement || !!rr.faIcon
    }

    function Br(rr) {
      var Lr;
      let {
        items: tr,
        link: pr,
        onClick: sr,
        selectedItemId: Kr,
        className: Br,
        padStartsOnTab: ar = !0
      } = rr;
      const {
        t: er
      } = (0, kr.z)(), Zr = (0, Nr.g)(), vr = [];
      for (const Cr of tr) {
        var wr;
        const rr = vr[vr.length - 1];
        var xr;
        if (rr && rr.title === (null !== (wr = Cr.section) && void 0 !== wr ? wr : null)) rr.items.push(Cr);
        else vr.push({
          title: null !== (xr = Cr.section) && void 0 !== xr ? xr : null,
          items: [Cr]
        })
      }
      const jr = Zr && tr.every(qr);
      return (0, yr.jsxs)("div", {
        className: Cr()("MenuSideBarBody", Br),
        "data-pad-tabs": "2",
        children: [vr.map(((rr, Lr) => {
          var tr;
          return (0, yr.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [rr.title && (0, yr.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: er(rr.title)
            }), rr.items.map((rr => {
              var Lr;
              const tr = qr(rr);
              return (0, yr.jsxs)("div", {
                "data-pad-tab": !0,
                "data-pad-selected": Kr === rr.id ? "true" : void 0,
                "data-pad-default-focus": ar && Kr === rr.id || void 0,
                className: Cr()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: Kr === rr.id
                }),
                onClick: () => {
                  sr(rr.id)
                },
                children: [tr && (0, yr.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (Lr = rr.iconElement) && void 0 !== Lr ? Lr : (0, yr.jsx)(br.d, {
                    name: rr.faIcon
                  })
                }), (!Zr || !tr) && (0, yr.jsx)("div", {
                  children: er(rr.title)
                }), rr.redDot && (0, yr.jsx)(Sr.d, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, rr.id)
            }))]
          }, null !== (tr = rr.title) && void 0 !== tr ? tr : Lr)
        })), pr && (0, yr.jsxs)("div", {
          ...(0, Rr.P)(),
          "data-pad-destructive": null === (Lr = pr.padDestructive) || void 0 === Lr || Lr || void 0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": jr ? er(pr.title) : void 0,
          title: jr ? er(pr.title) : void 0,
          onClick: pr.onClick,
          children: [(0, yr.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, yr.jsx)(br.d, {
              name: pr.faIcon
            })
          }), !jr && (0, yr.jsx)("div", {
            children: er(pr.title)
          }), !jr && (0, yr.jsx)(br.d, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var ar = tr(5728);

    function er(rr) {
      let {
        columnRef: Lr,
        shown: tr = !0,
        ...sr
      } = rr;
      const Kr = (0, pr.useRef)(null),
        {
          before: kr,
          after: Sr
        } = (0, ar.b)(Kr, "y");
      return (0, pr.useLayoutEffect)((() => {
        const rr = Kr.current,
          Lr = rr.querySelector(".ActiveMenuSideBarBodyTab");
        if (!Lr || 0 === rr.clientHeight) return;
        const tr = parseFloat(getComputedStyle(rr).scrollPaddingTop) || 0,
          pr = rr.getBoundingClientRect(),
          sr = Lr.getBoundingClientRect();
        sr.top < pr.top + tr ? rr.scrollTop -= pr.top + tr - sr.top : sr.bottom > pr.bottom - tr && (rr.scrollTop += sr.bottom - (pr.bottom - tr))
      }), [sr.selectedItemId, tr]), (0, yr.jsxs)("div", {
        ref: Lr,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, yr.jsx)("div", {
          ref: Kr,
          className: Cr()("MenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: kr,
            MenuSidebarScrollMoreBelow: Sr
          }),
          children: (0, yr.jsx)(Br, {
            ...sr
          })
        }), Sr && (0, yr.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, yr.jsx)(br.d, {
            name: "angle-down"
          })
        })]
      })
    }
    var Zr = tr(3212),
      vr = tr(1239),
      wr = tr(3644),
      xr = tr(4643),
      jr = tr(107),
      gr = tr(2237),
      cr = tr(3480),
      lr = tr(3484),
      fr = tr(1920),
      ur = tr(1548),
      Hr = tr(6259),
      Er = tr(26),
      Yr = tr(35808);

    function Fr(rr) {
      let {
        setApplySettingsCallback: Lr
      } = rr;
      const {
        clientEscMenuOptions: tr
      } = (0, Er.q)(["clientEscMenuOptions"]), [sr, Kr] = (0, pr.useState)(!1), [Cr, br] = (0, pr.useState)(!1), [kr, Sr] = (0, pr.useState)(6400), [Nr, qr] = (0, pr.useState)(3600), [Br, ar] = (0, pr.useState)(!1), [er, Zr] = (0, pr.useState)(!1);

      function vr(rr) {
        const Lr = "screenshot" === rr ? br : Kr;
        Lr(!0);
        const tr = Br ? "normals" : er ? "depth" : null;
        Yr.devTools.downloadScene(rr, {
          width: kr,
          height: Nr,
          colouring: tr
        }).catch((rr => {
          console.error("Couldn't download the scene", rr)
        })).finally((() => {
          Lr(!1)
        }))
      }
      return (0, yr.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, yr.jsx)(Hr.c, {
          label: "Disable Ambient Occlusion",
          checked: tr.disableAmbientOcclusion,
          onClick: rr => {
            Er.d.setClientEscMenuOptions({
              disableAmbientOcclusion: rr
            }), Lr((() => Hr.i))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), Yr.devTools.supports("ambientLight") && (0, yr.jsx)(Hr.g, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: tr.ambientLightIntensity,
          onChange: rr => {
            Yr.devTools.setAmbientLightIntensity(rr).then((() => {
              Er.d.setClientEscMenuOptions({
                ambientLightIntensity: rr
              })
            })).catch((rr => {
              console.error("Couldn't set the ambient light", rr)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), Yr.devTools.supports("weaponRaycasts") && (0, yr.jsx)(Hr.c, {
          label: "Show Weapon Raycasts",
          checked: tr.showWeaponRaycasts,
          onClick: rr => {
            Er.d.setClientEscMenuOptions({
              showWeaponRaycasts: rr
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), Yr.devTools.supports("sceneDownload") && (0, yr.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, yr.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, yr.jsx)(Hr.c, {
              label: "Apply normal-based coloring",
              checked: Br,
              onClick: rr => {
                ar(rr), rr && Zr(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, yr.jsx)(Hr.c, {
              label: "Apply depth-based coloring",
              checked: er,
              onClick: rr => {
                Zr(rr), rr && ar(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, yr.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, yr.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, yr.jsx)(fr.b, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (rr, Lr) => {
                  const tr = parseInt(rr) || 6400;
                  Sr(tr)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: kr.toString()
              }), (0, yr.jsx)("span", {
                children: "X"
              }), (0, yr.jsx)(fr.b, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (rr, Lr) => {
                  const tr = parseInt(rr) || 3600;
                  qr(tr)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: Nr.toString()
              })]
            }), (0, yr.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, yr.jsxs)(Rr.d, {
                onClick: () => {
                  vr("screenshot")
                },
                disabled: Cr,
                children: [Cr && (0, yr.jsx)(ur.e, {}), "Download Screenshot"]
              }), (0, yr.jsxs)(Rr.d, {
                onClick: () => {
                  vr("glb")
                },
                disabled: sr,
                children: [sr && (0, yr.jsx)(ur.e, {}), "Download GLB"]
              })]
            })]
          }), (0, yr.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var ir = tr(144),
      nr = tr(1244),
      Dr = tr(5841),
      Tr = tr(35814),
      Jr = tr(4448),
      Wr = tr(1735),
      Pr = tr(1407),
      or = tr(1374),
      Or = tr(2382),
      Ar = tr(1716),
      dr = tr(388),
      Ir = tr(646),
      Xr = tr(3489),
      Mr = tr(3230);
    const hr = "store:retiredRankEnds";

    function mr(rr) {
      let {
        until: Lr,
        className: tr
      } = rr;
      const {
        t: pr,
        selectedLanguage: sr
      } = (0, kr.z)(), Kr = new Date(Lr).toLocaleDateString((0, kr.m)(sr.code, hr), {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      return (0, yr.jsx)("span", {
        className: tr,
        children: pr(hr, {
          date: Kr
        })
      })
    }
    var Gr = tr(4610),
      Qr = tr(3215),
      Vr = tr(4480),
      zr = tr(3217),
      Ur = tr(1894),
      rL = tr(4472);
    const LL = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function tL(rr, Lr) {
      return null !== Lr && void 0 !== Lr ? Lr : Vr.k[rr]
    }

    function pL(rr, Lr) {
      let {
        store: tr,
        managementUrl: pr
      } = rr;
      if (!(0, Vr.f)(tr)) return null;
      return {
        store: tr,
        url: tr === Lr || !(0, zr.b)(Lr) ? tL(tr, pr) : null
      }
    }
    async function sL() {
      try {
        return function(rr) {
          const Lr = new Map;
          for (const {
              store: tr,
              status: pr,
              autoRenewStatus: sr,
              managementUrl: Kr
            }
            of Object.values(rr.subscriptions)) !(0, Vr.f)(tr) || (0, Vr.h)(pr) || "willNotRenew" === sr || Lr.has(tr) || Lr.set(tr, tL(tr, Kr));
          return Array.from(Lr, (rr => {
            let [Lr, tr] = rr;
            return {
              store: Lr,
              managementUrl: tr
            }
          }))
        }(await (0, Ur.h)((0, rL.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (rr) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", rr), null
      }
    }
    var KL = tr(4487),
      CL = tr(205),
      bL = tr(1873),
      kL = tr(1389),
      SL = tr(4506);

    function RL(rr, Lr, tr) {
      const pr = Ir.p[(0, Ir.l)(Ir.p, Lr)],
        sr = void 0 === pr ? void 0 : (0, CL.c)(rr.entitlements, pr.entitlementId);
      return void 0 === sr || null === sr.expiresAt || (0, Vr.c)(sr) <= tr ? null : sr.willRenew && null === sr.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(sr.expiresAt, tr)
      } : {
        renews: !1,
        at: (0, Vr.c)(sr)
      }
    }
    var NL = tr(4467);
    const yL = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function qL(rr) {
      return rr instanceof KL.e && "storeUnavailable" === rr.code ? (console.warn("Billing: the store didn't take a subscription change:", rr), "store:subscriptionStoreUnavailable") : rr instanceof KL.e && "subscriptionActionUnavailable" === rr.code ? (console.warn("Billing: a subscription action billing no longer offers:", rr), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", rr), "store:subscriptionChangeFailed")
    }
    async function BL() {
      try {
        var rr;
        const {
          offering: Lr
        } = await (0, rL.getBillingClient)().getOfferings((0, Xr.l)(Ir.f.id).placementId);
        return null !== (rr = null === Lr || void 0 === Lr ? void 0 : Lr.packages.find(NL.isPricedPackage)) && void 0 !== rr ? rr : null
      } catch (Lr) {
        return console.warn("Billing: loading the rank plan's price failed:", Lr), null
      }
    }

    function aL(rr) {
      const {
        userContext: Lr
      } = (0, vr.b)(), {
        superRankInfo: tr
      } = Lr, sr = (0, Qr.usePurchasesAllowed)(), Kr = (0, dr.Wc)(tr), Cr = rr && sr && (Kr || Lr.ranksMayChange), [br, kr] = (0, pr.useState)(null), [Sr, Rr] = (0, pr.useState)(!1), [Nr, yr] = (0, pr.useState)(!1), [qr, Br] = (0, pr.useState)(null);
      (0, pr.useEffect)((() => {
        if (!Cr) return;
        let rr = !1;
        const tr = () => {
          Promise.all([(0, rL.getBillingClient)().getSubscriptions(), BL()]).then((tr => {
            let [pr, sr] = tr;
            rr || (kr({
              for: Lr,
              answer: pr,
              pkg: sr
            }), Rr(!1))
          }), (Lr => {
            console.error("Billing: loading the player's subscriptions failed:", Lr), rr || Rr(!0)
          }))
        };
        tr();
        const pr = bL.b.addRefetchListener("billing", tr);
        return () => {
          rr = !0, pr()
        }
      }), [Cr, Lr]);
      const ar = Cr && Kr && null !== br && br.for === Lr ? function(rr, Lr, tr, pr) {
        var sr;
        const {
          customerInfo: Kr,
          actions: Cr
        } = rr, br = Ir.p[(0, Ir.l)(Ir.p, Lr)], kr = void 0 === br ? void 0 : (0, CL.c)(Kr.entitlements, br.entitlementId), Sr = RL(Kr, Lr, pr);
        if (void 0 === kr || null === Sr) return null;
        const Rr = Object.entries(Kr.subscriptions).find((rr => {
          let [, Lr] = rr;
          return Lr.productId === kr.productId && Lr.store === kr.store && !(0, Vr.h)(Lr.status)
        }));
        if (void 0 === Rr) return null;
        const [Nr, yr] = Rr, qr = (0, Qr.getBillingStore)(), Br = (null === tr || void 0 === tr ? void 0 : tr.productId) === yr.productId && yr.store === qr;
        return {
          key: Nr,
          tierId: Lr,
          info: yr,
          actions: null !== (sr = (0, CL.c)(Cr, Nr)) && void 0 !== sr ? sr : yL,
          date: Sr,
          pkg: Br ? tr : null,
          storePage: pL(yr, qr)
        }
      }(br.answer, tr.tier, br.pkg, Date.now()) : null;
      return {
        subscription: ar,
        loadFailed: Cr && Kr && Sr,
        busy: Nr,
        errorKey: qr,
        change: async function(rr) {
          if (null === ar || Nr) return;
          yr(!0), Br(null);
          const tr = (0, rL.getBillingClient)();
          try {
            const pr = await ("cancel" === rr ? tr.cancelSubscription(ar.key) : tr.resumeSubscription(ar.key));
            kr({
              for: Lr,
              answer: pr,
              pkg: ar.pkg
            }), (0, SL.d)()
          } catch (pr) {
            Br(qL(pr))
          } finally {
            yr(!1)
          }
        },
        openManagePage: async function() {
          if (null === ar || Nr) return;
          const rr = window.open("", "_blank");
          yr(!0), Br(null);
          try {
            const Lr = await (0, rL.getBillingClient)().subscriptionManagementUrl(ar.key, kL.d.get().getCurrentLanguageCode());
            null === rr ? window.open(Lr, "_blank", "noopener") : (rr.opener = null, rr.location.href = Lr)
          } catch (Lr) {
            null === rr || void 0 === rr || rr.close(), Br(qL(Lr))
          } finally {
            yr(!1)
          }
        }
      }
    }
    var eL = tr(1583),
      ZL = tr(4527);

    function vL(rr, Lr) {
      return new Date(rr).toLocaleDateString(Lr, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function wL(rr) {
      var Lr;
      let {
        showing: tr,
        className: pr
      } = rr;
      const {
        t: sr,
        selectedLanguage: Kr
      } = (0, kr.z)(), {
        subscription: Sr,
        loadFailed: Nr,
        busy: qr,
        errorKey: Br,
        change: ar,
        openManagePage: er
      } = aL(tr);
      if (Nr) return (0, yr.jsx)("div", {
        className: Cr()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", pr),
        children: sr("store:subscriptionLoadFailed")
      });
      if (null === Sr) return null;
      const {
        date: Zr,
        info: vr,
        actions: wr,
        pkg: xr,
        storePage: jr
      } = Sr, gr = Zr.renews ? "store:renewsOn" : "store:endsOn", cr = vL(Zr.at, (0, kr.m)(Kr.code, gr)), lr = sr((0, Xr.l)(Sr.tierId).nameKey), fr = null !== vr.billingIssueDetectedAt, ur = null === jr ? null : sr("store:manageInStore", {
        store: LL[jr.store]
      }), Hr = null !== (Lr = null === jr || void 0 === jr ? void 0 : jr.url) && void 0 !== Lr ? Lr : null;
      return (0, yr.jsxs)("div", {
        className: Cr()("RankSubscriptionManage", pr),
        children: [(0, yr.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [sr(gr, {
            date: cr
          }), Zr.renews && null !== xr && (0, Qr.subscriptionsSold)() && (0, yr.jsxs)(yr.Fragment, {
            children: [" \xb7 ", sr("store:pricePerMonth", {
              price: (0, ZL.h)(xr)
            })]
          })]
        }), fr && (0, yr.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, yr.jsx)(br.d, {
            name: "triangle-exclamation"
          }), " ", sr("store:paymentFailing", {
            rank: lr
          })]
        }), null !== ur && null === Hr && (0, yr.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: ur
        }), (0, yr.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== Hr && (0, yr.jsx)(Rr.e, {
            onClick: () => {
              window.open(Hr, "_blank", "noopener")
            },
            children: ur
          }), wr.manage && (0, yr.jsx)(Rr.e, {
            disabled: qr,
            onClick: () => {
              er()
            },
            children: sr(fr ? "store:updatePayment" : "payments:manageSubscription")
          }), wr.resume && (0, yr.jsx)(Rr.d, {
            loading: qr,
            onClick: () => {
              ar("resume")
            },
            children: sr("store:resumeSubscription")
          }), wr.cancel && (0, yr.jsx)(Rr.F, {
            loading: qr,
            onClick: () => {
              (async function(rr, Lr, tr) {
                const pr = Date.now() >= rr.info.currentPeriodEnd;
                return !0 === await eL.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: pr ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: Lr
                    },
                    subtitle: {
                      rank: Lr,
                      date: tr
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              })(Sr, lr, vL(vr.currentPeriodEnd, (0, kr.m)(Kr.code, "store:cancelKeepsUntil"))).then((rr => {
                rr && ar("cancel")
              }))
            },
            children: sr("store:cancelSubscription")
          })]
        }), null !== Br && (0, yr.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: sr(Br)
        })]
      })
    }
    var xL = tr(3232),
      jL = tr(3915);

    function gL(rr) {
      const {
        t: Lr,
        selectedLanguage: tr
      } = (0, kr.z)(), {
        userContext: sr
      } = (0, vr.b)(), {
        superRankInfo: Kr
      } = sr, Cr = (0, Qr.usePurchasesAllowed)(), br = rr && ((0, dr.Wc)(Kr) || sr.ranksMayChange) && Cr, {
        accountId: Sr,
        data: Rr
      } = (0, jL.h)(SL.c, br);
      if ((0, pr.useEffect)((() => {
          if (br) return SL.c.watchAccount(), bL.b.addRefetchListener("billing", ((rr, Lr) => {
            "reconnected" === rr ? SL.c.refreshAfterReconnect(Lr) : SL.c.refresh()
          }))
        }), [br]), !br || !(0, dr.Wc)(Kr) || null === Rr || Sr !== sr.whamm) return null;
      const Nr = RL(Rr, Kr.tier, Date.now());
      if (null === Nr) return null;
      const yr = Nr.renews ? "store:renewsOn" : "store:endsOn",
        qr = (0, kr.f)(tr.code, yr, Nr.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        Br = (0, Qr.getBillingStore)(),
        ar = null !== Br && (0, Vr.f)(Br) ? function(rr, Lr) {
          const tr = Object.values(rr.subscriptions).find((rr => rr.store === Lr && !(0, Vr.h)(rr.status)));
          return void 0 === tr ? null : tL(Lr, tr.managementUrl)
        }(Rr, Br) : null;
      return {
        text: Lr(yr, {
          date: qr
        }),
        manageUrl: ar
      }
    }
    var cL = tr(1595),
      lL = tr(1348),
      fL = tr(35823),
      uL = tr(1703),
      HL = tr(5253),
      EL = tr(3586);

    function YL(rr) {
      let {
        showing: Lr
      } = rr;
      const {
        t: tr
      } = (0, kr.z)(), {
        data: pr,
        failed: sr
      } = (0, jL.h)(HL.e, Lr);
      return 0 === (null === pr || void 0 === pr ? void 0 : pr.length) || null === pr && !sr ? null : (0, yr.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, yr.jsx)("div", {
          className: "AccountSettingsLabel",
          children: tr("paymentHistory:title")
        }), null === pr && sr && (0, yr.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: tr("paymentHistory:loadFailed")
        }), null !== pr && (0, yr.jsx)("ul", {
          className: "PaymentHistoryList",
          children: pr.map((rr => (0, yr.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, yr.jsx)(EL.c, {
              entry: rr
            }), (0, yr.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, yr.jsx)("div", {
                children: (0, EL.g)(tr, rr)
              }), (0, yr.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(rr.at).toLocaleDateString(), "number" === typeof rr.orderId && ` \xb7 ${tr("paymentHistory:order",{orderId:rr.orderId})}`]
              })]
            })]
          }, (0, HL.c)(rr))))
        })]
      })
    }
    var FL = tr(2496);

    function iL() {
      (0, FL.e)({
        titleKey: "payments:logInToRestore"
      })
    }

    function nL(rr) {
      let {
        status: Lr
      } = rr;
      switch (Lr) {
        case "restored":
          return (0, SL.d)(), {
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

    function DL() {
      const rr = (0, rL.usePageBillingClient)(),
        {
          userContext: Lr
        } = (0, vr.b)(),
        [tr, sr] = (0, pr.useState)(!1),
        [Kr, Cr] = (0, pr.useState)(null);
      return {
        restoring: tr,
        notice: Kr,
        restore: () => {
          Lr.isLoggedIn() ? (sr(!0), Cr(null), rr.restorePurchases().then(nL, (rr => rr instanceof KL.e && "loginRequired" === rr.code ? (iL(), null) : function(rr) {
            return rr instanceof KL.e && "storeBusy" === rr.code ? {
              key: "payments:storeBusy",
              failed: !0
            } : (console.error("Billing: restoring purchases failed:", rr), (0, SL.d)(), {
              key: "payments:restoreFailed",
              failed: !0
            })
          }(rr))).then(Cr).finally((() => {
            sr(!1)
          }))) : iL()
        }
      }
    }

    function TL(rr) {
      let {
        restoring: Lr,
        notice: tr,
        restore: sr
      } = rr;
      const {
        t: Kr
      } = (0, kr.z)(), br = (0, Qr.usePurchasesAllowed)(), Sr = (0, Qr.getBillingStore)(), Nr = (0, pr.useRef)(null);
      return (0, pr.useEffect)((() => {
        var rr;
        null === (rr = Nr.current) || void 0 === rr || rr.scrollIntoView({
          block: "nearest"
        })
      }), [tr]), br && (0, zr.b)(Sr) ? (0, yr.jsxs)("div", {
        className: "AccountSettingsRestorePurchases",
        children: [(0, yr.jsx)(Rr.e, {
          className: "AccountSettingsRestorePurchasesButton",
          loading: Lr,
          onClick: sr,
          children: Kr("payments:restorePurchases")
        }), null !== tr && (0, yr.jsx)("div", {
          ref: Nr,
          className: Cr()("AccountSettingsRestorePurchasesNotice SmallTextBold", {
            AccountSettingsRestorePurchasesFailed: tr.failed
          }),
          children: Kr(tr.key)
        })]
      }) : null
    }
    var JL = tr(2200),
      WL = tr(1387),
      PL = tr(1330),
      oL = tr(1504),
      OL = tr(375),
      AL = tr(3776);
    const dL = {
      appStore: {
        name: LL.appStore,
        ...OL.Qb.appStore
      },
      googlePlay: {
        name: LL.googlePlay,
        ...OL.Qb.googlePlay
      },
      discord: {
        name: LL.discord,
        ...OL.Qb.discord
      }
    };

    function IL(rr) {
      let {
        warning: Lr,
        subscriptions: tr
      } = rr;
      const {
        t: pr
      } = (0, kr.z)();
      return null !== tr && 0 === tr.length ? (0, yr.jsx)(yr.Fragment, {
        children: pr(Lr)
      }) : (0, yr.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [pr(Lr), null === tr && (0, yr.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: pr("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== tr && (0, yr.jsxs)(yr.Fragment, {
          children: [(0, yr.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: pr("auth:deleteAccountStoreSubscriptions")
          }), (0, yr.jsx)(AL.b, {
            className: "DeleteAccountSubtitleLinks",
            links: tr.map((rr => {
              let {
                store: Lr,
                managementUrl: tr
              } = rr;
              return {
                ...dL[Lr],
                url: tr
              }
            }))
          })]
        })]
      })
    }
    var XL = tr(5865);

    function ML(rr) {
      let {
        showing: Lr
      } = rr;
      const {
        userContext: tr,
        isUserContextUpdating: sr
      } = (0, vr.b)(), {
        t: Kr
      } = (0, kr.z)(), [Cr, br] = (0, pr.useState)(!1), [Sr, Nr] = (0, pr.useState)(null), qr = (0, pr.useRef)(Lr);
      (0, pr.useEffect)((() => (qr.current = Lr, () => {
        qr.current = !1
      })), [Lr]);
      const Br = sr || Cr;
      return (0, yr.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, yr.jsxs)(Rr.F, {
          onClick: async function() {
            if (!Cr) {
              br(!0);
              try {
                const rr = await async function() {
                  const [rr, Lr] = await Promise.all([(0, JL.e)(tr.availableUserContextTypes) ? sL() : [], mL(tr)]);
                  if (!qr.current) return WL.b.ok();
                  const pr = (0, Pr.c)(tr.getPlayerName(), !jr.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await eL.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: pr
                        }
                      },
                      subtitle: (0, yr.jsx)(IL, {
                        warning: hL(tr.isLoggedIn(), Lr),
                        subscriptions: rr
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: Lr ? Kr("auth:deleteAccountTypedConfirm", {
                        playerName: pr
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return WL.b.ok();
                  const sr = await (0, nr.postJsonWithMetricsCookiesAndJsonResponse)(`${PL.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: Er.d.get("gameState")
                  }, {
                    retries: 3
                  }, tr.getMetricsCookies());
                  if (sr.error) return WL.b.error(sr.error);
                  (0, ir.isDiscordClient)() && (await oL.h.discordActivity()).exit("User deleted their account");
                  return XL.e.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), (0, Dr.g)(tr.whamm), WL.b.ok()
                }(), Lr = rr.isError() ? rr.asError().message : null;
                Nr(Lr)
              } catch (rr) {
                console.error("Failed to delete account:", rr), Nr(Kr("auth:genericDeleteAccountError"))
              }
              br(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: Br,
          children: [Br && (0, yr.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, yr.jsx)(ur.e, {})
          }), Kr("auth:deleteAccount")]
        }), Sr && (0, yr.jsx)("div", {
          className: "DeleteAccountError",
          children: Sr
        })]
      })
    }

    function hL(rr, Lr) {
      return (0, ir.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : rr ? "auth:deleteAccountLossWarning" : Lr ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function mL(rr) {
      try {
        const {
          accountCreatedAt: Lr
        } = await (0, Ur.h)(Ar.c.getPlayerProfile(rr, {
          lowerCaseName: rr.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== Lr && Date.now() - Lr >= 7 * dr.l
      } catch (Lr) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", Lr), !0
      }
    }
    var GL = tr(5169),
      QL = tr(5187),
      VL = tr(5182);

    function zL(rr) {
      let {
        showing: Lr
      } = rr;
      const {
        t: tr
      } = (0, kr.z)(), {
        data: pr,
        failed: sr
      } = (0, jL.h)(GL.d, Lr), Kr = null === pr ? null : (0, GL.h)(pr);
      return (0, yr.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, yr.jsx)("div", {
          className: "AccountSettingsLabel",
          children: tr("settingsMenu:blockedAndIgnoredPlayers")
        }), null === Kr && !sr && (0, yr.jsx)(ur.e, {}), null === Kr && sr && (0, yr.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [tr("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, yr.jsx)(Rr.d, {
            className: "SmallTextLight",
            onClick: () => {
              GL.d.refresh()
            },
            children: tr("general:tryAgain")
          })]
        }), 0 === (null === Kr || void 0 === Kr ? void 0 : Kr.length) && (0, yr.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: tr("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== Kr && Kr.length > 0 && (0, yr.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: Kr.map((rr => {
            let {
              name: Lr,
              exclusion: pr
            } = rr;
            const sr = VL.e[pr];
            return (0, yr.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, yr.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: Lr
              }), (0, yr.jsx)(Rr.e, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, QL.f)(sr, Lr, {
                    chatMessage: null
                  })
                },
                children: tr(VL.h[sr].text)
              })]
            }, Lr)
          }))
        })]
      })
    }
    const UL = (0, pr.memo)((function(rr) {
      var Lr, tr;
      let {
        showing: sr,
        inGame: Kr
      } = rr;
      const {
        t: Sr,
        selectedLanguage: Nr
      } = (0, kr.z)(), {
        hideSocialLocationFrom: qr
      } = (0, Er.q)(["hideSocialLocationFrom"]), Br = (0, Qr.usePurchasesAllowed)(), ar = DL();
      (0, Gr.i)();
      const er = (0, Zr.c)(),
        {
          userContext: wr,
          isUserContextUpdating: xr
        } = (0, vr.b)(),
        [gr, cr] = (0, pr.useState)(null !== (Lr = wr.getPlayerName()) && void 0 !== Lr ? Lr : ""),
        [lr, Yr] = (0, pr.useState)(null),
        Fr = (0, dr.Cc)((0, kr.m)(Nr.code, "general:timeLeft"), wr.superRankInfo),
        hr = null === (tr = gL(sr)) || void 0 === tr ? void 0 : tr.text,
        Vr = Date.now(),
        zr = (0, Mr.k)(Vr),
        Ur = (0, Xr.x)(Vr),
        rL = (0, Mr.g)(Vr),
        LL = (0, Xr.l)(zr.id),
        {
          purchasing: tL,
          outcome: pL,
          purchase: sL
        } = (0, Jr.d)(LL.welcomePath),
        KL = rL && (0, yr.jsxs)(Rr.j, {
          className: "AccountSettingsSuperRankProlong",
          onClick: () => {
            (0, xL.o)({
              mode: "gift",
              source: "accountSettings",
              openItem: "superRank"
            })
          },
          children: [(0, yr.jsx)(Xr.f, {}), Sr(LL.giftKey)]
        }),
        CL = (0, Xr.h)(wr.getPlayerRanks(), Vr),
        bL = (0, Xr.p)(wr.superRankInfo, Vr),
        kL = zr.id !== Ir.r.id || (0, dr.Wc)(wr.superRankInfo),
        SL = kL && !CL && (0, dr.Wc)(wr.superRankInfo) ? wr.superRankInfo : null,
        RL = Fr ? Sr("general:timeLeft", {
          time: Fr
        }) : !(kL && Br) && hr,
        [NL, yL] = (0, pr.useState)(!1),
        [qL, BL] = (0, pr.useState)(!1),
        aL = (0, pr.useRef)(null),
        eL = (0, pr.useRef)(null),
        ZL = (0, Or.f)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        vL = null === ZL,
        jL = null !== ZL && void 0 !== ZL ? ZL : [],
        HL = wr !== nr.NULL_USER_CONTEXT && !wr.isLoggedIn(),
        EL = HL && 0 !== (null === ZL || void 0 === ZL ? void 0 : ZL.length),
        [FL, iL] = (0, pr.useState)([]),
        [nL, JL] = (0, pr.useState)(!1),
        WL = wr.playerHasRank("youtuber"),
        PL = (0, pr.useCallback)((() => Ar.c.getPlayerProfile(wr, {
          lowerCaseName: wr.getPlayerName().toLowerCase()
        }).then((rr => {
          iL(rr.socialLinks)
        })).catch((rr => {
          console.error("Failed to refresh social links", rr)
        }))), [wr]);

      function oL(rr) {
        rr !== gr && ((0, Pr.l)(rr) ? (rr = (0, Pr.m)(rr), Yr(Sr("homePage:nameCharacters"))) : Yr(null), aL.current && (aL.current.value = rr), cr(rr))
      }
      return (0, pr.useEffect)((() => (!0 === sr ? (clearInterval(eL.current), eL.current = setInterval(er, 1e3)) : clearInterval(eL.current), () => {
        clearInterval(eL.current)
      })), [sr, er]), (0, pr.useEffect)((() => {
        var rr;
        cr(null !== (rr = wr.getPlayerName()) && void 0 !== rr ? rr : "")
      }), [wr]), (0, pr.useEffect)((() => {
        if (!sr || !WL || xr) return;
        let rr = !1;
        return JL(!0), iL([]), Ar.c.getPlayerProfile(wr, {
          lowerCaseName: wr.getPlayerName().toLowerCase()
        }).then((Lr => {
          rr || iL(Lr.socialLinks)
        })).catch((rr => {
          console.error("Failed to load social links", rr)
        })).finally((() => {
          rr || JL(!1)
        })), () => {
          rr = !0
        }
      }), [sr, WL, xr, wr]), (0, yr.jsxs)("div", {
        className: Cr()("SettingsMenuRightInner AccountSettings", {
          AccountSettingsLocked: Kr
        }),
        children: [Kr && (0, yr.jsx)("div", {
          className: "AccountSettingsInGameWarning",
          children: Sr("settingsMenu:accountSettingsInGameWarning")
        }), (0, yr.jsxs)("div", {
          className: "SettingBox SetAccountNameDiv SmallTextLight",
          children: [(0, yr.jsxs)("div", {
            className: "AccountSettingsLabel AccountSettingsNameLabel",
            children: [Sr("homePage:discordNamePopupTitle"), (0, yr.jsxs)(Wr.LinkPreserveSearch, {
              className: "AccountSettingsViewProfile",
              to: (0, or.l)({
                name: wr.getPlayerName()
              }),
              onClick: () => {
                Er.d.set({
                  openEverythingMenuName: null
                })
              },
              children: [(0, yr.jsx)(br.d, {
                name: "arrow-up-right-from-square"
              }), " ", Sr("profileCard:viewProfile")]
            })]
          }), (0, yr.jsxs)("div", {
            className: "EnterAccNameDivWrapper",
            "data-pad-initial-area": !0,
            children: [(0, yr.jsxs)("div", {
              className: "EnterAccNameInputRow",
              children: [jr.featureFlags.canChangeName && (0, yr.jsx)(fr.b, {
                className: "EnterName",
                placeholderText: Sr("homePage:enterName"),
                maxLength: Pr.f,
                defaultValue: gr,
                onValueChange: rr => {
                  oL(rr)
                },
                forcedText: NL || !jr.featureFlags.canChangeName ? gr : null,
                blurOnEnter: !0,
                domRef: aL
              }), (0, yr.jsx)(Rr.d, {
                className: "ChooseRandomNameButton",
                onClick: () => {
                  oL((0, Pr.d)())
                },
                children: (0, yr.jsx)(br.d, {
                  name: "dice",
                  className: "ChooseRandomNameIcon"
                })
              }), !jr.featureFlags.canChangeName && (0, yr.jsx)("div", {
                className: "EnterName NoInput",
                children: (0, Pr.c)(gr, !jr.featureFlags.canSeeRealPlayerNames)
              })]
            }), (0, yr.jsx)(Rr.d, {
              className: "ChooseNameButton",
              disabled: NL || gr === wr.getPlayerName(),
              onClick: () => {
                gr.length < Pr.h ? Yr(Sr("homePage:changeNameMinLengthError", {
                  length: Pr.h
                })) : gr.length > Pr.f ? Yr(Sr("homePage:changeNameMaxLengthError", {
                  length: Pr.f
                })) : (yL(!0), Yr(null), (0, Tr.j)(wr, gr).then((rr => {
                  yL(!1), "taken" === rr.outcome ? Yr(Sr("homePage:nameTaken")) : "refused" === rr.outcome ? Yr(rr.message) : "failed" === rr.outcome && Yr(Sr((0, Tr.g)(rr.failure)))
                })))
              },
              children: Sr("general:choose")
            })]
          }), lr && (0, yr.jsx)("div", {
            className: "ChooseAccNameError",
            children: lr
          })]
        }), (0, yr.jsx)(Hr.c, {
          label: (() => {
            if ((0, lL.n)(qr)) {
              const rr = (0, kr.m)(Nr.code, "general:timeLeft"),
                Lr = (0, dr.mb)(rr, Date.now(), qr + lL.j);
              return `${Sr("settingsMenu:hideSocialLocation")} (${Sr("general:timeLeft",{time:Lr})})`
            }
            return Sr("settingsMenu:hideSocialLocation")
          })(),
          onClick: () => {
            const rr = !(0, lL.n)(qr);
            (0, uL.reportAnalyticsClick)({
              id: "social.hide_location",
              value: rr ? "on" : "off"
            }), BL(!0), Ar.c.setHideSocialLocation(wr, rr).then((() => {
              Er.d.set({
                hideSocialLocationFrom: rr ? Date.now() : null
              })
            })).finally((() => {
              BL(!1)
            }))
          },
          checked: (0, lL.n)(qr),
          disabled: qL
        }), WL && (0, yr.jsxs)("div", {
          className: "SettingBox AccountSettingsSocialLinks",
          children: [(0, yr.jsx)("div", {
            className: "AccountSettingsLabel",
            children: Sr("settingsMenu:socialLinks")
          }), nL && (0, yr.jsx)(ur.e, {}), !nL && (0, yr.jsx)(fL.b, {
            socialLinks: FL,
            editable: !0,
            userContext: wr,
            onLinksUpdated: PL
          })]
        }), (0, yr.jsxs)("div", {
          className: "SettingBox",
          children: [(0, yr.jsx)("div", {
            className: "AccountSettingsLabel",
            children: Sr(EL ? "auth:loginOrSwitchAccount" : "auth:login")
          }), vL && (0, yr.jsx)(ur.e, {}), !vL && 0 === jL.length && (0, yr.jsx)("div", {
            className: "NoLoginOptions",
            children: Sr("auth:noLoginOptions")
          }), !vL && jL.length > 0 && "crazygames" !== ir.siteUsed && (0, yr.jsx)("div", {
            className: "AccountSettingsLoginButtons",
            children: jL
          }), !vL && jL.length > 0 && "crazygames" === ir.siteUsed && (0, yr.jsxs)("div", {
            className: "AccountSettingsLoginButtons",
            children: [jL[0], jL.length > 1 && (0, yr.jsxs)(yr.Fragment, {
              children: [(0, yr.jsxs)("div", {
                className: "LegacyLoginOptionsHeader",
                children: [(0, yr.jsx)("span", {
                  className: "LegacyLoginOptionsTitle",
                  children: Sr("auth:legacyLoginOptions")
                }), (0, yr.jsx)(cL.e, {
                  className: "LegacyLoginOptionsInfoIcon",
                  hoverInfo: Sr("auth:legacyLoginOptionsInfo")
                })]
              }), (0, yr.jsx)("div", {
                className: "LegacyAccountSettingsLoginButtons",
                children: jL.slice(1)
              })]
            })]
          }), jr.featureFlags.useLogin && (null !== wr.loggedInInfo || wr.isLoggedIn()) && (0, yr.jsxs)(yr.Fragment, {
            children: [(0, yr.jsx)("div", {
              className: "AccountSettingsLoginDivider"
            }), (0, yr.jsxs)(Rr.F, {
              onClick: () => {
                (0, Dr.g)(wr.whamm)
              },
              analyticsClick: {
                id: "auth.sign_out",
                value: wr.type
              },
              className: "AccountSettingsSignedInButton",
              children: [(0, yr.jsx)(br.d, {
                name: "right-from-bracket"
              }), Sr("auth:signOut")]
            })]
          })]
        }), null !== SL && (0, yr.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, yr.jsx)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: (0, yr.jsx)(Xr.e, {
              tierId: SL.tier
            })
          }), (0, yr.jsx)(wL, {
            showing: sr
          })]
        }), !CL && Br && (0, yr.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, yr.jsx)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: (0, yr.jsx)(Xr.e, {
              tierId: zr.id
            })
          }), null !== bL && (0, yr.jsx)(mr, {
            className: "AccountSettingsSuperRankRetired SmallTextBold",
            until: bL
          }), (0, yr.jsxs)("div", {
            className: "AccountSettingsSuperRankProlongContainer",
            children: [(0, yr.jsxs)(Rr.j, {
              className: "AccountSettingsSuperRankProlong",
              onClick: () => {
                (0, xL.o)({
                  mode: "self",
                  source: "accountSettings",
                  openItem: "superRank"
                })
              },
              children: [(0, yr.jsx)(Xr.f, {}), Sr(null !== bL ? "store:upgradeToHyperRank" : LL.getKey)]
            }), KL]
          }), (0, yr.jsx)(TL, {
            ...ar
          })]
        }), CL && (0, yr.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, yr.jsxs)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: [(0, yr.jsx)(Xr.e, {
              tierId: zr.id
            }), RL && (0, yr.jsxs)("div", {
              className: "AccountSettingsSuperRankTimeLeft",
              children: ["(", RL, ")"]
            })]
          }), kL && (0, yr.jsx)(wL, {
            showing: sr
          }), Br && rL && (0, yr.jsxs)("div", {
            className: "AccountSettingsSuperRankProlongContainer",
            children: [!(0, dr.Wc)(wr.superRankInfo) && (0, yr.jsxs)(Rr.j, {
              className: "AccountSettingsSuperRankProlong",
              loading: tL,
              onClick: () => {
                sL(Ur.id, null)
              },
              children: [(0, yr.jsx)(Xr.f, {}), Sr("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
                days: Ur.product.days,
                price: Ur.price
              })]
            }), KL]
          }), pL && (0, yr.jsx)("div", {
            className: "AccountSettingsSuperRankProlongError SmallTextBold",
            children: Sr(pL.translationKey)
          }), (0, yr.jsx)(TL, {
            ...ar
          })]
        }), (0, yr.jsx)(YL, {
          showing: sr
        }), jr.featureFlags.useSocialFeatures && (0, yr.jsx)(zL, {
          showing: sr
        }), (0, yr.jsxs)("div", {
          className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
          children: [(0, yr.jsxs)("div", {
            className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
            children: [(0, yr.jsx)("div", {
              className: "AccountSettingsDeleteAccountButtonTitle",
              children: Sr(rt(HL, EL))
            }), (0, ir.isDiscordClient)() && (0, yr.jsx)("div", {
              className: "AccountSettingsDeleteAccountButtonTitle",
              children: Sr("auth:discordActivityKickWarning")
            }), (0, yr.jsx)(ML, {
              showing: sr
            })]
          }), (0, yr.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: Sr(HL ? "auth:deleteGuestAccountWarning" : "auth:deleteAccountLossWarning")
          })]
        })]
      })
    }));

    function rt(rr, Lr) {
      return rr ? Lr ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountWarning" : "auth:deleteAccountButtonTitle"
    }
    var Lt = tr(35831),
      tt = tr(4672),
      pt = tr(1660),
      st = tr(2282),
      Kt = tr(10305),
      Ct = tr(35834);

    function bt() {
      const {
        t: rr
      } = (0, kr.z)();
      return (0, st.i)("localPlayerAlive") ? (0, yr.jsx)(Kt.c, {
        icon: "camera-alt",
        title: rr("screenshotMode:title"),
        sub: rr("screenshotMode:entrySub"),
        onClick: Ct.i
      }) : null
    }
    var kt = tr(35848);
    const St = (0, pr.memo)((function(rr) {
        let {
          inGame: Lr
        } = rr;
        const {
          t: tr,
          selectedLanguage: pr
        } = (0, kr.z)(), {
          clientEscMenuOptions: sr,
          showDebugOverlay: Kr,
          isTouchScreen: Cr
        } = (0, Er.q)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), br = (0, wr.g)("hideCoordinates");
        let Sr = "settingsMenu:showCoordinates",
          Rr = "settingsMenu:showChunkCoordinates";

        function Nr(rr) {
          const Lr = new Intl.DisplayNames([rr], {
            type: "language"
          }).of(rr);
          return Lr.charAt(0).toUpperCase() + Lr.slice(1)
        }
        return br && (Sr = "settingsMenu:showCoordinatesHidden", Rr = "settingsMenu:showChunkCoordinatesHidden"), (0, yr.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [Lr && jr.featureFlags.canUseInviteLinks && (0, yr.jsxs)("div", {
            className: "SettingBox",
            children: [(0, yr.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: tr("settingsMenu:inviteLink")
            }), (0, yr.jsx)(Lt.g, {})]
          }), (0, yr.jsxs)("div", {
            className: "SettingBox",
            children: [(0, yr.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: tr("settingsMenu:language")
            }), (0, yr.jsx)(tt.b, {
              options: Object.entries(kr.h).map((rr => {
                let [Lr, tr] = rr;
                return {
                  label: (0, yr.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, yr.jsx)("img", {
                      src: tr.flagImg,
                      alt: "flag"
                    }), (0, yr.jsxs)("span", {
                      children: [Nr(Lr), " ", (0, yr.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", Lr, ")"]
                      })]
                    })]
                  }),
                  value: Lr
                }
              })),
              value: pr.code,
              onChange: rr => {
                kL.d.get().setCurrentLanguage(rr.value)
              }
            })]
          }), Lr && Cr && (0, kt.b)() && (0, yr.jsx)(bt, {}), !(0, jr.isMobileApp)() && (0, pt.h)() && jr.featureFlags.useForceRotateForceFullscreenOverlay && (0, yr.jsx)(Hr.c, {
            label: tr("settingsMenu:disableFullscreenMode"),
            checked: sr.disableFullscreen,
            onClick: rr => {
              Er.d.setClientEscMenuOptions({
                disableFullscreen: rr
              })
            }
          }), (0, yr.jsx)(Hr.c, {
            label: tr(Sr),
            checked: sr.showCoordinates,
            onClick: rr => {
              Er.d.setClientEscMenuOptions({
                showCoordinates: rr
              })
            },
            disabled: br
          }), (0, yr.jsx)(Hr.c, {
            label: tr(Rr),
            checked: sr.showChunkCoordinates,
            onClick: rr => {
              Er.d.setClientEscMenuOptions({
                showChunkCoordinates: rr
              })
            },
            disabled: br
          }), (0, yr.jsx)(Hr.c, {
            label: tr("settingsMenu:showFps"),
            checked: sr.showFPS,
            onClick: rr => {
              Er.d.setClientEscMenuOptions({
                showFPS: rr
              })
            }
          }), (0, yr.jsx)(Hr.c, {
            label: tr("settingsMenu:disableBunnyHopping"),
            checked: sr.disableBunnyHopping,
            onClick: rr => {
              Er.d.setClientEscMenuOptions({
                disableBunnyHopping: rr
              })
            }
          }), (0, oL.s)() && (0, yr.jsx)(Hr.c, {
            label: tr("settingsMenu:showChat"),
            checked: sr.showChat,
            onClick: rr => {
              Er.d.setClientEscMenuOptions({
                showChat: rr
              })
            }
          }), (0, yr.jsx)(Hr.c, {
            label: tr("settingsMenu:showDebugOverlay"),
            checked: Kr,
            onClick: rr => {
              Er.d.set({
                showDebugOverlay: rr
              })
            }
          }), jr.featureFlags.useSocialFeatures && (0, yr.jsx)(Hr.c, {
            label: tr("settingsMenu:showFriendOnlineToasts"),
            checked: sr.showFriendOnlineToasts,
            onClick: rr => {
              Er.d.setClientEscMenuOptions({
                showFriendOnlineToasts: rr
              })
            }
          }), (0, yr.jsx)(Hr.c, {
            label: tr("settingsMenu:showNewItemIndicator"),
            checked: sr.showNewItemIndicator,
            onClick: rr => {
              Er.d.setClientEscMenuOptions({
                showNewItemIndicator: rr
              })
            }
          }), (0, yr.jsx)(Hr.c, {
            label: tr("settingsMenu:showTeamSymbols"),
            checked: sr.showTeamSymbols,
            onClick: rr => {
              Er.d.setClientEscMenuOptions({
                showTeamSymbols: rr
              })
            },
            circleInfoText: tr("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      Rt = (0, pr.memo)((function() {
        const {
          t: rr
        } = (0, kr.z)(), {
          soundVolume: Lr,
          musicVolume: tr,
          clientEscMenuOptions: pr
        } = (0, Er.q)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, yr.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, yr.jsx)(Hr.g, {
            name: rr("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: tr,
            onChange: rr => {
              Er.d.set({
                musicVolume: Math.round(100 * rr) / 100
              })
            },
            format: rr => rr.toFixed(2)
          }), (0, yr.jsx)(Hr.g, {
            name: rr("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Lr,
            onChange: rr => {
              Er.d.set({
                soundVolume: Math.round(100 * rr) / 100
              })
            },
            format: rr => rr.toFixed(2)
          }), (0, yr.jsx)(Hr.c, {
            label: rr("settingsMenu:showSoundDirections"),
            checked: pr.showSoundDirections,
            onClick: rr => {
              Er.d.setClientEscMenuOptions({
                showSoundDirections: rr
              })
            },
            circleInfoText: rr("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var Nt = tr(824),
      yt = tr(1669),
      qt = tr(3581),
      Bt = tr(3565),
      et = tr(5079);
    const Zt = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function vt() {
      const {
        t: rr
      } = (0, kr.z)(), Lr = (0, et.d)(), {
        mobilePushNotificationsCanAsk: tr
      } = (0, Er.q)(["mobilePushNotificationsCanAsk"]), [sr, Kr] = (0, pr.useState)(null), [Cr, br] = (0, pr.useState)(!1), [Sr, Nr] = (0, pr.useState)(null), [qr, Br] = (0, pr.useState)(!1), ar = (0, pr.useCallback)((() => {
        (0, qt.c)().then((rr => {
          Lr.current && (Kr(rr), br(!1))
        })).catch((rr => {
          console.error("Failed to load push notification targets:", rr), Lr.current && br(!0)
        }))
      }), [Lr]), er = (0, pr.useCallback)((() => {
        (0, Bt.i)().then((rr => {
          Lr.current && Nr((() => rr))
        }))
      }), [Lr]);
      (0, pr.useEffect)((() => {
        ar()
      }), [ar]), (0, pr.useEffect)((() => {
        er()
      }), [er, tr]), (0, yt.d)(qt.e, ar);
      const Zr = null === sr ? [] : Object.keys(Zt).filter((rr => sr[rr] > 0));
      return (0, yr.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, yr.jsx)("div", {
          className: "SliderText",
          children: rr("notificationSettings:pushNotifications")
        }), null === sr && Cr && (0, yr.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: rr("notificationSettings:pushTargetsLoadFailed")
        }), null !== sr && 0 === Zr.length && (0, yr.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: rr("notificationSettings:pushTargetsNone")
        }), Zr.length > 0 && (0, yr.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: Zr.map((Lr => {
            var tr;
            return (0, yr.jsx)("li", {
              children: rr(Zt[Lr], {
                count: null !== (tr = null === sr || void 0 === sr ? void 0 : sr[Lr]) && void 0 !== tr ? tr : 0
              })
            }, Lr)
          }))
        }), null !== Sr && (0, yr.jsx)(Rr.d, {
          className: "PushNotificationSettingsButton",
          loading: qr,
          onClick: () => {
            Br(!0), Sr().catch((rr => {
              console.error("Failed to turn on push notifications:", rr)
            })).finally((() => {
              Lr.current && (Br(!1), er())
            }))
          },
          children: rr("notificationSettings:pushTurnOn")
        })]
      })
    }
    var wt = tr(3831),
      xt = tr(3552),
      jt = tr(2157),
      gt = tr(50);
    async function ct() {
      return "dailyDropReminderAsked_" + (await nr.userContextManager.getCurrentUserContext()).whamm
    }

    function lt(rr) {
      return async function(rr) {
        if (rr.remindersOn || (0, Er.g)(Er.d.get("gameState"))) return null;
        const Lr = await ct();
        if (null !== gt.h.getItem(Lr)) return null;
        const [tr, pr] = await Promise.all([(0, Bt.i)().catch((rr => (console.error("Couldn't tell whether this device can take push notifications:", rr), null))), ft()]);
        if (null === tr && !pr) return null;
        if (null !== tr && ((0, xt.d)() || (0, Bt.l)())) return null;
        return {
          askedKey: Lr,
          requester: tr
        }
      }(rr).catch((rr => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", rr), null)))
    }

    function ft() {
      return (0, qt.c)().then((rr => rr.app + rr.browser + rr.msnPlay > 0), (rr => (console.error("Couldn't tell where push notifications reach this account:", rr), !0)))
    }
    async function ut(rr) {
      const Lr = (0, wt.s)({
          remindersOn: !0
        }),
        tr = null === rr ? Promise.resolve() : rr(),
        [pr, sr] = await Promise.allSettled([Lr, tr]);
      "rejected" === pr.status && console.error("Failed to turn on Lucky Skin Block reminders:", pr.reason), "rejected" === sr.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", sr.reason), "rejected" !== pr.status && "rejected" !== sr.status || jt.g.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const Ht = {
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
      Et = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function Yt(rr) {
      let {
        setting: Lr,
        value: tr
      } = rr;
      const {
        t: sr
      } = (0, kr.z)(), Kr = (0, et.d)(), [br, Sr] = (0, pr.useState)(null), [Rr, Nr] = (0, pr.useState)(!1), [qr, Br] = (0, pr.useState)(null);
      return (0, pr.useEffect)((() => {
        "remindersOn" === Lr && (0, Bt.i)().then((rr => {
          Kr.current && Br((() => rr))
        }), (rr => {
          console.error("Couldn't tell whether this device can take push notifications:", rr)
        }))
      }), [Lr, Kr]), (0, yr.jsx)(Hr.c, {
        className: Cr()({
          DailyDropSettingFailed: Rr
        }),
        label: sr(Et[Lr].label),
        checked: null !== br && void 0 !== br ? br : tr,
        note: Rr ? sr("dailyDrop:settingFailed") : void 0,
        onClick: rr => {
          null === br && (Sr(rr), Nr(!1), rr && null !== qr && qr().catch((rr => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", rr)
          })), (0, wt.q)("daily_drop.setting", `${Et[Lr].reportAs}_${rr?"on":"off"}`), "remindersOn" === Lr && ct().then((rr => {
            gt.h.setItem(rr, !0)
          }), (rr => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", rr)
          })), (0, wt.s)("hidden" === Lr ? {
            hidden: rr
          } : {
            remindersOn: rr
          }).catch((rr => {
            console.error(`Failed to save the Lucky Skin Block's ${Lr} setting:`, rr), Kr.current && Nr(!0)
          })).finally((() => {
            Kr.current && Sr(null)
          })))
        }
      })
    }
    const Ft = (0, pr.memo)((function() {
      const {
        t: rr
      } = (0, kr.z)(), {
        clientEscMenuOptions: Lr
      } = (0, Er.q)(["clientEscMenuOptions"]), {
        userContext: tr
      } = (0, vr.b)(), pr = tr.dailyDrop;
      return (0, yr.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [jr.featureFlags.useSocialFeatures && (0, yr.jsx)(Hr.e, {
          label: rr("notificationSettings:friendRequests"),
          options: Nt.d.map((Lr => ({
            value: Lr,
            label: rr(Ht[Lr].label)
          }))),
          value: Lr.friendRequestNotifications,
          onChange: rr => {
            Er.d.setClientEscMenuOptions({
              friendRequestNotifications: rr
            })
          },
          circleInfoText: (0, yr.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: Nt.d.map((Lr => (0, yr.jsxs)("div", {
              children: [(0, yr.jsx)("b", {
                children: rr(Ht[Lr].label)
              }), ": ", rr(Ht[Lr].info)]
            }, Lr)))
          })
        }), null !== pr && (0, yr.jsxs)(yr.Fragment, {
          children: [(0, yr.jsx)(Yt, {
            setting: "remindersOn",
            value: pr.remindersOn
          }), (0, yr.jsx)(Yt, {
            setting: "hidden",
            value: pr.hidden
          })]
        }), (0, yr.jsx)(vt, {})]
      })
    }));
    var it = tr(5632),
      nt = tr(192),
      Dt = tr(359),
      Tt = tr(4178),
      Jt = tr(4176),
      Wt = tr(35851),
      Pt = tr(674),
      ot = tr(33),
      Ot = tr(846),
      At = tr(858),
      dt = tr(848);

    function It() {
      const {
        t: rr
      } = (0, kr.z)(), {
        clientEscMenuOptions: Lr
      } = (0, Er.q)(["clientEscMenuOptions"]), tr = (0, dt.j)(Ot.y), sr = (0, pr.useRef)({
        landscape: !1,
        portrait: !1
      });
      sr.current.landscape ||= (0, At.d)(), sr.current.portrait ||= (0, At.g)();
      const Kr = function(rr, Lr, tr) {
        return rr ? Lr ? ["portrait", "landscape"] : ["portrait"] : tr ? ["landscape", "portrait"] : ["landscape"]
      }(tr, sr.current.landscape, sr.current.portrait);
      return (0, yr.jsx)(yr.Fragment, {
        children: Kr.map((tr => {
          const pr = function(rr) {
              return "portrait" === rr ? "cameraFOVPortrait" : "cameraFOV"
            }(tr),
            sr = "portrait" === tr || Kr.length > 1,
            Cr = rr("portrait" === tr ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, yr.jsx)(Hr.g, {
            name: sr ? `${rr("settingsMenu:fieldOfView")} (${Cr})` : rr("settingsMenu:fieldOfView"),
            min: Ot.j,
            max: Ot.f,
            step: 1,
            initValue: Lr[pr],
            onChange: rr => {
              Er.d.setClientEscMenuOptions("cameraFOVPortrait" === pr ? {
                cameraFOVPortrait: rr
              } : {
                cameraFOV: rr
              })
            }
          }, tr)
        }))
      })
    }
    var Xt = tr(693),
      Mt = tr(5431);
    const ht = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function mt(rr) {
      return ht.has(rr) ? gr.gameBridge.lookup("iH", null) : null
    }

    function Gt(rr) {
      if (!(0, Pt.R)(Er.d.get("clientEscMenuOptions")[rr])) return Er.d.get("clientEscMenuOptions")[rr];
      const Lr = mt(rr);
      return null !== Lr ? Lr[ht.get(rr)] : gt.h.getItem(rr)
    }

    function Qt(rr, Lr) {
      if ("useTouchControls" === rr) return void(0, Mt.e)(Lr);
      rr in Er.d.get("clientEscMenuOptions") && Er.d.setClientEscMenuOptions({
        [rr]: Lr
      });
      const tr = mt(rr);
      null !== tr && gr.gameBridge.send("setChunkAddDistance", {
        ...tr,
        [ht.get(rr)]: Lr
      }), gt.h.setItem(rr, Lr)
    }
    var Vt = tr(5550),
      zt = tr(35855);

    function Ut() {
      var rr;
      const {
        t: Lr
      } = (0, kr.z)(), {
        clientEscMenuOptions: tr
      } = (0, Er.q)(["clientEscMenuOptions"]), [sr, Kr] = (0, pr.useState)(!1), [Cr, br] = (0, pr.useState)(!1), Sr = () => {
        Kr((0, zt.v)()), br((0, Vt.f)("pixelScale"))
      };
      let Rr;
      if ((0, pr.useEffect)((() => (Sr(), (0, zt.A)(Sr))), []), (0, yt.d)("appManagerUpdated|clientEscMenuOptions", Sr), Xt.E) {
        Rr = tr.pixelSmoothing && (Cr || sr) ? (0, yr.jsx)(rp, {
          on: !Cr
        }) : null
      }
      return (0, yr.jsx)(Hr.g, {
        name: Lr("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (rr = tr.pixelScale) && void 0 !== rr ? rr : 1,
        onChange: rr => {
          const Lr = rr !== Er.d.get("clientEscMenuOptions").pixelScale || (0, zt.s)();
          Lr && (0, Vt.h)("pixelScale"), Er.d.setClientEscMenuOptions({
            pixelScale: rr
          }), Lr && (0, zt.g)()
        },
        circleInfoText: Lr("settingsMenu:pixelScaleInfo"),
        note: sr ? Lr("settingsMenu:pixelScaleLowered") : void 0,
        format: rr => `${rr}x`,
        labelAction: Rr
      })
    }

    function rp(rr) {
      let {
        on: Lr
      } = rr;
      const {
        t: tr
      } = (0, kr.z)();
      return (0, yr.jsx)(Rr.I, {
        ariaLabel: tr("settingsMenu:pixelScaleAutoLabel"),
        active: Lr,
        pressed: Lr,
        onClick: () => {
          Lr ? (0, Vt.h)("pixelScale") : ((0, Vt.d)("pixelScale"), Er.d.setClientEscMenuOptions({
            pixelScale: (0, jr.getDeviceDefaultPixelScale)()
          })), (0, zt.g)()
        },
        children: tr("settingsMenu:pixelScaleAuto")
      })
    }
    var Lp = tr(35873),
      tp = tr(5626),
      pp = tr(35879);

    function sp(rr) {
      let {
        hitFreeze: Lr,
        hitFreezeFull: tr
      } = rr;
      return Lr ? tr ? "full" : "light" : "off"
    }

    function Kp(rr) {
      var Lr, sr, Kr;
      let {
        minChunkAddDist: br,
        getValue: Sr,
        onChange: Rr,
        setApplySettingsCallback: Nr
      } = rr;
      const {
        t: qr
      } = (0, kr.z)(), {
        clientEscMenuOptions: Br
      } = (0, Er.q)(["clientEscMenuOptions", "showDistantNametags"]), ar = (0, pr.useRef)(Sr("showFog")), er = (0, pr.useRef)(Br.antiAliasing), Zr = (0, pr.useRef)(Br.useWebGpu), [vr, xr] = (0, pr.useState)(null), [gr, cr] = (0, pr.useState)(!1), [lr, fr] = (0, pr.useState)((() => (0, Jt.e)(jr.featureFlags.settings.canUseShaderPacks))), [ur] = (0, pr.useState)((() => Er.d.isWebGpuDefaultOff())), [Fr] = (0, pr.useState)(Dt.m), [ir] = (0, pr.useState)((() => !0 === gt.h.getItem(OL.cc))), [nr] = (0, pr.useState)((() => Er.d.isWebGpuOnStored()));
      (0, pr.useEffect)((() => {
        let rr = !1;
        return (0, jr.hasUsableWebGpuAdapter)().then((async Lr => {
          const tr = ir || nr,
            pr = !Lr && Xt.E && await (0, pp.d)(tr);
          rr || (xr(Lr || pr), cr(pr))
        })), (0, Jt.j)(jr.featureFlags.settings.canUseShaderPacks) && (0, Tt.h)().then((async Lr => {
          const pr = null !== Lr && await async function(rr) {
            const [{
              isShaderPackActive: Lr
            }, {
              loadPageShaderPackCompiler: pr
            }] = await Promise.all([tr.e(163).then((() => tr(7938))), Promise.all([tr.e(95), tr.e(158)]).then((() => tr(7898)))]);
            return Lr(rr, await pr())
          }(Lr);
          rr || fr(pr)
        })), () => {
          rr = !0
        }
      }), [ir, nr]);
      const Dr = (!(lr && !ir) || !gr) && vr,
        Tr = function(rr, Lr, tr, pr, sr) {
          return (0, Wt.d)(tr, pr) && !0 === Lr ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== Lr ? "settingsMenu:newWebGpu" : sr ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: rr && !1 !== Lr,
            disabled: !0 !== Lr
          }
        }(Br.useWebGpu, Dr, lr, ur, Fr),
        Jr = (Br.useWebGpu || (0, Wt.d)(lr, ur)) && lr && !0 === Dr,
        Wr = (0, wr.g)("lightingOverride"),
        Pr = !(0, Pt.R)(Wr);
      let or = "settingsMenu:enableLighting";
      Pr && (or = Wr ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const Or = rr => {
          var Lr, tr, pr;
          const sr = null !== (Lr = rr.showFog) && void 0 !== Lr ? Lr : Sr("showFog"),
            Kr = null !== (tr = rr.antiAliasing) && void 0 !== tr ? tr : Br.antiAliasing,
            Cr = null !== (pr = rr.useWebGpu) && void 0 !== pr ? pr : Br.useWebGpu,
            br = !Xt.E && sr !== ar.current || Kr !== er.current || Cr !== Zr.current;
          Nr(br ? () => Hr.i : null)
        },
        Ar = (0, wr.g)("fogChunkDistanceOverride"),
        dr = (0, wr.g)("fogBlockDistanceOverride"),
        Ir = !(0, Pt.R)(Ar) || !(0, Pt.R)(dr),
        Xr = Ir ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [Mr, hr] = (0, it.c)(br),
        [mr, Gr] = (0, tp.f)(br),
        Qr = qr("settingsMenu:chunkLoadDistanceDeviceLimit"),
        Vr = mr < Mr,
        zr = Math.min(null !== (Lr = Sr("chunkHorizAddDist")) && void 0 !== Lr ? Lr : br[0], mr),
        Ur = !Ir && function(rr, Lr) {
          return !0 === rr.showFog && rr.fogChunkDistance > Lr
        }(Br, zr);
      return (0, yr.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, yr.jsx)(Hr.g, {
          name: qr("settingsMenu:horizontalChunkLoadDistance"),
          min: br[0],
          max: Mr,
          selectableMax: mr,
          cappedNote: Qr,
          step: 1,
          initValue: zr,
          onChange: rr => {
            !0 === Sr("showFog") && rr < Sr("fogChunkDistance") && Rr("fogChunkDistance", rr), Rr("chunkHorizAddDist", rr), ot.l.qN("updatedChunkLoadDist")
          },
          circleInfoText: qr("settingsMenu:chunkLoadDistanceInfo")
        }), (0, yr.jsx)(Hr.g, {
          name: qr("settingsMenu:verticalChunkLoadDistance"),
          min: br[1],
          max: hr,
          selectableMax: Gr,
          cappedNote: Vr ? void 0 : Qr,
          step: 1,
          initValue: Math.min(null !== (sr = Sr("chunkVertAddDist")) && void 0 !== sr ? sr : br[1], Gr),
          onChange: rr => {
            Rr("chunkVertAddDist", rr), ot.l.qN("updatedChunkLoadDist")
          },
          circleInfoText: qr("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, yr.jsx)(Hr.c, {
          label: qr("settingsMenu:chunkFadeIn"),
          checked: Br.chunkFadeIn,
          onClick: rr => {
            Er.d.setClientEscMenuOptions({
              chunkFadeIn: rr
            })
          },
          circleInfoText: qr("settingsMenu:chunkFadeInInfo")
        }), Yr.devTools.supports("chunkBorders") && (0, yr.jsx)(Hr.c, {
          label: qr("settingsMenu:showChunkBorders"),
          checked: Br.showChunkBorders,
          onClick: rr => {
            Er.d.setClientEscMenuOptions({
              showChunkBorders: rr
            })
          },
          circleInfoText: qr("settingsMenu:showChunkBordersInfo")
        }), (0, yr.jsx)(Hr.c, {
          label: qr(or),
          checked: Br.enableLighting,
          onClick: rr => {
            Er.d.setClientEscMenuOptions({
              enableLighting: rr
            })
          },
          disabled: Pr
        }), (0, yr.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, yr.jsx)(Hr.c, {
            label: qr(Xr),
            checked: Br.showFog,
            onClick: rr => {
              Or({
                showFog: rr
              }), Er.d.setClientEscMenuOptions({
                showFog: rr
              })
            },
            disabled: Ir,
            className: Cr()({
              SettingBoxWarning: Ur
            })
          }), (0, yr.jsx)(Hr.g, {
            name: qr("settingsMenu:fogChunkDistance"),
            min: br[0],
            max: nt.i.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (Kr = Br.fogChunkDistance) && void 0 !== Kr ? Kr : br[0],
            onChange: rr => {
              Er.d.setClientEscMenuOptions({
                fogChunkDistance: rr
              }), ot.l.qN("fogChunkDistanceChanged", rr)
            },
            circleInfoText: qr("settingsMenu:fogChunkDistanceInfo"),
            disabled: Ir || !1 === Sr("showFog"),
            className: Cr()({
              SettingBoxWarning: Ur
            })
          }), Ur && (0, yr.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: qr("settingsMenu:fogChunkDistanceInfo")
          })]
        }), !Xt.E && (0, yr.jsx)(Hr.c, {
          label: qr(Jr ? "settingsMenu:disableBlockTextureAtlasUnavailableWithShaderPack" : "settingsMenu:disableBlockTextureAtlas"),
          checked: !Jr && Br.disableTexAtlas,
          onClick: rr => {
            Er.d.setClientEscMenuOptions({
              disableTexAtlas: rr
            })
          },
          circleInfoText: qr("settingsMenu:disableBlockTextureAtlasInfo"),
          disabled: Jr
        }), (0, yr.jsx)(It, {}), (0, yr.jsx)(Hr.c, {
          label: qr("settingsMenu:disableViewBobbing"),
          checked: Br.disableBobbing,
          onClick: rr => {
            Er.d.setClientEscMenuOptions({
              disableBobbing: rr
            })
          },
          circleInfoText: qr("settingsMenu:disableViewBobbingInfo")
        }), Xt.E && (0, yr.jsx)(Hr.e, {
          label: qr("settingsMenu:hitFreeze"),
          options: [{
            value: "off",
            label: qr("general:off")
          }, {
            value: "light",
            label: qr("settingsMenu:hitFreezeLight")
          }, {
            value: "full",
            label: qr("settingsMenu:hitFreezeFull")
          }],
          value: sp(Br),
          onChange: rr => {
            Er.d.setClientEscMenuOptions({
              hitFreeze: "off" !== rr,
              hitFreezeFull: "full" === rr
            })
          },
          circleInfoText: qr("settingsMenu:hitFreezeInfo")
        }), (0, yr.jsx)(Hr.c, {
          label: qr("settingsMenu:antiAliasing"),
          checked: Br.antiAliasing,
          onClick: rr => {
            Or({
              antiAliasing: rr
            }), (0, Vt.h)("antiAliasing"), Er.d.setClientEscMenuOptions({
              antiAliasing: rr
            })
          },
          circleInfoText: qr("settingsMenu:antiAliasingInfo")
        }), (0, yr.jsx)(Ut, {}), (0, yr.jsx)(Hr.c, {
          label: qr("settingsMenu:pixelSmoothing"),
          checked: Br.pixelSmoothing,
          onClick: rr => {
            Er.d.setClientEscMenuOptions({
              pixelSmoothing: rr
            })
          },
          circleInfoText: qr("settingsMenu:pixelSmoothingInfo")
        }), Xt.E && (0, yr.jsx)(Hr.c, {
          label: qr("settingsMenu:distantNametags"),
          checked: (0, Lp.c)(),
          onClick: rr => {
            Er.d.set({
              showDistantNametags: rr
            })
          },
          circleInfoText: qr("settingsMenu:distantNametagsInfo")
        }), (0, yr.jsx)(Hr.c, {
          label: qr(Tr.translationKey),
          checked: Tr.checked,
          onClick: rr => {
            Or({
              useWebGpu: rr
            }), Er.d.setClientEscMenuOptions({
              useWebGpu: rr
            })
          },
          circleInfoText: qr("settingsMenu:newWebGpuInfo"),
          disabled: Tr.disabled
        })]
      })
    }
    var Cp = tr(5545),
      bp = tr(10273),
      kp = tr(35886),
      Sp = tr(10285),
      Rp = tr(10337),
      Np = tr(35892);
    const yp = {
        color: 16777215,
        name: "white"
      },
      qp = {
        color: 0,
        name: "black"
      },
      Bp = [yp, {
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
      }, qp],
      ap = [qp, yp];

    function ep(rr) {
      return `${rr} px`
    }

    function Zp(rr) {
      return `${rr}%`
    }

    function vp(rr) {
      let {
        settings: Lr,
        onChange: tr
      } = rr;
      const {
        t: pr
      } = (0, kr.z)(), sr = (rr, pr) => {
        tr((0, Np.t)(Lr, rr, pr))
      }, Kr = function(rr, tr) {
        let pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ep;
        const {
          min: Kr,
          max: Cr,
          step: br
        } = Np.b[rr];
        return (0, yr.jsx)(Hr.g, {
          name: tr,
          min: Kr,
          max: Cr,
          step: br,
          initValue: Lr[rr],
          format: pr,
          onChange: Lr => {
            sr(rr, Lr)
          }
        }, rr)
      }, Cr = (rr, tr, Kr) => (0, yr.jsx)(Rp.c, {
        label: rr,
        value: (0, Np.k)(Lr[tr]),
        swatches: Kr.map((rr => {
          let {
            color: Lr,
            name: tr
          } = rr;
          return {
            colour: (0, Np.k)(Lr),
            label: pr(`crosshairSettings:color_${tr}`)
          }
        })),
        customLabel: pr("crosshairSettings:customColor"),
        onChange: rr => {
          const Lr = (0, Np.m)(rr);
          null !== Lr && sr(tr, Lr)
        }
      }), br = ["lines", "dot", "circle"].filter((rr => Lr[rr])), Sr = (rr, tr, pr) => (0, yr.jsx)(Hr.c, {
        label: tr,
        checked: Lr[rr],
        disabled: 1 === br.length && br[0] === rr,
        circleInfoText: pr,
        onClick: Lr => {
          sr(rr, Lr)
        }
      }, rr), Rr = "shapes" === Lr.style;
      return (0, yr.jsxs)(yr.Fragment, {
        children: [(0, yr.jsx)(Hr.e, {
          label: pr("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: pr("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: pr("crosshairSettings:styleShapes")
          }],
          value: Lr.style,
          onChange: rr => {
            sr("style", rr)
          }
        }), Cr(pr("crosshairSettings:color"), "color", Bp), Kr("opacity", pr("crosshairSettings:opacity"), Zp), !Rr && Kr("size", pr("crosshairSettings:size"), Zp), Rr && (0, yr.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Sr("lines", pr("crosshairSettings:lines")), Lr.lines && Kr("lineLength", pr("crosshairSettings:lineLength")), Lr.lines && Kr("lineThickness", pr("crosshairSettings:lineThickness")), Lr.lines && Kr("gap", pr("crosshairSettings:gap")), Lr.lines && Sr("tStyle", pr("crosshairSettings:tStyle"))]
        }), Rr && (0, yr.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Sr("dot", pr("crosshairSettings:dot")), Lr.dot && Kr("dotSize", pr("crosshairSettings:dotSize"))]
        }), Rr && (0, yr.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Sr("circle", pr("crosshairSettings:circle")), Lr.circle && Kr("circleRadius", pr("crosshairSettings:circleRadius")), Lr.circle && Kr("circleThickness", pr("crosshairSettings:circleThickness"))]
        }), (0, yr.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Kr("outline", pr("crosshairSettings:outline"), (rr => rr > 0 ? ep(rr) : pr("crosshairSettings:off"))), Lr.outline > 0 && Cr(pr("crosshairSettings:outlineColor"), "outlineColor", ap)]
        }), Sr("growOnClick", pr("crosshairSettings:growOnClick")), Rr && Sr("forGuns", pr("crosshairSettings:forGuns"), pr("crosshairSettings:forGunsInfo"))]
      })
    }
    var wp = tr(1415),
      xp = tr(14283),
      jp = tr(15421),
      gp = tr(16879),
      cp = tr(17404);
    const lp = ["sky", "grass", "stone", "sand", "snow", "night"],
      fp = "4rem";

    function Hp(rr) {
      return {
        backgroundImage: `url(${rr})`,
        backgroundSize: `${fp} ${fp}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function Ep(rr) {
      return {
        ...(() => {
          switch (rr) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return Hp(xp);
            case "stone":
              return Hp(jp);
            case "sand":
              return Hp(gp);
            case "snow":
              return Hp(cp);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function Yp(rr) {
      return Object.freeze({
        ...Np.c,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...rr
      })
    }
    const Fp = [{
        id: "default",
        settings: Np.c
      }, {
        id: "cross",
        settings: Yp({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: Yp({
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
        settings: Yp({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: Yp({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: Yp({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: Yp({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: Yp({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      ip = ["growOnClick", "forGuns"];
    var np = tr(35894);

    function Dp(rr) {
      let {
        label: Lr,
        selected: tr,
        onClick: pr,
        className: sr,
        style: Kr,
        children: br
      } = rr;
      return (0, yr.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": tr,
        title: Lr,
        "aria-label": Lr,
        "data-pad-focusable": !0,
        className: Cr()("CrosshairBackdropSwatch", sr, {
          Selected: tr
        }),
        style: Kr,
        onClick: pr,
        children: br
      })
    }

    function Tp(rr) {
      let {
        backdrop: Lr,
        onChange: tr,
        game: pr
      } = rr;
      const {
        t: sr
      } = (0, kr.z)();
      return (0, yr.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": sr("crosshairSettings:background"),
        children: [pr && (0, yr.jsx)(Dp, {
          label: sr("crosshairSettings:bg_game"),
          selected: pr.selected,
          onClick: pr.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, yr.jsx)(br.d, {
            name: "cube"
          })
        }), lp.map((rr => (0, yr.jsx)(Dp, {
          label: sr(`crosshairSettings:bg_${rr}`),
          selected: !(null !== pr && void 0 !== pr && pr.selected) && rr === Lr,
          style: Ep(rr),
          onClick: () => {
            tr(rr)
          }
        }, rr)))]
      })
    }

    function Jp(rr) {
      let {
        settings: Lr,
        touch: tr,
        backdrop: pr,
        onChange: sr
      } = rr;
      const {
        t: Kr
      } = (0, kr.z)(), br = function(rr) {
        var Lr;
        return null !== (Lr = Fp.find((Lr => (0, Np.q)(Lr.settings, rr, ip)))) && void 0 !== Lr ? Lr : null
      }(Lr);
      return (0, yr.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": Kr("crosshairSettings:presets"),
        children: Fp.map((rr => {
          const kr = (null === br || void 0 === br ? void 0 : br.id) === rr.id;
          return (0, yr.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": kr,
            "data-pad-focusable": !0,
            className: Cr()("CrosshairPreset", {
              Selected: kr
            }),
            onClick: () => {
              sr(function(rr, Lr) {
                return {
                  ...Lr.settings,
                  growOnClick: rr.growOnClick,
                  forGuns: rr.forGuns
                }
              }(Lr, rr))
            },
            children: [(0, yr.jsx)("div", {
              className: "CrosshairPresetStage",
              style: Ep(pr),
              children: (0, yr.jsx)(np.b, {
                settings: rr.settings,
                touch: tr,
                inPreview: !0
              })
            }), (0, yr.jsx)("div", {
              className: "CrosshairPresetName",
              children: Kr(`crosshairSettings:preset_${rr.id}`)
            })]
          }, rr.id)
        }))
      })
    }
    var Wp = tr(1918);

    function Pp(rr, Lr) {
      const [tr, sr] = (0, pr.useState)(!1), Kr = () => {
        sr(!1)
      }, [Cr, br] = (0, pr.useState)(!1), kr = (0, pr.useRef)({
        growOnClick: rr.growOnClick,
        forGuns: rr.forGuns
      });
      (0, pr.useEffect)((() => {
        const Lr = kr.current;
        kr.current = {
          growOnClick: rr.growOnClick,
          forGuns: rr.forGuns
        }, (rr.growOnClick && !Lr.growOnClick || rr.forGuns && !Lr.forGuns) && br(!0)
      }), [rr.growOnClick, rr.forGuns]), (0, pr.useEffect)((() => {
        if (!Cr) return;
        const rr = setTimeout((() => {
          br(!1)
        }), 600);
        return () => {
          clearTimeout(rr)
        }
      }), [Cr]);
      const Sr = tr || Cr;
      return {
        view: {
          pressed: Sr,
          spread: Sr && rr.forGuns && !rr.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: rr => {
            !rr.target.closest(Lr) && (0, Wp.e)(rr.currentTarget, rr.pointerId) && sr(!0)
          },
          onPointerUp: Kr,
          onPointerCancel: Kr,
          onLostPointerCapture: Kr
        }
      }
    }

    function op(rr) {
      let {
        settings: Lr,
        touch: tr,
        backdrop: pr,
        className: sr,
        children: Kr,
        label: br
      } = rr;
      const kr = Pp(Lr, ".CrosshairStageControls");
      return (0, yr.jsxs)("div", {
        className: Cr()("CrosshairStage", sr),
        style: Ep(pr),
        ...kr.handlers,
        children: [(0, yr.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": br,
          children: (0, yr.jsx)(np.b, {
            settings: Lr,
            touch: tr,
            inPreview: !0,
            ...kr.view
          })
        }), Kr]
      })
    }
    const Op = "crosshairFullScreen";

    function Ap(rr) {
      let {
        settings: Lr,
        touch: tr,
        backdrop: Kr,
        onBackdrop: Sr,
        inGame: Nr,
        onChange: qr,
        onClose: Br
      } = rr;
      const {
        t: ar
      } = (0, kr.z)(), er = (0, pr.useRef)(null);
      (0, wp.u)("popup", er, Br),
      function(rr) {
        const Lr = (0, pr.useRef)(rr);
        Lr.current = rr, (0, pr.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [Op]: !0
          }, "");
          let rr = !1;
          const tr = () => {
            rr = !0, Lr.current()
          };
          return window.addEventListener("popstate", tr), () => {
            var Lr;
            window.removeEventListener("popstate", tr), !rr && null !== (Lr = window.history.state) && void 0 !== Lr && Lr[Op] && window.history.back()
          }
        }), [])
      }(Br);
      const Zr = (0, pr.useRef)(Br);
      Zr.current = Br, (0, pr.useEffect)((() => {
        function rr(rr) {
          "Escape" === rr.key && (rr.stopPropagation(), Zr.current())
        }
        return window.addEventListener("keydown", rr, !0), () => {
          window.removeEventListener("keydown", rr, !0)
        }
      }), []);
      const vr = Pp(Lr, ".CrosshairFullScreenPanel"),
        [wr, xr] = (0, pr.useState)(!0),
        jr = wr && Nr;
      (0, pr.useEffect)((() => {
        if (jr) return Er.d.set({
          crosshairGameView: !0
        }), () => {
          Er.d.set({
            crosshairGameView: !1
          })
        }
      }), [jr]);
      const [gr, cr] = (0, pr.useState)(!0);
      return (0, sr.createPortal)((0, yr.jsxs)("div", {
        ref: er,
        className: "CrosshairFullScreen",
        style: jr ? void 0 : Ep(Kr),
        ...vr.handlers,
        children: [(0, yr.jsx)(np.b, {
          settings: Lr,
          touch: tr,
          inEditor: !0,
          ...vr.view
        }), (0, yr.jsxs)("div", {
          className: Cr()("CrosshairFullScreenPanel", {
            Collapsed: !gr
          }),
          children: [(0, yr.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, yr.jsx)(Tp, {
              backdrop: Kr,
              onChange: rr => {
                xr(!1), Sr(rr)
              },
              game: Nr ? {
                selected: jr,
                onSelect: () => {
                  xr(!0)
                }
              } : void 0
            }), (0, yr.jsx)(Rr.I, {
              className: "CrosshairPanelToggle",
              ariaLabel: ar(gr ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                cr(!gr)
              },
              children: (0, yr.jsx)(br.d, {
                name: gr ? "caret-up" : "pen"
              })
            }), (0, yr.jsx)(Rr.d, {
              className: "CrosshairFullScreenDone",
              onClick: Br,
              padDefaultFocus: !0,
              children: ar("crosshairSettings:done")
            })]
          }), gr && (0, yr.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, yr.jsx)(Jp, {
              settings: Lr,
              touch: tr,
              backdrop: Kr,
              onChange: qr
            }), (0, yr.jsx)(vp, {
              settings: Lr,
              onChange: qr
            })]
          })]
        })]
      }), document.body)
    }
    var dp = tr(4030),
      Ip = tr(35903);

    function Xp(rr) {
      let {
        settings: Lr,
        onChange: tr
      } = rr;
      const {
        t: sr
      } = (0, kr.z)(), Kr = (0, Ip.i)(Lr), [Sr, Nr] = (0, dp.j)(), [qr, Br] = (0, pr.useState)(!1), ar = (0, pr.useRef)(null), [er, Zr] = (0, dp.j)(), [vr, wr] = (0, pr.useState)(!1);
      return (0, yr.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, yr.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, yr.jsxs)(Rr.I, {
            className: Cr()("CrosshairCopy", {
              ActiveSecondaryButton: Sr
            }),
            onClick: () => {
              (0, dp.h)(Kr, {
                useShareSheet: !1,
                onOutcome: rr => {
                  Br("failed" === rr), "copied" === rr && Nr()
                }
              })
            },
            children: [(0, yr.jsx)(br.d, {
              name: Sr ? "check" : "copy"
            }), " ", sr(Sr ? "general:copied" : "crosshairSettings:copy")]
          }), (0, yr.jsx)(fr.b, {
            className: "CrosshairPaste",
            domRef: ar,
            ariaLabel: sr("crosshairSettings:paste"),
            placeholderText: sr("crosshairSettings:paste"),
            onValueChange: rr => {
              const Lr = (0, Ip.e)(rr);
              wr(!Lr && rr.trim().length >= Ip.d), Lr && (tr(Lr), ar.current.value = "", Zr())
            }
          })]
        }), qr && (0, yr.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: Kr,
          "aria-label": sr("crosshairSettings:copy"),
          onFocus: rr => {
            rr.currentTarget.select()
          }
        }), (0, yr.jsxs)("div", {
          "aria-live": "polite",
          children: [vr && (0, yr.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: sr("crosshairSettings:pasteInvalid")
          }), er && !vr && (0, yr.jsx)("div", {
            className: "CrosshairShareNote",
            children: sr("crosshairSettings:applied")
          })]
        })]
      })
    }
    var Mp = tr(35908);
    let hp = "sky";

    function mp(rr) {
      let {
        showing: Lr
      } = rr;
      const {
        t: tr
      } = (0, kr.z)(), {
        isTouchScreen: sr,
        gameState: Kr,
        clientEscMenuOptions: Cr
      } = (0, Er.q)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), Sr = (0, Mp.h)(), [Nr, qr] = (0, pr.useState)(hp), Br = rr => {
        hp = rr, qr(rr)
      }, [ar, er] = (0, pr.useState)(!1);
      return (0, pr.useEffect)((() => {
        Lr || er(!1)
      }), [Lr]), (0, yr.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, yr.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, yr.jsx)(op, {
            className: "CrosshairPreviewStage",
            settings: Sr,
            touch: sr,
            backdrop: Nr,
            label: tr("crosshairSettings:preview"),
            children: (0, yr.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, yr.jsx)(Tp, {
                backdrop: Nr,
                onChange: Br
              }), (0, yr.jsxs)(Rr.I, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  er(!0)
                },
                children: [(0, yr.jsx)(br.d, {
                  name: "expand"
                }), " ", tr("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, yr.jsx)("div", {
          className: "SettingBox",
          children: (0, yr.jsx)(Jp, {
            settings: Sr,
            touch: sr,
            backdrop: Nr,
            onChange: Mp.d
          })
        }), (0, yr.jsx)(Xp, {
          settings: Sr,
          onChange: Mp.d
        }), sr && (0, yr.jsx)(Sp.b, {
          note: (0, kp.f)(sr, Cr.touchActionButtons) ? tr("crosshairSettings:touchNote") : void 0
        }), (0, yr.jsx)(vp, {
          settings: Sr,
          onChange: Mp.d
        }), ar && (0, yr.jsx)(Ap, {
          settings: Sr,
          touch: sr,
          backdrop: Nr,
          onBackdrop: Br,
          inGame: "inGame" === Kr,
          onChange: Mp.d,
          onClose: () => {
            er(!1)
          }
        })]
      })
    }
    var Gp = tr(10278),
      Qp = tr(1630),
      Vp = tr(6253),
      zp = tr(35913),
      Up = tr(5270),
      rs = tr(2299),
      Ls = tr(829);
    const ts = (0, pr.memo)((function() {
      const {
        clientEscMenuOptions: rr
      } = (0, Er.q)(["clientEscMenuOptions"]), {
        recording: Lr,
        clipping: tr,
        hasClipBuffer: sr
      } = (0, st.i)("replayRecorder"), Kr = (0, st.g)("connectedGame", (rr => rr.replay)), br = (0, Up.g)(), kr = !1 === (0, wr.g)("canRecordReplays");
      (0, pr.useEffect)((() => {
        gr.gameBridge.send("setRecorderPrefs", {
          clipping: rr.enableClipping,
          clipSeconds: rr.clipDurationSeconds
        })
      }), [rr.enableClipping, rr.clipDurationSeconds]);
      const Sr = br || Kr,
        Nr = !Sr && !kr,
        qr = Lr || Nr,
        Br = Nr,
        ar = Br && tr && !Lr;

      function er() {
        qr && gr.gameBridge.send("toggleRecording", null)
      }
      return (0, yr.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, yr.jsxs)("div", {
          className: "SettingBox",
          children: [(0, yr.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: Lr ? (0, yr.jsxs)(yr.Fragment, {
              children: [(0, yr.jsxs)(Rr.F, {
                className: "ReplayViewerCategoryButton",
                onClick: er,
                disabled: !qr,
                children: [(0, yr.jsx)("span", {
                  children: "Stop Recording"
                }), (0, yr.jsx)(rs.d, {
                  noaAction: "recordGame"
                })]
              }), (0, yr.jsx)(zp.e, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, yr.jsxs)(Rr.d, {
              className: "ReplayViewerCategoryButton",
              onClick: er,
              disabled: !qr,
              children: [(0, yr.jsx)("span", {
                children: "Start Recording"
              }), (0, yr.jsx)(rs.d, {
                noaAction: "recordGame"
              })]
            })
          }), kr && (0, yr.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), Sr && !Lr && (0, yr.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, yr.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, yr.jsx)(Hr.c, {
            label: "Enable clipping",
            checked: rr.enableClipping,
            disabled: !Br,
            onClick: function(rr) {
              Br && Er.d.setClientEscMenuOptions({
                enableClipping: rr
              })
            },
            className: Cr()({
              SettingBoxDisabled: !Br
            })
          }), (0, yr.jsx)(Hr.g, {
            name: "Clip duration (seconds)",
            min: Ls.n,
            max: Ls.l,
            step: Ls.e,
            initValue: rr.clipDurationSeconds,
            onChange: function(rr) {
              Er.d.setClientEscMenuOptions({
                clipDurationSeconds: rr
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !Br || !rr.enableClipping
          })]
        }), (0, yr.jsxs)("div", {
          className: "SettingBox",
          children: [(0, yr.jsxs)(Rr.d, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              ar && gr.gameBridge.send("saveClip", null)
            },
            disabled: !ar,
            children: [(0, yr.jsx)("span", {
              children: "Record clip"
            }), (0, yr.jsx)(rs.d, {
              noaAction: "recordClip"
            })]
          }), rr.enableClipping && !sr && Br && !Lr && (0, yr.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), Lr && (0, yr.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, yr.jsxs)("div", {
          className: "SettingBox",
          children: [(0, yr.jsxs)(Rr.d, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, Up.e)(!0), Er.d.set({
                openEverythingMenuName: null
              })
            },
            disabled: br,
            children: [(0, yr.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, yr.jsx)(rs.d, {
              noaAction: "replayViewerOpen"
            })]
          }), br && (0, yr.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, yr.jsxs)("div", {
          className: "SettingBox",
          children: [(0, yr.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, yr.jsx)("iframe", {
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
    var ps = tr(2203);
    const ss = {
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
        icon: () => (0, yr.jsx)("svg", {
          className: "svg-inline--fa",
          viewBox: "0 0 640 512",
          "aria-hidden": "true",
          children: (0, yr.jsx)("path", {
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
      FB: {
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

    function Ks() {
      return Promise.all([tr.e(95), tr.e(158), tr.e(155), tr.e(151)]).then((() => tr(43665))).then((rr => ({
        default: rr.ShaderPackCategory
      })), (rr => (console.error("Failed to load the shader pack settings", rr), {
        default: Cs
      })))
    }

    function Cs() {
      const {
        t: rr
      } = (0, kr.z)();
      return (0, yr.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: rr("shaderPack:tabLoadFailed")
      })
    }
    var bs = tr(1622),
      ks = tr(183);
    const Ss = /party\s*voice/i;
    let Rs = !1;

    function Ns(rr) {
      return Object.keys(rr).some((rr => rr.startsWith("__reactFiber$")))
    }
    const ys = ".MenuSideBarBody, .MenuSideBarSection";

    function qs(rr) {
      var Lr;
      return (null !== (Lr = rr.textContent) && void 0 !== Lr ? Lr : "").replace(/\s+/g, " ").trim()
    }

    function Bs(rr) {
      for (const Lr of function(rr) {
          const Lr = new Set;
          for (const tr of rr.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) Lr.add(tr);
          for (const tr of [rr, ...rr.querySelectorAll(ys)])
            for (const rr of tr.children) Lr.add(rr);
          return [...Lr]
        }(rr))
        if (!Ns(Lr) || !Lr.matches(ys) && Ss.test(qs(Lr))) return Lr;
      return null
    }

    function as(rr) {
      return rr.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const es = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function Zs(rr) {
      const Lr = document.createTreeWalker(rr, NodeFilter.SHOW_TEXT, {
        acceptNode: rr => {
          var Lr, tr;
          return es.has(null !== (Lr = null === (tr = rr.parentElement) || void 0 === tr ? void 0 : tr.tagName.toUpperCase()) && void 0 !== Lr ? Lr : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let Kr = Lr.nextNode(); null !== Kr; Kr = Lr.nextNode()) {
        var tr;
        const rr = (null !== (tr = Kr.textContent) && void 0 !== tr ? tr : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== rr) {
          var pr, sr;
          return (null !== (pr = null === (sr = rr.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === sr ? void 0 : sr[0]) && void 0 !== pr ? pr : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function vs(rr, Lr) {
      const tr = as(Lr).slice(0, 40) || "blank";
      return `${(as(rr.toLowerCase())||"none").slice(0,Math.max(23,ks.V-1-tr.length))}:${tr}`.slice(0, ks.V)
    }

    function ws(rr, Lr) {
      const tr = 10 ** Lr;
      return Math.round(rr * tr) / tr
    }

    function xs(rr, Lr) {
      return `${ws(rr,1)}x${ws(Lr,1)}`
    }

    function gs(rr, Lr, tr, pr) {
      return `${xs(rr,Lr)}+${ws(tr,1)}+${ws(pr,1)}`
    }

    function cs() {
      var rr, Lr;
      const tr = [`inner ${xs(window.innerWidth,window.innerHeight)}`, `screen ${xs(window.screen.width,window.screen.height)}`],
        pr = window.visualViewport;
      pr && tr.push(`visual ${gs(pr.width,pr.height,pr.offsetLeft,pr.offsetTop)}@${ws(pr.scale,2)}`), tr.push(`dpr ${ws(window.devicePixelRatio,2)}`, "fullscreen " + ((0, pt.k)() ? "yes" : "no"));
      const sr = null === (rr = window.screen.orientation) || void 0 === rr ? void 0 : rr.type;
      sr && tr.push(`orientation ${sr}`);
      const Kr = null !== (Lr = document.getElementById("wasm-game-canvas")) && void 0 !== Lr ? Lr : document.getElementById("noa-canvas");
      if (Kr) {
        const rr = Kr.getBoundingClientRect(),
          Lr = "hidden" === getComputedStyle(Kr).visibility ? " hidden" : "";
        tr.push(`canvas ${gs(rr.width,rr.height,rr.left,rr.top)}${Lr}`)
      } else tr.push("canvas none");
      return tr.join(" ")
    }
    let ls = null;
    const fs = ["bug", "feedback"],
      us = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      Hs = ["idea", "balance", "like", "dislike", "other"],
      Es = {
        bug: us,
        feedback: Hs
      },
      Ys = ["minor", "moderate", "urgent"],
      Fs = ["image/png", "image/jpeg", "image/webp"],
      is = [...Fs, "video/mp4", "video/webm"];
    const ns = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      Ds = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var Ts = tr(35921),
      Ws = tr(160),
      Ps = tr(1344);
    const os = 1024 * Number.parseInt("32KB", 10),
      Os = ["recentErrors", "deviceLines"];

    function As(rr) {
      var Lr;
      return (new TextEncoder).encode(null !== (Lr = JSON.stringify(rr)) && void 0 !== Lr ? Lr : "").length
    }

    function ds(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var rr, Lr;
          const tr = null !== (rr = null === (Lr = nr.userContextManager.peekCurrentUserContext()) || void 0 === Lr ? void 0 : Lr.getMetricsCookies()) && void 0 !== rr ? rr : null;
          return os - (null === tr ? 4096 : As(tr) + 512)
        }(),
        tr = rr;
      for (const pr of Os) {
        if (As(tr) <= Lr) break;
        const rr = {
          ...tr.context
        };
        delete rr[pr], tr = {
          ...tr,
          context: rr
        }
      }
      return tr
    }
    var Is = tr(677),
      Xs = tr(1362),
      Ms = tr(1705),
      hs = tr(1928),
      ms = tr(4418),
      Gs = tr(1516),
      Qs = tr(722);
    async function Vs(rr, Lr) {
      let tr;
      const pr = new Promise((rr => {
        tr = setTimeout((() => {
          rr(!1)
        }), Lr)
      }));
      try {
        return await Promise.race([rr.then((() => !0)), pr])
      } finally {
        clearTimeout(tr)
      }
    }
    var zs = tr(713),
      Us = tr(1518),
      rK = tr(2071);
    async function LK(rr) {
      const Lr = ns,
        pr = (0, Qs.f)(),
        sr = {
          build: "" === pr ? String(Is.c) : `${Is.c}+${pr}`,
          client: Xt.v.client,
          site: ir.siteUsed,
          userAgent: navigator.userAgent.slice(0, Lr.userAgentLength),
          language: kL.d.get().getCurrentLanguageCode()
        },
        Kr = (0, zs.peekVisitSessionId)();
      null !== Kr && (sr.visitSessionId = Kr);
      const Cr = (0, Ms.e)().route.slice(0, Lr.routeLength);
      "" !== Cr && (sr.route = Cr), sr.viewport = function() {
        var rr;
        return null !== (rr = ls) && void 0 !== rr ? rr : cs()
      }().slice(0, Lr.stringLength);
      const br = (0, ms.i)();
      null !== br && (sr.replayRecordingId = br);
      const kr = hs.b.appHello;
      if (kr) {
        sr.app = {
          platform: kr.platform
        };
        const rr = [kr.appVersion, "" === kr.build ? "" : `(${kr.build})`].filter(Boolean).join(" ");
        "" !== rr && (sr.app.version = rr.slice(0, Lr.stringLength))
      }
      const Sr = (0, Us.n)();
      null !== Sr.renderBackend && (sr.renderBackend = Sr.renderBackend.slice(0, Lr.stringLength));
      const Rr = (0, Gs.b)();
      if (null !== Rr.gameNameWithVariation) {
        sr.game = Rr.gameNameWithVariation, null !== Rr.lobbyName && (sr.lobby = (0, Xs.J)(Rr.lobbyName) ? String(Rr.lobbyName) : "private");
        const rr = function(rr) {
          if (null !== rr) try {
            return new URL(rr).host || void 0
          } catch {
            return
          }
        }(Rr.websocketUrl);
        void 0 !== rr && (sr.serverId = rr.slice(0, Lr.stringLength)), null !== Sr.fps && (sr.fps = Math.round(10 * Sr.fps) / 10), null !== Sr.pingMs && (sr.pingMs = Math.round(Sr.pingMs))
      } else void 0 !== rr && "" !== rr && (sr.game = rr.slice(0, Lr.stringLength));
      const Nr = function() {
        const rr = ns.recentErrorFieldLength;
        return (0, rK.m)().slice(-ns.recentErrors).map((Lr => {
          let {
            atMs: tr,
            kind: pr,
            code: sr,
            message: Kr,
            fingerprint: Cr
          } = Lr;
          const br = {
            atMs: Math.round(tr),
            kind: pr.slice(0, rr),
            code: sr.slice(0, rr),
            message: Kr
          };
          return null !== Cr && (br.fingerprint = Cr), br
        }))
      }();
      Nr.length > 0 && (sr.recentErrors = Nr);
      const yr = await async function() {
        let rr;
        return await Vs((async () => {
          const Lr = await tr.e(37).then((() => tr(35800)));
          await Vs(Lr.clientHintsRead, 300), rr = Lr.debugDeviceLines().slice(0, ns.deviceLines).map((rr => rr.slice(0, ns.deviceLineLength)))
        })().catch((rr => {
          console.warn("The player report's device lines didn't load", rr)
        })), 1500), rr
      }();
      return void 0 !== yr && (sr.deviceLines = yr), sr
    }
    var tK = tr(340),
      pK = tr(4617);
    let sK = null,
      KK = !1,
      CK = null,
      bK = 0;
    const kK = new Set;

    function SK() {
      return !0 === sK && !KK
    }

    function RK() {
      for (const Lr of [...kK]) try {
        Lr()
      } catch (rr) {
        console.warn("A player report listener threw", rr)
      }
    }

    function NK() {
      return null !== CK || null !== sK || performance.now() < bK || (CK = (0, pK.g)(tK.p).catch((rr => (console.warn("The player reports flag couldn't be read", rr), null))).then((rr => {
        if (CK = null, null === rr) return void(bK = performance.now() + 6e4);
        const Lr = SK();
        sK = rr, SK() !== Lr && RK()
      }))), SK()
    }

    function yK(rr) {
      const {
        maxAttachments: Lr,
        contentTypes: tr
      } = function(rr) {
        return rr ? {
          maxAttachments: 2,
          contentTypes: Fs
        } : {
          maxAttachments: 5,
          contentTypes: is
        }
      }(rr);
      return {
        maxFiles: Lr,
        contentTypes: tr,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function qK() {
      return yK(function() {
        var rr;
        const Lr = null === (rr = nr.userContextManager.peekCurrentUserContext()) || void 0 === rr ? void 0 : rr.signedInAccountId();
        return void 0 === Lr || null === Lr
      }())
    }
    async function BK(rr, Lr) {
      const tr = new Set,
        pr = new Set;
      return await Promise.all(rr.map((async rr => {
        const sr = Lr[rr.index];
        void 0 === sr || pr.has(rr.index) || (pr.add(rr.index), await async function(rr, Lr) {
          try {
            const tr = await fetch(rr.uploadUrl, {
                method: "PUT",
                headers: rr.headers,
                body: Lr,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, Ps.u)(Ts.q + (0, Ts.s)(Lr.size))
              }),
              pr = tr.ok || 412 === tr.status;
            return pr || console.warn(`A player report attachment's upload was answered ${tr.status}`), pr
          } catch (tr) {
            return console.warn("A player report attachment didn't upload", tr instanceof Error ? tr.name : ""), !1
          }
        }(rr, sr) && tr.add(rr.index))
      }))), Lr.flatMap(((rr, Lr) => tr.has(Lr) ? [] : [Lr]))
    }

    function aK(rr) {
      if (!(rr instanceof Ws.d)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === rr.httpCode) {
        const Lr = rr.responseBody,
          tr = function(rr) {
            return "string" === typeof rr && Ds.includes(rr)
          }(null === Lr || void 0 === Lr ? void 0 : Lr.reason) ? Lr.reason : "invalid";
        return "disabled" === tr ? (function() {
          const rr = SK();
          KK = !0, rr && RK()
        }(), {
          ok: !1,
          reason: tr
        }) : "rateLimited" === tr ? {
          ok: !1,
          reason: tr
        } : {
          ok: !1,
          reason: "refused",
          refusal: tr
        }
      }
      return 429 === rr.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === rr.httpCode || 400 === rr.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function eK(rr) {
      return (0, nr.postJsonWithMetricsCookiesAndJsonResponse)(`${PL.clientSideServerUrls.indexUrl}/index/player-report/submit`, rr, {
        retries: 0
      })
    }
    async function ZK(rr) {
      try {
        if (!1 === sK || KK) return {
          ok: !1,
          reason: "disabled"
        };
        const tr = {
            ...rr,
            text: rr.text.trim(),
            files: [...rr.files]
          },
          pr = function(rr, Lr) {
            let {
              kind: tr,
              category: pr,
              severity: sr,
              text: Kr,
              files: Cr
            } = rr;
            if (!(tr in Es)) return "invalid";
            if (!Es[tr].includes(pr)) return "badCategory";
            if ("bug" === tr && (void 0 === sr || !Ys.includes(sr))) return "badSeverity";
            if (Kr.length < Lr.minTextLength) return "textTooShort";
            if (Kr.length > Lr.maxTextLength) return "textTooLong";
            if (Cr.length > Lr.maxFiles) return "tooManyAttachments";
            for (const br of Cr) {
              if (!Lr.contentTypes.includes(br.type)) return "attachmentTypeNotAllowed";
              if (br.size < 1) return "invalid";
              if (br.size > Lr.maxFileBytes) return "attachmentTooLarge"
            }
            return null
          }(tr, qK());
        if (null !== pr) return {
          ok: !1,
          reason: "refused",
          refusal: pr
        };
        const sr = tr.files.map((rr => ({
            contentType: rr.type,
            byteLength: rr.size
          }))),
          Kr = await LK(tr.game).catch((rr => (console.warn("A player report's context couldn't be read", rr), {}))),
          Cr = {
            kind: tr.kind,
            category: tr.category,
            text: tr.text,
            attachments: sr,
            context: Kr
          };
        let br;
        "bug" === tr.kind && (Cr.severity = tr.severity);
        try {
          br = await async function(rr) {
            const Lr = ds(rr);
            try {
              return await eK(Lr)
            } catch (tr) {
              const pr = ds(rr, 0);
              if (!(tr instanceof Ws.d) || 413 !== tr.httpCode || JSON.stringify(pr) === JSON.stringify(Lr)) throw tr;
              return await eK(pr)
            }
          }(Cr)
        } catch (Lr) {
          return aK(Lr)
        }
        const kr = !0 === br.attachmentsRefused,
          Sr = kr ? [] : await BK(Array.isArray(br.uploads) ? br.uploads : [], tr.files);
        return {
          ok: !0,
          reportId: String(br.reportId),
          attachmentsFailed: Sr.length,
          attachmentsRefused: kr
        }
      } catch (tr) {
        return console.warn("A player report couldn't be sent", tr instanceof Error ? tr.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var vK = tr(1589),
      wK = tr(4556);
    const xK = {
      kind: "bug",
      categories: {
        bug: null,
        feedback: null
      },
      severity: "minor",
      text: "",
      game: ""
    };
    let jK = xK,
      gK = null,
      cK = 0;

    function lK() {
      var rr;
      const Lr = nr.userContextManager.peekCurrentUserContextOwner();
      return null === Lr ? null : null !== (rr = Lr.signedInAccountId()) && void 0 !== rr ? rr : "guest"
    }

    function fK(rr, Lr) {
      return rr.kind === Lr.kind && rr.categories.bug === Lr.categories.bug && rr.categories.feedback === Lr.categories.feedback && rr.severity === Lr.severity && rr.text === Lr.text && rr.game === Lr.game
    }

    function uK() {
      const rr = lK();
      return null !== rr && null !== gK && rr !== gK && EK(), {
        opened: jK,
        owner: null !== rr && void 0 !== rr ? rr : gK,
        confirmedSends: cK
      }
    }

    function HK(rr, Lr) {
      jK = function(rr) {
        let {
          categories: Lr,
          text: tr,
          game: pr
        } = rr;
        return null === Lr.bug && null === Lr.feedback && "" === tr && "" === pr
      }(rr) ? xK : rr, gK = null !== Lr && void 0 !== Lr ? Lr : lK()
    }

    function EK() {
      jK = xK, gK = null
    }
    const YK = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      FK = {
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
      iK = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      nK = {
        minor: "feedback:severityMinor",
        moderate: "feedback:severityModerate",
        urgent: "feedback:severityUrgent"
      },
      DK = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      TK = 1048576;

    function JK(rr) {
      return rr.contentTypes.some((rr => rr.startsWith("video/")))
    }

    function WK(rr) {
      return {
        min: String(rr.minTextLength),
        max: String(rr.maxFiles),
        size: String(Math.floor(rr.maxFileBytes / TK))
      }
    }
    const PK = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function oK(rr, Lr) {
      return "attachmentTypeNotAllowed" !== rr || JK(Lr) ? PK[rr] : "feedback:fileTypeImages"
    }
    var OK = tr(4686);
    const AK = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function dK(rr) {
      var Lr;
      const tr = null === (Lr = /\.([a-z0-9]+)$/i.exec(rr.name)) || void 0 === Lr ? void 0 : Lr[1].toLowerCase(),
        pr = "" === rr.type && void 0 !== tr ? AK[tr] : void 0;
      return void 0 === pr ? rr : new File([rr], rr.name, {
        type: pr,
        lastModified: rr.lastModified
      })
    }

    function IK(rr, Lr) {
      return rr.contentTypes.some((rr => rr === Lr))
    }

    function XK(rr) {
      let {
        files: Lr,
        onChange: tr,
        limits: sr,
        disabled: Kr
      } = rr;
      const {
        t: Cr
      } = (0, kr.z)(), Sr = (0, pr.useRef)(null), [Nr, qr] = (0, pr.useState)(null), Br = WK(sr);
      return (0, yr.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, yr.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, yr.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [JK(sr) && Cr("feedback:attachHintClips", Br), !JK(sr) && Cr("feedback:attachHintImages", Br)]
          }), (0, yr.jsx)("input", {
            ref: Sr,
            type: "file",
            accept: sr.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: rr => {
              var pr;
              const Kr = Array.from(null !== (pr = rr.target.files) && void 0 !== pr ? pr : []);
              rr.target.value = "";
              const Cr = function(rr, Lr, tr) {
                const pr = [...rr];
                let sr = null;
                for (const Kr of Lr.map(dK)) {
                  let rr = null;
                  IK(tr, Kr.type) ? 0 === Kr.size ? rr = "invalid" : Kr.size > tr.maxFileBytes ? rr = "attachmentTooLarge" : pr.length >= tr.maxFiles && (rr = "tooManyAttachments") : rr = "attachmentTypeNotAllowed", null === rr ? pr.push(Kr) : sr ??= rr
                }
                return {
                  files: pr,
                  refusal: sr
                }
              }(Lr, Kr, sr);
              qr(Cr.refusal), tr(Cr.files)
            }
          }), (0, yr.jsx)(Rr.d, {
            className: "PlayerFeedbackAttachButton",
            disabled: Kr || Lr.length >= sr.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, OK.f)(Sr.current)
            },
            children: Cr("feedback:attach")
          })]
        }), Lr.length > 0 && (0, yr.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: Lr.map(((rr, pr) => {
            return (0, yr.jsxs)("li", {
              className: "PlayerFeedbackFile",
              children: [(0, yr.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: rr.name
              }), (0, yr.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (sr = rr.size, sr >= TK ? `${(sr/TK).toFixed(1)} MB` : `${Math.max(1,Math.round(sr/1024))} KB`)
              }), (0, yr.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": Cr("feedback:removeFile", {
                  name: rr.name
                }),
                onClick: () => {
                  qr(null), tr(Lr.filter(((rr, Lr) => Lr !== pr)))
                },
                children: (0, yr.jsx)(br.d, {
                  name: "xmark"
                })
              })]
            }, `${pr}:${rr.name}`);
            var sr
          }))
        }), null !== Nr && (0, yr.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: Cr(oK(Nr, sr), Br)
        })]
      })
    }

    function MK(rr, Lr) {
      return rr.attachmentsRefused && Lr > 0 ? "feedback:sentWithoutAttachments" : rr.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : "feedback:sent"
    }

    function hK(rr) {
      let {
        close: Lr
      } = rr;
      const {
        t: tr
      } = (0, kr.z)(), {
        gameState: sr
      } = (0, Er.q)(["gameState"]), Kr = qK(), [Cr] = (0, pr.useState)(uK), {
        opened: br
      } = Cr, [Sr, Rr] = (0, pr.useState)(br.kind), [Nr, qr] = (0, pr.useState)(br.categories), [Br, ar] = (0, pr.useState)(br.severity), [er, Zr] = (0, pr.useState)(br.text), [vr, wr] = (0, pr.useState)(br.game), [xr, gr] = (0, pr.useState)([]), [cr, lr] = (0, pr.useState)(!1), [ur, Hr] = (0, pr.useState)(null), Yr = (0, pr.useRef)(!0), Fr = (0, pr.useRef)(!1), ir = (0, pr.useRef)(br);
      ir.current = {
        kind: Sr,
        categories: Nr,
        severity: Br,
        text: er,
        game: vr
      }, (0, pr.useEffect)((() => () => {
        Yr.current = !1, Fr.current || function(rr, Lr) {
          Lr.confirmedSends !== cK && fK(rr, Lr.opened) || HK(rr, Lr.owner)
        }(ir.current, Cr)
      }), [Cr]);
      const nr = "bug" === Sr,
        Dr = Nr[Sr],
        Tr = er.trim(),
        Jr = Tr.length >= Kr.minTextLength,
        Wr = null !== Dr && Jr && !cr,
        Pr = "inGame" !== sr,
        or = !(0, jr.isMobileApp)(),
        Or = WK(Kr),
        Ar = async () => {
          if (null === Dr || !Wr) return;
          lr(!0), Hr(null);
          const rr = vr.trim(),
            tr = {
              kind: Sr,
              category: Dr,
              ...nr ? {
                severity: Br
              } : {},
              text: Tr,
              files: xr,
              ...Pr && "" !== rr ? {
                game: rr
              } : {}
            },
            pr = ir.current;
          let sr;
          Fr.current = !0, HK(pr, Cr.owner);
          try {
            sr = await ZK(tr)
          } catch (kr) {
            console.warn("The feedback form's report threw", kr), sr = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === sr.ok) return cK++, fK(jK, pr) && EK(), jt.g.showMessage({
            translationKey: MK(sr, xr.length)
          }), void Lr();
          if (!Yr.current) {
            const rr = "disabled" === sr.reason ? "feedback:disabled" : function(rr) {
              const Lr = lK();
              return fK(jK, rr) && (null === Lr || null === gK || Lr === gK)
            }(pr) ? "feedback:failedKept" : "feedback:failed";
            return void jt.g.showMessage({
              translationKey: rr
            })
          }
          const br = function(rr, Lr) {
            switch (rr.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return oK(rr.refusal, Lr);
              default:
                return "feedback:failed"
            }
          }(sr, Kr);
          Fr.current = !1, lr(!1), Hr(br)
        }, dr = nr ? us.map((rr => ({
          value: rr,
          label: tr(FK[rr])
        }))) : Hs.map((rr => ({
          value: rr,
          label: tr(iK[rr])
        })));
      return (0, yr.jsxs)(vK.e, {
        className: "PlayerFeedbackForm",
        title: "feedback:title",
        confirm: {
          text: "feedback:send",
          onClick: () => {
            Ar()
          },
          disabled: !Wr,
          loading: cr
        },
        cancel: {
          text: "feedback:close",
          onClick: Lr
        },
        padStartsOn: "content",
        children: [(0, yr.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: cr,
          children: (0, yr.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, yr.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, yr.jsx)(wK.b, {
                className: "PlayerFeedbackKind",
                ariaLabel: tr("feedback:title"),
                options: fs.map((rr => ({
                  value: rr,
                  label: tr(YK[rr])
                }))),
                value: Sr,
                onChange: Rr,
                padTabs: "1"
              })
            }), (0, yr.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, yr.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: tr("feedback:type")
              }), (0, yr.jsx)(tt.b, {
                options: dr,
                value: null !== Dr && void 0 !== Dr ? Dr : "",
                placeholder: tr("feedback:chooseType"),
                disabled: cr,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: rr => {
                  qr(nr ? {
                    ...Nr,
                    bug: rr.value
                  } : {
                    ...Nr,
                    feedback: rr.value
                  })
                }
              }, Sr)]
            }), nr && (0, yr.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, yr.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: tr("feedback:howBad")
              }), (0, yr.jsx)(wK.b, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: tr("feedback:howBad"),
                options: Ys.map((rr => ({
                  value: rr,
                  label: tr(nK[rr])
                }))),
                value: Br,
                onChange: ar
              })]
            }), Pr && (0, yr.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, yr.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: tr("general:game")
              }), (0, yr.jsx)(fr.b, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: br.game,
                placeholderText: tr("feedback:gamePlaceholder"),
                ariaLabel: tr("feedback:gamePlaceholder"),
                onValueChange: wr
              })]
            }), (0, yr.jsx)(fr.b, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: Kr.maxTextLength,
              defaultValue: br.text,
              placeholderText: tr(DK[Sr]),
              ariaLabel: tr(DK[Sr]),
              onValueChange: Zr
            }), (0, yr.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, yr.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!Jr && tr("feedback:tooShort", Or), Jr && null === Dr && tr("feedback:chooseTypeToSend")]
              }), (0, yr.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${er.length} / ${Kr.maxTextLength}`
              })]
            }), or && (0, yr.jsx)(XK, {
              files: xr,
              onChange: gr,
              limits: Kr,
              disabled: cr
            }), nr && (0, yr.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: tr("feedback:playerReportNote")
            })]
          })
        }), null !== ur && (0, yr.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: tr(ur, Or)
        })]
      })
    }

    function mK() {
      const [rr, Lr] = (0, pr.useState)(NK);
      return (0, pr.useEffect)((() => {
        const rr = () => {
          Lr(NK())
        };
        return rr(), tr = rr, kK.add(tr), () => {
          kK.delete(tr)
        };
        var tr
      }), []), rr
    }

    function GK() {
      ! function() {
        try {
          ls = cs()
        } catch (rr) {
          ls = null, console.warn("The player report's viewport wasn't read", rr)
        }
      }(), eL.NotificationProvider.showCustomPopup({
        body: rr => (0, yr.jsx)(hK, {
          close: rr
        }),
        middleScreenPopupClassName: "PlayerFeedbackPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        unlockPointerKey: "playerFeedbackForm"
      })
    }
    const QK = (0, pr.lazy)((() => tr.e(321).then((() => tr(43648))).then((rr => ({
        default: rr.BloxdInformation
      }))))),
      VK = (0, pr.lazy)(Ks);

    function zK(rr) {
      return rr ? "general" : "account"
    }
    const UK = new Map,
      rC = (0, pr.memo)((function(rr) {
        let {
          show: Lr,
          setBeforeResumeCallback: tr
        } = rr;
        (0, xr.d)();
        const {
          gameState: sr,
          openSettingsCategory: Kr
        } = (0, Er.q)(["gameState", "openSettingsCategory"]), {
          userContext: Cr
        } = (0, vr.b)(), {
          t: Sr
        } = (0, kr.z)(), Nr = (0, Zr.c)(), qr = function() {
          if (mK()) return {
            faIcon: "bug",
            title: "feedback:entry",
            onClick: GK,
            padDestructive: !1
          }
        }(), Br = (0, wr.g)("minChunkAddDist"), ar = "inGame" === sr, [fr, ur] = (0, pr.useState)(zK(ar)), [Hr, Yr] = (0, pr.useState)(null), [nr, Dr] = (0, pr.useState)([]), Tr = (0, pr.useRef)(function() {
          const rr = new Date,
            Lr = 6 * (rr.getMonth() + rr.getDate()) % OL.v.length;
          return [...OL.v, ...OL.v].slice(Lr, Lr + 6)
        }()), Jr = (0, pr.useRef)(null), Wr = (0, pr.useRef)(null), Pr = (0, yt.g)(Qp.h, (0, Qp.d)()), or = Object.keys(ss).filter((rr => {
          switch (rr) {
            case "replayViewer":
              return ar;
            case "developerTools":
              return Cr.playerHasRank("developer") || !1;
            case "texturePack":
              return jr.featureFlags.settings.canChangeTexturePack;
            case "FB":
              return jr.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return jr.featureFlags.useSocialFeatures || null !== Cr.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== ir.siteUsed;
            case "controller":
              return jr.featureFlags.useControllerSupport && (Pr || "controller" === fr);
            default:
              return !0
          }
        }));
        (0, yt.d)("toggleFullCoordinateOverlay", (() => {
          const rr = Gt("showCoordinates") && Gt("showChunkCoordinates") && Gt("showFPS");
          Qt("showCoordinates", !rr), Qt("showChunkCoordinates", !rr), Qt("showFPS", !rr), Nr()
        })), (0, yt.d)("updatedChunkLoadDist", (() => {
          Nr()
        })), (0, pr.useEffect)((() => {
          if (Yr(null), null === Er.d.get("openSettingsCategory")) {
            const rr = (0, bs.j)() ? UK.get(ar) : void 0;
            ur(rr && or.includes(rr) ? rr : zK(ar))
          }
        }), [Lr]), (0, pr.useEffect)((() => {
          if (Lr && Wr.current) return function(rr) {
            if (Rs) return () => {};
            let Lr = null,
              tr = null;
            const pr = () => {
                var rr;
                null !== tr && (clearTimeout(tr), tr = null), null === (rr = Lr) || void 0 === rr || rr.disconnect(), Lr = null
              },
              sr = () => {
                const Lr = Bs(rr);
                null !== Lr && (Rs = !0, pr(), (0, uL.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: vs(window.location.hostname, Zs(Lr))
                }))
              };
            return tr = setTimeout((() => {
              tr = null, sr(), Rs || (Lr = new MutationObserver(sr), Lr.observe(rr, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), pr
          }(Wr.current)
        }), [Lr]), (0, pr.useEffect)((() => {
          null !== Kr && (ur(Kr), UK.set(ar, Kr), Er.d.set({
            openSettingsCategory: null
          }))
        }), [Kr, ar]), (0, pr.useLayoutEffect)((() => {
          Jr.current && (Jr.current.scrollTop = 0)
        }), [fr, Lr]), (0, pr.useEffect)((() => {
          "updateLog" === fr && (0, lr.c)().then(Dr)
        }), [fr]), (0, pr.useEffect)((() => {
          if ((0, Pt.R)(Br)) return;
          const [rr, Lr] = (0, Cp.g)(), [tr, pr] = (0, it.c)(Br), sr = (0, ps.g)(Br[0], rr, tr), Kr = (0, ps.g)(Br[1], Lr, pr);
          gr.gameBridge.send("setChunkAddDistance", {
            horizontal: sr,
            vertical: Kr
          })
        }), [Br]);
        const Or = (0, pr.useCallback)((async () => {
          Hr && (await Hr(), Yr(null))
        }), [Hr]);

        function Ar() {
          Er.d.set({
            openEverythingMenuName: null
          })
        }
        return (0, pr.useEffect)((() => {
          tr((() => Or))
        }), [Or, tr]), (0, yr.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: Lr ? {} : {
            display: "none"
          },
          children: [(0, yr.jsx)(er, {
            columnRef: Wr,
            shown: Lr,
            items: or.map((rr => {
              const Lr = ss[rr].icon;
              return {
                id: rr,
                faIcon: "string" === typeof Lr ? Lr : void 0,
                iconElement: "string" === typeof Lr ? void 0 : (0, yr.jsx)(Lr, {}),
                title: Sr(ss[rr].displayName),
                redDot: !1
              }
            })),
            link: qr,
            selectedItemId: fr,
            onClick: rr => {
              !async function(rr) {
                await Or(), ur(rr), UK.set(ar, rr)
              }(rr)
            }
          }), (0, yr.jsxs)("div", {
            ref: Jr,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === fr && (0, yr.jsx)(UL, {
              showing: Lr,
              inGame: ar
            }), "general" === fr && (0, yr.jsx)(St, {
              inGame: ar
            }), "audio" === fr && (0, yr.jsx)(Rt, {}), "notifications" === fr && (0, yr.jsx)(Ft, {}), "graphics" === fr && (0, yr.jsx)(Kp, {
              minChunkAddDist: null !== Br && void 0 !== Br ? Br : [2, 2],
              getValue: Gt,
              onChange: Qt,
              setApplySettingsCallback: Yr
            }), "controls" === fr && (0, yr.jsx)(bp.e, {}), "crosshair" === fr && (0, yr.jsx)(mp, {
              showing: Lr
            }), "controller" === fr && jr.featureFlags.useControllerSupport && (0, yr.jsx)(Gp.c, {}), jr.featureFlags.settings.canChangeTexturePack && "texturePack" === fr && (0, yr.jsx)(Vp.c, {
              setApplySettingsCallback: Yr
            }), jr.featureFlags.settings.canUseShaderPacks && "FB" === fr && (0, yr.jsx)(pr.Suspense, {
              fallback: null,
              children: (0, yr.jsx)(VK, {
                setApplySettingsCallback: Yr
              })
            }), "updateLog" === fr && (0, yr.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, yr.jsx)("div", {
                className: "UpdateLogsContainer",
                children: nr.map(((rr, Lr) => (0, yr.jsx)(cr.d, {
                  updateLog: rr,
                  index: Lr,
                  close: Ar
                }, Lr)))
              })
            }), "information" === fr && (0, yr.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, yr.jsx)(pr.Suspense, {
                fallback: null,
                children: (0, yr.jsx)(QK, {})
              })
            }), "alternativeDomains" === fr && (0, yr.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, yr.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: Sr("settingsMenu:unblockedDomainsDescription")
              }), (0, yr.jsx)("div", {
                className: "AlternativeDomainsList",
                children: Tr.current.map((rr => (0, yr.jsxs)(Rr.d, {
                  onClick: () => {
                    window.open(`https://${rr}`)
                  },
                  children: [(0, yr.jsx)(br.d, {
                    name: "arrow-up-right-from-square"
                  }), " ", rr]
                }, rr)))
              })]
            }), "replayViewer" === fr && (0, yr.jsx)(ts, {}), "developerTools" === fr && (0, yr.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, yr.jsx)(Fr, {
                setApplySettingsCallback: Yr
              })
            }), null !== Hr && (0, yr.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, yr.jsx)(Rr.d, {
                className: "SettingsMenuRightFooterButton",
                onClick: Or,
                children: Sr("general:apply")
              })
            })]
          })]
        })
      }));
    var LC = tr(3961),
      tC = tr(1793),
      pC = tr(3293),
      sC = tr(5423);
    const KC = (0, pr.lazy)((() => Promise.resolve().then((() => tr(5848))).then((rr => (rr.needGameClientAfterPaint(), (0, LC.c)((rr => rr.loadCharacterCustomisationUI()), (rr => rr.CharacterCustomisationUI))))))),
      CC = "openCustomisationTab";

    function bC(rr) {
      var Lr, tr, sr;
      let {
        show: Kr
      } = rr;
      const {
        userContext: Cr
      } = (0, vr.b)(), br = (0, Qr.usePurchasesAllowed)(), kr = (0, pr.useRef)(null);
      var Sr, Rr;
      Cr !== nr.NULL_USER_CONTEXT && (null === (Lr = kr.current) || void 0 === Lr ? void 0 : Lr.whamm) !== Cr.whamm && (kr.current = {
        whamm: Cr.whamm,
        mountKey: (null !== (Sr = null === (Rr = kr.current) || void 0 === Rr ? void 0 : Rr.mountKey) && void 0 !== Sr ? Sr : -1) + 1
      });
      const [Nr, qr] = (0, pr.useState)("characters");
      if ((0, yt.d)(CC, qr), !Kr) return null;
      const Br = null !== (0, tC.f)(Date.now()),
        ar = Cr.getOwnedCosmeticPacks(),
        Zr = OL.Jb.filter((rr => "pet" === rr || "aura" === rr || "hands" === rr ? Br || (0, pC.q)(rr).some((Lr => Lr !== `${rr}_none` && (0, pC.y)(rr, Lr, ar))) : "cape" !== rr && "nameColour" !== rr || (0, Ir.b)(Cr.getPlayerRanks()) || br)).map((rr => ({
          id: rr,
          faIcon: OL.A[rr],
          title: OL.D[rr],
          redDot: !1
        })));
      return (0, yr.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, yr.jsx)(er, {
          items: Zr,
          selectedItemId: Nr,
          onClick: rr => {
            qr(rr)
          }
        }), (0, yr.jsx)("div", {
          className: "MenuBody",
          children: (0, yr.jsx)(pr.Suspense, {
            fallback: (0, yr.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, yr.jsx)(ur.e, {})
            }),
            children: (0, yr.jsx)(KC, {
              selectedTab: Nr,
              noWebGlFallback: SC
            }, null !== (tr = null === (sr = kr.current) || void 0 === sr ? void 0 : sr.mountKey) && void 0 !== tr ? tr : 0)
          })
        })]
      })
    }

    function kC() {
      const {
        t: rr
      } = (0, kr.z)();
      return (0, yr.jsx)("div", {
        className: "CharacterCustomisationNoWebGl SmallTextBold",
        children: rr((0, sC.e)((0, sC.b)()))
      })
    }
    const SC = (0, yr.jsx)(kC, {});
    var RC = tr(1693),
      NC = tr(1696),
      yC = tr(35935),
      qC = tr(5671),
      BC = tr(4982),
      aC = tr(5067),
      eC = tr(10199),
      ZC = tr(35938),
      vC = tr(35949),
      wC = tr(2227),
      xC = tr(6169);

    function jC(rr) {
      let {
        item: Lr,
        size: tr
      } = rr;
      const {
        image: pr,
        schematicId: sr,
        imageColour: Kr
      } = Lr;
      if (sr) return (0, yr.jsx)("div", {
        className: "ShopSchematic",
        style: tr && {
          width: `${tr.width}rem`,
          height: `${tr.height}rem`
        },
        children: (0, yr.jsx)(xC.b, {
          game: {
            schematicId: sr
          }
        })
      });
      var Cr, kr, Sr;
      if ((0, wC.d)(pr)) return tr ? (0, yr.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${tr.width}rem`,
          height: "0",
          minHeight: `${tr.height}rem`
        },
        children: (0, yr.jsx)(wC.b, {
          itemName: pr,
          amount: null !== (Cr = Lr.amount) && void 0 !== Cr ? Cr : 0,
          amountFontSize: tr.height / 4 + "rem",
          enchantmentTier: null === (kr = Lr.enchant) || void 0 === kr ? void 0 : kr.tier
        })
      }) : (0, yr.jsx)(wC.b, {
        itemName: pr,
        amount: 0,
        enchantmentTier: null === (Sr = Lr.enchant) || void 0 === Sr ? void 0 : Sr.tier
      });
      const Rr = pr.slice(-4);
      return ".jpg" === Rr || ".png" === Rr ? (0, yr.jsx)(gC, {
        image: pr,
        width: null === tr || void 0 === tr ? void 0 : tr.width
      }) : (0, yr.jsx)(br.d, {
        name: pr,
        className: "SelectedItemImage",
        style: {
          color: Kr
        }
      })
    }

    function gC(rr) {
      let {
        image: Lr,
        width: tr
      } = rr;
      const {
        gameNameWithVariation: pr
      } = (0, st.i)("connectedGame"), sr = Lr.endsWith(".jpg");
      return (0, yr.jsx)("img", {
        className: Cr()({
          ShopPixelImage: !sr
        }),
        style: void 0 === tr ? void 0 : {
          width: `${sr?1.6*tr:tr}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,dr.ic)(pr)}/${Lr}`,
        alt: Lr,
        draggable: !1
      })
    }
    var cC = tr(2207),
      lC = tr(1399),
      fC = tr(1914),
      uC = tr(10266),
      HC = tr(3656),
      EC = tr(3664),
      YC = tr(35952);
    const FC = [{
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

    function iC(rr) {
      for (const {
          threshold: Lr,
          suffix: tr
        }
        of FC)
        if (rr >= Lr) {
          const pr = rr / Lr;
          return pr >= 100 ? `${Math.floor(pr)}${tr}` : pr >= 10 ? `${pr.toFixed(1).replace(/\.0$/,"")}${tr}` : `${pr.toFixed(2).replace(/\.?0+$/,"")}${tr}`
        } return String(rr)
    }
    const nC = {
        normal: "0.8em",
        big: "1em"
      },
      DC = (0, pr.memo)((function(rr) {
        let {
          item: Lr,
          amount: tr = 0,
          size: pr = "normal",
          tier: sr = null
        } = rr;
        return (0, yr.jsx)("div", {
          className: Cr()("SmpSlot", `SmpSlot-${pr}`),
          children: Lr && (0, yr.jsx)(wC.b, {
            itemName: Lr,
            amount: tr > 1 ? tr : 0,
            amountFontSize: nC[pr],
            enchantmentTier: sr
          })
        })
      }));

    function TC(rr) {
      let {
        amount: Lr,
        exact: tr = !1,
        className: pr
      } = rr;
      return (0, yr.jsxs)("span", {
        className: Cr()("SmpGold", pr),
        children: [(0, yr.jsx)("span", {
          className: "SmpCoin",
          children: (0, yr.jsx)(wC.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), tr ? Lr.toLocaleString("en-US") : iC(Lr)]
      })
    }

    function JC(rr) {
      let {
        count: Lr = 5,
        grid: tr = !1
      } = rr;
      return (0, yr.jsx)("div", {
        className: tr ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: Lr
        }, ((rr, Lr) => (0, yr.jsxs)("div", {
          className: Cr()(tr ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, yr.jsx)("div", {
            className: Cr()("SmpSlot", tr ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, yr.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, yr.jsx)("b", {}), (0, yr.jsx)("small", {})]
          }), (0, yr.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, Lr)))
      })
    }

    function WC(rr) {
      let {
        title: Lr,
        children: tr
      } = rr;
      return (0, yr.jsxs)("div", {
        className: "SmpEmpty",
        children: [(0, yr.jsx)("b", {
          children: Lr
        }), tr && (0, yr.jsx)("small", {
          children: tr
        })]
      })
    }

    function PC(rr) {
      let {
        entry: Lr
      } = rr;
      return (0, yr.jsx)(WC, {
        title: (0, yr.jsx)(cC.c, {
          text: Lr.item.customTitle
        }),
        children: (0, yr.jsx)(cC.c, {
          text: Lr.item.description
        })
      })
    }

    function oC(rr) {
      return (0, yr.jsx)(wK.b, {
        ...rr,
        className: Cr()("SmpChoice", rr.className),
        reselectable: !0
      })
    }

    function OC() {
      return (0, yr.jsx)("span", {
        className: "SmpLoader",
        children: (0, yr.jsx)(ur.e, {})
      })
    }

    function AC(rr) {
      let {
        value: Lr,
        onChange: tr,
        min: sr = 1,
        max: Kr,
        step: Cr = 1,
        label: br
      } = rr;
      const kr = (0, pr.useRef)(null),
        Sr = (0, pr.useRef)(Lr);
      Sr.current = Lr;
      const [Rr, Nr] = (0, pr.useState)(null), qr = rr => Math.max(sr, Math.min(Kr, Math.floor(rr))), Br = rr => {
        const Lr = Sr.current,
          pr = "function" === typeof Cr ? Cr(Lr, rr) : Cr,
          sr = qr(Lr + pr * rr);
        Sr.current = sr, tr(sr)
      };
      (0, pr.useEffect)((() => {
        if (null === Rr) return;
        let rr;
        const Lr = () => {
            Nr(null)
          },
          tr = setTimeout((() => {
            rr = setInterval((() => {
              Br(Rr);
              const rr = Sr.current;
              (Rr > 0 ? rr >= Kr : rr <= sr) && Lr()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", Lr), window.addEventListener("pointercancel", Lr), window.addEventListener("blur", Lr), () => {
          clearTimeout(tr), clearInterval(rr), window.removeEventListener("pointerup", Lr), window.removeEventListener("pointercancel", Lr), window.removeEventListener("blur", Lr)
        }
      }), [Rr]), (0, pr.useEffect)((() => {
        const rr = kr.current;
        rr && document.activeElement !== rr && rr.value !== String(Lr) && (rr.value = String(Lr))
      }), [Lr]), (0, pr.useEffect)((() => {
        const rr = kr.current;
        if (!rr) return;
        const Lr = () => {
          rr.value = String(Sr.current)
        };
        return rr.addEventListener("blur", Lr), () => {
          rr.removeEventListener("blur", Lr)
        }
      }), []);
      const ar = rr => (0, yr.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${rr>0?"More":"Less"} ${br}`,
        disabled: rr > 0 ? Lr >= Kr : Lr <= sr,
        onPointerDown: Lr => {
          0 === Lr.button && (Br(rr), Nr(rr))
        },
        onKeyDown: Lr => {
          "Enter" !== Lr.key && " " !== Lr.key || Br(rr)
        },
        onContextMenu: rr => {
          rr.preventDefault()
        },
        children: rr > 0 ? "+" : "\u2212"
      });
      return (0, yr.jsxs)("div", {
        className: "SmpStepper",
        children: [ar(-1), (0, yr.jsx)(fr.b, {
          className: "SmpStepperInput",
          domRef: kr,
          defaultValue: String(Lr),
          ariaLabel: br,
          type: "text",
          blurOnEnter: !0,
          onValueChange: rr => {
            const Lr = rr.replace(/[^\d]/g, "");
            kr.current && Lr !== rr && (kr.current.value = Lr), "" !== Lr && tr(qr(Number(Lr)))
          }
        }), ar(1)]
      })
    }

    function dC(rr) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, rr))) - 1))
    }
    var IC = tr(35955),
      XC = tr(1378);
    const MC = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    XC.x, dr.bd.length;
    new Map;
    var hC = tr(4846);

    function mC(rr, Lr) {
      var tr;
      return Lr && (null === (tr = rr[Lr]) || void 0 === tr ? void 0 : tr.smp) || null
    }

    function GC(rr, Lr) {
      const tr = [];
      for (const sr of (0, YC.o)(rr)) {
        var pr;
        const Kr = rr[sr];
        (null === (pr = Kr.smp) || void 0 === pr ? void 0 : pr.kind) === Lr && tr.push({
          key: sr,
          item: Kr,
          meta: Kr.smp
        })
      }
      return tr
    }

    function QC(rr, Lr) {
      var tr;
      return null !== (tr = GC(rr, Lr)[0]) && void 0 !== tr ? tr : null
    }
    const VC = "50% 0% 50% 0%",
      zC = [{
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

    function UC(rr) {
      const Lr = rr - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: tr,
          suffix: pr
        }
        of zC)
        if (Lr >= tr) return `${Math.floor(Lr/tr)}${pr}`;
      return "<1s"
    }

    function rb(rr) {
      const Lr = rr.map(eC.e),
        tr = [];
      return Lr.forEach(((rr, pr) => {
        const sr = function(rr) {
            const Lr = rr.match(/\d+/);
            return Lr ? Number(Lr[0]) : 0
          }(rr),
          Kr = pr === Lr.length - 1;
        (Kr || 1 === sr || 10 === sr || 100 === sr) && tr.push({
          label: rr,
          quantity: sr,
          isAll: Kr
        })
      })), tr
    }
    let Lb = null;

    function tb(rr, Lr) {
      const tr = Lr.trim().toLowerCase();
      if (!tr) return [];
      const pr = rr => {
          if (rr === tr) return 0;
          if (rr.startsWith(tr)) return 1;
          const Lr = rr.indexOf(tr);
          return -1 === Lr ? -1 : 2 + Lr
        },
        sr = [];
      for (const br of rr) {
        const rr = [pr(br.lowerLabel), pr(br.lowerName)].filter((rr => -1 !== rr));
        rr.length && sr.push({
          item: br,
          rank: Math.min(...rr)
        })
      }
      if (sr.length > 0) return sr.sort(((rr, Lr) => rr.rank - Lr.rank)).map((rr => rr.item));
      const Kr = [...tr],
        Cr = rr => {
          let Lr = 0;
          for (const tr of Kr) {
            if (Lr = rr.indexOf(tr, Lr), -1 === Lr) return !1;
            Lr++
          }
          return !0
        };
      return rr.filter((rr => Cr(rr.lowerLabel) || Cr(rr.lowerName)))
    }

    function pb(rr, Lr) {
      var tr;
      return null !== (tr = null === rr || void 0 === rr ? void 0 : rr[Lr]) && void 0 !== tr ? tr : Lr
    }

    function sb(rr, Lr) {
      const tr = rr.userInput;
      return void 0 !== Lr && "dropdown" === (null === tr || void 0 === tr ? void 0 : tr.type) && tr.dropdownOptions.map(eC.e).includes(Lr) ? Lr : function(rr) {
        const Lr = rr.userInput;
        if ("dropdown" !== (null === Lr || void 0 === Lr ? void 0 : Lr.type) || 0 === Lr.dropdownOptions.length) return null;
        const tr = Lr.dropdownOptions.map(eC.e);
        return Lr.initialValue && tr.includes(Lr.initialValue) ? Lr.initialValue : tr[tr.length - 1]
      }(rr)
    }

    function Kb(rr) {
      return void 0 === rr ? "" : JSON.stringify(rr)
    }
    const Cb = (0, pr.createContext)(null);

    function bb() {
      return (0, pr.useContext)(Cb)
    }
    var kb = tr(4033);
    const Sb = (0, pr.memo)((function(rr) {
        let {
          name: Lr,
          label: tr,
          onPick: pr
        } = rr;
        return (0, yr.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: tr,
          onClick: () => {
            pr(Lr)
          },
          children: [(0, yr.jsx)(DC, {
            item: Lr,
            size: "big"
          }), (0, yr.jsx)("span", {
            children: tr
          })]
        })
      })),
      Rb = (0, pr.memo)((function(rr) {
        let {
          items: Lr,
          query: tr,
          onPick: sr
        } = rr;
        const {
          t: Kr
        } = (0, kr.z)(), [Cr, br] = (0, pr.useState)(new Set), Sr = (0, pr.useMemo)((() => function(rr) {
          const Lr = new Map;
          for (const tr of rr) {
            let rr = Lr.get(tr.category);
            rr || (rr = [], Lr.set(tr.category, rr)), rr.push(tr)
          }
          return [...MC, "other"].filter((rr => Lr.has(rr))).map((rr => ({
            category: rr,
            items: Lr.get(rr)
          })))
        }(Lr)), [Lr]), Rr = (0, pr.useMemo)((() => tb(Lr, tr).slice(0, 60)), [Lr, tr]);
        return tr.trim() ? 0 === Rr.length ? (0, yr.jsx)(WC, {
          title: Kr("smpShop:noItemsFound", {
            query: tr.trim()
          }),
          children: Kr("smpShop:tryShorterName")
        }) : (0, yr.jsx)(kb.c, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: VC,
          observerUpdateDeps: [tr],
          children: Rr.map((rr => (0, yr.jsx)(Sb, {
            name: rr.name,
            label: rr.label,
            onPick: sr
          }, rr.name)))
        }) : (0, yr.jsx)(yr.Fragment, {
          children: Sr.map((rr => {
            let {
              category: Lr,
              items: tr
            } = rr;
            const pr = Cr.has(Lr) || tr.length <= 48,
              kr = pr ? tr : tr.slice(0, 48);
            return (0, yr.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, yr.jsxs)("h4", {
                children: [Kr("other" === Lr ? "smpShop:otherItems" : `creativeInventory:${Lr}`), !pr && (0, yr.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    br(new Set([...Cr, Lr]))
                  },
                  children: Kr("smpShop:showAll", {
                    count: tr.length
                  })
                })]
              }), (0, yr.jsx)(kb.c, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: VC,
                observerUpdateDeps: [pr],
                children: kr.map((rr => (0, yr.jsx)(Sb, {
                  name: rr.name,
                  label: rr.label,
                  onPick: sr
                }, rr.name)))
              })]
            }, Lr)
          }))
        })
      }));

    function Nb(rr, Lr) {
      const {
        searched: tr,
        shown: sr,
        searchFor: Kr,
        loading: Cr
      } = function(rr, Lr) {
        var tr;
        const sr = bb(),
          [Kr, Cr] = (0, pr.useState)(void 0),
          br = (0, pr.useRef)(void 0),
          kr = (0, pr.useRef)(0),
          Sr = (0, pr.useRef)(void 0),
          Rr = null !== (tr = null === rr || void 0 === rr ? void 0 : rr.meta.item) && void 0 !== tr ? tr : null,
          Nr = !!rr && sr.isPending(rr.key);
        (0, pr.useEffect)((() => {
          if (!rr || Nr || !Lr || void 0 === Kr || Kr === Rr) return;
          const tr = Kr === br.current && sr.gaveUpAt(rr.key) > kr.current && Sr.current !== Kr;
          (Kr !== br.current || tr) && sr.act(rr.key, null !== Kr && void 0 !== Kr ? Kr : "*", tr) && (tr && (Sr.current = Kr), br.current = Kr, kr.current = Date.now())
        }), [rr, Nr, Lr, Kr, Rr, sr]);
        const yr = (0, pr.useCallback)((rr => {
            br.current = void 0, Sr.current = void 0, Cr(rr)
          }), []),
          qr = void 0 !== Kr && Kr !== Rr && (Nr || br.current !== Kr);
        return {
          searched: Rr,
          shown: qr ? Kr : Rr,
          searchFor: yr,
          loading: qr || Nr || null !== Rr && !Lr
        }
      }(rr, Lr), br = (0, pr.useMemo)((() => function() {
        var rr;
        let Lr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const sr = `${(0,hC.e)()}\x1f${Lr.join("\x1e")}\x1f${tr.join("\x1e")}\x1f${JSON.stringify(pr)}`;
        if ((null === (rr = Lb) || void 0 === rr ? void 0 : rr.key) === sr) return Lb.items;
        const Kr = new Set(tr),
          Cr = new Set,
          br = [],
          kr = (rr, Lr) => {
            var tr;
            if (!rr || Cr.has(rr) || Kr.has(rr)) return;
            Cr.add(rr);
            const sr = null !== (tr = pr[rr]) && void 0 !== tr ? tr : rr;
            br.push({
              name: rr,
              label: sr,
              lowerLabel: sr.toLowerCase(),
              lowerName: rr.toLowerCase(),
              category: Lr
            })
          };
        for (const Rr of (0, IC.creativeItemIds)()) {
          var Sr;
          (0, IC.itemIsDisabled)(Rr, !0, !0, !1) || (0, IC.showOnlyInCreativeSearch)(Rr) || kr((0, hC.d)(Rr), null !== (Sr = (0, IC.creativeCategoryOf)(Rr)) && void 0 !== Sr ? Sr : "other")
        }
        for (const Rr of Lr) kr(Rr, "other");
        return Lb = {
          key: sr,
          items: br
        }, br
      }(null === rr || void 0 === rr ? void 0 : rr.meta.extra, null === rr || void 0 === rr ? void 0 : rr.meta.excluded, null === rr || void 0 === rr ? void 0 : rr.meta.names)), [null === rr || void 0 === rr ? void 0 : rr.meta.extra, null === rr || void 0 === rr ? void 0 : rr.meta.excluded, null === rr || void 0 === rr ? void 0 : rr.meta.names]), [kr, Sr] = (0, pr.useState)(""), [Rr, Nr] = (0, pr.useState)(0), [yr, qr] = (0, pr.useState)("recent"), Br = (0, pr.useCallback)((rr => {
        Sr(""), Nr((rr => rr + 1)), Kr(rr)
      }), [Kr]), ar = "browse" === yr || "" !== kr.trim();
      return {
        searched: tr,
        shown: sr,
        searchFor: Kr,
        loading: Cr,
        catalogue: br,
        names: null === rr || void 0 === rr ? void 0 : rr.meta.names,
        query: kr,
        setQuery: Sr,
        searchBoxKey: Rr,
        pickItem: Br,
        setView: qr,
        browsing: ar
      }
    }

    function yb(rr) {
      let {
        browser: Lr,
        children: tr
      } = rr;
      const {
        t: pr
      } = (0, kr.z)(), sr = bb();
      return (0, yr.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, yr.jsx)("div", {
          className: "SmpSearch",
          children: (0, yr.jsx)(fr.b, {
            className: "SmpSearchInput",
            placeholderText: pr("smpShop:searchPlaceholder"),
            defaultValue: Lr.query,
            onValueChange: rr => {
              Lr.setQuery(rr), Lr.searched && rr.trim() && Lr.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const rr = tb(Lr.catalogue, Lr.query)[0];
              rr ? Lr.pickItem(rr.name) : Lr.query.trim() && sr.notify(pr("smpShop:noItemsFound", {
                query: Lr.query.trim()
              }))
            }
          }, Lr.searchBoxKey)
        }), tr]
      })
    }

    function qb(rr) {
      let {
        browser: Lr,
        recentLabel: tr,
        children: pr
      } = rr;
      const {
        t: sr
      } = (0, kr.z)();
      return (0, yr.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, yr.jsx)(oC, {
          options: [{
            value: "recent",
            label: tr
          }, {
            value: "browse",
            label: sr("smpShop:browseItems")
          }],
          value: Lr.browsing ? "browse" : "recent",
          onChange: Lr.setView,
          ariaLabel: sr("smpShop:show")
        }), !Lr.browsing && pr]
      })
    }

    function Bb(rr) {
      let {
        item: Lr,
        names: tr,
        summary: pr,
        onBack: sr,
        children: Kr
      } = rr;
      const {
        t: Cr
      } = (0, kr.z)();
      return (0, yr.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, yr.jsx)(Rr.b, {
          className: "SmpBackButton",
          onClick: sr,
          children: Cr("general:back")
        }), (0, yr.jsx)(DC, {
          item: Lr,
          size: "big"
        }), (0, yr.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, yr.jsx)("b", {
            children: pb(tr, Lr)
          }), pr && (0, yr.jsx)("small", {
            children: pr
          })]
        }), Kr]
      })
    }

    function ab(rr) {
      let {
        browser: Lr,
        className: tr,
        action: pr,
        above: sr,
        list: Kr,
        summary: br,
        recentLabel: kr,
        listControls: Sr,
        onBack: Rr
      } = rr;
      return (0, yr.jsxs)("div", {
        className: Cr()("SmpScreen", tr),
        children: [(0, yr.jsx)(yb, {
          browser: Lr,
          children: pr
        }), Lr.shown && (0, yr.jsx)(Bb, {
          item: Lr.shown,
          names: Lr.names,
          summary: !Lr.loading && br,
          onBack: () => {
            null === Rr || void 0 === Rr || Rr(), Lr.searchFor(null)
          },
          children: Sr
        }), sr, Lr.shown ? Kr : (0, yr.jsxs)(yr.Fragment, {
          children: [(0, yr.jsx)(qb, {
            browser: Lr,
            recentLabel: kr,
            children: Sr
          }), Lr.browsing ? (0, yr.jsx)(Rb, {
            items: Lr.catalogue,
            query: Lr.query,
            onPick: Lr.pickItem
          }) : Kr]
        })]
      })
    }

    function eb(rr, Lr) {
      const tr = rr.map((rr => {
        let {
          meta: Lr
        } = rr;
        return Lr.pricePerItem
      }));
      return "min" === Lr ? Math.min(...tr) : Math.max(...tr)
    }
    var Zb = tr(7860);
    const vb = (0, pr.memo)((function(rr) {
      var Lr;
      const {
        t: tr
      } = (0, kr.z)(), pr = null === rr.seller, sr = rr.quantity * rr.pricePerItem;
      return (0, yr.jsxs)("div", {
        className: rr.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, yr.jsx)(DC, {
          item: rr.item,
          amount: rr.quantity,
          size: rr.grid ? "big" : "normal",
          tier: rr.tier
        }), (0, yr.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, yr.jsx)("b", {
            children: (0, yr.jsx)(cC.c, {
              text: null !== (Lr = rr.title) && void 0 !== Lr ? Lr : `${rr.quantity}x ${rr.item}`
            })
          }), (0, yr.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, yr.jsx)("span", {
              children: pr ? tr("smpShop:you") : (0, yr.jsx)(cC.c, {
                text: [{
                  entityName: rr.seller
                }]
              })
            }), (0, yr.jsx)("span", {
              children: tr("smpShop:timeLeft", {
                time: UC(rr.expiresAt)
              })
            })]
          })]
        }), (0, yr.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, yr.jsx)(TC, {
            amount: rr.pricePerItem
          }), (0, yr.jsx)("small", {
            children: tr("smpShop:each")
          })]
        }), (0, yr.jsx)(Rr.d, {
          className: "SmpBuyButton",
          disabled: pr || !rr.canAfford && !rr.busy,
          loading: rr.busy,
          onClick: () => {
            rr.onBuy(rr.itemKey)
          },
          children: pr ? tr("smpShop:yours") : (0, yr.jsx)(TC, {
            amount: sr
          })
        })]
      })
    }));

    function wb(rr) {
      let {
        view: Lr,
        onChange: tr
      } = rr;
      const {
        t: pr
      } = (0, kr.z)();
      return (0, yr.jsx)(wK.b, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: pr("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, yr.jsx)(br.d, {
            name: "list"
          }),
          ariaLabel: pr("smpShop:listView")
        }, {
          value: "grid",
          label: (0, yr.jsx)(br.d, {
            name: "grid-2"
          }),
          ariaLabel: pr("smpShop:gridView")
        }],
        value: Lr,
        onChange: tr
      })
    }

    function xb(rr) {
      let {
        entries: Lr,
        view: tr
      } = rr;
      const {
        t: pr
      } = (0, kr.z)(), sr = bb(), Kr = "grid" === tr;
      return (0, yr.jsxs)(yr.Fragment, {
        children: [!Kr && (0, yr.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, yr.jsx)("span", {}), (0, yr.jsx)("span", {
            children: pr("smpShop:columnItem")
          }), (0, yr.jsx)("span", {
            children: pr("smpShop:columnPriceEach")
          }), (0, yr.jsx)("span", {
            children: pr("smpShop:columnTotal")
          })]
        }), (0, yr.jsx)(kb.c, {
          lazyLoadedClassName: Kr ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: VC,
          observerUpdateDeps: [Lr.length],
          children: Lr.map((rr => {
            var Lr, tr;
            let {
              key: pr,
              item: Cr,
              meta: br
            } = rr;
            const kr = br.quantity * br.pricePerItem;
            return (0, yr.jsx)(vb, {
              itemKey: pr,
              item: br.item,
              title: Cr.customTitle,
              quantity: br.quantity,
              pricePerItem: br.pricePerItem,
              seller: br.seller,
              expiresAt: br.expiresAt,
              tier: null !== (Lr = null === (tr = Cr.enchant) || void 0 === tr ? void 0 : tr.tier) && void 0 !== Lr ? Lr : null,
              busy: sr.isPending(pr) || null !== br.seller && !1 === Cr.canBuy,
              canAfford: sr.canAfford(Cr, kr),
              grid: Kr,
              onBuy: sr.act
            }, pr)
          }))
        }, tr)]
      })
    }
    const jb = [1, 10, 100],
      gb = [1, 10, 100, 999];

    function cb(rr) {
      var Lr, tr, sr, Kr, Sr, Nr, qr, Br, ar, er;
      const {
        t: Zr
      } = (0, kr.z)(), vr = bb(), {
        creator: wr,
        mode: xr
      } = rr, [jr, gr] = (0, pr.useState)(null !== (Lr = null === wr || void 0 === wr ? void 0 : wr.meta.item) && void 0 !== Lr ? Lr : null), [cr, lr] = (0, pr.useState)(1), [ur, Hr] = (0, pr.useState)(0), [Er, Yr] = (0, pr.useState)(""), [Fr, ir] = (0, pr.useState)(0), nr = (0, pr.useRef)(jr), Dr = (0, pr.useRef)(!1), [Tr, Jr] = (0, pr.useState)(!1), Wr = null !== (tr = null === wr || void 0 === wr ? void 0 : wr.meta.item) && void 0 !== tr ? tr : null, Pr = null !== (sr = null === wr || void 0 === wr ? void 0 : wr.meta.owned) && void 0 !== sr ? sr : 0;
      (0, pr.useEffect)((() => {
        rr.searching || null === Wr || Wr === nr.current || (nr.current = Wr, Dr.current = !1, gr(Wr), Hr(0), lr("list" === xr ? Math.max(1, Pr) : 1))
      }), [Wr, rr.searching]);
      const or = !!wr && !!jr && wr.meta.item === jr,
        Or = or ? wr.meta.owned : null !== (Kr = null === (Sr = rr.inventory) || void 0 === Sr || null === (Nr = Sr.find((rr => rr.item === jr))) || void 0 === Nr ? void 0 : Nr.quantity) && void 0 !== Kr ? Kr : 0,
        Ar = "list" === xr ? Math.max(1, Or) : 45954,
        dr = null !== (qr = rr.prices[0]) && void 0 !== qr ? qr : null,
        Ir = rr.prices.length ? Math.round(rr.prices.reduce(((rr, Lr) => rr + Lr), 0) / rr.prices.length) : null,
        Xr = null === (Br = rr.inventory) || void 0 === Br || null === (ar = Br.find((rr => rr.item === jr))) || void 0 === ar ? void 0 : ar.sellPrice;
      (0, pr.useEffect)((() => {
        var rr;
        or && (lr((rr => "list" === xr ? Math.min(Math.max(1, rr), Math.max(1, Or)) : rr)), Dr.current || Hr(null !== (rr = null !== dr && void 0 !== dr ? dr : Ir) && void 0 !== rr ? rr : Math.max(1, null !== Xr && void 0 !== Xr ? Xr : 1)))
      }), [or, Or, jr, dr, Ir]);
      const Mr = rr => {
          Dr.current = !0, Hr(rr)
        },
        hr = Lr => {
          var tr, pr, sr;
          nr.current = Lr, Dr.current = !1, Jr(!1), Yr(""), ir((rr => rr + 1)), gr(Lr), Hr(0), lr("list" === xr && null !== (tr = null === (pr = rr.inventory) || void 0 === pr || null === (sr = pr.find((rr => rr.item === Lr))) || void 0 === sr ? void 0 : sr.quantity) && void 0 !== tr ? tr : 1), (null === wr || void 0 === wr ? void 0 : wr.meta.item) !== Lr && rr.onPickItem(Lr)
        },
        mr = cr * ur,
        Gr = "list" === xr && null !== wr && void 0 !== wr && wr.meta.fee ? function(rr, Lr) {
          const tr = Math.max(0, Lr - rr.taxFreeAllowance);
          return Math.ceil(Math.round(tr * rr.rate * 1e6) / 1e6)
        }(wr.meta.fee, mr) : 0,
        Qr = !!wr && vr.isPending(wr.key),
        Vr = or && !rr.searching && cr >= 1 && ur >= 1 && ("order" === xr || Or >= cr) && !Qr,
        zr = !!jr && !or && !rr.searching && cr >= 1 && ur >= 1,
        Ur = () => {
          Vr ? vr.act(wr.key, `${cr}|${ur}`) : zr && (rr.onPickItem(jr), Jr(!0))
        };
      (0, pr.useEffect)((() => {
        Tr && or && !rr.searching && (Jr(!1), Ur())
      }), [Tr, or, rr.searching]);
      const rL = !!jr && !or && (rr.searching || Tr),
        LL = jr ? pb(rr.names, jr) : "",
        tL = (0, pr.useMemo)((() => tb(rr.catalogue, Er).slice(0, 8)), [rr.catalogue, Er]),
        pL = ("list" === xr ? jb.filter((rr => rr < Or)) : gb).map((rr => ({
          value: rr,
          label: String(rr)
        })));
      "list" === xr && Or > 0 && pL.push({
        value: Or,
        label: Zr("smpShop:all", {
          count: Or
        })
      });
      const sL = [];
      return null !== dr && (dr > 1 && sL.push({
        value: dr - 1,
        label: Zr("smpShop:undercut", {
          price: iC(dr - 1)
        })
      }), sL.push({
        value: dr,
        label: Zr("smpShop:lowest", {
          price: iC(dr)
        })
      })), null !== Ir && Ir !== dr && sL.push({
        value: Ir,
        label: Zr("smpShop:average", {
          price: iC(Ir)
        })
      }), (0, yr.jsxs)("div", {
        className: "SmpTradeForm",
        children: [(0, yr.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, yr.jsx)("b", {
            children: Zr("list" === xr ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, yr.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": Zr("smpShop:close"),
            onClick: rr.onClose,
            children: (0, yr.jsx)(br.d, {
              name: "xmark"
            })
          })]
        }), "list" === xr && (0, yr.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (er = rr.inventory) && void 0 !== er && er.length ? rr.inventory.map((rr => {
            let {
              item: Lr,
              quantity: tr
            } = rr;
            return (0, yr.jsx)("button", {
              type: "button",
              title: Lr,
              className: Cr()("SmpPickerSlot", {
                SmpPickerSlotOn: Lr === jr
              }),
              onClick: () => {
                hr(Lr)
              },
              children: (0, yr.jsx)(DC, {
                item: Lr,
                amount: tr
              })
            }, Lr)
          })) : (0, yr.jsx)("span", {
            className: "SmpMuted",
            children: Zr("smpShop:nothingToList")
          })
        }), ("list" === xr || !jr) && (0, yr.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, yr.jsx)(fr.b, {
            className: "SmpSearchInput",
            placeholderText: Zr("list" === xr ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: Er,
            onValueChange: Yr,
            blurOnEnter: !0,
            onEnter: () => {
              tL[0] && hr(tL[0].name)
            }
          }, Fr), tL.length > 0 && (0, yr.jsx)("div", {
            className: "SmpPicker",
            children: tL.map((rr => {
              let {
                name: Lr
              } = rr;
              return (0, yr.jsx)("button", {
                type: "button",
                title: Lr,
                className: Cr()("SmpPickerSlot", {
                  SmpPickerSlotOn: Lr === jr
                }),
                onClick: () => {
                  hr(Lr)
                },
                children: (0, yr.jsx)(DC, {
                  item: Lr
                })
              }, Lr)
            }))
          })]
        }), jr && (0, yr.jsxs)(yr.Fragment, {
          children: [(0, yr.jsxs)("div", {
            className: "SmpPickedName",
            children: [LL, rL && (0, yr.jsx)(OC, {})]
          }), (0, yr.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, yr.jsxs)("div", {
              className: "SmpField",
              children: [(0, yr.jsxs)("span", {
                children: [Zr("smpShop:quantity"), "list" === xr && or && (0, yr.jsx)("small", {
                  children: Zr("smpShop:youHave", {
                    count: Or
                  })
                })]
              }), (0, yr.jsx)(AC, {
                value: cr,
                onChange: lr,
                max: Ar,
                label: Zr("smpShop:quantity")
              }), (0, yr.jsx)(oC, {
                options: pL,
                value: cr,
                onChange: lr,
                ariaLabel: Zr("smpShop:quantity")
              })]
            }), (0, yr.jsxs)("div", {
              className: "SmpField",
              children: [(0, yr.jsx)("span", {
                children: Zr("smpShop:pricePerItem")
              }), (0, yr.jsx)(AC, {
                value: Math.max(1, ur),
                onChange: Mr,
                max: 9999999,
                step: dC,
                label: Zr("smpShop:pricePerItem")
              }), (0, yr.jsx)(oC, {
                options: sL,
                value: ur,
                onChange: Mr,
                ariaLabel: Zr("smpShop:pricePerItem")
              })]
            })]
          }), "list" === xr && (0, yr.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, yr.jsxs)("span", {
              children: [Zr("smpShop:youGet"), " ", (0, yr.jsx)(TC, {
                amount: Math.max(0, mr - Gr),
                exact: !0
              })]
            }), (0, yr.jsx)("small", {
              children: Gr > 0 ? Zr("smpShop:listingFee", {
                fee: Gr.toLocaleString("en-US")
              }) : Zr("smpShop:listingRules")
            })]
          }), (0, yr.jsx)(Rr.n, {
            className: "SmpSubmit",
            disabled: !Vr && !zr && !Qr,
            loading: Qr || rL || or && rr.searching,
            onClick: Ur,
            children: "list" === xr ? Zr("smpShop:listButton", {
              count: cr,
              item: LL
            }) : (0, yr.jsxs)(yr.Fragment, {
              children: [Zr("smpShop:orderButton", {
                count: cr,
                item: LL
              }), " ", ur >= 1 && (0, yr.jsx)(TC, {
                amount: mr
              })]
            })
          })]
        })]
      })
    }

    function lb() {
      var rr;
      const {
        t: Lr
      } = (0, kr.z)(), tr = bb(), sr = null === (rr = tr.shopInfo[tr.categoryKey]) || void 0 === rr ? void 0 : rr.items, Kr = QC(sr, "search"), Cr = QC(sr, "creator"), br = GC(sr, "enchantedCreator"), Sr = GC(sr, "listing"), Nr = QC(sr, "empty"), qr = Nb(Kr, Sr.length > 0 || null !== Nr), {
        searched: Br,
        shown: ar,
        loading: er
      } = qr, [Zr, vr] = (0, pr.useState)(!1), [wr, xr] = function() {
        const [rr, Lr] = (0, Zb.d)("smpMarketView", "list");
        return ["grid" === rr ? "grid" : "list", Lr]
      }(), jr = "grid" === wr, gr = (0, pr.useMemo)((() => Sr.filter((rr => {
        let {
          meta: Lr
        } = rr;
        return null !== Lr.seller && Lr.item === Br
      })).map((rr => {
        let {
          meta: Lr
        } = rr;
        return Lr.pricePerItem
      })).sort(((rr, Lr) => rr - Lr))), [Sr, Br]), cr = (0, pr.useMemo)((() => {
        const rr = new Set(qr.catalogue.map((rr => {
          let {
            name: Lr
          } = rr;
          return Lr
        })));
        return function(rr) {
          for (const Lr in rr)
            if ("sell" === rr[Lr].smp) return GC(rr[Lr].items, "sell").filter((rr => {
              let {
                item: Lr
              } = rr;
              return !Lr.enchant
            })).map((rr => {
              let {
                meta: Lr
              } = rr;
              return {
                item: Lr.item,
                quantity: Lr.quantity,
                sellPrice: Lr.pricePerItem
              }
            }));
          return []
        }(tr.shopInfo).filter((Lr => {
          let {
            item: tr
          } = Lr;
          return rr.has(tr)
        }))
      }), [tr.shopInfo, qr.catalogue]);
      return (0, yr.jsx)(ab, {
        browser: qr,
        className: "SmpMarketTab",
        recentLabel: Lr("smpShop:recentlyListed"),
        action: (0, yr.jsx)(Rr.n, {
          className: "SmpSellButton",
          onClick: () => {
            vr((rr => !rr))
          },
          children: Lr("smpShop:sell")
        }),
        above: Zr && (0, yr.jsxs)(yr.Fragment, {
          children: [(0, yr.jsx)(cb, {
            mode: "list",
            creator: Cr,
            inventory: cr,
            catalogue: qr.catalogue,
            names: qr.names,
            searching: er,
            prices: gr,
            onPickItem: qr.searchFor,
            onClose: () => {
              vr(!1)
            }
          }), br.length > 0 && (0, yr.jsx)(fb, {
            entries: br
          })]
        }),
        listControls: (0, yr.jsx)(wb, {
          view: wr,
          onChange: xr
        }),
        summary: ar && (Sr.length > 0 ? Lr(1 === Sr.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: Sr.length,
          price: iC(eb(Sr, "min"))
        }) : Lr("smpShop:noOneSelling", {
          item: pb(qr.names, ar)
        })),
        list: er ? (0, yr.jsx)(JC, {
          grid: jr
        }) : Sr.length > 0 ? (0, yr.jsx)(xb, {
          entries: Sr,
          view: wr
        }) : Nr ? (0, yr.jsx)(PC, {
          entry: Nr
        }) : (0, yr.jsx)(JC, {
          count: 3,
          grid: jr
        })
      })
    }

    function fb(rr) {
      let {
        entries: Lr
      } = rr;
      const {
        t: tr
      } = (0, kr.z)(), sr = bb(), [Kr, Cr] = (0, pr.useState)({});
      return (0, yr.jsx)("div", {
        className: "SmpList",
        children: Lr.map((rr => {
          var Lr, pr, br;
          let {
            key: kr,
            item: Sr,
            meta: Nr
          } = rr;
          const qr = null !== (Lr = Kr[kr]) && void 0 !== Lr ? Lr : 1;
          return (0, yr.jsxs)("div", {
            className: "SmpRow",
            children: [(0, yr.jsx)(DC, {
              item: Nr.item,
              amount: Nr.quantity,
              tier: null !== (pr = null === (br = Sr.enchant) || void 0 === br ? void 0 : br.tier) && void 0 !== pr ? pr : null
            }), (0, yr.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, yr.jsx)("b", {
                children: (0, yr.jsx)(cC.c, {
                  text: Sr.customTitle
                })
              }), (0, yr.jsx)("small", {
                children: tr("smpShop:enchantedListing")
              })]
            }), (0, yr.jsx)(AC, {
              value: qr,
              onChange: rr => {
                Cr({
                  ...Kr,
                  [kr]: rr
                })
              },
              max: 9999999,
              step: dC,
              label: tr("smpShop:pricePerItem")
            }), (0, yr.jsxs)(Rr.n, {
              loading: sr.isPending(kr),
              onClick: () => {
                sr.act(kr, String(qr))
              },
              children: [tr("smpShop:list"), " ", (0, yr.jsx)(TC, {
                amount: qr
              })]
            })]
          }, kr)
        }))
      })
    }
    const ub = (0, pr.memo)((function(rr) {
      let {
        itemKey: Lr,
        item: tr,
        quantity: pr,
        pricePerItem: sr,
        tier: Kr,
        selected: br,
        onSelect: kr
      } = rr;
      return (0, yr.jsxs)("button", {
        type: "button",
        className: Cr()("SmpInventorySlot", {
          SmpInventorySlotOn: br
        }),
        title: tr,
        onClick: () => {
          kr(Lr)
        },
        children: [(0, yr.jsx)(DC, {
          item: tr,
          amount: pr,
          tier: Kr
        }), (0, yr.jsx)(TC, {
          amount: sr
        })]
      })
    }));

    function Hb() {
      var rr;
      const {
        t: Lr
      } = (0, kr.z)(), tr = bb(), sr = null === (rr = tr.shopInfo[tr.categoryKey]) || void 0 === rr ? void 0 : rr.items, Kr = GC(sr, "sell"), br = QC(sr, "empty"), [Sr, Rr] = (0, pr.useState)(null), [Nr, qr] = (0, pr.useState)({}), Br = Kr.find((rr => {
        let {
          key: Lr
        } = rr;
        return Lr === Sr
      }));
      return 0 === Kr.length ? (0, yr.jsx)("div", {
        className: "SmpScreen",
        children: (0, yr.jsx)(WC, {
          title: br ? (0, yr.jsx)(cC.c, {
            text: br.item.customTitle
          }) : Lr("smpShop:nothingToSell"),
          children: br && (0, yr.jsx)(cC.c, {
            text: br.item.description
          })
        })
      }) : (0, yr.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, yr.jsx)("div", {
          className: "SmpInventoryGrid",
          children: Kr.map((rr => {
            var Lr, tr;
            let {
              key: pr,
              item: sr,
              meta: Kr
            } = rr;
            return (0, yr.jsx)(ub, {
              itemKey: pr,
              item: Kr.item,
              quantity: Kr.quantity,
              pricePerItem: Kr.pricePerItem,
              tier: null !== (Lr = null === (tr = sr.enchant) || void 0 === tr ? void 0 : tr.tier) && void 0 !== Lr ? Lr : null,
              selected: pr === Sr,
              onSelect: Rr
            }, pr)
          }))
        }), (0, yr.jsx)("div", {
          className: Cr()("SmpSellBar", {
            SmpSellBarIdle: !Br
          }),
          children: Br ? (0, yr.jsx)(Eb, {
            entry: Br,
            choice: sb(Br.item, Nr[Br.key]),
            onChoose: rr => {
              qr({
                ...Nr,
                [Br.key]: rr
              })
            }
          }) : (0, yr.jsx)("span", {
            className: "SmpMuted",
            children: Lr("smpShop:tapToSell")
          })
        })]
      })
    }

    function Eb(rr) {
      var Lr, tr, pr, sr;
      let {
        entry: Kr,
        choice: Cr,
        onChoose: br
      } = rr;
      const {
        t: Sr
      } = (0, kr.z)(), Nr = bb(), {
        key: qr,
        item: Br,
        meta: ar
      } = Kr, er = rb("dropdown" === (null === (Lr = Br.userInput) || void 0 === Lr ? void 0 : Lr.type) ? Br.userInput.dropdownOptions : []), Zr = null === Cr ? 0 : -(0, eC.b)(Br, Cr);
      return (0, yr.jsxs)(yr.Fragment, {
        children: [(0, yr.jsx)(DC, {
          item: ar.item,
          amount: ar.quantity,
          tier: null !== (tr = null === (pr = Br.enchant) || void 0 === pr ? void 0 : pr.tier) && void 0 !== tr ? tr : null
        }), (0, yr.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, yr.jsx)("b", {
            children: (0, yr.jsx)(cC.c, {
              text: null !== (sr = Br.customTitle) && void 0 !== sr ? sr : ar.item
            })
          }), (0, yr.jsx)("small", {
            children: Sr("smpShop:sellEach", {
              count: ar.quantity
            })
          })]
        }), (0, yr.jsx)(oC, {
          options: er.map((rr => {
            let {
              label: Lr,
              quantity: tr,
              isAll: pr
            } = rr;
            return {
              value: Lr,
              label: pr ? Sr("smpShop:all", {
                count: tr
              }) : String(tr)
            }
          })),
          value: Cr,
          onChange: br,
          ariaLabel: Sr("smpShop:quantity")
        }), (0, yr.jsxs)(Rr.n, {
          loading: Nr.isPending(qr),
          disabled: null === Cr,
          onClick: () => {
            Nr.act(qr, Cr)
          },
          children: [Sr("smpShop:sellButton"), " ", (0, yr.jsx)(TC, {
            amount: Zr
          })]
        })]
      })
    }
    var Yb = tr(3328),
      Fb = tr(2369),
      ib = tr(35958),
      nb = tr(3227);

    function Db(rr) {
      let {
        count: Lr
      } = rr;
      const {
        t: tr
      } = (0, kr.z)(), pr = (0, vr.b)().userContext.getPlayerRanks().includes(Ir.f.rank), sr = (0, ib.h)(), Kr = pr ? Yb.j : Yb.e;
      return (0, yr.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [tr(Lr > Kr ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: Lr,
          limit: Kr
        }), !pr && sr && (0, yr.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, nb.w)("smpListings", "hyperLimit")
          },
          children: [(0, yr.jsx)(Fb.c, {}), " ", tr("smpShop:hyperRankUpTo", {
            count: Yb.j
          })]
        })]
      })
    }

    function Tb() {
      var rr;
      const {
        t: Lr
      } = (0, kr.z)(), tr = bb(), pr = null === (rr = tr.shopInfo[tr.categoryKey]) || void 0 === rr ? void 0 : rr.items, sr = GC(pr, "collect"), Kr = GC(pr, "myListing"), Cr = (rr, Lr) => tr.isPending(rr) || !1 === Lr.canBuy;
      return (0, yr.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, yr.jsx)("h3", {
          className: "SmpSectionTitle",
          children: Lr("smpShop:readyToCollect")
        }), sr.length > 0 ? (0, yr.jsx)("div", {
          className: "SmpList",
          children: sr.map((rr => {
            var pr, sr;
            let {
              key: Kr,
              item: br,
              meta: kr
            } = rr;
            return (0, yr.jsxs)("div", {
              className: "SmpRow",
              children: [(0, yr.jsx)(DC, {
                item: "sold" === kr.type ? "Gold Coin" : kr.item,
                amount: "sold" === kr.type ? 0 : kr.quantity,
                tier: null !== (pr = null === (sr = br.enchant) || void 0 === sr ? void 0 : sr.tier) && void 0 !== pr ? pr : null
              }), (0, yr.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, yr.jsx)("b", {
                  children: (0, yr.jsx)(cC.c, {
                    text: br.customTitle
                  })
                }), (0, yr.jsx)("small", {
                  children: (0, yr.jsx)(cC.c, {
                    text: br.description
                  })
                })]
              }), (0, yr.jsx)(Rr.j, {
                loading: Cr(Kr, br),
                onClick: () => {
                  tr.act(Kr)
                },
                children: Lr("smpShop:collect")
              })]
            }, Kr)
          }))
        }) : (0, yr.jsx)(WC, {
          title: Lr("smpShop:nothingToCollect"),
          children: Lr("smpShop:nothingToCollectHint")
        }), (0, yr.jsx)(Db, {
          count: Kr.length
        }), Kr.length > 0 ? (0, yr.jsx)("div", {
          className: "SmpList",
          children: Kr.map((rr => {
            var pr, sr;
            let {
              key: Kr,
              item: br,
              meta: kr
            } = rr;
            return (0, yr.jsxs)("div", {
              className: "SmpRow",
              children: [(0, yr.jsx)(DC, {
                item: kr.item,
                amount: kr.quantity,
                tier: null !== (pr = null === (sr = br.enchant) || void 0 === sr ? void 0 : sr.tier) && void 0 !== pr ? pr : null
              }), (0, yr.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, yr.jsx)("b", {
                  children: (0, yr.jsx)(cC.c, {
                    text: br.customTitle
                  })
                }), (0, yr.jsx)("small", {
                  children: Lr("smpShop:timeLeft", {
                    time: UC(kr.expiresAt)
                  })
                })]
              }), (0, yr.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, yr.jsx)(TC, {
                  amount: kr.pricePerItem
                }), (0, yr.jsx)("small", {
                  children: Lr("smpShop:each")
                })]
              }), (0, yr.jsx)(Rr.F, {
                loading: Cr(Kr, br),
                onClick: () => {
                  tr.act(Kr)
                },
                children: Lr("smpShop:cancel")
              })]
            }, Kr)
          }))
        }) : (0, yr.jsx)(WC, {
          title: Lr("smpShop:noActiveListings"),
          children: Lr("smpShop:noActiveListingsHint")
        })]
      })
    }

    function Jb(rr) {
      let {
        done: Lr,
        of: tr
      } = rr;
      return (0, yr.jsx)("span", {
        className: "SmpProgress",
        children: (0, yr.jsx)("i", {
          style: {
            width: `${Math.min(100,Lr/Math.max(1,tr)*100)}%`
          }
        })
      })
    }

    function Wb(rr) {
      var Lr, tr, pr;
      let {
        entry: sr,
        choice: Kr,
        onChoose: Cr
      } = rr;
      const {
        t: br
      } = (0, kr.z)(), Sr = bb(), {
        key: Nr,
        item: qr,
        meta: Br
      } = sr, ar = "dropdown" === (null === (Lr = qr.userInput) || void 0 === Lr ? void 0 : Lr.type) ? qr.userInput.dropdownOptions : [], er = !0 === Br.processing, Zr = null !== Br.creator && (Br.owned > 0 || er), vr = Zr && Br.owned > 0 ? rb(ar) : [], wr = null === Kr ? 0 : null !== (tr = null === (pr = vr.find((rr => rr.label === Kr))) || void 0 === pr ? void 0 : pr.quantity) && void 0 !== tr ? tr : 0;
      return (0, yr.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, yr.jsx)(DC, {
          item: Br.item
        }), (0, yr.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, yr.jsx)("b", {
            children: (0, yr.jsx)(cC.c, {
              text: qr.customTitle
            })
          }), (0, yr.jsxs)("small", {
            children: [(0, yr.jsx)(TC, {
              amount: Br.pricePerItem
            }), " ", br("smpShop:each"), " \xb7", " ", null === Br.creator ? br("smpShop:you") : (0, yr.jsx)(cC.c, {
              text: [{
                entityName: Br.creator
              }]
            })]
          }), (0, yr.jsx)(Jb, {
            done: Br.delivered,
            of: Br.wanted
          })]
        }), Zr ? (0, yr.jsxs)(yr.Fragment, {
          children: [(0, yr.jsx)(oC, {
            options: vr.map((rr => {
              let {
                label: Lr,
                quantity: tr,
                isAll: pr
              } = rr;
              return {
                value: Lr,
                label: pr ? br("smpShop:max", {
                  count: tr
                }) : String(tr)
              }
            })),
            value: Kr,
            onChange: Cr,
            ariaLabel: br("smpShop:quantity")
          }), (0, yr.jsxs)(Rr.n, {
            loading: Sr.isPending(Nr) || er,
            disabled: null === Kr,
            onClick: () => {
              Sr.act(Nr, Kr)
            },
            children: [br("smpShop:deliver"), " ", (0, yr.jsx)(TC, {
              amount: wr * Br.pricePerItem
            })]
          })]
        }) : (0, yr.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === Br.creator ? br("smpShop:yourOrder") : br("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function Pb() {
      var rr;
      const {
        t: Lr
      } = (0, kr.z)(), tr = bb(), sr = null === (rr = tr.shopInfo[tr.categoryKey]) || void 0 === rr ? void 0 : rr.items, Kr = QC(sr, "search"), Cr = QC(sr, "creator"), br = GC(sr, "order"), Sr = QC(sr, "empty"), Nr = Nb(Kr, br.length > 0 || null !== Sr), [qr, Br] = (0, pr.useState)(!1), [ar, er] = (0, pr.useState)({});
      return (0, yr.jsx)(ab, {
        browser: Nr,
        recentLabel: Lr("smpShop:recentOrders"),
        action: (0, yr.jsx)(Rr.n, {
          onClick: () => {
            Br((rr => !rr))
          },
          children: Lr("smpShop:createOrder")
        }),
        above: qr && (0, yr.jsx)(cb, {
          mode: "order",
          creator: Cr,
          catalogue: Nr.catalogue,
          names: Nr.names,
          searching: Nr.loading,
          prices: [],
          onPickItem: Nr.searchFor,
          onClose: () => {
            Br(!1)
          }
        }),
        onBack: () => {
          Br(!1)
        },
        summary: br.length > 0 && Lr(1 === br.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: br.length,
          price: iC(eb(br, "max"))
        }),
        list: Nr.loading ? (0, yr.jsx)(JC, {}) : br.length > 0 ? (0, yr.jsx)(kb.c, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: VC,
          observerUpdateDeps: [br.length],
          children: br.map((rr => (0, yr.jsx)(Wb, {
            entry: rr,
            choice: sb(rr.item, ar[rr.key]),
            onChoose: Lr => {
              er({
                ...ar,
                [rr.key]: Lr
              })
            }
          }, rr.key)))
        }) : Sr ? (0, yr.jsx)(PC, {
          entry: Sr
        }) : (0, yr.jsx)(JC, {
          count: 3
        })
      })
    }

    function ob() {
      var rr;
      const {
        t: Lr
      } = (0, kr.z)(), tr = bb(), pr = GC(null === (rr = tr.shopInfo[tr.categoryKey]) || void 0 === rr ? void 0 : rr.items, "myOrder");
      return 0 === pr.length ? (0, yr.jsx)("div", {
        className: "SmpScreen",
        children: (0, yr.jsx)(WC, {
          title: Lr("smpShop:noOrders"),
          children: Lr("smpShop:noOrdersHint")
        })
      }) : (0, yr.jsx)("div", {
        className: "SmpScreen",
        children: (0, yr.jsx)("div", {
          className: "SmpList",
          children: pr.map((rr => {
            let {
              key: pr,
              item: sr,
              meta: Kr
            } = rr;
            const Cr = tr.isPending(pr) || !1 === sr.canBuy;
            return (0, yr.jsxs)("div", {
              className: "SmpRow",
              children: [(0, yr.jsx)(DC, {
                item: Kr.item,
                amount: Kr.collectable
              }), (0, yr.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, yr.jsx)("b", {
                  children: (0, yr.jsx)(cC.c, {
                    text: sr.customTitle
                  })
                }), (0, yr.jsxs)("small", {
                  children: [(0, yr.jsx)(TC, {
                    amount: Kr.pricePerItem
                  }), " ", Lr("smpShop:each"), Kr.collectable > 0 && ` \xb7 ${Lr("smpShop:readyCount",{count:Kr.collectable})}`]
                }), (0, yr.jsx)(Jb, {
                  done: Kr.delivered,
                  of: Kr.wanted
                })]
              }), Kr.collectable > 0 ? (0, yr.jsx)(Rr.j, {
                loading: Cr,
                onClick: () => {
                  tr.act(pr)
                },
                children: Lr("smpShop:collectCount", {
                  count: Kr.collectable
                })
              }) : (0, yr.jsx)(Rr.F, {
                loading: Cr,
                onClick: () => {
                  tr.act(pr)
                },
                children: Lr("smpShop:cancel")
              })]
            }, pr)
          }))
        })
      })
    }
    const Ob = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      Ab = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function db(rr, Lr) {
      let tr = !1;
      const pr = {};
      for (const sr in rr) Lr(sr, rr[sr]) ? pr[sr] = rr[sr] : tr = !0;
      return tr ? pr : rr
    }

    function Ib(rr) {
      var Lr, tr, sr, Kr;
      const {
        show: Sr,
        shopInfo: Rr,
        selectedCategoryKey: Nr
      } = rr, {
        t: qr
      } = (0, kr.z)(), Br = null !== Nr && void 0 !== Nr ? Nr : "", ar = mC(Rr, Br), er = null === (Lr = Rr[Br]) || void 0 === Lr ? void 0 : Lr.items, Zr = null !== ar, [vr, wr] = (0, pr.useState)({}), [xr, jr] = (0, pr.useState)([]), [gr, cr] = (0, pr.useState)(!1), [lr, fr] = (0, pr.useState)(null), [, ur] = (0, pr.useState)(0), Hr = (0, pr.useRef)(0), Er = (0, pr.useRef)({}), Yr = (0, pr.useRef)({
        items: er,
        pending: vr,
        shopInfo: Rr,
        active: Zr,
        show: Sr,
        canAfford: rr.canAfford,
        buy: rr.buy
      });
      Yr.current = {
        items: er,
        pending: vr,
        shopInfo: Rr,
        active: Zr,
        show: Sr,
        canAfford: rr.canAfford,
        buy: rr.buy
      };
      const Fr = (0, pr.useCallback)((rr => {
        Hr.current++;
        const Lr = Hr.current;
        jr((tr => [{
          id: Lr,
          text: rr
        }, ...tr].slice(0, 8))), fr(Lr)
      }), []);
      (0, pr.useEffect)((() => {
        if (null === lr) return;
        const rr = setTimeout((() => {
          fr(null)
        }), YC.c);
        return () => {
          clearTimeout(rr)
        }
      }), [lr]), (0, pr.useEffect)((() => {
        const Lr = rr.message;
        if (!Lr) return;
        const {
          shopInfo: tr,
          active: pr,
          items: sr
        } = Yr.current, Kr = null !== Lr.categoryKey ? null !== mC(tr, Lr.categoryKey) : pr;
        (Kr || pr) && Fr(Lr.text), Kr && wr((rr => db(rr, (rr => {
          var Lr, tr;
          return !Ob.has(null === sr || void 0 === sr || null === (Lr = sr[rr]) || void 0 === Lr || null === (tr = Lr.smp) || void 0 === tr ? void 0 : tr.kind)
        }))))
      }), [rr.message, Fr]), (0, pr.useEffect)((() => {
        wr((rr => db(rr, ((rr, Lr) => Kb(null === er || void 0 === er ? void 0 : er[rr]) === Lr.snapshot))))
      }), [Rr, er]);
      const ir = Object.keys(vr).length > 0;
      (0, pr.useEffect)((() => {
        if (!ir) return;
        const rr = setInterval((() => {
          const {
            pending: rr,
            items: Lr,
            show: tr
          } = Yr.current;
          if (!tr) return;
          ur((rr => rr + 1));
          const pr = Date.now(),
            sr = Object.keys(rr).filter((tr => pr - rr[tr].at >= 12e3 && Kb(null === Lr || void 0 === Lr ? void 0 : Lr[tr]) === rr[tr].snapshot));
          if (0 === sr.length) return;
          const Kr = sr.some((tr => {
            var pr, sr;
            return "search" !== (null === Lr || void 0 === Lr || null === (pr = Lr[tr]) || void 0 === pr || null === (sr = pr.smp) || void 0 === sr ? void 0 : sr.kind) || rr[tr].resend
          }));
          for (const Cr of sr) Er.current[Cr] = pr;
          wr((rr => db(rr, (rr => !sr.includes(rr))))), Kr && Fr(qr("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(rr)
        }
      }), [ir]), (0, pr.useEffect)((() => {
        wr({})
      }), [Br]), (0, pr.useEffect)((() => {
        Sr || cr(!1)
      }), [Sr]);
      const nr = (0, pr.useCallback)((function(rr, Lr) {
          let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: pr,
            pending: sr,
            canAfford: Kr,
            buy: Cr
          } = Yr.current, br = null === pr || void 0 === pr ? void 0 : pr[rr];
          if (!br || rr in sr || !1 === br.canBuy) return !1;
          if (!Kr(br, (0, eC.b)(br, Lr))) return !1;
          Cr(rr, br, Lr);
          const kr = {
            snapshot: Kb(br),
            at: Date.now(),
            resend: tr
          };
          return Yr.current.pending = {
            ...Yr.current.pending,
            [rr]: kr
          }, wr((Lr => ({
            ...Lr,
            [rr]: kr
          }))), !0
        }), []),
        Dr = (0, pr.useMemo)((() => ({
          shopInfo: Rr,
          categoryKey: Br,
          canAfford: rr.canAfford,
          isPending: rr => rr in vr,
          gaveUpAt: rr => {
            var Lr;
            return null !== (Lr = Er.current[rr]) && void 0 !== Lr ? Lr : 0
          },
          act: nr,
          notify: Fr
        })), [Rr, Br, rr.canAfford, vr, nr, Fr]),
        Tr = Math.min(...Object.values(vr).map((rr => rr.at))),
        Jr = ir && Date.now() - Tr > 1500,
        Wr = xr.length > 1,
        Pr = null !== (tr = null === (sr = Rr[Br]) || void 0 === sr ? void 0 : sr.customTitle) && void 0 !== tr ? tr : Br,
        or = null === (Kr = Rr[Br]) || void 0 === Kr ? void 0 : Kr.description;
      let Or = null;
      return "market" === ar ? Or = (0, yr.jsx)(lb, {}) : "sell" === ar ? Or = (0, yr.jsx)(Hb, {}) : "collect" === ar ? Or = (0, yr.jsx)(Tb, {}) : "orders" === ar ? Or = (0, yr.jsx)(Pb, {}) : "myOrders" === ar && (Or = (0, yr.jsx)(ob, {})), (0, yr.jsx)(Cb.Provider, {
        value: Dr,
        children: (0, yr.jsx)("div", {
          className: "SmpShopHost",
          hidden: !Zr,
          children: (0, yr.jsxs)("div", {
            className: "SmpShop",
            children: [(0, yr.jsx)("header", {
              className: "SmpHeader",
              children: (0, yr.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, yr.jsxs)("h2", {
                  children: [ar && (0, yr.jsx)(br.d, {
                    name: Ab[ar]
                  }), qr(Pr)]
                }), or && (0, yr.jsx)("p", {
                  children: (0, yr.jsx)(cC.c, {
                    text: or
                  })
                })]
              })
            }), (0, yr.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: Sr && Or
            }), (0, yr.jsxs)("button", {
              type: "button",
              className: Cr()("SmpStatus", {
                SmpStatusWaiting: ir,
                SmpStatusFresh: !ir && null !== lr,
                SmpStatusHasHistory: Wr
              }),
              "aria-live": "polite",
              "aria-expanded": Wr ? gr : void 0,
              onClick: () => {
                Wr && cr((rr => !rr))
              },
              children: [ir ? (0, yr.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, yr.jsx)(OC, {}), qr(Jr ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : xr[0] ? (0, yr.jsx)("span", {
                className: "SmpStatusText",
                children: (0, yr.jsx)(cC.c, {
                  text: xr[0].text
                })
              }, xr[0].id) : (0, yr.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: qr("smpShop:ready")
              }), Wr && (0, yr.jsx)("small", {
                children: qr("smpShop:recentMessages", {
                  count: xr.length
                })
              })]
            }), gr && Wr && (0, yr.jsx)("div", {
              className: "SmpStatusHistory",
              children: xr.map((rr => (0, yr.jsx)("div", {
                children: (0, yr.jsx)(cC.c, {
                  text: rr.text
                })
              }, rr.id)))
            })]
          })
        })
      })
    }
    var Xb = tr(2266),
      Mb = tr(35961);
    const hb = "\x1floadout";

    function mb(rr) {
      const Lr = [];
      for (const tr in rr) {
        const pr = rr[tr].loadout;
        pr && Lr.push({
          categoryKey: tr,
          config: pr
        })
      }
      return Lr.sort(((rr, Lr) => Gb(rr.config) - Gb(Lr.config)))
    }

    function Gb(rr) {
      return "gun" === rr.slot ? 0 : rr.tier
    }

    function Qb(rr) {
      const Lr = [];
      for (const tr of (0, YC.o)(rr)) rr[tr].loadout ? Lr.includes(hb) || Lr.push(hb) : Lr.push(tr);
      return Lr
    }

    function Vb(rr, Lr) {
      const tr = [];
      for (const pr in rr) {
        const sr = rr[pr].loadout;
        (null === sr || void 0 === sr ? void 0 : sr.kind) === Lr && tr.push({
          key: pr,
          item: rr[pr],
          meta: sr
        })
      }
      return tr.sort(((rr, Lr) => {
        const tr = Ub(rr.meta) - Ub(Lr.meta);
        return 0 !== tr ? tr : rr.meta.free !== Lr.meta.free ? rr.meta.free ? -1 : 1 : rr.key.localeCompare(Lr.key)
      }))
    }
    const zb = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function Ub(rr) {
      return "gun" === rr.kind ? zb.indexOf(rr.gunClass) : 0
    }
    const rk = ["damage", "fireRate", "accuracy"];

    function Lk(rr, Lr) {
      var tr, pr, sr;
      const Kr = Mb.c[rr];
      if (!Kr) return null;
      const Cr = {
        ...Kr,
        ...Lr
      };
      return {
        damage: Cr.damage * (null !== (tr = Cr.shotPelletCount) && void 0 !== tr ? tr : 1),
        fireRate: tk(Cr.fireRate, null !== (pr = Cr.burstCount) && void 0 !== pr ? pr : 1, null !== (sr = Cr.burstDelay) && void 0 !== sr ? sr : 0),
        accuracy: -(Cr.altInaccuracyStanding + Cr.altInaccuracyFromShot),
        clipSize: Cr.clipSize
      }
    }

    function tk(rr, Lr, tr) {
      return 6e4 * Lr / (6e4 / rr + (Lr - 1) * tr)
    }

    function pk(rr, Lr, tr, pr) {
      if ("accuracy" !== rr) return tr <= 0 ? 1 : Lr / tr;
      const sr = Math.sqrt(-pr) - Math.sqrt(-tr);
      return sr <= 0 ? 1 : 1 - (Math.sqrt(-Lr) - Math.sqrt(-tr)) / sr * .94
    }

    function sk(rr) {
      let {
        iconName: Lr
      } = rr;
      return gr.gameBridge.lookup("isItemName", Lr) ? (0, yr.jsx)(wC.b, {
        itemName: Lr,
        amount: 1
      }) : (0, yr.jsx)(br.d, {
        name: Lr,
        className: "2x"
      })
    }

    function Kk(rr) {
      let {
        currency: Lr,
        className: tr,
        iconRef: pr
      } = rr;
      return (0, yr.jsx)("span", {
        ref: pr,
        className: tr,
        style: {
          color: Lr.iconColour
        },
        children: (0, yr.jsx)(sk, {
          iconName: Lr.icon
        })
      })
    }
    const Ck = {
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

    function bk(rr) {
      let {
        entry: Lr,
        stats: tr,
        bars: pr,
        compared: sr,
        buy: Kr,
        canAfford: Sr,
        currency: Rr
      } = rr;
      const {
        t: Nr
      } = (0, kr.z)(), {
        meta: qr
      } = Lr;
      return (0, yr.jsxs)("div", {
        className: Cr()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: qr.equipped,
          LoadoutCardLocked: !qr.unlocked
        }),
        children: [!qr.unlocked && (0, yr.jsx)(br.d, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, yr.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, yr.jsx)(wC.b, {
            itemName: qr.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, yr.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, yr.jsx)("b", {
            children: Lr.key
          }), (0, yr.jsxs)("small", {
            children: [Nr(Ck[qr.gunClass]), tr && (0, yr.jsxs)(yr.Fragment, {
              children: [" \xb7 ", Nr("loadoutShop:rounds", {
                count: tr.clipSize
              })]
            })]
          })]
        }), tr && pr && (0, yr.jsx)("div", {
          className: "LoadoutStats",
          children: rk.map((rr => {
            const Lr = sr ? function(rr, Lr) {
              const tr = Math.max(Math.abs(rr), Math.abs(Lr), 1);
              return Math.abs(rr - Lr) / tr < .05 ? null : rr > Lr ? "better" : "worse"
            }(tr[rr], sr[rr]) : null;
            return (0, yr.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, yr.jsx)("span", {
                children: Nr(`loadoutShop:${rr}`)
              }), (0, yr.jsx)("div", {
                className: "LoadoutBar",
                children: (0, yr.jsx)("i", {
                  className: Cr()({
                    LoadoutBarBetter: "better" === Lr,
                    LoadoutBarWorse: "worse" === Lr
                  }),
                  style: {
                    width: 100 * pr[rr] + "%"
                  }
                })
              })]
            }, rr)
          }))
        }), (0, yr.jsx)(Sk, {
          entry: Lr,
          buy: Kr,
          canAfford: Sr,
          currency: Rr
        })]
      })
    }

    function kk(rr) {
      let {
        entry: Lr,
        buy: tr,
        canAfford: pr,
        currency: sr
      } = rr;
      const {
        meta: Kr
      } = Lr;
      return (0, yr.jsxs)("div", {
        className: Cr()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: Kr.equipped,
          LoadoutCardLocked: !Kr.unlocked
        }),
        children: [!Kr.unlocked && (0, yr.jsx)(br.d, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, yr.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, yr.jsx)(br.d, {
            name: Kr.icon
          })
        }), (0, yr.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, yr.jsx)("b", {
            children: Lr.key
          }), (0, yr.jsx)("small", {
            children: Kr.description
          })]
        }), (0, yr.jsx)(Sk, {
          entry: Lr,
          buy: tr,
          canAfford: pr,
          currency: sr
        })]
      })
    }

    function Sk(rr) {
      let {
        entry: Lr,
        buy: tr,
        canAfford: pr,
        currency: sr
      } = rr;
      const {
        t: Kr
      } = (0, kr.z)(), {
        meta: Sr,
        item: Nr
      } = Lr, qr = () => {
        tr(Lr.key, Nr)
      };
      return (0, yr.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [Sr.equipped && (0, yr.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, yr.jsx)(br.d, {
            name: "check"
          }), Kr("loadoutShop:equipped")]
        }), Sr.unlocked && !Sr.equipped && (0, yr.jsxs)(yr.Fragment, {
          children: [(0, yr.jsx)("span", {
            className: "LoadoutCardState",
            children: Sr.free ? Kr("loadoutShop:free") : Kr("loadoutShop:owned")
          }), (0, yr.jsx)(Rr.d, {
            className: "LoadoutCardButton",
            disabled: !pr,
            onClick: qr,
            children: Kr("loadoutShop:equip")
          })]
        }), !Sr.unlocked && (0, yr.jsxs)(yr.Fragment, {
          children: [(0, yr.jsxs)("span", {
            className: Cr()("LoadoutPrice", {
              LoadoutPriceShort: !pr
            }),
            children: [sr && (0, yr.jsx)(Kk, {
              currency: sr,
              className: "LoadoutPriceIcon"
            }), Nr.cost]
          }), (0, yr.jsx)(Rr.j, {
            className: "LoadoutCardButton",
            disabled: !pr,
            onClick: qr,
            children: Kr("loadoutShop:unlock")
          })]
        })]
      })
    }

    function Rk(rr) {
      let {
        shopInfo: Lr,
        selectedCategoryKey: tr,
        selectCategory: sr,
        buy: Kr,
        canAfford: Cr,
        currencyAmounts: br
      } = rr;
      const {
        t: Sr
      } = (0, kr.z)(), Rr = mb(Lr), {
        loadout: Nr,
        items: qr
      } = Lr[tr], Br = rr => Cr(rr, (0, eC.b)(rr, null)), ar = {
        buy: (rr, Lr) => {
          Br(Lr) && Kr(rr, Lr)
        },
        affordable: Br,
        currencyAmounts: br
      };
      return (0, yr.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, yr.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, yr.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, yr.jsx)("h2", {
              children: Sr("loadoutShop:title")
            }), (0, yr.jsx)("p", {
              children: Sr("loadoutShop:subtitle")
            })]
          }), (0, yr.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: Rr.map((rr => {
              var Kr, Cr;
              const {
                config: kr
              } = rr;
              return (0, yr.jsxs)(pr.Fragment, {
                children: ["perk" === kr.slot && (0, yr.jsx)(yk, {
                  points: kr.points,
                  reached: (null !== (Kr = null === br || void 0 === br || null === (Cr = br[kr.pointsCurrency]) || void 0 === Cr ? void 0 : Cr.amount) && void 0 !== Kr ? Kr : 0) >= kr.points
                }), (0, yr.jsx)(qk, {
                  slot: rr,
                  items: Lr[rr.categoryKey].items,
                  selected: rr.categoryKey === tr,
                  onClick: () => {
                    sr(rr.categoryKey)
                  }
                })]
              }, rr.categoryKey)
            }))
          }), (0, yr.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === Nr || void 0 === Nr ? void 0 : Nr.slot) && (0, yr.jsx)(ak, {
              items: qr,
              ...ar
            }), "perk" === (null === Nr || void 0 === Nr ? void 0 : Nr.slot) && (0, yr.jsxs)(yr.Fragment, {
              children: [(0, yr.jsx)("p", {
                className: "LoadoutPickerNote",
                children: Sr("loadoutShop:tierPicker", {
                  tier: Nr.tier,
                  points: Nr.points
                })
              }), (0, yr.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: Vb(qr, "perk").map((rr => (0, yr.jsx)(kk, {
                  entry: rr,
                  buy: ar.buy,
                  canAfford: Br(rr.item),
                  currency: Nk(br, rr.item)
                }, rr.key)))
              })]
            })]
          })]
        })
      })
    }

    function Nk(rr, Lr) {
      return Lr.currency ? null === rr || void 0 === rr ? void 0 : rr[Lr.currency] : void 0
    }

    function yk(rr) {
      let {
        points: Lr,
        reached: tr
      } = rr;
      const {
        t: pr
      } = (0, kr.z)();
      return (0, yr.jsxs)("div", {
        className: Cr()("LoadoutStep", {
          LoadoutStepReached: tr
        }),
        title: pr("loadoutShop:pointsTooltip", {
          points: Lr
        }),
        children: [(0, yr.jsx)(br.d, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, yr.jsxs)("span", {
          children: [tr && (0, yr.jsx)(br.d, {
            name: "check"
          }), pr("loadoutShop:points", {
            points: Lr
          })]
        })]
      })
    }

    function qk(rr) {
      let {
        slot: Lr,
        items: tr,
        selected: pr,
        onClick: sr
      } = rr;
      const {
        t: Kr
      } = (0, kr.z)(), {
        config: Sr
      } = Lr, Rr = "gun" === Sr.slot ? Bk(Vb(tr, "gun")) : Bk(Vb(tr, "perk")), Nr = "gun" === Sr.slot ? Kr("loadoutShop:gun") : Kr("loadoutShop:tier", {
        tier: Sr.tier
      });
      return (0, yr.jsxs)("button", {
        type: "button",
        className: Cr()("LoadoutSlot", {
          LoadoutSlotSelected: pr,
          LoadoutSlotEmpty: !Rr
        }),
        "data-pad-tab": !0,
        "data-pad-selected": pr ? "true" : void 0,
        "aria-pressed": pr,
        onClick: sr,
        children: [(0, yr.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === Rr || void 0 === Rr ? void 0 : Rr.meta.kind) && (0, yr.jsx)(wC.b, {
            itemName: Rr.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === Rr || void 0 === Rr ? void 0 : Rr.meta.kind) && (0, yr.jsx)(br.d, {
            name: Rr.meta.icon
          }), !Rr && (0, yr.jsx)(br.d, {
            name: "plus"
          })]
        }), (0, yr.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, yr.jsx)("small", {
            children: Nr
          }), (0, yr.jsx)("b", {
            children: Rr ? Rr.key : Kr("gun" === Sr.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function Bk(rr) {
      var Lr;
      return null !== (Lr = rr.find((rr => rr.meta.equipped))) && void 0 !== Lr ? Lr : null
    }

    function ak(rr) {
      let {
        items: Lr,
        buy: tr,
        affordable: pr,
        currencyAmounts: sr
      } = rr;
      const {
        t: Kr
      } = (0, kr.z)(), Cr = Vb(Lr, "gun"), br = Bk(Cr), Sr = {};
      for (const {
          meta: kr
        }
        of Cr) {
        const rr = Xb.e.get(`${kr.gun}GunStats`),
          Lr = Lk(kr.gun, rr);
        Lr && (Sr[kr.gun] = Lr)
      }
      const Rr = function(rr) {
          const Lr = {},
            tr = {};
          for (const sr of rk) {
            Lr[sr] = -1 / 0, tr[sr] = 1 / 0;
            for (const pr in rr) Lr[sr] = Math.max(Lr[sr], rr[pr][sr]), tr[sr] = Math.min(tr[sr], rr[pr][sr])
          }
          const pr = {};
          for (const sr in rr) {
            pr[sr] = {};
            for (const Kr of rk) pr[sr][Kr] = Math.max(.06, pk(Kr, rr[sr][Kr], Lr[Kr], tr[Kr]))
          }
          return pr
        }(Sr),
        Nr = br ? Sr[br.meta.gun] : void 0,
        [qr, Br] = Kr("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, yr.jsxs)(yr.Fragment, {
        children: [br && (0, yr.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [qr, (0, yr.jsx)("b", {
            className: "LoadoutGold",
            children: br.key
          }), Br]
        }), (0, yr.jsx)("div", {
          className: "LoadoutGunGrid",
          children: Cr.map((rr => (0, yr.jsx)(bk, {
            entry: rr,
            stats: Sr[rr.meta.gun],
            bars: Rr[rr.meta.gun],
            compared: rr.meta.equipped ? void 0 : Nr,
            buy: tr,
            canAfford: pr(rr.item),
            currency: Nk(sr, rr.item)
          }, rr.key)))
        })]
      })
    }
    const ek = (0, pr.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var Zk = tr(35967),
      vk = tr(35970);

    function wk(rr) {
      let {
        scrollerRef: Lr
      } = rr;
      const tr = (0, pr.useRef)(null),
        sr = (0, pr.useRef)(null);
      (0, pr.useEffect)((() => {
        const rr = Lr.current,
          pr = tr.current,
          Kr = sr.current;
        if (!rr || !pr || !Kr) return;
        const Cr = () => {
          const Lr = rr.clientHeight / Math.max(1, rr.scrollHeight);
          pr.classList.toggle("BedwarsShopScrollbarIdle", rr.scrollHeight - rr.clientHeight <= 1);
          const tr = Math.max(28, Math.round(pr.clientHeight * Math.min(1, Lr))),
            sr = Math.max(1, rr.scrollHeight - rr.clientHeight);
          Kr.style.height = `${tr}px`, Kr.style.transform = `translateY(${Math.round((pr.clientHeight-tr)*rr.scrollTop/sr)}px)`
        };
        Cr(), rr.addEventListener("scroll", Cr, {
          passive: !0
        });
        const br = new ResizeObserver(Cr);
        return br.observe(rr), rr.firstElementChild && br.observe(rr.firstElementChild), () => {
          rr.removeEventListener("scroll", Cr), br.disconnect()
        }
      }), [Lr]);
      return (0, yr.jsx)("div", {
        ref: tr,
        className: "BedwarsShopScrollbar",
        onPointerDown: rr => {
          const tr = Lr.current,
            pr = sr.current;
          if (!tr || !pr || rr.target !== rr.currentTarget) return;
          const Kr = rr.clientY < pr.getBoundingClientRect().top;
          tr.scrollBy({
            top: (Kr ? -1 : 1) * tr.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, yr.jsx)("div", {
          ref: sr,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: rr => {
            const pr = Lr.current,
              Kr = tr.current,
              Cr = sr.current;
            if (!pr || !Kr || !Cr) return;
            rr.preventDefault(), rr.stopPropagation(), Cr.setPointerCapture(rr.pointerId);
            const br = rr.clientY,
              kr = pr.scrollTop,
              Sr = (pr.scrollHeight - pr.clientHeight) / Math.max(1, Kr.clientHeight - Cr.offsetHeight),
              Rr = rr => {
                pr.scrollTop = kr + (rr.clientY - br) * Sr
              },
              Nr = () => {
                Cr.removeEventListener("pointermove", Rr), Cr.removeEventListener("pointerup", Nr), Cr.removeEventListener("pointercancel", Nr)
              };
            Cr.addEventListener("pointermove", Rr), Cr.addEventListener("pointerup", Nr), Cr.addEventListener("pointercancel", Nr)
          }
        })
      })
    }
    var xk = tr(35979);

    function jk(rr) {
      let {
        item: Lr,
        state: tr,
        currency: pr
      } = rr;
      const {
        t: sr
      } = (0, kr.z)();
      if ("done" === tr || "lost" === tr) {
        var Kr;
        const rr = null === (Kr = Lr.bedwars) || void 0 === Kr ? void 0 : Kr.tiers,
          pr = void 0 !== rr && rr.owned >= rr.total;
        return (0, yr.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, yr.jsx)(br.d, {
            name: "done" === tr ? "check" : "xmark"
          }), pr && sr("bedwarsShop:max"), !pr && Lr.buyButtonText && (0, yr.jsx)(cC.c, {
            text: Lr.buyButtonText
          })]
        })
      }
      return (0, yr.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [pr && (0, yr.jsx)(Kk, {
          currency: pr,
          className: "BedwarsTilePriceIcon"
        }), (0, yr.jsx)("b", {
          children: (0, eC.b)(Lr, null)
        }), "short" === tr && (0, yr.jsx)(br.d, {
          name: "lock"
        })]
      })
    }

    function gk(rr) {
      var Lr, tr, sr, Kr, br;
      let {
        itemKey: kr,
        item: Sr,
        state: Rr,
        currency: Nr,
        waiting: qr,
        actions: Br
      } = rr;
      const ar = (0, pr.useRef)(null),
        er = (0, pr.useRef)({
          itemKey: kr,
          state: Rr,
          actions: Br
        });
      er.current = {
        itemKey: kr,
        state: Rr,
        actions: Br
      };
      const Zr = (0, pr.useRef)(null),
        vr = (0, pr.useRef)(0),
        wr = (0, pr.useRef)(0),
        xr = (0, pr.useRef)(null),
        jr = (0, pr.useRef)(!1),
        gr = !0 === (null === (Lr = Sr.bedwars) || void 0 === Lr ? void 0 : Lr.stackable),
        cr = () => {
          var rr, Lr;
          window.clearTimeout(vr.current), window.clearInterval(wr.current), null === (rr = xr.current) || void 0 === rr || rr.abort(), xr.current = null, Zr.current = null, null === (Lr = ar.current) || void 0 === Lr || Lr.classList.remove("BedwarsTileHolding")
        };
      (0, pr.useEffect)((() => cr), []);
      return (0, yr.jsxs)("button", {
        ref: ar,
        type: "button",
        className: Cr()("BedwarsTile", `BedwarsTile-${Rr}`),
        "aria-disabled": "done" === Rr || "lost" === Rr || void 0,
        "data-pad-repeat": null !== (tr = (0, uC.d)(Sr)) && void 0 !== tr ? tr : void 0,
        "data-pad-repeat-wait": qr || void 0,
        onPointerDown: rr => {
          if (rr.button > 0 || (0, fC.u)(rr.nativeEvent)) return;
          cr(), jr.current = !1, Zr.current = {
            x: rr.clientX,
            y: rr.clientY
          };
          const Lr = "mouse" !== rr.pointerType;
          vr.current = window.setTimeout((() => {
            (rr => {
              const Lr = ar.current;
              if (!Zr.current || !Lr) return;
              const tr = gr && "buy" === er.current.state;
              if ((tr || rr) && (jr.current = !0, rr && er.current.actions.showTip(er.current.itemKey, Lr), tr && er.current.actions.attempt(er.current.itemKey, Lr, !1))) {
                Lr.classList.add("BedwarsTileHolding");
                const rr = new AbortController;
                window.addEventListener("pointerdown", cr, {
                  capture: !0,
                  signal: rr.signal
                }), window.addEventListener("blur", cr, {
                  signal: rr.signal
                }), document.addEventListener("visibilitychange", cr, {
                  signal: rr.signal
                }), xr.current = rr;
                let tr = 0;
                wr.current = window.setInterval((() => {
                  (++tr > 16 || !er.current.actions.attempt(er.current.itemKey, Lr, !0)) && cr()
                }), 250)
              }
            })(Lr)
          }), 380)
        },
        onPointerMove: rr => {
          const Lr = Zr.current;
          !Lr || jr.current || (0, NC.b)(Lr, rr) || window.clearTimeout(vr.current)
        },
        onPointerUp: cr,
        onPointerCancel: cr,
        onPointerLeave: rr => {
          cr(), "mouse" === rr.pointerType && Br.showTip(null, null)
        },
        onPointerEnter: rr => {
          "mouse" === rr.pointerType && ar.current && Br.showTip(kr, ar.current)
        },
        onContextMenu: rr => {
          rr.preventDefault()
        },
        onClick: rr => {
          const Lr = jr.current && rr.detail > 0;
          jr.current = !1, Lr || ar.current && Br.attempt(kr, ar.current, !1)
        },
        children: [Sr.badge && (0, yr.jsx)("span", {
          className: "BedwarsTileBadge",
          children: (0, yr.jsx)(cC.c, {
            text: Sr.badge.text
          })
        }), (null === (sr = Sr.bedwars) || void 0 === sr ? void 0 : sr.tiers) && (0, yr.jsx)(xk.d, {
          owned: Sr.bedwars.tiers.owned,
          total: Sr.bedwars.tiers.total
        }), (0, yr.jsxs)("span", {
          className: "BedwarsTileArt",
          children: [Sr.image && (0, yr.jsx)(jC, {
            item: Sr
          }), (null !== (Kr = Sr.amount) && void 0 !== Kr ? Kr : 0) > 1 && (0, yr.jsx)("b", {
            className: "BedwarsTileAmount",
            children: Sr.amount
          })]
        }), (0, yr.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, yr.jsx)(cC.c, {
            text: null !== (br = Sr.customTitle) && void 0 !== br ? br : kr
          })
        }), (0, yr.jsx)(jk, {
          item: Sr,
          state: Rr,
          currency: Nr
        })]
      })
    }
    var ck = tr(35988),
      lk = tr(35981);

    function fk(rr) {
      let {
        currencyAmounts: Lr,
        fx: tr,
        onFxEnd: pr
      } = rr;
      return (0, yr.jsx)("div", {
        className: "BedwarsShopWallet",
        children: Lr && Object.keys(Lr).map((rr => {
          const sr = Lr[rr];
          return sr.hidden ? null : (0, yr.jsx)(uk, {
            currency: rr,
            info: sr,
            fx: tr.filter((Lr => Lr.currency === rr)),
            onFxEnd: pr
          }, rr)
        }))
      })
    }

    function uk(rr) {
      var Lr;
      let {
        currency: tr,
        info: sr,
        fx: Kr,
        onFxEnd: br
      } = rr;
      const kr = (0, pr.useRef)(null),
        Sr = (0, pr.useRef)(null);
      (0, lk.g)(tr, Sr);
      const Rr = (0, lk.k)(tr, sr.amount),
        Nr = null === (Lr = Kr.findLast((rr => null === rr.amount))) || void 0 === Lr ? void 0 : Lr.id;
      return (0, pr.useEffect)((() => {
        var rr;
        void 0 !== Nr && (null === (rr = kr.current) || void 0 === rr || rr.animate([{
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
      }), [Nr]), (0, yr.jsxs)("span", {
        ref: kr,
        className: Cr()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === Rr
        }),
        title: tr,
        children: [(0, yr.jsx)(Kk, {
          currency: sr,
          className: "BedwarsShopChipIcon",
          iconRef: Sr
        }), (0, yr.jsx)("b", {
          children: (0, ck.e)(Rr, 4)
        }), Kr.map((rr => (0, yr.jsx)("i", {
          className: null === rr.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            br(rr.id)
          },
          children: null !== rr.amount && `-${rr.amount}`
        }, rr.id)))]
      })
    }

    function Hk(rr) {
      let {
        entry: Lr,
        actions: tr
      } = rr;
      const {
        t: pr
      } = (0, kr.z)(), {
        stat: sr,
        itemKey: Kr,
        prices: Sr,
        owned: Rr,
        item: Nr,
        state: qr,
        currency: Br
      } = Lr;
      return (0, yr.jsxs)("div", {
        className: "BedwarsBoardStat",
        children: [(0, yr.jsxs)("div", {
          className: "BedwarsBoardStatHead",
          children: [(0, yr.jsx)("span", {
            className: "BedwarsBoardStatArt",
            children: Nr.image && (0, yr.jsx)(jC, {
              item: Nr
            })
          }), (0, yr.jsx)("b", {
            children: pr(`bedwarsShop:${sr}`)
          }), "done" === qr && (0, yr.jsx)("em", {
            children: pr("bedwarsShop:max")
          })]
        }), (0, yr.jsx)("div", {
          className: "BedwarsBoardSteps",
          style: {
            "--bwSteps": Sr.length
          },
          children: Sr.map(((rr, Lr) => {
            const pr = Lr < Rr,
              sr = Lr === Rr;
            return (0, yr.jsxs)("button", {
              type: "button",
              className: Cr()("BedwarsBoardStep", {
                BedwarsBoardStepOwned: pr,
                [`BedwarsBoardStep-${qr}`]: sr
              }),
              disabled: !sr,
              onClick: rr => {
                tr.attempt(Kr, rr.currentTarget, !1)
              },
              children: [(0, yr.jsx)("b", {
                children: (0, dr.X)(Lr + 1)
              }), (0, yr.jsxs)("span", {
                className: "BedwarsBoardStepPrice",
                children: [pr && (0, yr.jsx)(br.d, {
                  name: "check"
                }), !pr && Br && (0, yr.jsx)(Kk, {
                  currency: Br,
                  className: "BedwarsBoardStepIcon"
                }), !pr && rr, sr && "short" === qr && (0, yr.jsx)(br.d, {
                  name: "lock"
                })]
              })]
            }, Lr)
          }))
        }), (0, yr.jsx)("div", {
          className: "BedwarsBoardStatText",
          children: (0, yr.jsx)(cC.c, {
            text: Nr.description
          })
        })]
      })
    }
    const Ek = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up"
      },
      Yk = ["upgrades", "luckyUpgrades"];

    function Fk(rr) {
      var Lr, tr, sr;
      const {
        shopInfo: Kr,
        selectedCategoryKey: Rr,
        selectCategory: qr,
        canAfford: Br,
        currencyAmounts: ar,
        awaitingPurchase: er,
        message: Zr,
        manageLobby: vr
      } = rr, {
        t: wr
      } = (0, kr.z)(), {
        isTouchScreen: xr
      } = (0, Er.q)(["isTouchScreen"]), jr = !0 === (null === (Lr = (0, vk.e)()) || void 0 === Lr ? void 0 : Lr.goldDot), gr = (0, pr.useContext)(ek), cr = (0, dt.j)(Nr.e) ? Zk.e : Zk.h, lr = (0, Zk.s)(Kr, cr), fr = lr > cr.maxRows, ur = (0, pr.useRef)(null), Hr = (0, pr.useRef)(0), [Yr, Fr] = (0, pr.useState)(null), [ir, nr] = (0, pr.useState)([]), [Dr, Tr] = (0, pr.useState)([]), Jr = (0, Zk.j)(Kr), Wr = null === (tr = Jr.find((rr => rr.categoryKey === Rr))) || void 0 === tr ? void 0 : tr.tab, Pr = Kr[Rr].items, or = (0, Zk.n)(Pr), Or = rr => Br(rr, (0, eC.b)(rr, null)), Ar = rr => rr.currency ? null === ar || void 0 === ar ? void 0 : ar[rr.currency] : void 0, dr = (0, pr.useRef)({
        props: rr,
        items: Pr,
        selectedTab: Wr
      });
      dr.current = {
        props: rr,
        items: Pr,
        selectedTab: Wr
      }, (0, pr.useEffect)((() => {
        var rr;
        null === (rr = ur.current) || void 0 === rr || rr.scrollTo({
          top: 0
        }), Fr(null)
      }), [Rr]);
      const Ir = rr => {
          nr((Lr => [...Lr, rr]))
        },
        Xr = {
          attempt: (rr, Lr, tr) => {
            const {
              props: pr,
              items: sr,
              selectedTab: Kr
            } = dr.current, Cr = sr[rr];
            if (!Cr) return !1;
            if (tr && pr.awaitingPurchase) return !0;
            const br = (0, eC.b)(Cr, null),
              kr = (0, Zk.B)(Cr, pr.canAfford(Cr, br));
            if ("buy" !== kr) return Lr.animate([{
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
            }), "short" === kr && Cr.currency && Ir({
              id: Hr.current++,
              currency: Cr.currency,
              amount: null
            }), !1;
            pr.buy(rr, Cr), Lr.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), Cr.currency && br > 0 && Ir({
              id: Hr.current++,
              currency: Cr.currency,
              amount: br
            });
            const Sr = Lr.querySelector(".BedwarsTileArt");
            if (Sr && Kr && !Yk.includes(Kr)) {
              const rr = Sr.getBoundingClientRect(),
                Lr = Math.min(rr.width, rr.height),
                tr = {
                  id: Hr.current++,
                  item: Cr,
                  left: rr.left + (rr.width - Lr) / 2,
                  top: rr.top + (rr.height - Lr) / 2,
                  size: Lr,
                  drop: window.innerHeight - rr.top
                };
              Tr((rr => [...rr, tr]))
            }
            return !0
          },
          showTip: (rr, Lr) => {
            if (null === rr || null === Lr) return void Fr(null);
            const tr = Lr.getBoundingClientRect();
            Fr({
              itemKey: rr,
              left: tr.left + tr.width / 2,
              top: tr.top,
              bottom: tr.bottom
            })
          }
        },
        Mr = Yr ? Pr[Yr.itemKey] : void 0,
        hr = {
          "--bwRows": Math.min(cr.maxRows, lr),
          "--bwCols": cr.columns,
          "--bwRepeat": "250ms"
        };
      return (0, yr.jsxs)("div", {
        className: Cr()("BedwarsShopHost", {
          BedwarsShopTouch: xr,
          BedwarsShopScrolls: fr
        }),
        style: hr,
        onPointerDownCapture: () => {
          Fr(null)
        },
        children: [(0, yr.jsxs)("div", {
          className: "BedwarsShop",
          children: [(0, yr.jsx)("div", {
            ref: gr,
            className: "BedwarsShopClose"
          }), (0, yr.jsxs)("header", {
            className: "BedwarsShopHead",
            children: [(0, yr.jsxs)("nav", {
              className: "BedwarsShopTabs",
              "data-pad-tabs": "2",
              children: [Jr.map((rr => {
                let {
                  categoryKey: Lr,
                  tab: tr
                } = rr;
                const pr = Lr === Rr;
                return (0, yr.jsxs)("button", {
                  type: "button",
                  className: Cr()("BedwarsShopTab", {
                    BedwarsShopTabSelected: pr
                  }),
                  "aria-label": wr(`bedwarsShop:${tr}`),
                  title: wr(`bedwarsShop:${tr}`),
                  "aria-pressed": pr,
                  "data-pad-tab": !0,
                  "data-pad-selected": pr ? "true" : void 0,
                  onClick: () => {
                    qr(Lr)
                  },
                  children: [(0, yr.jsx)(br.d, {
                    name: Ek[tr]
                  }), "quickBuy" === tr && !pr && jr && (0, yr.jsx)(Sr.d, {
                    gold: !0,
                    top: "-6px",
                    right: "-6px"
                  })]
                }, Lr)
              })), vr && (0, yr.jsx)("button", {
                type: "button",
                className: "BedwarsShopTab",
                "aria-label": wr("lobbyManageEntry:manageLobby"),
                title: wr("lobbyManageEntry:manageLobby"),
                onClick: vr,
                "data-pad-destructive": !0,
                children: (0, yr.jsx)(br.d, {
                  name: "users-gear"
                })
              })]
            }), (0, yr.jsx)(fk, {
              currencyAmounts: ar,
              fx: ir,
              onFxEnd: rr => {
                nr((Lr => Lr.filter((Lr => Lr.id !== rr))))
              }
            })]
          }), (0, yr.jsxs)("div", {
            className: "BedwarsShopMain",
            children: [(0, yr.jsx)("div", {
              ref: ur,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                Fr(null)
              },
              children: (0, yr.jsxs)("div", {
                className: Cr()("BedwarsShopWellInner", {
                  BedwarsShopWellInnerBoard: or.length > 0
                }),
                children: [or.length > 0 && (0, yr.jsx)("div", {
                  className: "BedwarsBoard",
                  style: {
                    "--bwStats": or.length
                  },
                  children: or.map((rr => {
                    const Lr = Pr[rr.itemKey];
                    return (0, yr.jsx)(Hk, {
                      entry: {
                        ...rr,
                        item: Lr,
                        state: (0, Zk.B)(Lr, Or(Lr)),
                        currency: Ar(Lr)
                      },
                      actions: Xr
                    }, rr.itemKey)
                  }))
                }), or.length > 0 && (0, yr.jsx)("div", {
                  className: "BedwarsBoardLabel",
                  children: wr("bedwarsShop:teamUpgrades")
                }), (0, yr.jsx)("div", {
                  className: "BedwarsShopGrid",
                  children: (0, Zk.A)(Pr).map((rr => {
                    const Lr = Pr[rr];
                    return (0, yr.jsx)(gk, {
                      itemKey: rr,
                      item: Lr,
                      state: (0, Zk.B)(Lr, Or(Lr)),
                      currency: Ar(Lr),
                      waiting: er,
                      actions: Xr
                    }, rr)
                  }))
                })]
              })
            }), (0, yr.jsx)(wk, {
              scrollerRef: ur
            })]
          }), Zr]
        }), Yr && Mr && (0, yr.jsxs)("div", {
          className: Cr()("BedwarsShopTip", {
            BedwarsShopTipBelow: Yr.top < 120
          }),
          style: {
            left: Yr.left,
            top: Yr.top < 120 ? Yr.bottom : Yr.top
          },
          children: [(0, yr.jsx)("b", {
            children: (0, yr.jsx)(cC.c, {
              text: null !== (sr = Mr.customTitle) && void 0 !== sr ? sr : Yr.itemKey
            })
          }), (0, yr.jsx)(cC.c, {
            text: Mr.description
          })]
        }), Dr.map((rr => (0, yr.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: rr.left,
            top: rr.top,
            width: rr.size,
            height: rr.size,
            "--bwDrop": `${rr.drop}px`
          },
          onAnimationEnd: () => {
            Tr((Lr => Lr.filter((Lr => Lr.id !== rr.id))))
          },
          children: rr.item.image && (0, yr.jsx)(jC, {
            item: rr.item
          })
        }, rr.id)))]
      })
    }

    function ik(rr) {
      let {
        currency: Lr,
        info: tr,
        smaller: sr,
        show: Kr
      } = rr;
      const br = (0, pr.useRef)(null);
      (0, lk.g)(Lr, br, Kr);
      const kr = (0, lk.k)(Lr, tr.amount);
      return (0, yr.jsxs)("div", {
        className: Cr()("ShopCurrencyDiv", {
          SmallText: sr
        }),
        children: [(0, yr.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, yr.jsx)("div", {
            ref: br,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: tr.iconColour
            },
            children: (0, yr.jsx)(sk, {
              iconName: tr.icon
            })
          }), "\xa0", (0, ck.e)(kr, 6)]
        }), void 0 !== tr.subtext && tr.subtext.length > 0 && (0, yr.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, yr.jsx)(cC.c, {
            text: tr.subtext
          })
        })]
      })
    }
    class nk {
      constructor(rr) {
        this.info = rr
      }
      static fromShopInfo(rr) {
        const Lr = {};
        for (const tr in rr) {
          const pr = !0 === rr[tr].redDot && !0 !== rr[tr].forceRemoveRedDot;
          Lr[tr] = {
            redDot: pr,
            items: {}
          };
          for (const sr in rr[tr].items) {
            const pr = rr[tr].items[sr],
              Kr = !0 === pr.redDot && !0 !== pr.forceRemoveRedDot;
            Lr[tr].items[sr] = {
              redDot: Kr
            }
          }
        }
        return new nk(Lr)
      }
      anyCategoryHasRedDots() {
        for (const rr in this.info)
          if (this.categoryHasRedDot(rr)) return !0;
        return !1
      }
      doesCategoryExist(rr) {
        return !(0, Pt.R)(this.info[rr])
      }
      categoryHasRedDot(rr) {
        return !0 === this.info[rr].redDot
      }
      updateCategoryRedDot(rr, Lr) {
        this.info[rr].redDot = Lr
      }
      doesItemExist(rr, Lr) {
        return this.doesCategoryExist(rr) && !(0, Pt.R)(this.info[rr].items[Lr])
      }
      itemHasRedDot(rr, Lr) {
        return !0 === this.info[rr].items[Lr].redDot
      }
      updateItemRedDot(rr, Lr, tr) {
        this.info[rr].items[Lr].redDot = tr
      }
      shallowCopy() {
        return new nk(this.info)
      }
    }

    function Dk(rr, Lr) {
      return `${rr}\x1f${Lr}`
    }

    function Tk(rr, Lr, tr) {
      const pr = nk.fromShopInfo(rr);
      for (const br in rr) {
        var sr;
        if (tr.doesCategoryExist(br)) {
          (null === (sr = Lr[br]) || void 0 === sr ? void 0 : sr.redDot) === rr[br].redDot && pr.updateCategoryRedDot(br, tr.categoryHasRedDot(br));
          for (const sr in rr[br].items) {
            var Kr, Cr;
            tr.doesItemExist(br, sr) && ((null === (Kr = Lr[br]) || void 0 === Kr || null === (Cr = Kr.items[sr]) || void 0 === Cr ? void 0 : Cr.redDot) === rr[br].items[sr].redDot && pr.updateItemRedDot(br, sr, tr.itemHasRedDot(br, sr)))
          }
        }
      }
      return pr
    }

    function Jk(rr, Lr, tr, pr) {
      if (null !== Lr && !pr) return Lr;
      if (null === tr || !rr[tr]) {
        const Lr = (0, YC.o)(rr);
        return Lr.length > 0 ? Lr[0] : null
      }
      return tr
    }

    function Wk(rr, Lr, tr) {
      if ((0, Pt.R)(rr) || 0 === Object.keys(rr).length) return {
        shopInfo: {},
        redDotInfo: nk.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: pr,
        autoSelectCategory: sr
      } = function(rr) {
        const Lr = ir.siteUsedData[ir.siteUsed].adConfig.showRewardedAds,
          tr = {};
        let pr = null;
        for (const sr in rr) {
          const Kr = rr[sr],
            Cr = {};
          let br = !1;
          for (const rr in Kr.items) {
            const tr = Kr.items[rr];
            (0, eC.j)(tr, Lr) && (Cr[rr] = tr, br = !0)
          }
          br && (tr[sr] = {
            ...Kr,
            items: Cr
          }, !0 === Kr.autoSelectCategory && (pr = sr))
        }
        return {
          shopInfo: tr,
          autoSelectCategory: pr
        }
      }(rr);
      return {
        shopInfo: pr,
        redDotInfo: Tk(pr, Lr.shopInfo, Lr.redDotInfo),
        selectedCategoryKey: Jk(pr, sr, Lr.selectedCategoryKey, tr)
      }
    }

    function Pk(rr, Lr, tr, pr, sr) {
      const Kr = {},
        Cr = (rr, Lr, Cr, br) => {
          var kr, Sr;
          const Rr = Dk(rr, Lr),
            Nr = null !== (kr = tr[Rr]) && void 0 !== kr ? kr : tr[Lr];
          if (null !== (Sr = br.userInput) && void 0 !== Sr && Sr.type) switch (br.userInput.type) {
            case "dropdown": {
              var yr;
              const rr = !Nr || !br.userInput.dropdownOptions.some((rr => (0, eC.e)(rr) === Nr)),
                Lr = br.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === Cr || void 0 === Cr || null === (yr = Cr.userInput) || void 0 === yr ? void 0 : yr.type) || JSON.stringify(Cr.userInput.dropdownOptions) !== JSON.stringify(br.userInput.dropdownOptions)),
                tr = br.userInput,
                pr = !(0, Pt.R)(tr.initialValue) && tr.dropdownOptions.some((rr => (0, eC.e)(rr) === tr.initialValue));
              var qr;
              if (rr || Lr)
                if (pr) Kr[Rr] = null !== (qr = br.userInput.initialValue) && void 0 !== qr ? qr : null;
                else br.userInput.dropdownOptions.length > 0 ? Kr[Rr] = (0, eC.e)(br.userInput.dropdownOptions[0]) : Kr[Rr] = null;
              else Kr[Rr] = Nr;
              return
            }
            case "text":
            case "number":
              var Br, ar, er;
              if ((null === Cr || void 0 === Cr ? void 0 : Cr.userInput) !== br.userInput) Kr[Rr] = null !== (Br = null !== (ar = br.userInput.initialValue) && void 0 !== ar ? ar : Nr) && void 0 !== Br ? Br : "";
              else Kr[Rr] = null !== (er = null !== Nr && void 0 !== Nr ? Nr : br.userInput.initialValue) && void 0 !== er ? er : "";
              return;
            case "color":
              var Zr, vr, wr;
              if ((null === Cr || void 0 === Cr ? void 0 : Cr.userInput) !== br.userInput) Kr[Rr] = null !== (Zr = null !== (vr = br.userInput.initialValue) && void 0 !== vr ? vr : Nr) && void 0 !== Zr ? Zr : "#000000";
              else Kr[Rr] = null !== (wr = null !== Nr && void 0 !== Nr ? Nr : br.userInput.initialValue) && void 0 !== wr ? wr : "#000000";
              return;
            case "player": {
              const rr = (0, eC.h)(pr, sr, br.userInput);
              return void(Nr && rr.includes(Nr) ? Kr[Rr] = Nr : Kr[Rr] = rr.length > 0 ? rr[0] : null)
            }
          }
        };
      for (const kr in rr)
        for (const tr in rr[kr].items) {
          var br;
          const pr = rr[kr].items[tr];
          Cr(kr, tr, null === (br = Lr[kr]) || void 0 === br ? void 0 : br.items[tr], pr)
        }
      return Kr
    }
    const Ok = (0, pr.memo)((function(rr) {
      var Lr, tr;
      let {
        show: sr
      } = rr;
      const Kr = (0, st.g)("players", Xk),
        br = (0, st.g)("players", Mk),
        kr = (0, HC.e)(),
        [Nr, qr] = (0, pr.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: nk.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        ar = (0, pr.useRef)(""),
        er = (0, pr.useRef)(null),
        Zr = (0, pr.useRef)(null),
        vr = (0, pr.useRef)(0),
        xr = (0, pr.useRef)(void 0),
        jr = (0, pr.useRef)(null),
        cr = (0, pr.useRef)(Nr),
        lr = (0, pr.useRef)(null),
        fr = Nr.redDotInfo.anyCategoryHasRedDots(),
        [ur, Hr] = (0, pr.useState)(null),
        Yr = (0, pr.useRef)(!1);
      let Fr = !1,
        ir = 0,
        nr = 0;
      if (Nr.currencyAmounts) {
        for (const rr in Nr.currencyAmounts) {
          var Dr;
          const Lr = Nr.currencyAmounts[rr];
          Lr.hidden || (ir++, (null === (Dr = Lr.subtext) || void 0 === Dr ? void 0 : Dr.length) > 0 && nr++)
        }
        Fr = ir + nr > 4
      }(0, pr.useEffect)((() => {
        ot.l.qN("showShopIconRedDot", fr, !0)
      }), [fr]), (0, pr.useEffect)((() => {
        gr.gameBridge.send("setShopOpen", sr), sr || (clearTimeout(xr.current), qr((rr => rr.awaitingPurchase ? {
          ...rr,
          awaitingPurchase: !1
        } : rr)))
      }), [sr]), (0, pr.useEffect)((() => () => {
        gr.gameBridge.send("setShopOpen", !1), clearTimeout(xr.current)
      }), []), (0, pr.useEffect)((() => {
        var rr;
        cr.current = Nr, (0, vk.c)((null !== (rr = lr.current) && void 0 !== rr ? rr : Nr).shopInfo, Nr.currencyAmounts)
      }), [Nr]), (0, pr.useEffect)((() => {
        if (null === ur) return;
        return (0, fC.d)("pointerdown", (rr => {
          const Lr = rr.target;
          null !== Lr && void 0 !== Lr && Lr.closest(".ShopItem") || Hr(null)
        }))
      }), [ur]);
      const Tr = rr => {
          qr((Lr => ({
            ...Lr,
            ...rr
          })))
        },
        Jr = rr => {
          var Lr;
          clearTimeout(null === (Lr = Nr.onBoughtInfo) || void 0 === Lr ? void 0 : Lr.timeout);
          const tr = setTimeout((() => {
            Tr({
              onBoughtInfo: null
            })
          }), YC.c);
          ar.current = rr, Tr({
            onBoughtInfo: {
              text: rr,
              timeout: tr,
              categoryKey: er.current
            }
          })
        },
        Wr = rr => {
          const Lr = Wk(rr, Nr, !0);
          return 0 === Object.keys(Lr.shopInfo).length && Er.d.set({
            openEverythingMenuName: null
          }), {
            ...Lr,
            userInputsPerItem: Pk(Lr.shopInfo, Nr.shopInfo, Nr.userInputsPerItem, Kr, br)
          }
        },
        Pr = () => {
          var rr;
          return null !== (rr = lr.current) && void 0 !== rr ? rr : Nr
        },
        or = rr => {
          const Lr = Pr(),
            tr = Wk(rr, Lr, !1);
          lr.current = tr, (0, vk.c)(tr.shopInfo, cr.current.currencyAmounts);
          const pr = tr.redDotInfo.anyCategoryHasRedDots();
          pr !== Lr.redDotInfo.anyCategoryHasRedDots() && ot.l.qN("showShopIconRedDot", pr, !0)
        },
        Or = () => {
          const rr = lr.current;
          null !== rr && (lr.current = null, qr((Lr => {
            const tr = Pk(rr.shopInfo, Lr.shopInfo, Lr.userInputsPerItem, Kr, br);
            return {
              ...Lr,
              ...rr,
              userInputsPerItem: tr
            }
          })))
        },
        Ar = (rr, Lr, tr) => {
          const pr = Nr.selectedCategoryKey,
            sr = Dk(pr, rr),
            Kr = null !== tr && void 0 !== tr ? tr : Nr.userInputsPerItem[sr],
            Cr = {
              categoryKey: pr,
              itemKey: rr,
              userInput: Kr
            };
          if (er.current = pr, Lr.isRewardedAd) {
            if (Date.now() - vr.current < 5e3) return;
            (0, oL.X)((() => {
              var tr, pr, Kr;
              console.log("bought rewarded ad");
              const br = lr.current,
                kr = (null !== br && void 0 !== br ? br : cr.current).shopInfo,
                Sr = Cr.categoryKey ? null === (tr = kr[Cr.categoryKey]) || void 0 === tr ? void 0 : tr.items[rr] : null;
              if (!Sr || !Sr.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (pr = Lr.userInput) || void 0 === pr ? void 0 : pr.type) === (null === Sr || void 0 === Sr || null === (Kr = Sr.userInput) || void 0 === Kr ? void 0 : Kr.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: Rr,
                userInputsPerItem: Nr
              } = cr.current, yr = Mr.current;
              Cr.userInput = (null === br ? Nr : Pk(br.shopInfo, Rr, Nr, yr.playerIds, yr.localPlayerId))[sr], gr.gameBridge.send("buyShopItem", Cr), Lr.onBoughtMessage && Jr(Lr.onBoughtMessage)
            })), vr.current = Date.now()
          } else {
            gr.gameBridge.send("buyShopItem", Cr), Tr({
              awaitingPurchase: !0
            }), clearTimeout(xr.current), xr.current = setTimeout((() => {
              jr.current = null, Tr({
                awaitingPurchase: !1
              })
            }), 1e3);
            const rr = (0, eC.b)(Lr, Kr);
            if (jr.current = null, !isNaN(rr) && (0, YC.i)(Nr.currencyAmounts, Lr.currency)) {
              0 !== rr && (jr.current = {
                currency: Lr.currency,
                amountBefore: Nr.currencyAmounts[Lr.currency].amount
              });
              const tr = {
                ...Nr.currencyAmounts
              };
              tr[Lr.currency].amount -= rr, Tr({
                currencyAmounts: tr
              })
            }
            Lr.onBoughtMessage && Jr(Lr.onBoughtMessage)
          }
        },
        Ir = (rr, Lr) => {
          if (null === Lr || !rr.shopInfo[Lr]) return rr;
          let tr = rr.redDotInfo;
          return tr.categoryHasRedDot(Lr) && (tr.updateCategoryRedDot(Lr, !1), tr = tr.shallowCopy()), {
            ...rr,
            selectedCategoryKey: Lr,
            redDotInfo: tr
          }
        },
        Xr = rr => {
          Or(), qr((Lr => Ir(Lr, rr)))
        };
      (0, yt.d)(uC.h, (() => {
        Or(), qr((rr => {
          const Lr = (0, uC.i)((0, YC.o)(rr.shopInfo), rr.selectedCategoryKey, (Lr => (0, uC.g)(rr.shopInfo[Lr].items)));
          return Lr === rr.selectedCategoryKey ? rr : Ir(rr, Lr)
        }))
      })), (0, yt.d)("showShopFromServer", (rr => {
        let {
          toggle: Lr,
          Jr: tr
        } = rr;
        const pr = 0 !== Object.keys(Pr().shopInfo).length;
        tr && Xr(tr), !pr || Lr && sr ? Er.d.set({
          openEverythingMenuName: null
        }) : Er.d.set({
          openEverythingMenuName: OL.o.SHOP
        })
      })), (0, yt.d)(YC.k, (rr => {
        Xr(rr), Er.d.set({
          openEverythingMenuName: OL.o.SHOP
        })
      })), (0, yt.d)("closeShopOnDamaged", (() => {
        sr && Er.d.set({
          openEverythingMenuName: null
        })
      })), (0, yt.d)("overShopInfo", (rr => {
        Jr(rr)
      })), (0, wr.f)("currencyAmounts", (rr => {
        var Lr;
        const tr = jr.current;
        tr && (null === rr || void 0 === rr || null === (Lr = rr[tr.currency]) || void 0 === Lr ? void 0 : Lr.amount) === tr.amountBefore ? Tr({
          currencyAmounts: rr
        }) : (jr.current = null, Tr({
          currencyAmounts: rr,
          awaitingPurchase: !1
        }))
      })), (0, wr.f)("shopInfo", (rr => {
        sr ? Tr({
          ...Wr(rr),
          awaitingPurchase: !1
        }) : or(rr)
      })), (0, pr.useLayoutEffect)((() => {
        sr && Or()
      }), [sr]);
      const Mr = (0, pr.useRef)({
        playerIds: Kr,
        localPlayerId: br
      });
      (0, pr.useEffect)((() => {
        Mr.current.playerIds === Kr && Mr.current.localPlayerId === br || (Mr.current = {
          playerIds: Kr,
          localPlayerId: br
        }, sr ? qr((rr => {
          const Lr = Wr(rr.shopInfo);
          return {
            ...rr,
            ...Lr
          }
        })) : or(Pr().shopInfo))
      }), [Kr, br]);
      const hr = Nr.selectedCategoryKey,
        mr = (0, ib.h)(),
        Gr = (rr, Lr) => (0, YC.f)(Nr.currencyAmounts, rr, Lr),
        Qr = (rr, Lr) => {
          var tr, pr, sr;
          const Kr = Dk(hr, rr),
            br = Nr.shopInfo[hr].items[rr],
            kr = mr ? br : function(rr) {
              var Lr, tr, pr, sr, Kr;
              const Cr = rr.ifHyperRankUnsold;
              if (!Cr) return rr;
              return {
                ...rr,
                canBuy: null !== (Lr = Cr.canBuy) && void 0 !== Lr ? Lr : rr.canBuy,
                buyButtonText: null !== (tr = Cr.buyButtonText) && void 0 !== tr ? tr : rr.buyButtonText,
                customTitle: null !== (pr = Cr.customTitle) && void 0 !== pr ? pr : rr.customTitle,
                description: null !== (sr = Cr.description) && void 0 !== sr ? sr : rr.description,
                hidden: null !== (Kr = Cr.hidden) && void 0 !== Kr ? Kr : rr.hidden
              }
            }(br);
          if (kr.hidden) return null;
          const qr = Nr.userInputsPerItem[Kr],
            Br = (0, eC.b)(kr, qr),
            ar = Gr(kr, Br),
            er = kr.enchant,
            Zr = er ? (0, dr.Jb)(null !== (tr = kr.customTitle) && void 0 !== tr ? tr : rr, {
              colour: dr.Bb[er.tier]
            }) : null !== (pr = kr.customTitle) && void 0 !== pr ? pr : rr,
            vr = Lr => {
              const tr = null !== Lr && void 0 !== Lr ? Lr : qr,
                pr = void 0 !== Lr ? (0, eC.b)(kr, Lr) : Br;
              Gr(kr, pr) && null !== tr && Ar(rr, kr, Lr);
              let sr = Nr.redDotInfo;
              sr.itemHasRedDot(hr, rr) && (sr.updateItemRedDot(hr, rr, !1), sr = sr.shallowCopy()), Tr({
                redDotInfo: sr
              })
            };
          return (0, yr.jsxs)("div", {
            className: Cr()("ShopItem", {
              ShopItemNoInput: !kr.userInput,
              ShopItemNoInputCanBuy: !kr.userInput && ar,
              ShopItemNoInputSelected: kr.isSelected,
              ShopItemEnchant: !!er
            }),
            "data-pad-focusable": !kr.userInput || void 0,
            "data-pad-unavailable": !kr.userInput && !ar || void 0,
            "data-pad-repeat": null !== (sr = (0, uC.d)(kr)) && void 0 !== sr ? sr : void 0,
            "data-pad-repeat-wait": Nr.awaitingPurchase || void 0,
            onClick: () => {
              if (er && Yr.current) {
                if (ur !== Kr) return void Hr(Kr);
                Hr(null)
              }
              kr.userInput || vr()
            },
            onPointerDown: rr => {
              er && (Yr.current = (0, vC.s)(rr))
            },
            onPointerEnter: rr => {
              er && !(0, vC.s)(rr) && Hr(Kr)
            },
            onPointerLeave: rr => {
              er && !(0, vC.s)(rr) && Hr((rr => rr === Kr ? null : rr))
            },
            style: {
              zIndex: Object.keys(Nr.shopInfo[hr].items).length - Lr
            },
            children: [Nr.redDotInfo.itemHasRedDot(hr, rr) && (0, yr.jsx)(Sr.d, {
              top: "-6px",
              right: "-6px"
            }), kr.badge && (0, yr.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, yr.jsx)("div", {
                className: Cr()("ShopBadgeMain", kr.badge.type),
                children: (0, yr.jsx)(cC.c, {
                  text: kr.badge.text
                })
              })
            }), (0, yr.jsx)("div", {
              className: "ShopItemLeft",
              children: kr.image && (0, yr.jsx)(jC, {
                item: kr,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, yr.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, yr.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, yr.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, yr.jsx)(cC.c, {
                    text: Zr
                  })
                }), (0, yr.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, yr.jsx)(cC.c, {
                    text: kr.description
                  })
                })]
              }), kr.userInput && (0, yr.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: rr => {
                  rr.stopPropagation()
                },
                children: [(0, yr.jsx)(dk, {
                  item: kr,
                  currInput: qr,
                  updateInput: Lr => {
                    ((rr, Lr, tr) => {
                      const pr = Dk(rr, Lr),
                        sr = {
                          ...Nr.userInputsPerItem
                        };
                      sr[pr] = tr, Tr({
                        userInputsPerItem: sr
                      })
                    })(hr, rr, Lr)
                  },
                  onSubmit: rr => {
                    vr(rr)
                  }
                }), ("dropdown" !== kr.userInput.type || !kr.userInput.autoSubmit) && (0, yr.jsx)(Rr.d, {
                  className: "ItemCostButton",
                  disabled: !ar && null !== qr,
                  onClick: () => {
                    vr()
                  },
                  children: (0, yr.jsx)(Ak, {
                    item: kr,
                    cost: Br,
                    currencyAmounts: Nr.currencyAmounts
                  })
                })]
              })]
            }), !kr.userInput && (0, yr.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, yr.jsx)(Ak, {
                item: kr,
                cost: Br,
                currencyAmounts: Nr.currencyAmounts
              })
            }), er && ur === Kr && (0, yr.jsxs)("div", {
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, yr.jsx)(cC.c, {
                text: Zr
              }), (0, yr.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, yr.jsx)(cC.c, {
                  text: (0, ZC.c)("", er.enchantments, er.enchantmentData)
                })
              })]
            })]
          }, Kr)
        },
        Vr = function(rr) {
          for (const Lr in rr)
            if (rr[Lr].smp) return !0;
          return !1
        }(Nr.shopInfo),
        zr = mC(Nr.shopInfo, hr),
        Ur = function(rr, Lr) {
          var tr;
          return !!Lr && !(null === (tr = rr[Lr]) || void 0 === tr || !tr.loadout)
        }(Nr.shopInfo, hr),
        rL = () => {
          (0, EC.g)({
            page: (0, EC.d)(),
            source: "shop"
          })
        },
        LL = (0, Zk.o)(Nr.shopInfo),
        tL = (0, yr.jsx)("div", {
          className: Cr()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== Nr.onBoughtInfo
          }),
          children: (0, yr.jsx)(cC.c, {
            text: ar.current
          })
        });
      return (0, yr.jsxs)(BC.d, {
        className: "Menu ShopBody",
        show: sr,
        children: [LL && sr && Nr.shopInfo[hr] && (0, yr.jsx)(Fk, {
          shopInfo: Nr.shopInfo,
          selectedCategoryKey: hr,
          selectCategory: Xr,
          buy: Ar,
          canAfford: Gr,
          currencyAmounts: Nr.currencyAmounts,
          awaitingPurchase: Nr.awaitingPurchase,
          message: tL,
          manageLobby: kr ? rL : null
        }), 0 !== Object.keys(Nr.shopInfo).length && !LL && (0, yr.jsxs)(yr.Fragment, {
          children: [(0, yr.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, yr.jsx)(Br, {
              items: Qb(Nr.shopInfo).map((rr => {
                var Lr;
                return rr === hb ? {
                  id: rr,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: rr,
                  title: null !== (Lr = Nr.shopInfo[rr].customTitle) && void 0 !== Lr ? Lr : rr,
                  redDot: Nr.redDotInfo.categoryHasRedDot(rr)
                }
              })),
              link: kr ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: rL
              } : void 0,
              selectedItemId: Ur ? hb : hr,
              onClick: rr => {
                rr !== hb ? Xr(rr) : Ur || Xr(mb(Nr.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, uC.f)(hr)
            }), (0, yr.jsx)("div", {
              className: "MenuSideBarFooter",
              children: Nr.currencyAmounts && Object.keys(Nr.currencyAmounts).map((rr => {
                const Lr = Nr.currencyAmounts[rr];
                return Lr.hidden ? null : (0, yr.jsx)(ik, {
                  currency: rr,
                  info: Lr,
                  smaller: Fr,
                  show: sr
                }, rr)
              }))
            })]
          }), (0, yr.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [Vr && (0, yr.jsx)(Ib, {
              show: sr,
              shopInfo: Nr.shopInfo,
              selectedCategoryKey: hr,
              buy: (rr, Lr, tr) => {
                Ar(rr, Lr, tr)
              },
              canAfford: Gr,
              message: Nr.onBoughtInfo
            }), Ur && sr && (0, yr.jsxs)(yr.Fragment, {
              children: [tL, (0, yr.jsx)(Rk, {
                shopInfo: Nr.shopInfo,
                selectedCategoryKey: hr,
                selectCategory: Xr,
                buy: Ar,
                canAfford: Gr,
                currencyAmounts: Nr.currencyAmounts
              })]
            }), null === zr && !Ur && (0, yr.jsxs)(yr.Fragment, {
              children: [tL, (0, yr.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, yr.jsxs)("div", {
                  className: "ShopItemsInner",
                  children: [(null === (Lr = Nr.shopInfo[hr]) || void 0 === Lr ? void 0 : Lr.description) && (0, yr.jsx)("div", {
                    className: "ShopCategoryDescription",
                    children: (0, yr.jsx)(cC.c, {
                      text: Nr.shopInfo[hr].description
                    })
                  }), sr && (0, yr.jsx)("div", {
                    className: "ShopItems",
                    ref: Zr,
                    "data-pad-initial-area": !0,
                    children: (0, YC.o)(null === (tr = Nr.shopInfo[hr]) || void 0 === tr ? void 0 : tr.items).map(((rr, Lr) => Qr(rr, Lr)))
                  })]
                })
              })]
            })]
          })]
        })]
      })
    }));

    function Ak(rr) {
      let {
        item: Lr,
        cost: tr,
        currencyAmounts: pr
      } = rr;
      const sr = !isNaN(tr) && 0 !== tr && (0, YC.i)(pr, Lr.currency);
      let Kr = null;
      return Lr.buyButtonText ? Kr = Lr.buyButtonText : sr ? (Kr = tr, Lr.sell && (Kr = -1 * tr), Kr = Kr.toString()) : 0 === tr ? Kr = "Free" : Lr.isRewardedAd && (Kr = "Watch ad"), (0, Pt.R)(Kr) || " " === Kr ? null : (0, yr.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [sr && (0, yr.jsx)("div", {
          style: {
            color: pr[Lr.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, yr.jsx)(sk, {
            iconName: pr[Lr.currency].icon
          })
        }), (0, yr.jsx)("div", {
          className: "BuyItemCost",
          children: (0, yr.jsx)(cC.c, {
            text: Kr
          })
        })]
      })
    }

    function dk(rr) {
      let {
        item: Lr,
        currInput: tr,
        updateInput: sr,
        onSubmit: Kr
      } = rr;
      const {
        t: Cr
      } = (0, kr.z)(), br = (0, pr.useRef)(null);
      if ((0, pr.useEffect)((() => {
          const rr = br.current;
          rr && rr.value !== tr && document.activeElement !== rr && (rr.value = null !== tr && void 0 !== tr ? tr : "")
        }), [tr]), !Lr.userInput) return null;
      let Sr = Lr.userInput;
      if (jr.featureFlags.sanitizeShopInput && "text" === Lr.userInput.type && (Sr = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === Sr.type || "number" === Sr.type) {
        var Rr, Nr;
        console.assert(void 0 !== tr, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Lr)}`);
        const rr = "text" === Sr.type && Sr.wordCharsOnly;
        return (0, yr.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, yr.jsx)(fr.b, {
            className: "ShopItemUserInputText",
            placeholderText: Cr(Sr.placeholderText),
            defaultValue: tr,
            domRef: br,
            onValueChange: (Lr, tr) => {
              !0 === rr && (Lr = (0, Xs.fb)(Lr)), br.current.value = Lr, sr(Lr)
            },
            onEnter: Kr,
            type: Sr.type
          }, (null !== (Rr = Sr.initialValue) && void 0 !== Rr ? Rr : "") + (null !== (Nr = Sr.placeholderText) && void 0 !== Nr ? Nr : ""))
        })
      }
      if ("dropdown" === Sr.type) {
        console.assert(void 0 !== tr, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Lr)}`);
        const rr = Sr.autoSubmit;
        return (0, yr.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, yr.jsx)(tt.b, {
            options: Sr.dropdownOptions.map((rr => (0, eC.e)(rr))),
            value: tr,
            onChange: Lr => {
              let {
                value: tr
              } = Lr;
              sr(tr), rr && Kr(tr)
            }
          })
        })
      }
      return "player" === Sr.type ? (0, yr.jsx)(Ik, {
        userInput: Sr,
        currInput: tr,
        updateInput: sr
      }) : "color" === Sr.type ? (0, yr.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, yr.jsx)("input", {
          type: "color",
          value: tr,
          onChange: rr => {
            sr(rr.target.value)
          }
        })
      }) : null
    }

    function Ik(rr) {
      let {
        userInput: Lr,
        currInput: tr,
        updateInput: pr
      } = rr;
      const sr = (0, st.i)("players"),
        Kr = (0, st.i)("hiddenPlayerNames"),
        Cr = (0, eC.h)(sr.ids, sr.localId, Lr);
      return (0, yr.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, yr.jsx)(tt.b, {
          options: Cr.map((rr => {
            const {
              name: Lr
            } = sr.byId[rr];
            return {
              value: rr,
              label: null === Lr ? "" : (0, lC.e)(Lr, Kr)
            }
          })),
          value: tr,
          onChange: rr => {
            let {
              value: Lr
            } = rr;
            pr(Lr)
          }
        })
      })
    }

    function Xk(rr) {
      let {
        ids: Lr
      } = rr;
      return Lr
    }

    function Mk(rr) {
      let {
        localId: Lr
      } = rr;
      return Lr
    }
    var hk = tr(1864);
    const mk = (0, tr(1638).g)((rr => rr.PadLobbyShortcuts)),
      Gk = (0, pr.lazy)((() => Promise.resolve().then((() => tr(5848))).then((rr => ({
        default: rr.Lobbyleaderboard
      }))))),
      Qk = (0, pr.lazy)((() => tr.e(270).then((() => tr(43672))).then((rr => ({
        default: rr.LobbyManageView
      })))));

    function Vk(rr) {
      let {
        show: Lr
      } = rr;
      return Lr ? (0, yr.jsx)(zk, {}) : null
    }

    function zk() {
      const rr = (0, HC.e)();
      return (0, yr.jsxs)(yr.Fragment, {
        children: [(0, yr.jsx)(mk, {}), (0, yr.jsxs)(pr.Suspense, {
          fallback: (0, yr.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, yr.jsx)(ur.e, {})
          }),
          children: [rr && (0, yr.jsx)(Qk, {
            leaderboard: (0, yr.jsx)(Gk, {})
          }), !rr && (0, yr.jsx)(Gk, {})]
        })]
      })
    }
    var Uk = tr(1773),
      rS = tr(3493),
      LS = tr(4523),
      tS = tr(1995),
      pS = tr(4513),
      sS = tr(3907),
      KS = tr(1711),
      CS = tr(1681),
      bS = tr(4439),
      kS = tr(4456),
      SS = tr(4582),
      RS = tr(3318);
    const NS = "storeRecentGiftRecipients",
      yS = new Map;

    function qS() {
      try {
        const rr = gt.h.getItem(NS);
        return Array.isArray(rr) ? rr.filter((rr => "string" === typeof(null === rr || void 0 === rr ? void 0 : rr.name) && rr.name.length > 0)).map((rr => ({
          name: rr.name,
          cosmetics: rr.cosmetics && "object" === typeof rr.cosmetics ? rr.cosmetics : null
        }))) : []
      } catch {
        return []
      }
    }

    function BS(rr, Lr) {
      var tr;
      const [sr, Kr] = (0, pr.useState)(""), [Cr, br] = (0, pr.useState)("search"), [kr, Sr] = (0, pr.useState)(null), [Rr, Nr] = (0, pr.useState)(null), yr = (0, pr.useRef)(null), qr = (0, pr.useRef)(null);
      (0, pr.useEffect)((() => () => {
        yr.current && clearTimeout(yr.current)
      }), []), (0, pr.useEffect)((() => {
        Lr || er()
      }), [Lr]);
      const Br = null !== (tr = null === kr || void 0 === kr ? void 0 : kr.name) && void 0 !== tr ? tr : null;

      function ar() {
        yr.current && (clearTimeout(yr.current), yr.current = null)
      }

      function er() {
        ar(), Kr(""), br("search"), Sr(null)
      }(0, pr.useEffect)((() => {
        if (null === Br || rr === nr.NULL_USER_CONTEXT) return;
        const Lr = Br.toLowerCase();
        if (Lr === rr.getPlayerName().toLowerCase()) return void Nr({
          name: Br,
          result: {
            giftRecipientFound: !1,
            giftRecipientError: "store:giftRecipientIsYou"
          }
        });
        const tr = yS.get(Lr);
        if (tr) return void Nr({
          name: Br,
          result: tr
        });
        let pr = !1;
        return async function(rr, Lr) {
          try {
            const tr = await (0, nr.postJsonWithMetricsCookiesAndJsonResponse)(`${PL.clientSideServerUrls.indexUrl}/index/store/gift-recipient`, {
              giftRecipientName: Lr
            }, {
              retries: 1
            }, rr.getMetricsCookies());
            if ("boolean" !== typeof(null === tr || void 0 === tr ? void 0 : tr.giftRecipientFound)) throw new Error(`Unexpected gift recipient lookup response: ${JSON.stringify(tr)}`);
            return tr
          } catch (tr) {
            return console.error("Failed to look up gift recipient:", tr), {
              giftRecipientFound: !1,
              giftRecipientError: "store:giftRecipientLookupFailed"
            }
          }
        }(rr, Br).catch((rr => (console.error("Gift recipient lookup failed:", rr), {
          giftRecipientFound: !1,
          giftRecipientError: "store:giftRecipientLookupFailed"
        }))).then((rr => {
          !0 !== rr.giftRecipientFound && "store:giftRecipientLookupFailed" === rr.giftRecipientError || yS.set(Lr, rr), pr || Nr({
            name: Br,
            result: rr
          })
        })), () => {
          pr = !0
        }
      }), [Br, rr]);
      const Zr = (0, pr.useMemo)((() => {
        const rr = sr.trim();
        if (!rr) return {
          status: "none"
        };
        if (!kr || kr.name !== rr || (null === Rr || void 0 === Rr ? void 0 : Rr.name) !== kr.name) return {
          status: "pending",
          name: rr
        };
        const Lr = Rr.result;
        return !1 === Lr.giftRecipientFound ? {
          status: "error",
          name: kr.name,
          error: Lr.giftRecipientError
        } : {
          status: "found",
          name: Lr.giftRecipientName,
          ownedPacks: Lr.giftRecipientOwnedPacks,
          hasSuperRank: Lr.giftRecipientHasSuperRank,
          isSubscriber: Lr.giftRecipientIsSubscriber
        }
      }), [sr, kr, Rr]);
      (0, pr.useEffect)((() => {
        "found" === Zr.status && "typed" === (null === kr || void 0 === kr ? void 0 : kr.source) && qr.current !== Zr.name && (qr.current = Zr.name, (0, uL.reportAnalyticsClick)({
          id: "store.gift_recipient",
          value: "typed"
        }))
      }), [Zr, kr]);
      const vr = (null === Rr || void 0 === Rr ? void 0 : Rr.name) === (null === kr || void 0 === kr ? void 0 : kr.name) ? null === Rr || void 0 === Rr ? void 0 : Rr.result : null,
        wr = !0 === (null === vr || void 0 === vr ? void 0 : vr.giftRecipientFound) ? vr.giftRecipientCosmetics : null;
      return {
        query: sr,
        via: Cr,
        recipient: Zr,
        recipientCosmetics: wr,
        type: function(rr) {
          Kr(rr), br("search"), ar();
          const Lr = rr.trim();
          Lr ? yr.current = setTimeout((() => {
            Sr({
              name: Lr,
              source: "typed"
            })
          }), 400) : Sr(null)
        },
        choose: function(rr, Lr) {
          ar(), Kr(rr), br("typed" === Lr ? "search" : "prefilled" === Lr ? "prefilled" : "suggestion"), Sr({
            name: rr,
            source: Lr
          }), "typed" !== Lr && "prefilled" !== Lr && (0, uL.reportAnalyticsClick)({
            id: "store.gift_recipient",
            value: Lr
          })
        },
        clear: er,
        recordGift: function(rr, Lr) {
          ! function(rr) {
            yS.delete(rr.toLowerCase())
          }(rr), Nr((tr => {
            if (!tr || tr.name.toLowerCase() !== rr.toLowerCase() || !0 !== tr.result.giftRecipientFound || "superRank" === Lr) return tr;
            const pr = tr.result.giftRecipientOwnedPacks;
            return {
              ...tr,
              result: {
                ...tr.result,
                giftRecipientOwnedPacks: pr.includes(Lr) ? pr : [...pr, Lr]
              }
            }
          }))
        }
      }
    }
    var aS = tr(3313),
      eS = tr(5859),
      ZS = tr(258),
      vS = tr(4306);
    const wS = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var xS = tr(3241),
      jS = tr(655),
      gS = tr(3534),
      cS = tr(3947);

    function lS(rr) {
      let {
        cosmetics: Lr
      } = rr;
      return (0, yr.jsx)("span", {
        className: "StoreRecipientAvatar",
        children: (0, yr.jsx)(gS.d, {
          cosmetics: Lr
        })
      })
    }

    function fS(rr, Lr) {
      var tr, pr;
      const sr = null !== (tr = rr.friend) && void 0 !== tr ? tr : {
        isError: !1,
        name: rr.name,
        ranks: [],
        cosmetics: null !== (pr = rr.cosmetics) && void 0 !== pr ? pr : {},
        nameColour: jS.e,
        location: {
          status: "noGamePlayed"
        }
      };
      return Lr ? {
        ...sr,
        cosmetics: Lr
      } : sr
    }

    function uS(rr) {
      let {
        pending: Lr
      } = rr;
      return (0, yr.jsx)("span", {
        className: "StoreRecipientLoader",
        children: Lr && (0, yr.jsx)(ur.e, {})
      })
    }

    function HS(rr) {
      var Lr;
      let {
        selfName: tr,
        giftRecipient: sr,
        suggestionsVersion: Kr,
        pulseSignal: Sr,
        disabled: Nr
      } = rr;
      const {
        t: qr
      } = (0, kr.z)(), Br = (0, bL.g)(), ar = (0, pr.useRef)(null), er = (0, pr.useRef)(null), {
        query: Zr,
        via: vr,
        recipient: wr,
        recipientCosmetics: xr
      } = sr, gr = (0, RS.p)(Zr), cr = (0, pr.useMemo)((() => {
        const rr = jr.featureFlags.useSocialFeatures ? Br.friends.filter((rr => !rr.isError)) : [];
        return (0, RS.j)({
          onlineFriends: (0, bL.c)(rr),
          recentRecipients: qS(),
          friends: rr,
          selfName: tr,
          max: 8
        })
      }), [Br.friends, tr, Kr]), lr = Zr.trim().toLowerCase(), ur = "search" !== vr && lr ? cr.find((rr => rr.name.toLowerCase() === lr)) : void 0, Hr = ur && "prefilled" === vr ? [ur, ...cr.filter((rr => rr !== ur))] : cr, Er = "" !== lr && !ur, Yr = Er ? Zr : "", Fr = Hr.length > 0;
      (0, pr.useEffect)((() => {
        ar.current && ar.current.value !== Yr && (ar.current.value = Yr)
      }), [Yr]), (0, pr.useEffect)((() => {
        ar.current && (ar.current.disabled = Nr)
      }), [Nr, Sr]);
      const ir = (0, pr.useRef)(0);

      function nr() {
        "self" !== gr && (0, uL.reportAnalyticsClick)({
          id: "store.mode",
          value: "self"
        }), sr.clear()
      }

      function Dr(rr) {
        var Lr, tr;
        if (Nr) return;
        if (" " === rr.key || "Enter" === rr.key) return rr.preventDefault(), void rr.currentTarget.click();
        const pr = Array.from(null !== (Lr = null === (tr = er.current) || void 0 === tr ? void 0 : tr.querySelectorAll("[role=radio]")) && void 0 !== Lr ? Lr : []),
          sr = pr.indexOf(rr.currentTarget);
        let Kr;
        "ArrowRight" === rr.key || "ArrowDown" === rr.key ? Kr = pr[(sr + 1) % pr.length] : "ArrowLeft" === rr.key || "ArrowUp" === rr.key ? Kr = pr[(sr - 1 + pr.length) % pr.length] : "Home" === rr.key ? Kr = pr[0] : "End" === rr.key && (Kr = pr[pr.length - 1]), Kr && (rr.preventDefault(), Kr.focus(), Kr.click())
      }(0, pr.useEffect)((() => {
        var rr;
        Sr > ir.current && !Nr && (ir.current = Sr, null === (rr = ar.current) || void 0 === rr || rr.focus())
      }), [Sr, Nr]);
      const Tr = "self" === gr,
        Jr = null !== (Lr = null === ur || void 0 === ur ? void 0 : ur.name) && void 0 !== Lr ? Lr : null,
        Wr = "error" === wr.status ? wr.error : null,
        or = "store:giftRecipientLookupFailed" === Wr;
      return (0, yr.jsxs)("div", {
        className: Cr()("StoreRecipientStrip", {
          StoreRecipientStripDisabled: Nr,
          StoreRecipientStripNoChips: !Fr
        }),
        children: [(0, yr.jsx)("span", {
          className: "StoreRecipientLabel",
          "aria-hidden": !0,
          children: qr("store:buyingFor")
        }), (0, yr.jsxs)("div", {
          ref: er,
          className: "StoreRecipientRadios",
          role: "radiogroup",
          "aria-label": qr("store:whoIsItFor"),
          children: [(0, yr.jsxs)("div", {
            role: "radio",
            "data-pad-focusable": !0,
            "aria-checked": Tr,
            tabIndex: Nr || !Tr && null !== Jr ? -1 : 0,
            className: Cr()("StoreRecipientMe", {
              StoreRecipientChecked: Tr
            }),
            onClick: () => {
              Nr || nr()
            },
            onKeyDown: Dr,
            children: [(0, yr.jsx)(br.d, {
              name: "user"
            }), " ", qr("store:me")]
          }), Fr && (0, yr.jsx)("div", {
            className: "StoreRecipientChips",
            children: Hr.map((rr => {
              const Lr = rr === ur;
              return (0, yr.jsx)("div", {
                role: "radio",
                "data-pad-focusable": !0,
                "aria-checked": Lr,
                tabIndex: !Nr && Lr ? 0 : -1,
                title: rr.name,
                className: Cr()("StoreRecipientChip", {
                  StoreRecipientChecked: Lr
                }),
                onClick: () => {
                  Nr || function(rr) {
                    "gift" !== gr && (0, uL.reportAnalyticsClick)({
                      id: "store.mode",
                      value: "gift"
                    }), sr.choose(rr.name, rr.kind)
                  }(rr)
                },
                onKeyDown: Dr,
                children: (0, yr.jsx)(cS.i, {
                  playerSocialPreview: fS(rr, Lr ? xr : null),
                  opensProfileCard: !1,
                  isFriend: null !== rr.friend,
                  hideFriendBadge: !0,
                  showLocation: null !== rr.friend,
                  status: null === rr.friend ? null : void 0,
                  trailing: Lr ? (0, yr.jsx)(uS, {
                    pending: "pending" === wr.status
                  }) : void 0
                })
              }, rr.name)
            }))
          })]
        }), (0, yr.jsxs)("div", {
          className: Cr()("StoreRecipientSearch", {
            StoreRecipientChecked: Er,
            StoreRecipientSearchPulse: Sr > 0 && !Er,
            StoreRecipientSearchError: null !== Wr && !or
          }),
          onClick: () => {
            var rr;
            null === (rr = ar.current) || void 0 === rr || rr.focus()
          },
          children: [Er && "found" === wr.status && xr && (0, yr.jsx)(lS, {
            cosmetics: xr
          }), !(Er && "found" === wr.status && xr) && (0, yr.jsx)(br.d, {
            name: "magnifying-glass",
            className: "StoreRecipientSearchIcon"
          }), (0, yr.jsx)(fr.b, {
            className: "StoreRecipientSearchInput",
            domRef: ar,
            placeholderText: qr("store:searchName"),
            defaultValue: Yr,
            maxLength: Pr.f,
            onValueChange: function(rr) {
              "gift" !== gr && rr.trim() && (0, uL.reportAnalyticsClick)({
                id: "store.mode",
                value: "gift"
              }), sr.type(rr)
            },
            onEnter: () => {
              var rr;
              const Lr = null === (rr = ar.current) || void 0 === rr ? void 0 : rr.value.trim();
              Lr && sr.choose(Lr, "typed")
            },
            blurOnEnter: !0
          }), Er && (0, yr.jsx)(uS, {
            pending: "pending" === wr.status
          }), Er && (0, yr.jsx)("div", {
            ...(0, Rr.P)({
              disabled: Nr
            }),
            "aria-label": qr("store:clearRecipient"),
            title: qr("store:clearRecipient"),
            className: "StoreRecipientClear",
            onClick: rr => {
              rr.stopPropagation(), Nr || nr()
            },
            children: (0, yr.jsx)(br.d, {
              name: "xmark"
            })
          })]
        }, Sr), Wr && (0, yr.jsx)("div", {
          className: Cr()("StoreRecipientPopover", {
            StoreRecipientPopoverSoft: or
          }),
          role: "status",
          children: qr(Wr)
        })]
      })
    }
    var ES = tr(7827),
      YS = tr(1789),
      FS = tr(5166),
      iS = tr(4653),
      nS = tr(35995),
      DS = tr(5192),
      TS = tr(3955),
      JS = tr(7832);

    function WS(rr) {
      var Lr, tr;
      let {
        wearer: sr,
        active: Kr,
        glow: br = !0,
        turnable: Sr = !1,
        className: Rr
      } = rr;
      const {
        t: Nr
      } = (0, kr.z)(), qr = (0, pr.useRef)(null), [Br] = (0, pr.useState)(vS.h), [ar] = (0, pr.useState)(JS.c), er = function(rr) {
        const [Lr, tr] = (0, pr.useState)(!1);
        return (0, pr.useEffect)((() => {
          const Lr = new IntersectionObserver((rr => {
            tr(rr[rr.length - 1].isIntersecting)
          }));
          return Lr.observe(rr.current), () => {
            Lr.disconnect()
          }
        }), [rr]), Lr
      }(qr), Zr = (0, DS.e)("storeRank"), vr = null !== (Lr = sr.name) && void 0 !== Lr ? Lr : Nr(sr.gift ? "store:hyperWearerFriend" : "store:hyperWearerYou"), wr = null !== (tr = sr.cosmetics) && void 0 !== tr ? tr : {}, xr = `${vr}|${JSON.stringify(wr)}`, jr = Kr && er && !Br && !Zr, [gr, cr] = (0, pr.useState)(null);
      jr || null === gr || cr(null);
      const lr = jr && gr === xr;
      return (0, yr.jsxs)("div", {
        ref: qr,
        className: Cr()("HyperRankStage", Rr, {
          HyperRankStageDrawn: lr
        }),
        children: [br && (0, yr.jsx)("div", {
          className: "HyperRankStageGlow"
        }), (0, yr.jsx)(Fb.c, {
          className: "HyperRankStageStandIn"
        }), jr && (0, yr.jsx)(PS, {
          name: vr,
          cosmetics: wr,
          tryOn: ar,
          turnable: Sr,
          onDrawn: () => {
            cr(xr)
          }
        }, xr), (0, yr.jsx)("div", {
          className: "HyperRankStageFloor"
        })]
      })
    }

    function PS(rr) {
      let {
        name: Lr,
        cosmetics: tr,
        tryOn: sr,
        turnable: Kr,
        onDrawn: br
      } = rr;
      const kr = (0, pr.useRef)(null),
        Sr = (0, pr.useRef)(0),
        Rr = (0, pr.useRef)(null),
        Nr = (0, pr.useMemo)((() => {
          var rr;
          return {
            name: Lr,
            ranks: [Ir.f.rank],
            nameColour: null !== (rr = tr.nameColour) && void 0 !== rr ? rr : jS.e
          }
        }), [Lr, tr.nameColour]),
        qr = rr => {
          var Lr;
          (null === (Lr = Rr.current) || void 0 === Lr ? void 0 : Lr.pointerId) === rr.pointerId && (Rr.current = null)
        },
        Br = Kr ? {
          onPointerDown: rr => {
            0 === rr.button && (Rr.current = {
              pointerId: rr.pointerId,
              x: rr.clientX
            }, rr.currentTarget.setPointerCapture(rr.pointerId))
          },
          onPointerMove: rr => {
            var Lr;
            const tr = Rr.current;
            (null === tr || void 0 === tr ? void 0 : tr.pointerId) === rr.pointerId && (Sr.current -= (rr.clientX - tr.x) * nS.b, tr.x = rr.clientX, null === (Lr = kr.current) || void 0 === Lr || Lr.turnCamera(Sr.current))
          },
          onPointerUp: qr,
          onPointerCancel: qr
        } : {};
      return (0, yr.jsx)("div", {
        className: Cr()("HyperRankStageLive", {
          HyperRankStageTurnable: Kr
        }),
        ...Br,
        children: (0, yr.jsx)(pr.Suspense, {
          fallback: null,
          children: (0, yr.jsx)(TS.b, {
            ref: kr,
            owner: "storeRank",
            framing: "showcase",
            forcedCosmetics: sr,
            nametag: Nr,
            onReady: () => {
              var rr;
              null === (rr = kr.current) || void 0 === rr || rr.setAllCosmetics(tr)
            },
            onDrawn: br
          })
        })
      })
    }

    function oS(rr) {
      let {
        wearer: Lr
      } = rr;
      return (0, yr.jsx)(WS, {
        className: "HyperRankShowcase",
        wearer: Lr,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var OS = tr(7820),
      AS = tr(3247);
    const dS = tr.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function IS() {
      (0, AS.g)(dS, {
        lowPriority: !1
      })
    }

    function XS() {
      const {
        t: rr
      } = (0, kr.z)(), [Lr, tr] = (0, pr.useState)("starting"), sr = (0, pr.useRef)(null), Kr = (0, et.d)(), Cr = (0, pr.useRef)(null), Sr = (0, pr.useCallback)((() => {
        const rr = sr.current;
        null !== rr.error && rr.load();
        const Lr = rr.play();
        Cr.current = Lr, Lr.catch((rr => {
          (0, FS.c)("Failed to play Super Rank video", rr), Kr.current && Cr.current === Lr && tr("failed")
        }))
      }), [Kr]);
      return (0, pr.useEffect)((() => {
        const rr = sr.current;
        let Lr;

        function tr() {
          clearTimeout(Lr), Lr = setTimeout(Sr, 3e3)
        }
        return Sr(), rr.addEventListener("ended", tr), () => {
          clearTimeout(Lr), rr.removeEventListener("ended", tr)
        }
      }), [Sr]), (0, yr.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, yr.jsx)("video", {
          ref: sr,
          src: `${PL.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: dS,
          muted: !0,
          playsInline: !0,
          controls: "playing" === Lr,
          onPlaying: () => {
            tr("playing")
          },
          onError: () => {
            tr("failed")
          }
        }), ("failed" === Lr || "loading" === Lr) && (0, yr.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, yr.jsx)(Rr.d, {
            ariaLabel: rr("general:play"),
            loading: "loading" === Lr,
            onClick: () => {
              tr("loading"), Sr()
            },
            touchPressOn: "pointerup",
            children: (0, yr.jsx)(br.d, {
              name: "play"
            })
          })
        })]
      })
    }

    function MS(rr) {
      let {
        tierId: Lr,
        wearer: tr,
        onBack: pr,
        cta: sr,
        recipient: Kr,
        afterCta: br
      } = rr;
      const {
        t: Sr
      } = (0, kr.z)(), Nr = "hyper" === (0, Xr.l)(Lr).look;
      return (0, yr.jsxs)("div", {
        className: Cr()("StoreSuperRankDetail", {
          StoreHyperRankDetail: Nr
        }),
        children: [(0, yr.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, yr.jsx)(Rr.b, {
            className: "StoreDetailBackButton",
            onClick: pr,
            padBack: !0,
            children: Sr("general:back")
          }), (0, yr.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, yr.jsx)(Xr.e, {
              tierId: Lr
            })
          }), Kr]
        }), (0, yr.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [Nr && (0, yr.jsx)(oS, {
            wearer: tr
          }), !Nr && (0, yr.jsx)(XS, {}), (0, yr.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [Nr && (0, yr.jsx)(OS.c, {}), !Nr && (0, yr.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, yr.jsx)(iS.b, {
                tierId: Lr
              })
            }), (0, yr.jsxs)("div", {
              className: "StoreTileActions",
              children: [sr, br]
            })]
          })]
        })]
      })
    }
    var hS = tr(36005);

    function mS() {
      const {
        t: rr
      } = (0, kr.z)();
      return (0, yr.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, yr.jsxs)("li", {
          children: [(0, yr.jsx)(br.d, {
            name: "check"
          }), (0, yr.jsx)(ES.e, {
            text: rr("store:colourfulNames")
          })]
        }), (0, yr.jsxs)("li", {
          children: [(0, yr.jsx)(br.d, {
            name: "check"
          }), rr("store:perkCapes")]
        }), (0, yr.jsxs)("li", {
          children: [(0, yr.jsx)(br.d, {
            name: "check"
          }), rr("store:perkNoAdverts")]
        }), (0, yr.jsxs)("li", {
          children: [(0, yr.jsx)(br.d, {
            name: "check"
          }), rr("store:perkFriends", {
            count: (0, lL.b)(["super"])
          })]
        })]
      })
    }

    function GS(rr, Lr) {
      return 1 === Lr ? rr("store:oneDayLeft") : rr("store:daysLeft", {
        days: Lr
      })
    }

    function QS(rr) {
      let {
        daysLeft: Lr,
        totalDays: tr,
        urgent: pr
      } = rr;
      const {
        t: sr
      } = (0, kr.z)(), Kr = tr > 0 ? Math.min(1, Math.max(.03, Lr / tr)) : 1;
      return (0, yr.jsxs)("div", {
        className: Cr()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: pr
        }),
        children: [(0, yr.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: GS(sr, Lr)
        }), (0, yr.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, yr.jsx)("i", {
            style: {
              width: 100 * Kr + "%"
            }
          })
        })]
      })
    }

    function VS(rr) {
      var Lr;
      let {
        state: tr,
        urgent: sr,
        daysLeft: Kr,
        totalDays: br,
        recipientHasSuperRank: Sr,
        busy: Rr,
        highlight: Nr,
        onOpen: qr,
        onAct: Br,
        onNeedRecipient: ar,
        onLogin: er,
        wearer: Zr,
        live: vr
      } = rr;
      const {
        t: wr
      } = (0, kr.z)(), xr = Date.now(), gr = (0, Xr.t)(xr), cr = "hyper" === gr.look, lr = cr ? void 0 : IS, fr = (0, ES.m)(tr), ur = (0, Xr.x)(xr), {
        days: Hr
      } = ur.product, Er = wr("store:recipientHasSuperRank", {
        giftDays: Hr
      }), Yr = null === (Lr = gL("subscribed" === tr)) || void 0 === Lr ? void 0 : Lr.text, Fr = cr && !fr && "subscribed" !== tr && "pending" !== tr && (0, Qr.subscriptionsSold)() && !(0, jr.isMobileApp)(), [ir, nr] = (0, pr.useState)(!0);
      return (0, yr.jsxs)("div", {
        className: Cr()("StoreTile StoreSuperRankTile", {
          StoreTileGift: fr,
          StoreSuperRankTileUrgent: "recharge" === tr && sr,
          StoreSuperRankTileWithChip: Sr,
          StoreSuperRankTileGiftReady: "gift" === tr,
          StoreHyperRankTile: cr
        }),
        ...(0, ES.j)(wr(gr.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: lr,
        onFocus: lr,
        onClick: qr,
        children: [cr && (0, yr.jsx)(WS, {
          className: "StoreHyperRankTileStage",
          wearer: Zr,
          active: vr
        }), !cr && (0, yr.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${gr.artUrl})`
          }
        }), fr && (0, yr.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, yr.jsxs)("div", {
          className: "StoreTileContent",
          children: [Sr && (0, yr.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: Er,
            children: Er
          }), (0, yr.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, yr.jsx)(Xr.e, {
              tierId: (0, Mr.k)(xr).id
            })
          }), fr && (0, yr.jsx)("div", {
            className: "StoreTilePitch",
            children: wr("store:giftPitch", {
              days: Hr
            })
          }), "recharge" === tr && (0, yr.jsx)(QS, {
            daysLeft: Kr,
            totalDays: br,
            urgent: sr
          }), Yr && (0, yr.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, yr.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: Yr
            })
          }), cr && (0, yr.jsx)(OS.g, {}), !cr && (0, yr.jsx)(mS, {}), (0, yr.jsxs)("div", {
            className: "StoreTileActions",
            children: [Fr && (0, yr.jsx)(hS.d, {
              onOfferedChange: nr
            }), (0, YS.i)(ur.product.tierId, xr) && (0, yr.jsx)(ES.h, {
              state: tr,
              item: "superRank",
              price: ur.price,
              busy: Rr,
              highlight: Nr,
              secondary: Fr && ir,
              onAct: Br,
              onNeedRecipient: ar,
              onLogin: er
            }), "needsRecipient" === tr && (0, yr.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: wr("store:pickRecipientFirst")
            }), "recharge" === tr && sr && (0, yr.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === Kr ? wr("store:endsInOneDay") : wr("store:endsInDays", {
                days: Kr
              })
            })]
          })]
        })]
      })
    }
    var zS = tr(1771),
      US = tr(1690),
      rR = tr(5281),
      LR = tr(5159);

    function tR() {
      return (0, yr.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var pR = tr(1580),
      sR = tr(1781),
      KR = tr(36010);

    function CR(rr) {
      let {
        character: Lr,
        drawn: tr,
        onDrawn: sr
      } = rr;
      const Kr = (0, pr.useRef)(null),
        br = (0, KR.g)(Lr);
      return (0, yr.jsx)("div", {
        className: Cr()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: tr
        }),
        children: (0, yr.jsx)(pr.Suspense, {
          fallback: null,
          children: (0, yr.jsx)(TS.b, {
            ref: Kr,
            framing: "store",
            turntableFromYaw: tr ? br.yaw : null,
            onReady: () => {
              var rr, tr;
              null === (rr = Kr.current) || void 0 === rr || rr.setOrbit(br), null === (tr = Kr.current) || void 0 === tr || tr.setAllCosmetics(sR.b[Lr].cosmetics)
            },
            onDrawn: sr
          })
        })
      })
    }
    var bR = tr(4630),
      kR = tr(4586),
      SR = tr(4590);
    const RR = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic"
      },
      NR = new Set(["seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function yR(rr) {
      var Lr;
      let {
        tile: tr,
        design: sr,
        seasonPass: Kr,
        canGoLive: Sr,
        live: Rr,
        busy: Nr,
        highlight: qr,
        onLiveStart: Br,
        onLiveEnd: ar,
        onOpen: er,
        onAct: Zr,
        onNeedRecipient: vr,
        onLogin: wr
      } = rr;
      const {
        t: xr
      } = (0, kr.z)(), {
        pack: jr,
        state: gr
      } = tr, cr = Uk.b[jr], lr = (0, Uk.c)(jr), fr = (0, xS.l)(jr), ur = bS.j[fr], Hr = NR.has(fr), {
        tier: Er
      } = cr, Yr = (0, SR.i)(jr), Fr = "legendary" === Er || "mythic" === Er, ir = (0, pr.useRef)(null);
      (0, pR.b)(ir, "epic" === Er || Fr || Hr);
      const [nr, Dr] = (0, pr.useState)(!1);
      return !Rr && nr && Dr(!1), (0, yr.jsxs)("div", {
        ref: ir,
        className: Cr()("StoreCharacterCard", `StoreCharacterCard${sr}`, RR[Er], {
          StoreCharacterCardOwned: "owned" === gr || "recipientOwns" === gr,
          StoreCharacterCardGift: (0, ES.m)(gr),
          StoreCharacterCardItem: void 0 === lr
        }),
        onPointerMove: rr => {
          "mouse" !== rr.pointerType || 0 === rr.movementX && 0 === rr.movementY || !Sr || Rr || void 0 === lr || Br()
        },
        onPointerLeave: ar,
        children: [(0, yr.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: ur && (0, yr.jsx)(ur, {
            simple: !0
          })
        }), Fr && (0, yr.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, yr.jsxs)(Wr.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, zS.d)({
            kind: "pack",
            pack: jr
          }, Date.now()),
          "data-store-item": jr,
          onClick: rr => {
            (0, US.b)(rr) && (rr.preventDefault(), er())
          },
          children: [(0, yr.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, yr.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, yr.jsx)("div", {
              className: Cr()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: nr
              }),
              style: {
                backgroundImage: `url(${(0,xS.s)(jr)})`
              }
            }), Rr && void 0 !== lr && (0, yr.jsx)(CR, {
              character: lr,
              drawn: nr,
              onDrawn: () => {
                Dr(!0)
              }
            })]
          }), (0, yr.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (Lr = cr.displayName) && void 0 !== Lr ? Lr : jr
          }), (0, yr.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, yr.jsx)(bR.e, {
              tier: Er
            }), Yr && (0, yr.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, yr.jsx)(br.d, {
                name: "film"
              }), xr("packPerks:badgeAnimated")]
            }), null !== Kr && (0, rR.D)(Kr, jr) && (0, yr.jsx)("span", {
              className: "StoreTierLabel StoreCharacterInSeasonPass",
              children: xr("store:inBlockPass", {
                emoji: Kr.emoji
              })
            })]
          })]
        }), (0, yr.jsx)("div", {
          className: "StoreCharacterScrim"
        }), Hr && (0, yr.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, yr.jsx)(tR, {})
        }), (0, yr.jsx)(kR.c, {
          pack: jr,
          iconOnly: !0,
          className: Cr()({
            PackAnimatedBadgeBelowOwned: "owned" === gr
          })
        }), "owned" === gr && (0, yr.jsx)("span", {
          className: "StoreCharacterOwned",
          title: xr("general:owned"),
          "aria-label": xr("general:owned"),
          children: (0, yr.jsx)(br.d, {
            name: "check"
          })
        }), (0, yr.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, yr.jsx)(ES.h, {
            state: gr,
            item: jr,
            price: (0, rS.i)(jr),
            busy: Nr,
            highlight: qr,
            onAct: Zr,
            onNeedRecipient: vr,
            onLogin: wr
          })
        })]
      })
    }

    function qR(rr) {
      let {
        tiles: Lr,
        busy: tr,
        highlightItem: sr,
        onOpen: Kr,
        onAct: Cr,
        onNeedRecipient: br,
        onLogin: kr,
        livePack: Sr,
        setLivePack: Rr
      } = rr;
      const Nr = (0, LR.w)("storeCharacterCardFoil"),
        qr = (0, LR.w)("storeCharacterCardSpotlight"),
        Br = Nr ? "Foil" : qr ? "Spotlight" : "Showcase",
        [ar] = (0, pr.useState)(vS.h),
        er = (0, tC.d)(Date.now());
      return (0, yr.jsx)("div", {
        className: "StoreCharacterGrid",
        children: Lr.map((rr => (0, yr.jsx)(yR, {
          tile: rr,
          design: Br,
          seasonPass: er,
          canGoLive: !ar,
          live: Sr === rr.pack,
          busy: tr,
          highlight: sr === rr.pack,
          onLiveStart: () => {
            Rr(rr.pack)
          },
          onLiveEnd: () => {
            Rr((Lr => Lr === rr.pack ? null : Lr))
          },
          onOpen: () => {
            Kr(rr.pack)
          },
          onAct: () => {
            Cr(rr.pack)
          },
          onNeedRecipient: br,
          onLogin: () => {
            kr(rr.pack)
          }
        }, rr.pack)))
      })
    }
    var BR = tr(36024);

    function aR(rr) {
      let {
        title: Lr
      } = rr;
      return (0, yr.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, yr.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: Lr
        })
      })
    }

    function eR(rr) {
      let {
        mountAtOnce: Lr,
        children: tr
      } = rr;
      const sr = (0, pr.useRef)(null),
        [Kr, Cr] = (0, pr.useState)(Lr),
        br = (0, BR.d)();
      return (0, pr.useLayoutEffect)((() => {
        const rr = sr.current;
        rr && rr.getBoundingClientRect().top < rr.parentElement.getBoundingClientRect().bottom && Cr(!0)
      }), []), Kr || br ? (0, yr.jsx)(yr.Fragment, {
        children: tr
      }) : (0, yr.jsx)("div", {
        ref: sr
      })
    }

    function ZR(rr) {
      let {
        layout: Lr,
        mountAtOnce: tr,
        bundleGift: sr,
        superRankTotalDays: Kr,
        busy: Cr,
        highlightItem: br,
        onOpen: Sr,
        onAct: Rr,
        onNeedRecipient: Nr,
        onLogin: qr,
        dailyDropTile: Br,
        dealBanner: ar,
        rankWearer: er
      } = rr;
      const {
        t: Zr
      } = (0, kr.z)(), vr = Lr.packs.filter((rr => void 0 === (0, Uk.c)(rr.pack) && !(0, Uk.h)(rr.pack))), wr = Lr.packs.filter((rr => void 0 !== (0, Uk.c)(rr.pack))), xr = Lr.packs.filter((rr => (0, Uk.h)(rr.pack))), [jr, gr] = (0, pr.useState)(null), cr = null === jr;
      return (0, yr.jsxs)(yr.Fragment, {
        children: [(0, yr.jsx)(ZL.e, {
          className: "StoreSuperGems",
          gift: sr,
          highlightSku: br,
          leadingTile: Br,
          afterLeadingTile: ar
        }), null !== Lr.superRank && (0, yr.jsxs)(yr.Fragment, {
          children: [(0, yr.jsx)(aR, {
            title: Zr("store:rank")
          }), (0, yr.jsx)(VS, {
            state: Lr.superRank.state,
            urgent: Lr.superRank.urgent,
            daysLeft: Lr.superRankDaysLeft,
            totalDays: Kr,
            recipientHasSuperRank: Lr.recipientHasSuperRank,
            wearer: er,
            live: cr,
            busy: Cr,
            highlight: "superRank" === br,
            onOpen: () => {
              Sr("superRank")
            },
            onAct: () => {
              Rr("superRank")
            },
            onNeedRecipient: Nr,
            onLogin: () => {
              qr("superRank")
            }
          })]
        }), (0, yr.jsxs)(eR, {
          mountAtOnce: tr,
          children: [(0, yr.jsx)(aR, {
            title: Zr("store:bundles")
          }), (0, yr.jsx)("div", {
            className: "StorePackGrid",
            children: vr.map((rr => (0, yr.jsx)(ES.c, {
              pack: rr.pack,
              state: rr.state,
              busy: Cr,
              onOpen: () => {
                Sr(rr.pack)
              },
              onAct: () => {
                Rr(rr.pack)
              },
              onNeedRecipient: Nr,
              onLogin: () => {
                qr(rr.pack)
              }
            }, rr.pack)))
          }), (0, yr.jsxs)(eR, {
            mountAtOnce: tr,
            children: [(0, yr.jsx)(aR, {
              title: Zr("store:characters")
            }), (0, yr.jsx)(qR, {
              tiles: wr,
              busy: Cr,
              highlightItem: br,
              onOpen: Sr,
              onAct: Rr,
              onNeedRecipient: Nr,
              onLogin: qr,
              livePack: jr,
              setLivePack: gr
            }), xr.length > 0 && (0, yr.jsxs)(yr.Fragment, {
              children: [(0, yr.jsx)(aR, {
                title: Zr("store:premiumItems")
              }), (0, yr.jsx)(qR, {
                tiles: xr,
                busy: Cr,
                highlightItem: br,
                onOpen: Sr,
                onAct: Rr,
                onNeedRecipient: Nr,
                onLogin: qr,
                livePack: jr,
                setLivePack: gr
              })]
            })]
          })]
        })]
      })
    }

    function vR(rr) {
      let {
        giftName: Lr,
        onChooseRecipient: tr
      } = rr;
      const {
        t: pr
      } = (0, kr.z)();
      return Lr ? (0, yr.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: pr("store:giftFor", {
          name: Lr
        }),
        children: [RS.b, " ", pr("store:giftFor", {
          name: Lr
        })]
      }) : (0, yr.jsxs)("div", {
        ...(0, Rr.P)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: tr,
        children: [RS.b, " ", pr("store:chooseRecipient")]
      })
    }

    function wR(rr) {
      return (0, Mr.c)(Date.now()) ? (0, yr.jsx)(jR, {
        ...rr
      }) : (0, yr.jsx)(xR, {
        ...rr
      })
    }

    function xR(rr) {
      let {
        state: Lr,
        wearer: tr,
        mode: pr,
        giftName: sr,
        busy: Kr,
        highlight: Cr,
        purchaseError: br,
        onBack: Sr,
        onChooseRecipient: Rr,
        onAct: Nr,
        onLogin: qr
      } = rr;
      const {
        t: Br
      } = (0, kr.z)(), ar = gL("gift" !== pr);
      return (0, yr.jsx)(MS, {
        tierId: Ir.r.id,
        wearer: tr,
        onBack: Sr,
        recipient: "gift" === pr && (0, yr.jsx)(vR, {
          giftName: sr,
          onChooseRecipient: Rr
        }),
        cta: (0, yr.jsx)(ES.h, {
          state: Lr,
          item: "superRank",
          price: (0, Xr.x)(Date.now()).price,
          busy: Kr,
          highlight: Cr,
          onAct: Nr,
          onNeedRecipient: Rr,
          onLogin: qr
        }),
        afterCta: (0, yr.jsxs)(yr.Fragment, {
          children: [ar && (0, yr.jsx)("span", {
            className: "StoreTileNote",
            children: ar.text
          }), (null === ar || void 0 === ar ? void 0 : ar.manageUrl) && (0, yr.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: ar.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            children: Br("payments:manageSubscription")
          }), br && (0, yr.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: Br(br)
          })]
        })
      })
    }

    function jR(rr) {
      let {
        state: Lr,
        daysLeft: tr,
        wearer: sr,
        mode: Kr,
        giftName: Cr,
        busy: br,
        highlight: Sr,
        purchaseError: Rr,
        onBack: Nr,
        onChooseRecipient: qr,
        onAct: Br,
        onLogin: ar
      } = rr;
      const {
        t: er
      } = (0, kr.z)(), Zr = Date.now(), vr = "gift" !== Kr, wr = vr && "subscribed" === Lr, xr = vr && !wr && "pending" !== Lr && (0, Qr.subscriptionsSold)(), [jr, gr] = (0, pr.useState)(!0);
      return (0, yr.jsx)(MS, {
        tierId: Ir.f.id,
        wearer: sr,
        onBack: Nr,
        recipient: !vr && (0, yr.jsx)(vR, {
          giftName: Cr,
          onChooseRecipient: qr
        }),
        cta: (0, yr.jsxs)(yr.Fragment, {
          children: ["recharge" === Lr && tr > 0 && (0, yr.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: GS(er, tr)
          }), xr && (0, yr.jsx)(hS.d, {
            onOfferedChange: gr
          }), vr && (0, yr.jsx)(wL, {
            showing: !0
          }), !wr && (0, YS.i)(Ir.f.id, Zr) && (0, yr.jsx)(ES.h, {
            state: Lr,
            item: "superRank",
            price: (0, Xr.x)(Zr).price,
            busy: br,
            highlight: Sr,
            secondary: xr && jr,
            onAct: Br,
            onNeedRecipient: qr,
            onLogin: ar
          })]
        }),
        afterCta: Rr && (0, yr.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: er(Rr)
        })
      })
    }
    var gR = tr(3851);

    function cR(rr) {
      let {
        state: Lr,
        view: tr,
        claiming: sr,
        onOpen: Kr
      } = rr;
      const {
        t: br
      } = (0, kr.z)(), Nr = (0, pr.useRef)(null), qr = "ready" === tr.kind;
      return (0, pR.b)(Nr, qr), (0, yr.jsxs)("div", {
        ref: Nr,
        className: Cr()("DailyDropTile", {
          DailyDropTileReady: qr
        }),
        children: [qr && (0, yr.jsx)(Sr.d, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, yr.jsx)("div", {
          className: "DailyDropTileTitle",
          children: br("dailyDrop:name")
        }), (0, yr.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, yr.jsx)(gR.e, {
            className: "DailyDropTileBlock"
          }), (0, yr.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, yr.jsx)("span", {
              children: br("dailyDrop:basicItems")
            }), " ", (0, yr.jsx)("span", {
              children: br("dailyDrop:collected", {
                count: Lr.collected.length,
                total: Lr.total
              })
            })]
          })]
        }), "ready" === tr.kind && (0, yr.jsx)(Rr.j, {
          className: "DailyDropTileOpen",
          onClick: Kr,
          loading: sr,
          children: br("dailyDrop:open")
        }), "waiting" === tr.kind && (0, yr.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: br("dailyDrop:nextIn", {
            count: tr.hours
          })
        })]
      })
    }
    var lR = tr(3299);
    const fR = Math.PI / 180;

    function uR(rr) {
      return rr / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function HR(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const pr = (rr / (2 * Math.PI / tr) % tr + tr) % tr;
      let sr = null,
        Kr = 1 / 0;
      for (let Cr = 0; Cr < tr; Cr++) {
        if (!Lr[Cr]) continue;
        const rr = Math.abs(Cr - pr),
          br = Math.min(rr, tr - rr);
        br < Kr && (sr = Cr, Kr = br)
      }
      return sr
    }

    function ER(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const pr = HR(rr, Lr, tr);
      if (null === pr) return rr;
      const sr = uR(pr, tr) - rr;
      return rr + sr - 2 * Math.PI * Math.round(sr / (2 * Math.PI))
    }
    const YR = 32;

    function FR(rr) {
      if (0 === rr.width || 0 === rr.height) return !0;
      const Lr = document.createElement("canvas");
      Lr.width = YR, Lr.height = YR;
      const tr = Lr.getContext("2d", {
        willReadFrequently: !0
      });
      if (!tr) return !0;
      tr.drawImage(rr, 0, 0, YR, YR);
      const {
        data: pr
      } = tr.getImageData(0, 0, YR, YR);
      for (let sr = 3; sr < pr.length; sr += 4)
        if (pr[sr] > 0) return !1;
      return !0
    }

    function iR(rr) {
      rr.width = 0, rr.height = 0
    }

    function nR() {
      return "hidden" === document.visibilityState
    }
    async function DR(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (nR() ? new Promise((rr => {
          const Lr = () => {
            nR() || (document.removeEventListener("visibilitychange", Lr), rr())
          };
          document.addEventListener("visibilitychange", Lr)
        })) : Promise.resolve());
        const tr = Math.min(Lr(), 1e3);
        if (tr <= 0) return null;
        const pr = await rr.captureFrame(tr);
        if (null !== pr || !nR()) return null !== pr && FR(pr) ? (iR(pr), null) : pr
      }
    }
    async function TR(rr, Lr) {
      const tr = performance.now();
      let pr = 0,
        sr = nR() ? tr : null;
      const Kr = () => {
          nR() ? sr ??= performance.now() : null !== sr && (pr += performance.now() - sr, sr = null)
        },
        Cr = () => {
          const rr = performance.now();
          return 3e3 - (rr - tr - pr - (null === sr ? 0 : rr - sr))
        };
      document.addEventListener("visibilitychange", Kr);
      try {
        let tr = await DR(rr);
        for (; null === tr && Lr() && Cr() > 0;) tr = await DR(rr, Cr);
        return tr
      } finally {
        document.removeEventListener("visibilitychange", Kr)
      }
    }

    function JR(rr) {
      let {
        cosmetics: Lr
      } = rr;
      return (0, yr.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, yr.jsx)(gS.d, {
          cosmetics: Lr
        })
      })
    }

    function WR(rr) {
      let {
        worn: Lr,
        XK: tr,
        MK: sr,
        prompting: Kr,
        className: Sr
      } = rr;
      const {
        t: Rr
      } = (0, kr.z)(), Nr = (0, pr.useRef)(null), [qr, Br] = (0, pr.useState)(null), [ar, er] = (0, pr.useState)(!1), [Zr, vr] = (0, pr.useState)(!1), wr = (0, pr.useRef)([]), xr = (0, pr.useRef)(null), jr = (0, pr.useRef)(0), gr = (0, pr.useRef)(null), cr = (0, pr.useRef)(!0), lr = (0, pr.useCallback)((() => {
        const rr = xr.current,
          Lr = wr.current,
          tr = HR(jr.current, Lr),
          pr = null === tr ? null : Lr[tr],
          sr = null === rr || void 0 === rr ? void 0 : rr.getContext("2d");
        rr && pr && sr && (rr.width === pr.width && rr.height === pr.height || (rr.width = pr.width, rr.height = pr.height), sr.clearRect(0, 0, rr.width, rr.height), sr.drawImage(pr, 0, 0))
      }), []);
      async function fr(rr, Lr) {
        const tr = performance.now(),
          pr = () => Nr.current === rr;
        let sr = 0;
        for (const Kr of function() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const Lr = [],
              tr = new Set;
            for (let pr = rr / 2; pr >= 1 && Number.isInteger(pr); pr /= 2)
              for (let sr = 0; sr < rr; sr += pr) tr.has(sr) || (tr.add(sr), Lr.push(sr));
            for (let pr = 0; pr < rr; pr++) tr.has(pr) || Lr.push(pr);
            return Lr
          }()) {
          if (!pr()) break;
          rr.turnCamera(uR(Kr));
          const tr = 0 === Kr ? await TR(Lr, pr) : await DR(Lr);
          if (!pr()) {
            null !== tr && iR(tr);
            break
          }
          if (null !== tr) wr.current[Kr] = tr, sr++, 0 === Kr && Br("stills");
          else if (0 === Kr) break
        }
        sr > 0 && console.info(`Lucky Skin Block's Before: ${sr} stills in ${Math.round(performance.now()-tr)} ms`)
      }

      function Hr(rr) {
        var Lr, tr;
        (null === (Lr = gr.current) || void 0 === Lr ? void 0 : Lr.pointerId) === rr.pointerId && (gr.current = null, cr.current || (jr.current = ER(jr.current, wr.current), lr(), null === (tr = Nr.current) || void 0 === tr || tr.turnCamera(jr.current)))
      }(0, pr.useEffect)((() => {
        "stills" === qr && lr()
      }), [qr, lr]), (0, pr.useEffect)((() => () => {
        for (const rr of wr.current) rr && iR(rr);
        wr.current = []
      }), []);
      const Er = Kr && !Zr,
        Yr = Er ? {
          onPointerDown: rr => {
            null === gr.current && (rr.currentTarget.setPointerCapture(rr.pointerId), gr.current = {
              pointerId: rr.pointerId,
              startX: rr.clientX,
              startTurn: jr.current
            })
          },
          onPointerMove: rr => {
            const Lr = gr.current;
            var tr;
            null !== Lr && Lr.pointerId === rr.pointerId && (jr.current = Lr.startTurn - (rr.clientX - Lr.startX) * fR, lr(), cr.current || null === (tr = Nr.current) || void 0 === tr || tr.turnCamera(jr.current))
          },
          onPointerUp: Hr,
          onPointerCancel: Hr
        } : {};
      return (0, yr.jsxs)("div", {
        className: Cr()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: Er
        }, Sr),
        children: [(0, yr.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, yr.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            ...Yr,
            children: ["stills" === qr && (0, yr.jsx)("canvas", {
              ref: xr,
              className: "DailyDropRevealBeforeStill"
            }), "head" === qr && (0, yr.jsx)(JR, {
              cosmetics: Lr
            }), null === qr && (0, yr.jsx)(ur.e, {})]
          }), (0, yr.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Rr("dailyDrop:before")
          })]
        }), (0, yr.jsx)(br.d, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, yr.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, yr.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            children: [(0, yr.jsx)("div", {
              className: Cr()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: ar
              }),
              children: (0, yr.jsx)(pr.Suspense, {
                fallback: null,
                children: (0, yr.jsx)(TS.b, {
                  onNoWebGl: () => {
                    Br("head"), vr(!0)
                  },
                  ref: Nr,
                  onReady: () => {
                    var rr, tr;
                    null === (rr = Nr.current) || void 0 === rr || rr.resetCamera(), null === (tr = Nr.current) || void 0 === tr || tr.setAllCosmetics(Lr)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const rr = Nr.current;
                        if (!rr) return;
                        const Lr = rr.getDevTools();
                        try {
                          Lr && await fr(rr, Lr)
                        } catch (Kr) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", Kr)
                        } finally {
                          cr.current = !1
                        }
                        if (Nr.current !== rr) return;
                        wr.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, wt.q)("daily_drop.before_head", "no_front_still"), Br("head")), null === gr.current && (jr.current = ER(jr.current, wr.current)), rr.turnCamera(jr.current), lr(), rr.updateCosmetic(tr, sr);
                        const pr = new Promise((rr => {
                          setTimeout(rr, 1e4)
                        }));
                        await Promise.race([rr.ensureReadyForCapture(tr), pr]).catch((rr => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", rr)
                        })), Nr.current === rr && er(!0)
                      }()
                    }))
                  }
                })
              })
            }), Zr && (XC.P.includes(tr) ? (0, yr.jsx)(JR, {
              cosmetics: {
                ...Lr,
                [tr]: sr
              }
            }) : (0, yr.jsx)("img", {
              className: "DailyDropRevealAfterPiece",
              src: `/textures/charSkins/previews/${(0,lR.j)(tr,sr).previewTex}.png`,
              alt: "",
              draggable: !1
            })), !ar && !Zr && (0, yr.jsx)(ur.e, {}), (0, yr.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...Yr
            })]
          }), (0, yr.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Rr("dailyDrop:after")
          })]
        })]
      })
    }
    const PR = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      oR = {
        opening: 900,
        shrinking: 700
      };

    function OR(rr) {
      let {
        drop: Lr,
        onClose: tr
      } = rr;
      const {
        t: sr
      } = (0, kr.z)(), {
        userContext: Kr
      } = (0, vr.b)(), {
        state: Sr,
        view: Nr
      } = (0, wt.w)(), [qr, Br] = (0, pr.useState)("closed"), [ar] = (0, pr.useState)((() => ({
        ...Kr.getPlayerCosmetics()
      }))), [er] = (0, pr.useState)((() => (0, wt.i)(Lr, ar))), [Zr, wr] = (0, pr.useState)(!1), [xr, jr] = (0, pr.useState)(!1), [gr] = (0, pr.useState)((() => null === Sr ? Promise.resolve(null) : lt(Sr))), [cr, lr] = (0, pr.useState)(null), fr = (0, et.d)(), {
        gameState: ur
      } = (0, Er.q)(["gameState"]);
      async function Hr() {
        const rr = await gr;
        fr.current && (null === rr ? (tr(), async function(rr) {
          let Lr = null;
          try {
            const tr = await ct();
            null === rr || rr.remindersOn || null !== gt.h.getItem(tr) || (Lr = tr)
          } catch (pr) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", pr)
          }
          if (null === Lr) return void await (0, xt.k)("dailyDrop");
          const tr = Lr;
          await (0, xt.k)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              gt.h.setItem(tr, !0), ut(null)
            }
          })
        }(Sr)) : ((0, xt.f)(), lr(rr), Br("remind")))
      }

      function Yr(rr) {
        null !== cr && function(rr, Lr) {
          gt.h.setItem(rr.askedKey, !0), (0, Bt.o)(), (0, wt.q)("daily_drop.remind", Lr ? "yes" : "no"), Lr && ut(rr.requester)
        }(cr, rr), tr()
      }(0, pr.useEffect)((() => {
        (0, wt.q)("daily_drop.reveal_step", qr)
      }), [qr]), (0, pr.useEffect)((() => {
        const rr = oR[qr];
        if (void 0 === rr) return;
        const Lr = setTimeout((() => {
          Br(PR[qr])
        }), rr);
        return () => {
          clearTimeout(Lr)
        }
      }), [qr]);
      const Fr = sr(`dailyDrop:kind_${er.XK}`),
        ir = Sr && sr("dailyDrop:collected", {
          count: Sr.collected.length,
          total: Sr.total
        }),
        nr = "revealed" === qr || "shrinking" === qr,
        Dr = "equip" !== qr && "remind" !== qr;
      return (0, yr.jsx)(qC.d, {
        className: "DailyDropRevealScreen",
        close: "remind" === qr ? () => {
          Yr(!1)
        } : tr,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, yr.jsxs)("div", {
          className: Cr()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === qr,
            DailyDropRevealShrinking: "shrinking" === qr,
            DailyDropRevealFiguresShown: "shrinking" === qr || "equip" === qr || "remind" === qr
          }),
          children: [(0, yr.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, yr.jsx)(WR, {
              className: "DailyDropRevealStageFigures",
              worn: ar,
              XK: er.XK,
              MK: er.MK,
              prompting: !Dr
            }), ("closed" === qr || "opening" === qr) && (0, yr.jsx)(gR.e, {
              className: "DailyDropRevealBlock",
              open: "opening" === qr
            }), nr && (0, yr.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, yr.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,lR.j)(er.XK,er.MK).previewTex}.png`,
                alt: Fr,
                draggable: !1
              })
            })]
          }), Dr && (0, yr.jsxs)(yr.Fragment, {
            children: [(0, yr.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, yr.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: nr ? Fr : sr("dailyDrop:name")
              }), "closed" === qr && (0, yr.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: sr("dailyDrop:tapToOpen")
              }), "revealed" === qr && (0, yr.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: sr("dailyDrop:tapToContinue")
              })]
            }), (0, yr.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": sr("closed" === qr ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                Br(PR[qr])
              }
            })]
          }), "equip" === qr && (0, yr.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, yr.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Fr
            }), (0, yr.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: sr("dailyDrop:equipQuestion")
            }), (0, yr.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, yr.jsx)(Rr.d, {
                className: "DailyDropRevealButton",
                disabled: Zr,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, wt.q)("daily_drop.not_now", Lr), Hr()
                },
                children: sr("dailyDrop:notNow")
              }), (0, yr.jsx)(Rr.d, {
                className: "DailyDropRevealButton",
                loading: Zr,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, wt.q)("daily_drop.equip", Lr), wr(!0), jr(!1);
                    try {
                      await (0, wt.h)(Kr, er.XK, er.MK)
                    } catch (rr) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", rr), wr(!1), void jr(!0)
                    }
                    await Hr()
                  }()
                },
                children: sr("dailyDrop:equip")
              })]
            }), xr && (0, yr.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: sr("dailyDrop:equipFailed")
            }), !(0, Er.g)(ur) && (0, yr.jsxs)("button", {
              type: "button",
              className: "DailyDropRevealCustomise",
              disabled: Zr,
              onClick: () => {
                var rr;
                (0, wt.q)("daily_drop.customise", Lr), rr = er.XK, ot.l.qN(CC, rr), Er.d.set({
                  openEverythingMenuName: OL.o.CUSTOMISATION
                }), tr()
              },
              children: [sr("dailyDrop:customise"), " ", (0, yr.jsx)(br.d, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), ir && (0, yr.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [ir, "waiting" === (null === Nr || void 0 === Nr ? void 0 : Nr.kind) && ` \xb7 ${sr("dailyDrop:nextInInline",{count:Nr.hours})}`]
            })]
          }), "remind" === qr && (0, yr.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, yr.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: sr("dailyDrop:remindTitle")
            }), (0, yr.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: sr("dailyDrop:remindSubtitle")
            }), (0, yr.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, yr.jsx)(Rr.d, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  Yr(!1)
                },
                children: sr("dailyDrop:remindNo")
              }), (0, yr.jsx)(Rr.j, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  Yr(!0)
                },
                children: sr("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function AR(rr, Lr) {
      const {
        t: tr
      } = (0, kr.z)(), sr = function(rr, Lr) {
        const {
          state: tr,
          view: sr
        } = (0, wt.w)(), [Kr, Cr] = (0, pr.useState)(!1), [br, kr] = (0, pr.useState)(!1), [Sr, Rr] = (0, pr.useState)(null), Nr = (0, pr.useRef)(null), yr = (0, pr.useRef)(!1), qr = Lr && "ready" === (null === sr || void 0 === sr ? void 0 : sr.kind);
        (0, pr.useEffect)((() => {
          rr ? qr && !yr.current && (yr.current = !0, (0, wt.q)("daily_drop.shown", "tile")) : yr.current = !1
        }), [rr, qr]), (0, pr.useEffect)((() => {
          rr || (Zr(), kr(!1))
        }), [rr]);
        const Br = rr && null === Sr && !(0, wt.p)(sr);
        (0, pr.useEffect)((() => {
          Br && Er.d.set({
            openEverythingMenuName: OL.o.CUSTOMISATION
          })
        }), [Br]);
        const ar = (0, pr.useRef)(!1),
          er = (0, pr.useRef)(rr);

        function Zr() {
          null !== Nr.current && (Nr.current = null, Rr(null))
        }
        return er.current = rr, {
          state: tr,
          view: sr,
          claiming: Kr,
          claimFailed: br,
          reveal: Sr,
          open: async function() {
            if (!ar.current) {
              ar.current = !0, Cr(!0), kr(!1);
              try {
                const {
                  state: rr,
                  drop: Lr
                } = await (0, wt.e)();
                if (null === rr || null === Lr) return;
                if (!er.current) return;
                (0, wt.q)("daily_drop.open", Lr), Nr.current = {
                  state: rr,
                  drop: Lr
                }, Rr(Nr.current)
              } catch (rr) {
                console.error("Failed to claim the Lucky Skin Block", rr), er.current && kr(!0)
              } finally {
                ar.current = !1, Cr(!1)
              }
            }
          },
          closeReveal: Zr
        }
      }(rr, Lr);
      return {
        shown: (0, wt.p)(sr.view) || null !== sr.reveal,
        tile: sr.state && sr.view && (0, yr.jsx)(cR, {
          state: sr.state,
          view: sr.view,
          claiming: sr.claiming,
          onOpen: sr.open
        }),
        claimFailed: sr.claimFailed && (0, yr.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: tr("dailyDrop:claimFailed")
        }),
        reveal: sr.reveal && (0, yr.jsx)(OR, {
          drop: sr.reveal.drop,
          onClose: sr.closeReveal
        })
      }
    }

    function dR(rr) {
      let {
        show: Lr
      } = rr;
      const tr = AR(Lr, Lr);
      return (0, xL.F)(Lr && tr.shown, (0, xL.H)(), (rr => {
        (0, wt.q)("daily_drop.store_only_open", rr)
      })), Lr && tr.shown ? (0, yr.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [tr.claimFailed, tr.tile && (0, yr.jsx)("div", {
          className: "StoreDailyDropOnlyTile",
          children: tr.tile
        }), tr.reveal]
      }) : null
    }
    var IR = tr(3867),
      XR = tr(4530),
      MR = tr(36027),
      hR = tr(36037);

    function mR(rr) {
      let {
        view: Lr,
        highlight: tr,
        scrollSignal: sr,
        onScrolledIntoView: Kr
      } = rr;
      const {
        t: Cr
      } = (0, kr.z)(), {
        purchaseUnderWay: br,
        notice: Sr,
        needsLogin: Rr,
        buyPack: Nr
      } = (0, hR.g)("banner");
      (0, IR.Q)(Lr.arm, "banner");
      const qr = (0, pr.useRef)(null);
      return (0, pr.useEffect)((() => {
        var rr;
        sr > 0 && (null === (rr = qr.current) || void 0 === rr || rr.scrollIntoView({
          block: "nearest"
        }), Kr())
      }), [sr]), (0, yr.jsxs)("div", {
        ref: qr,
        className: "NewPlayerDealBanner",
        children: [(0, yr.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, yr.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: Cr("newPlayerDeal:title")
          }), (0, yr.jsx)(MR.b, {
            endsAt: Lr.endsAt
          })]
        }), (0, yr.jsx)(MR.c, {
          view: Lr,
          needsLogin: Rr,
          busy: br,
          highlight: tr,
          onBuy: rr => {
            Nr(Lr, rr)
          }
        }), (0, yr.jsx)(XR.e, {
          notice: Sr,
          className: "SmallTextBold NewPlayerDealNotice"
        })]
      })
    }
    tr(36035);
    var GR = tr(3592),
      QR = tr(3873);

    function VR(rr) {
      let {
        wallet: Lr,
        close: tr
      } = rr;
      const {
        t: pr
      } = (0, kr.z)();
      return (0, yr.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, yr.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, yr.jsx)("span", {
            children: pr("newPlayerDeal:giftable")
          }), (0, yr.jsx)(GR.b, {
            amount: (0, sS.d)(Lr)
          }), (0, yr.jsx)("span", {
            children: pr("newPlayerDeal:ungiftable")
          }), (0, yr.jsx)(GR.b, {
            amount: Lr.ungiftable
          })]
        }), (0, yr.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: pr("newPlayerDeal:ungiftableWhy")
        }), (0, yr.jsx)(Rr.j, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: tr,
          children: pr("general:ok")
        })]
      })
    }

    function zR(rr) {
      eL.NotificationProvider.showCustomPopup({
        body: Lr => (0, yr.jsx)(VR, {
          wallet: rr,
          close: Lr
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const UR = {
      kind: "board"
    };
    let rN = !1;

    function LN(rr) {
      return "found" === rr.status || "error" === rr.status && "store:giftRecipientLookupFailed" === rr.error ? rr.name : null
    }(0, xL.v)(NL.prefetchBillingOfferings);
    const tN = (0, pr.memo)((function(rr) {
      var Lr;
      let {
        show: sr
      } = rr;
      const {
        t: Kr
      } = (0, kr.z)(), {
        userContext: br
      } = (0, vr.b)(), Sr = (0, Qr.usePurchasesAllowed)(), Rr = br !== nr.NULL_USER_CONTEXT, Nr = BS(br, sr), [qr, Br] = (0, xr.d)(), {
        page: ar,
        urlMode: er,
        goTo: Zr
      } = (0, aS.f)(), wr = function(rr) {
        return "superRank" === rr.kind ? "superRank" : "pack" === rr.kind ? rr.pack : null
      }(ar), {
        openEverythingMenuName: jr,
        gameState: gr
      } = (0, Er.q)(["openEverythingMenuName", "gameState"]), cr = null !== jr, lr = "landingPage" === gr;
      ! function(rr, Lr) {
        const [sr] = (0, pr.useState)(vS.h), [Kr, Cr] = (0, pr.useState)(!1);
        sr && Lr && !Kr && Cr(!0);
        const br = (0, bs.v)(),
          kr = sr && Kr && rr && !br;
        (0, pr.useEffect)((() => {
          if (!kr) return;
          let rr = null,
            Lr = null,
            pr = null;
          const sr = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, rL.getBillingClient)().purchaseUnderWay,
            Kr = () => {
              var tr;
              null === (tr = pr) || void 0 === tr || tr(), pr = null, null !== rr && (clearTimeout(rr), rr = null), null !== Lr && (clearTimeout(Lr), Lr = null)
            },
            Cr = () => {
              (0, eS.r)(!1), (0, eS.n)(!1), Kr(), rr = setTimeout((() => {
                rr = null, pr = (0, ZS.b)((() => {
                  pr = null, sr() ? Cr() : ((0, eS.r)(!0), Lr = setTimeout((() => {
                    Lr = null, pr = (0, ZS.b)((() => {
                      pr = null, sr() ? Cr() : (0, eS.n)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => tr(5848))).then((rr => {
                    rr.startBackgroundGameSetup()
                  }), (rr => {
                    console.warn("Background game setup: its chunk failed to load", rr)
                  })))
                }))
              }), 2e3)
            };
          for (const tr of wS) window.addEventListener(tr, Cr, {
            capture: !0,
            passive: !0
          });
          return Cr(), () => {
            for (const rr of wS) window.removeEventListener(rr, Cr, {
              capture: !0
            });
            Kr(), (0, eS.r)(!1), (0, eS.n)(!1)
          }
        }), [kr])
      }(sr && cr && lr, "pack" === ar.kind), (0, Gr.i)(sr), (0, pr.useEffect)((() => {
        cr && (0, NL.prefetchBillingOfferings)()
      }), [cr]), (0, pr.useEffect)((() => {
        cr && !sr && lr && (0, xS.w)()
      }), [cr, sr, lr]);
      const [fr, ur] = (0, pr.useState)(0), [Hr, Yr] = (0, pr.useState)(null), [Fr, ir] = (0, pr.useState)(null), [Dr, Tr] = (0, pr.useState)(null), [Jr, Wr] = (0, pr.useState)(null), [Pr, or] = (0, pr.useState)(0), Or = (0, pr.useRef)(null), Ar = (0, pr.useRef)(null), dr = (0, pr.useRef)(null), Ir = (0, pr.useRef)(!1), Mr = (0, xL.H)(), hr = (0, pr.useRef)(0);

      function mr() {
        ur((rr => rr + 1))
      }(0, pr.useEffect)((() => {
        if (sr) {
          if (rN = !0, (0, xL.l)(), Mr && Mr.seq !== hr.current) {
            var rr;
            hr.current = Mr.seq, "loginResume" !== Mr.source && (0, xL.B)();
            const Lr = (0, xL.d)(Mr);
            er || Zr(Lr), Wr(null !== (rr = Mr.highlight) && void 0 !== rr ? rr : null);
            const tr = "newPlayerDeal" === Mr.source || "loginResume" === Mr.source && void 0 !== Mr.highlight && (0, IR.h)(br).includes(Mr.highlight);
            or((rr => tr ? rr + 1 : 0)), ir(null), "gift" === Mr.mode && Mr.giftRecipientName ? Nr.choose(Mr.giftRecipientName, "prefilled") : Nr.clear(), "gift" !== Mr.mode || Mr.giftRecipientName || mr()
          }
        } else or(0)
      }), [sr, Mr]), (0, xL.F)(sr, Mr, (rr => {
        (0, uL.reportAnalyticsClick)({
          id: "store.open",
          value: rr
        })
      }));
      const Vr = (0, IR.N)(),
        zr = null !== Jr && null === Vr && null === (0, IR.i)((0, IR.d)(br)) && (0, IR.h)(br).includes(Jr);
      (0, pr.useEffect)((() => {
        if (!Jr) return;
        const rr = setTimeout((() => {
          Wr(null)
        }), zr ? 15e3 : 4e3);
        return () => {
          clearTimeout(rr)
        }
      }), [Jr, zr]), (0, pr.useLayoutEffect)((() => {
        const rr = Or.current;
        if (!sr || !rr) return Ar.current = null, void(dr.current = null);
        var Lr;
        if (wr) Ar.current = wr, null === (Lr = rr.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === Lr || Lr.focus();
        else if (Ar.current) {
          const Lr = dr.current;
          null !== Lr && (rr.scrollTop = Lr);
          const tr = rr.querySelector(`[data-store-item="${Ar.current}"]`);
          if (tr) {
            const pr = tr.getBoundingClientRect(),
              sr = rr.getBoundingClientRect();
            tr.focus({
              preventScroll: null !== Lr && pr.bottom > sr.top && pr.top < sr.bottom
            })
          }
          Ar.current = null
        }
      }), [wr, sr]), (0, pr.useEffect)((() => {
        ir(null)
      }), [Nr.query]), (0, pr.useEffect)((() => {
        if (!Dr) return;
        const rr = setTimeout((() => {
          Tr(null)
        }), 8e3);
        return () => {
          clearTimeout(rr)
        }
      }), [Dr]);
      const Ur = br.superRankInfo,
        LL = br.isLoggedIn() || (0, Qr.guestsMayBuy)(),
        tL = br.getOwnedCosmeticPacks(),
        pL = (0, RS.p)(Nr.query),
        sL = (0, RS.f)({
          mode: pL,
          loggedIn: Rr ? LL : null,
          superRankInfo: Ur,
          soldTierId: (0, Xr.x)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: tL,
          packs: Uk.o,
          recipient: Nr.recipient
        });
      (0, pr.useEffect)((() => {
        if (!LL || !sr) return;
        const rr = (0, IR.h)(br),
          Lr = (0, xL.B)((Lr => !0 !== Lr.newPlayerDeal && !rr.includes(Lr.item))),
          tr = Lr && (0, RS.n)(Lr, Uk.o);
        Lr && tr && ((0, uL.reportAnalyticsClick)({
          id: "store.login_resume",
          value: Lr.item
        }), (0, xL.o)(tr))
      }), [LL, sr]);
      const KL = sr && "gift" === pL,
        CL = (0, pr.useRef)(KL);
      CL.current = KL;
      const bL = "none" !== Nr.recipient.status,
        kL = (0, pr.useRef)(!1);
      (0, pr.useEffect)((() => {
        KL ? bL && !kL.current && (kL.current = !0, async function(rr) {
          var Lr;
          if ("gift" === (null === (Lr = (0, QR.l)()) || void 0 === Lr ? void 0 : Lr.show)) return void zR(QR.e);
          const tr = await (0, sS.f)();
          null !== tr && tr.ungiftable > 0 && rr() && zR(tr)
        }((() => CL.current))) : kL.current = !1
      }), [KL, bL]);
      const SL = (0, RS.t)({
        superRankDaysLeft: sL.superRankDaysLeft,
        openedThisSession: rN || sr,
        seenNewItems: (0, xL.j)()
      });
      (0, pr.useEffect)((() => {
        (0, xL.x)(SL)
      }), [SL]);
      const RL = "self" === pL,
        yL = AR(sr, sr && RL && "board" === ar.kind);
      if (!sr || !Sr) return null;
      const qL = Br > qr && qr <= 700,
        BL = !qL && Br <= 420,
        aL = "gift" === pL ? LN(Nr.recipient) : null,
        eL = null !== Hr,
        ZL = "gift" === pL ? {
          name: aL,
          cosmetics: Nr.recipientCosmetics,
          gift: !0
        } : {
          name: Rr && br.getPlayerName() || null,
          cosmetics: br.getPlayerCosmetics(),
          gift: !1
        };

      function vL(rr) {
        (0, pS.c)(rr, "gift" === pL ? Nr.query.trim() : null)
      }

      function wL(rr, Lr) {
        (0, uL.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${Lr?"gift":"self"}:${rr}`
        }), Lr && (Nr.recordGift(Lr.name, rr), jL(Lr))
      }

      function jL(rr) {
        ! function(rr) {
          try {
            gt.h.setItem(NS, (0, RS.z)(qS(), rr))
          } catch {}
        }({
          name: rr.name,
          cosmetics: rr.cosmetics
        }), Zr(UR), Tr((Lr => {
          var tr;
          return {
            name: rr.name,
            seq: (null !== (tr = null === Lr || void 0 === Lr ? void 0 : Lr.seq) && void 0 !== tr ? tr : 0) + 1
          }
        }))
      }
      async function gL(rr) {
        var Lr, tr;
        if (Ir.current) return;
        if (!LL) return void vL(rr);
        ir(null), Wr(null);
        const pr = "gift" === pL ? {
          name: LN(Nr.recipient),
          cosmetics: Nr.recipientCosmetics
        } : null;
        if (pr && !pr.name) return void mr();
        const sr = "superRank" === rr ? (0, Xr.x)(Date.now()).id : (0, rS.e)(rr);
        Ir.current = !0;
        const Kr = await (0, kS.e)(sr, null !== (Lr = null === pr || void 0 === pr ? void 0 : pr.name) && void 0 !== Lr ? Lr : null);
        if (Ir.current = !1, !Kr) return;
        Yr(rr);
        const Cr = await sS.i.purchase(sr, null !== (tr = null === pr || void 0 === pr ? void 0 : pr.name) && void 0 !== tr ? tr : null, Kr);
        if (Yr(null), Cr) return Cr === LS.b.rankTierNotSold && (0, Gr.c)(sr), void ir(Cr);
        if (wL(rr, pr), pr && (0, SS.e)(sr, Kr, pr.name), !pr) {
          await (0, KS.flushClientAnalyticsEvents)();
          const Lr = (0, rS.t)(sr);
          (0, tS.refreshWithoutConfirmation)("rankTime" === (null === Lr || void 0 === Lr ? void 0 : Lr.kind) ? (0, Xr.l)(Lr.tierId).welcomePath : `/pack-welcome/${rr}`)
        }
      }
      const cL = Cr()("Store", {
        StoreGift: "gift" === pL,
        StorePortrait: qL,
        StoreCompact: BL
      });
      if ("pack" === ar.kind) {
        const rr = ar.pack,
          Lr = sL.packs.find((Lr => Lr.pack === rr));
        return (0, yr.jsx)("div", {
          ref: Or,
          className: "CosmeticShopContainer",
          children: (0, yr.jsx)(bS.f, {
            pack: rr,
            onBack: () => {
              Zr(UR)
            },
            onPurchased: Lr => {
              wL(rr, Lr ? {
                name: Lr,
                cosmetics: null
              } : null)
            },
            giftCta: "gift" === pL && aL && Lr && (0, yr.jsxs)(yr.Fragment, {
              children: [(0, yr.jsx)(ES.h, {
                state: Lr.state,
                item: rr,
                price: (lL = rr, "superRank" === lL ? (0, Xr.x)(Date.now()).price : (0, rS.i)(lL)),
                busy: eL,
                onAct: () => {
                  gL(rr)
                },
                onNeedRecipient: () => {
                  Zr(UR), mr()
                },
                onLogin: () => {
                  vL(rr)
                },
                highlight: Jr === rr
              }), Fr && (0, yr.jsx)("span", {
                className: "CosmeticShopGiftError SmallTextBold",
                children: Kr(Fr)
              })]
            }),
            ownedPacks: tL,
            startAsGift: "gift" === pL,
            initialGiftRecipient: "gift" === pL ? null !== aL && void 0 !== aL ? aL : Nr.query.trim() : "",
            highlightCta: Jr === rr
          }, rr)
        })
      }
      var lL;
      return "superRank" === ar.kind && null !== sL.superRank ? (0, yr.jsx)("div", {
        ref: Or,
        className: Cr()(cL, "StoreDetailView"),
        children: (0, yr.jsx)(wR, {
          state: sL.superRank.state,
          daysLeft: sL.superRankDaysLeft,
          wearer: ZL,
          mode: pL,
          giftName: aL,
          busy: eL,
          highlight: "superRank" === Jr,
          purchaseError: Fr,
          onBack: () => {
            Zr(UR)
          },
          onChooseRecipient: () => {
            Zr(UR), mr()
          },
          onAct: () => {
            gL("superRank")
          },
          onLogin: () => {
            vL("superRank")
          }
        })
      }) : (0, yr.jsxs)("div", {
        ref: Or,
        className: cL,
        onScroll: rr => {
          dr.current = rr.currentTarget.scrollTop
        },
        children: [(0, yr.jsx)("div", {
          className: "StoreTopRow",
          children: (0, yr.jsx)(HS, {
            selfName: Rr ? br.getPlayerName() : "",
            giftRecipient: Nr,
            suggestionsVersion: null !== (Lr = null === Dr || void 0 === Dr ? void 0 : Dr.seq) && void 0 !== Lr ? Lr : 0,
            pulseSignal: fr,
            disabled: eL || !Rr
          })
        }), Dr && (0, yr.jsxs)("div", {
          className: "StoreNotice StoreNoticeGiftSent",
          onClick: () => {
            Tr(null)
          },
          children: [(0, yr.jsx)(CS.d, {
            showSignal: Dr.seq
          }), RS.b, " ", Kr("store:giftSent", {
            name: Dr.name
          })]
        }, Dr.seq), !Dr && Fr && (0, yr.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: Kr(Fr)
        }), RL && yL.claimFailed, (0, yr.jsx)(ZR, {
          layout: sL,
          mountAtOnce: null !== Ar.current,
          bundleGift: "gift" === pL ? {
            recipientName: aL,
            lookingUp: "pending" === Nr.recipient.status,
            busy: eL,
            onNeedRecipient: mr,
            onSent: rr => {
              (0, uL.reportAnalyticsClick)({
                id: "store.purchase_done",
                value: "gift:superGems"
              }), jL({
                name: rr,
                cosmetics: Nr.recipientCosmetics
              })
            }
          } : null,
          superRankTotalDays: (0, RS.v)(Ur),
          busy: eL,
          highlightItem: Jr,
          onOpen: function(rr) {
            (0, uL.reportAnalyticsClick)({
              id: "store.item_open",
              value: rr
            }), Zr((0, xL.f)(rr))
          },
          onAct: gL,
          onNeedRecipient: mr,
          onLogin: vL,
          dailyDropTile: RL && yL.tile,
          rankWearer: ZL,
          dealBanner: "self" === pL && null !== Vr && (0, yr.jsx)(mR, {
            view: Vr,
            highlight: Jr,
            scrollSignal: Pr,
            onScrolledIntoView: () => {
              or(0)
            }
          })
        }), yL.reveal]
      })
    }));
    var pN = tr(3900),
      sN = tr(10259),
      KN = tr(10101),
      CN = tr(4118),
      bN = tr(3893),
      kN = tr(3979),
      SN = tr(3994),
      RN = tr(3996),
      NN = tr(4005),
      yN = tr(4065),
      qN = tr(4051),
      BN = tr(3510),
      aN = tr(3595),
      eN = tr(3539),
      ZN = tr(2361),
      vN = tr(4011),
      wN = tr(4664),
      xN = tr(3602),
      jN = tr(900);

    function gN(rr) {
      let {
        show: Lr
      } = rr;
      return Lr ? (0, yr.jsx)(cN, {}) : null
    }

    function cN() {
      const {
        t: rr
      } = (0, kr.z)(), {
        followsLeader: Lr
      } = (0, bN.h)(), {
        loading: tr,
        friends: sr,
        requests: Kr,
        invites: Sr,
        sameNetwork: Nr
      } = (0, bL.g)(), {
        userContext: qr
      } = (0, vr.b)(), {
        hideSocialLocationFrom: Br
      } = (0, Er.q)(["hideSocialLocationFrom"]), ar = jN.m && (0, lL.n)(Br), [er, Zr] = (0, pr.useState)(xN.i);
      (0, pr.useEffect)((() => {
        (0, xN.b)()
      }), []);
      const wr = Kr.map((rr => rr.name)),
        {
          state: xr,
          recentRequesters: jr
        } = (0, qN.q)(),
        gr = new Map([...("loaded" === xr.status ? xr.recentPlayers : []).map((rr => [rr.preview.name, rr])), ...jr.map((rr => [rr.name, rr]))]);
      return (0, yr.jsx)("div", {
        className: "SocialMenu",
        children: (0, yr.jsxs)("div", {
          className: "SocialMenuInner",
          children: [(0, yr.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, yr.jsxs)("div", {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, yr.jsx)(NN.e, {
                label: rr("socialBar:addFriend")
              }), (0, yr.jsx)(wN.e, {
                analyticsValue: "social_menu"
              }), (0, yr.jsx)(vN.e, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), Sr.length > 0 && (0, yr.jsxs)("div", {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, yr.jsx)(NN.e, {
                label: rr("socialBar:invites"),
                meta: Sr.length
              }), Sr.map((Lr => (0, yr.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, yr.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, yr.jsx)(BN.e, {
                    invite: Lr
                  })
                }), (0, yr.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, yr.jsx)(BN.h, {
                    invite: Lr
                  })
                }), (0, yr.jsx)(Rr.j, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, aN.d)(Lr)
                  },
                  analyticsClick: {
                    id: "social.accept_invite",
                    value: `social_menu:${Lr.destination.kind}`
                  },
                  children: rr("general:join")
                }), (0, yr.jsx)(cL.i, {
                  tooltipInner: (0, yr.jsx)(yr.Fragment, {
                    children: rr("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, yr.jsx)(Rr.e, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === er || void 0 === er ? void 0 : er.kind) && er.inviteId === Lr.id,
                    onClick: () => {
                      bL.b.declineInvite(Lr.id)
                    },
                    analyticsClick: {
                      id: "social.decline_invite",
                      value: `social_menu:${Lr.destination.kind}`
                    },
                    children: (0, yr.jsx)(br.d, {
                      name: "xmark"
                    })
                  })
                })]
              }, Lr.id)))]
            }), (0, yr.jsxs)("div", {
              className: Cr()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !tr && 0 === Kr.length
              }),
              children: [(0, yr.jsx)(NN.e, {
                label: (0, yr.jsxs)(yr.Fragment, {
                  children: [(0, yr.jsx)(br.d, {
                    name: ZN.g
                  }), " ", rr("socialBar:requests")]
                }),
                meta: (0, yr.jsxs)(yr.Fragment, {
                  children: [Kr.length, Kr.length === lL.o && (0, yr.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: rr("socialBar:limitReached")
                  })]
                })
              }), tr && (0, yr.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, yr.jsx)(ur.e, {})
              }), !tr && 0 === Kr.length && (0, yr.jsx)("div", {
                className: "SocialMenuEmpty",
                children: rr("socialBar:noFriendRequests")
              }), !tr && Kr.length > 0 && (0, yr.jsx)("div", {
                className: "PlayerRows",
                children: (0, yr.jsx)(kb.c, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [Kr],
                  children: Kr.map(((Lr, tr) => {
                    const pr = gr.get(Lr.name);
                    return (0, yr.jsxs)(SN.g, {
                      playerSocialPreview: Lr,
                      zIndex: Kr.length - tr,
                      padDefaultFocus: (0, xN.h)(er, Lr.name, tr),
                      status: pr && (0, yr.jsx)(yN.d, {
                        gameNameWithVariation: pr.gameNameWithVariation,
                        isPrivateLobby: pr.isPrivateLobby
                      }),
                      children: [(0, yr.jsx)(cL.i, {
                        tooltipInner: (0, yr.jsx)(yr.Fragment, {
                          children: rr("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, yr.jsx)(Rr.d, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            Zr((0, xN.d)(wr, tr)), (0, eN.c)(Lr.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, yr.jsx)(br.d, {
                            name: "check"
                          })
                        })
                      }), (0, yr.jsx)(cL.i, {
                        tooltipInner: (0, yr.jsx)(yr.Fragment, {
                          children: rr("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, yr.jsx)(Rr.e, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            Zr((0, xN.d)(wr, tr)), (0, eN.c)(Lr.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, yr.jsx)(br.d, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${Lr.name}_${Lr.isError}`)
                  }))
                })
              })]
            }), (0, yr.jsx)(yN.h, {})]
          }), (0, yr.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, yr.jsxs)("div", {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, yr.jsx)(NN.e, {
                label: rr("socialBar:party")
              }), (0, yr.jsx)(kN.d, {})]
            }), jN.m && !tr && Nr.length > 0 && (0, yr.jsxs)("div", {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, yr.jsx)(NN.e, {
                label: (0, yr.jsxs)(yr.Fragment, {
                  children: [(0, yr.jsx)(br.d, {
                    name: "wifi"
                  }), " ", rr("socialBar:sameNetwork")]
                }),
                meta: Nr.length
              }), (0, yr.jsx)(RN.c, {
                players: Nr,
                friends: sr,
                followsLeader: Lr
              })]
            }), (0, yr.jsxs)("div", {
              className: "SocialMenuBox SocialMenuFriends",
              children: [ar && (0, yr.jsxs)("div", {
                className: "SocialMenuHiddenLocationWarning",
                children: [(0, yr.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningIcon",
                  children: (0, yr.jsx)(br.d, {
                    name: "info-circle"
                  })
                }), (0, yr.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningText",
                  children: rr("socialBar:locationIsHidden")
                })]
              }), (0, yr.jsx)(NN.e, {
                label: (0, yr.jsxs)(yr.Fragment, {
                  children: [(0, yr.jsx)(br.d, {
                    name: ZN.d
                  }), " ", rr("socialBar:friends")]
                }),
                meta: (0, yr.jsxs)(yr.Fragment, {
                  children: [sr.length, sr.length >= (0, lL.b)(qr.getPlayerRanks()) && (0, yr.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: rr("socialBar:limitReached")
                  })]
                })
              }), tr && (0, yr.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, yr.jsx)(ur.e, {})
              }), !tr && 0 === sr.length && (0, yr.jsx)("div", {
                className: "SocialMenuEmpty",
                children: rr("socialBar:noFriends")
              }), !tr && sr.length > 0 && (0, yr.jsx)("div", {
                className: "PlayerRows",
                children: (0, yr.jsx)(kb.c, {
                  lazyLoadedClassName: "SocialMenuFriendsLazy",
                  observerUpdateDeps: [sr],
                  children: sr.map(((rr, tr) => (0, yr.jsx)(SN.g, {
                    playerSocialPreview: rr,
                    isFriend: !0,
                    hideFriendBadge: !0,
                    onFriendRemoved: rr => {
                      bL.b.removeFriendFromState(rr)
                    },
                    zIndex: sr.length - tr,
                    children: (0, yr.jsx)(SN.c, {
                      friend: rr,
                      followsLeader: Lr,
                      analyticsSurface: "social_menu"
                    })
                  }, `${rr.name}_${rr.isError}`)))
                })
              })]
            })]
          })]
        })
      })
    }
    var lN = tr(3818),
      fN = tr(5209),
      uN = tr(1303),
      HN = tr(5200),
      EN = tr(5216);

    function YN(rr) {
      let {
        count: Lr,
        claiming: tr
      } = rr;
      const {
        t: pr
      } = (0, kr.z)();
      return 0 === Lr ? null : (0, yr.jsx)(Rr.j, {
        className: "SeasonPassClaimAllButton",
        loading: tr,
        onClick: () => {
          fN.f.claimAll().catch((rr => {
            console.error("Failed to claim all season pass rewards", rr)
          }))
        },
        children: pr("seasonPass:claimAll", {
          count: Lr
        })
      })
    }

    function FN(rr) {
      let {
        view: Lr,
        claiming: tr
      } = rr;
      const {
        t: pr
      } = (0, kr.z)(), {
        userContext: sr
      } = (0, vr.b)(), {
        config: Kr,
        state: Cr,
        tier: Sr,
        xpIntoTier: Rr,
        xpForNextTier: Nr
      } = Lr, qr = Date.now(), Br = (0, EN.j)(Lr, qr), ar = Sr >= Kr.tierCount, er = Br && !ar && Nr > 0, Zr = Nr > 0 && !ar ? Math.min(100, Rr / Nr * 100) : 100, wr = null !== Lr.xpBoost && Lr.xpBoost.endsAtMs > qr ? Lr.xpBoost : null;
      return (0, yr.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, yr.jsx)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: (0, yr.jsx)("h1", {
            className: "SeasonPassHeaderTitle",
            children: pr("seasonPass:titleSeason", {
              season: (0, rR.A)(pr, Cr.seasonId)
            })
          })
        }), (0, yr.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, yr.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, yr.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: pr("seasonPass:tier"),
              "aria-label": `${pr("seasonPass:tier")} ${Sr}`,
              children: Sr
            }), (0, yr.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": Math.round(Zr),
              children: [(0, yr.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${Zr}%`
                }
              }), (0, yr.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [ar && pr("seasonPass:passComplete"), er && pr("seasonPass:xpProgress", {
                  xp: Rr,
                  xpForNextTier: Nr
                })]
              })]
            }), er && (0, yr.jsxs)(yr.Fragment, {
              children: [(0, yr.jsx)(br.d, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, yr.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: Sr + 1
              })]
            })]
          }), (0, yr.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [(0, yr.jsxs)("span", {
              className: "SeasonPassHeaderTimeLeft",
              children: [(0, yr.jsx)(br.d, {
                name: "hourglass"
              }), " ", Br ? pr("seasonPass:endsIn", {
                time: (0, HN.e)((Lr.endsAtMs - qr) / 6e4)
              }) : (0, rR.e)(Lr.claimEndsAtMs, pr, qr)]
            }), Br && !ar && wr && (0, yr.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, yr.jsx)(br.d, {
                name: "angles-up"
              }), " ", pr("seasonPass:xpBoostActive", {
                multiplier: wr.multiplier,
                time: (0, HN.e)(Math.ceil((wr.endsAtMs - qr) / 6e4))
              })]
            }), Br && !ar && !wr && (0, yr.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: pr("seasonPass:playToEarn")
            }), sr.type === uN.b.ANONYMOUS && (0, yr.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: pr("seasonPass:logInToKeep")
            })]
          })]
        }), (0, yr.jsx)(YN, {
          count: Lr.claimable.length,
          claiming: tr
        })]
      })
    }
    var iN = tr(5287),
      nN = tr(4539),
      DN = tr(5238),
      TN = tr(5098),
      JN = tr(4622),
      WN = tr(4626),
      PN = tr(36040),
      oN = tr(36042),
      ON = tr(36047);

    function AN(rr) {
      let {
        reward: Lr
      } = rr;
      const {
        t: tr
      } = (0, kr.z)(), {
        userContext: pr
      } = (0, vr.b)(), sr = (0, Zr.c)(), Kr = pr.getOwnedCosmeticPacks(), Cr = (0, rR.q)(Lr);
      if ("cosmetic" !== Lr.kind || null === Lr.pack || !Kr.includes(Lr.pack) || null === Cr) return null;
      if (0 === Object.keys(Cr.cosmetics).length) return null;
      const Sr = (0, ON.f)(pr.dailyDrop, Kr),
        Nr = (0, oN.g)(Cr.cosmetics, pr.getPlayerCosmetics(), Kr, ((rr, Lr) => (0, ON.g)(Sr, rr, Lr))),
        qr = 0 === Nr.length;
      return (0, yr.jsxs)(Rr.d, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: qr,
        onClick: () => {
          (0, PN.e)(pr, Nr), sr()
        },
        children: [qr && (0, yr.jsx)(br.d, {
          name: "check"
        }), tr(qr ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }

    function dN(rr, Lr, tr, pr) {
      const sr = (0, yr.jsxs)(yr.Fragment, {
        children: [(0, yr.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, yr.jsx)(iN.e, {
            reward: Lr
          })
        }), (0, yr.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, yr.jsx)("b", {
            children: rr("seasonPass:skipCardTitle", {
              tier: tr
            })
          }), (0, yr.jsx)("span", {
            children: rr("seasonPass:skipCardDetail", {
              reward: (0, rR.i)(Lr, rr)
            })
          })]
        })]
      });
      return (0, kS.g)(rr("seasonPass:skipTitle"), sr, pr)
    }
    async function IN(rr, Lr) {
      const tr = await fN.f.skipToTier(rr, Lr);
      return sS.i.refresh(), null === tr && (0, uL.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${rr}:${Lr}`
      }), tr
    }

    function XN(rr) {
      let {
        reward: Lr,
        rewardKey: tr,
        tileState: sr,
        claiming: Kr,
        hasHyperRank: Cr,
        skipPrice: Sr,
        confirmedSkipPrice: Nr,
        onClaim: qr,
        closePreview: Br,
        reopenPreview: ar
      } = rr;
      const {
        t: er
      } = (0, kr.z)(), Zr = (0, Qr.usePurchasesAllowed)(), [vr, wr] = (0, pr.useState)(!1), [xr, jr] = (0, pr.useState)(null), gr = (0, pr.useRef)(!1), cr = (0, pr.useRef)(!0), {
        tier: lr
      } = tr;
      (0, pr.useEffect)((() => (cr.current = !0, () => {
        cr.current = !1
      })), []), (0, pr.useEffect)((() => {
        null === Nr || gr.current || (gr.current = !0, wr(!0), IN(lr, Nr).then((rr => {
          cr.current ? (wr(!1), jr(rr)) : null !== rr && jt.g.showMessage({
            translationKey: rr
          })
        })))
      }), [Nr, lr]);
      return (0, yr.jsxs)(yr.Fragment, {
        children: [(0, yr.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === sr && (0, yr.jsx)(AN, {
            reward: Lr
          }), "claimable" === sr && (0, yr.jsx)(Rr.j, {
            loading: Kr,
            padDefaultFocus: !0,
            onClick: qr,
            children: er("seasonPass:claimShort")
          }), (null !== Sr || vr) && (0, yr.jsx)(Rr.j, {
            className: "SeasonPassRewardPreviewSkip",
            loading: vr,
            padDefaultFocus: !0,
            onClick: () => {
              null !== Sr && (async rr => {
                Br();
                const tr = await dN(er, Lr, lr, rr);
                ar(tr ? rr : null)
              })(Sr)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${lr}:${Sr}`
            },
            children: (0, yr.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [er("seasonPass:skipToTier", {
                tier: lr
              }), (0, yr.jsx)("span", {
                children: "\xb7"
              }), (0, yr.jsx)(GR.b, {
                amount: null !== Sr && void 0 !== Sr ? Sr : Nr
              })]
            })
          }), !Cr && Zr && (0, yr.jsxs)(Rr.r, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              Br(), (0, xL.o)({
                mode: "self",
                source: "seasonPass",
                openItem: "superRank"
              })
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: "cosmetic" === Lr.kind ? Lr.id : Lr.kind
            },
            children: [(0, yr.jsx)(Fb.c, {}), " ", er("homePage:getHyperRank")]
          })]
        }), null !== xr && (0, yr.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, yr.jsx)(br.d, {
            name: "triangle-exclamation"
          }), " ", er(xr)]
        })]
      })
    }
    let MN = null;

    function hN(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const pr = eL.NotificationProvider.showCustomPopup({
        body: (0, yr.jsx)(QN, {
          reward: rr,
          rewardKey: Lr,
          confirmedSkipPrice: tr
        })
      });
      MN = pr, pr.getResult().finally((() => {
        MN === pr && (MN = null)
      }))
    }

    function mN() {
      var rr;
      null === (rr = MN) || void 0 === rr || rr.tearDownNotification()
    }
    const GN = {
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function QN(rr) {
      var Lr;
      let {
        reward: tr,
        rewardKey: pr,
        confirmedSkipPrice: sr
      } = rr;
      const {
        t: Kr
      } = (0, kr.z)(), {
        userContext: Sr
      } = (0, vr.b)(), Rr = (0, fN.g)("listen"), Nr = "loaded" === Rr.status ? Rr.view : null, qr = (0, rR.y)(tr), Br = null === qr && null !== (0, rR.q)(tr), {
        tier: ar,
        track: er
      } = pr, Zr = null !== Nr && ar === Nr.config.tierCount, wr = null !== (Lr = null === Nr || void 0 === Nr ? void 0 : Nr.tileState(pr)) && void 0 !== Lr ? Lr : null, xr = (0, TN.g)((0, rR.k)(tr));
      return (0, yr.jsxs)("div", {
        className: Cr()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${er}`, {
          SeasonPassRewardPreviewFinal: Zr
        }),
        children: [(0, yr.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, yr.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: Kr("seasonPass:previewTier", {
              tier: ar
            })
          }), (0, yr.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === er ? (0, yr.jsx)(Fb.c, {}) : (0, yr.jsx)(br.d, {
              name: "star"
            }), Kr("hyper" === er ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), Zr && (0, yr.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: Kr("seasonPass:finalReward")
          })]
        }), (0, yr.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: (0, rR.i)(tr, Kr)
        }), (0, yr.jsxs)("div", {
          className: Cr()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== xr.src
          }),
          style: null !== xr.src ? {
            "--previewGameArt": `url("${xr.src}")`
          } : void 0,
          children: [null !== qr && (0, yr.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, yr.jsx)(JN.e, {
              profileEffect: qr,
              name: Sr.getPlayerName(),
              cosmetics: Sr.getPlayerCosmetics()
            })
          }), Br && (0, yr.jsx)(zN, {
            reward: tr
          }), null === qr && !Br && (0, yr.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, yr.jsx)(iN.e, {
              reward: tr
            })
          })]
        }), null !== Nr && null !== wr && "empty" !== wr && (0, yr.jsxs)(yr.Fragment, {
          children: [(0, yr.jsxs)("div", {
            className: Cr()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${wr}`),
            children: [(0, yr.jsx)(br.d, {
              name: GN[wr]
            }), VN(Kr, Nr, pr, wr)]
          }), (0, yr.jsx)(XN, {
            reward: tr,
            rewardKey: pr,
            tileState: wr,
            claiming: "loaded" === Rr.status && Rr.claimingKeys.has((0, EN.k)(pr)),
            hasHyperRank: Nr.state.hasHyperRank,
            skipPrice: (0, EN.j)(Nr) && ("free" === er || Nr.state.hasHyperRank) ? (0, DN.h)(Nr.config, Nr.state.xp, ar) : null,
            confirmedSkipPrice: sr,
            onClaim: () => {
              fN.f.claim(pr)
            },
            closePreview: mN,
            reopenPreview: rr => {
              hN(tr, pr, rr)
            }
          })]
        })]
      })
    }

    function VN(rr, Lr, tr, pr) {
      let {
        tier: sr,
        track: Kr
      } = tr;
      const Cr = "hyper" === Kr && !Lr.state.hasHyperRank;
      switch (pr) {
        case "claimed":
          return rr("seasonPass:claimed");
        case "claimable":
          return rr("seasonPass:previewClaimable");
        case "needsHyper":
          return rr("seasonPass:previewNeedsHyper");
        default:
          return (0, EN.j)(Lr) ? rr(Cr ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: sr
          }) : rr("seasonPass:seasonOver")
      }
    }

    function zN(rr) {
      let {
        reward: Lr
      } = rr;
      const {
        userContext: tr
      } = (0, vr.b)(), sr = (0, pr.useRef)(null), {
        previewEmote: Kr,
        playEmote: Cr
      } = (0, WN.e)(), br = (0, pr.useMemo)((() => (0, rR.q)(Lr)), [Lr]), kr = br.emote;
      return (0, yr.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, yr.jsx)(pr.Suspense, {
          fallback: (0, yr.jsx)(ur.e, {}),
          children: (0, yr.jsx)(TS.b, {
            ref: sr,
            framing: "showcase",
            forcedCosmetics: br.cosmetics,
            zR: Kr.id,
            emotePlaySeq: Kr.seq,
            onReady: () => {
              var rr, Lr;
              null === (rr = sr.current) || void 0 === rr || rr.resetCamera(), null === (Lr = sr.current) || void 0 === Lr || Lr.setAllCosmetics(tr.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== kr && Cr(kr)
            }
          })
        })
      })
    }

    function UN(rr) {
      let {
        waitingCount: Lr
      } = rr;
      const {
        t: tr
      } = (0, kr.z)();
      return (0, Qr.usePurchasesAllowed)(), (0, Gr.i)(), (0, nb.o)() ? (0, yr.jsxs)("div", {
        className: "SeasonPassHyperUpsell",
        children: [Lr > 0 && (0, yr.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === Lr ? tr("seasonPass:hyperRewardWaiting") : tr("seasonPass:hyperRewardsWaiting", {
            count: Lr
          })
        }), (0, yr.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, yr.jsxs)(Rr.r, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              (0, xL.o)({
                mode: "self",
                source: "seasonPass",
                openItem: "superRank"
              })
            },
            children: [(0, yr.jsx)(Fb.c, {}), " ", tr("homePage:getHyperRank")]
          }), Lr > 0 && (0, yr.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: Lr
          })]
        })]
      }) : null
    }

    function ry(rr) {
      let {
        view: Lr
      } = rr;
      const {
        t: tr
      } = (0, kr.z)(), {
        config: sr,
        state: Kr
      } = Lr, Cr = sr.tierCount, br = (0, EN.j)(Lr) ? (0, DN.h)(sr, Kr.xp, Cr) : null, [Sr, Nr] = (0, pr.useState)(null), qr = (0, pr.useRef)(!0);
      if ((0, pr.useEffect)((() => (qr.current = !0, () => {
          qr.current = !1
        })), []), null === br && null === Sr) return null;
      return (0, yr.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, yr.jsx)(cL.i, {
          tooltipInner: (0, yr.jsx)("div", {
            className: "CircleInfoTooltip",
            children: tr(Kr.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, yr.jsx)(Rr.j, {
            loading: null !== Sr,
            onClick: () => {
              null !== br && null === Sr && (async rr => {
                const Lr = (0, DN.g)(sr, {
                  tier: Cr,
                  track: Kr.hasHyperRank ? "hyper" : "free"
                });
                if (!await dN(tr, Lr, Cr, rr)) return;
                Nr(rr);
                const pr = await IN(Cr, rr);
                qr.current && Nr(null), null !== pr && jt.g.showMessage({
                  translationKey: pr
                })
              })(br)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${Cr}:${br}`
            },
            children: (0, yr.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [tr("seasonPass:unlockAll"), (0, yr.jsx)("span", {
                children: "\xb7"
              }), (0, yr.jsx)(GR.b, {
                amount: null !== br && void 0 !== br ? br : Sr
              })]
            })
          })
        })
      })
    }
    var Ly = tr(36051);

    function ty(rr) {
      var Lr, tr;
      let {
        view: sr,
        claimingKeys: Kr,
        hyperWaitingCount: br,
        onClaim: Sr
      } = rr;
      const {
        t: Rr
      } = (0, kr.z)(), Nr = (0, pr.useRef)(null), qr = (0, pr.useRef)(null);
      (0, pR.b)(qr);
      const {
        config: Br,
        tier: ar,
        xpIntoTier: er,
        xpForNextTier: Zr,
        state: wr
      } = sr, xr = (0, vr.b)().userContext.getOwnedCosmeticPacks(), jr = (0, EN.j)(sr), gr = (0, pr.useRef)(!1), cr = null !== (Lr = null === (tr = sr.claimable[0]) || void 0 === tr ? void 0 : tr.tier) && void 0 !== Lr ? Lr : Math.min(ar + 1, Br.tierCount);
      (0, pr.useLayoutEffect)((() => {
        if (gr.current) return;
        const rr = Nr.current,
          Lr = rr.querySelector(`[data-tier="${cr}"]`).getBoundingClientRect(),
          tr = rr.getBoundingClientRect();
        rr.scrollLeft += Lr.left - tr.left - .3 * rr.clientWidth, rr.scrollTop += Lr.top - tr.top - .3 * rr.clientHeight
      }), [cr]), (0, pr.useEffect)((() => {
        const rr = Nr.current;

        function Lr(Lr) {
          gr.current = !0, Math.abs(Lr.deltaY) <= Math.abs(Lr.deltaX) || rr.scrollWidth <= rr.clientWidth || (Lr.preventDefault(), rr.scrollLeft += Lr.deltaY)
        }
        return rr.addEventListener("wheel", Lr, {
          passive: !1
        }), () => {
          rr.removeEventListener("wheel", Lr)
        }
      }), []);
      const lr = Zr > 0 ? er / Zr : 1;
      return (0, yr.jsxs)("div", {
        className: Cr()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !wr.hasHyperRank
        }),
        children: [(0, yr.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, yr.jsxs)("div", {
            className: Cr()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !wr.hasHyperRank
            }),
            ref: qr,
            children: [(0, yr.jsx)(nN.c, {
              track: "hyper",
              kicker: Rr("seasonPass:trackTicketPass"),
              name: Rr("seasonPass:hyperTrack"),
              locked: !wr.hasHyperRank
            }), !wr.hasHyperRank && (0, yr.jsx)(UN, {
              waitingCount: br
            })]
          }), (0, yr.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, yr.jsx)(nN.c, {
              track: "free",
              kicker: Rr("seasonPass:trackTicketPass"),
              name: Rr("seasonPass:freeTrack")
            })
          })]
        }), (0, yr.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: Nr,
          onPointerDown: () => {
            gr.current = !0
          },
          children: (0, yr.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [Br.tiers.map((rr => {
              const Lr = rr.tier,
                tr = function(rr, Lr, tr) {
                  if (rr <= Lr) return "reached";
                  return tr && rr === Lr + 1 ? "earning" : "locked"
                }(Lr, ar, jr),
                pr = "earning" === tr;
              return (0, yr.jsx)(py, {
                tierRewards: rr,
                final: Lr === Br.tierCount,
                nodeState: tr,
                progress: pr ? lr : 0,
                freeState: sr.tileState({
                  tier: Lr,
                  track: "free"
                }),
                hyperState: sr.tileState({
                  tier: Lr,
                  track: "hyper"
                }),
                freeClaiming: Kr.has((0, EN.k)({
                  tier: Lr,
                  track: "free"
                })),
                hyperClaiming: Kr.has((0, EN.k)({
                  tier: Lr,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, rR.h)(Br, {
                  tier: Lr,
                  track: "free"
                }, xr),
                hyperOwnedSuperGems: (0, rR.h)(Br, {
                  tier: Lr,
                  track: "hyper"
                }, xr),
                hasHyperRank: wr.hasHyperRank,
                onClaim: Sr
              }, Lr)
            })), (0, yr.jsx)(ry, {
              view: sr
            })]
          })
        })]
      })
    }
    const py = (0, pr.memo)((function(rr) {
      let {
        tierRewards: Lr,
        final: tr,
        nodeState: pr,
        progress: sr,
        freeState: Kr,
        hyperState: br,
        freeClaiming: kr,
        hyperClaiming: Sr,
        freeOwnedSuperGems: Rr,
        hyperOwnedSuperGems: Nr,
        hasHyperRank: qr,
        onClaim: Br
      } = rr;
      const {
        tier: ar
      } = Lr;
      return (0, yr.jsxs)("div", {
        className: Cr()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: tr
        }),
        "data-tier": ar,
        children: [(0, yr.jsx)(Ky, {
          tier: ar,
          track: "hyper",
          reward: Lr.hyper,
          tileState: br,
          claiming: Sr,
          ownedSuperGems: Nr,
          hyperMark: sy(qr, br),
          final: tr,
          onClaim: Br
        }), (0, yr.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, yr.jsx)("span", {
            className: Cr()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
              SeasonPassTrackRoadFilled: "reached" === pr
            }),
            children: "earning" === pr && (0, yr.jsx)("span", {
              className: "SeasonPassTrackRoadProgress",
              style: {
                "--seasonPassRoadProgress": 100 * sr + "%"
              }
            })
          }), (0, yr.jsx)("span", {
            className: Cr()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
              SeasonPassTrackRoadFilled: "reached" === pr
            })
          }), (0, yr.jsx)(Ly.b, {
            tier: ar,
            state: pr,
            progress: sr
          })]
        }), (0, yr.jsx)(Ky, {
          tier: ar,
          track: "free",
          reward: Lr.free,
          tileState: Kr,
          claiming: kr,
          ownedSuperGems: Rr,
          hyperMark: null,
          final: tr,
          onClaim: Br
        })]
      })
    }));

    function sy(rr, Lr) {
      return rr ? null : "claimed" === Lr ? "bolt" : "padlock"
    }

    function Ky(rr) {
      let {
        tier: Lr,
        track: tr,
        reward: pr,
        tileState: sr,
        claiming: Kr,
        ownedSuperGems: Cr,
        hyperMark: br,
        final: Sr,
        onClaim: Rr
      } = rr;
      const {
        t: Nr
      } = (0, kr.z)();
      return pr ? (0, yr.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${tr}`,
        children: (0, yr.jsx)(iN.g, {
          reward: pr,
          tileState: sr,
          track: tr,
          size: "large",
          onClaim: () => {
            Rr({
              tier: Lr,
              track: tr
            })
          },
          claiming: Kr,
          hyperMark: br,
          ownedSuperGems: Cr,
          onPreview: () => {
            hN(pr, {
              tier: Lr,
              track: tr
            })
          },
          children: Sr && (0, yr.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: Nr("seasonPass:finalReward")
          })
        })
      }) : (0, yr.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${tr}`
      })
    }

    function Cy(rr) {
      let {
        show: Lr
      } = rr;
      return Lr ? (0, yr.jsx)(by, {}) : null
    }

    function by() {
      const {
        t: rr
      } = (0, kr.z)(), Lr = (0, fN.g)();
      return (0, pr.useEffect)((() => mN), []), (0, yr.jsxs)("div", {
        className: "SeasonPassScreen",
        children: ["loading" === Lr.status && (0, yr.jsx)(ur.e, {}), "error" === Lr.status && (0, yr.jsxs)("div", {
          className: "SeasonPassScreenNotice",
          children: [(0, yr.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: rr("seasonPass:errorLoad")
          }), (0, yr.jsx)(Rr.d, {
            className: "SeasonPassScreenRetry",
            onClick: () => {
              fN.f.retry()
            },
            children: rr("seasonPass:retry")
          })]
        }), "noSeason" === Lr.status && (0, yr.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, yr.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, rR.f)(rr)
          })
        }), "loaded" === Lr.status && (0, yr.jsx)(ky, {
          view: Lr.view,
          claimingKeys: Lr.claimingKeys
        })]
      })
    }

    function ky(rr) {
      let {
        view: Lr,
        claimingKeys: tr
      } = rr;
      const pr = Lr.config.tiers.filter((rr => "needsHyper" === Lr.tileState({
          tier: rr.tier,
          track: "hyper"
        }))).length,
        sr = tr.size > 0;
      return (0, yr.jsxs)("div", {
        className: "SeasonPassScreenLoaded",
        children: [(0, yr.jsx)(FN, {
          view: Lr,
          claiming: sr
        }), (0, yr.jsx)(ty, {
          view: Lr,
          claimingKeys: tr,
          hyperWaitingCount: pr,
          onClaim: Sy
        }), (0, yr.jsxs)("div", {
          className: "SeasonPassScreenActions",
          children: [(0, yr.jsx)(YN, {
            count: Lr.claimable.length,
            claiming: sr
          }), !Lr.state.hasHyperRank && (0, yr.jsx)(UN, {
            waitingCount: pr
          })]
        })]
      })
    }

    function Sy(rr) {
      fN.f.claim(rr).catch((rr => {
        console.error("Failed to claim season pass reward", rr)
      }))
    }
    var Ry = tr(3462),
      Ny = tr(5963);
    var yy = tr(4359),
      qy = tr(36060);
    const By = rr => {
        let {
          action: Lr,
          padAction: tr
        } = rr;
        const {
          isTouchScreen: pr
        } = (0, Er.q)(["isTouchScreen"]), sr = (0, bs.v)();
        return pr && !sr ? null : (0, yr.jsx)(rs.d, {
          className: "EverythingMenuTabKey",
          noaAction: Lr,
          padHidesKey: !0,
          padMenuShortcut: tr
        })
      },
      ay = (0, pr.memo)((function() {
        const {
          t: rr
        } = (0, kr.z)(), {
          gameState: Lr,
          openEverythingMenuName: tr,
          crosshairGameView: Kr,
          everythingMenuOverLoadingScreen: br
        } = (0, Er.q)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: Sr
        } = (0, vr.b)(), Nr = (0, tC.f)(Date.now()), qr = (0, Qr.usePurchasesAllowed)(), Br = (0, xL.I)(), {
          view: ar
        } = (0, wt.w)(), er = "dot" === Br || null === Br && "ready" === (null === ar || void 0 === ar ? void 0 : ar.kind), Zr = (rr, Lr) => (0, yr.jsx)(By, {
          action: rr,
          padAction: Lr
        }), [wr, xr] = (0, pr.useState)(null), [gr, cr] = (0, pr.useState)(null), lr = (0, pr.useRef)(null), fr = (0, pr.useRef)(null);
        (0, pr.useEffect)((() => {
          var rr;
          const Lr = null === (rr = fr.current) || void 0 === rr ? void 0 : rr.querySelector(".EverythingMenuTabActive");
          null === Lr || void 0 === Lr || Lr.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [tr]);
        const ur = {
            ..."inGame" === Lr ? {} : (0, Rr.P)({
              focusOnClick: !1
            }),
            ...RC.h
          },
          Hr = rr => {
            const Lr = (0, NC.e)((Lr => {
              (0, Rr.N)(Lr.currentTarget), Er.d.set({
                openEverythingMenuName: rr
              })
            }), "pointerup");
            return {
              ...ur,
              onPointerDown: rr => {
                ur.onPointerDown(rr), Lr.onPointerDown(rr)
              },
              onPointerUp: rr => {
                ur.onPointerUp(rr), Lr.onPointerUp(rr)
              },
              onClick: Lr.onClick
            }
          },
          Yr = !1,
          Fr = null !== tr;
        (0, pr.useEffect)((() => {
          tr === OL.o.CUSTOMISATION ? (0, uL.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, Ry.g)()
          }) : null === tr && Er.d.get("everythingMenuOverLoadingScreen") && Er.d.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [tr]);
        const nr = tr !== OL.o.COSMETIC_SHOP && !Kr;
        async function Dr() {
          await async function() {
            if (!wr) return;
            await wr(), xr(null)
          }(), Er.d.set({
            openEverythingMenuName: null
          })
        }
        const Tr = (0, pr.useRef)(null),
          Jr = (0, pr.useCallback)((() => null !== Tr.current && (0, KN.g)(Tr.current)), []);

        function Wr() {
          Jr() || Dr()
        }(0, pr.useEffect)((() => (0, hk.M)(Jr)), [Jr]);
        const Pr = (0, pr.useMemo)((() => "inGame" === Lr ? {
            text: rr("settingsMenu:exitGame"),
            onClick: () => {
              (0, sN.e)()
            }
          } : (0, ir.isDiscordClient)() ? {
            text: rr("settingsMenu:exitGame"),
            onClick: () => {
              oL.h.discordActivity().then((rr => {
                rr.exit("User exited the game")
              }))
            }
          } : null), [Lr, rr]),
          or = Fr && !Kr,
          Or = "inGame" !== Lr,
          Ar = or && Or,
          dr = Or || !1;
        (0, pr.useLayoutEffect)((() => {
          if (Ar) return Er.d.set({
            menuCoversPage: !0
          }), () => {
            Er.d.set({
              menuCoversPage: !1
            })
          }
        }), [Ar]);
        const Ir = (0, pr.useRef)(null);
        ! function(rr, Lr) {
          (0, pr.useEffect)((() => {
            var tr;
            const pr = (0, Ny.i)();
            if (!Lr || null === pr || !(0, Ny.e)({
                site: ir.siteUsed,
                isMobileApp: (0, jr.isMobileApp)(),
                isTouchScreen: Er.d.get("isTouchScreen")
              })) return;
            const sr = null === (tr = rr.current) || void 0 === tr ? void 0 : tr.querySelector(".EverythingMenuBackButton");
            return sr ? pr(sr) : void 0
          }), [rr, Lr])
        }(Ir, or && !(0, hk.k)(tr) && "inGame" === Lr);
        const Xr = (0, yr.jsx)("div", {
          className: Cr()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== gr
          }),
          onClick: Wr,
          children: (0, yr.jsx)(Rr.i, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, yr.jsx)(yC.c, {
          showing: Fr,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: tr === OL.o.SHOP,
          doGameplayStartStopOnShow: "inGame" === Lr,
          children: (0, yr.jsx)(BC.d, {
            className: Cr()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: br
            }),
            show: or,
            children: (0, yr.jsx)(qC.d, {
              close: Wr,
              togglePointerLock: !1,
              children: (0, yr.jsxs)("div", {
                className: "EverythingMenu",
                ref: Ir,
                children: [!(0, hk.k)(tr) && (0, yr.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, yr.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [Pr && (0, yr.jsx)(Rr.b, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: () => {
                        Pr.onClick()
                      },
                      children: Pr.text
                    }), Fr && qr && (0, yr.jsx)("div", {
                      ...ur,
                      className: "EverythingMenuWallet",
                      title: rr("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, xL.o)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, yr.jsx)(pN.e, {})
                    })]
                  }), (0, yr.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: fr,
                    "data-pad-tabs": "1",
                    children: [(0, yr.jsxs)("div", {
                      ...Hr(OL.o.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": tr === OL.o.SETTINGS ? "true" : void 0,
                      className: Cr()("EverythingMenuTab", {
                        EverythingMenuTabActive: tr === OL.o.SETTINGS
                      }),
                      children: [rr("general:settings"), Zr("OpenSettings", "pause")]
                    }), (0, yr.jsxs)("div", {
                      ...Hr(OL.o.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": tr === OL.o.CUSTOMISATION ? "true" : void 0,
                      className: Cr()("EverythingMenuTab", {
                        EverythingMenuTabActive: tr === OL.o.CUSTOMISATION
                      }),
                      children: [rr("general:player"), Zr("OpenCharacterCustomization")]
                    }), jr.featureFlags.useSocialFeatures && (0, yr.jsxs)("div", {
                      ...Hr(OL.o.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": tr === OL.o.SOCIAL ? "true" : void 0,
                      className: Cr()("EverythingMenuTab", {
                        EverythingMenuTabActive: tr === OL.o.SOCIAL
                      }),
                      ...(0, uL.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, tr === OL.o.SOCIAL),
                      children: [rr("socialBar:social"), (0, yr.jsx)(lN.c, {})]
                    }), Nr && (0, yr.jsxs)("div", {
                      ...Hr(OL.o.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": tr === OL.o.SEASON_PASS ? "true" : void 0,
                      className: Cr()("EverythingMenuTab", {
                        EverythingMenuTabActive: tr === OL.o.SEASON_PASS
                      }),
                      children: [(0, yr.jsx)("span", {
                        children: Nr.emoji
                      }), rr("seasonPass:title")]
                    }), Yr, (0, wt.p)(ar) && (0, yr.jsxs)("div", {
                      ...Hr(OL.o.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": tr === OL.o.COSMETIC_SHOP ? "true" : void 0,
                      className: Cr()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: tr === OL.o.COSMETIC_SHOP
                      }),
                      children: [(0, yr.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: rr("store:title")
                      }), "new" === Br && (0, yr.jsx)(tR, {}), er && (0, yr.jsx)("span", {
                        className: "EverythingMenuTabStoreBadge EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === Lr && (0, yr.jsxs)("div", {
                      ...Hr(OL.o.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": tr === OL.o.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: Cr()("EverythingMenuTab", {
                        EverythingMenuTabActive: tr === OL.o.LOBBY_LEADERBOARD
                      }),
                      children: [rr("general:lobby"), Zr("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, yr.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: Xr
                  })]
                }), (0, hk.k)(tr) && null === gr && Xr, (0, hk.k)(tr) && null !== gr && (0, sr.createPortal)(Xr, gr), (0, yr.jsxs)("div", {
                  ref: Tr,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  style: {
                    "--everythingMenuBodyBackgroundOpacity": dr ? "1" : "0.85"
                  },
                  children: [(0, yr.jsx)(rC, {
                    show: tr === OL.o.SETTINGS,
                    setBeforeResumeCallback: xr
                  }), (0, yr.jsx)(bC, {
                    show: tr === OL.o.CUSTOMISATION
                  }), (0, yr.jsx)(ek.Provider, {
                    value: cr,
                    children: (0, yr.jsx)(pr.Suspense, {
                      fallback: null,
                      children: (0, yr.jsx)(Ok, {
                        show: tr === OL.o.SHOP
                      })
                    })
                  }), (0, yr.jsx)(Vk, {
                    show: tr === OL.o.LOBBY_LEADERBOARD
                  }), qr && (0, yr.jsx)(tN, {
                    show: tr === OL.o.COSMETIC_SHOP
                  }), !qr && (0, yr.jsx)(dR, {
                    show: tr === OL.o.COSMETIC_SHOP
                  }), (0, yr.jsx)(gN, {
                    show: tr === OL.o.SOCIAL
                  }), (0, yr.jsx)(Cy, {
                    show: tr === OL.o.SEASON_PASS
                  }), !1]
                }), (0, yr.jsx)(pr.Suspense, {
                  fallback: null,
                  children: (0, yr.jsx)(qy.d, {})
                }), !(0, jr.isMobileApp)() && (0, yy.m)() && (0, aC.f)(Sr.getPlayerRanks()) && (0, yr.jsx)(BC.d, {
                  ref: lr,
                  className: "EverythingMenuBannerDiv",
                  show: nr,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, yr.jsx)(CN.e, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: lr
                    },
                    showing: Fr && nr,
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
  36027: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Br,
      c: () => er
    });
    tr(36035);
    var pr = tr(72),
      sr = tr(1218),
      Kr = tr.n(sr),
      Cr = tr(1317),
      br = tr(1678),
      kr = tr(3890),
      Sr = tr(1554),
      Rr = tr(3592),
      Nr = tr(4527),
      yr = tr(3241),
      qr = tr(1423);

    function Br(rr) {
      let {
        endsAt: Lr,
        className: tr
      } = rr;
      return (0, qr.jsxs)("span", {
        className: Kr()("NewPlayerDealClock", tr),
        children: [(0, qr.jsx)(Sr.d, {
          name: "hourglass"
        }), (0, qr.jsx)(kr.g, {
          toTime: Lr
        })]
      })
    }

    function ar(rr) {
      let {
        offered: Lr,
        needsLogin: tr,
        busy: pr,
        highlight: sr,
        onBuy: kr
      } = rr;
      const {
        t: Sr
      } = (0, Cr.z)(), {
        pack: Br
      } = Lr, ar = (0, Nr.h)(Lr.package);
      return (0, qr.jsxs)("div", {
        className: Kr()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: sr
        }),
        children: [(0, qr.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [(0, qr.jsx)("img", {
            src: yr.d[Lr.tier],
            alt: "",
            draggable: !1
          }), (0, qr.jsx)("span", {
            className: "NewPlayerDealTag",
            children: Sr("newPlayerDeal:tag")
          })]
        }), (0, qr.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, qr.jsx)(Rr.b, {
            className: "NewPlayerDealPackAmount",
            amount: Br.gems
          }), (0, qr.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Sr("newPlayerDeal:split", {
              usual: Br.usualGems.toLocaleString(),
              bonus: (Br.gems - Br.usualGems).toLocaleString()
            })
          })]
        }), (0, qr.jsx)(br.j, {
          className: "NewPlayerDealBuy",
          loading: pr,
          onClick: kr,
          ariaLabel: Sr("newPlayerDeal:buyLabel", {
            amount: Br.gems.toLocaleString(),
            price: ar
          }),
          children: Sr(tr ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: ar
          })
        })]
      })
    }

    function er(rr) {
      let {
        view: Lr,
        needsLogin: tr,
        busy: sr,
        highlight: br,
        onBuy: kr
      } = rr;
      const {
        t: Sr
      } = (0, Cr.z)();
      return (0, qr.jsxs)("div", {
        className: Kr()("NewPlayerDealPacks", Lr.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [Lr.packs.map(((rr, Lr) => (0, qr.jsxs)(pr.Fragment, {
          children: [Lr > 0 && (0, qr.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, qr.jsx)("i", {})
          }), (0, qr.jsx)(ar, {
            offered: rr,
            needsLogin: tr,
            busy: sr,
            highlight: br === rr.pack.packageId,
            onBuy: () => {
              kr(rr)
            }
          })]
        }, rr.pack.packageId))), (0, qr.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, qr.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: Sr("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  36037: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => fr,
      g: () => Hr
    });
    tr(36035);
    var pr = tr(4523),
      sr = tr(1703),
      Kr = tr(3215),
      Cr = tr(4513),
      br = tr(4496),
      kr = tr(4515),
      Sr = tr(4472),
      Rr = tr(1317),
      Nr = tr(1583),
      yr = tr(1239),
      qr = tr(1678),
      Br = tr(1554),
      ar = tr(3592),
      er = tr(3907),
      Zr = tr(3867),
      vr = tr(3873),
      wr = tr(3875),
      xr = tr(1423);
    const jr = new kr.c(Sr.getBillingClient, Sr.addPurchaseRecordListener);
    let gr = !1;

    function cr(rr, Lr) {
      null !== rr && (0, Zr.p)(rr) || ((0, sr.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${Lr.pack.packageId}`
      }), null !== rr && (0, Zr.v)(rr), fr(Lr.pack.gems))
    }

    function lr(rr, Lr, tr) {
      const sr = (0, Zr.d)(Lr);
      switch (rr.kind) {
        case "completed":
          cr(sr, tr);
          break;
        case "pending":
        case "blocked":
          Kr = rr.intentId, Cr = () => {
            er.i.refresh(), cr(sr, tr)
          }, gr || (gr = !0, jr.listen()), jr.follow(Kr, Cr);
          break;
        case "unknownPackage":
          (0, Zr.J)(Lr, null);
          break;
        case "failed":
          rr.errorKey === pr.b.newPlayerDealUnavailable && (0, Zr.J)(Lr, null)
      }
      var Kr, Cr
    }

    function fr(rr) {
      Nr.NotificationProvider.showCustomPopup({
        body: Lr => (0, xr.jsx)(ur, {
          gems: rr,
          close: Lr
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function ur(rr) {
      let {
        gems: Lr,
        close: tr
      } = rr;
      const {
        t: pr
      } = (0, Rr.z)();
      return (0, xr.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, xr.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, xr.jsx)(Br.d, {
            name: "circle-check"
          }), (0, xr.jsx)(ar.b, {
            amount: Lr
          }), (0, xr.jsx)("span", {
            children: pr("newPlayerDeal:added")
          })]
        }), (0, xr.jsx)(qr.j, {
          className: "NewPlayerDealAddedOk",
          onClick: tr,
          children: pr("general:ok")
        })]
      })
    }

    function Hr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: tr
      } = (0, yr.b)(), pr = (rr, tr) => {
        Lr(), (0, Cr.c)(rr, tr, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: sr,
        notice: kr,
        buy: Sr
      } = (0, br.e)(pr), Rr = (0, vr.l)(), Nr = tr.mayBuy() || (0, Kr.guestsMayBuy)(), qr = null === Rr ? !Nr : Rr.guest && !tr.isLoggedIn();
      return {
        purchaseUnderWay: sr,
        notice: kr,
        needsLogin: qr,
        buyPack: function(Lr, sr) {
          (0, Zr.E)("new_player_deal.buy", (0, wr.d)(Lr.arm, rr, sr.pack.packageId)), null === Rr ? Sr(function(rr) {
            return {
              sku: rr.pack.packageId,
              tier: rr.tier,
              amount: rr.pack.gems,
              bonusPercent: 0,
              package: rr.package
            }
          }(sr), null, {
            followPending: !1
          }).then((rr => {
            lr(rr, tr, sr)
          })) : qr ? pr(sr.pack.packageId, null) : cr((0, Zr.d)(tr), sr)
        }
      }
    }
  },
  35823: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => er
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(5791),
      Cr = tr(1317),
      br = tr(1554),
      kr = tr(1678),
      Sr = tr(1716),
      Rr = tr(1583),
      Nr = tr(3782),
      yr = tr(1423);
    const qr = {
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

    function Br(rr) {
      let {
        platform: Lr
      } = rr;
      const tr = "youtube" === Lr;
      return (0, yr.jsxs)("span", {
        className: sr()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: tr
        }),
        children: [tr && (0, yr.jsx)(Nr.d, {
          variant: "white"
        }), !tr && (0, yr.jsx)(br.d, {
          name: qr[Lr].icon,
          kit: "brands"
        })]
      })
    }

    function ar(rr) {
      let {
        platform: Lr,
        link: tr,
        editable: pr,
        userContext: sr,
        onLinksUpdated: Nr
      } = rr;
      const {
        t: ar
      } = (0, Cr.z)(), er = qr[Lr];
      if (!tr && !pr) return null;

      function Zr() {
        var rr;
        if (!sr || !Nr) return;
        Rr.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: er.name
            }
          },
          prefixText: Kr.x[Lr],
          placeholderText: "playBloxd",
          initialValue: null !== (rr = null === tr || void 0 === tr ? void 0 : tr.handle) && void 0 !== rr ? rr : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: tr ? "general:remove" : void 0
        }).getResult().then((async rr => {
          if ("notificationTornDown" !== rr && null !== rr) try {
            "submit" === rr.type ? await Sr.c.setSocialLink(sr, Lr, rr.value) : await Sr.c.clearSocialLink(sr, Lr), Nr()
          } catch (tr) {
            console.error("Failed to update social link", tr), Rr.NotificationProvider.showAlertPopup({
              title: tr.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (tr) {
        const rr = `@${tr.handle}`;
        return (0, yr.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: er.color
          },
          href: tr.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, yr.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, yr.jsx)(Br, {
              platform: Lr
            }), (0, yr.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, yr.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: rr
              })
            })]
          }), pr && (0, yr.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, kr.P)({
              stopPropagation: !0
            }),
            onClick: rr => {
              rr.stopPropagation(), rr.preventDefault(), Zr()
            },
            children: (0, yr.jsx)(br.d, {
              name: "pen-to-square"
            })
          }), !pr && (0, yr.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, yr.jsx)(br.d, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, yr.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: er.color
        },
        ...(0, kr.P)(),
        onClick: () => {
          Zr()
        },
        children: [(0, yr.jsx)(Br, {
          platform: Lr
        }), (0, yr.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, yr.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: er.name
          }), (0, yr.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: ar("homePage:profileSocialLinkAdd")
          })]
        }), (0, yr.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, yr.jsx)(br.d, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function er(rr) {
      let {
        socialLinks: Lr,
        editable: tr = !1,
        userContext: pr,
        onLinksUpdated: sr
      } = rr;
      if (!tr && 0 === Lr.length) return null;
      const Cr = new Map(Lr.map((rr => [rr.platform, rr]))),
        br = tr ? Kr.t : Lr.map((rr => rr.platform));
      return (0, yr.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, yr.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: br.map((rr => (0, yr.jsx)(ar, {
            platform: rr,
            link: Cr.get(rr),
            editable: tr,
            userContext: pr,
            onLinksUpdated: sr
          }, rr)))
        })
      })
    }
  },
  36005: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Jr
    });
    var pr = tr(72),
      sr = tr(646),
      Kr = tr(3215),
      Cr = tr(4467),
      br = tr(107),
      kr = tr(1317),
      Sr = tr(4527),
      Rr = tr(4530),
      Nr = tr(1678),
      yr = tr(3966),
      qr = tr(144),
      Br = tr(1583),
      ar = tr(1548),
      er = tr(1423);

    function Zr() {
      const {
        t: rr
      } = (0, kr.z)();
      return (0, er.jsx)("div", {
        className: "SmallTextBold",
        children: rr("payments:legalDocumentLoadFailed")
      })
    }
    const vr = (0, pr.lazy)((() => (0, yr.b)(Promise.all([tr.e(141), tr.e(727)]).then((() => tr(7791))), (rr => rr.default), Zr))),
      wr = (0, pr.lazy)((() => (0, yr.b)(tr.e(144).then((() => tr(7806))), (rr => rr.default), Zr))),
      xr = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

    function jr(rr, Lr) {
      rr.preventDefault(), Br.NotificationProvider.showCustomPopup({
        body: (0, er.jsx)("div", {
          className: "AppLegalDocument",
          children: (0, er.jsx)(pr.Suspense, {
            fallback: (0, er.jsx)(ar.e, {}),
            children: (0, er.jsx)(Lr, {})
          })
        }),
        middleScreenPopupClassName: "AppLegalDocumentPopup",
        unlockPointerKey: "appLegalDocument"
      })
    }

    function gr(rr) {
      let {
        price: Lr,
        perks: tr
      } = rr;
      const {
        t: pr
      } = (0, kr.z)();
      return (0, er.jsxs)("div", {
        className: "StoreSubscriptionTerms",
        children: [tr, (0, er.jsx)("div", {
          className: "SmallTextLight",
          children: pr("payments:subscriptionRenewsMonthly", {
            price: Lr
          })
        }), (0, er.jsxs)("div", {
          className: "StoreSubscriptionTermsLinks SmallTextLight",
          children: ["mobileIos" === qr.siteUsed && (0, er.jsx)("a", {
            href: xr,
            target: "_blank",
            rel: "noreferrer",
            children: pr("payments:appleTermsOfUse")
          }), "mobileIos" !== qr.siteUsed && (0, er.jsx)("a", {
            href: "/terms-of-service",
            onClick: rr => {
              jr(rr, wr)
            },
            children: pr("homePage:termsOfService")
          }), (0, er.jsx)("a", {
            href: "/privacy-policy",
            onClick: rr => {
              jr(rr, vr)
            },
            children: pr("homePage:privacyPolicy")
          })]
        })]
      })
    }
    var cr = tr(7820),
      lr = tr(3323);

    function fr(rr) {
      return null === rr.displayPrice ? rr.price : null
    }
    var ur = tr(4600),
      Hr = tr(3489),
      Er = tr(4604),
      Yr = tr(4496),
      Fr = tr(4472),
      ir = tr(1244),
      nr = tr(5079),
      Dr = tr(1239);

    function Tr(rr) {
      const {
        userContext: Lr
      } = (0, Dr.b)(), {
        purchaseUnderWay: tr,
        notice: sr,
        subscribe: br,
        subscriptionsRecordedLater: kr
      } = (0, Yr.e)(), [Sr, Rr] = (0, pr.useState)(null), [Nr, yr] = (0, pr.useState)(0), qr = (0, nr.d)(), Br = Lr !== ir.NULL_USER_CONTEXT, ar = Br && (Lr.mayBuy() || (0, Kr.guestsMayBuy)()), er = null !== Sr && Sr.loadedFor === Lr ? Sr.offer : null, Zr = null === sr || void 0 === sr ? void 0 : sr.pendingIntentId;
      return (0, pr.useEffect)((() => {
        if (!Br) return;
        let tr = !1;
        return async function(rr, Lr) {
          const {
            offering: tr
          } = await (0, Fr.getBillingClient)().getOfferings(rr), pr = null === tr || void 0 === tr ? void 0 : tr.packages.find(Cr.isPricedPackage);
          return void 0 === pr ? {
            kind: "unavailable"
          } : Lr ? {
            kind: "loaded",
            pkg: pr,
            preview: await (0, Er.g)(pr.productId)
          } : {
            kind: "loaded",
            pkg: pr,
            preview: {
              kind: "none"
            }
          }
        }(rr, ar).catch((Lr => (console.error(`Billing: loading the ${rr} subscription or its preview failed:`, Lr), {
          kind: "loadFailed"
        }))).then((rr => {
          tr || Rr((tr => "loadFailed" === rr.kind && (null === tr || void 0 === tr ? void 0 : tr.loadedFor) === Lr ? tr : {
            loadedFor: Lr,
            offer: rr
          }))
        })), () => {
          tr = !0
        }
      }), [rr, Lr, Br, ar, Nr, kr]), {
        offer: er,
        purchaseUnderWay: tr,
        notice: sr,
        pendingIntentId: Zr,
        mountedRef: qr,
        checkOut: async function(rr) {
          const tr = await br(rr);
          qr.current && ("unknownPackage" === tr.kind && Rr({
            loadedFor: Lr,
            offer: {
              kind: "unavailable"
            }
          }), yr((rr => rr + 1)))
        }
      }
    }

    function Jr(rr) {
      let {
        onOfferedChange: Lr,
        labelKey: tr,
        gold: pr
      } = rr;
      return (0, Kr.usePurchasesAllowed)() && (0, Kr.subscriptionsSold)() ? (0, er.jsx)(Wr, {
        onOfferedChange: Lr,
        labelKey: tr,
        gold: pr
      }) : null
    }

    function Wr(rr) {
      let {
        onOfferedChange: Lr,
        labelKey: tr = "payments:subscribeContinue",
        gold: Kr = !1
      } = rr;
      const {
        t: yr
      } = (0, kr.z)(), qr = Kr ? Nr.j : Nr.r, {
        offer: Br,
        purchaseUnderWay: ar,
        notice: Zr,
        pendingIntentId: vr,
        mountedRef: wr,
        checkOut: xr
      } = Tr((0, Hr.l)(sr.f.id).placementId), [jr, Er] = (0, pr.useState)(!1), {
        bundles: Yr
      } = (0, Cr.useBillingOfferings)("gemShop"), Fr = null === Br || "loaded" === Br.kind && "refused" !== Br.preview.kind;
      if ((0, pr.useEffect)((() => {
          Lr(Fr)
        }), [Fr]), null === Br || "unavailable" === Br.kind) return null;
      if ("loadFailed" === Br.kind) return (0, er.jsx)(Rr.e, {
        notice: {
          kind: "error",
          key: "payments:subscriptionLoadFailed"
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const {
        pkg: ir,
        preview: nr
      } = Br;
      if ("refused" === nr.kind) return (0, er.jsx)(Rr.e, {
        notice: {
          kind: "error",
          key: "payments:subscribeRefusedGemRank",
          values: {
            date: new Date(nr.until).toLocaleDateString()
          }
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const Dr = (0, Sr.h)(ir),
        Jr = function(rr, Lr) {
          const tr = null === Lr || void 0 === Lr ? void 0 : Lr.find((rr => rr.sku === lr.m[0].sku));
          if (!tr) return 0;
          const pr = fr(rr),
            Kr = fr(tr.package);
          if (!pr || !Kr || pr.currency !== Kr.currency) return 0;
          const Cr = sr.f.premiumCurrencyPrice * Kr.amount / tr.amount;
          return Math.max(0, Math.floor(100 * (1 - pr.amount / Cr) + 1e-9))
        }(ir, Yr);
      return (0, er.jsxs)("div", {
        className: "StoreSubscribe",
        onClick: rr => {
          rr.stopPropagation()
        },
        children: [(0, er.jsx)(Rr.e, {
          notice: Zr,
          className: "SmallTextBold"
        }), (0, er.jsxs)("div", {
          className: "StoreCta StoreSubscribeCta",
          children: [(0, er.jsx)(qr, {
            className: "StoreSubscribeButton",
            isShiny: Kr,
            onClick: () => {
              !async function(rr, Lr) {
                if ("refund" === Lr.kind) {
                  Er(!0);
                  const rr = await (0, ur.b)(Lr, null);
                  if (!wr.current) return;
                  if (Er(!1), !rr) return
                }
                await xr(rr)
              }(ir, nr)
            },
            disabled: void 0 !== vr,
            loading: ar || jr,
            analyticsClick: {
              id: "store.buy",
              value: "subscription"
            },
            children: (0, er.jsx)("span", {
              className: "StoreCtaLabel",
              children: yr(tr, {
                price: Dr
              })
            })
          }), Jr > 0 && (0, er.jsx)("span", {
            className: "StoreSubscribeSave",
            children: yr("payments:subscribeSave", {
              percent: Jr
            })
          })]
        }), (0, br.isMobileApp)() && (0, er.jsx)(gr, {
          price: Dr,
          perks: (0, er.jsx)(cr.g, {})
        })]
      })
    }
  },
  35958: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr,
      h: () => Cr
    });
    var pr = tr(3215),
      sr = tr(3230);

    function Kr() {
      return (0, pr.purchasesAllowed)() && (0, sr.c)(Date.now())
    }

    function Cr() {
      return (0, pr.usePurchasesAllowed)(), Kr()
    }
  },
  35979: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(1423);

    function Cr(rr) {
      let {
        owned: Lr,
        total: tr
      } = rr;
      return tr <= 1 ? null : (0, Kr.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: tr
        }, ((rr, tr) => (0, Kr.jsx)("span", {
          className: sr()("TierPip", {
            Filled: tr < Lr
          })
        }, tr)))
      })
    }
  },
  36024: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr
    });
    var pr = tr(72),
      sr = tr(5004);

    function Kr() {
      const [rr, Lr] = (0, pr.useState)(!1);
      return (0, pr.useLayoutEffect)((() => {
        let rr = !0;
        return (0, sr.e)().then((() => {
          rr && Lr(!0)
        })), () => {
          rr = !1
        }
      }), []), rr
    }
  },
  36040: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr
    });
    var pr = tr(2237),
      sr = tr(1716);
    const Kr = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(rr, Lr) {
        rr !== this.userContext && this.sendHeld(), this.userContext = rr;
        for (const [pr, sr] of Lr) this.pending.set(pr, sr);
        if (null !== this.timer) return;
        const tr = this.lastSentAt + 1100 - Date.now();
        tr <= 0 ? this.send(rr) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), tr), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(rr) {
        const Lr = Array.from(this.pending, (rr => {
          let [Lr, tr] = rr;
          return {
            XK: Lr,
            MK: tr
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), sr.c.updateCosmetics(rr, Lr).catch((rr => {
          console.error("Failed to update cosmetics", rr)
        }))
      }
    };

    function Cr(rr, Lr) {
      for (const [tr, pr] of Lr) rr.setPlayerCosmetics(tr, pr);
      if (null === pr.gameBridge.latest("connectedGame").websocketUrl) Kr.save(rr, Lr);
      else
        for (const [tr, sr] of Lr) pr.gameBridge.send("updateMyCosmetic", {
          XK: tr,
          MK: sr
        })
    }
  },
  36042: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => yr,
      c: () => Br,
      g: () => Rr,
      i: () => Zr,
      k: () => Sr,
      m: () => Nr,
      n: () => ar,
      r: () => qr
    });
    var pr = tr(3293),
      sr = tr(1773),
      Kr = tr(3299),
      Cr = tr(1781),
      br = tr(36044),
      kr = tr(1378);

    function Sr(rr, Lr, tr) {
      return !(0, pr.s)(rr, Lr) && !(0, pr.y)(rr, Lr, tr)
    }

    function Rr(rr, Lr, tr, pr) {
      return Object.entries(rr).filter((rr => {
        let [sr, Kr] = rr;
        return Lr[sr] !== Kr && !Sr(sr, Kr, tr) && !pr(sr, Kr)
      }))
    }

    function Nr(rr, Lr) {
      return !(0, pr.v)(rr, Lr)
    }

    function yr(rr) {
      return Object.entries(rr).filter((rr => {
        let [Lr, tr] = rr;
        return !(0, pr.s)(Lr, tr)
      }))
    }

    function qr(rr, Lr) {
      return Nr(rr, Lr) && yr(rr).some((rr => {
        let [tr, sr] = rr;
        return (0, pr.y)(tr, sr, Lr)
      }))
    }

    function Br(rr) {
      return sr.j.find((Lr => (0, sr.c)(Lr) === rr))
    }

    function ar(rr, Lr) {
      return sr.o.includes(rr) && null === (0, pr.o)(rr, Lr)
    }

    function er(rr, Lr, tr) {
      var sr;
      if (!Sr(rr, Lr, tr)) return null;
      const Cr = (0, Kr.j)(rr, Lr).cosmeticPack;
      return ar(Cr, tr) ? Cr : null !== (sr = (0, pr.i)(rr, Lr).find((rr => ar(rr, tr)))) && void 0 !== sr ? sr : null
    }

    function Zr(rr, Lr, tr) {
      const Kr = function(rr, Lr) {
          for (const [sr, Kr] of Object.entries(Cr.b)) {
            var tr;
            if (!(0, br.e)(Kr.cosmetics, rr) || !Nr(Kr.cosmetics, Lr)) continue;
            const Cr = null !== (tr = Br(sr)) && void 0 !== tr ? tr : Kr.cosmeticPack;
            if (Object.entries(Kr.cosmetics).every((rr => {
                let [tr, sr] = rr;
                return !Sr(tr, sr, Lr) || (0, pr.e)(Cr, tr, sr)
              })) && ar(Cr, Lr)) return Cr
          }
          return null
        }(Lr, tr),
        Rr = null === Kr ? [] : [{
          kind: "characters",
          pack: Kr
        }],
        yr = "characters" === rr ? kr.t : [rr, ...kr.t.filter((Lr => Lr !== rr))];
      for (const Cr of yr) {
        const rr = Lr[Cr];
        if (void 0 === rr || null !== Kr && (0, pr.e)(Kr, Cr, rr)) continue;
        const br = er(Cr, rr, tr);
        if (null === br) continue;
        const kr = void 0 === (0, sr.c)(br) ? -1 : Rr.findIndex((rr => rr.pack === br)); - 1 === kr ? Rr.push({
          kind: Cr,
          pack: br
        }) : Rr[kr] = {
          kind: "characters",
          pack: br
        }
      }
      return Rr
    }
  },
  35894: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => ar,
      c: () => Br
    });
    tr(35899);
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(72),
      Cr = tr(35892);

    function br(rr, Lr) {
      return Math.max(1, Math.round(rr * Lr))
    }

    function kr(rr, Lr) {
      const tr = Lr * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        pr = function(rr, Lr) {
          if (rr.lines) return br(rr.lineThickness, Lr) % 2;
          if (rr.dot) return br(rr.dotSize, Lr) % 2;
          return Sr(rr, Lr) % 2
        }(rr, Lr),
        sr = Rr(rr.lineThickness * tr, pr),
        Kr = br(rr.lineLength, tr),
        Cr = Math.round(rr.gap * tr),
        kr = rr.outline > 0 ? br(rr.outline, tr) : 0,
        yr = [];
      if (rr.lines && (yr.push({
          x: sr + Cr,
          y: 0,
          w: Kr,
          h: sr,
          arm: "right"
        }), yr.push({
          x: -Cr - Kr,
          y: 0,
          w: Kr,
          h: sr,
          arm: "left"
        }), yr.push({
          x: 0,
          y: sr + Cr,
          w: sr,
          h: Kr,
          arm: "down"
        }), rr.tStyle || yr.push({
          x: 0,
          y: -Cr - Kr,
          w: sr,
          h: Kr,
          arm: "up"
        }), 0 === Cr && yr.push({
          x: 0,
          y: 0,
          w: sr,
          h: sr
        })), rr.dot) {
        const Lr = Rr(rr.dotSize * tr, pr),
          Kr = rr.lines && 0 === Cr && rr.dotSize > rr.lineThickness ? Math.max(Lr, sr + 2) : Lr,
          br = (sr - Kr) / 2;
        yr.push({
          x: br,
          y: br,
          w: Kr,
          h: Kr
        })
      }
      const qr = yr.map((rr => ({
        ...rr,
        x: rr.x - kr,
        y: rr.y - kr,
        w: rr.w + 2 * kr,
        h: rr.h + 2 * kr
      })));
      let Br = null,
        ar = null;
      if (rr.circle) {
        const Lr = br(rr.circleThickness, tr),
          Kr = function(rr, Lr) {
            return rr + (rr % 2 === Lr ? 0 : 1)
          }(Sr(rr, tr), pr),
          Cr = (sr - Kr) / 2;
        Br = Nr(Cr, Kr, Lr), kr > 0 && (ar = Nr(Cr - kr, Kr + 2 * kr, Lr + 2 * kr))
      }
      return {
        cell: sr,
        fills: yr,
        outlines: kr > 0 ? qr : [],
        ring: Br,
        ringOutline: ar
      }
    }

    function Sr(rr, Lr) {
      return Math.round(rr.circleRadius * Lr * 2 + br(rr.circleThickness, Lr))
    }

    function Rr(rr, Lr) {
      return Math.max(2 - Lr, 2 * Math.round((rr - Lr) / 2) + Lr)
    }

    function Nr(rr, Lr, tr) {
      const pr = 2 * tr >= Lr - 1;
      return {
        x: rr,
        y: rr,
        size: Lr,
        border: Math.min(tr, Math.floor(Lr / 2)),
        filled: pr
      }
    }
    var yr = tr(1423);
    const qr = 1.4;

    function Br(rr, Lr) {
      return rr && Lr ? `scale(${qr})` : "scale(1)"
    }

    function ar(rr) {
      return "classic" === rr.settings.style ? (0, yr.jsx)(vr, {
        ...rr
      }) : (0, yr.jsx)(fr, {
        ...rr
      })
    }
    const er = .125;

    function Zr(rr, Lr) {
      const tr = {};
      if (rr.color !== Cr.c.color && (tr.color = (0, Cr.k)(rr.color)), rr.opacity !== Cr.c.opacity && (tr.opacity = rr.opacity / 100), rr.outline !== Cr.c.outline || rr.outlineColor !== Cr.c.outlineColor) {
        const Lr = rr.outline,
          pr = (0, Cr.k)(rr.outlineColor);
        tr.textShadow = Lr > 0 ? `-${Lr}px 0 ${pr}, 0 ${Lr}px ${pr}, ${Lr}px 0 ${pr}, 0 -${Lr}px ${pr}` : "none"
      }
      if (rr.size !== Cr.c.size) {
        const pr = rr.size / 100;
        tr.fontSize = Lr ? `calc(max(1.3rem, 18px) * ${pr})` : `calc(1.3rem * ${pr})`, tr.marginTop = `-${er}em`, tr.transformOrigin = `50% calc(50% + ${er}em)`
      }
      return tr
    }

    function vr(rr) {
      let {
        settings: Lr,
        touch: tr,
        inPreview: pr,
        inEditor: Kr,
        pressed: Cr = !1,
        pressRef: br
      } = rr;
      return (0, yr.jsx)("div", {
        className: sr()("Crosshair", {
          Touch: tr,
          CrosshairInPreview: pr,
          CrosshairInEditor: Kr || pr
        }),
        ref: br,
        style: {
          transform: Br(Cr, Lr.growOnClick),
          ...Zr(Lr, tr)
        },
        children: "+"
      })
    }

    function wr(rr, Lr) {
      return rr / Lr + "px"
    }

    function xr(rr, Lr, tr, pr) {
      return {
        ...cr(rr, Lr, tr),
        width: wr(rr.w, tr),
        height: wr(rr.h, tr),
        background: pr
      }
    }

    function jr(rr, Lr, tr) {
      return {
        left: wr(rr.x, Lr),
        top: wr(rr.y, Lr),
        width: wr(rr.size, Lr),
        height: wr(rr.size, Lr),
        borderWidth: wr(rr.border, Lr),
        borderColor: tr,
        background: rr.filled ? tr : void 0
      }
    }
    const gr = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function cr(rr, Lr, tr) {
      const [pr, sr] = rr.arm ? gr[rr.arm] : [0, 0], Kr = Math.round(Lr * tr);
      return {
        left: wr(rr.x + pr * Kr, tr),
        top: wr(rr.y + sr * Kr, tr)
      }
    }

    function lr(rr) {
      return rr.arm ? {
        "data-arm": rr.arm,
        "data-x": rr.x,
        "data-y": rr.y
      } : {}
    }

    function fr(rr) {
      let {
        settings: Lr,
        inPreview: tr,
        inEditor: pr,
        pressed: br = !1,
        spread: Sr,
        spreadRef: Rr
      } = rr;
      const Nr = (0, Kr.useRef)(null),
        {
          box: Br,
          dpr: ar
        } = function(rr) {
          const [Lr, tr] = (0, Kr.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Kr.useLayoutEffect)((() => {
            const Lr = rr.current;
            if (!Lr) return;
            const pr = () => {
              const rr = Lr.getBoundingClientRect(),
                pr = window.devicePixelRatio || 1;
              tr((Lr => Lr.dpr === pr && Lr.box.left === rr.left && Lr.box.top === rr.top && Lr.box.width === rr.width && Lr.box.height === rr.height ? Lr : {
                box: {
                  left: rr.left,
                  top: rr.top,
                  width: rr.width,
                  height: rr.height
                },
                dpr: pr
              }))
            };
            pr();
            const sr = new ResizeObserver(pr);
            return sr.observe(Lr), window.addEventListener("resize", pr), window.addEventListener("scroll", pr, !0), () => {
              sr.disconnect(), window.removeEventListener("resize", pr), window.removeEventListener("scroll", pr, !0)
            }
          }), [rr]), Lr
        }(Nr),
        er = (0, Kr.useRef)(ar);
      er.current = ar;
      const Zr = kr(Lr, ar, br && Lr.growOnClick ? qr : 1),
        vr = function(rr, Lr, tr) {
          const pr = Math.round((rr.left + rr.width / 2) * tr - Lr / 2),
            sr = Math.round((rr.top + rr.height / 2) * tr - Lr / 2);
          return {
            x: pr / tr - rr.left,
            y: sr / tr - rr.top
          }
        }(Br, Zr.cell, ar),
        wr = (0, Cr.k)(Lr.color),
        gr = (0, Cr.k)(Lr.outlineColor),
        fr = (0, Kr.useRef)(0);
      (0, Kr.useLayoutEffect)((() => {
        if (Rr) return Rr.current = rr => {
          var Lr;
          fr.current = rr, null === (Lr = Nr.current) || void 0 === Lr || Lr.querySelectorAll("[data-arm]").forEach((Lr => {
            Object.assign(Lr.style, cr(function(rr) {
              return {
                x: Number(rr.dataset.x),
                y: Number(rr.dataset.y),
                arm: rr.dataset.arm
              }
            }(Lr), rr, er.current))
          }))
        }, () => {
          Rr.current = null
        }
      }), [Rr]);
      const ur = null !== Sr && void 0 !== Sr ? Sr : fr.current;
      return (0, yr.jsx)("div", {
        ref: Nr,
        className: sr()("CrosshairShapes", {
          CrosshairInPreview: tr,
          CrosshairInEditor: pr || tr,
          CrosshairSpreads: void 0 !== Rr
        }),
        children: (0, yr.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: vr.x,
            top: vr.y,
            opacity: Lr.opacity / 100
          },
          children: (0, yr.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [Zr.ringOutline && (0, yr.jsx)("div", {
              className: "CrosshairRing",
              style: jr(Zr.ringOutline, ar, gr)
            }), Zr.outlines.map(((rr, Lr) => (0, yr.jsx)("div", {
              className: "CrosshairPart",
              ...lr(rr),
              style: xr(rr, ur, ar, gr)
            }, `o${Lr}`))), Zr.ring && (0, yr.jsx)("div", {
              className: "CrosshairRing",
              style: jr(Zr.ring, ar, wr)
            }), Zr.fills.map(((rr, Lr) => (0, yr.jsx)("div", {
              className: "CrosshairPart",
              ...lr(rr),
              style: xr(rr, ur, ar, wr)
            }, `f${Lr}`)))]
          })
        })
      })
    }
  },
  35903: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Rr,
      e: () => er,
      i: () => ar
    });
    var pr = tr(35892);
    const sr = "XH1-",
      Kr = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      Cr = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      br = ["color", "outlineColor"],
      kr = 1 + 3 * br.length + Cr.length + 1,
      Sr = Math.ceil(8 * kr / Math.log2(62)),
      Rr = sr.length + Sr;

    function Nr(rr) {
      let Lr = 90;
      for (const tr of rr) Lr = 31 * Lr + tr & 255;
      return Lr
    }
    const yr = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      qr = BigInt(yr.length);

    function Br(rr, Lr) {
      let tr = 0n;
      for (const sr of rr) {
        const rr = yr.indexOf(sr);
        if (rr < 0) return null;
        tr = tr * qr + BigInt(rr)
      }
      if (tr >> BigInt(8 * Lr) !== 0n) return null;
      const pr = [];
      for (let sr = 0; sr < Lr; sr++) pr.unshift(Number(0xffn & tr)), tr >>= 8n;
      return pr
    }

    function ar(rr) {
      let Lr = "shapes" === rr.style ? 1 : 0;
      Kr.forEach(((tr, pr) => {
        rr[tr] && (Lr |= 1 << pr + 1)
      }));
      const tr = [Lr];
      for (const sr of br) {
        const Lr = (0, pr.g)(sr, rr[sr]);
        tr.push(Lr >> 16 & 255, Lr >> 8 & 255, 255 & Lr)
      }
      for (const sr of Cr) {
        const {
          min: Lr,
          step: Kr
        } = pr.b[sr];
        tr.push(Math.round(((0, pr.g)(sr, rr[sr]) - Lr) / Kr))
      }
      return tr.push(Nr(tr)), sr + function(rr, Lr) {
        let tr = 0n;
        for (const sr of rr) tr = tr << 8n | BigInt(sr);
        let pr = "";
        for (let sr = 0; sr < Lr; sr++) pr = yr[Number(tr % qr)] + pr, tr /= qr;
        return pr
      }(tr, Sr)
    }

    function er(rr) {
      for (const Lr of rr.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${Sr}})`, "gi"))) {
        const rr = Zr(Br(Lr[1], kr));
        if (rr) return rr
      }
      return null
    }

    function Zr(rr) {
      if (!rr || rr.length !== kr || Nr(rr.slice(0, -1)) !== rr[rr.length - 1]) return null;
      const Lr = rr[0],
        tr = {
          ...pr.c,
          style: 1 & Lr ? "shapes" : "classic"
        };
      Kr.forEach(((rr, pr) => {
        tr[rr] = 0 !== (Lr & 1 << pr + 1)
      }));
      let sr = 1;
      for (const pr of br) tr[pr] = rr[sr] << 16 | rr[sr + 1] << 8 | rr[sr + 2], sr += 3;
      for (const Kr of Cr) {
        const {
          min: Lr,
          step: Cr
        } = pr.b[Kr];
        tr[Kr] = (0, pr.g)(Kr, Lr + rr[sr] * Cr), sr++
      }
      return tr
    }
  },
  35892: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr,
      c: () => sr,
      g: () => Kr,
      k: () => Sr,
      l: () => kr,
      m: () => Rr,
      q: () => br,
      t: () => Cr
    });
    const pr = {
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
      sr = Object.freeze({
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

    function Kr(rr, Lr) {
      var tr;
      const {
        min: Kr,
        max: Cr,
        step: br
      } = pr[rr];
      if (!Number.isFinite(Lr)) return sr[rr];
      const kr = (null !== (tr = String(br).split(".")[1]) && void 0 !== tr ? tr : "").length,
        Sr = Number((Math.round(Lr / br) * br).toFixed(kr));
      return Math.min(Cr, Math.max(Kr, Sr))
    }

    function Cr(rr, Lr, tr) {
      const pr = "number" === typeof tr ? Kr(Lr, tr) : tr;
      return {
        ...rr,
        [Lr]: pr
      }
    }

    function br(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(sr).every((pr => tr.includes(pr) || rr[pr] === Lr[pr]))
    }

    function kr(rr) {
      return br(rr, sr)
    }

    function Sr(rr) {
      return `#${rr.toString(16).padStart(6,"0")}`
    }

    function Rr(rr) {
      const Lr = /^#?([0-9a-f]{6})$/i.exec(rr.trim());
      return Lr ? parseInt(Lr[1], 16) : null
    }
  },
  35908: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Nr,
      h: () => yr
    });
    var pr = tr(72),
      sr = tr(50),
      Kr = tr(35903),
      Cr = tr(35892);
    const br = "crosshairCode";
    let kr = null;
    const Sr = new Set;

    function Rr() {
      if (null === kr) {
        var rr;
        const Lr = sr.h.getItem(br);
        kr = null !== (rr = "string" === typeof Lr ? (0, Kr.e)(Lr) : null) && void 0 !== rr ? rr : Cr.c
      }
      return kr
    }

    function Nr(rr) {
      kr = rr, (0, Cr.l)(rr) ? sr.h.removeItem(br) : sr.h.setItem(br, (0, Kr.i)(rr));
      for (const Lr of Sr) Lr()
    }

    function yr() {
      const [rr, Lr] = (0, pr.useState)(Rr);
      return (0, pr.useEffect)((() => {
        const rr = () => {
          Lr(Rr())
        };
        return rr(), tr = rr, Sr.add(tr), () => {
          Sr.delete(tr)
        };
        var tr
      }), []), rr
    }
  },
  35981: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr,
      g: () => Cr,
      k: () => Kr
    });
    var pr = tr(72);
    const sr = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(rr) {
        var Lr;
        return null !== (Lr = this.inFlight.get(rr)) && void 0 !== Lr ? Lr : 0
      }
      setInFlight(rr, Lr) {
        this.getInFlight(rr) !== Lr && (this.inFlight.set(rr, Lr), this.notify())
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      getLanding(rr) {
        var Lr, tr;
        return null !== (Lr = null === (tr = this.landings.get(rr)) || void 0 === tr ? void 0 : tr.at(-1)) && void 0 !== Lr ? Lr : null
      }
      hasLanding(rr, Lr) {
        var tr, pr;
        return null !== (tr = null === (pr = this.landings.get(rr)) || void 0 === pr ? void 0 : pr.includes(Lr)) && void 0 !== tr && tr
      }
      addLanding(rr, Lr) {
        var tr;
        const pr = null !== (tr = this.landings.get(rr)) && void 0 !== tr ? tr : [];
        return this.landings.set(rr, [...pr, Lr]), this.notify(), () => {
          this.landings.set(rr, this.landings.get(rr).filter((rr => rr !== Lr))), this.notify()
        }
      }
      notify() {
        for (const rr of this.listeners) rr()
      }
    };

    function Kr(rr, Lr) {
      const [tr, Kr] = (0, pr.useState)((() => sr.getInFlight(rr)));
      return (0, pr.useLayoutEffect)((() => {
        const Lr = () => {
          Kr(sr.getInFlight(rr))
        };
        return Lr(), sr.subscribe(Lr)
      }), [rr]), Math.max(0, Lr - tr)
    }

    function Cr(rr, Lr) {
      let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, pr.useLayoutEffect)((() => {
        if (tr) return sr.addLanding(rr, Lr.current)
      }), [rr, Lr, tr])
    }
  },
  36074: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr,
      g: () => Kr
    });
    var pr = tr(10371);
    let sr = {
      open: async () => {
        throw new Error(pr.d.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Kr(rr) {
      sr = rr
    }

    function Cr() {
      return sr
    }
  },
  10371: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr,
      g: () => Sr,
      h: () => Rr,
      k: () => kr
    });
    var pr = tr(33);
    const sr = 1500,
      Kr = 1e3,
      Cr = {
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
      br = new Set(Object.values(Cr).filter((rr => "Error" === rr.type)).map((rr => rr.text)));

    function kr(rr) {
      return rr instanceof Error && br.has(rr.message) ? rr.message : void 0
    }

    function Sr(rr) {
      pr.l.qN("hideBottomMessage", rr.text)
    }

    function Rr(rr) {
      var Lr;
      const tr = null !== (Lr = rr.timeoutMs) && void 0 !== Lr ? Lr : "Error" === rr.type ? sr : Kr;
      pr.l.qN("showBottomMessage", {
        message: rr.text,
        timeoutLength: tr,
        type: rr.type
      })
    }
  },
  35886: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr,
      f: () => sr
    });
    var pr = tr(26);

    function sr(rr, Lr) {
      return rr && !Lr
    }

    function Kr() {
      return sr(pr.d.get("isTouchScreen"), pr.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  5963: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr,
      i: () => Kr,
      m: () => sr
    });
    let pr = null;

    function sr(rr) {
      pr = rr
    }

    function Kr() {
      return pr
    }

    function Cr(rr) {
      return "bloxd" === rr.site && !rr.isMobileApp && !rr.isTouchScreen
    }
  },
  35851: (rr, Lr, tr) => {
    function pr(rr, Lr) {
      return rr && !Lr
    }
    tr.d(Lr, {
      d: () => pr
    })
  },
  35871: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr
    });
    var pr = tr(1446);

    function sr() {
      var rr, Lr;
      return null !== (rr = null === (Lr = screen.orientation) || void 0 === Lr ? void 0 : Lr.type) && void 0 !== rr ? rr : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Kr = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && sr() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = sr(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, pr.Xa)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const rr of this.resizers) rr()
          }
        }), 1e3)
      }
      heldSizer(rr) {
        let Lr = !1;
        return () => {
          if (Lr && this.isHeld()) return null;
          const tr = rr();
          return Lr ||= null !== tr, tr
        }
      }
      onRelease(rr) {
        return this.resizers.add(rr), () => {
          this.resizers.delete(rr)
        }
      }
    }
  },
  35814: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => vr,
      g: () => Sr,
      j: () => ar,
      k: () => Br
    });
    var pr = tr(160),
      sr = tr(1407),
      Kr = tr(1330),
      Cr = tr(1244),
      br = tr(1987);
    const kr = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Sr(rr) {
      return kr[rr]
    }

    function Rr(rr) {
      return (0, br.b)(rr) ? "outdated" : rr instanceof pr.d ? 429 === rr.httpCode ? "busy" : "server" : "offline"
    }

    function Nr(rr, Lr, tr) {
      return (0, Cr.postJsonWithMetricsCookiesAndJsonResponse)(`${Kr.clientSideServerUrls.indexUrl}${Lr}`, tr, {
        retries: 3
      }, rr.getMetricsCookies()).catch((rr => (console.error("Bad response from the server when trying to change name:", Lr, rr), {
        outcome: "failed",
        failure: Rr(rr)
      })))
    }

    function yr(rr) {
      return "outcome" in rr && "failed" === rr.outcome
    }

    function qr(rr) {
      return console.error("Error when trying to get with new name from DB", rr), {
        outcome: "refused",
        message: rr
      }
    }
    async function Br(rr) {
      const Lr = await Nr(rr, "/index/name/random", {});
      return yr(Lr) ? Lr : "err" in Lr ? qr(Lr.err) : (rr.setPlayerName(Lr.name), {
        outcome: "changed",
        name: Lr.name
      })
    }
    async function ar(rr, Lr) {
      const tr = await Nr(rr, "/index/name/update", {
        name: Lr
      });
      return yr(tr) ? tr : "err" in tr ? qr(tr.err) : tr.nameExists ? {
        outcome: "taken"
      } : (rr.setPlayerName(Lr), {
        outcome: "changed",
        name: Lr
      })
    }

    function er(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const pr = 1 === Lr ? 1 : 10 ** (Lr - 1),
        Kr = String(pr + Math.floor(tr() * (10 ** Lr - pr)));
      return `${rr.slice(0,sr.f-Lr)}${Kr}`
    }
    const Zr = [1, 2, 3, 4];
    async function vr(rr, Lr) {
      const tr = await ar(rr, Lr);
      if ("taken" !== tr.outcome) return tr;
      for (const pr of Zr) {
        const tr = er(Lr, pr),
          sr = await ar(rr, tr);
        if ("taken" !== sr.outcome) return sr
      }
      return {
        outcome: "taken"
      }
    }
  },
  35873: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => br,
      g: () => kr
    });
    var pr = tr(26);
    const sr = 24,
      Kr = "farNametags",
      Cr = 1e5;

    function br() {
      var rr;
      return null === (rr = pr.d.get("showDistantNametags")) || void 0 === rr || rr
    }

    function kr() {
      var rr;
      return null !== (rr = function() {
        const rr = new URLSearchParams(window.location.search).get(Kr),
          Lr = null === rr || "" === rr ? NaN : Number(rr);
        return Number.isFinite(Lr) && Lr >= 0 ? Math.min(Lr, Cr) : null
      }()) && void 0 !== rr ? rr : br() ? 0 : sr
    }
  },
  35995: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr,
      f: () => Nr,
      i: () => Rr
    });
    const pr = .01,
      sr = .08,
      Kr = .01,
      Cr = 5,
      br = 100,
      kr = 40,
      Sr = 800;

    function Rr(rr, Lr, tr) {
      return {
        ...rr,
        alpha: rr.alpha - Lr * pr,
        beta: Math.min(Math.PI - Kr, Math.max(Kr, rr.beta - tr * pr))
      }
    }

    function Nr(rr) {
      const {
        canvas: Lr
      } = rr;
      let tr = null;
      const pr = rr => {
          var pr;
          tr = {
            pointer: rr.pointerId,
            x: rr.clientX,
            y: rr.clientY
          }, null === (pr = Lr.setPointerCapture) || void 0 === pr || pr.call(Lr, rr.pointerId)
        },
        Kr = Lr => {
          var pr;
          const sr = rr.orbit;
          if ((null === (pr = tr) || void 0 === pr ? void 0 : pr.pointer) !== Lr.pointerId || null === sr) return;
          const Kr = Lr.clientX - tr.x,
            Cr = Lr.clientY - tr.y;
          tr = {
            ...tr,
            x: Lr.clientX,
            y: Lr.clientY
          }, rr.setOrbit({
            ...Rr(sr, Kr, Cr),
            radius: sr.radius
          })
        },
        Nr = rr => {
          var Lr;
          (null === (Lr = tr) || void 0 === Lr ? void 0 : Lr.pointer) === rr.pointerId && (tr = null)
        },
        yr = Lr => {
          const tr = rr.orbit;
          if (null === tr) return;
          Lr.preventDefault();
          const pr = Lr.deltaY * (Lr.deltaMode === WheelEvent.DOM_DELTA_LINE ? kr : Lr.deltaMode === WheelEvent.DOM_DELTA_PAGE ? Sr : 1),
            Kr = Math.min(br, Math.max(Cr, tr.radius + pr * sr));
          rr.setOrbit({
            ...tr,
            radius: Kr
          })
        };
      return Lr.style.touchAction = "none", Lr.addEventListener("pointerdown", pr), Lr.addEventListener("pointermove", Kr), Lr.addEventListener("pointerup", Nr), Lr.addEventListener("pointercancel", Nr), Lr.addEventListener("wheel", yr, {
        passive: !1
      }), () => {
        Lr.removeEventListener("pointerdown", pr), Lr.removeEventListener("pointermove", Kr), Lr.removeEventListener("pointerup", Nr), Lr.removeEventListener("pointercancel", Nr), Lr.removeEventListener("wheel", yr)
      }
    }
  },
  35879: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Sr,
      d: () => Nr,
      f: () => Rr
    });
    var pr = tr(278),
      sr = tr(107),
      Kr = tr(142),
      Cr = tr(137),
      br = tr(684);
    const kr = new Set(["mali_bifrost"]);

    function Sr() {
      if (br.h) return;
      const rr = (0, sr.pageOperatingSystem)();
      if ("android" !== rr && "windows" !== rr || (0, br.e)("webgl_default")) return;
      if ("windows" === rr) return rr => "qualcomm" === (0, sr.normaliseGpuVendor)((0, Cr.d)(rr).vendor);
      const Lr = (0, Kr.p)(),
        tr = null === Lr ? (0, pr.l)() : (0, pr.g)(Lr.vendor, Lr.renderer);
      return null !== tr && kr.has(tr) ? rr => (0, pr.i)((0, Cr.d)(rr).vendor, tr) : void 0
    }

    function Rr(rr, Lr) {
      return rr ? () => !0 : Lr()
    }
    async function Nr(rr) {
      try {
        const Lr = Rr(rr, Sr),
          tr = navigator.gpu;
        if (void 0 === Lr || void 0 === tr) return !1;
        const pr = await (0, Cr.q)(tr, {
          seed: !1,
          compatibility: Lr
        });
        return "string" !== typeof pr && pr.compatibility && !(0, Cr.k)(pr.adapter)
      } catch (Lr) {
        return console.error("WebGPU compatibility-mode adapter request failed.", Lr), !1
      }
    }
  },
  35988: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr,
      f: () => Cr
    });
    const pr = [{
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

    function sr(rr) {
      let Lr, tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof rr) {
        if (!Number.isFinite(rr)) return "0";
        if (Math.abs(rr) < 100) {
          const Lr = rr < 0 ? "-" : "",
            tr = Math.abs(rr);
          return tr >= 10 ? `${Lr}${tr.toFixed(1).replace(/\.0$/,"")}` : `${Lr}${tr.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Lr = BigInt(Math.floor(rr))
      } else Lr = rr;
      const sr = Lr < 0n ? -Lr : Lr,
        Kr = Lr < 0n ? "-" : "",
        Cr = sr.toString();
      if (Cr.length <= tr) return `${Kr}${Cr}`;
      const br = 3 * Math.floor((Cr.length - 1) / 3);
      if (br < 3) return `${Kr}${Cr}`;
      if (br > 3 * pr.length) {
        const rr = Cr[0],
          Lr = Cr.slice(1, 3).replace(/0+$/, "");
        return `${Kr}${Lr?`${rr}.${Lr}`:rr}e${Cr.length-1}`
      }
      const {
        threshold: kr,
        suffix: Sr
      } = pr[pr.length - br / 3], Rr = sr / kr, Nr = Number(1000n * (sr % kr) / kr), yr = Number(Rr) + Nr / 1e3;
      let qr;
      return qr = yr >= 100 ? Math.floor(yr).toString() : yr >= 10 ? yr.toFixed(1).replace(/\.0$/, "") : yr.toFixed(2).replace(/\.?0+$/, ""), `${Kr}${qr}${Sr}`
    }
    const Kr = pr.map((rr => {
      let {
        threshold: Lr,
        suffix: tr
      } = rr;
      return {
        threshold: Number(Lr),
        suffix: tr
      }
    })).filter((rr => {
      let {
        threshold: Lr
      } = rr;
      return Number.isFinite(Lr)
    }));

    function Cr(rr) {
      const Lr = Math.abs(rr),
        tr = rr < 0 ? "-" : "";
      for (const {
          threshold: pr,
          suffix: sr
        }
        of Kr)
        if (Lr >= pr) {
          const rr = Lr / pr;
          if (rr >= 1e3) return `${tr}${Lr.toExponential(2).replace("e+","e")}`;
          let Kr;
          return Kr = rr >= 100 ? Math.floor(rr).toString() : rr >= 10 ? rr.toFixed(1).replace(/\.0$/, "") : rr.toFixed(2).replace(/\.?0+$/, ""), `${tr}${Kr}${sr}`
        } return `${tr}${Lr}`
    }
  },
  35944: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Rr,
      h: () => yr,
      k: () => Nr,
      m: () => Cr,
      n: () => Sr,
      q: () => kr
    });
    var pr = tr(388);
    const sr = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      Kr = {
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

    function Cr(rr) {
      var Lr;
      return null !== (Lr = Kr[rr]) && void 0 !== Lr ? Lr : {
        translationKey: ""
      }
    }
    const br = {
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

    function kr(rr) {
      return sr.includes(rr)
    }

    function Sr(rr) {
      var Lr;
      return !0 === (null === rr || void 0 === rr || null === (Lr = rr.customAttributes) || void 0 === Lr ? void 0 : Lr.cannotEnchant)
    }

    function Rr(rr, Lr) {
      const {
        max: tr
      } = br[rr].at(-1);
      return Lr <= tr
    }

    function Nr(rr) {
      const Lr = Math.sin(rr / 80),
        tr = rr => {
          if (rr <= 0) return 0;
          if (rr > 1) return 1;
          let Lr = 0;
          const tr = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let pr = 0; pr < tr.length; pr++) {
            Lr += (pr % 2 === 0 ? 1 : -1) * tr[pr] * Math.pow(rr, 2 + pr) / (2 + pr)
          }
          return 72 * Lr
        },
        pr = .3 - .78 * Lr,
        sr = .5 - .78 * Lr,
        Kr = .6 - .7 * Lr,
        Cr = .8 - .6 * Lr;
      let br = tr(pr),
        kr = tr(sr) - br,
        Sr = tr(Kr) - kr - br,
        Rr = tr(Cr) - Sr - kr - br;
      pr < .041 && (kr /= 1 - br, Sr /= 1 - br, Rr /= 1 - br, br = 0), sr < .041 && (br /= 1 - kr, Sr /= 1 - kr, Rr /= 1 - kr, kr = 0), Kr < .041 && (br /= 1 - Sr, kr /= 1 - Sr, Rr /= 1 - Sr, Sr = 0), Cr < .041 && (br /= 1 - Rr, kr /= 1 - Rr, Sr /= 1 - Rr, Rr = 0);
      return {
        commonProb: br,
        uncommonProb: kr,
        rareProb: Sr,
        epicProb: Rr,
        legendaryProb: 1 - (Rr + Sr + kr + br)
      }
    }

    function yr(rr, Lr) {
      const {
        min: tr,
        max: sr
      } = br[rr][Lr], Kr = pr.d.sampleUniformIntDistribution(tr, sr, "includeMax");
      return {
        ...Nr(Kr),
        level: Kr
      }
    }
  },
  35930: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr,
      d: () => sr,
      f: () => br,
      j: () => Kr,
      m: () => Cr
    });
    const pr = 4194304,
      sr = 16777216,
      Kr = 25,
      Cr = 4096,
      br = 8192
  },
  35921: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr,
      d: () => kr,
      f: () => sr,
      h: () => br,
      l: () => Cr,
      o: () => Rr,
      q: () => Sr,
      s: () => Nr
    });
    var pr = tr(35930);
    const sr = "/v1/part",
      Kr = "/v1/finish",
      Cr = "/v1/release",
      br = "/v1/relay",
      kr = pr.b,
      Sr = 6e4,
      Rr = 15e3;

    function Nr(rr) {
      return Math.ceil(rr / 16384 * 1e3)
    }
  },
  35899: () => {},
  36035: () => {},
  14283: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAaUlEQVR4AWyOQQ6AIAwECwGNr/HkYzz4Hy9+WEkq01BDDCRDy3ZbGo9rU2c/V+1Bj9JOeW7RokaTBO0zpDxJXmYJKXjdohlwOqbWi4YaJFIgcYEIaGAT+JvHCDNQ8El9ziQz/BdzE00vAAAA//+cTXaSAAAABklEQVQDAHI9N5g1NM74AAAAAElFTkSuQmCC"
  },
  15421: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAGBJREFUGJVNjjEOxEAIA+dW22Rpk2+nSndPZFtMewU6FBdIjJHx536+ABARUl7XCbjvyV9mJqX7BtY6RkS0t9bRc0op5ZuaGTAqtPZCpfG+AqSs8FFlulh7s6j7rh9d9wclFjd0V4Z2HAAAAABJRU5ErkJggg=="
  },
  16879: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAbUlEQVR4nESOSwqAMAxEow0pive/gIcTBBdSsZh+NG20DlnkM8MLhnXuzHSnAwBaI8LIV2RXOiIkaGfMKfXGyByZparbyQZpGNUV/KaHGrWowZKVgSx8Qr8vzdXgAkYFCIn9mZP7E8pQ1Q9fzAMAAP//PTNTFgAAAAZJREFUAwAk1D9dXrbJngAAAABJRU5ErkJggg=="
  },
  17404: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAE1JREFUGJVNjsEOwDAIQp/GZv3/j+xx5zVbsh0wZFxEImCsc88RRwHsB5OaI8SA636hjwosNXSUWuRTphxp5iahHX+pozQs+Yt0rU1SPg0CIfgDMgomAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);